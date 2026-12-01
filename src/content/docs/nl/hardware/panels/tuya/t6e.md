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
sourceCommit: 1eade83613e2dddb8cd4b94f16689f0b8a18b9be
---

De T6E met Android is een 4-inch inbouwpaneel voor de wand met 480 × 480 pixels. Smatek vermeldt een Rockchip PX30, Android 8.1, 1 GB RAM, 8 GB opslag, wifi op 2.4 GHz, BLE en een Tuya Zigbee-gateway. De [Smatek S6E](/nl/hardware/panels/smatek/s6e/) heeft een verwant ontwerp met twee bedrade relais. [Vergelijking van Tuya-panelen](https://pages.tuya.com/iot/Touch-Control-Panel), [productpagina van de Smatek T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

## Ook verkocht als

- Zemismart vermeldt een 4-inch T6E voor de EU in een Tuya- en een Alexa-uitvoering. [Zemismart T6E-vermelding](https://www.zemismart.com/products/t6e).
- De handleiding van een van de Avatto T6E-uitvoeringen vermeldt PX30 en Android 8.1. Avatto gebruikt de naam T6E ook voor een Linux-uitvoering met RK3308B-S, de Smart Control Panel S. Controleer het besturingssysteem en de processor in de specifieke productvermelding. [Handleiding van de Android T6E (pdf)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [productpagina van de Linux T6E](https://avattoeg.com/product/smart-control-panel-s/).
- Een winkel biedt een 4-inch Android-paneel van MOES aan als T6E. [MOES T6E bij de winkel](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

## Panel Assistant-profiel

In releases die het profiel voor de Sonoff NSPanel Pro uitsluitend op basis van gedeelde Android-identificaties selecteren, kan een T6E of S6E de naam en instellingen van de Sonoff krijgen als de model- of apparaatnaam `px30` of `rk3326` bevat of de productversie met `s6_android_` begint. Het Sonoff-profiel verwacht de map voor de Sonoff Zigbee-gateway en gaat ervan uit dat de ingebouwde navigatiebalk is onderdrukt. Het herkent het eWeLink-launcherpakket en bevat geen toewijzing voor de relais van de S6E. [Melding over een geflasht firmware-image op een vermoedelijke S6E-printplaat](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [discussie van T6E-eigenaren](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

S6E-eigenaren beschrijven een Zigbee-radio op `ttyS5`, een test waarvoor de map voor de Sonoff-gateway moest worden aangemaakt en relaislijnen op `gpio114` en `gpio115`. De beheerder van de Tools merkte daarnaast op dat een T6E en een Sonoff 86P vergelijkbare systeemcomponenten hadden, maar broadcasts van apps die geen systeemapps zijn verschillend verwerkten. De installatie van Panel Assistant en de aansturing van de radio en de relais zijn op deze varianten nog niet geverifieerd. [Melding over de seriële Zigbee-verbinding](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [melding over de gatewaymap](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [melding over de S6E-relais](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [firmwarevergelijking voor de T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
