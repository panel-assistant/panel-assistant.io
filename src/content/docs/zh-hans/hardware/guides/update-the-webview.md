---
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
title: 更新系统 WebView
description: 更新过旧的 Android System WebView，让墙面板能显示 Home Assistant 仪表盘。
sidebar:
  label: 更新 WebView
  order: 2
---

如果仪表盘一片空白、显示异常、缺少卡片或提示“浏览器不受支持”，请更新面板的 **Android System WebView**。它负责渲染仪表盘。

<a id="update-from-home-assistant"></a>

## 从 Home Assistant 更新

1. 打开**设置 → 系统 → 更新**，选择面板的更新。如果版本号后显示 **+ WebView**，则只会更新 WebView。
2. 安装更新。对于 NSPanel Pro 86P 或 120P，更新可包含 WebView；运行 `2.6.8-beta.33` 的 TPA10 需要先使用 root 权限替换 WebView。
3. 如果更新未完成，请打开**设置 → 系统 → 修复**。在面板更新的[修复项](/zh-hans/home-assistant/repairs/)中选择**重试**。

如果面板带有 **Google Play**，请从 Play 商店更新 _Android System WebView_。

要查看当前版本，请在 Home Assistant 的面板设备页面上选择**访问**。打开**仪表盘**，找到 _系统 WebView_。

尽量使用高于 Home Assistant [现代前端最低版本要求](/zh-hans/hardware/guides/home-assistant-frontend-floor/)的 WebView。低于此要求时，仪表盘版本较旧、运行较慢，甚至可能无法显示。

<a id="if-the-webview-cannot-be-updated"></a>

## 如果无法更新 WebView

从 1.1.0-rc2 起，Panel Assistant 可以在部分面板上安装自带 GeckoView 浏览器引擎的应用。在 Fire HD 10 上，或当 NSPanel Pro 或 TPA10 的 WebView 版本过旧而拒绝更新时，Panel Assistant 会自动安装此应用。面板需要约 1.5 GB 的可用存储空间。如需手动选择，请在**所有面板**中找到该面板的卡片，如果有**下次更新使用的渲染引擎**选项，请将其设为 **GeckoView**。

使用 GeckoView 时，面板通知不可用，来自广播卡片的呼叫不会响铃，视频通话也只能发送音频。

<a id="stock-versions-and-known-working-replacements"></a>

## 原装版本与已知可用的替代版本

如果 Home Assistant 未提供 WebView 更新，请使用下表中的方法。标有“尚未确认”的条目尚未经过实机验证。

