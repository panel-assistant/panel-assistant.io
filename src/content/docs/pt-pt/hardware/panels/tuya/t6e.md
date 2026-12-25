---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: Tuya T6E
description: Dados de hardware, variantes à venda e limitações do perfil do Panel Assistant para o T6E de 4 polegadas com Android.
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 polegadas, 480 × 480
support: Não testado
sold_as:
  - brand: Smatek
    name: T6E
    note: Android 8.1 com Zigbee da Tuya
  - brand: Zemismart
    name: T6E
    note: Painel de 4 polegadas para a UE
  - brand: Avatto
    name: T6E
    note: Versão Android com PX30
  - brand: MOES
    name: T6E
    note: Versão Android de 4 polegadas
evidence: [documented]
---

Antes de comprar, confirme que o anúncio indica **Rockchip PX30** e **Android 8.1**. O funcionamento do Panel Assistant ainda não foi verificado em nenhum T6E.

Alguns painéis Tuya de 4 polegadas são visualmente idênticos, mas usam Linux e não conseguem executar o Panel Assistant. Os vendedores incluem ambas as versões nos mesmos anúncios. As versões com Linux costumam ter a referência `TPP01-Z` ou Smatek `P6EL`, com um Rockchip RK3308 e 256 MB de RAM.

## Hardware

A Smatek indica os seguintes componentes. Os de outras marcas podem variar.

- Ecrã de 4 polegadas para encastrar na parede, 480 × 480
- 1 GB de RAM e 8 GB de armazenamento
- Wi-Fi de 2,4 GHz, Bluetooth Low Energy (BLE) e um gateway Zigbee da Tuya
- Dois **microfones** e um **altifalante** de 1 W. As funções de voz não foram testadas

Fontes: [Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/), [Tuya](https://pages.tuya.com/iot/Touch-Control-Panel).

<a id="also-sold-as"></a>

## Também vendido como

- [Zemismart](https://www.zemismart.com/products/t6e): painel de 4 polegadas para a UE, na versão Tuya ou Alexa.
- Avatto: uma versão do T6E tem [PX30 e Android 8.1](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf). Outra versão do T6E, o [Smart Control Panel S](https://avattoeg.com/product/smart-control-panel-s/), usa Linux num RK3308B-S.
- MOES: T6E de 4 polegadas com Android, segundo o [anúncio de um revendedor](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Perfil do Panel Assistant

Use o Panel Assistant 1.1 ou posterior. Reconhece estes painéis e aplica um de dois perfis experimentais, ainda por verificar em painéis reais:

- `smatek-t6e-s6e`: Smatek T6E e o modelo semelhante [S6E](/pt-pt/hardware/panels/smatek/s6e/)
- `sznaner-px30`: Sznaner 86M de 4 polegadas, FX de 6,8 polegadas e F7 de 7 polegadas

Estes perfis não controlam os relés nem o rádio Zigbee.

**Perfil incorreto:** as versões anteriores à 1.1 podem atribuir a um T6E ou S6E o nome e as definições do Sonoff NSPanel Pro. A versão 1.1 ainda o faz se a versão do produto começar por `s6_android_` ou se estiver instalado software eWeLink. Relatos: [painel com firmware substituído, possivelmente um S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [proprietário de um T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

**WebView:** os painéis de controlo atuais do Home Assistant precisam de uma versão do `com.android.webview` mais recente do que a que vem instalada no painel. A versão mais recente que o painel suporta é o Chromium 138. Ainda não se confirmou se é possível [atualizar o WebView](/pt-pt/hardware/guides/update-the-webview/) neste painel.

**HTTPS:** a cadeia de um certificado da Let's Encrypt tem de terminar em `ISRG Root X1`, porque o firmware não inclui `ISRG Root X2`. [Corrigir um erro de certificado](/pt-pt/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="reported-wiring"></a>

## Ligações indicadas nos relatos

| Componente       | S6E                               | Sznaner 86M, FX e F7                |
| ---------------- | --------------------------------- | ----------------------------------- |
| Rádio Zigbee     | `/dev/ttyS5`                      | `/dev/ttyS3`                        |
| Relés            | `gpio114` e `gpio115` (opcionais) | `/proc/vendor/relay_{first..forth}` |
| Sensor climático | CHT8305 em `twi.1` (opcional)     | Sem registo                         |

No S6E, é necessário parar `/oem/ember-host/bin/*` e `ty_launcher` antes de outro software poder usar o rádio Zigbee.

Com base na análise do firmware e em relatos de proprietários: [ligação série Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [pasta do gateway](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [relés do S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [comparação de firmware do T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
