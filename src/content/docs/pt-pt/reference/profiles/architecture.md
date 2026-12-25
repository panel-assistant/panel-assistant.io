---
title: Arquitetura dos perfis de dispositivo
description: Como a aplicação do painel escolhe um perfil, o que um perfil pode e não pode fazer e o que acontece quando falha.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Para criar, testar ou alterar um perfil, consulte [Perfis de painel em execução](/pt-pt/reference/profiles/).

Um perfil é um ficheiro YAML com dados sobre um tipo de painel. Cada painel usa um perfil de cada vez. A aplicação escolhe-o pela seguinte ordem:

1. A revisão exata do perfil escolhida para o painel. É um perfil fixado.
2. O perfil incluído que melhor corresponde ao painel.
3. O `generic.yaml` incluído, se nenhum perfil corresponder ou se houver um empate exato entre as melhores correspondências.
4. Um modo de emergência sem funcionalidades de hardware, se o `generic.yaml` faltar ou for inválido. Continua a poder gerir o painel localmente.

Se o painel usar o perfil errado ou um perfil novo funcionar mal, escolha outro:

- **Panel Assistant 1.1 com a aplicação do painel 1.1:** no Home Assistant, abra **Todos os painéis** → **Perfis**. Encontre o painel em **Os seus painéis** e escolha **Automático** ou [outro perfil](/pt-pt/reference/profiles/#panel-assistant-11).
- **Aplicação do painel 1.0:** abra a [página **Perfil**](/pt-pt/reference/profiles/#panel-app-10) do painel, escolha outro perfil e selecione **Ativar**. **Reverter** repõe o perfil funcional anterior.

<a id="before-you-save-or-activate"></a>

## Antes de guardar ou ativar

No Panel Assistant 1.1, **Verificar** mostra os problemas de validação e as diferenças em relação ao perfil ativo do painel selecionado. Não avisa sobre as definições de risco indicadas abaixo. Procure-as no YAML antes de guardar, pois ao guardar pode atualizar os painéis que seguem o perfil:

- caminhos controlados por root;
- escrita em relés ou GPIO;
- leituras e capturas exclusivas evdev;
- intents recomendados para desativar pacotes;
- metadados de artefactos WebView antigos;
- um perfil local que reutilize o ID de um perfil incluído.

A pré-visualização na página **Perfil** da versão 1.0 assinala estes riscos.

<a id="profile-versus-driver"></a>

## Perfis e controladores

- **Perfil**: contém a identidade do painel, as regras de identificação, as estratégias nomeadas, as capacidades possíveis, as definições dos controladores e [outros campos](/pt-pt/reference/profiles/format/).
- **Controlador**: código integrado na aplicação que verifica ou opera um mecanismo de hardware.

Um perfil só pode selecionar controladores que já existam na aplicação em execução. Não pode conter código, scripts, expressões, alterações condicionais, comandos de shell, comandos do auxiliar, bibliotecas nativas, dados ioctl ou um novo protocolo. Um mecanismo novo tem primeiro de ser integrado numa versão da aplicação.

Na página **Perfil** da versão 1.0, **Validar YAML** assinala os controladores que a aplicação não tem. No editor da versão 1.1, o painel selecionado valida o YAML.

As ligações de produto e de referência usam HTTPS e servem apenas para apresentação. A aplicação nunca acede a essas ligações.

<a id="activation"></a>

## Ativação

Mudar de perfil reinicia o serviço da aplicação. Na página **Perfil** da versão 1.0:

1. A aplicação valida o YAML sem alterar o funcionamento do painel.
2. Mostra o hash da revisão candidata, a compatibilidade, o resultado da correspondência, os riscos e as diferenças em relação à revisão ativa.
3. Guardar ou importar cria uma revisão inativa que não pode ser editada.
4. Quando ativa a revisão exata, a aplicação regista a sua escolha e reinicia o serviço.
5. A aplicação só marca a ativação como bem-sucedida quando o arranque atinge o ponto de verificação exigido.
6. Se não conseguir carregar o perfil ou se o arranque falhar, a aplicação seleciona a última revisão funcional conhecida e reinicia.

### Panel Assistant 1.1

Com a aplicação do painel 1.1, o Home Assistant aloja a biblioteca de perfis:

- **Guardar perfil** guarda uma revisão na biblioteca e pode atualizar os painéis aos quais esse perfil está atribuído.
- Um perfil definido para um painel tem prioridade sobre o perfil predefinido para o respetivo tipo.
- O painel continua a validar o perfil e reinicia para o ativar.
- A **Recuperação** é independente da biblioteca. Uma atribuição central ou uma predefinição pode sobrepor-se a uma ação de recuperação ou impedi-la.

<a id="sources"></a>

## Origens

Os [perfis incluídos](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) fazem parte do APK e não podem ser editados nem eliminados. Editar um deles cria uma cópia local.

O painel guarda cada revisão importada pelo ID do perfil e pelo SHA-256 em minúsculas do seu YAML exato. A importação no painel guarda apenas o YAML exato que pré-visualizou.

<a id="matching"></a>

## Correspondência

Para identificar o painel, a aplicação lê o modelo e o dispositivo da compilação Android, a versão do produto indicada pelo fabricante e o identificador de apresentação da compilação. `ro.build.display.id` corresponde a `build_display` no YAML. A aplicação do painel 1.1 também lê outros dados, como a placa, o hardware e a marca OEM. Consulte a [lista completa](/pt-pt/reference/profiles/format/#match).

Várias placas indicam `px30_evb`, pelo que a versão 1.1 também verifica os pacotes instalados, determinados ficheiros do sistema e o tamanho e a densidade do ecrã. A identificação não escreve no hardware nem executa comandos privilegiados.

As correspondências exatas de produto têm prioridade sobre as alternativas por plataforma incluídas, como `px30`, `rk3326`, `rk3566` e `rk3576`. A aplicação compara primeiro a prioridade mais alta entre os grupos correspondentes e depois a prioridade do perfil.

Tem de ativar ou atribuir os perfis locais e comunitários. O painel recusa esses perfis se as respetivas regras não corresponderem ao painel. Na versão 1.1, o painel pode aceitar um perfil incluído para outro modelo, pelo que deve verificar primeiro o modelo. Quando importa uma revisão mais recente, um painel com um perfil fixado mantém a revisão exata que escolheu.

As estratégias nomeadas integradas na aplicação podem definir alguns valores a partir destes dados, como o nome a apresentar para o modelo ou a densidade.

<a id="live-checks"></a>

## Verificações em execução

Sempre que o Android permite uma verificação fiável, o controlador confirma se o hardware está presente e acessível.

- **O Generic é conservador.** Pode usar, por exemplo, os sensores Android padrão e os reguladores de CPU disponíveis. Exclui relés, botões evdev, rádios do fabricante, chips de climatização e artefactos de atualização.
- **O Generic pode usar root.** Se o painel disponibilizar o `su` normal do Android, o Generic tenta usá-lo para ações como fazer capturas de ecrã e ajustar a velocidade da CPU.
- **Um perfil não concede acesso root.** Um controlador root fica indisponível se as verificações de `su` ou do auxiliar falharem em execução.
- **As funcionalidades em falta são assinaladas.** A interface e os diagnósticos mostram o que funciona e quando falta acesso.

Alguns dados não podem ser detetados, pelo que têm de constar do perfil:

- modelo do SoC e classe dos núcleos da CPU;
- um nó separado para a retroiluminação dos botões;
- mapeamento dos botões evdev;
- comportamento dos sensores específico do firmware;
- PPI físico do ecrã;
- ID de um artefacto de atualização cujo funcionamento foi confirmado. O URL, a versão e o hash do signatário estão integrados na aplicação.

Um perfil também pode conter dados de calibração de proximidade obtidos por medição. A aplicação verifica o sensor em funcionamento antes de usar esses dados.

<a id="generic-passive-draft"></a>

## Rascunho passivo a partir do Generic

Na página **Perfil** da versão 1.0 de um painel que usa o Generic, **Gerar rascunho do dispositivo** cria um perfil inicial. Não escreve no hardware nem o sonda ativamente. Também não altera definições, não executa `su` nem invoca o auxiliar.

Os valores desconhecidos ficam assinalados. Consulte [Começar a partir do Generic](/pt-pt/reference/profiles/#starting-from-generic).

O editor do Panel Assistant 1.1 não tem este botão. Comece pelo [exemplo mínimo da comunidade](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

<a id="schema-and-compatibility"></a>

## Esquema e compatibilidade

- O esquema 2 é o único formato aceite. As revisões guardadas com o esquema 1 podem ser identificadas, exportadas e eliminadas, mas não podem ser ativadas nem usadas para reverter o perfil.
- Os campos desconhecidos fazem falhar a validação. Os IDs dos controladores e das receitas exigidos têm de existir na aplicação em execução.
- Após uma atualização, a aplicação volta a validar os perfis instalados. Uma revisão local incompatível não pode substituir um perfil ativo e funcional.

Para saber mais sobre o acesso root, o auxiliar e o acesso à rede, consulte as [medidas de segurança](/pt-pt/reference/security/).
