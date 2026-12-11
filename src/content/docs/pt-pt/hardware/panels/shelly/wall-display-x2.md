---
title: Shelly Wall Display X2
description: Características do Shelly Wall Display X2, um painel de 6,9 pol. com SC7731E e Android 8.1, com o nome de código Pegasus.
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6,9 pol., 1440 × 720
support: Untested
root: Por verificar neste modelo
webview_ships_with: 'Por verificar'
webview_can_reach: 'Por verificar — nenhuma via verificada para atualizar a aplicação que fornece o WebView neste modelo'
released: '2025-01 (est.)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Nenhuma unidade deste modelo foi testada.** O Panel Assistant associa-o ao perfil Shelly antigo incluído na aplicação, que ainda não foi executado em nenhum X2. Consulte a [página da família Wall Display](/pt-pt/hardware/panels/shelly/) para ver as fontes, o mecanismo de atualização OTA do firmware, o modelo de acesso e as notas de segurança comuns à gama.
:::

O Wall Display X2, com o nome de código de firmware **Pegasus**, é um painel de 6,9 pol. com 1440×720, Spreadtrum/UNISOC SC7731E (Cortex-A7) e Android 8.1. Segue o canal OTA antigo **WallDisplay** (armeabi-v7a), tal como o [modelo original](/pt-pt/hardware/panels/shelly/wall-display/).

<a id="initial-debugging-access"></a>

## Acesso inicial à depuração

**ADB pela rede na porta TCP 5555 sem computador: por verificar neste modelo.** A depuração inicial por USB e o desbloqueio pelo menu do fabricante também estão por verificar neste modelo. O [procedimento do X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) foi confirmado apenas no X2i. O firmware partilhado não comprova que funcione neste modelo. Peça à Shelly o procedimento para o seu modelo e firmware. Use o [instalador por USB](/pt-pt/install/install-over-usb/) apenas quando estiverem disponíveis a depuração USB e uma ligação de dados por USB. Uma compilação que permita acesso root não ativa por si só a depuração.

<a id="also-sold-as"></a>

## Também vendido como

Shelly Wall Display X2, SAWD-2A1XX10EU1, nome de código de firmware Pegasus, identificador de dispositivo e500_7731e_32u_o.

|             |                                                                                                                                                                                                                                                                         |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC         | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                                                                                                                                                                |
| Ecrã        | **1440×720**, 6,9 pol.                                                                                                                                                                                                                                                  |
| Android     | 8.1                                                                                                                                                                                                                                                                     |
| ABI         | armeabi-v7a                                                                                                                                                                                                                                                             |
| Sensores    | Temperatura, humidade, luz ambiente e proximidade documentadas. A disponibilidade na API Android ainda não foi verificada.                                                                                                                                              |
| Relé        | 1 saída                                                                                                                                                                                                                                                                 |
| Acesso root | Por verificar neste modelo. Ainda não há informação confirmada sobre o tipo de compilação OTA deste modelo em particular.                                                                                                                                               |
| Lançamento  | Por volta de janeiro de 2025 (estimativa). Anunciado com a série Gen4 da Shelly na CES 2025 ([página de imprensa da Shelly sobre a CES 2025](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)). |

Consulte a [página da família Wall Display](/pt-pt/hardware/panels/shelly/) para conhecer a fundamentação do modelo de acesso, ver os pontos de acesso das atualizações OTA (canal `WallDisplay`) e consultar o histórico de versões do firmware.

<a id="source"></a>

## Fonte

[Base de conhecimento do Wall Display X2](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2).
