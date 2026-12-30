---
title: Shelly Wall Display (original)
description: Características do Shelly Wall Display original, um painel de 4 pol. com MT6580 e Android 7, com o nome de código Stargate.
vendor: Shelly
model: Wall Display (original)
soc: MT6580
android: '7.0'
screen: 4 pol., 480 × 480
support: Em investigação
root: Por verificar; compilação de base userdebug, por confirmar
webview_ships_with: 'Versão de fábrica por verificar'
webview_can_reach: 'Chromium 119.0.6045.194 através do ZIP oficial do WebView da Shelly; a versão principal mais recente compatível com o Android 7'
released: '2023-09 (estimativa)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (original)
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Não é possível instalar o Panel Assistant neste modelo.** O Android 7.0 deste modelo é anterior à versão mínima exigida, o Android 8.0. Com o firmware 2.3.0 ou posterior, pode ainda usar o [navegador para o Home Assistant integrado pela Shelly](/pt-pt/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware).

Nenhuma unidade deste modelo foi testada. Consulte a [página da família Wall Display](/pt-pt/hardware/panels/shelly/) para obter o firmware e as atualizações.

<a id="initial-debugging-access"></a>

## Acesso inicial à depuração

Não há nenhum método confirmado para ativar a depuração por USB neste modelo. O acesso por ADB pela rede na porta TCP 5555 sem computador também está por verificar.

O [procedimento do X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) foi confirmado apenas no X2i. O firmware partilhado não comprova que funcione neste modelo. Peça à Shelly o procedimento para o seu modelo e firmware.

<a id="specification"></a>

## Especificações

|                              |                                                                                                                                                                                                                                                              |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Modelo                       | SAWD-0A1XX10EU1                                                                                                                                                                                                                                              |
| Firmware                     | Nome de código **Stargate**, ID do dispositivo `k400_mt6580_32_n`, canal OTA antigo **WallDisplay**, partilhado com o [X2](/pt-pt/hardware/panels/shelly/wall-display-x2/)                                                                                   |
| SoC                          | MediaTek **MT6580**                                                                                                                                                                                                                                          |
| Ecrã                         | **Quadrado de 480×480**, 4 pol.                                                                                                                                                                                                                              |
| Android                      | 7.0                                                                                                                                                                                                                                                          |
| ABI                          | armeabi-v7a                                                                                                                                                                                                                                                  |
| Áudio                        | Está por verificar se dispõe de **microfone** ou **altifalante**                                                                                                                                                                                             |
| Sensores                     | Temperatura, humidade e luz ambiente documentadas. A disponibilidade na API Android ainda não foi verificada.                                                                                                                                                |
| Relé                         | 1 saída                                                                                                                                                                                                                                                      |
| WebView (motor do navegador) | Ausente da atualização OTA normal. O [ZIP separado da Shelly](/pt-pt/hardware/panels/shelly/#webview) instala `com.google.android.webview` **119.0.6045.194**, a versão mais recente para o Android 7                                                        |
| Acesso root (controlo total) | Por verificar. A atualização OTA declara uma compilação de base `userdebug` (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), pelo que `adb root` poderá funcionar **se** o adb conseguir estabelecer ligação. Falta confirmá-lo numa unidade. |
| Lançamento                   | Setembro de 2023 (estimativa). Apresentado pela primeira vez na IFA de Berlim nesse mês ([Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/))                            |

<a id="source"></a>

## Fonte

[Base de conhecimento do Shelly Wall Display](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
