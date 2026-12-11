---
title: Shelly Wall Display (original)
description: Características do Shelly Wall Display original, um painel de 4 pol. com MT6580 e Android 7, com o nome de código Stargate.
vendor: Shelly
model: Wall Display (original)
soc: MT6580
android: '7.0'
screen: 4 pol., 480 × 480
support: Research
root: Por verificar; compilação de base userdebug, por confirmar
webview_ships_with: 'Versão de fábrica por verificar'
webview_can_reach: 'Chromium 119.0.6045.194 através do ZIP oficial da Shelly, o limite de versão principal do Android 7'
released: '2023-09 (est.)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (original)
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Apenas em investigação. Nenhuma unidade deste modelo foi testada.** Consulte a [página da família Wall Display](/pt-pt/hardware/panels/shelly/) para ver as fontes, o mecanismo de atualização OTA do firmware, o modelo de acesso e as notas de segurança comuns à gama.
:::

:::caution
**Vem com Android 7.0**, abaixo da versão mínima do Android suportada pelo Panel Assistant.
:::

O Wall Display original, com o nome de código de firmware **Stargate**, é um painel de 4 pol. com 480×480, MediaTek MT6580 e Android 7. É o modelo de entrada da [família Shelly Wall Display](/pt-pt/hardware/panels/shelly/). Segue o canal OTA antigo **WallDisplay** (armeabi-v7a), tal como o [X2](/pt-pt/hardware/panels/shelly/wall-display-x2/).

<a id="initial-debugging-access"></a>

## Acesso inicial à depuração

**ADB pela rede na porta TCP 5555 sem computador: por verificar neste modelo.** A depuração inicial por USB e o desbloqueio pelo menu do fabricante também estão por verificar neste modelo. O [procedimento do X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) foi confirmado apenas no X2i. O firmware partilhado não comprova que funcione neste modelo. Peça à Shelly o procedimento para o seu modelo e firmware. O acesso à depuração não permitiria instalar a aplicação. O Android 7.0 está abaixo da versão mínima suportada pelo Panel Assistant, pelo que nenhuma via de instalação se aplica a este modelo.

<a id="also-sold-as"></a>

## Também vendido como

Shelly Wall Display, SAWD-0A1XX10EU1, nome de código de firmware Stargate, identificador de dispositivo k400_mt6580_32_n.

|             |                                                                                                                                                                                                                                                                                                                                         |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC         | MediaTek **MT6580**                                                                                                                                                                                                                                                                                                                     |
| Ecrã        | **Quadrado de 480×480**, 4 pol.                                                                                                                                                                                                                                                                                                         |
| Android     | 7.0                                                                                                                                                                                                                                                                                                                                     |
| ABI         | armeabi-v7a                                                                                                                                                                                                                                                                                                                             |
| Sensores    | Temperatura, humidade e luz ambiente documentadas. A disponibilidade na API Android ainda não foi verificada.                                                                                                                                                                                                                           |
| Relé        | 1 saída                                                                                                                                                                                                                                                                                                                                 |
| WebView     | Ausente da atualização OTA normal. A Shelly publica um ZIP separado que instala `com.google.android.webview` **119.0.6045.194**.                                                                                                                                                                                                        |
| Acesso root | Por verificar neste modelo. A atualização OTA declara uma compilação de base `userdebug` (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), pelo que `adb root` poderá funcionar **se** for possível estabelecer uma ligação ADB. Falta confirmá-lo numa unidade.                                                          |
| Lançamento  | Por volta de setembro de 2023 (estimativa). A Shelly mostrou o Wall Display pela primeira vez na IFA de Berlim, em setembro de 2023 ([notícia sobre a gama da Shelly na IFA de Berlim de 2023, Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/)). |

Consulte a [página da família Wall Display](/pt-pt/hardware/panels/shelly/) para conhecer a fundamentação do modelo de acesso, ver os pontos de acesso das atualizações OTA (canal `WallDisplay`) e consultar o histórico de versões do firmware.

<a id="source"></a>

## Fonte

[Base de conhecimento do Shelly Wall Display](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
