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
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

Android-versionen av T6E är en panel för infällt väggmontage med en 4-tumsskärm på 480 × 480 pixlar. Smatek anger Rockchip PX30, Android 8.1, 1 GB RAM, 8 GB lagringsutrymme, Wi-Fi på 2,4 GHz, BLE och en Tuya Zigbee-gateway. [Smatek S6E](/sv/hardware/panels/smatek/s6e/) är en närbesläktad konstruktion med två trådbundna reläer. [Jämförelse av Tuya-paneler](https://pages.tuya.com/iot/Touch-Control-Panel), [produktsida för Smatek T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

:::caution[Se upp för RK3308-paneler med Linux (`TPP01-Z`)]
Under samma produktannons kan det finnas 4-tums Tuya-paneler som ser likadana ut men har Rockchip RK3308 (256 MB RAM, 256 MB SPI NAND, Linux 5.10). De märks ofta `TPP01-Z` eller Smatek `P6EL` Linux. De kan inte köra Android-appar eller Panel Assistant. Endast enheter med Rockchip PX30 och Android 8.1 (`T6E`, `S6E` och Sznaner `86M`, `FX` och `F7`, med 1–2 GB RAM och 8 GB eMMC) är kompatibla.
:::

<a id="also-sold-as"></a>

## Säljs också som

- Zemismart listar en 4-tums T6E för EU i Tuya- och Alexa-varianter. [Annons för Zemismart T6E](https://www.zemismart.com/products/t6e).
- Handboken för en Avatto T6E anger PX30 och Android 8.1. Avatto använder också T6E för en version med Linux och RK3308B-S som heter Smart Control Panel S. Kontrollera operativsystemet och processorn i den aktuella annonsen. [Handbok för T6E med Android (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [produktsida för T6E med Linux](https://avattoeg.com/product/smart-control-panel-s/).
- En återförsäljare listar en 4-tums Android-panel från MOES som T6E. [Återförsäljarens annons för MOES T6E](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Profil i Panel Assistant

I aktuella utgåvor kan T6E eller S6E få Sonoffs namn och inställningarna för Sonoff NSPanel Pro eftersom profilvalet bara kontrollerar delade Android-identifierare. Det händer om modell- eller enhetsnamnet innehåller `px30` eller `rk3326` eller om produktversionen börjar med `s6_android_`. Sonoff-profilen förväntar sig Sonoffs Zigbee-gatewaykatalog och att det vanliga navigeringsfältet är dolt. Den känner igen eWeLinks startapp och saknar koppling till S6E:s reläer. I Panel Assistant 1.1 omfattas panelerna av de separata experimentella profilerna `smatek-t6e-s6e` (Smatek T6E/S6E) och `sznaner-px30` (Sznaner 86M på 4 tum, FX på 6,8 tum och F7 på 7 tum). De skiljer på enheterna med `px30_evb` vid körning och har ännu inte verifierats på fysisk hårdvara. [Rapport om omskriven avbildning på ett möjligt S6E-kort](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [diskussion bland T6E-ägare](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

Granskning av firmware för båda serierna pekar på Android 8.1 (API 27, `arm64-v8a` och `armeabi-v7a`) med enbart `com.android.webview` (högst Chromium 138) och `ISRG Root X1`, där `ISRG Root X2` saknas. Aktuella Home Assistant-översikter på paneler med API 27 kräver en uppgraderad `com.android.webview` (upp till Chromium 138) eller den inbyggda visningen samt en certifikatkedja till X1 för HTTPS. S6E:s fasta programvara och ägarrapporter beskriver Zigbee på `/dev/ttyS5` (tjänsterna i `/oem/ember-host/bin/*` och `ty_launcher` måste stoppas), en CHT8305-klimatsensor som tillval på `twi.1` och reläledningar som tillval på `gpio114` och `gpio115`. Sznaners avbildningar för `86M`/`FX`/`F7` exponerar `/proc/vendor/relay_{first..forth}` och Zigbee på `/dev/ttyS3`. Installation av Panel Assistant och styrning av reläer och radio har ännu inte verifierats på fysisk hårdvara på de här varianterna. [Rapport om Zigbee-serieporten](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [rapport om gatewaykatalogen](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [rapport om S6E-reläerna](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [jämförelse av T6E-firmware](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
