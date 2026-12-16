---
title: Aqara Panel Hub S1 Plus
description: Hårdvaruuppgifter från firmwareanalys samt begränsningar i originalsystemet och ADB för Aqara Panel Hub S1 Plus. Originalfirmware är låst och stöds inte; Android förberett av ägaren krävs.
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
sourceCommit: 06eedd22c1d488c17fe799ed210242950c3e73b6
---

:::note
**Endast firmwareanalys: projektet har inte testat någon fysisk enhet, och ingen profil medföljer för den här panelen.** Aqara-originalfirmware stöds inte. Hårdvaruuppgifterna på den här sidan är endast referensmaterial, även för ägare som redan underhåller sin egen förberedda Android-miljö utanför Panel Assistants installationsomfattning.
:::

## Begränsningar i originalfirmware

Firmwareanalys av originalbygget `4.5.80_0016.0017` bekräftar att Aqara Panel Hub S1 Plus levereras med låst starthanterare och ett låst produktionsbygge av Android 10 av typen `user` (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`) utan utvecklaralternativ eller ADB-reglage för användaren i `LumiSettings`. Eftersom originalfirmware saknar en installationsväg via ADB utan root stöds panelen inte med originalfirmware. Panel Assistant utvecklar inget stöd för originalsystemet och tillhandahåller inga anvisningar för upplåsning av starthanteraren, flashning eller förhöjd åtkomst.

## Modeller och kortidentitet

- **Försäljningsnamn och modell-ID:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` globalt i EU/US/AU/KR, `lumi.switch.acn034` i Kina, tillverkarens artikelnummer `JYMKP01LM` för Wi-Fi och `JYMKP02LM` med USB-Ethernet `eth0`).
- **Kort- och tillverkaridentitet:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`, `ro.board.platform=peony`) med `ro.sys.name=Aqara-Panel`, `ro.sys.model=lumi.switch.acn034` och `ro.sys.manufacturer=Aqara` i `/vendor/etc/build.prop`.
- **Undersökt firmware:** `4.5.80_0016.0017`.

## Hårdvarureferens för enheter som ägaren själv har förberett

Gränssnitten nedan kommer från statisk firmwareanalys av `4.5.80_0016.0017` och har inte verifierats på någon fysisk enhet.

- **SoC, ABI, WebView och TLS:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **användarmiljö enbart för 32-bitars `armeabi-v7a`** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`. `abilist64` är tom). Alla APK-filer och System WebView (`product/app/webview`) på en panel som ägaren har förberett måste använda binärfiler för `armeabi-v7a`. Det går inte att köra 64-bitars APK-filer (`arm64-v8a`). Fabrikens WebView är Chromium `74.0.3729.186` (`armeabi-v7a`), vilket är för gammalt för aktuella Home Assistant-översikter. Uppgradera till en nyare WebView för `armeabi-v7a` eller använd den inbyggda visningen. I `/system/etc/security/cacerts/` (138 rotcertifikat) finns Let's Encrypts `ISRG Root X1` (`6187b673.0`), medan `ISRG Root X2` (`8794b4e3.0`) saknas. HTTPS-kedjor från Let's Encrypt måste därför förankras i `ISRG Root X1`, direkt eller via korssignering med X1.
- **Reläer i väggbasen och effektmätning:** Mikrostyrenheten i den löstagbara väggbasen (Huada HC32 / `UniverBase`) styr dem via UART på `/dev/ttyS3` (`115200 8N1`, `0777`, `system:system`). Direkta GPIO- eller sysfs-noder i `/sys/class/strelay` saknas. `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` ger åtkomst till reläkanalerna `4.1.85`–`4.3.85` (CH1–CH3), aktiv lasteffekt `0.12.85` (W), ackumulerad energi `0.13.85`, skyddsstatus `8.0.2014` (`0` normalt, `1` överhettning `85 °C`, `2` överbelastning `2200 W`) och programvaruversionen för väggbasens mikrostyrenhet `8.0.2022`. Stoppa tillverkarens `ha_*`-tjänster (`sys.svc.gateway=100`) innan du kommer åt `/dev/ttyS3` direkt, så att `ha_master` inte konkurrerar om serieporten.
- **Zigbee- och Thread-radio:** Silicon Labs EFR32MG Multi-PAN Zigbee/Thread RCP via SPI på `/dev/spidev2.0` (`4 MHz` vid drift, `2 MHz` vid OTA, IRQ `PH19` / `gpio243`, väckning `PB8` / `gpio40`, återställning `PB7` / `gpio39`). Fabrikens programvara använder `cpcd` samt `zigbeed` / `Z3Gateway` / `ha_matter` (PTY `/dev/ttyZigbeeNCP`). Stoppa tillverkarens `zigbee_*`-tjänster (`sys.zigbee.ota=21`) innan du tar direkt kontroll över SPI.
- **Närhets- och ljussensorer:** VisionICs avståndssensor `VI5300` (Time of Flight, ToF, `twi1` `0x6c`, `"vi5300 Proximity Sensor"`) finns i Androids `SensorManager` (`TYPE_PROXIMITY`) med **omvänd binär** polaritet (`1.0` = nära, `0.0` = långt bort). Råavstånd i millimeter och tröskelvärde finns via `/dev/vi5300` (`ioctl` `0x8010700c` läser avståndsstrukturen på 16 byte och `0x4004700f` anger tröskelvärdet i mm). Omgivningsljuset mäts av `MK6212` (`twi1` `0x43`, `"mk6212 Ambient Light Sensor"`, `TYPE_LIGHT`). `VI5300` förblir inaktiv efter omstart tills `/system/bin/vi5300 -s` körs (`setprop sys.gateway.config 3`).
- **Tillverkarpaket och uppstart:** På enheter där ägaren har ersatt Aqaras gränssnitt utlöser `com.lumi.systemmanager` (`SystemManager.apk`) `setprop sys.gateway.config 3` vid uppstart för att starta mätning med `VI5300`. Inaktivera inte `com.lumi.systemmanager` utan att bevara den här uppstartsmekanismen. Annars förblir `TYPE_PROXIMITY` permanent inaktiv. Behåll `com.lumi.settings` (`LumiSettings.apk`) eftersom AOSP:s vanliga `Settings.apk` saknas. Statisk firmwareanalys pekar ut följande tillverkarpaket som möjliga att inaktivera när Aqaras gränssnitt ersätts. Det har ännu inte bekräftats på fysisk hårdvara, inklusive för tillverkarens OTA-app `com.lumi.ota`: `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`, `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.goodix.rawdata`, `com.lumi.factory` och `com.android.gallery3d`.
- **Mikrofoner och ljud:** Digital mikrofonmatris med fyra kanaler (`SUNXI-DMIC`) via Androids `AudioRecord` (ALSA-mixerkort `1`, reglage `0..3` via `tinymix`) och högtalare (`SUNXI-CODEC`, förstärkaren aktiveras via `PF2`).
- **Skärm, pekfunktion, realtidsklocka och temperatur:** MIPI DSI med fyra banor, `gc9702_lcd` (`720x1440` stående / `1440x720` liggande, `ro.sf.lcd_density=240`). Bakgrundsbelysning via `Settings.System.screen_brightness` (`0`–`255`) eller `/sys/class/leds/lcd-backlight/brightness` (endast `system:system`, hårdvaru-`pwm3` vid `50 kHz`). Kapacitiv Goodix-pekkontroller (`twi0` `0x5d`, `/sys/class/ctp/tp_version`), realtidsklocka `sd2059` (`twi1` `0x32`) och SoC-temperatur via `/sys/class/thermal/thermal_zone0/temp` (tusendels grader Celsius).
- **Saknas:** Utvecklaralternativ och ADB-reglage för användaren i fabrikens programvara, stöd för att köra 64-bitars binärfiler (`arm64-v8a`), Let's Encrypts `ISRG Root X2` (`8794b4e3.0`) i fabrikens CA-lager (`ISRG Root X1` finns), fysisk kamera (inaktiva kamerastubbar för HAL finns i `/vendor/etc/init`), accelerometer, gyroskop, magnetometer, temperatur- och fuktsensorer, direkta sysfs-noder för reläernas GPIO och portarna `/dev/ttyS2`, `/dev/ttyS4` och `/dev/ttyS5` (inaktiverade i DTS).
