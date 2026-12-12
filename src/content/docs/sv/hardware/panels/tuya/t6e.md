---
title: Tuya T6E
description: Hårdvarufakta, varianter i handeln och begränsningar i Panel Assistant-profilen för T6E med Android och 4-tumsskärm.
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 tum, 480 × 480
support: Otestad
sold_as:
  - brand: Smatek
    name: T6E
    note: Android 8.1 med Tuya Zigbee
  - brand: Zemismart
    name: T6E
    note: 4-tumspanel för EU
  - brand: Avatto
    name: T6E
    note: Android-version med PX30
  - brand: MOES
    name: T6E
    note: Android-version med 4-tumsskärm
evidence: [documented]
sourceCommit: f48cae37b1569e09b02fb20336a54a662dfcbac6
---

Android-versionen av T6E är en panel för infällt väggmontage med en 4-tumsskärm på 480 × 480 pixlar. Smatek anger Rockchip PX30, Android 8.1, 1 GB RAM, 8 GB lagringsutrymme, Wi-Fi på 2,4 GHz, BLE och en Tuya Zigbee-gateway. [Smatek S6E](/sv/hardware/panels/smatek/s6e/) är en närbesläktad konstruktion med två trådbundna reläer. [Jämförelse av Tuya-paneler](https://pages.tuya.com/iot/Touch-Control-Panel), [produktsida för Smatek T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

<a id="also-sold-as"></a>

## Säljs också som

- Zemismart listar en 4-tums T6E för EU i Tuya- och Alexa-varianter. [Annons för Zemismart T6E](https://www.zemismart.com/products/t6e).
- Handboken för en Avatto T6E anger PX30 och Android 8.1. Avatto använder också T6E för en version med Linux och RK3308B-S som heter Smart Control Panel S. Kontrollera operativsystemet och processorn i den aktuella annonsen. [Handbok för T6E med Android (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [produktsida för T6E med Linux](https://avattoeg.com/product/smart-control-panel-s/).
- En återförsäljare listar en 4-tums Android-panel från MOES som T6E. [Återförsäljarens annons för MOES T6E](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Profil i Panel Assistant

I utgåvor som matchar profilen för Sonoff NSPanel Pro enbart på gemensamma Android-identifierare kan en T6E eller S6E få Sonoffs namn och inställningar om modell- eller enhetsnamnet innehåller `px30` eller `rk3326` eller om produktversionen börjar med `s6_android_`. Sonoff-profilen förutsätter Sonoffs katalog för Zigbee-gatewayen och att det inbyggda navigeringsfältet är dolt. Den känner igen eWeLink-paketet för startskärmen och saknar mappning för reläerna på S6E. [Rapport om en installerad avbildning på ett möjligt S6E-kort](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [diskussion med T6E-ägare](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

Ägare av S6E beskriver en Zigbee-radio på `ttyS5`, ett test där Sonoffs gatewaykatalog behövde skapas och reläledningar vid `gpio114` och `gpio115`. Den som underhåller Tools såg också att en T6E och en Sonoff 86P hade liknande systemkomponenter men hanterade utsändningar från appar som inte var systemappar på olika sätt. Installation med Panel Assistant samt radio- och relästyrning är fortfarande overifierade på dessa varianter. [Rapport om Zigbees serieport](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [rapport om gatewaykatalogen](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [rapport om S6E-reläer](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [jämförelse av fast programvara för T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
