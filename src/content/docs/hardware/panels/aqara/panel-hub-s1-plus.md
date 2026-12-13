---
title: Aqara Panel Hub S1 Plus
description: Firmware-analysed hardware facts and stock OS/ADB limits for the Aqara Panel Hub S1 Plus. Stock firmware is locked and unsupported; owner-prepared Android is required.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Research
root: None on stock firmware; locked bootloader and production user build
webview_ships_with: 'AOSP System WebView on product partition (firmware 4.5.80_0016.0017)'
webview_can_reach: 'Not established; requires 32-bit armeabi-v7a WebView on owner-prepared Android'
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
**Firmware analysis only: no live unit has been tested by the project, and no bundled profile ships for this panel.** Stock Aqara firmware is unsupported. The hardware facts on this page are recorded for reference only, including for owners who already maintain their own provisioned Android environment outside Panel Assistant's installation scope.
:::

## Stock firmware limits

Firmware analysis of stock build `4.5.80_0016.0017` confirms that the Aqara Panel Hub S1 Plus ships with a locked bootloader and a locked production Android 10 `user` build (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`) with no user-facing Developer Options or ADB toggle in `LumiSettings`. Because stock firmware exposes no rootless ADB installation path, the panel is unsupported on stock firmware. Panel Assistant does not build stock-OS support and does not provide bootloader-unlocking, flashing or elevated-access instructions.

## Models and board identity

- **Marketing names and model IDs:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` global EU/US/AU/KR; `lumi.switch.acn034` CN).
- **Board identity:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`).
- **Firmware examined:** `4.5.80_0016.0017`.

## Owner-provisioned-tier hardware reference

The interfaces below come from static firmware analysis of `4.5.80_0016.0017` and have not been verified on a live device.

- **SoC and ABI:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **32-bit `armeabi-v7a` userspace only** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` is empty). Any APK or System WebView (`product/app/webview`) installed on an owner-provisioned unit requires `armeabi-v7a` binaries; 64-bit (`arm64-v8a`) APKs cannot run.
- **Wall-base relays (`switch_ch`):** Managed by the detachable base-plate MCU (`lichun`) over UART `/dev/ttyS5` (`system:system`), handling physical relay channels and power metering over serial rather than direct GPIO or `/sys/class/strelay` sysfs nodes.
- **Zigbee / Thread radio:** Silicon Labs EFR32 NCP on UART `/dev/ttyS3` (`0777`, `system:system`), paired on stock firmware with `cpcd` and `zigbeed` / `Z3Gateway` (PTY `/dev/ttyZigbeeNCP`); direct serial access contends with those daemons while running.
- **Microphones and audio:** 4-channel digital microphone array (`SUNXI-DMIC`) via Android `AudioRecord` (ALSA mixer card `1`, controls `0..3` via `tinymix`) plus speaker (`SUNXI-CODEC`).
- **Proximity / mmWave radar:** Exposed via Android `SensorManager` (`TYPE_PROXIMITY`), with radar hold-threshold sysfs nodes under `/sys/class/input/event6/device/{ahold,bhold}`.
- **Display, touch and thermal:** Backlight via `Settings.System.screen_brightness` (`0`–`255`) or PWM sysfs `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}` (`/sys/class/leds/lcd-backlight/brightness` is `system:system`-only); `ro.sf.lcd_density=240`; Goodix capacitive touch controller (`/sys/class/ctp/tp_version`); SoC temperature at `/sys/class/thermal/thermal_zone0/temp` (millidegrees C).
- **Not available:** User-facing stock Developer Options or ADB toggle, 64-bit (`arm64-v8a`) execution, physical camera hardware (despite lazy camera HAL stubs in `/vendor/etc/init`), and direct GPIO sysfs relay nodes.
