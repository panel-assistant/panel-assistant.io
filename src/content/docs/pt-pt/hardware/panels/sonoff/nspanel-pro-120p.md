---
title: Sonoff NSPanel Pro 120P
description: Características do Sonoff NSPanel Pro 120P, um painel vertical de 750×1334 com Rockchip RK3326-S e rádio Zigbee integrado.
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 pol., 750 × 1334, vertical, com orientação horizontal disponível
support: Completo
root: userdebug, sem palavra-passe para adb; su para desligar a retroiluminação
webview_ships_with: 'Chromium 129.0.6668.70 no firmware 4.0.12; outras versões de firmware por verificar'
webview_can_reach: 'Chromium 138 — instalação manual verificada em firmware userdebug aberto; versão principal máxima para Android 8/9'
released: '2024-08 (estimativa)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

O **120P** é a variante mais alta da gama [Sonoff NSPanel Pro](/pt-pt/hardware/panels/sonoff/). O nome refere-se à caixa de parede europeia de 120 mm. Tem suporte completo.

A [página do NSPanel Pro](/pt-pt/hardware/panels/sonoff/) aborda o acesso root, a atualização do WebView e o Zigbee. Para escolher entre os dois tamanhos, [compare-o com o 86P quadrado](/pt-pt/hardware/panels/sonoff/#variants-86p-and-120p).

<a id="turn-on-debugging"></a>

## Ativar a depuração

Para instalar aplicações a partir do computador, siga os [passos para usar o adb no NSPanel Pro](/pt-pt/hardware/panels/sonoff/#gaining-adb-and-root-access). Experimente primeiro os passos para a ligação pela rede. A disponibilidade do adb pela rede (porta TCP 5555) depende do firmware instalado.

:::caution
Num 120P, a alimentação do painel pela porta USB iniciou uma atualização de fábrica que apagou as aplicações e as definições. Use a ligação USB apenas se o acesso pela rede estiver indisponível e estiver preparado para configurar novamente o painel. A porta está escondida no interior da caixa.
:::

<a id="specification"></a>

## Especificações

|               |                                                                                                                                                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC           | Rockchip **RK3326-S** (`ro.board.platform=rk3326`, árvore de dispositivos `rockchip,px30`)                                                                                                                          |
| CPU           | 4× **Cortex-A35** até **1,512 GHz** (408 MHz em repouso)                                                                                                                                                            |
| GPU           | **Mali-G31**                                                                                                                                                                                                        |
| Ecrã          | **750×1334** na vertical, **240 dpi** (valor substituído por 250), com orientação horizontal disponível. Cerca de 1 cm mais estreito e mais comprido do que o [86P](/pt-pt/hardware/panels/sonoff/nspanel-pro-86p/) |
| RAM           | **2 GB** (cerca de 1960 MB utilizáveis)                                                                                                                                                                             |
| Armazenamento | eMMC, com cerca de 3,5 GB em `/data`                                                                                                                                                                                |
| Android       | 8.1 (API 27)                                                                                                                                                                                                        |
| ABI           | arm64-v8a                                                                                                                                                                                                           |
| Comunicações  | **Zigbee 3.0** (coordenador Silicon Labs EFR32, consulte [Gateway Zigbee](/pt-pt/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi e Bluetooth. Sem NFC, infravermelhos, Ethernet ou ligação móvel.                   |
| Áudio         | **Microfone** e **altifalante** integrados. O microfone funciona com o [assistente de voz](/pt-pt/manage/voice-assistant/)                                                                                          |
| Lançamento    | Por volta de 14 de agosto de 2024 (estimativa, [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site))                                                                      |

A gama NSPanel Pro tem o **desempenho mais modesto** entre os painéis com suporte completo. Consulte [o que esperar do seu painel de controlo](/pt-pt/hardware/panels/sonoff/#performance-expectations) e a [comparação de desempenho](/pt-pt/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Verificar qual é o seu modelo

Execute `adb shell getprop ro.product.version`. Num 120P, a resposta começa por `NSPanel120P_`. Ignore `ro.product.model` e `ro.product.device`, pois o 86P indica o mesmo valor `px30_evb`.

<a id="firmware-differences"></a>

## Diferenças de firmware

- **Proximidade:** no firmware 4.x, indica apenas se o objeto está perto ou longe. Consulte [Sensores](/pt-pt/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
- **ROM completa:** apenas a versão **4.0.12** consta da [página de firmware](/pt-pt/hardware/firmware/nspanel-pro/). As restantes versões aí indicadas são atualizações parciais (diff) ou apenas das aplicações.

<a id="also-sold-as"></a>

## Também vendido como

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. O 86P também é vendido como Gen1. O [NSPanel Pro Gen2](/pt-pt/hardware/panels/sonoff/nspanel-pro-gen2-86/) e as placas Tuya S6E e T6E são hardware distinto.
