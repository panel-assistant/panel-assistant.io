---
title: Meta Portal Mini
description: Configure o Panel Assistant no Meta Portal Mini de 8 pol., ainda por testar, e consulte as características do hardware.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 pol., 1280 × 800
support: Por testar
root: Sem acesso root; espera-se que a opção ADB da Meta seja suficiente
webview_ships_with: 'Por verificar neste modelo'
webview_can_reach: 'Por verificar — o firmware só aceita o WebView da Meta, pelo que só a Meta pode disponibilizar uma versão superior. Esta informação resulta da análise do firmware e ainda não foi confirmada num dispositivo'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Por testar.** O Panel Assistant ainda não foi executado num Portal Mini.

Siga os passos para o [Portal 10" (2.ª geração)](/pt-pt/hardware/panels/meta/portal-10-gen2/). Espera-se que também funcionem neste modelo.

<a id="set-it-up"></a>

## Configuração

1. Leia [Antes de comprar](/pt-pt/hardware/panels/meta/portal-10-gen2/#before-you-buy). Tem de manter a sessão iniciada na sua conta do Facebook. Caso contrário, poderá não conseguir voltar a ativar o ADB.
2. [Ative o ADB](/pt-pt/hardware/panels/meta/portal-10-gen2/#enabling-adb) (depuração USB). Por predefinição, fica desativado após reiniciar.
3. [Instale o Panel Assistant](/pt-pt/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). No Portal Mini, o valor inicial de **Zoom (%)** é 100, não 85. Altere-o apenas se o painel de controlo não for apresentado corretamente.
4. Opcional: ative a opção **Manter o ADB por USB ativo** na aplicação do painel. Após reiniciar, esta opção pode reativar a depuração USB, mas não a depuração pela rede.

As [atualizações](/pt-pt/hardware/panels/meta/portal-10-gen2/#updates) normais não requerem depuração por USB nem pela rede.

Em seguida, consulte [o que funciona](/pt-pt/hardware/panels/meta/portal-10-gen2/#what-works), as [limitações atuais](/pt-pt/hardware/panels/meta/portal-10-gen2/#current-limitations) e a secção sobre [privacidade](/pt-pt/hardware/panels/meta/portal-10-gen2/#privacy).

Recorra à [reposição de fábrica](/pt-pt/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) apenas em último recurso. Apaga tudo, incluindo a aplicação do painel e as respetivas definições. Para voltar a configurar o dispositivo, tem de iniciar sessão na Meta.

Um proprietário indica que o Portal Mini se identifica como `omni`, pelo que recebe o [perfil da família Meta Portal](/pt-pt/hardware/panels/meta/#how-to-tell-which-model-you-have). Se tiver um Portal Mini, [comunique o nome de código do dispositivo](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

## Hardware

|               | Portal Mini                                                   |
| ------------- | ------------------------------------------------------------- |
| Ecrã          | 8 pol., 1280×800                                              |
| SoC           | Qualcomm QCS605                                               |
| RAM           | 3 GB LPDDR4X                                                  |
| Armazenamento | 8 GB                                                          |
| Android       | 10                                                            |
| Áudio         | Altifalante; microfones por confirmar                         |
| Ligações      | Wi-Fi 5, Bluetooth 5.0 e USB-C atrás da grelha do altifalante |
| Lançamento    | 2019                                                          |

## Firmware

Consulte as compilações no [catálogo de firmware do Portal Mini](/pt-pt/hardware/firmware/builds/meta-portal-mini-8/).

Segundo a investigação da comunidade, o firmware `3051355900018050` foi testado como alvo da [CVE-2026-43499](/pt-pt/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). O Panel Assistant não precisa deste exploit nem o testou.

<a id="sources"></a>

## Fontes

- [TechInsights, desmontagem do Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804), sobre o processador QCS605.
- [Wikipédia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal), sobre o ecrã, a memória, o armazenamento, a versão do Android, as ligações e o lançamento.
