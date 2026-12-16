---
title: Aqara Panel Hub S1 Plus
description: Aqara Panel Hub S1 Plus 的韌體分析硬體資訊及原廠作業系統/ADB 限制。原廠韌體已鎖定且不受支援；需要持有者自行準備 Android 環境。
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: 研究
root: 原廠韌體沒有 root；開機載入程式鎖定，使用正式版 user 建置
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186（armeabi-v7a，韌體 4.5.80_0016.0017）'
webview_can_reach: '持有者自行準備的 Android 環境需要升級至現代 32 位元 armeabi-v7a WebView'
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
**僅有韌體分析：專案尚未測試任何實機，也未隨附此面板的設定檔。** 不支援原廠 Aqara 韌體。本頁硬體資訊僅供參考，也供已在 Panel Assistant 安裝範圍之外自行維護預先準備的 Android 環境的持有者參考。
:::

## 原廠韌體的限制

對原廠建置 `4.5.80_0016.0017` 的韌體分析確認，Aqara Panel Hub S1 Plus 出廠時具有鎖定的開機載入程式，並執行鎖定的 Android 10 正式版 `user` 建置（API 29、`QP1A.191105.004`、`ro.secure=1`、`ro.adb.secure=1`、`ro.debuggable=0`、`persist.sys.usb.config=none`），`LumiSettings` 中沒有面向使用者的開發人員選項或 ADB 開關。由於原廠韌體未提供無須 root 的 ADB 安裝途徑，因此不支援執行原廠韌體的面板。Panel Assistant 不開發原廠作業系統支援，也不提供解鎖開機載入程式、刷機或取得提高權限的說明。

## 機型與主機板識別

- **銷售名稱與型號 ID：** Aqara Panel Hub S1 Plus / MagicPad S1 Plus（`lumi.switch.agl003` 為全球版 EU/US/AU/KR；`lumi.switch.acn034` 為中國版；製造商產品代碼為 Wi-Fi 版 `JYMKP01LM`，以及帶 USB 乙太網路 `eth0` 的 `JYMKP02LM`）。
- **主機板和製造商識別資訊：** `Allwinner/peony_evb2/peony-perf1`（`QUAD-CORE R818 EVB2`、`ro.board.platform=peony`），對應 `/vendor/etc/build.prop` 屬性 `ro.sys.name=Aqara-Panel`、`ro.sys.model=lumi.switch.acn034` 和 `ro.sys.manufacturer=Aqara`。
- **分析的韌體：** `4.5.80_0016.0017`。

## 由持有者自行準備 Android 環境的硬體參考

以下介面資訊來自對 `4.5.80_0016.0017` 韌體的靜態分析，未經實機驗證。

