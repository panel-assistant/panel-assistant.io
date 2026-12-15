---
title: Aqara Panel Hub S1 Plus
description: Hårdvaruuppgifter från firmwareanalys samt begränsningar i originalsystemet och ADB för Aqara Panel Hub S1 Plus. Originalfirmware är låst och stöds inte; Android förberett av ägaren krävs.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Forskning
root: Ingen på originalfirmware; låst starthanterare och produktionsbygge av typen user
webview_ships_with: 'AOSP System WebView på produktpartitionen (firmware 4.5.80_0016.0017)'
webview_can_reach: 'Inte fastställt; kräver 32-bitars armeabi-v7a WebView på Android förberett av ägaren'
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
**Endast firmwareanalys: projektet har inte testat någon fysisk enhet, och ingen profil medföljer för den här panelen.** Aqara-originalfirmware stöds inte. Hårdvaruuppgifterna på den här sidan är endast referensmaterial, även för ägare som redan underhåller sin egen förberedda Android-miljö utanför Panel Assistants installationsomfattning.
:::

## Begränsningar i originalfirmware

Firmwareanalys av originalbygget `4.5.80_0016.0017` bekräftar att Aqara Panel Hub S1 Plus levereras med låst starthanterare och ett låst produktionsbygge av Android 10 av typen `user` (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`) utan utvecklaralternativ eller ADB-reglage för användaren i `LumiSettings`. Eftersom originalfirmware saknar en installationsväg via ADB utan root stöds panelen inte med originalfirmware. Panel Assistant utvecklar inget stöd för originalsystemet och tillhandahåller inga anvisningar för upplåsning av starthanteraren, flashning eller förhöjd åtkomst.

## Modeller och kortidentitet

- **Marknadsnamn och modell-ID:n:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` global EU/US/AU/KR; `lumi.switch.acn034` CN).
- **Kortidentitet:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`).
- **Undersökt firmware:** `4.5.80_0016.0017`.

## Hårdvarureferens för enheter som ägaren själv har förberett

Gränssnitten nedan kommer från statisk firmwareanalys av `4.5.80_0016.0017` och har inte verifierats på någon fysisk enhet.

- **SoC och ABI:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **endast 32-bitars `armeabi-v7a` i användarutrymmet** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` är tom). Alla APK:er och System WebView (`product/app/webview`) som installeras på en enhet förberedd av ägaren kräver `armeabi-v7a`-binärer. 64-bitars APK:er (`arm64-v8a`) kan inte köras.
- **Reläer i väggbasen (`switch_ch`):** Hanteras av den löstagbara basplattans MCU (`lichun`) via UART `/dev/ttyS5` (`system:system`), som sköter fysiska reläkanaler och effektmätning via seriekommunikation i stället för direkt GPIO eller sysfs-noder i `/sys/class/strelay`.
- **Zigbee-/Thread-radio:** Silicon Labs EFR32 NCP på UART `/dev/ttyS3` (`0777`, `system:system`), kopplad i originalfirmware till `cpcd` och `zigbeed` / `Z3Gateway` (PTY `/dev/ttyZigbeeNCP`). Direkt serieåtkomst konkurrerar med dessa demoner medan de körs.
- **Mikrofoner och ljud:** Fyrkanalig digital mikrofonuppsättning (`SUNXI-DMIC`) via Androids `AudioRecord` (ALSA-mixerkort `1`, reglage `0..3` via `tinymix`) samt högtalare (`SUNXI-CODEC`).
- **Närhet / mmWave-radar:** Exponeras via Androids `SensorManager` (`TYPE_PROXIMITY`), med sysfs-noder för radarns hålltrösklar under `/sys/class/input/event6/device/{ahold,bhold}`.
- **Skärm, pekstyrning och temperatur:** Bakgrundsbelysning via `Settings.System.screen_brightness` (`0`–`255`) eller PWM-sysfs `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}` (`/sys/class/leds/lcd-backlight/brightness` är endast för `system:system`); `ro.sf.lcd_density=240`; kapacitiv pekkontroller från Goodix (`/sys/class/ctp/tp_version`); SoC-temperatur på `/sys/class/thermal/thermal_zone0/temp` (tusendels grader C).
- **Saknas:** Utvecklaralternativ eller ADB-reglage för användaren i originalsystemet, körning av 64-bitarsbinärer (`arm64-v8a`), fysisk kamerahårdvara (trots stubbdefinitioner för en kamera-HAL med sen start i `/vendor/etc/init`) och direkta GPIO-sysfs-noder för reläer.
