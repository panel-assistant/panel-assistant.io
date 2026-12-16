---
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
title: Tuya T6E
description: Dados de hardware, variantes à venda e limitações do perfil do Panel Assistant para o T6E de 4 polegadas com Android.
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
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

O T6E com Android é um painel de encastrar de 4 polegadas, com resolução de 480 × 480. A Smatek indica um Rockchip PX30, Android 8.1, 1 GB de RAM, 8 GB de armazenamento, Wi-Fi de 2,4 GHz, BLE e um gateway Zigbee da Tuya. O [Smatek S6E](/pt-pt/hardware/panels/smatek/s6e/) é um modelo semelhante com dois relés com fios. [Comparação de painéis da Tuya](https://pages.tuya.com/iot/Touch-Control-Panel), [página do Smatek T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

:::caution[Cuidado com os modelos semelhantes RK3308 com Linux (TPP01-Z)]
Há vendedores que incluem nos mesmos anúncios de painéis Tuya de 4 polegadas unidades visualmente idênticas com Rockchip RK3308 (256 MB de RAM, 256 MB de NAND SPI, Linux 5.10). Costumam ter a referência `TPP01-Z` ou Smatek `P6EL` Linux. Essas unidades com Linux não executam aplicações Android nem o Panel Assistant. São compatíveis apenas as unidades com Android 8.1 e Rockchip PX30 (`T6E`, `S6E` e Sznaner `86M`, `FX`, `F7`, com 1–2 GB de RAM e 8 GB de eMMC).
:::

<a id="also-sold-as"></a>

## Também vendido como

- A Zemismart anuncia um T6E de 4 polegadas para a UE, em versões Tuya e Alexa. [Anúncio do Zemismart T6E](https://www.zemismart.com/products/t6e).
- O manual de uma versão do Avatto T6E indica PX30 e Android 8.1. A Avatto também usa T6E para uma versão com Linux e RK3308B-S, chamada Smart Control Panel S. Confirme o sistema operativo e o processador no anúncio exato. [Manual do T6E com Android (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [página do T6E com Linux](https://avattoeg.com/product/smart-control-panel-s/).
- Um revendedor anuncia um painel MOES de 4 polegadas com Android como T6E. [Anúncio do MOES T6E](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Perfil do Panel Assistant

Nas versões atuais que selecionam o perfil do Sonoff NSPanel Pro apenas com base em identificadores Android partilhados, um nome de modelo ou de dispositivo que contenha `px30` ou `rk3326`, ou uma versão de produto que comece por `s6_android_`, pode atribuir a um T6E ou S6E o nome e as definições da Sonoff. O perfil da Sonoff espera encontrar a pasta do gateway Zigbee da Sonoff e que a barra de navegação nativa esteja oculta. Reconhece o pacote do iniciador eWeLink e não inclui um mapeamento para os relés do S6E. No Panel Assistant 1.1, os perfis experimentais dedicados `smatek-t6e-s6e` (Smatek T6E/S6E) e `sznaner-px30` (Sznaner 86M de 4 polegadas, FX de 6,8 polegadas e F7 de 7 polegadas) abrangem estes painéis. Ambos distinguem em execução dispositivos com o identificador partilhado `px30_evb` e continuam por verificar em hardware real. [Relato sobre uma imagem gravada numa possível placa S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [discussão entre proprietários de T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

A análise do firmware das duas famílias indica Android 8.1 (API 27, `arm64-v8a` + `armeabi-v7a`) com suporte exclusivo para `com.android.webview` (limite no Chromium 138) e `ISRG Root X1` sem `ISRG Root X2`. Os painéis de controlo atuais do Home Assistant em painéis com API 27 precisam de uma atualização de `com.android.webview` (até Chromium 138) ou do renderizador integrado e, se usarem HTTPS, de uma cadeia de certificados ancorada na X1. O firmware e os relatos de proprietários do S6E descrevem um rádio Zigbee em `/dev/ttyS5`, que requer que `/oem/ember-host/bin/*` e `ty_launcher` não estejam ativos, um sensor climático CHT8305 opcional em `twi.1` e linhas de relé opcionais em `gpio114` e `gpio115`. As imagens dos Sznaner `86M`/`FX`/`F7` disponibilizam `/proc/vendor/relay_{first..forth}` e Zigbee em `/dev/ttyS3`. A instalação do Panel Assistant e o controlo do rádio e dos relés nestas variantes continuam por verificar em hardware real. [Relato sobre a ligação série Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [relato sobre a pasta do gateway](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [relato sobre os relés](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [comparação de firmware do T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
