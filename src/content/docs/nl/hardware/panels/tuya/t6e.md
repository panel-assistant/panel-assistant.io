---
title: Tuya T6E
description: Hardwaregegevens, verkrijgbare uitvoeringen en beperkingen van het Panel Assistant-profiel voor de T6E van 4 inch met Android.
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 inch, 480 × 480
support: Niet getest
sold_as:
  - brand: Smatek
    name: T6E
    note: Android 8.1 met Tuya Zigbee
  - brand: Zemismart
    name: T6E
    note: paneel van 4 inch voor de EU
  - brand: Avatto
    name: T6E
    note: Android-uitvoering met PX30
  - brand: MOES
    name: T6E
    note: uitvoering van 4 inch met Android
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Controleer vóór aankoop of de productbeschrijving **Rockchip PX30** en **Android 8.1** vermeldt. De werking van Panel Assistant is nog op geen enkele T6E bevestigd.

Sommige Tuya-panelen van 4 inch zien er identiek uit, maar draaien op Linux en kunnen Panel Assistant niet uitvoeren. Winkels bieden beide varianten onder dezelfde productvermelding aan. De Linux-varianten heten meestal `TPP01-Z` of Smatek `P6EL` en hebben een Rockchip RK3308 en 256 MB RAM.

## Hardware

Smatek vermeldt de volgende onderdelen. Bij andere merken kunnen ze verschillen.

- Inbouwscherm van 4 inch voor de wand, 480 × 480 pixels
- 1 GB RAM en 8 GB opslag
- Wifi op 2,4 GHz, Bluetooth Low Energy (BLE) en een Tuya Zigbee-gateway
- Twee **microfoons** en een **luidspreker** van 1 W. Spraakbediening is niet getest

Bronnen: [Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/), [Tuya](https://pages.tuya.com/iot/Touch-Control-Panel).

<a id="also-sold-as"></a>

## Ook verkocht als

- [Zemismart](https://www.zemismart.com/products/t6e): paneel van 4 inch voor de EU, in een Tuya- of Alexa-uitvoering.
- Avatto: één T6E-uitvoering heeft een [PX30 en Android 8.1](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf). Een andere T6E, de [Smart Control Panel S](https://avattoeg.com/product/smart-control-panel-s/), draait op Linux met een RK3308B-S.
- MOES: T6E van 4 inch met Android, volgens een [productvermelding van een winkel](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Panel Assistant-profiel

Gebruik Panel Assistant 1.1 of nieuwer. Panel Assistant herkent deze panelen en past een van de twee experimentele profielen toe. Beide profielen zijn nog niet op echte panelen geverifieerd:

- `smatek-t6e-s6e`: Smatek T6E en de verwante [S6E](/nl/hardware/panels/smatek/s6e/)
- `sznaner-px30`: Sznaner 86M van 4 inch, FX van 6,8 inch en F7 van 7 inch

Deze profielen sturen de relais en de Zigbee-radio niet aan.

**Verkeerd profiel:** versies vóór 1.1 kunnen een T6E of S6E de naam en instellingen van de Sonoff NSPanel Pro geven. Versie 1.1 doet dit nog steeds als de productversie met `s6_android_` begint of als er eWeLink-software is geïnstalleerd. Meldingen: [paneel met vervangen firmware, mogelijk een S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [T6E-eigenaar](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

**WebView:** de huidige Home Assistant-dashboards vereisen een nieuwere versie van `com.android.webview` dan de meegeleverde versie. De nieuwste versie die het paneel aankan, is Chromium 138. Of [bijwerken](/nl/hardware/guides/update-the-webview/) op dit paneel werkt, is nog niet bevestigd.

**HTTPS:** de certificaatketen van een Let's Encrypt-certificaat moet eindigen bij `ISRG Root X1`, omdat `ISRG Root X2` in de firmware ontbreekt. [Een certificaatfout oplossen](/nl/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="reported-wiring"></a>

## Gemelde aansluitingen

| Onderdeel     | S6E                                | Sznaner 86M, FX en F7               |
| ------------- | ---------------------------------- | ----------------------------------- |
| Zigbee-radio  | `/dev/ttyS5`                       | `/dev/ttyS3`                        |
| Relais        | `gpio114` en `gpio115` (optioneel) | `/proc/vendor/relay_{first..forth}` |
| Klimaatsensor | CHT8305 op `twi.1` (optioneel)     | Niet vastgelegd                     |

Op de S6E moet je `/oem/ember-host/bin/*` en `ty_launcher` stoppen voordat andere software de Zigbee-radio kan gebruiken.

Uit firmwareanalyse en meldingen van eigenaren: [seriële Zigbee-verbinding](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [gatewaymap](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [S6E-relais](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [firmwarevergelijking voor de T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
