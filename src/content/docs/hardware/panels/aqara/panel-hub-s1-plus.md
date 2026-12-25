---
title: Aqara Panel Hub S1 Plus
description: Firmware-analysed hardware facts and stock OS/ADB limits for the Aqara Panel Hub S1 Plus. Stock firmware is locked and unsupported; owner-prepared Android is required.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Research
root: None on stock firmware; locked bootloader and production user build
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Requires modern 32-bit armeabi-v7a WebView upgrade on owner-prepared Android'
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

- **Marketing names and model IDs:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` global EU/US/AU/KR; `lumi.switch.acn034` CN; vendor product codes `JYMKP01LM` Wi-Fi and `JYMKP02LM` with USB Ethernet `eth0`).
- **Board and vendor identity:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`, `ro.board.platform=peony`), paired with `/vendor/etc/build.prop` properties `ro.sys.name=Aqara-Panel`, `ro.sys.model=lumi.switch.acn034`, and `ro.sys.manufacturer=Aqara`.
- **Firmware examined:** `4.5.80_0016.0017`.

## Owner-provisioned-tier hardware reference

The interfaces below come from static firmware analysis of `4.5.80_0016.0017` and have not been verified on a live device.

- **SoC, ABI, WebView and TLS:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **32-bit `armeabi-v7a` userspace only** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` is empty). Any APK or System WebView (`product/app/webview`) installed on an owner-provisioned unit requires `armeabi-v7a` binaries; 64-bit (`arm64-v8a`) APKs cannot run. Stock WebView is Chromium `74.0.3729.186` (`armeabi-v7a`), which is too old for modern Home Assistant dashboards and requires upgrading to a modern `armeabi-v7a` WebView. The panel app's built-in renderer needs the upgrade too, because it draws the dashboard with the system WebView. `/system/etc/security/cacerts/` (138 root CAs) includes Let's Encrypt `ISRG Root X1` (`6187b673.0`) but omits `ISRG Root X2` (`8794b4e3.0`), so Let's Encrypt HTTPS chains must anchor in `ISRG Root X1` (either directly or via an X1 cross-sign).
- **Wall-base relays and power metering:** Managed by the detachable wall-base MCU (Huada HC32 / `UniverBase`) over UART `/dev/ttyS3` (`115200 8N1`, `0777`, `system:system`) rather than direct GPIO or `/sys/class/strelay` sysfs nodes. `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` addresses relay channels `4.1.85`–`4.3.85` (CH1–CH3), active load power `0.12.85` (W), cumulative energy `0.13.85`, protection state `8.0.2014` (`0` normal, `1` overheat `85 °C`, `2` overload `2200 W`), and base MCU firmware version `8.0.2022`. Stop vendor `ha_*` daemons (`sys.svc.gateway=100`) before direct `/dev/ttyS3` access to avoid serial contention with `ha_master`.
- **Zigbee / Thread radio:** Silicon Labs EFR32MG Multi-PAN Zigbee/Thread RCP on SPI `/dev/spidev2.0` (`4 MHz` runtime, `2 MHz` OTA; IRQ `PH19` / `gpio243`, wake `PB8` / `gpio40`, reset `PB7` / `gpio39`), paired on stock firmware with `cpcd` and `zigbeed` / `Z3Gateway` / `ha_matter` (PTY `/dev/ttyZigbeeNCP`). Stop vendor `zigbee_*` daemons (`sys.zigbee.ota=21`) before taking direct SPI ownership.
- **Proximity and ambient light sensors:** VisionICs `VI5300` Time-of-Flight (ToF) proximity sensor (`twi1` `0x6c`, `"vi5300 Proximity Sensor"`) exposed via Android `SensorManager` (`TYPE_PROXIMITY`) with **inverted binary** polarity (`1.0` = near, `0.0` = far), plus raw millimeter distance and trigger threshold via `/dev/vi5300` (`ioctl` `0x8010700c` reads the 16-byte range struct; `0x4004700f` sets the trigger threshold in mm). Ambient light uses `MK6212` (`twi1` `0x43`, `"mk6212 Ambient Light Sensor"`, `TYPE_LIGHT`). `VI5300` stays idle after reboot until `/system/bin/vi5300 -s` runs (`setprop sys.gateway.config 3`).
- **Vendor software and boot-init guidance:** On owner-provisioned units replacing the Aqara UI, `com.lumi.systemmanager` (`SystemManager.apk`) triggers `setprop sys.gateway.config 3` at boot to start `VI5300` ranging; do not disable `com.lumi.systemmanager` without preserving that boot trigger or `TYPE_PROXIMITY` remains permanently inactive. Keep `com.lumi.settings` (`LumiSettings.apk`), as stock AOSP `Settings.apk` is absent. Static firmware analysis identifies the following stock vendor packages as candidates to disable when replacing the Aqara UI (not yet verified on a live unit, including the vendor OTA app `com.lumi.ota`): `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`, `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.goodix.rawdata`, `com.lumi.factory`, and `com.android.gallery3d`.
- **Microphones and audio:** 4-channel digital microphone array (`SUNXI-DMIC`) via Android `AudioRecord` (ALSA mixer card `1`, controls `0..3` via `tinymix`) plus speaker (`SUNXI-CODEC`, PA enable `PF2`).
- **Display, touch, RTC and thermal:** 4-lane MIPI DSI `gc9702_lcd` (`720x1440` portrait / `1440x720` landscape, `ro.sf.lcd_density=240`); backlight via `Settings.System.screen_brightness` (`0`–`255`) or `/sys/class/leds/lcd-backlight/brightness` (`system:system`-only, hardware `pwm3` at `50 kHz`); Goodix capacitive touch controller (`twi0` `0x5d`, `/sys/class/ctp/tp_version`); `sd2059` hardware RTC (`twi1` `0x32`); SoC temperature at `/sys/class/thermal/thermal_zone0/temp` (millidegrees C).
- **Not available:** User-facing stock Developer Options or ADB toggle, 64-bit (`arm64-v8a`) execution, Let's Encrypt `ISRG Root X2` (`8794b4e3.0`) in the stock system CA store (`ISRG Root X1` is present), physical camera hardware (despite inactive camera HAL stubs in `/vendor/etc/init`), accelerometer/gyroscope/magnetometer/temperature/humidity sensors, direct GPIO sysfs relay nodes, and `/dev/ttyS2`, `/dev/ttyS4`, `/dev/ttyS5` (disabled in DTS).
