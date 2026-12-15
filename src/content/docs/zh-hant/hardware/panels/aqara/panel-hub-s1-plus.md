---
title: Aqara Panel Hub S1 Plus
description: Aqara Panel Hub S1 Plus 的韌體分析硬體資訊及原廠作業系統/ADB 限制。原廠韌體已鎖定且不受支援；需要持有者自行準備 Android 環境。
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: 研究
root: 原廠韌體沒有 root；開機載入程式鎖定，使用正式版 user 建置
webview_ships_with: 'product 分割區上的 AOSP System WebView（韌體 4.5.80_0016.0017）'
webview_can_reach: '尚未確認；需要在持有者自行準備的 Android 上使用 32 位元 armeabi-v7a WebView'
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
**僅有韌體分析：專案尚未測試任何實機，也未隨附此面板的設定檔。** 不支援原廠 Aqara 韌體。本頁硬體資訊僅供參考，也供已在 Panel Assistant 安裝範圍之外自行維護預先準備的 Android 環境的持有者參考。
:::

## 原廠韌體的限制

對原廠建置 `4.5.80_0016.0017` 的韌體分析確認，Aqara Panel Hub S1 Plus 出廠時具有鎖定的開機載入程式，並執行鎖定的 Android 10 正式版 `user` 建置（API 29、`QP1A.191105.004`、`ro.secure=1`、`ro.adb.secure=1`、`ro.debuggable=0`、`persist.sys.usb.config=none`），`LumiSettings` 中沒有面向使用者的開發人員選項或 ADB 開關。由於原廠韌體未提供無須 root 的 ADB 安裝途徑，因此不支援執行原廠韌體的面板。Panel Assistant 不開發原廠作業系統支援，也不提供解鎖開機載入程式、刷機或取得提高權限的說明。

## 機型與主機板識別

- **銷售名稱與型號 ID：** Aqara Panel Hub S1 Plus / MagicPad S1 Plus（`lumi.switch.agl003` 全球版 EU/US/AU/KR；`lumi.switch.acn034` 中國版）。
- **主機板識別：** `Allwinner/peony_evb2/peony-perf1`（`QUAD-CORE R818 EVB2`）。
- **分析的韌體：** `4.5.80_0016.0017`。

## 由持有者自行準備 Android 環境的硬體參考

以下介面資訊來自對 `4.5.80_0016.0017` 韌體的靜態分析，未經實機驗證。

- **SoC 與 ABI：** Allwinner R818 / A133（`sun50iw10p1`、`peony`），Android 10（API 29），**使用者空間僅支援 32 位元 `armeabi-v7a`**（`ro.product.cpu.abilist=armeabi-v7a,armeabi`；`abilist64` 為空）。在持有者自行準備的裝置上安裝的任何 APK 或 System WebView（`product/app/webview`）都需要 `armeabi-v7a` 二進位檔；無法執行 64 位元（`arm64-v8a`）APK。
- **牆壁底座繼電器（`switch_ch`）：** 由可拆卸底板 MCU（`lichun`）透過 UART `/dev/ttyS5`（`system:system`）管理，透過序列通訊處理實體繼電器通道和功率計量，而非直接使用 GPIO 或 `/sys/class/strelay` sysfs 節點。
- **Zigbee / Thread 無線電：** UART `/dev/ttyS3`（`0777`、`system:system`）上的 Silicon Labs EFR32 NCP，在原廠韌體上與 `cpcd` 和 `zigbeed` / `Z3Gateway`（PTY `/dev/ttyZigbeeNCP`）搭配；這些常駐程式執行時，直接序列埠存取會與其爭用。
- **麥克風與音訊：** 透過 Android `AudioRecord` 使用的 4 通道數位麥克風陣列（`SUNXI-DMIC`，ALSA 混音器卡 `1`，透過 `tinymix` 操作控制項 `0..3`），以及喇叭（`SUNXI-CODEC`）。
- **接近 / 毫米波雷達：** 透過 Android `SensorManager`（`TYPE_PROXIMITY`）提供，雷達保持閾值 sysfs 節點位於 `/sys/class/input/event6/device/{ahold,bhold}`。
- **顯示器、觸控與溫度：** 背光透過 `Settings.System.screen_brightness`（`0`–`255`）或 PWM sysfs `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}`（`/sys/class/leds/lcd-backlight/brightness` 僅限 `system:system`）；`ro.sf.lcd_density=240`；Goodix 電容觸控控制器（`/sys/class/ctp/tp_version`）；SoC 溫度位於 `/sys/class/thermal/thermal_zone0/temp`（千分之一攝氏度）。
- **不具備：** 面向使用者的原廠開發人員選項或 ADB 開關、執行 64 位元（`arm64-v8a`）程式、實體攝影機硬體（儘管 `/vendor/etc/init` 中有延遲啟動的攝影機 HAL 預留定義），以及直接 GPIO sysfs 繼電器節點。
