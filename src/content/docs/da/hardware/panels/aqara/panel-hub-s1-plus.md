---
title: Aqara Panel Hub S1 Plus
description: Aqara Panel Hub S1 Plus er låst og understøttes ikke med fabriksfirmwaren. Hardwareoplysninger til ejere, der allerede kører deres egen Android på panelet.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Undersøgelse
root: Ingen på fabriksfirmwaren; låst bootloader og produktionsbuild af typen user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Kræver opgradering til en moderne 32-bit armeabi-v7a WebView på Android, som ejeren selv har klargjort'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant understøtter ikke dette panel med fabriksfirmwaren fra Aqara. [Vælg et understøttet panel](/da/install/supported-panels/), hvis du stadig er på udkig.

Disse oplysninger er til ejere, der allerede kører deres egen Android på panelet. De stammer fra firmware `4.5.80_0016.0017`. Vi har ikke testet et fysisk panel. Der følger ingen profil med, så panelappen ville bruge Generic uden mulighed for at styre relæerne eller Zigbee-radioen.

<a id="stock-firmware"></a>

## Fabriksfirmware

Panelet har en låst bootloader og et låst produktionsbuild af Android 10. Indstillingsappen `LumiSettings` giver ikke brugeren adgang til udviklerindstillinger eller en ADB-kontakt, og der er ingen mulighed for at installere via ADB uden rootadgang. Vi giver ingen vejledning i oplåsning, flashing eller opnåelse af forhøjede rettigheder.

<a id="models"></a>

## Modeller

| Oplysning                          | Værdi                                                |
| ---------------------------------- | ---------------------------------------------------- |
| Model-id, globalt (EU, US, AU, KR) | `lumi.switch.agl003`                                 |
| Model-id, Kina                     | `lumi.switch.acn034`                                 |
| Produktkode, Wi-Fi                 | `JYMKP01LM`                                          |
| Produktkode, USB-Ethernet (`eth0`) | `JYMKP02LM`                                          |
| Printkort                          | `Allwinner/peony_evb2/peony-perf1`, platform `peony` |

<a id="apps-webview-and-https"></a>

## Apps, WebView og HTTPS

- **Apps:** Kun 32-bit `armeabi-v7a`-builds kan køre, ikke `arm64-v8a`.
- **WebView:** Fabriksfirmwarens Chromium `74.0.3729.186` er for gammel til moderne Home Assistant-betjeningspaneler. Udskift den med det moderne `armeabi-v7a`-build i [rækken for dette panel](/da/hardware/guides/update-the-webview/#stock-versions-and-known-working-replacements). Vi har ikke bekræftet, at det virker på dette panel. Panel Assistants indbyggede renderer kræver det også.
- **HTTPS:** Fabriksfirmwarens certifikatlager indeholder `ISRG Root X1`, men ikke `ISRG Root X2`. Hvis du bruger Let's Encrypt, skal din certifikatkæde ende ved `ISRG Root X1`, enten direkte eller via en krydssignering. [Ret en certifikatfejl](/da/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="replacing-the-aqara-apps"></a>

## Udskiftning af Aqara-apps

Ved hver opstart kører `com.lumi.systemmanager` kommandoen `setprop sys.gateway.config 3` for at starte nærhedssensoren. Deaktivér kun appen, hvis noget andet kører kommandoen ved opstart. Ellers starter sensoren aldrig.

Behold `com.lumi.settings`, da Androids standardapp til indstillinger mangler.

En statisk firmwareanalyse peger på følgende apps, som muligvis kan deaktiveres. Vi har ikke testet at deaktivere nogen af dem på et fysisk panel. `com.lumi.ota` er opdateringsappen.

- **Aqara:** `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`
- **Lumi:** `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.lumi.factory`
- **Andre:** `com.goodix.rawdata`, `com.android.gallery3d`

<a id="relays-and-power-metering"></a>

## Relæer og effektmåling

Stop først producentens `ha_*`-baggrundstjenester (`sys.svc.gateway=100`), som konkurrerer om den serielle port. Den aftagelige vægbase styrer relæerne via `/dev/ttyS3` ved `115200 8N1` uden direkte GPIO- eller sysfs-noder.

Kommando: `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]`

| Ressource-id                 | Funktion                                                                            |
| ---------------------------- | ----------------------------------------------------------------------------------- |
| `4.1.85`, `4.2.85`, `4.3.85` | Relæ 1 til 3                                                                        |
| `0.12.85`                    | Belastningens effekt (W)                                                            |
| `0.13.85`                    | Samlet energiforbrug                                                                |
| `8.0.2014`                   | Beskyttelse: `0` normal, `1` overophedning (`85 °C`), `2` overbelastning (`2200 W`) |
| `8.0.2022`                   | Vægbasens firmwareversion                                                           |

<a id="zigbee-and-thread-radio"></a>

## Zigbee- og Thread-radio

Stop producentens `zigbee_*`-baggrundstjenester (`sys.zigbee.ota=21`), før du bruger radioen direkte. Det er en Silicon Labs EFR32MG Multi-PAN-radiocoprocessor (RCP).

| Forbindelse | Værdi                                                           |
| ----------- | --------------------------------------------------------------- |
| SPI         | `/dev/spidev2.0`, `4 MHz` under drift, `2 MHz` ved opdateringer |
| Interrupt   | `PH19` / `gpio243`                                              |
| Vækning     | `PB8` / `gpio40`                                                |
| Nulstilling | `PB7` / `gpio39`                                                |

<a id="sensors-sound-and-screen"></a>

## Sensorer, lyd og skærm

- **Nærhed:** `VI5300`, Android `TYPE_PROXIMITY`, **omvendt binær polaritet** (`1.0` = nær, `0.0` = fjern). Efter en genstart forbliver sensoren inaktiv, indtil `/system/bin/vi5300 -s` køres (`setprop sys.gateway.config 3`).
- **Afstand i millimeter:** `/dev/vi5300`. `ioctl` `0x8010700c` læser afstandsstrukturen på 16 byte, mens `0x4004700f` indstiller udløsningstærsklen.
- **Omgivelseslys:** `MK6212`, `TYPE_LIGHT`.
- **Lyd:** Højttaler og 4-kanals digitalt mikrofonarray (`AudioRecord`, mikrofonkontroller `0` til `3` på ALSA-kort `1`).
- **Skærm:** `720x1440` stående eller `1440x720` liggende, pixeltæthed `240`.
- **Bagbelysning:** `Settings.System.screen_brightness`, `0` til `255`. Kun `system` har adgang til `/sys/class/leds/lcd-backlight/brightness`.
- **Processortemperatur:** `/sys/class/thermal/thermal_zone0/temp`, i tusindedele af en grad Celsius.
- **Ikke monteret:** Kamera, accelerometer, gyroskop, magnetometer, temperatur- eller fugtsensorer.
