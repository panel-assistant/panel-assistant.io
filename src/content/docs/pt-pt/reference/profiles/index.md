---
title: Perfis de painel
description: Como os perfis descrevem um modelo de painel de parede Android e como escrever, testar e ativar um perfil.
sidebar:
  label: Visão geral
  order: 0
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Os perfis descrevem as características próprias de um modelo de painel de parede Android: como o ha-paneld o reconhece, que controladores de hardware compilados pode usar, as características conhecidas do ecrã e dos sensores e as variantes que dependem do firmware. Os perfis são ficheiros YAML legíveis. Pode consultá-los, exportá-los, editá-los, importá-los e ativá-los numa instalação em execução, sem recompilar a aplicação Android.

Este é o guia prático para criar perfis. Consulte a [referência de formato e compatibilidade](/pt-pt/reference/profiles/format/) para conhecer o modelo do documento, o [guia de testes e resolução de problemas](/pt-pt/reference/profiles/testing/) antes de ativar controlos de hardware e o [guia de partilha e contribuição](/pt-pt/reference/profiles/sharing/) antes de publicar um perfil. Existe também um catálogo separado de [perfis da comunidade](/pt-pt/reference/profiles/community/) para importação manual. Estes guias e o catálogo estão em inglês. Os perfis da comunidade não fazem parte do suporte incluído na aplicação.

