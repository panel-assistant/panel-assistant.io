---
title: Shelly Wall Display XL
description: Características do Shelly Wall Display XL, um painel de 10,1 pol. com RK3566 e Android 11, com o nome de código Blake.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10,1 pol.
support: Untested
root: Por verificar neste modelo
webview_ships_with: 'Google WebView 131.0.6778.105 no firmware indicado pelo proprietário'
webview_can_reach: 'Por verificar — o signatário do WebView instalado e a via de atualização continuam por confirmar'
released: '2025-09 (est.)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

:::danger[Mantenha o firmware na versão 2.8.5 ou anterior]
**Não atualize o Shelly Wall Display XL para o firmware 2.8.6 ou 2.8.7 até que a compatibilidade dessas versões seja validada.** As versões 2.8.6 e 2.8.7 eliminam a verificação que permitia dispensar o bloqueio imposto pelo proprietário do dispositivo conforme o modelo. Acrescentam um mecanismo de vigilância `ACTION_PREFERRED_ACTIVITY_CHANGED` que volta a fixar incondicionalmente o iniciador Stargate da Shelly como aplicação HOME preferencial persistente sempre que a atividade principal do Stargate é executada ou a aplicação HOME muda. Também eliminam a opção **Uninstall all updates** (Desinstalar todas as atualizações). Consulte o [aviso de firmware da família](/pt-pt/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Os proprietários forneceram diagnósticos e registos de eventos de entrada brutos no [relatório de suporte ao XL](https://github.com/panel-assistant/android/issues/165).** Esses dados confirmam os identificadores de hardware e os códigos de entrada abaixo. Ainda é preciso validar num XL o tratamento dos botões, a ativação por proximidade e a comutação do relé pelo Panel Assistant. Consulte a [página da família Wall Display](/pt-pt/hardware/panels/shelly/) para ver as fontes, o mecanismo de atualização OTA do firmware, o modelo de acesso e as notas de segurança comuns à gama.
:::

O Wall Display XL, com o nome de código de firmware **Blake**, é um painel de 10,1 pol. com Rockchip RK3566 (Cortex-A55) e Android 11. É o modelo maior e com mais capacidades da [família Shelly Wall Display](/pt-pt/hardware/panels/shelly/). Segue o canal OTA moderno **WallDisplayV2** (arm64-v8a), tal como o [X1i](/pt-pt/hardware/panels/shelly/wall-display-x1i/), o [X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/), o Maverick e o Dayna. Tem acesso à AppStore integrada.

<a id="initial-debugging-access"></a>

## Acesso inicial à depuração

**ADB pela rede na porta TCP 5555 sem computador: por verificar neste modelo.** A depuração inicial por USB e o desbloqueio pelo menu do fabricante também estão por verificar neste modelo. O [procedimento do X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) foi confirmado apenas no X2i. O firmware partilhado não comprova que funcione neste modelo. Peça à Shelly o procedimento para o seu modelo e firmware. Use o [instalador por USB](/pt-pt/install/install-over-usb/) apenas quando estiverem disponíveis a depuração USB e uma ligação de dados por USB. Uma compilação que permita acesso root não ativa por si só a depuração.

<a id="also-sold-as"></a>

## Também vendido como

Shelly Wall Display XL, nome de código de firmware Blake.

|             |                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC         | Rockchip **RK3566**, Cortex-A55                                                                                                                                                                                                                                                                                                                                                                        |
| Ecrã        | 10,1 pol.                                                                                                                                                                                                                                                                                                                                                                                              |
| Android     | 11                                                                                                                                                                                                                                                                                                                                                                                                     |
| ABI         | arm64-v8a                                                                                                                                                                                                                                                                                                                                                                                              |
| Sensores    | Os diagnósticos do proprietário mostram sensores Android de luz e de proximidade com ativação. Os eventos de movimento via `gpio_keys` carecem de validação física de perto e longe.                                                                                                                                                                                                                   |
| Relé        | 1 saída                                                                                                                                                                                                                                                                                                                                                                                                |
| Acesso root | Por verificar neste modelo. A atualização OTA moderna não declara o tipo de compilação. Num [Wall Display X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/) testado com firmware de fábrica 2.5.4, é possível desbloquear as opções de programador e a depuração USB na aplicação Definições. O ADB consegue então ligar-se, ainda sem acesso root. Falta testar se o mesmo acontece neste modelo. |
| Lançamento  | Por volta de setembro de 2025 (estimativa). A Shelly lançou o XL na Europa por volta de 10 de setembro de 2025 ([notícia do lançamento, Notebookcheck, setembro de 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html)).                                                                                                                            |

:::caution
O navegador integrado para o Home Assistant no XL apresentou problemas de apresentação e disposição com a versão 2025.12 do frontend do Home Assistant e uma versão preliminar da 2026.1 (registados em [home-assistant/frontend#28755](https://github.com/home-assistant/frontend/issues/28755) e `#28746`. Consulte a compatibilidade com o Core em [home-assistant/core#162665](https://github.com/home-assistant/core/issues/162665)). No mesmo dispositivo, uma aplicação que usava o WebView do sistema apresentou o conteúdo corretamente, o que indica que o problema era específico do WebView do navegador integrado.
:::

<a id="owner-reported-hardware"></a>

## Hardware descrito pelos proprietários

Os [diagnósticos e registos de eventos de entrada dos proprietários](https://github.com/panel-assistant/android/issues/165) identificam o XL como **Shelly Blake**, com ecrã de 1280×800, Android 11 e Google WebView 131.0.6778.105 no firmware indicado. Os dispositivos de entrada são identificados pelo nome. Os números `event` podem mudar entre arranques ou modelos.

| Dispositivo de entrada | Eventos comunicados | O que se sabe                                                                                                                                                    |
| ---------------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `adc-keys`             | `KEY_F1`–`KEY_F4`   | Quatro botões frontais, por ordem de cima para baixo                                                                                                             |
| `rk805 pwrkey`         | `KEY_F10`           | Botão de ligar e desligar o ecrã                                                                                                                                 |
| `gpio_keys`            | `KEY_F5`, `KEY_F6`  | Eventos de movimento. A associação de F5 a perto e de F6 a longe foi inferida a partir dos registos e requer uma verificação física que identifique cada evento. |

**A aplicação do painel inclui suporte específico para os botões e a proximidade do XL a partir da versão 1.0.1.** Identifica os dispositivos de entrada pelos nomes acima e disponibiliza uma via para uma aplicação normal através do serviço de Acessibilidade do Android, quando este está ativo. Trata F5/F6 como eventos de proximidade, sem os tratar como pressões de botões no painel de controlo.

Os eventos de entrada brutos do Linux não provam que o Android entregue as mesmas teclas ao serviço de Acessibilidade do Panel Assistant. É preciso recolher um registo no próprio dispositivo para confirmar que as ações dos botões ou a ativação por proximidade funcionam por essa via sem root. O [X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/) não tem botões físicos e, portanto, não permite validar os controlos do XL.

O serviço de sensores do Android indica um sensor de luz normal e um sensor de proximidade com ativação, ambos sem necessidade de permissões. O registo do proprietário mostra leituras de luz em funcionamento. As leituras calibradas de proximidade e o comportamento da ativação ainda estão por verificar. Não foi encontrado neste XL o ficheiro de dados brutos do sensor do X2i, `/sys/class/st_psensor/psensor_value`.

A exportação de diagnóstico também indica `/sys/class/strelay/relay1`. No Panel Assistant 1.1, o perfil do XL disponibiliza o único relé através desse ficheiro, com polaridade invertida (escrever `0` liga o relé). O relé só aparece quando a aplicação do painel consegue ler e escrever no ficheiro sem acesso root. Os terminais do relé ficam inativos quando o painel recebe alimentação por USB. Ainda não foi confirmado num XL que o ficheiro comute o relé. O método sem privilégios medido no X2i é específico do hardware e do firmware desse modelo.

O proprietário resolveu o problema inicial de utilização elevada do CPU. O painel de controlo estava a apresentar quatro câmaras. Com um painel de controlo vazio, o tempo em repouso voltou a cerca de **360% de um total de 400%**, somando os quatro núcleos. O relato não demonstra um defeito de utilização do CPU no Panel Assistant.

As predefinições dos modelos Shelly modernos incorporam os [resultados dos testes ao firmware do X2i](/pt-pt/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line), incluindo desligar totalmente o ecrã sem acesso root e usar Voltar e Início, sem Recentes. A validação física dos controlos próprios do XL continua pendente. Ainda não foi confirmado que o Panel Assistant possa reiniciar este modelo sem root nem um auxiliar privilegiado.

Consulte a [página da família Wall Display](/pt-pt/hardware/panels/shelly/) para conhecer a fundamentação do modelo de acesso, ver os pontos de acesso das atualizações OTA (canal `WallDisplayV2`) e consultar o histórico de versões do firmware.

<a id="source"></a>

## Fonte

[Base de conhecimento do Wall Display XL](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl).
