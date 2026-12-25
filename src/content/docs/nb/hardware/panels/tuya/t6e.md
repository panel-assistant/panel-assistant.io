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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Sjekk at det står **Rockchip PX30** og **Android 8.1** i produktoppføringen før du kjøper. Panel Assistant er ennå ikke verifisert på noen T6E.

Noen 4-tommers Tuya-paneler ser helt like ut, men kjører Linux og kan ikke kjøre Panel Assistant. Forhandlere selger begge variantene under samme produktoppføring. Linux-variantene er vanligvis merket `TPP01-Z` eller Smatek `P6EL` og har Rockchip RK3308 og 256 MB RAM.

<a id="hardware"></a>

## Maskinvare

Smatek oppgir følgende komponenter. Andre merker kan avvike.

- 4-tommers skjerm med 480 × 480 piksler for innfelt veggmontering
- 1 GB RAM og 8 GB lagringsplass
- Wi-Fi på 2,4 GHz, Bluetooth Low Energy (BLE) og en Tuya Zigbee-gateway
- To **mikrofoner** og en **høyttaler** på 1 W. Talefunksjonen er ikke testet

Kilder: [Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/), [Tuya](https://pages.tuya.com/iot/Touch-Control-Panel).

<a id="also-sold-as"></a>

## Selges også som

- [Zemismart](https://www.zemismart.com/products/t6e): 4-tommers EU-panel i Tuya- eller Alexa-utgave.
- Avatto: Én T6E-variant har [PX30 og Android 8.1](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf). En annen T6E-variant, [Smart Control Panel S](https://avattoeg.com/product/smart-control-panel-s/), kjører Linux på en RK3308B-S.
- MOES: 4-tommers T6E med Android ifølge [en forhandlers produktoppføring](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Profil i Panel Assistant

Bruk Panel Assistant 1.1 eller nyere. Appen kjenner igjen disse panelene og bruker én av to eksperimentelle profiler som ennå ikke er verifisert på fysiske paneler:

- `smatek-t6e-s6e`: Smatek T6E og den beslektede modellen [S6E](/nb/hardware/panels/smatek/s6e/)
- `sznaner-px30`: Sznaner 86M på 4 tommer, FX på 6,8 tommer og F7 på 7 tommer

Profilene styrer ikke releene eller Zigbee-radioen.

**Feil profil:** Versjoner før 1.1 kan gi en T6E eller S6E navnet og innstillingene til Sonoff NSPanel Pro. Det skjer fortsatt i versjon 1.1 hvis produktversjonen begynner med `s6_android_` eller eWeLink-programvare er installert. Rapporter: [panel med byttet fastvare, muligens en S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [T6E-eier](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

**WebView:** Dagens Home Assistant-dashbord krever en nyere versjon av `com.android.webview` enn den panelet leveres med. Den nyeste versjonen panelet støtter, er Chromium 138. Det er ikke bekreftet at [oppdateringen](/nb/hardware/guides/update-the-webview/) fungerer på dette panelet.

**HTTPS:** Et Let's Encrypt-sertifikat må ha en sertifikatkjede som ender i `ISRG Root X1`, fordi fastvaren mangler `ISRG Root X2`. [Rett en sertifikatfeil](/nb/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="reported-wiring"></a>

## Rapporterte tilkoblinger

| Komponent    | S6E                               | Sznaner 86M, FX og F7               |
| ------------ | --------------------------------- | ----------------------------------- |
| Zigbee-radio | `/dev/ttyS5`                      | `/dev/ttyS3`                        |
| Releer       | `gpio114` og `gpio115` (valgfrie) | `/proc/vendor/relay_{first..forth}` |
| Klimasensor  | CHT8305 på `twi.1` (valgfri)      | Ikke registrert                     |

På S6E må `/oem/ember-host/bin/*` og `ty_launcher` stoppes før annen programvare kan bruke Zigbee-radioen.

Fra fastvareanalyse og eierrapporter: [Zigbee-serieporten](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [gatewaymappen](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [S6E-releene](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [sammenligning av T6E-fastvare](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
