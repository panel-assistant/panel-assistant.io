---
title: Aqara Panel Hub S1 Plus
description: Hardwareoplysninger fra firmwareanalyse og begrænsninger i fabriks-OS og ADB på Aqara Panel Hub S1 Plus. Fabriksfirmwaren er låst og understøttes ikke; ejerklargjort Android kræves.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Undersøgelse
root: Ingen på fabriksfirmwaren; låst bootloader og produktionsbuild af typen user
webview_ships_with: 'AOSP System WebView på product-partitionen (firmware 4.5.80_0016.0017)'
webview_can_reach: 'Ikke fastslået; kræver 32-bit armeabi-v7a WebView på ejerklargjort Android'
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

- **Salgsnavne og model-id'er:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` global EU/US/AU/KR; `lumi.switch.acn034` CN).
- **Printkortidentitet:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`).
- **Undersøgt firmware:** `4.5.80_0016.0017`.

## Hardwarereference for ejerklargjorte enheder

Grænsefladerne nedenfor stammer fra statisk firmwareanalyse af `4.5.80_0016.0017` og er ikke bekræftet på en fysisk enhed.

- **SoC og ABI:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **kun 32-bit `armeabi-v7a`-brugermiljø** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` er tom). APK'er og System WebView (`product/app/webview`), som installeres på en ejerklargjort enhed, kræver `armeabi-v7a`-binærfiler; 64-bit-APK'er (`arm64-v8a`) kan ikke køre.
- **Vægbasens relæer (`switch_ch`):** Styres af den aftagelige baseplades MCU (`lichun`) via UART `/dev/ttyS5` (`system:system`), som håndterer fysiske relækanaler og effektmåling serielt i stedet for direkte GPIO- eller `/sys/class/strelay`-sysfs-noder.
- **Zigbee-/Thread-radio:** Silicon Labs EFR32 NCP på UART `/dev/ttyS3` (`0777`, `system:system`), på fabriksfirmwaren sammen med `cpcd` og `zigbeed` / `Z3Gateway` (PTY `/dev/ttyZigbeeNCP`); direkte seriel adgang konkurrerer med disse baggrundstjenester, mens de kører.
- **Mikrofoner og lyd:** 4-kanals digitalt mikrofonarray (`SUNXI-DMIC`) via Android `AudioRecord` (ALSA-mixerkort `1`, kontroller `0..3` via `tinymix`) samt højttaler (`SUNXI-CODEC`).
- **Nærhed/mmWave-radar:** Udstilles via Android `SensorManager` (`TYPE_PROXIMITY`) med sysfs-noder til radarens holdetærskler under `/sys/class/input/event6/device/{ahold,bhold}`.
- **Skærm, berøring og temperatur:** Bagbelysning via `Settings.System.screen_brightness` (`0`–`255`) eller PWM-sysfs `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}` (`/sys/class/leds/lcd-backlight/brightness` er kun til `system:system`); `ro.sf.lcd_density=240`; kapacitiv Goodix-berøringscontroller (`/sys/class/ctp/tp_version`); SoC-temperatur på `/sys/class/thermal/thermal_zone0/temp` (tusindedele grader C).
- **Ikke tilgængeligt:** Brugeradgang til udviklerindstillinger eller ADB-kontakt på fabriksfirmwaren, kørsel af 64-bit (`arm64-v8a`), fysisk kamerahardware (trods dovent startede kamera-HAL-stubbe i `/vendor/etc/init`) samt direkte GPIO-sysfs-relænoder.