Os perfis incluídos na aplicação encontram-se no repositório do ha-paneld, em [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

![Página Profile do painel na versão 1.0, com o YAML de uma revisão incluída na aplicação, indicadores de revisão para recomendações de desativação de pacotes, vias root e metadados de artefactos WebView, e os dados observados no dispositivo abaixo](/screenshots/ui-profile-dark.png)

<a id="what-a-profile-can-do"></a>

## O que um perfil pode fazer

Um perfil pode escolher entre os controladores e as transformações já fornecidos pelo ha-paneld e indicar os seus parâmetros tipificados. Pode descrever dados do hardware, regras de correspondência, variantes de firmware, recomendações para o ecrã, funções candidatas e o nível de permissões Android que pode ser útil no painel.

Um perfil não pode acrescentar código executável, comandos de shell, operações para o processo auxiliar, chamadas ioctl ao kernel, bibliotecas nativas nem protocolos de hardware novos. Se o painel precisar de um mecanismo que não conste do editor de perfis ou da referência de formato, esse mecanismo tem de ser primeiro implementado e revisto no próprio ha-paneld. Este limite permite inspecionar os ficheiros YAML partilhados e impede que um perfil se transforme num script root arbitrário.

Um perfil também não concede permissões. Um controlador privilegiado só fica disponível se a verificação da via exigida for bem-sucedida em execução. Consulte [Permissões: Android padrão e vias privilegiadas](#authority-standard-android-and-privileged-routes).

<a id="quick-start-without-a-development-environment"></a>

## Primeiros passos sem ambiente de desenvolvimento

Precisa de uma instalação do ha-paneld com suporte para perfis e de um navegador. Pode começar sem Android Studio, Gradle, o SDK Android ou uma cópia local do repositório.

**Aplicação do painel 1.0 publicada:** use a página autónoma <span lang="en">**Profile**</span> (Perfil) no painel. Os nomes dos controlos do painel abaixo estão em inglês porque esta versão ainda não inclui português de Portugal.

1. Abra a página do dispositivo do painel no Home Assistant, escolha **Aceder** e abra <span lang="en">**Profile**</span>. Para uma ligação direta, use a porta HTTP indicada pelo painel (`http://<panel-ip>:8888/profiles` com a porta predefinida).
2. Se o ha-paneld já reconhecer o painel, use <span lang="en">**Export**</span> para guardar a revisão ativa exata. Os perfis incluídos na aplicação são imutáveis. <span lang="en">**Fork**</span> cria uma cópia local independente para editar.
3. Se o painel usar **Generic**, selecione <span lang="en">**Generate device draft**</span> para gerar um rascunho. O rascunho inclui os dados de identificação do painel e identifica expressamente os valores desconhecidos e as tarefas por concluir. Não presume características de hardware que exijam privilégios nem faz uma sondagem ativa.
4. Atribua ao perfil um ID estável em minúsculas e uma versão, preencha os metadados de proveniência e compatibilidade e comece por regras de correspondência exatas. Use o [exemplo abaixo](#examples) e a [referência de formato](/pt-pt/reference/profiles/format/) (em inglês).
5. Use <span lang="en">**Import**</span> e <span lang="en">**Validate YAML**</span> para pré-visualizar o perfil candidato. Reveja os dados de identificação, os controladores e as vias de hardware, as alterações às entidades do Home Assistant e as permissões exigidas.
6. Escolha <span lang="en">**Save revision**</span> para guardar uma revisão local imutável e inativa.
7. Siga a [lista de verificação de testes](/pt-pt/reference/profiles/testing/) (em inglês). Tenha alguém junto ao painel sempre que alterar o ecrã, as entradas, os LEDs, os relés, os pacotes ou outro comportamento privilegiado. <span lang="en">**Activate**</span> exige a confirmação da revisão exata e reinicia a aplicação do painel.
8. Após o reinício, confirme a revisão ativa esperada, as funções e as entidades do Home Assistant. Teste <span lang="en">**Rollback**</span>. Uma ativação mal sucedida pode repor a última revisão conhecida como funcional.

**Versões de desenvolvimento do Panel Assistant 1.1 com uma aplicação do painel compatível:** abra **Todos os painéis** → **Perfis** no Home Assistant. Quando a aplicação do painel 1.1 compatível é usada com integrações mais antigas, a página incorporada mostra instruções.

1. Cole o YAML no editor. Em **Verificar em**, escolha o painel de destino e selecione **Verificar**. Reveja os resultados da validação e da comparação efetuadas pelo painel antes de guardar. Esta verificação não altera a biblioteca nem o painel em execução.
2. Selecione **Guardar perfil** para guardar a revisão no Home Assistant. É preciso atribuir um novo perfil independente antes de um painel o usar. Guardar uma atualização de um perfil partilhado pode atualizar automaticamente os painéis a que foi atribuído, incluindo os painéis desligados da rede quando voltarem a ligar-se.
3. Com alguém junto ao painel, teste um perfil independente com o botão **Experimentar em…**, que inclui o nome do painel escolhido. Quando a aplicação voltar a funcionar, confirme a revisão em execução e as funções. Escolha o painel em **Ferramentas do painel** e abra **Recuperação** para ver as ações disponíveis. Uma atribuição central ou uma política predefinida pode sobrepor-se a uma ação de recuperação ou impedi-la.

Guarde o YAML exportado como ficheiro para partilha, a par da sua proveniência e dos resultados das várias etapas de teste no hardware.

<a id="examples"></a>

## Exemplos

O exemplo [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) usa o esquema público dos perfis. Foi criado para ensinar e descreve hardware fictício. É um ponto de partida conservador que usa Android padrão e não ativa protocolos do fabricante, vias root ou do auxiliar, relés, entradas evdev, artefactos de atualização, estados desejados de pacotes nem receitas de aprovisionamento.

Altere o ID, a proveniência, os dados de identificação exatos, o firmware testado e as limitações antes de o verificar num painel real. Para testar, guarde uma revisão inativa na página <span lang="en">**Profile**</span> da versão 1.0 ou um perfil independente no editor **Perfis** da versão de desenvolvimento 1.1. Uma correspondência, por si só, não atribui um perfil da comunidade.

Para ver exemplos completos usados em produção, exporte um dos perfis imutáveis incluídos num painel em execução ou leia os [ficheiros YAML incluídos na aplicação](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles). São perfis que usam o mesmo esquema, mas podem selecionar controladores privilegiados compilados e artefactos definidos pelo núcleo. Só os copie se tiver evidência no hardware.

<a id="the-profile-lifecycle"></a>

## Ciclo de vida do perfil

O ha-paneld trata o conteúdo dos perfis como revisões imutáveis em vez de definições em execução que se podem editar. O ciclo de vida abaixo descreve o catálogo nativo e o estado de arranque do painel, incluindo o procedimento autónomo da versão 1.0 publicada.

- **Incluído**: fornecido com o ha-paneld e imutável. Pode exportá-lo ou criar uma cópia independente.
- **Revisão local inativa**: importada ou criada no painel, validada e guardada. Os controladores em execução ainda não a usam.
- **Pendente**: a revisão exata foi aceite para ativação e o serviço está a reiniciar.
- **Ativa**: revisão usada para criar os sensores, os controladores de hardware e o modelo de funções da interface, bem como para determinar o que é disponibilizado através da descoberta do Home Assistant.
- **Última revisão conhecida como funcional**: seleção anterior comprovada, mantida como destino da recuperação e da reposição manual após uma nova revisão concluir o arranque.
- **Ativação revertida automaticamente**: a revisão candidata falhou na ativação e foi substituída automaticamente pela última revisão conhecida como funcional.

Guardar associa uma revisão imutável ao YAML exato da sua pré-visualização de validação. Ativar ou eliminar também verifica a geração do catálogo. Se outro navegador ou administrador alterou o catálogo entretanto, a operação que usa a geração antiga é recusada. Atualize o catálogo e volte a comparar antes de agir sobre o novo estado.

Eliminar uma revisão local inativa não altera o painel em execução. Só remova uma revisão ativa ou a última revisão conhecida como funcional se já existir outra via de recuperação válida.

<span lang="en">**Use automatic**</span> (Usar seleção automática) faz com que um painel com revisão fixada volte à seleção por correspondência com as identificações dos perfis incluídos no próximo reinício controlado. As revisões importadas ou da comunidade nunca participam na escolha automática. Continuam disponíveis apenas para ativação explícita de uma revisão exata.

<a id="starting-from-generic"></a>

## Começar com Generic

`Generic` é a alternativa conservadora para um painel não reconhecido. Usa as verificações habituais das funções do Android e sondagens seguras em execução. Deixa de fora hardware do fabricante, botões evdev, relés, rádios, chips de temperatura e humidade, artefactos de atualização e ações sobre pacotes que não tenha identificado.

É por isso um ponto de partida adequado para criar perfis da comunidade:

1. Na página <span lang="en">**Profile**</span> da versão 1.0 publicada, use <span lang="en">**Generate device draft**</span> para recolher os identificadores exatos de modelo e dispositivo da compilação, as informações disponíveis sobre a versão do produto e determinadas observações passivas. Reveja o relatório passivo separado, de dimensão limitada e com dados sensíveis filtrados, antes de partilhar a evidência.
2. Oculte os dados sensíveis e reveja o conteúdo antes de o partilhar. O relatório gerado destina-se ao suporte, mas compete ao autor retirar nomes e endereços de painéis, dados do Home Assistant, credenciais e conteúdo do painel de controlo.
3. Comece pela identidade e pela proveniência. Use um ID estável em minúsculas, com um prefixo do autor ou da organização, como `org.example.wallpanel-x1`, uma versão inicial do perfil, os dados de autor, fonte e licença, um nível de maturidade, o intervalo de firmware testado e as limitações conhecidas.
4. Crie regras de identificação exatas e restritas. Um modelo indicado pelo fabricante ou um prefixo da versão do produto costuma ser mais seguro do que um identificador genérico de SoC, como `px30`, `rk3326`, `rk3566` ou `rk3576`, que pode ser comum a painéis diferentes.
5. Omita as secções de funções desconhecidas ou marque-as expressamente como tal. Um nome de ficheiro, um anúncio de venda ou um controlador de kernel compilado no firmware não prova que o hardware existe nem que está acessível a uma aplicação Android.
6. Adicione uma função de cada vez, com evidência. Valide, compare e teste antes de continuar.

O rascunho é deliberadamente passivo e só de leitura. Não transforme comandos de shell usados para exploração ou experiências pontuais com root em campos de perfil. Se for mesmo preciso um novo controlador ou uma sondagem ativa, proponha uma implementação de âmbito limitado no ha-paneld, com validação e testes próprios.

<a id="matching-a-panel-safely"></a>

## Identificar um painel em segurança

A correspondência é uma decisão de segurança. Uma correspondência errada pode selecionar um controlador inadequado ou indicar funções de outro produto que use a mesma placa de referência.

Dê preferência a identificações exatas do produto pela seguinte ordem:

1. Um modelo do fabricante ou um nome de código do dispositivo exclusivo do produto.
2. Um formato exato da versão do produto ou um prefixo com início estritamente definido.
3. Uma combinação de campos de compilação independentes.
4. Um identificador genérico de SoC ou de plataforma de referência, apenas como alternativa deliberada de compatibilidade.

Atribua a cada grupo exato uma prioridade de ramo superior à da alternativa genérica. O ha-paneld compara primeiro a prioridade do grupo correspondente e depois a prioridade do perfil. Em caso de empate exato entre perfis incluídos, recorre a Generic por segurança. As prioridades reproduzem a ordem deliberada dos ramos. Continua a ser necessário usar dados de identificação restritos.

As revisões da comunidade e as importadas nunca participam na seleção automática nativa do painel, mesmo quando a correspondência é exata. A correspondência ajuda o administrador a avaliar o ficheiro. No procedimento autónomo, só uma ativação explícita fixa a revisão local e o hash exatos. Um painel gerido segue o perfil atribuído na biblioteca ou a predefinição partilhada aplicável.

Para uma diferença aceite dentro da mesma família de hardware, use um campo de estratégia com nome definido pelo núcleo, por exemplo, uma etiqueta de produto ou uma regra de densidade. O formato não tem uma linguagem de expressões genérica nem permite alterar arbitrariamente as variantes. A escala, a polaridade e o comportamento binário ou variável da proximidade ficam deliberadamente fora das estratégias do perfil. Um perfil pode incluir calibrações medidas em `sensors.proximity_calibration`, sujeitas à verificação da fonte em execução. Use perfis separados quando nenhuma estratégia definida conseguir descrever uma diferença real na aquisição de dados, no controlador, nos limites de permissões ou na recuperação.

<a id="authority-standard-android-and-privileged-routes"></a>

## Permissões: Android padrão e vias privilegiadas

Os perfis descrevem mecanismos candidatos. As sondagens em execução determinam se o painel os pode usar.

<a id="standard-android"></a>

### Android padrão

Comece por aqui. A renderização do painel de controlo, o emparelhamento com o Panel Assistant e as funções Android habituais de sensores, luminosidade, áudio, navegação e interface web local dispensam root. Verifique a identidade e o comportamento em Android padrão de um novo perfil antes de adicionar um controlador privilegiado.

<a id="vendor-root-or-the-ha-paneld-helper"></a>

### Root do fabricante ou auxiliar do ha-paneld

Um controlador compilado pode exigir uma via `su` funcional do fabricante ou o auxiliar root do ha-paneld, instalado em separado. Declarar este requisito não cria a via, não instala o auxiliar nem alarga a sua lista de permissões. O auxiliar autentica o interlocutor e só aceita comandos compilados e com limites definidos. Um perfil fornece parâmetros validados a esses comandos e não pode fornecer o texto dos próprios comandos.

Evite recomendar a obtenção de root num dispositivo vendido sem root só para satisfazer um perfil. Documente com precisão as funções que ficam de fora. Consulte [Acesso root](/pt-pt/hardware/guides/root-access/) (em inglês) para os detalhes de hardware.

<a id="updating-an-installed-profile"></a>

## Atualizar um perfil instalado

As versões do conteúdo do perfil e as versões do esquema do documento têm finalidades diferentes. Incremente a versão do perfil quando mudarem os dados de hardware ou o comportamento. A versão do esquema só muda quando o ha-paneld altera a linguagem do documento.

Antes de guardar uma atualização, compare-a com a revisão ativa e leia o relatório de compatibilidade. Para um perfil partilhado no editor da versão de desenvolvimento 1.1, verifique a alteração antes de guardar, pois os painéis atribuídos podem passar automaticamente à nova revisão. Uma atualização do ha-paneld volta a validar os perfis instalados antes de os usar. Um ficheiro que exija um núcleo mais recente, um controlador indisponível ou um esquema futuro não suportado não pode ficar ativo.

Trate uma alteração às regras de correspondência, a um controlador privilegiado, a um caminho, a uma variante de firmware, ao estado desejado de um pacote, à seleção de receitas ou a um artefacto de atualização definido pelo núcleo como uma alteração importante do comportamento, mesmo que a diferença no YAML seja pequena. Repita as etapas de teste relevantes e incremente a versão do perfil.

<a id="next-steps"></a>

## Próximos passos

- [Formato e compatibilidade de perfis](/pt-pt/reference/profiles/format/) (em inglês)
- [Testes e resolução de problemas](/pt-pt/reference/profiles/testing/) (em inglês)
- [Partilha e contribuição de perfis](/pt-pt/reference/profiles/sharing/) (em inglês)
- [Arquitetura dos perfis de dispositivo](/pt-pt/reference/profiles/architecture/) (em inglês)
- [Modelo de segurança](/pt-pt/reference/security/)
- [Hardware dos painéis](/pt-pt/hardware/)
