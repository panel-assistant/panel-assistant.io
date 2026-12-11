---
title: Sonoff NSPanel Pro 120P
description: Características do Sonoff NSPanel Pro 120P, um painel vertical de 750×1334 com Rockchip RK3326-S e rádio Zigbee integrado.
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 pol., 750 × 1334, vertical, com orientação horizontal disponível
support: Full
root: userdebug, sem palavra-passe ADB; su para desligar a retroiluminação
webview_ships_with: 'Chromium 129.0.6668.70 no firmware 4.0.12; outras versões de firmware por verificar'
webview_can_reach: 'Chromium 138 — instalação manual verificada em firmware userdebug aberto, o limite de versão principal do Android 8/9'
released: '2024-08 (est.)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

O **120P** é a variante mais alta da gama [Sonoff NSPanel Pro](/pt-pt/hardware/panels/sonoff/). O nome refere-se à caixa de parede europeia de 120 mm. Esta página reúne as especificações do modelo e as diferenças em relação ao [86P](/pt-pt/hardware/panels/sonoff/nspanel-pro-86p/). A [página da família](/pt-pt/hardware/panels/sonoff/) descreve as características partilhadas, incluindo o processo de acesso root, a atualização do WebView, o LED, os sensores, o gateway Zigbee e as particularidades do firmware. As secções abaixo remetem para essa página.

<a id="also-sold-as"></a>

## Também vendido como

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. O NSPanel Pro Gen2 e as placas Tuya S6E e T6E são hardware distinto.

|               |                                                                                                                                                                                                                                                      |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC           | Rockchip **RK3326-S** (mesma família PX30/RK3326 do 86P, `ro.board.platform=rk3326`, árvore de dispositivos `rockchip,px30`)                                                                                                                         |
| CPU           | 4× **Cortex-A35** até **1,512 GHz** (408 MHz em repouso)                                                                                                                                                                                             |
| GPU           | **Mali-G31** (confirmada no dispositivo)                                                                                                                                                                                                             |
| Ecrã          | **750×1334** na vertical, **240 dpi** (valor substituído por 250), com orientação horizontal disponível. Cerca de 1 cm mais estreito e mais comprido do que o 86P                                                                                    |
| RAM           | **2 GB** (cerca de 1960 MB utilizáveis)                                                                                                                                                                                                              |
| Armazenamento | eMMC, com cerca de 3,5 GB em `/data`                                                                                                                                                                                                                 |
| Android       | 8.1 (API 27)                                                                                                                                                                                                                                         |
| ABI           | arm64-v8a                                                                                                                                                                                                                                            |
| Comunicações  | **Zigbee 3.0** (coordenador Silicon Labs EFR32, consulte a [página da família](/pt-pt/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi e Bluetooth. Sem NFC, infravermelhos, Ethernet ou ligação móvel.                                               |
| Lançamento    | Por volta de agosto de 2024 (estimativa). Entrou à venda no site da Sonoff por volta de 14 de agosto de 2024 ([notícia do lançamento, haade.fr, agosto de 2024](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site)) |

`ro.product.model` e `ro.product.device` indicam ambos `px30_evb`, o nome partilhado da placa Rockchip, que não permite distinguir o 120P do 86P com segurança. `ro.product.version` indica o formato próprio do 120P, `NSPanel120P_x.y.z` (canal OTA `nspanel-pro-ver120`, ROM completa `SN_3326S_750X1334_…`). Quanto ao resto, o formato OTA é o mesmo do 86P (consulte a [página de firmware](/pt-pt/hardware/firmware/nspanel-pro/)). O firmware de proximidade do 120P **manteve as leituras binárias no firmware 4.x** (o 86P recuperou as leituras graduais na versão 4.0.12, pois os kernels diferem entre modelos). Consulte [Sensores](/pt-pt/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) na página da família. Verificado num 120P em funcionamento (firmware `NSPanel120P_3.7.1`): `wm size` 750×1334, densidade 240, `ro.board.platform=rk3326`.

:::note
O Cortex-A35 é um núcleo orientado para a eficiência, com um débito por ciclo de relógio significativamente inferior ao do A55 (TPA10) ou do A72 (WF1589T). Com 2 GB de RAM, a gama NSPanel Pro tem o **desempenho mais modesto** entre os painéis com suporte completo. Consulte a [comparação de desempenho](/pt-pt/hardware/#performance-comparison).
:::

<a id="initial-debugging-access"></a>

## Acesso inicial à depuração

O ADB pela rede na porta TCP 5555, sem computador, depende do firmware instalado. Não há uma opção conhecida que sirva para todos os casos. Siga os [passos iniciais para obter acesso ADB no NSPanel Pro](/pt-pt/hardware/panels/sonoff/#gaining-adb-and-root-access), incluindo o procedimento por USB específico do firmware quando o acesso pela rede estiver indisponível. Os passos posteriores para obter acesso root requerem uma ligação de depuração já estabelecida.
