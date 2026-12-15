---
title: Aqara Panel Hub S1 Plus
description: Maskinvarefakta fra fastvareanalyse og begrensninger for original OS/ADB på Aqara Panel Hub S1 Plus. Original fastvare er låst og støttes ikke; Android klargjort av eieren kreves.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Undersøkelse
root: Ingen på original fastvare; låst oppstartslaster og produksjonsbygg av typen user
webview_ships_with: 'AOSP System WebView på product-partisjonen (fastvare 4.5.80_0016.0017)'
webview_can_reach: 'Ikke fastslått; krever 32-biters armeabi-v7a WebView på Android klargjort av eieren'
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

- **Markedsnavn og modell-ID-er:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` global EU/US/AU/KR; `lumi.switch.acn034` CN).
- **Kortidentitet:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`).
- **Undersøkt fastvare:** `4.5.80_0016.0017`.

## Maskinvarereferanse for enheter klargjort av eieren

Grensesnittene nedenfor kommer fra statisk fastvareanalyse av `4.5.80_0016.0017` og er ikke bekreftet på en fysisk enhet.

- **SoC og ABI:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **kun 32-biters `armeabi-v7a`-brukermiljø** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` er tom). Alle APK-er eller System WebView (`product/app/webview`) som installeres på en enhet klargjort av eieren, krever `armeabi-v7a`-binærfiler. 64-biters (`arm64-v8a`) APK-er kan ikke kjøres.
- **Releer i veggbasen (`switch_ch`):** Styres av MCU-en (`lichun`) i den avtakbare bunnplaten via UART `/dev/ttyS5` (`system:system`). Fysiske relékanaler og strømmåling håndteres via seriell kommunikasjon, ikke direkte GPIO eller sysfs-noder under `/sys/class/strelay`.
- **Zigbee / Thread-radio:** Silicon Labs EFR32 NCP på UART `/dev/ttyS3` (`0777`, `system:system`), sammen med `cpcd` og `zigbeed` / `Z3Gateway` på original fastvare (PTY `/dev/ttyZigbeeNCP`). Direkte seriell tilgang konkurrerer med disse demonene mens de kjører.
- **Mikrofoner og lyd:** Firekanals digital mikrofonrekke (`SUNXI-DMIC`) via Android `AudioRecord` (ALSA-mikserkort `1`, kontrollene `0..3` via `tinymix`) samt høyttaler (`SUNXI-CODEC`).
- **Nærhet / mmWave-radar:** Tilgjengelig via Android `SensorManager` (`TYPE_PROXIMITY`), med sysfs-noder for radarens holdeterskler under `/sys/class/input/event6/device/{ahold,bhold}`.
- **Skjerm, berøring og temperatur:** Baklys via `Settings.System.screen_brightness` (`0`–`255`) eller PWM-sysfs `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}` (`/sys/class/leds/lcd-backlight/brightness` er bare tilgjengelig for `system:system`); `ro.sf.lcd_density=240`; Goodix kapasitiv berøringskontroller (`/sys/class/ctp/tp_version`); SoC-temperatur på `/sys/class/thermal/thermal_zone0/temp` (tusendels grader C).
- **Ikke tilgjengelig:** Utvikleralternativer eller ADB-bryter for brukeren på originalsystemet, kjøring av 64-biters (`arm64-v8a`) kode, fysisk kameramaskinvare (til tross for stubber for behovsstyrt oppstart av kamera-HAL i `/vendor/etc/init`) samt direkte GPIO-sysfs-noder for releer.
