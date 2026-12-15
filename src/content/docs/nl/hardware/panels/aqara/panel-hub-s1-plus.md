---
title: Aqara Panel Hub S1 Plus
description: Hardwaregegevens uit firmwareanalyse en beperkingen van standaardbesturingssysteem en ADB voor de Aqara Panel Hub S1 Plus. De standaardfirmware is vergrendeld en wordt niet ondersteund; door de eigenaar ingericht Android is vereist.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Onderzoek
root: Geen op standaardfirmware; vergrendelde bootloader en productiebuild van het type user
webview_ships_with: AOSP System WebView op de productpartitie (firmware 4.5.80_0016.0017)
webview_can_reach: Niet vastgesteld; vereist 32-bits armeabi-v7a WebView op door de eigenaar ingericht Android
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

:::note
**Alleen firmwareanalyse: het project heeft geen echt exemplaar getest en levert geen profiel voor dit paneel mee.** De standaardfirmware van Aqara wordt niet ondersteund. De hardwaregegevens op deze pagina dienen alleen als referentie, ook voor eigenaars die hun eigen ingerichte Android-omgeving al onderhouden buiten de installatiereikwijdte van Panel Assistant.
:::

## Beperkingen van de standaardfirmware

Firmwareanalyse van standaardbuild `4.5.80_0016.0017` bevestigt dat de Aqara Panel Hub S1 Plus wordt geleverd met een vergrendelde bootloader en een vergrendelde Android 10-productiebuild van het type `user` (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`), zonder voor de gebruiker toegankelijke Ontwikkelaarsopties of ADB-schakelaar in `LumiSettings`. Omdat de standaardfirmware geen ADB-installatieroute zonder root biedt, wordt het paneel op standaardfirmware niet ondersteund. Panel Assistant ontwikkelt geen ondersteuning voor het standaardbesturingssysteem en biedt geen instructies voor het ontgrendelen van de bootloader, flashen of verkrijgen van verhoogde toegang.

## Modellen en bordidentiteit

- **Verkoopnamen en model-ID's:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` wereldwijd EU/US/AU/KR; `lumi.switch.acn034` CN).
- **Bordidentiteit:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`).
- **Onderzochte firmware:** `4.5.80_0016.0017`.

## Hardwarereferentie voor door de eigenaar ingerichte apparaten

De onderstaande interfaces komen uit statische firmwareanalyse van `4.5.80_0016.0017` en zijn niet op een echt apparaat geverifieerd.

- **SoC en ABI:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **uitsluitend 32-bits `armeabi-v7a`-gebruikersomgeving** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` is leeg). Elke APK of System WebView (`product/app/webview`) die op een door de eigenaar ingericht exemplaar wordt geïnstalleerd, vereist uitvoerbare bestanden voor `armeabi-v7a`; 64-bits APK's (`arm64-v8a`) kunnen niet draaien.
- **Relais in de wandbasis (`switch_ch`):** Beheerd door de MCU (`lichun`) op de afneembare basisplaat via UART `/dev/ttyS5` (`system:system`), voor fysieke relaiskanalen en energiemeting via serieel verkeer in plaats van directe GPIO- of `/sys/class/strelay`-sysfs-knooppunten.
- **Zigbee-/Thread-radio:** Silicon Labs EFR32 NCP op UART `/dev/ttyS3` (`0777`, `system:system`), op standaardfirmware gekoppeld aan `cpcd` en `zigbeed` / `Z3Gateway` (PTY `/dev/ttyZigbeeNCP`); rechtstreekse seriële toegang concurreert met die daemons zolang ze draaien.
- **Microfoons en audio:** Digitale microfoonarray met 4 kanalen (`SUNXI-DMIC`) via Android `AudioRecord` (ALSA-mixerkaart `1`, regelaars `0..3` via `tinymix`), plus luidspreker (`SUNXI-CODEC`).
- **Nabijheids-/mmWave-radar:** Beschikbaar via Android `SensorManager` (`TYPE_PROXIMITY`), met sysfs-knooppunten voor radarvasthouddrempels onder `/sys/class/input/event6/device/{ahold,bhold}`.
- **Scherm, aanraking en temperatuur:** Achtergrondverlichting via `Settings.System.screen_brightness` (`0`–`255`) of PWM-sysfs `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}` (`/sys/class/leds/lcd-backlight/brightness` is alleen voor `system:system`); `ro.sf.lcd_density=240`; capacitieve aanraakcontroller van Goodix (`/sys/class/ctp/tp_version`); SoC-temperatuur op `/sys/class/thermal/thermal_zone0/temp` (milligraden Celsius).
- **Niet beschikbaar:** Voor gebruikers toegankelijke Ontwikkelaarsopties of ADB-schakelaar op standaardfirmware, 64-bits uitvoering (`arm64-v8a`), fysieke camerahardware (ondanks camera-HAL-stubs met uitgestelde start in `/vendor/etc/init`) en directe GPIO-sysfs-knooppunten voor relais.
