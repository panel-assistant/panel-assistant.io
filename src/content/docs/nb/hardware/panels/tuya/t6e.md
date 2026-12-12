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

<a id="also-sold-as"></a>

## Selges også som

- Zemismart viser et 4-tommers T6E for EU i Tuya- og Alexa-utgaver. [Zemismarts produktoppføring for T6E](https://www.zemismart.com/products/t6e).
- Bruksanvisningen for én Avatto T6E oppgir PX30 og Android 8.1. Avatto bruker også T6E om en variant med Linux og RK3308B-S, som heter Smart Control Panel S. Sjekk operativsystemet og prosessoren i den aktuelle produktoppføringen. [Bruksanvisning for T6E med Android (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [produktside for T6E med Linux](https://avattoeg.com/product/smart-control-panel-s/).
- En forhandler har en produktoppføring for et 4-tommers MOES-panel med Android under navnet T6E. [Forhandlerens produktoppføring for MOES T6E](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Profil i Panel Assistant

I utgivelser der Panel Assistant velger Sonoff NSPanel Pro-profilen utelukkende ut fra felles Android-identifikatorer, kan et modell- eller enhetsnavn som inneholder `px30` eller `rk3326`, eller en produktversjon som begynner med `s6_android_`, føre til at T6E eller S6E får Sonoff-navnet og Sonoff-innstillingene. Sonoff-profilen forventer Sonoffs Zigbee-gatewaymappe og at Androids egen navigasjonslinje er skjult. Den gjenkjenner pakken for eWeLink-startappen og har ingen tilordning for S6E-releene. [Rapport om et fastvarebilde på et mulig S6E-kort](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [diskusjon blant T6E-eiere](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

S6E-eiere beskriver en Zigbee-radio på `ttyS5`, en test som krevde at Sonoff-gatewaymappen ble opprettet, og relélinjer på `gpio114` og `gpio115`. Vedlikeholderen av Tools observerte også at en T6E og en Sonoff 86P hadde lignende systemkomponenter, men håndterte kringkastede meldinger fra andre apper enn systemapper ulikt. Installasjon av Panel Assistant og styring av radio og releer er fortsatt ikke bekreftet på disse variantene. [Rapport om Zigbee-serieporten](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [rapport om gatewaymappen](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [rapport om S6E-releene](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [sammenligning av T6E-fastvare](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
