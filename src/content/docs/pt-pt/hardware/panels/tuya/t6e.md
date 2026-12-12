---
sourceCommit: f48cae37b1569e09b02fb20336a54a662dfcbac6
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

<a id="also-sold-as"></a>

## Também vendido como

- A Zemismart anuncia um T6E de 4 polegadas para a UE, em versões Tuya e Alexa. [Anúncio do Zemismart T6E](https://www.zemismart.com/products/t6e).
- O manual de uma versão do Avatto T6E indica PX30 e Android 8.1. A Avatto também usa T6E para uma versão com Linux e RK3308B-S, chamada Smart Control Panel S. Confirme o sistema operativo e o processador no anúncio exato. [Manual do T6E com Android (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [página do T6E com Linux](https://avattoeg.com/product/smart-control-panel-s/).
- Um revendedor anuncia um painel MOES de 4 polegadas com Android como T6E. [Anúncio do MOES T6E](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Perfil do Panel Assistant

Nas versões em que o perfil do Sonoff NSPanel Pro é selecionado apenas com base em identificadores Android partilhados, um nome de modelo ou de dispositivo que contenha `px30` ou `rk3326`, ou uma versão de produto que comece por `s6_android_`, pode atribuir a um T6E ou S6E o nome e as definições da Sonoff. O perfil da Sonoff espera encontrar a pasta do gateway Zigbee da Sonoff e que a barra de navegação nativa esteja oculta. Reconhece o pacote do iniciador eWeLink e não inclui um mapeamento para os relés do S6E. [Relato sobre uma imagem gravada numa possível placa S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [discussão entre proprietários de T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

Os relatos de proprietários de S6E descrevem um rádio Zigbee em `ttyS5`, um teste que exigiu a criação da pasta do gateway da Sonoff e linhas de relé em `gpio114` e `gpio115`. O responsável pela manutenção do Tools observou também que um T6E e um Sonoff 86P tinham componentes de sistema semelhantes, mas tratavam de forma diferente as mensagens de difusão de aplicações que não eram de sistema. A instalação do Panel Assistant e o controlo do rádio e dos relés nestas variantes continuam por verificar. [Relato sobre a ligação série Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [relato sobre a pasta do gateway](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [relato sobre os relés](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [comparação de firmware do T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
