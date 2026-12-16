---
title: Tuya T6E
description: Hardwareoplysninger, salgsvarianter og begrænsninger for Panel Assistant-profilen til T6E med 4-tommers skærm og Android.
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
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

T6E med Android er et indbygget vægpanel på 4 tommer med 480 × 480. Smatek angiver Rockchip PX30, Android 8.1, 1 GB RAM, 8 GB lagerplads, 2,4 GHz Wi-Fi, BLE og en Tuya Zigbee-gateway. [Smatek S6E](/da/hardware/panels/smatek/s6e/) er en beslægtet konstruktion med to kablede relæer. [Sammenligning af Tuya-paneler](https://pages.tuya.com/iot/Touch-Control-Panel), [produktside for Smatek T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

:::caution[Pas på RK3308-paneler med Linux (TPP01-Z)]
Under samme salgsopslag sælger forhandlere 4-tommers Tuya-paneler, der ser ens ud, men bruger Rockchip RK3308 (256 MB RAM, 256 MB SPI NAND, Linux 5.10). De står ofte som `TPP01-Z` eller Smatek `P6EL` Linux. Disse Linux-paneler kan ikke køre Android-apps eller Panel Assistant. Kun Rockchip PX30-modeller med Android 8.1 (`T6E`, `S6E` og Sznaner `86M`, `FX`, `F7` med 1–2 GB RAM og 8 GB eMMC) er kompatible.
:::

<a id="also-sold-as"></a>

## Sælges også som

- Zemismart anfører en T6E på 4 tommer til EU i en Tuya-udgave og en Alexa-udgave. [Annonce for Zemismart T6E](https://www.zemismart.com/products/t6e).
- Manualen til én Avatto T6E angiver PX30 og Android 8.1. Avatto bruger også T6E om en Linux-udgave med RK3308B-S, der hedder Smart Control Panel S. Kontrollér styresystem og processor i den konkrete annonce. [Manual til T6E med Android (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [produktside for T6E med Linux](https://avattoeg.com/product/smart-control-panel-s/).
- En forhandler anfører et MOES-panel på 4 tommer med Android som T6E. [Forhandlerens annonce for MOES T6E](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Profil i Panel Assistant

I de aktuelle udgivelser, der vælger Sonoff NSPanel Pro-profilen alene ud fra fælles Android-identifikatorer, kan et model- eller enhedsnavn, der indeholder `px30` eller `rk3326`, eller en produktversion, der begynder med `s6_android_`, få et T6E- eller S6E-panel til at bruge Sonoff-navnet og -indstillingerne. Sonoff-profilen forventer mappen til Sonoff Zigbee-gatewayen, og at den oprindelige navigationslinje er skjult. Den genkender eWeLink-launcherens pakkenavn og har ingen tilknytning til S6E-relæerne. I Panel Assistant 1.1 dækker de særskilte eksperimentelle profiler `smatek-t6e-s6e` (Smatek T6E/S6E) og `sznaner-px30` (Sznaner 86M på 4 tommer, FX på 6,8 tommer og F7 på 7 tommer) disse paneler. De skelner mellem modeller med `px30_evb` under kørsel og er endnu ikke verificeret på fysisk hardware. [Rapport om installeret firmwareimage på et muligt S6E-printkort](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [diskussion blandt T6E-ejere](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

Firmwareanalyse af begge familier peger på Android 8.1 (API 27, `arm64-v8a` + `armeabi-v7a`) med kun `com.android.webview` (højst Chromium 138) og `ISRG Root X1` uden `ISRG Root X2`. Moderne Home Assistant-betjeningspaneler på API 27-paneler kræver en opgraderet `com.android.webview` (op til Chromium 138) eller den indbyggede renderer og ved HTTPS et certifikat med kæde til X1. S6E-firmware og ejerrapporter beskriver en Zigbee-radio på `/dev/ttyS5` (kræver, at `/oem/ember-host/bin/*` og `ty_launcher` standses), valgfri CHT8305-klimasensor på `twi.1` og valgfrie relælinjer på `gpio114` og `gpio115`. Systemimages til Sznaner `86M`/`FX`/`F7` stiller `/proc/vendor/relay_{first..forth}` og Zigbee på `/dev/ttyS3` til rådighed. Installation af Panel Assistant og styring af relæer og radio på disse varianter er stadig ikke verificeret på fysisk hardware. [Rapport om Zigbee-serieporten](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [rapport om gatewaymappen](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [rapport om S6E-relæer](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [sammenligning af T6E-firmware](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