| 面板                                                    | ABI                     | 原装 WebView                                                                                           | 更新方法                                                                                                                                                                                                                                                                                                                                                |
| ------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NSPanel Pro 86P (PX30)                                  | arm64-v8a               | 固件 1.5.0 和 3.5.1 上为 Chromium **107.0.5304.105**，4.0.12 上为 **131.0.6778.200**                   | **侧载** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk)（[APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)），已验证 |
| NSPanel Pro 120P (RK3326-S)                             | arm64-v8a               | 固件 4.0.12 上为 Chromium **129.0.6668.70**，其他固件上的版本尚未确定                                  | **侧载** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk)，已验证                                                                                                                                                                                             |
| Smatek T6E / S6E 和 Sznaner 86M（PX30）                 | arm64-v8a + armeabi-v7a | Android 8.1 上的 `com.android.webview`                                                                 | **侧载** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk)（尚未确认）                                                                                                                                                                                         |
| Lenovo ThinkSmart View（LineageOS 15.1）                | **仅 armeabi-v7a**      | Android 8.1 上的 `com.android.webview`                                                                 | **侧载** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk)（尚未确认）                                                                                                                                                                                         |
| Aqara Panel Hub S1 Plus（R818）                         | **仅 armeabi-v7a**      | Chromium **74.0.3729.186**（过旧）                                                                     | 仅当面板已运行您自行安装的 Android 时，才可**侧载** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk)（尚未确认）                                                                                                                                          |
| Amazon Echo Show 5/8 第 1 代和第 2 代（LineageOS 18.1） | **仅 armeabi-v7a**      | Android 11 上的 `com.android.webview`                                                                  | **侧载** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk)，注意仅有 1 GB 内存（尚未确认）                                                                                                                                                                 |
| Tuya TPA10 (rk3566)                                     | armeabi-v7a             | 2.6.8-beta.33 自带 **Chrome 83**（版本过旧）；3.6.023 自带 **141.0.7390.111**（一位设备用户反馈）      | 在 2.6.8-beta.33 上，需[使用 root 权限进行一次替换](/zh-hans/hardware/panels/tuya/tpa10/#webview-update-this-first)，换成 [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk)，直接侧载会被拒绝。之后已通过相同签名的更新包升级至 156.0.8078.47              |
| Electron WF1589T (rk3576)                               | arm64-v8a               | Google Play WebView                                                                                    | **Google Play**                                                                                                                                                                                                                                                                                                                                         |
| ZHICAI SMT1019 / WF2489T (rk3576)                       | arm64-v8a               | Android 14 上的 `com.google.android.webview` **124.0.6367.179**                                        | **Google Play**。请勿侧载 `com.android.webview`，面板可能不会选用它                                                                                                                                                                                                                                                                                     |
| ZX-SMT156 (RK3566_T)                                    | arm64-v8a               | Google WebView **149.0.7827.164**（据机主反馈）                                                        | **Google Play**                                                                                                                                                                                                                                                                                                                                         |
| Sunworld YC-SM55P（P76S01）                             | **仅 arm64-v8a**        | Android 14 上的 `com.google.android.webview`                                                           | **Google Play**。切勿侧载 `com.android.webview`，Android 会忽略它                                                                                                                                                                                                                                                                                       |
| 初代 Shelly Wall Display（MT6580）                      | armeabi-v7a             | **未知**（Android 7）                                                                                  | [Shelly 官方 ZIP](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip)，`com.google.android.webview` **119.0.6045.194**（尚未确认）。请在刷入 `2.8.x` **之前**安装 ZIP，或在安装 ZIP 后重新刷入 `2.8.x`，以保留 `ISRG Root X2` 证书。参阅 [Shelly WebView](/zh-hans/hardware/panels/shelly/#webview)            |
| Shelly Wall Display X2 (SC7731E)                        | armeabi-v7a             | **未知**（Android 8.1）                                                                                | 尚未确定                                                                                                                                                                                                                                                                                                                                                |
| Shelly Wall Display X2i (RK3326-S)                      | arm64-v8a               | 出厂固件 2.5.4 为 Chromium **131.0.6778.200**                                                          | 在 2.8.5 之前只能使用厂商提供的版本，停留在 **131**。固件 2.8.5 新增了供机主选择 WebView 的设置，但可选的提供程序尚未验证                                                                                                                                                                                                                               |
| Shelly Wall Display X1i                                 | arm64-v8a               | **未知**（Android 11）                                                                                 | 尚未确定                                                                                                                                                                                                                                                                                                                                                |
| Shelly Wall Display XL                                  | arm64-v8a               | Google WebView **131.0.6778.105**（据机主反馈）                                                        | 尚未确定                                                                                                                                                                                                                                                                                                                                                |
| Smatek S9E (rk3566)                                     | **arm64-v8a**           | 2024-07 固件上为 Chromium **83.0.4103.120**，2025-12 固件上为 **131.0.6778.200**                       | 尚未确定                                                                                                                                                                                                                                                                                                                                                |
| Meta Portal 第 1 代、第 2 代、Go、Plus 第 2 代          | arm64-v8a + armeabi-v7a | `com.facebook.portal.webview`，10 英寸第 2 代在固件 3051355900018050 上使用 Chromium **131.0.6778.39** | **仅限 Meta 更新**。Meta 自带的更新程序在一台实测的 10 英寸第 2 代设备上安装了 WebView 16.0.1（Chromium **138.0.7204.180**）。其他型号尚未验证                                                                                                                                                                                                          |
| Amazon Fire HD 10（第 11 代，`KFTRWI`）                 | arm64-v8a + armeabi-v7a | `com.amazon.webview.chromium`，Fire OS 7.3.3.1（`PS7331.4494N`）搭载 Chromium **120**                  | **仅限 Amazon OTA 或 Amazon Appstore**。请勿侧载 `com.android.webview` 或 `com.google.android.webview`                                                                                                                                                                                                                                                  |

Chromium 138 是支持 Android 8 和 9 的最后一个主版本，已不再获得安全修复。仅凭 Android 版本无法确定面板能否接受更新的 WebView。如果面板对应的行标有**尚未确定**，说明我们尚未找到可用的替代版本，请勿侧载。

如果表中没有您的面板，说明我们尚未确认可用的替代版本。

<a id="provider-regimes"></a>

## WebView 提供程序规则

如果固件不接受某个 WebView，Android 会忽略或拒绝它。请只安装表中您的面板所在行指定的软件包。

<a id="vendor-locked-panels"></a>

### 厂商锁定的面板

Meta Portal 和 Fire HD 10 只接受各自厂商提供的 WebView。只有厂商更新才能替换它。

### Shelly Wall Display V2

对于固件版本为 2.8.5 或更高版本的 V2 面板（X1i、X2i、XL、U1 和 D1），请使用固件中的 WebView 设置。

<a id="manual-fallback"></a>

## 手动备用方法

仅当表中注明**侧载**时，才按以下步骤操作。您需要一台装有 Android `adb` 工具的电脑。先在面板上[开启调试](/zh-hans/install/prepare-a-panel/)，然后[安装 `adb` 并连接面板](/zh-hans/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb)。

<a id="sideload-and-verify"></a>

## 侧载与验证

1. 通过表中您的面板所在行的链接下载对应版本。

   如果选择其他版本的 **Android System WebView**，包名必须为 **`com.android.webview`**。其 ABI 必须与表中一致，签名密钥也必须与已安装的 WebView 相同。150 系列版本需要 Android 10 或更高版本。

   Cromite 147 会阻止自动播放，因此 Home Assistant 摄像头视频流不会自动开始播放。

2. 使用下载的文件名进行安装：

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match`：面板无法接受此版本。请停止操作。TPA10 上使用 root 权限替换 WebView 的方法并不通用于其他面板。
   - `INSTALL_FAILED_NO_MATCHING_ABIS`：文件的 ABI 不匹配。

3. 在 `Current WebView package` 一行查看当前启用的 WebView 及其版本：

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. 如果仍在使用旧版 WebView，请打开**开发者选项 → WebView 实现**。如果列出了多个选项，请在此处选择新版，或运行：

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
