---
title: Tuya T6E
description: 'Hardwaregegevens, varianten uit het winkelaanbod en beperkingen van het Panel Assistant-profiel voor de 4-inch T6E met Android.'
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
sold_as:
  - brand: Smatek
    name: T6E
    note: 'Android 8.1 met Tuya Zigbee'
  - brand: Zemismart
    name: T6E
    note: '4-inch paneel voor de EU'
  - brand: Avatto
    name: T6E
    note: 'Android-uitvoering met PX30'
  - brand: MOES
    name: T6E
    note: '4-inch uitvoering met Android'
evidence: [documented]
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

De T6E met Android is een 4-inch inbouwpaneel voor de wand met 480 × 480 pixels. Smatek vermeldt een Rockchip PX30, Android 8.1, 1 GB RAM, 8 GB opslag, wifi op 2.4 GHz, BLE en een Tuya Zigbee-gateway. De [Smatek S6E](/nl/hardware/panels/smatek/s6e/) heeft een verwant ontwerp met twee bedrade relais. [Vergelijking van Tuya-panelen](https://pages.tuya.com/iot/Touch-Control-Panel), [productpagina van de Smatek T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

:::caution[Pas op voor uiterlijk identieke Linux-panelen met RK3308 (TPP01-Z)]
Onder dezelfde advertenties verkopen winkels uiterlijk identieke 4-inch Tuya-panelen met Rockchip RK3308 (256 MB RAM, 256 MB SPI NAND, Linux 5.10), vaak onder de naam `TPP01-Z` of Smatek `P6EL` Linux. Op deze Linux-panelen werken Android-apps en Panel Assistant niet. Alleen varianten met Android 8.1 en Rockchip PX30 zijn compatibel (`T6E`, `S6E` en Sznaner `86M`, `FX`, `F7`, met 1–2 GB RAM en 8 GB eMMC).
:::

## Ook verkocht als

- Zemismart vermeldt een 4-inch T6E voor de EU in een Tuya- en een Alexa-uitvoering. [Zemismart T6E-vermelding](https://www.zemismart.com/products/t6e).
- De handleiding van een van de Avatto T6E-uitvoeringen vermeldt PX30 en Android 8.1. Avatto gebruikt de naam T6E ook voor een Linux-uitvoering met RK3308B-S, de Smart Control Panel S. Controleer het besturingssysteem en de processor in de specifieke productvermelding. [Handleiding van de Android T6E (pdf)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [productpagina van de Linux T6E](https://avattoeg.com/product/smart-control-panel-s/).
- Een winkel biedt een 4-inch Android-paneel van MOES aan als T6E. [MOES T6E bij de winkel](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

## Panel Assistant-profiel

In de huidige releases die het profiel voor de Sonoff NSPanel Pro uitsluitend op basis van gedeelde Android-identificaties selecteren, kan een T6E of S6E de naam en instellingen van de Sonoff krijgen als de model- of apparaatnaam `px30` of `rk3326` bevat of de productversie met `s6_android_` begint. Het Sonoff-profiel verwacht de map voor de Sonoff Zigbee-gateway en gaat ervan uit dat de ingebouwde navigatiebalk is onderdrukt. Het herkent het eWeLink-launcherpakket en bevat geen toewijzing voor de relais van de S6E. In Panel Assistant 1.1 hebben deze panelen aparte experimentele profielen, `smatek-t6e-s6e` (Smatek T6E/S6E) en `sznaner-px30` (Sznaner 86M van 4 inch, FX van 6,8 inch en F7 van 7 inch). Ze onderscheiden tijdens gebruik de modellen met de gedeelde ID `px30_evb` en zijn nog niet op echte hardware geverifieerd. [Melding over een geflasht firmware-image op een vermoedelijke S6E-printplaat](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [discussie van T6E-eigenaren](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

Uit firmwareanalyse van beide families blijkt dat ze Android 8.1 (API 27, `arm64-v8a` + `armeabi-v7a`) gebruiken, alleen `com.android.webview` toelaten (maximaal Chromium 138) en `ISRG Root X1` bevatten, zonder `ISRG Root X2`. Voor moderne Home Assistant-dashboards hebben API 27-panelen een bijgewerkte `com.android.webview` (tot Chromium 138) of de ingebouwde renderer nodig. Voor HTTPS is een certificaatketen naar X1 vereist. S6E-firmware en eigenaarsrapporten wijzen op een Zigbee-radio op `/dev/ttyS5` (waarvoor de processen van `/oem/ember-host/bin/*` en `ty_launcher` tot stilstand moeten worden gebracht), optionele klimaatmetingen met CHT8305 op `twi.1` en optionele relaislijnen op `gpio114` en `gpio115`. Images voor Sznaner `86M`/`FX`/`F7` bieden `/proc/vendor/relay_{first..forth}` en Zigbee op `/dev/ttyS3`. Installatie van Panel Assistant en de besturing van relais en radio zijn op deze varianten nog niet op echte hardware geverifieerd. [Melding over de seriële Zigbee-verbinding](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [melding over de gatewaymap](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [melding over de S6E-relais](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [firmwarevergelijking voor de T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
