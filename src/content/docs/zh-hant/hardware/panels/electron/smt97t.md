---
title: SMT97T
description: Electron SMT97T 的硬體資料。這款 9.7 吋壁掛面板採用 Rockchip rk3566，配有兩個繼電器及可由應用程式直接控制的 RGB LED，透過 ZX-SMT97 韌體建置字串辨識。
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9.7 吋
support: 僅有面板持有者回報
root: 尚未確認
webview_ships_with: '尚未確認'
webview_can_reach: '尚未確認'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
---

:::note
本頁和面板應用程式的 `zx-smt97` 設定檔以[一位面板持有者的硬體回報](https://github.com/panel-assistant/ha-integration/issues/37)為依據。面板應用程式從 1.0.5 版起提供這個設定檔。繼電器支援是根據持有者對原廠繼電器介面的說明實作，尚未在執行 Panel Assistant 的實機上確認。
:::

SMT97T 是 **Electron**（ELC）的 9.7 吋 Android 13 壁掛面板。它回報的型號與裝置識別值和 [SMT156](/zh-hant/hardware/panels/electron/smt156/)完全相同，都是 `rk3566_t`。面板應用程式會用韌體建置字串 `ro.build.display.id` 來區分兩者，SMT97T 的字串以 `ZX-SMT97` 開頭。

<a id="initial-debugging-access"></a>

## 首次啟用偵錯

**不使用電腦，透過 TCP 連接埠 5555 使用網路 ADB：尚未確認。** 持有者的回報未說明如何在新面板上首次開啟偵錯。

**首次開啟 USB 偵錯的步驟也尚未確認。** 請向供應商索取你使用的確切韌體版本所適用的偵錯指引，並確認面板是否有 USB 資料連接埠。如果面板支援 USB 偵錯，請使用 [USB 安裝工具](/zh-hant/install/install-over-usb/)。

檢查 root 權限前，必須先有可用的 ADB 連線。能否取得 root 權限和能否首次啟用偵錯是兩回事。

<a id="what-the-owner-reported"></a>

## 持有者的回報內容

|                |                                                                                                                      |
| -------------- | -------------------------------------------------------------------------------------------------------------------- |
| 設定檔比對特徵 | 型號與裝置識別值均為 `rk3566_t`，韌體為 `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                                   |
| SoC            | Rockchip rk3566                                                                                                      |
| Android        | 13（API 33），`userdebug` 組建，SELinux 為 permissive 模式                                                           |
| 儀表板         | 直向顯示時可正常使用，包括即時攝影機卡片                                                                             |
| 亮度、休眠     | 可從 Home Assistant 控制，實體電源按鈕的操作尚未回報至 Home Assistant                                                |
| RGB LED        | 可正常使用，包括顏色和效果                                                                                           |
| 光線感測器     | 只能回報較粗略的分段讀值                                                                                             |
| 近距離感應     | 無讀值，揮手喚醒無法使用                                                                                             |
| 喇叭、麥克風   | 可正常使用，包括裝置端喚醒詞                                                                                         |
| 繼電器         | **兩個**，分別對應原廠 `/dev/gpio_control` 裝置的 GPIO 4 和 5。一般應用程式即可使用，面板應用程式從 1.0.5 版起可控制 |

<a id="relays"></a>

## 繼電器

這些繼電器和 [NSPanel Pro Gen2](/zh-hant/hardware/panels/sonoff/nspanel-pro-gen2-86/)的不同，沒有透過 sysfs 類別提供。原廠的繼電器應用程式透過對 `/dev/gpio_control` 發出 ioctl 來切換繼電器，並傳入 GPIO 編號作為引數。繼電器 1 對應 GPIO 4，繼電器 2 對應 GPIO 5。所有使用者都可以讀寫這個裝置節點，因此面板應用程式能以自身的原生程式碼控制繼電器，無需 root 或輔助程式。只有存在該節點時，繼電器才會顯示在 Home Assistant 中，而 SMT97 設定檔無法在其他硬體上選用。

如果你有 SMT97T，歡迎[回報錯誤或提供支援報告](https://github.com/panel-assistant/android/issues/new/choose)。若能確認兩個繼電器都能切換並回報狀態，尤其有幫助。
