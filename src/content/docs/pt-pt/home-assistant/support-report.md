---
title: 'Perguntar ao programador'
description: 'Coloque uma questão ao programador sobre um problema ou uma ideia e consulte o conteúdo do relatório.'
sourceCommit: 936ea5dd73bafb6f8a623b48137a73478c1e73a4
---

A partir da versão 1.1.0-rc2, a opção **Perguntar ao programador** permite comunicar um problema, partilhar uma ideia ou enviar um agradecimento diretamente a quem desenvolve o Panel Assistant. Está disponível na barra lateral do Panel Assistant, em Reparações, no menu **Configurar** de cada painel e na página do próprio painel.

<a id="ask-from-the-sidebar"></a>

## Perguntar a partir da barra lateral

1. Abra o **Panel Assistant** na barra lateral do Home Assistant e escolha o painel a que se refere a sua questão. Para qualquer outro assunto, permaneça em **Todos os painéis**.
2. Selecione **Perguntar ao programador**. Num telemóvel, esta opção encontra-se no menu **⋮**.
3. Escreva a sua mensagem, mantenha **Automático** selecionado e selecione **Enviar**.
4. Anote a referência, por exemplo `PA-482913`. Indique-a no [GitHub](https://panel-assistant.io/go/report-issue) ou no [Discord](https://panel-assistant.io/go/discord) se quiser uma resposta. Como os envios são anónimos, é através da referência que o programador identifica o seu envio.

Só a barra lateral tem um campo para escrever uma mensagem. Tem de ser administrador do Home Assistant. Os restantes utilizadores veem uma ligação para o GitHub.

<a id="what-is-in-the-report"></a>

## O que contém o relatório

| Origem do pedido       | O que contém o relatório                                                                                                      |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Um painel que abre     | Os dados de diagnóstico do painel: hardware, versões do software, estado atual e linhas recentes dos registos, se disponíveis |
| Um painel que não abre | As últimas informações de que o Home Assistant dispunha sobre a ligação do painel                                             |
| **Todos os painéis**   | As versões do Panel Assistant e do Home Assistant                                                                             |
| Uma Reparação          | O registo completo dessa falha, incluindo todos os eventos guardados                                                          |

<a id="ask-about-a-failed-installation-or-update"></a>

## Perguntar sobre uma instalação ou atualização que falhou

1. No Home Assistant, abra **Definições → Sistema → Reparações** e selecione o item que falhou.
2. Escolha **Perguntar ao programador**, mantenha **Automático** selecionado e selecione **Enviar**. Nas versões anteriores à 1.1.0-rc2, escolha **Enviar ao programador**. Se utilizar uma versão anterior à 1.0.7, [copie o relatório](#copy-the-report-instead).
3. Indique a referência numa [nova ocorrência](https://panel-assistant.io/go/report-issue) ou no [Discord](https://panel-assistant.io/go/discord). Descreva o que estava a fazer e o que aconteceu no painel.

Se uma [instalação por USB](/pt-pt/install/install-over-usb/) tiver falhado, abra antes os detalhes de suporte do instalador.

<a id="ask-from-configure-or-the-panels-page"></a>

## Pedir ajuda em Configurar ou na página do painel

No Home Assistant, abra **Definições → Dispositivos e serviços**, selecione Panel Assistant, escolha **Configurar** na entrada do painel e, em seguida, **Perguntar ao programador**. Nas versões anteriores à 1.1.0-rc2, escolha antes **Enviar um relatório sobre este painel**.

Na página do próprio painel, a opção **Perguntar ao programador** encontra-se no cartão **Funcionalidades**. Nas versões anteriores à 1.1.0-rc2, prima **Enviar ao programador** e, em seguida, **Enviar**. Se o envio falhar, selecione **Manual** para copiar os dados de diagnóstico do painel para uma ocorrência.

<a id="copy-the-report-instead"></a>

## Copiar o relatório em alternativa

1. Escolha **Perguntar ao programador**, selecione **Manual** e, em seguida, **Enviar**. Nas versões anteriores à 1.1.0-rc2, abra antes a reparação e escolha **Relatório de suporte**.
2. Copie o texto. A partir da versão 1.0.7 do Panel Assistant, clique dentro da caixa de texto, use Selecionar tudo e, em seguida, Copiar.
3. [Abra uma ocorrência](https://panel-assistant.io/go/report-issue) e cole o relatório. Acrescente uma descrição do que estava a fazer e do que aconteceu.

<a id="how-to-read-the-fields"></a>

## Como interpretar os campos

| Campo                                                                        | Significado                                                                                                                         |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `panel_assistant.version`, `panel_assistant.build`, `home_assistant.version` | Versões do software                                                                                                                 |
| `repair.issue_id`                                                            | ID da reparação                                                                                                                     |
| `events[N]`                                                                  | Eventos guardados por ordem cronológica. Um evento posterior pode corresponder a uma nova tentativa em pausa e não à primeira falha |
| `events[*]`                                                                  | Valores comuns a vários eventos                                                                                                     |
| `events.count`                                                               | Número de eventos                                                                                                                   |
| `kind`                                                                       | `install`, `update` ou `retry_hold`                                                                                                 |
| `at`                                                                         | Hora registada, se disponível                                                                                                       |
| `panel`                                                                      | Nome ou endereço do painel                                                                                                          |
| `address`                                                                    | Endereço que o Home Assistant utilizou para aceder ao painel                                                                        |
| `entry_id`                                                                   | Entrada da integração                                                                                                               |
| `job_id`                                                                     | Tentativa de instalação                                                                                                             |
| `reason`                                                                     | Resultado ou mensagem de erro guardados                                                                                             |
| `target_version`, `artifact.*`                                               | Versão selecionada para uma atualização                                                                                             |
| `receipt.*`                                                                  | Destino da instalação e detalhes das etapas                                                                                         |
| `receipt.result_code`                                                        | Resultado geral                                                                                                                     |
| `receipt.failure_stage`                                                      | Etapa em curso no momento da falha                                                                                                  |
| `receipt.result_subcode`                                                     | Diagnóstico mais específico. Os valores podem variar entre versões                                                                  |
| `exception`                                                                  | Detalhes técnicos do erro. As últimas linhas mostram frequentemente a falha imediata                                                |
| `note:`                                                                      | Quantidade de conteúdo removido para que o relatório coubesse numa única ocorrência no GitHub                                       |

<a id="installation-results"></a>

### Resultados da instalação

Procure abaixo o valor de `receipt.result_code` do seu relatório. No caso de uma atualização ou de uma nova tentativa, poderá aparecer antes uma mensagem em `reason`.

| Resultado                                     | Significado                                                       |
| --------------------------------------------- | ----------------------------------------------------------------- |
| `authorization_failed`                        | O Home Assistant não obteve permissão para interagir com o painel |
| `preflight_rejected`                          | As verificações anteriores à instalação falharam                  |
| `artifact_rejected`                           | O ficheiro da aplicação não foi aceite                            |
| `transport_failed`                            | A comunicação com o painel falhou                                 |
| `install_failed`                              | A etapa de instalação falhou                                      |
| `launch_failed`                               | A etapa de arranque da aplicação falhou                           |
| `health_check_failed`                         | A verificação após a instalação falhou                            |
| `ambiguous_mutation`, `verification_required` | O Home Assistant não conseguiu confirmar o estado do painel       |

Após `ambiguous_mutation` ou `verification_required`, [verifique o painel](/pt-pt/manage/troubleshooting/#the-install-may-have-changed-the-panel) antes de voltar a tentar. Para os restantes resultados, consulte [Reparações](/pt-pt/home-assistant/repairs/#installer-failure) para saber o que corrigir e quando voltar a tentar.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Pedir ajuda a um assistente de IA para interpretar o relatório

Copie estas instruções e cole a seguir o relatório, depois de o rever. O relatório não mostra o estado atual do painel.

```text
Preciso de ajuda para compreender um relatório de suporte do Panel Assistant proveniente da secção Reparações do Home Assistant. O Panel Assistant é uma integração do Home Assistant que instala ou atualiza uma aplicação num painel de parede Android. O relatório é um bloco de texto com os nomes exatos dos campos em notação por pontos e os respetivos valores exatos. Os eventos guardados de instalação, atualização ou suspensão de uma nova tentativa aparecem em events[N], a começar por events[0]. Numa cópia compacta, só o evento mais recente aparece em detalhe. Os eventos anteriores são resumidos e os valores comuns podem aparecer uma única vez em events[*]. O registo ou o rastreio da pilha do evento mais recente poderá estar abreviado.

Explica por palavras simples o que aconteceu, por ordem cronológica. Identifica a causa da falha, a etapa de instalação se receipt.failure_stage estiver presente e os indícios mais sólidos do relatório. Trata receipt.result_subcode como um detalhe de diagnóstico, sem dar por garantido que se trata de um código de erro público. Distingue os factos observados das suposições. Sugere verificações que eu possa fazer em segurança no Home Assistant ou no painel. Se houver dúvidas sobre o estado da instalação no painel, não sugiras reinstalar, limpar os dados ou voltar a tentar até esse estado ser verificado. Diz-me que informações faltam e o que devo incluir numa ocorrência no GitHub. Não repitas endereços nem identificadores privados na resposta.

Relatório de suporte:
```
