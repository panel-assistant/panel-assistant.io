---
title: Aqara Panel Hub S1 Plus
description: Hardwareoplysninger fra firmwareanalyse og begrænsninger i fabriks-OS og ADB på Aqara Panel Hub S1 Plus. Fabriksfirmwaren er låst og understøttes ikke; ejerklargjort Android kræves.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Undersøgelse
root: Ingen på fabriksfirmwaren; låst bootloader og produktionsbuild af typen user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Kræver opgradering til en moderne 32-bit armeabi-v7a WebView på ejerklargjort Android'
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
**Kun firmwareanalyse: Projektet har ikke testet en fysisk enhed, og panelet har ingen medfølgende profil.** Fabriksfirmwaren fra Aqara understøttes ikke. Hardwareoplysningerne på denne side er kun til reference, herunder for ejere, som allerede vedligeholder deres eget klargjorte Android-miljø uden for Panel Assistants installationsområde.
:::

## Begrænsninger i fabriksfirmwaren

Firmwareanalyse af fabriksbuild `4.5.80_0016.0017` bekræfter, at Aqara Panel Hub S1 Plus leveres med låst bootloader og et låst Android 10-produktionsbuild af typen `user` (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`) uden brugeradgang til udviklerindstillinger eller ADB-kontakt i `LumiSettings`. Da fabriksfirmwaren ikke giver en installationsmetode via ADB uden rootadgang, understøttes panelet ikke med fabriksfirmwaren. Panel Assistant udvikler ikke understøttelse af fabriksoperativsystemet og giver ingen instruktioner til oplåsning af bootloader, flashing eller forhøjede rettigheder.

## Modeller og printkortidentitet

- **Salgsnavne og model-id'er:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` globalt i EU/US/AU/KR, `lumi.switch.acn034` i Kina. Producentens produktkoder er `JYMKP01LM` med Wi-Fi og `JYMKP02LM` med USB-Ethernet `eth0`).
- **Printkort- og producentidentitet:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`, `ro.board.platform=peony`) med egenskaberne `ro.sys.name=Aqara-Panel`, `ro.sys.model=lumi.switch.acn034` og `ro.sys.manufacturer=Aqara` i `/vendor/etc/build.prop`.
- **Undersøgt firmware:** `4.5.80_0016.0017`.

## Hardwarereference for ejerklargjorte enheder

Grænsefladerne nedenfor stammer fra statisk firmwareanalyse af `4.5.80_0016.0017` og er ikke bekræftet på en fysisk enhed.

- **SoC, ABI, WebView og TLS:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **kun 32-bit `armeabi-v7a`-brugermiljø** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` er tom). APK'er og System WebView (`product/app/webview`) på ejerklargjorte enheder kræver `armeabi-v7a`-binærfiler. 64-bit-APK'er (`arm64-v8a`) kan ikke køre. Fabrikkens Chromium `74.0.3729.186` (`armeabi-v7a`) er for gammelt til moderne Home Assistant-betjeningspaneler. Opgrader til en moderne `armeabi-v7a`-WebView, eller brug den indbyggede renderer. Systemets rodcertifikatlager `/system/etc/security/cacerts/` indeholder 138 rodcertifikater, herunder Let's Encrypt `ISRG Root X1` (`6187b673.0`), men ikke `ISRG Root X2` (`8794b4e3.0`). HTTPS-kæder fra Let's Encrypt skal derfor ende ved `ISRG Root X1`, enten direkte eller via en krydssignering fra X1.
- **Vægbasens relæer og effektmåling:** Mikrocontrolleren i den aftagelige vægbase (Huada HC32 / `UniverBase`) styrer dem via UART `/dev/ttyS3` (`115200 8N1`, `0777`, `system:system`) frem for direkte GPIO eller sysfs-noder under `/sys/class/strelay`. `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` giver adgang til relækanalerne `4.1.85`–`4.3.85` (CH1–CH3), belastningens aktive effekt `0.12.85` (W), samlet energiforbrug `0.13.85`, beskyttelsestilstand `8.0.2014` (`0` normal, `1` overophedning ved `85 °C`, `2` overbelastning ved `2200 W`) og basens MCU-firmwareversion `8.0.2022`. Stop producentens `ha_*`-baggrundstjenester (`sys.svc.gateway=100`), før du bruger `/dev/ttyS3` direkte, så `ha_master` ikke bruger den samme serielle port.
- **Zigbee-/Thread-radio:** Silicon Labs EFR32MG Multi-PAN Zigbee/Thread RCP på SPI `/dev/spidev2.0` (`4 MHz` under drift, `2 MHz` ved OTA, IRQ `PH19` / `gpio243`, vækning `PB8` / `gpio40`, nulstilling `PB7` / `gpio39`). Fabriksfirmwaren bruger den sammen med `cpcd` og `zigbeed` / `Z3Gateway` / `ha_matter` (PTY `/dev/ttyZigbeeNCP`). Stop producentens `zigbee_*`-baggrundstjenester (`sys.zigbee.ota=21`), før du overtager SPI direkte.
- **Mikrofoner og lyd:** 4-kanals digitalt mikrofonarray (`SUNXI-DMIC`) via Android `AudioRecord` (ALSA-mixerkort `1`, kontroller `0..3` via `tinymix`) samt højttaler (`SUNXI-CODEC`, `PF2` aktiverer effektforstærkeren).
- **Sensorer til nærhed og omgivelseslys:** VisionICs `VI5300` måler nærhed med Time-of-Flight (ToF) (`twi1` `0x6c`, `"vi5300 Proximity Sensor"`) og er tilgængelig via Androids `SensorManager` (`TYPE_PROXIMITY`) med **omvendt binær polaritet** (`1.0` = nær, `0.0` = fjern). Rå afstand i millimeter og udløsningstærsklen er tilgængelige via `/dev/vi5300` (`ioctl` `0x8010700c` læser afstandsstrukturen på 16 byte, mens `0x4004700f` sætter udløsningstærsklen i mm). Sensoren til omgivelseslys er en `MK6212` (`twi1` `0x43`, `"mk6212 Ambient Light Sensor"`, `TYPE_LIGHT`). `VI5300` forbliver inaktiv efter genstart, indtil `/system/bin/vi5300 -s` køres (`setprop sys.gateway.config 3`).
- **Producentsoftware og opstart:** På ejerklargjorte enheder, hvor Aqaras brugerflade udskiftes, kører `com.lumi.systemmanager` (`SystemManager.apk`) `setprop sys.gateway.config 3` ved opstart for at starte afstandsmåling med `VI5300`. Deaktivér kun `com.lumi.systemmanager`, hvis opstartskaldet bevares. Ellers forbliver `TYPE_PROXIMITY` permanent inaktiv. Behold `com.lumi.settings` (`LumiSettings.apk`), da AOSP-standardappen `Settings.apk` mangler. Ifølge statisk firmwareanalyse kan følgende producentpakker muligvis deaktiveres, hvis du erstatter Aqaras brugerflade, men det er endnu ikke verificeret på en fysisk enhed, heller ikke for producentens OTA-app `com.lumi.ota`: `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`, `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.goodix.rawdata`, `com.lumi.factory` og `com.android.gallery3d`.
- **Skærm, berøring, realtidsur og temperatur:** MIPI DSI med fire databaner `gc9702_lcd` (`720x1440` stående / `1440x720` liggende, `ro.sf.lcd_density=240`). Bagbelysning via `Settings.System.screen_brightness` (`0`–`255`) eller `/sys/class/leds/lcd-backlight/brightness` (kun `system:system`, hardware-`pwm3` ved `50 kHz`). Kapacitiv Goodix-berøringscontroller (`twi0` `0x5d`, `/sys/class/ctp/tp_version`). `sd2059`-realtidsur (`twi1` `0x32`). SoC-temperatur via `/sys/class/thermal/thermal_zone0/temp` (tusindedele grader C).
- **Ikke tilgængeligt:** Brugeradgang til udviklerindstillinger eller ADB-kontakt på fabriksfirmwaren, kørsel af 64-bit (`arm64-v8a`), Let's Encrypt `ISRG Root X2` (`8794b4e3.0`) i fabriksfirmwarens rodcertifikatlager (`ISRG Root X1` findes), fysisk kamera (trods inaktive kamera-HAL-stubbe i `/vendor/etc/init`), accelerometer, gyroskop, magnetometer, temperatur- og fugtsensorer, direkte GPIO-sysfs-relænoder samt `/dev/ttyS2`, `/dev/ttyS4` og `/dev/ttyS5` (deaktiveret i DTS).
