---
title: Tuya T6E
description: Hardwareoplysninger, salgsvarianter og begrænsninger for Panel Assistant-profilen til T6E med 4-tommers skærm og Android.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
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
    note: 4-tommers panel til EU
  - brand: Avatto
    name: T6E
    note: PX30-udgave med Android
  - brand: MOES
    name: T6E
    note: 4-tommers udgave med Android
evidence: [documented]
---

Kontrollér inden køb, at der står **Rockchip PX30** og **Android 8.1** i annoncen. Panel Assistant er endnu ikke verificeret på nogen T6E.

Nogle 4-tommers Tuya-paneler ser identiske ud, men kører Linux og kan ikke køre Panel Assistant. Forhandlere sælger begge typer i de samme annoncer. Linux-panelerne er typisk mærket `TPP01-Z` eller Smatek `P6EL` og har en Rockchip RK3308 og 256 MB RAM.

## Hardware

Smatek angiver følgende komponenter. Andre mærker kan afvige.

- 4-tommers skærm til indbygning i væggen, 480 × 480
- 1 GB RAM og 8 GB lagerplads
- 2,4 GHz Wi-Fi, Bluetooth Low Energy (BLE) og en Tuya Zigbee-gateway
- To **mikrofoner** og en **højttaler** på 1 W. Stemmefunktioner er ikke testet

Kilder: [Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/), [Tuya](https://pages.tuya.com/iot/Touch-Control-Panel).

<a id="also-sold-as"></a>

## Sælges også som

- [Zemismart](https://www.zemismart.com/products/t6e): 4-tommers panel til EU i en Tuya- eller Alexa-udgave.
- Avatto: Én T6E har [PX30 og Android 8.1](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf). En anden T6E, [Smart Control Panel S](https://avattoeg.com/product/smart-control-panel-s/), kører Linux på en RK3308B-S.
- MOES: 4-tommers T6E med Android ifølge [en forhandlers annonce](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Profil i Panel Assistant

Brug Panel Assistant 1.1 eller nyere. Appen genkender disse paneler og anvender en af to eksperimentelle profiler, som endnu ikke er verificeret på fysiske paneler:

- `smatek-t6e-s6e`: Smatek T6E og den beslægtede [S6E](/da/hardware/panels/smatek/s6e/)
- `sznaner-px30`: Sznaner 86M på 4 tommer, FX på 6,8 tommer og F7 på 7 tommer

Profilerne styrer hverken relæerne eller Zigbee-radioen.

**Forkert profil:** Versioner før 1.1 kan give en T6E eller S6E samme navn og indstillinger som Sonoff NSPanel Pro. Version 1.1 gør det stadig, hvis produktversionen begynder med `s6_android_`, eller hvis eWeLink-software er installeret. Rapporter: [panel med udskiftet firmware, muligvis en S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [T6E-ejer](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

**WebView:** Aktuelle Home Assistant-betjeningspaneler kræver en nyere version af `com.android.webview` end den, panelet leveres med. Den nyeste version, panelet understøtter, er Chromium 138. Det er ikke bekræftet, at [opdateringen](/da/hardware/guides/update-the-webview/) virker på dette panel.

**HTTPS:** Et Let's Encrypt-certifikat skal have en certifikatkæde, der fører til `ISRG Root X1`, fordi firmwaren mangler `ISRG Root X2`. [Ret en certifikatfejl](/da/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="reported-wiring"></a>

## Rapporterede forbindelser

| Komponent    | S6E                               | Sznaner 86M, FX og F7               |
| ------------ | --------------------------------- | ----------------------------------- |
| Zigbee-radio | `/dev/ttyS5`                      | `/dev/ttyS3`                        |
| Relæer       | `gpio114` og `gpio115` (valgfrie) | `/proc/vendor/relay_{first..forth}` |
| Klimasensor  | CHT8305 på `twi.1` (valgfri)      | Ikke registreret                    |

På S6E skal `/oem/ember-host/bin/*` og `ty_launcher` stoppes, før anden software kan bruge Zigbee-radioen.

Fra firmwareanalyse og ejerrapporter: [Zigbee-serieporten](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [gatewaymappen](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [S6E-relæer](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [sammenligning af T6E-firmware](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
