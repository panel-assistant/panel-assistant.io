---
title: Aqara Panel Hub S1 Plus
description: Hardwaregegevens uit firmwareanalyse en beperkingen van standaardbesturingssysteem en ADB voor de Aqara Panel Hub S1 Plus. De standaardfirmware is vergrendeld en wordt niet ondersteund; door de eigenaar ingericht Android is vereist.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Onderzoek
root: Geen op standaardfirmware; vergrendelde bootloader en productiebuild van het type user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Vereist een moderne 32-bits armeabi-v7a-WebView op door de eigenaar ingericht Android'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 06eedd22c1d488c17fe799ed210242950c3e73b6
---

:::note
**Alleen firmwareanalyse: het project heeft geen echt exemplaar getest en levert geen profiel voor dit paneel mee.** De standaardfirmware van Aqara wordt niet ondersteund. De hardwaregegevens op deze pagina dienen alleen als referentie, ook voor eigenaars die hun eigen ingerichte Android-omgeving al onderhouden buiten de installatiereikwijdte van Panel Assistant.
:::

## Beperkingen van de standaardfirmware

Firmwareanalyse van standaardbuild `4.5.80_0016.0017` bevestigt dat de Aqara Panel Hub S1 Plus wordt geleverd met een vergrendelde bootloader en een vergrendelde Android 10-productiebuild van het type `user` (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`), zonder voor de gebruiker toegankelijke Ontwikkelaarsopties of ADB-schakelaar in `LumiSettings`. Omdat de standaardfirmware geen ADB-installatieroute zonder root biedt, wordt het paneel op standaardfirmware niet ondersteund. Panel Assistant ontwikkelt geen ondersteuning voor het standaardbesturingssysteem en biedt geen instructies voor het ontgrendelen van de bootloader, flashen of verkrijgen van verhoogde toegang.

## Modellen en bordidentiteit

- **Verkoopnamen en model-ID's:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` wereldwijd EU/US/AU/KR; `lumi.switch.acn034` CN; productcodes `JYMKP01LM` met wifi en `JYMKP02LM` met USB-Ethernet `eth0`).
- **Bord- en fabrikantidentiteit:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`, `ro.board.platform=peony`), met de eigenschappen `ro.sys.name=Aqara-Panel`, `ro.sys.model=lumi.switch.acn034` en `ro.sys.manufacturer=Aqara` in `/vendor/etc/build.prop`.
- **Onderzochte firmware:** `4.5.80_0016.0017`.

## Hardwarereferentie voor door de eigenaar ingerichte apparaten

De onderstaande interfaces komen uit statische firmwareanalyse van `4.5.80_0016.0017` en zijn niet op een echt apparaat geverifieerd.

- **SoC, ABI, WebView en TLS:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **uitsluitend 32-bits `armeabi-v7a`-gebruikersomgeving** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` is leeg). Elke APK of System WebView (`product/app/webview`) die op een door de eigenaar ingericht exemplaar wordt geïnstalleerd, vereist uitvoerbare bestanden voor `armeabi-v7a`; 64-bits APK's (`arm64-v8a`) kunnen niet draaien. De standaard-WebView is Chromium `74.0.3729.186` (`armeabi-v7a`) en is te oud voor moderne Home Assistant-dashboards. Werk bij naar een moderne `armeabi-v7a`-WebView of gebruik de ingebouwde renderer. `/system/etc/security/cacerts/` (138 basis-CA’s) bevat Let's Encrypt `ISRG Root X1` (`6187b673.0`), maar geen `ISRG Root X2` (`8794b4e3.0`). De HTTPS-keten van Let's Encrypt moet dus rechtstreeks of via een kruishandtekening op `ISRG Root X1` uitkomen.
- **Relais en vermogensmeting in de wandbasis:** De MCU van de afneembare wandbasis (Huada HC32 / `UniverBase`) stuurt ze aan via UART `/dev/ttyS3` (`115200 8N1`, `0777`, `system:system`), zonder directe GPIO- of sysfs-knooppunten zoals `/sys/class/strelay`. Met `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` benader je relaiskanalen `4.1.85`–`4.3.85` (CH1–CH3), actief belastingsvermogen `0.12.85` (W), cumulatieve energie `0.13.85`, beveiligingsstatus `8.0.2014` (`0` normaal, `1` oververhitting `85 °C`, `2` overbelasting `2200 W`) en de MCU-firmwareversie van de basis `8.0.2022`. Stop de `ha_*`-daemons van de fabrikant (`sys.svc.gateway=100`) vóór rechtstreekse toegang tot `/dev/ttyS3`, zodat die seriële toegang niet met `ha_master` concurreert.
- **Zigbee-/Thread-radio:** Silicon Labs EFR32MG Multi-PAN Zigbee/Thread RCP op SPI `/dev/spidev2.0` (`4 MHz` in bedrijf, `2 MHz` bij OTA; IRQ `PH19` / `gpio243`, wake `PB8` / `gpio40`, reset `PB7` / `gpio39`). In de fabrieksfirmware gekoppeld aan `cpcd` en `zigbeed` / `Z3Gateway` / `ha_matter` (PTY `/dev/ttyZigbeeNCP`). Stop de `zigbee_*`-daemons van de fabrikant (`sys.zigbee.ota=21`) voordat je de SPI-interface rechtstreeks overneemt.
- **Nabijheids- en omgevingslichtsensoren:** De VisionICs `VI5300`-nabijheidssensor gebruikt Time of Flight (ToF) (`twi1` `0x6c`, `"vi5300 Proximity Sensor"`). Android `SensorManager` (`TYPE_PROXIMITY`) geeft de waarde **binair en omgekeerd** door (`1.0` = dichtbij, `0.0` = veraf). De ruwe afstand in millimeters en de activeringsdrempel zijn bereikbaar via `/dev/vi5300` (`ioctl` `0x8010700c` leest de afstandsstructuur van 16 bytes, `0x4004700f` stelt de drempel in mm in). Voor omgevingslicht is er een `MK6212` (`twi1` `0x43`, `"mk6212 Ambient Light Sensor"`, `TYPE_LIGHT`). Na herstart blijft `VI5300` inactief totdat `/system/bin/vi5300 -s` wordt uitgevoerd (`setprop sys.gateway.config 3`).
- **Fabrikantsoftware en initialisatie bij opstarten:** Op door de eigenaar ingerichte apparaten waar de Aqara-interface wordt vervangen, voert `com.lumi.systemmanager` (`SystemManager.apk`) bij het opstarten `setprop sys.gateway.config 3` uit om de afstandsmetingen van `VI5300` te starten. Schakel `com.lumi.systemmanager` alleen uit als je die opdracht bij het opstarten behoudt. Anders blijft `TYPE_PROXIMITY` inactief. Laat `com.lumi.settings` (`LumiSettings.apk`) ingeschakeld, want de standaard AOSP-`Settings.apk` ontbreekt. Bij vervanging van de Aqara-interface komen volgens statische firmwareanalyse de volgende fabriekspakketten mogelijk in aanmerking om uit te schakelen. Dat is nog op geen enkel echt exemplaar geverifieerd, ook niet voor de OTA-app `com.lumi.ota`: `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`, `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.goodix.rawdata`, `com.lumi.factory` en `com.android.gallery3d`.
- **Microfoons en audio:** Digitale microfoonarray met 4 kanalen (`SUNXI-DMIC`) via Android `AudioRecord` (ALSA-mixerkaart `1`, regelaars `0..3` via `tinymix`), plus luidspreker (`SUNXI-CODEC`, PA-inschakeling via `PF2`).
- **Scherm, aanraking, RTC en temperatuur:** Vierbaans MIPI DSI `gc9702_lcd` (`720x1440` staand / `1440x720` liggend, `ro.sf.lcd_density=240`). Achtergrondverlichting via `Settings.System.screen_brightness` (`0`–`255`) of `/sys/class/leds/lcd-backlight/brightness` (alleen `system:system`, hardware-`pwm3` op `50 kHz`). Capacitieve Goodix-aanraakcontroller (`twi0` `0x5d`, `/sys/class/ctp/tp_version`), `sd2059`-hardwareklok (`twi1` `0x32`) en SoC-temperatuur via `/sys/class/thermal/thermal_zone0/temp` (milligraden Celsius).
- **Niet beschikbaar:** Voor gebruikers toegankelijke ontwikkelaarsopties of ADB-schakelaar op standaardfirmware, 64-bits uitvoering (`arm64-v8a`), Let's Encrypt `ISRG Root X2` (`8794b4e3.0`) in de standaard systeemopslag voor CA’s (`ISRG Root X1` is aanwezig), fysieke camerahardware (ondanks inactieve camera-HAL-stubs in `/vendor/etc/init`), accelerometer, gyroscoop, magnetometer, temperatuur- en luchtvochtigheidssensoren, directe GPIO-sysfs-knooppunten voor relais en `/dev/ttyS2`, `/dev/ttyS4` en `/dev/ttyS5` (uitgeschakeld in DTS).
