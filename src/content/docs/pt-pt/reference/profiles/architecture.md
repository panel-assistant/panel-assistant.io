---
title: Arquitetura dos perfis de dispositivo
description: Como a aplicação do painel resolve um perfil imutável por ciclo de vida do serviço, identifica os painéis e separa os dados de hardware dos controladores compilados.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Cada painel suportado tem um perfil canónico que declara tudo o que o ha-paneld faz especificamente para esse hardware. Os módulos genéricos usam o perfil resolvido em vez de codificar caminhos e particularidades, pelo que há uma só resposta à pergunta «O que faz o ha-paneld para este painel?».

Os perfis são documentos YAML com versão, carregados em execução. O ha-paneld inclui perfis imutáveis para o hardware mantido pelo projeto. Os administradores podem inspecionar, derivar, importar e ativar revisões locais sem recompilar a aplicação Android. Ambas as origens usam o mesmo analisador, validador, mecanismo de correspondência e catálogo de controladores compilados. O YAML mantém todos os dados de hardware do painel num único sítio, separados do ciclo de publicação da aplicação. Os controladores compilados implementam cada funcionalidade.

Para o processo de autoria, consulte [Perfis de painel em execução](/pt-pt/reference/profiles/) (em inglês, se a tradução ainda não estiver disponível). Para o modelo documental, veja [Formato e compatibilidade dos perfis](/pt-pt/reference/profiles/format/).

<a id="profile-versus-driver"></a>

## Perfis e controladores

Um perfil descreve o hardware e seleciona os mecanismos. Um controlador implementa um mecanismo.

- **Perfil:** identidade do painel, regras de identificação, estratégias nomeadas de firmware ou modelo, capacidades candidatas, parâmetros tipados dos controladores, metadados do ecrã, sensores e SoC, ligações de referência inertes e recomendações de atualização e acesso.
- **Controlador:** código compilado que sonda ou opera uma API Android, um nó de dispositivo, uma classe sysfs, um comando do auxiliar ou outro mecanismo delimitado.

Esta é uma fronteira de segurança e manutenção. Um perfil importado só pode selecionar controladores conhecidos pelo núcleo em execução. Não pode conter código executável, comandos de shell, comandos do auxiliar, bibliotecas nativas, dados ioctl ou um novo protocolo. As ligações HTTPS de produto e de referência são apenas informativas: nunca são consultadas nem interpretadas como instruções de aprovisionamento. Um mecanismo novo continua a exigir implementação e publicação no ha-paneld. Quando fizer parte do catálogo, outros painéis poderão selecioná-lo em YAML.

<a id="one-resolved-profile-per-service-lifetime"></a>

## Um perfil resolvido por ciclo de vida do serviço

O serviço em primeiro plano resolve o perfil uma vez ao iniciar e fornece o mesmo resultado imutável aos sensores, aos controladores de hardware, à interface HTTP e às entidades do Panel Assistant. A ativação exige, por isso, o reinício do serviço. Trocar só alguns campos em execução deixaria os controladores persistentes, os ouvintes evdev e as entidades do Home Assistant com informações divergentes.

Na página autónoma <span lang="en">**Profile**</span> da versão publicada 1.0, a transação de ativação nativa é a seguinte:

1. Analisa e valida YAML não fiável sem alterar o estado em execução.
2. Mostra o hash exato do candidato, os resultados de compatibilidade e correspondência, os riscos e as diferenças face à revisão ativa.
3. Guarda uma revisão imutável inativa. Guardar ou importar nunca muda por si só a seleção.
4. Na ativação explícita, regista a revisão exata pretendida e a geração, devolve a resposta HTTP e só depois reinicia o serviço.
5. Resolve e constrói todos os controladores a partir dessa revisão.
6. Só marca a ativação como saudável quando o arranque atinge o ponto de verificação exigido.
7. Se a resolução ou o arranque falhar, ou se o serviço não arrancar, seleciona a última revisão funcional conhecida e volta a iniciar de forma conservadora.

Repare na ordem do passo 4: a resposta HTTP é devolvida _antes_ do reinício, para que o autor do pedido receba o resultado em vez de perder a ligação.

