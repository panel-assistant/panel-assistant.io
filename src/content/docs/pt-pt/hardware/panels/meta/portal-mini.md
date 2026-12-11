---
title: Meta Portal Mini
description: Características do Meta Portal Mini, um Portal de 8 pol. de 2.ª geração com a mesma plataforma Qualcomm QCS605 do Portal 10 pol. (2.ª geração) testado, e o que esperar do Panel Assistant neste modelo.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 pol., 1280 × 800
support: Untested
root: Sem acesso root; espera-se que a opção ADB da Meta seja suficiente
webview_ships_with: 'Por verificar neste modelo'
webview_can_reach: 'Por verificar — no firmware de fábrica do Portal 10 pol. (2.ª geração), confirmou-se que só o WebView da Meta é permitido. Neste modelo, a restrição está por verificar.'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Por testar.** O Panel Assistant ainda não foi executado num Portal Mini. Um proprietário indica que o dispositivo se identifica como `omni`, a mesma plataforma Android que o [Portal 10" (2.ª geração)](/pt-pt/hardware/panels/meta/portal-10-gen2/), pelo que recebe o perfil da família Meta Portal.
:::

O Portal Mini é o Portal de 2.ª geração mais pequeno, com um ecrã de 8 pol. Uma desmontagem publicada identifica o mesmo processador Qualcomm **QCS605** e a mesma quantidade de memória que foram medidos no Portal 10" (2.ª geração). Por isso, espera-se um comportamento semelhante ao desse modelo, à exceção do ecrã.

|               | Portal Mini                                                   | Portal 10" (2.ª geração), medido |
| ------------- | ------------------------------------------------------------- | -------------------------------- |
| Ecrã          | 8 pol., 1280×800                                              | 10,1 pol., 1280×800              |
| SoC           | Qualcomm QCS605 (desmontagem da TechInsights)                 | Qualcomm QCS605                  |
| RAM           | 3 GB LPDDR4X                                                  | Cerca de 3 GB                    |
| Armazenamento | 8 GB                                                          | 6,7 GB para aplicações e dados   |
| Android       | 10                                                            | 10                               |
| Ligações      | Wi-Fi 5, Bluetooth 5.0 e USB-C atrás da grelha do altifalante | Wi-Fi, Bluetooth LE e USB-C      |
| Lançamento    | 2019                                                          | 2019                             |

<a id="setup-and-use"></a>

## Configuração e utilização

<span lang="en">Everything below was measured on the [Portal 10" (2nd gen)](/pt-pt/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform.</span> O comportamento descrito ainda não foi verificado neste modelo. Leia cada secção dessa página:

- [Antes de comprar](/pt-pt/hardware/panels/meta/portal-10-gen2/#before-you-buy), sobre a necessidade de manter a sessão da conta Meta iniciada e de reativar o ADB após reiniciar.
- [Ativar o ADB](/pt-pt/hardware/panels/meta/portal-10-gen2/#enabling-adb) e [instalar o Panel Assistant](/pt-pt/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [O que funciona](/pt-pt/hardware/panels/meta/portal-10-gen2/#what-works) e [limitações atuais](/pt-pt/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Atualizações](/pt-pt/hardware/panels/meta/portal-10-gen2/#updates), [privacidade](/pt-pt/hardware/panels/meta/portal-10-gen2/#privacy) e [reposição de fábrica](/pt-pt/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

No primeiro arranque, a aplicação do painel escolhe o perfil com base nos dados comunicados pelo Portal. Consulte [como a aplicação do painel reconhece um Portal](/pt-pt/hardware/panels/meta/#how-to-tell-which-model-you-have). O nome de código do dispositivo que este modelo comunica é a informação mais útil que um proprietário pode [enviar](https://github.com/panel-assistant/android/issues).

## Firmware

A investigação da comunidade indica o Portal Mini com o nome de código `omni`, firmware `3051355900018050` e kernel `4.9.227-perf+` como alvo testado para a CVE-2026-43499. Consulte a [nota sobre segurança e configuração da família](/pt-pt/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) para conhecer os possíveis benefícios, os limites e a fonte. O Panel Assistant ainda não testou este exploit de forma independente.

Consulte o [catálogo de firmware do Portal Mini](/pt-pt/hardware/firmware/builds/meta-portal-mini-8/) para ver as compilações indexadas, os URLs de transferência originais da Meta e as cópias no Internet Archive.

<a id="sources"></a>

## Fontes

- [TechInsights, desmontagem do Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804), sobre o processador QCS605.
- [Wikipédia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal), sobre o ecrã, a memória, o armazenamento, a versão do Android, as ligações e o lançamento.
