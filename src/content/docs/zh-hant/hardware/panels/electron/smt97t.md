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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

請向供應商詢問如何在你使用的確切韌體版本上開啟 USB 偵錯，並請對方確認面板是否有 USB 資料連接埠。充電連接埠不一定能傳輸資料。

如果面板支援 USB 偵錯，請搭配電腦和 USB 資料傳輸線使用 [USB 安裝工具](/zh-hant/install/install-over-usb/)。

這款面板需要面板應用程式 1.0.5 或更新版本。1.0.5 版新增了這款面板的 `zx-smt97` 設定檔。

這款 9.7 吋 **Electron**（ELC）面板的硬體資料來自[一位面板持有者的硬體回報](https://github.com/panel-assistant/ha-integration/issues/37)。

<a id="initial-debugging-access"></a>

## 首次啟用偵錯

- **不使用電腦，透過 TCP 連接埠 5555 使用網路 ADB：** 尚未確認，目前沒有已知的方法。
- **首次開啟 USB 偵錯的步驟：** 尚未確認，請詢問供應商。
- **Root 權限：** 尚未確認。檢查 root 權限前，必須先有可用的 ADB 連線。

<a id="what-the-owner-reported"></a>

## 持有者的回報內容

|                |                                                                                    |
| -------------- | ---------------------------------------------------------------------------------- |
| 設定檔比對特徵 | 型號與裝置識別值均為 `rk3566_t`，韌體為 `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106` |
| SoC            | Rockchip rk3566                                                                    |
| Android        | 13（API 33），`userdebug` 組建，SELinux 為 permissive 模式                         |
| 儀表板         | 直向顯示時可正常使用，包括即時攝影機卡片                                           |
| 亮度、休眠     | 可從 Home Assistant 控制，電源按鈕尚未回報至 Home Assistant                        |
| RGB LED        | 可正常使用，包括顏色和效果                                                         |
| 光線感測器     | 只能回報較粗略的分段讀值                                                           |
| 近距離感應     | 無讀值，揮手喚醒無法使用                                                           |
| 喇叭、麥克風   | 可正常使用，包括裝置端喚醒詞                                                       |
| 繼電器         | **兩個**，分別對應 `/dev/gpio_control` 的 GPIO 4（繼電器 1）和 GPIO 5（繼電器 2）  |

[SMT156](/zh-hant/hardware/panels/electron/smt156/) 回報的型號與裝置識別值也相同。SMT97T 的韌體名稱（`ro.build.display.id`）以 `ZX-SMT97` 開頭。

<a id="relays"></a>

## 繼電器

面板應用程式從 1.0.5 版起可切換兩個繼電器，無需 root 權限或輔助程式。目前還沒有人在執行 Panel Assistant 的 SMT97T 上確認這項功能。只有在面板具備原廠繼電器介面 `/dev/gpio_control` 時，繼電器才會顯示在 Home Assistant 中。

請[告訴我們](https://github.com/panel-assistant/android/issues/new/choose)兩個繼電器是否都能切換並回報狀態。
