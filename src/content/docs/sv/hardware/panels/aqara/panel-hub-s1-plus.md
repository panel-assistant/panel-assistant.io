---
title: Aqara Panel Hub S1 Plus
description: Aqara Panel Hub S1 Plus är låst och stöds inte med originalfirmware. Hårdvaruuppgifter för ägare som redan kör en egen version av Android på panelen.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Forskning
root: Ingen på originalfirmware; låst starthanterare och produktionsbygge av typen user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Kräver uppgradering till en modern 32-bitars WebView för armeabi-v7a på Android som ägaren har förberett'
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

Panel Assistant stöder inte den här panelen med Aqaras originalfirmware. [Välj en panel som stöds](/sv/install/supported-panels/) om du ännu inte har köpt någon.

Uppgifterna här är avsedda för ägare som redan kör en egen version av Android på panelen. De kommer från firmware `4.5.80_0016.0017`. Vi har inte testat någon fysisk panel. Ingen profil medföljer, så panelappen skulle använda Generic utan möjlighet att styra reläerna eller Zigbee-radion.

<a id="stock-firmware"></a>

## Originalfirmware

Panelen har en låst starthanterare och ett låst produktionsbygge av Android 10. Inställningsappen `LumiSettings` saknar utvecklaralternativ och ADB-reglage för användaren, och det går inte att installera via ADB utan root. Vi ger inga anvisningar för upplåsning, flashning eller förhöjd åtkomst.

<a id="models"></a>

## Modeller

| Uppgift                             | Värde                                                 |
| ----------------------------------- | ----------------------------------------------------- |
| Modell-ID, globalt (EU, US, AU, KR) | `lumi.switch.agl003`                                  |
| Modell-ID, Kina                     | `lumi.switch.acn034`                                  |
| Produktkod, Wi-Fi                   | `JYMKP01LM`                                           |
| Produktkod, USB-Ethernet (`eth0`)   | `JYMKP02LM`                                           |
| Kretskort                           | `Allwinner/peony_evb2/peony-perf1`, plattform `peony` |

<a id="apps-webview-and-https"></a>

## Appar, WebView och HTTPS

- **Appar:** endast 32-bitarsbyggen för `armeabi-v7a` fungerar, inte byggen för `arm64-v8a`.
- **WebView:** den medföljande versionen av Chromium `74.0.3729.186` är för gammal för moderna Home Assistant-översikter. Ersätt den med det moderna bygget för `armeabi-v7a` på [den här panelens rad](/sv/hardware/guides/update-the-webview/#stock-versions-and-known-working-replacements). Vi har inte bekräftat att det fungerar på den här panelen. Även Panel Assistants inbyggda renderingsmotor behöver det.
- **HTTPS:** det medföljande certifikatlagret innehåller `ISRG Root X1` men saknar `ISRG Root X2`. Om du använder Let's Encrypt måste certifikatkedjan förankras i `ISRG Root X1`, direkt eller via korssignering. [Åtgärda ett certifikatfel](/sv/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="replacing-the-aqara-apps"></a>

## Ersätta Aqara-apparna

Vid varje uppstart kör `com.lumi.systemmanager` kommandot `setprop sys.gateway.config 3` för att starta närhetssensorn. Inaktivera bara appen om något annat kör kommandot vid uppstart, annars startar sensorn aldrig.

Behåll `com.lumi.settings` eftersom Androids vanliga inställningsapp saknas.

Statisk firmwareanalys pekar ut följande appar som möjliga att inaktivera. Vi har inte testat att inaktivera någon av dem på en fysisk panel. `com.lumi.ota` är uppdateringsappen.

- **Aqara:** `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`
- **Lumi:** `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.lumi.factory`
- **Övriga:** `com.goodix.rawdata`, `com.android.gallery3d`

<a id="relays-and-power-metering"></a>

## Reläer och effektmätning

Stoppa först tillverkarens `ha_*`-tjänster (`sys.svc.gateway=100`), som konkurrerar om serieporten. Den löstagbara väggbasen styr reläerna via `/dev/ttyS3` med `115200 8N1`. Direkta GPIO- eller sysfs-noder saknas.

Kommando: `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]`

| Resurs-ID                    | Funktion                                                                      |
| ---------------------------- | ----------------------------------------------------------------------------- |
| `4.1.85`, `4.2.85`, `4.3.85` | Relä 1 till 3                                                                 |
| `0.12.85`                    | Lasteffekt (W)                                                                |
| `0.13.85`                    | Total energi                                                                  |
| `8.0.2014`                   | Skydd: `0` normalt, `1` överhettning (`85 °C`), `2` överbelastning (`2200 W`) |
| `8.0.2022`                   | Väggbasens firmwareversion                                                    |

<a id="zigbee-and-thread-radio"></a>

## Zigbee- och Thread-radio

Stoppa tillverkarens `zigbee_*`-tjänster (`sys.zigbee.ota=21`) innan du använder radion direkt. Radion är en radiokoprocessor (RCP) av typen Silicon Labs EFR32MG Multi-PAN.

| Anslutning    | Värde                                                          |
| ------------- | -------------------------------------------------------------- |
| SPI           | `/dev/spidev2.0`, `4 MHz` vid drift, `2 MHz` vid uppdateringar |
| Avbrott       | `PH19` / `gpio243`                                             |
| Väckning      | `PB8` / `gpio40`                                               |
| Återställning | `PB7` / `gpio39`                                               |

<a id="sensors-sound-and-screen"></a>

## Sensorer, ljud och skärm

- **Närhet:** `VI5300`, Android `TYPE_PROXIMITY`, **omvänd binär polaritet** (`1.0` = nära, `0.0` = långt bort). Efter en omstart förblir sensorn inaktiv tills `/system/bin/vi5300 -s` körs (`setprop sys.gateway.config 3`).
- **Avstånd i millimeter:** `/dev/vi5300`. `ioctl` `0x8010700c` läser avståndsstrukturen på 16 byte och `0x4004700f` anger tröskelvärdet för utlösning.
- **Omgivningsljus:** `MK6212`, `TYPE_LIGHT`.
- **Ljud:** högtalare och digital mikrofonmatris med 4 kanaler (`AudioRecord`, mikrofonreglage `0` till `3` på ALSA-kort `1`).
- **Skärm:** `720x1440` stående eller `1440x720` liggande, pixeltäthet `240`.
- **Bakgrundsbelysning:** `Settings.System.screen_brightness`, `0` till `255`. Endast `system` har åtkomst till `/sys/class/leds/lcd-backlight/brightness`.
- **Processortemperatur:** `/sys/class/thermal/thermal_zone0/temp`, i tusendels °C.
- **Saknas:** kamera, accelerometer, gyroskop, magnetometer, temperatur- och fuktsensorer.
