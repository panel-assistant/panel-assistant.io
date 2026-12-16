---
title: Tuya T6E
description: Maskinvareopplysninger, salgsvarianter og begrensninger i Panel Assistant-profilen for 4-tommerspanelet T6E med Android.
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 tommer, 480 × 480
support: Ikke testet
sold_as:
  - brand: Smatek
    name: T6E
    note: Android 8.1 med Tuya Zigbee
  - brand: Zemismart
    name: T6E
    note: 4-tommers EU-panel
  - brand: Avatto
    name: T6E
    note: Android-variant med PX30
  - brand: MOES
    name: T6E
    note: 4-tommers Android-variant
evidence: [documented]
---

Android-varianten av T6E er et 4-tommers panel for innfelt veggmontering med 480 × 480 piksler. Smatek oppgir Rockchip PX30, Android 8.1, 1 GB RAM, 8 GB lagringsplass, Wi-Fi på 2,4 GHz, BLE og en Tuya Zigbee-gateway. [Smatek S6E](/nb/hardware/panels/smatek/s6e/) har en beslektet utforming og to kablede releer. [Tuyas panelsammenligning](https://pages.tuya.com/iot/Touch-Control-Panel), [Smateks produktside for T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

:::caution[Se opp for RK3308-paneler med Linux (`TPP01-Z`)]
Under samme salgsoppføring kan du finne 4-tommers Tuya-paneler som ser like ut, men har Rockchip RK3308 (256 MB RAM, 256 MB SPI NAND, Linux 5.10). De er ofte merket `TPP01-Z` eller Smatek `P6EL` Linux. De kan ikke kjøre Android-apper eller Panel Assistant. Bare Rockchip PX30-enhetene med Android 8.1 (`T6E`, `S6E` og Sznaner `86M`, `FX` og `F7`, med 1–2 GB RAM og 8 GB eMMC) er kompatible.
:::

<a id="also-sold-as"></a>

## Selges også som

- Zemismart viser et 4-tommers T6E for EU i Tuya- og Alexa-utgaver. [Zemismarts produktoppføring for T6E](https://www.zemismart.com/products/t6e).
- Bruksanvisningen for én Avatto T6E oppgir PX30 og Android 8.1. Avatto bruker også T6E om en variant med Linux og RK3308B-S, som heter Smart Control Panel S. Sjekk operativsystemet og prosessoren i den aktuelle produktoppføringen. [Bruksanvisning for T6E med Android (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [produktside for T6E med Linux](https://avattoeg.com/product/smart-control-panel-s/).
- En forhandler har en produktoppføring for et 4-tommers MOES-panel med Android under navnet T6E. [Forhandlerens produktoppføring for MOES T6E](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Profil i Panel Assistant

I dagens utgivelser kan en T6E eller S6E få Sonoff-navnet og innstillingene for Sonoff NSPanel Pro fordi profilvalget bare ser etter felles Android-identifikatorer. Det skjer hvis modell- eller enhetsnavnet inneholder `px30` eller `rk3326`, eller produktversjonen begynner med `s6_android_`. Sonoff-profilen forventer Sonoffs Zigbee-gatewaymappe og at det innebygde navigasjonsfeltet er skjult. Den kjenner igjen eWeLink-startappen og har ingen relétilordning for S6E. I Panel Assistant 1.1 dekkes panelene av de egne eksperimentelle profilene `smatek-t6e-s6e` (Smatek T6E/S6E) og `sznaner-px30` (Sznaner 86M 4 tommer, FX 6,8 tommer og F7 7 tommer). De skiller enhetene med `px30_evb` under kjøring og er ennå ikke verifisert på fysisk maskinvare. [Rapport om flashet avbildning på et mulig S6E-kort](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [diskusjon blant T6E-eiere](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

Analyse av fastvaren for begge familiene tyder på Android 8.1 (API 27, `arm64-v8a` + `armeabi-v7a`) med kun `com.android.webview` (høyst Chromium 138) og `ISRG Root X1`, uten `ISRG Root X2`. Nyere Home Assistant-dashbord på API 27-paneler krever en oppgradert `com.android.webview` (opp til Chromium 138) eller den innebygde visningen, samt en sertifikatkjede til X1 ved HTTPS. S6E-fastvaren og eierrapporter beskriver en Zigbee-radio på `/dev/ttyS5` (tjenestene i `/oem/ember-host/bin/*` og `ty_launcher` må stanses), en valgfri CHT8305-klimasensor på `twi.1` og valgfrie relélinjer på `gpio114` og `gpio115`. Sznaner-avbildningene for `86M`/`FX`/`F7` eksponerer `/proc/vendor/relay_{first..forth}` og Zigbee på `/dev/ttyS3`. Installasjon av Panel Assistant og styring av releer og radio på disse variantene er foreløpig ikke verifisert på fysisk maskinvare. [Rapport om Zigbee-serieporten](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [rapport om gatewaymappen](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [rapport om S6E-releene](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [sammenligning av T6E-fastvare](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
