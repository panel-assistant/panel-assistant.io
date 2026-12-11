---
title: Sonoff NSPanel Pro 86P
description: Características do Sonoff NSPanel Pro 86P, um painel quadrado de 480×480 com Rockchip PX30 e rádio Zigbee integrado.
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 pol., 480 × 480, apenas na vertical
support: Full
root: userdebug, sem palavra-passe ADB; su para desligar a retroiluminação
webview_ships_with: 'Chromium 107 no firmware 1.5.0 e 3.5.1; 131 no 4.0.12'
webview_can_reach: 'Chromium 138 — instalação manual verificada em firmware userdebug aberto, o limite de versão principal do Android 8/9'
released: '2022-09 (est.)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

O **86P** é a variante quadrada da gama [Sonoff NSPanel Pro](/pt-pt/hardware/panels/sonoff/). O nome refere-se à caixa de parede europeia de 86 mm. Esta página reúne as especificações do modelo e as diferenças em relação ao [120P](/pt-pt/hardware/panels/sonoff/nspanel-pro-120p/). A [página da família](/pt-pt/hardware/panels/sonoff/) descreve as características partilhadas, incluindo o processo de acesso root, a atualização do WebView, o LED, os sensores, o gateway Zigbee e as particularidades do firmware. As secções abaixo remetem para essa página.

<a id="also-sold-as"></a>

## Também vendido como

A Sonoff identifica o 86P branco como **NSPanel86PW** e o 86P cinzento-escuro como **NSPanel86PB**. [Lista de modelos da Sonoff](https://sonoff.tech/en-us/pages/eu-data-act).

NSPanel Pro 86, NSPanel Pro 86P, NSPanel120P (designação que por vezes aparece também em anúncios do 86P), NSPanel Pro Gen1, px30_evb, SN-RKPX30-NSP-01, nspanel-pro. O [NSPanel Pro Gen2 86](/pt-pt/hardware/panels/sonoff/nspanel-pro-gen2-86/) tem página própria. As placas Tuya S6E e T6E são hardware distinto.

|               |                                                                                                                                                                                                                                                                                                                                            |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC           | Rockchip **PX30**                                                                                                                                                                                                                                                                                                                          |
| CPU           | 4× **Cortex-A35** até **1,512 GHz** (408 MHz em repouso)                                                                                                                                                                                                                                                                                   |
| GPU           | **Mali-G31** (confirmada no dispositivo)                                                                                                                                                                                                                                                                                                   |
| Ecrã          | **Quadrado de 480×480** (1:1), cerca de 4 pol., 160 dpi (mdpi, próximo dos cerca de 170 ppi físicos), 60 Hz, área de **480×480 dp**                                                                                                                                                                                                        |
| RAM           | **2 GB** (cerca de 1960 MB utilizáveis)                                                                                                                                                                                                                                                                                                    |
| Armazenamento | eMMC, com cerca de 3,5 GB em `/data`                                                                                                                                                                                                                                                                                                       |
| Android       | 8.1 (API 27)                                                                                                                                                                                                                                                                                                                               |
| ABI           | arm64-v8a                                                                                                                                                                                                                                                                                                                                  |
| Comunicações  | **Zigbee 3.0** (coordenador Silicon Labs EFR32, consulte a [página da família](/pt-pt/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi e Bluetooth. Sem NFC, infravermelhos, Ethernet ou ligação móvel.                                                                                                                                     |
| Lançamento    | Por volta de setembro de 2022 (estimativa). As pré-encomendas abriram em agosto de 2022, com envios previstos a partir de 20 de setembro de 2022 ([notícia das pré-encomendas, CNX Software, agosto de 2022](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

`ro.product.model` e `ro.product.device` indicam ambos `px30_evb`, o nome partilhado da placa Rockchip, que não permite distinguir o 86P do 120P com segurança. `ro.product.version` indica o formato próprio do 86P, `NSPanel86P_x.y.z`, ou `s6_android_x.y.z` em algumas versões do firmware. As atualizações OTA incluem uma ROM completa até à versão **4.0.12**. As versões posteriores indexadas são atualizações diferenciais ou apenas da aplicação (consulte a [página de firmware](/pt-pt/hardware/firmware/nspanel-pro/)). O firmware de proximidade do 86P **repôs as leituras graduais na versão 4.0.12** (o 120P manteve as leituras binárias no firmware 4.x). Consulte [Sensores](/pt-pt/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) na página da família.

:::note
O Cortex-A35 é um núcleo orientado para a eficiência, com um débito por ciclo de relógio significativamente inferior ao do A55 (TPA10) ou do A72 (WF1589T). Com 2 GB de RAM, a gama NSPanel Pro tem o **desempenho mais modesto** entre os painéis com suporte completo. Consulte a [comparação de desempenho](/pt-pt/hardware/#performance-comparison).
:::

<a id="initial-debugging-access"></a>

## Acesso inicial à depuração

O ADB pela rede na porta TCP 5555, sem computador, depende do firmware instalado. Não há uma opção conhecida que sirva para todos os casos. Siga os [passos iniciais para obter acesso ADB no NSPanel Pro](/pt-pt/hardware/panels/sonoff/#gaining-adb-and-root-access), incluindo o procedimento por USB específico do firmware quando o acesso pela rede estiver indisponível. Os passos posteriores para obter acesso root requerem uma ligação de depuração já estabelecida.
