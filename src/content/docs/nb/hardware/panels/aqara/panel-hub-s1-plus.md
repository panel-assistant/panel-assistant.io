---
title: Aqara Panel Hub S1 Plus
description: Maskinvarefakta fra fastvareanalyse og begrensninger for original OS/ADB på Aqara Panel Hub S1 Plus. Original fastvare er låst og støttes ikke; Android klargjort av eieren kreves.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Undersøkelse
root: Ingen på original fastvare; låst oppstartslaster og produksjonsbygg av typen user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, fastvare 4.5.80_0016.0017)'
webview_can_reach: 'Krever oppgradering til en moderne 32-biters armeabi-v7a WebView på Android klargjort av eieren'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
---

:::note
**Kun fastvareanalyse: prosjektet har ikke testet noen fysisk enhet, og ingen profil for dette panelet følger med appen.** Original Aqara-fastvare støttes ikke. Maskinvarefaktaene på denne siden er bare en referanse, også for eiere som allerede vedlikeholder sitt eget klargjorte Android-miljø utenfor Panel Assistants installasjonsomfang.
:::

## Begrensninger i original fastvare

Analyse av det originale fastvarebygget `4.5.80_0016.0017` bekrefter at Aqara Panel Hub S1 Plus leveres med låst oppstartslaster og et låst Android 10-produksjonsbygg av typen `user` (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`), uten utvikleralternativer eller ADB-bryter for brukeren i `LumiSettings`. Fordi original fastvare ikke tilbyr noen installasjonsmåte via ADB uten root, støttes ikke panelet med original fastvare. Panel Assistant utvikler ikke støtte for originalsystemet og gir ingen instruksjoner for opplåsing av oppstartslasteren, flashing eller tilgang med utvidede rettigheter.

## Modeller og kortidentitet

- **Markedsnavn og modell-ID-er:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` globalt EU/US/AU/KR, `lumi.switch.acn034` i Kina, produsentens produktkoder `JYMKP01LM` for Wi-Fi og `JYMKP02LM` med USB-Ethernet `eth0`).
- **Kort- og produsentidentitet:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`, `ro.board.platform=peony`) med egenskapene `ro.sys.name=Aqara-Panel`, `ro.sys.model=lumi.switch.acn034` og `ro.sys.manufacturer=Aqara` i `/vendor/etc/build.prop`.
- **Undersøkt fastvare:** `4.5.80_0016.0017`.

## Maskinvarereferanse for enheter klargjort av eieren

Grensesnittene nedenfor kommer fra statisk fastvareanalyse av `4.5.80_0016.0017` og er ikke bekreftet på en fysisk enhet.

- **SoC, ABI, WebView og TLS:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **kun 32-biters `armeabi-v7a`-brukermiljø** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`. `abilist64` er tom). Alle APK-er og System WebView (`product/app/webview`) som installeres på en enhet klargjort av eieren, krever `armeabi-v7a`-binærfiler. 64-biters APK-er (`arm64-v8a`) kan ikke kjøres. Fabrikkens WebView er Chromium `74.0.3729.186` (`armeabi-v7a`), som er for gammel for dagens Home Assistant-dashbord. Oppgrader til en nyere `armeabi-v7a`-WebView eller bruk den innebygde visningen. `/system/etc/security/cacerts/` (138 rotsertifikater) inneholder Let's Encrypts `ISRG Root X1` (`6187b673.0`) og mangler `ISRG Root X2` (`8794b4e3.0`). HTTPS-kjeder fra Let's Encrypt må derfor forankres i `ISRG Root X1`, direkte eller via et sertifikat kryssignert av X1.
- **Releer i veggbasen og effektmåling:** Den avtakbare veggbasens mikrokontroller (Huada HC32 / `UniverBase`) styrer dem over UART `/dev/ttyS3` (`115200 8N1`, `0777`, `system:system`), uten direkte GPIO- eller sysfs-noder i `/sys/class/strelay`. `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` gir tilgang til relékanalene `4.1.85`–`4.3.85` (CH1–CH3), aktiv lasteffekt `0.12.85` (W), akkumulert energi `0.13.85`, vernstatus `8.0.2014` (`0` normalt, `1` overoppheting `85 °C`, `2` overlast `2200 W`) og fastvareversjonen til veggbasens mikrokontroller `8.0.2022`. Stans produsentens `ha_*`-tjenester (`sys.svc.gateway=100`) før direkte tilgang til `/dev/ttyS3` for å unngå konflikt med `ha_master` om serieporten.
- **Zigbee / Thread-radio:** Silicon Labs EFR32MG Multi-PAN Zigbee/Thread RCP på SPI `/dev/spidev2.0` (`4 MHz` under drift, `2 MHz` under OTA, IRQ `PH19` / `gpio243`, vekking `PB8` / `gpio40`, tilbakestilling `PB7` / `gpio39`). Fabrikkfastvaren bruker `cpcd` og `zigbeed` / `Z3Gateway` / `ha_matter` (PTY `/dev/ttyZigbeeNCP`). Stans produsentens `zigbee_*`-tjenester (`sys.zigbee.ota=21`) før du tar direkte kontroll over SPI.
- **Nærhets- og omgivelseslyssensorer:** VisionICs `VI5300` Time-of-Flight-nærhetssensor (ToF, `twi1` `0x6c`, `"vi5300 Proximity Sensor"`) er tilgjengelig via Androids `SensorManager` (`TYPE_PROXIMITY`) med **omvendt binær** polaritet (`1.0` = nær, `0.0` = fjern). Rå avstand i millimeter og utløserterskelen er tilgjengelige via `/dev/vi5300` (`ioctl` `0x8010700c` leser avstandsstrukturen på 16 byte, `0x4004700f` angir utløserterskelen i mm). Omgivelseslyssensoren er `MK6212` (`twi1` `0x43`, `"mk6212 Ambient Light Sensor"`, `TYPE_LIGHT`). `VI5300` forblir inaktiv etter omstart til `/system/bin/vi5300 -s` kjøres (`setprop sys.gateway.config 3`).
- **Produsentprogramvare og oppstart:** På enheter der eieren har erstattet Aqara-grensesnittet, utløser `com.lumi.systemmanager` (`SystemManager.apk`) `setprop sys.gateway.config 3` ved oppstart for å starte avstandsmåling med `VI5300`. Ikke deaktiver `com.lumi.systemmanager` uten å beholde denne oppstartsmekanismen. Ellers forblir `TYPE_PROXIMITY` permanent inaktiv. Behold `com.lumi.settings` (`LumiSettings.apk`), siden standard AOSP `Settings.apk` mangler. Statisk fastvareanalyse peker på følgende produsentpakker som mulige kandidater for deaktivering ved bytte av Aqara-grensesnittet. Dette er ennå ikke bekreftet på en fysisk enhet, heller ikke for produsentens OTA-app `com.lumi.ota`: `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`, `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.goodix.rawdata`, `com.lumi.factory` og `com.android.gallery3d`.
- **Mikrofoner og lyd:** Firekanals digital mikrofonrekke (`SUNXI-DMIC`) via Androids `AudioRecord` (ALSA-mikserkort `1`, kontroller `0..3` via `tinymix`) og høyttaler (`SUNXI-CODEC`, forsterker aktiveres via `PF2`).
- **Skjerm, berøring, sanntidsklokke og temperatur:** MIPI DSI med fire baner, `gc9702_lcd` (`720x1440` stående / `1440x720` liggende, `ro.sf.lcd_density=240`). Baklys via `Settings.System.screen_brightness` (`0`–`255`) eller `/sys/class/leds/lcd-backlight/brightness` (kun `system:system`, maskinvare-`pwm3` ved `50 kHz`). Goodix kapasitiv berøringskontroller (`twi0` `0x5d`, `/sys/class/ctp/tp_version`), `sd2059` sanntidsklokke (`twi1` `0x32`), og SoC-temperatur via `/sys/class/thermal/thermal_zone0/temp` (tusendels grader Celsius).
- **Ikke tilgjengelig:** Utvikleralternativer eller ADB-bryter for brukeren i fabrikkfastvaren, kjøring av 64-biters binærfiler (`arm64-v8a`), Let's Encrypts `ISRG Root X2` (`8794b4e3.0`) i systemets fabrikkmonterte CA-lager (`ISRG Root X1` finnes), fysisk kamera (selv om det finnes inaktive kamera-HAL-stubber i `/vendor/etc/init`), akselerometer, gyroskop, magnetometer, temperatur- og fuktighetssensorer, direkte GPIO-sysfs-noder til releene og `/dev/ttyS2`, `/dev/ttyS4` og `/dev/ttyS5` (deaktivert i DTS).
