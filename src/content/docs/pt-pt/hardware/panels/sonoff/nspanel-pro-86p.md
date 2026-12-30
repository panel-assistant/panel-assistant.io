---
title: Sonoff NSPanel Pro 86P
description: Características do Sonoff NSPanel Pro 86P, um painel quadrado de 480×480 com Rockchip PX30 e rádio Zigbee integrado.
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 pol., 480 × 480, apenas na vertical
support: Completo
root: userdebug, sem palavra-passe para adb; su para desligar a retroiluminação
webview_ships_with: 'Chromium 107 no firmware 1.5.0 e 3.5.1; 131 no 4.0.12'
webview_can_reach: 'Chromium 138 — instalação manual verificada em firmware userdebug aberto; versão principal máxima para Android 8/9'
released: '2022-09 (estimativa)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="turn-on-debugging"></a>

## Ativar a depuração

Para ligar um computador, siga os [passos de depuração do NSPanel Pro](/pt-pt/hardware/panels/sonoff/#gaining-adb-and-root-access) para a sua versão do firmware. Experimente primeiro os passos de ligação pela rede, pois a porta USB fica dentro da caixa. Se o painel não se ligar pela rede, siga os passos de ligação por USB.

A [página do NSPanel Pro](/pt-pt/hardware/panels/sonoff/) também aborda a atualização do WebView, o LED, os sensores, o Zigbee e as particularidades do firmware.

<a id="specifications"></a>

## Especificações

|               |                                                                                                                                                                                                              |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC           | Rockchip **PX30**                                                                                                                                                                                            |
| CPU           | 4× **Cortex-A35** até **1,512 GHz**                                                                                                                                                                          |
| GPU           | **Mali-G31**                                                                                                                                                                                                 |
| Ecrã          | **Quadrado de 480×480** (1:1), cerca de 4 pol., 160 dpi (mdpi, cerca de 170 ppi físicos), 60 Hz, área de **480×480 dp**                                                                                      |
| RAM           | **2 GB** (cerca de 1960 MB utilizáveis)                                                                                                                                                                      |
| Armazenamento | eMMC, com cerca de 3,5 GB em `/data`                                                                                                                                                                         |
| Android       | 8.1 (API 27)                                                                                                                                                                                                 |
| ABI           | arm64-v8a                                                                                                                                                                                                    |
| Comunicações  | **Zigbee 3.0** ([coordenador Silicon Labs EFR32](/pt-pt/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi e Bluetooth. Sem NFC, infravermelhos, Ethernet ou ligação móvel.                                     |
| Áudio         | **Microfone** e **altifalante** integrados. O microfone funciona com o [assistente de voz](/pt-pt/manage/voice-assistant/)                                                                                   |
| Lançamento    | Os envios estavam previstos a partir de 20 de setembro de 2022 ([CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

A gama NSPanel Pro tem o desempenho mais modesto entre os painéis com suporte completo. Consulte a [comparação de desempenho](/pt-pt/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Identificar o modelo do seu painel

O **86P** é o NSPanel Pro quadrado de primeira geração. O nome refere-se à caixa de parede europeia de 86 mm. O [120P](/pt-pt/hardware/panels/sonoff/nspanel-pro-120p/) é o modelo mais alto. O [NSPanel Pro Gen2 86](/pt-pt/hardware/panels/sonoff/nspanel-pro-gen2-86/) também é quadrado, mas tem dois relés e usa Android 11.

- **Distinguir o 86P do 120P por software:** execute `adb shell getprop ro.product.version`. O 86P indica `NSPanel86P_x.y.z` ou, em algumas versões do firmware, `s6_android_x.y.z`. Ignore `ro.product.model` e `ro.product.device`, pois ambos os painéis indicam `px30_evb`.
- **Números de modelo da Sonoff:** o **NSPanel86PW** é branco e o **NSPanel86PB** é cinzento-escuro ([lista de modelos da Sonoff](https://sonoff.tech/en-us/pages/eu-data-act)).
- **Também vendido como:** NSPanel Pro 86 e NSPanel Pro Gen1. O 120P também é vendido como Gen1.
- **Outros nomes:** SN-RKPX30-NSP-01 e nspanel-pro. Alguns anúncios do 86P indicam NSPanel120P, por isso confirme que o ecrã é quadrado.

As placas Tuya S6E e T6E têm hardware diferente. Uma placa que se suspeita ser uma S6E [também indicou `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) após a substituição do firmware.

## Firmware

Estão indexadas ROMs completas até à versão **3.0.0** e para a versão **4.0.12**. As restantes versões na [página de firmware](/pt-pt/hardware/firmware/nspanel-pro/) são atualizações diferenciais ou apenas da aplicação.

O firmware **4.0.12** repôs as [leituras de proximidade](/pt-pt/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) com indicação da distância no 86P.