- **SoC、ABI、WebView 和 TLS：** Allwinner R818 / A133（`sun50iw10p1`、`peony`）、Android 10（API 29），**使用者空間僅支援 32 位元 `armeabi-v7a`**（`ro.product.cpu.abilist=armeabi-v7a,armeabi`，`abilist64` 為空）。持有者自行準備系統後，安裝的 APK 或 System WebView（`product/app/webview`）均須使用 `armeabi-v7a` 二進位檔，無法執行 64 位元（`arm64-v8a`）APK。原廠 WebView 為 Chromium `74.0.3729.186`（`armeabi-v7a`），版本太舊，無法執行現代 Home Assistant 儀錶盤。請升級至現代 `armeabi-v7a` WebView 或使用內建繪製引擎。`/system/etc/security/cacerts/` 中有 138 個根 CA，包含 Let's Encrypt 的 `ISRG Root X1`（`6187b673.0`），但沒有 `ISRG Root X2`（`8794b4e3.0`）。因此，Let's Encrypt HTTPS 憑證鏈須直接或透過 X1 交叉簽章追溯到 `ISRG Root X1`。
- **牆上底座繼電器與功率計量：** 由可拆卸牆上底座中的 MCU（華大 HC32 / `UniverBase`）透過 UART `/dev/ttyS3`（`115200 8N1`、`0777`、`system:system`）管理，無直接 GPIO 或 `/sys/class/strelay` sysfs 節點。`/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` 可存取繼電器通道 `4.1.85`–`4.3.85`（CH1–CH3）、負載有功功率 `0.12.85`（W）、累計電量 `0.13.85`、保護狀態 `8.0.2014`（`0` 正常、`1` 過熱 `85 °C`、`2` 過載 `2200 W`）和底座 MCU 韌體版本 `8.0.2022`。直接存取 `/dev/ttyS3` 前，請停止製造商 `ha_*` 守護進程（`sys.svc.gateway=100`），避免與 `ha_master` 爭用序列埠。
- **Zigbee / Thread 無線模塊：** Silicon Labs EFR32MG Multi-PAN Zigbee/Thread RCP 透過 SPI `/dev/spidev2.0` 連接（執行時 `4 MHz`，OTA 時 `2 MHz`；IRQ `PH19` / `gpio243`，喚醒 `PB8` / `gpio40`，復位 `PB7` / `gpio39`）。原廠韌體搭配 `cpcd` 以及 `zigbeed` / `Z3Gateway` / `ha_matter`（PTY `/dev/ttyZigbeeNCP`）。直接接管 SPI 前，請停止製造商 `zigbee_*` 守護進程（`sys.zigbee.ota=21`）。
- **接近和環境光感測器：** VisionICs `VI5300` 飛行時間（ToF）接近感測器（`twi1` `0x6c`、`"vi5300 Proximity Sensor"`）透過 Android `SensorManager`（`TYPE_PROXIMITY`）提供，採用**反向二值**極性（`1.0` = 近，`0.0` = 遠）。`/dev/vi5300` 提供原始毫米距離和觸發閾值（`ioctl` `0x8010700c` 讀取 16 位元組測距結構體，`0x4004700f` 設定以 mm 為單位的觸發閾值）。環境光由 `MK6212`（`twi1` `0x43`、`"mk6212 Ambient Light Sensor"`、`TYPE_LIGHT`）感測。重新啟動後，`VI5300` 保持空閒，直至執行 `/system/bin/vi5300 -s`（`setprop sys.gateway.config 3`）。
- **製造商軟體與啟動初始化：** 在持有者自行準備系統並替換 Aqara 介面的裝置上，`com.lumi.systemmanager`（`SystemManager.apk`）在啟動時觸發 `setprop sys.gateway.config 3`，啟動 `VI5300` 測距。停用 `com.lumi.systemmanager` 前請保留這一啟動觸發機制，否則 `TYPE_PROXIMITY` 將一直處於未啟用狀態。請保留 `com.lumi.settings`（`LumiSettings.apk`），因為系統沒有原版 AOSP `Settings.apk`。靜態韌體分析表明，替換 Aqara 介面時可考慮停用以下原廠套件，尚未經實機驗證，其中包括製造商的 OTA 應用 `com.lumi.ota`：`com.aqara.inhome.launcher`、`com.aqara.inhome.manager`、`com.aqara.inhome.vassistant`、`com.aqara.inhome.embedded_chat`、`com.aqara.music`、`com.lumi.siri`、`com.lumi.dream`、`com.lumi.ota`、`com.lumi.aging`、`com.goodix.rawdata`、`com.lumi.factory` 和 `com.android.gallery3d`。
- **麥克風與音訊：** 透過 Android `AudioRecord` 使用 4 通道數位麥克風陣列（`SUNXI-DMIC`，ALSA 混音器聲卡 `1`，由 `tinymix` 存取控件 `0..3`）。另有揚聲器（`SUNXI-CODEC`，功放啟用引腳 `PF2`）。
- **顯示、觸控、RTC 和溫度：** 4 通道 MIPI DSI `gc9702_lcd`（竪屏 `720x1440` 或橫屏 `1440x720`，`ro.sf.lcd_density=240`）。可透過 `Settings.System.screen_brightness`（`0`–`255`）或 `/sys/class/leds/lcd-backlight/brightness`（僅 `system:system`，硬體 `pwm3` 為 `50 kHz`）調節背光。Goodix 電容觸控控制器（`twi0` `0x5d`、`/sys/class/ctp/tp_version`），`sd2059` 硬體 RTC（`twi1` `0x32`），SoC 溫度位於 `/sys/class/thermal/thermal_zone0/temp`（千分之一攝氏度）。
- **不具備：** 面向使用者的原廠開發者選項或 ADB 開關、64 位元（`arm64-v8a`）執行能力、系統原廠 CA 儲存中的 Let’s Encrypt `ISRG Root X2`（`8794b4e3.0`；已有 `ISRG Root X1`）、實體攝影機（儘管 `/vendor/etc/init` 中存在未啟用的攝影機 HAL 佔位項）、加速度計、陀螺儀、磁力計、溫濕度感測器、直接控制 GPIO 繼電器的 sysfs 節點，以及 `/dev/ttyS2`、`/dev/ttyS4`、`/dev/ttyS5`（已在 DTS 中停用）。