A aplicação mantém a gestão local disponível quando um perfil falha. Se nenhum perfil específico instalado puder funcionar, o ha-paneld resolve normalmente o perfil de recurso incluído, `generic.yaml`. Se esse perfil faltar ou estiver corrompido, um contrato de emergência sem capacidades preserva a gestão local sem presumir suporte para hardware.

Na pilha de desenvolvimento compatível do Panel Assistant 1.1, o Home Assistant aloja a biblioteca de perfis geridos. **Verificar** pré-visualiza YAML não guardado num painel escolhido. **Guardar perfil** guarda uma revisão na biblioteca e pode fazer avançar a revisão seguida pelos painéis atribuídos. Uma substituição por painel prevalece sobre uma predefinição partilhada por tipo. O envio continua sujeito à validação do painel e à ativação com reinício. A **Recuperação** é independente da biblioteca. Uma atribuição central ou política predefinida pode sobrepor-se a uma ação de recuperação ou impedi-la.

<a id="sources-and-immutability"></a>

## Origens e imutabilidade

As revisões incluídas residem no APK e não podem ser editadas nem eliminadas. Editar uma delas cria uma derivação local completa, sem dependência de estado mutável oculto no original. Os ficheiros incluídos estão no repositório ha-paneld, em [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

No painel, as revisões importadas são guardadas pelo identificador estável de perfil e pelo SHA-256 em minúsculas do seu YAML exato. Os tokens de pré-visualização vinculam a importação nativa aos bytes inspecionados. As gerações do catálogo nativo impedem que uma operação desatualizada selecione outra revisão depois de outro administrador alterar o catálogo.

O painel resolve uma revisão fixada explicitamente ou uma correspondência automática. Guardar uma revisão inativa no painel não muda a seleção.

<a id="matching"></a>

## Correspondência

A identificação automática é pura e usa só dados imutáveis da compilação: modelo Android, dispositivo Android, propriedade de versão do produto do fabricante e identificador de apresentação da compilação Android (`ro.build.display.id`, correspondente a `build_display` no YAML). Não sonda sysfs nem executa comandos privilegiados.

As identidades exatas de produtos incluídos são avaliadas antes das alternativas por plataforma de referência incluídas, como `px30`, `rk3326`, `rk3566` e `rk3576`, pois fabricantes diferentes podem usar o mesmo SoC. O mecanismo compara a maior prioridade de grupo correspondente e depois a prioridade do perfil. Um empate exato faz recair a seleção no perfil Generic incluído (ou no contrato de emergência sem capacidades se o ficheiro faltar). Esta ordem em dois níveis permite que o mesmo perfil tenha uma identidade exata e uma alternativa de compatibilidade de prioridade inferior, sem que a regra abrangente vença a regra exata de outro produto. As regras de perfis locais e comunitários servem apenas de evidência na pré-visualização e nunca entram na seleção automática. Uma revisão local só pode substituir a deteção incluída por ativação explícita. Uma vez fixada, o painel conserva a revisão exata, sem a reinterpretar nas importações posteriores.

Por ordem, o mecanismo:

1. usa uma revisão fixada explicitamente, se existir;
2. caso contrário, lê os dados imutáveis da compilação e recolhe os perfis incluídos cuja identidade exata de produto ou alternativa por plataforma corresponda;
3. ordena os candidatos pela maior prioridade de grupo correspondente e depois pela prioridade de perfil;
4. usa o `generic.yaml` incluído se nenhuma regra corresponder ou os primeiros candidatos empatarem exatamente;
5. usa o contrato de emergência sem capacidades se o perfil Generic incluído faltar ou for inválido.

Cada resultado incerto desce para Generic e depois para o contrato de emergência, sem presumir as características do hardware.

As estratégias nomeadas do núcleo podem derivar um pequeno conjunto de valores delimitados dos mesmos dados, por exemplo uma variante de produto que altera o nome local do modelo ou a densidade recomendada. O esquema não tem scripts genéricos, expressões arbitrárias nem uma secção de alterações condicionais. Os perfis podem guardar a calibração de proximidade medida, incluindo observações sem obstrução e de um objeto próximo, e um padrão validado de gesto com a mão. O sistema verifica a fonte em funcionamento antes de a usar.

<a id="the-rule-that-keeps-profiles-from-being-brittle"></a>

## A regra que torna os perfis robustos

O perfil declara **candidatos e particularidades**. O controlador funcional continua a sondar em execução sempre que a plataforma fornece uma sondagem fiável. O perfil indica onde ou como procurar. A sondagem confirma se a interface existe e está acessível.

Alguns dados não podem ser descobertos por meios genéricos: o modelo de SoC e a classe de núcleo da CPU, um nó distinto para a iluminação dos botões, um mapeamento de botões evdev, o comportamento dos sensores específico do firmware, o PPI físico do ecrã ou o identificador de um artefacto de atualização comprovado do núcleo. O URL, a versão e o hash do signatário do artefacto continuam compilados no núcleo e não são fornecidos pelo YAML. Ao partilhar o perfil, é necessário comprovar esses dados e a sua compatibilidade.

Consequências:

- **O Generic é conservador.** É possível observar os sensores Android padrão, os reguladores de CPU disponíveis e outros mecanismos seguros. Relés, botões evdev, rádios proprietários, circuitos de climatização, artefactos de atualização e caminhos privilegiados ficam ausentes até um perfil revisto os declarar.
- **Uma declaração não concede acesso.** Um controlador root fica indisponível se as verificações em execução de `su` ou do auxiliar falharem.
- **Sem suporte, a capacidade degrada-se.** A interface e o diagnóstico distinguem a declaração, a disponibilidade real e a ausência de um mecanismo de acesso.
- **O perfil nunca amplia o protocolo do auxiliar.** Os comandos root ou do auxiliar permanecem compilados, autenticados, limitados a uma lista autorizada e delimitados independentemente do YAML.

<a id="generic-passive-draft"></a>

## Rascunho passivo a partir de Generic

Um painel não reconhecido pode exportar um rascunho feito só com evidência passiva. A geração lê a impressão digital imutável e observações Android delimitadas. Não pode escrever no hardware, alterar definições, executar `su`, invocar o auxiliar ou sondar ativamente à procura de interfaces.

O rascunho contém propositadamente valores desconhecidos ou por preencher. Destina-se a dar a quem cria um perfil comunitário um ponto de partida seguro e reproduzível sem transformar nomes de ficheiros ou alegações comerciais em capacidades confirmadas. Consulte [Começar a partir de Generic](/pt-pt/reference/profiles/#starting-from-generic) (em inglês, se a tradução ainda não estiver disponível).

<a id="schema-and-compatibility"></a>

## Esquema e compatibilidade

O descritor de esquema e o catálogo de controladores são contratos tipados do sistema em execução, usados na validação. A página autónoma <span lang="en">**Profile**</span> da versão 1.0 apresenta essa informação. No editor de desenvolvimento 1.1, o painel escolhido fornece o seu esquema e valida o YAML. Os campos desconhecidos normais provocam um erro. Os identificadores de controladores e receitas exigidos têm de existir no núcleo em execução. O esquema 2 é o único formato aceite. As revisões de esquema 1 guardadas no painel ainda podem ser identificadas, exportadas e eliminadas, mas não ativadas nem usadas como destino de recuperação.

A versão do conteúdo de um perfil é independente do esquema documental. Após uma atualização da aplicação, os perfis instalados voltam a ser validados e uma revisão local incompatível não pode substituir um perfil ativo e funcional.

<a id="risks-highlighted-before-import"></a>

## Riscos destacados antes da importação

A validação separa comportamentos especialmente consequentes dos metadados comuns. A pré-visualização destaca caminhos que precisam de root, escrita em relés ou GPIO, leituras e capturas exclusivas evdev, recomendações para desativar pacotes, metadados de artefactos WebView antigos e substituição de correspondências incluídas por um perfil local. São avisos para revisão, sem conceder permissões. A ativação continua a exigir a confirmação de uma revisão exata e cada controlador continua a validar os próprios parâmetros e a verificar as condições reais.

:::note
Para as fronteiras de confiança em execução na importação de perfis, no auxiliar root, em `su` e na interface HTTP da rede local, veja a [segurança](/pt-pt/reference/security/) (em inglês, se a tradução ainda não estiver disponível).
:::
