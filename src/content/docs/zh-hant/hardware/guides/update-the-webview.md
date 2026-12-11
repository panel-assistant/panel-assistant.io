---
title: 更新系統 WebView
description: 說明為什麼多數壁掛面板需要較新的 Android System WebView 才能顯示 Home Assistant 儀表板，以及各面板的安裝方式。
sidebar:
  label: 更新 WebView
  order: 2
---

WebView 過舊是這些面板初次啟用時最常見的問題。如果儀表板無法顯示，請先檢查 WebView 版本。

面板應用程式的內建繪製引擎使用 Android 的**系統 WebView**。多數這類面板出廠時搭載的版本太舊，無法顯示目前的 Home Assistant 前端介面。一開始就可能出現儀表板空白、版面顯示異常、卡片缺失，或「browser not supported」（不支援此瀏覽器）的訊息。支援的面板可以透過 Home Assistant 取得已驗證的 WebView，方式見下一段。**Electron WF1589T 和 ZHICAI SMT1019 都有 Google Play**，請直接在面板上透過 Play 商店更新 _Android System WebView_，或使用 Google Play 上的 WebView 開發版管道。

<span lang="en">Installation and panel-app updates started from Home Assistant can also install a verified compatible WebView. This needs a supported profile, a non-Play-managed provider with the same package and signer as the selected build, and a permitted installation route. If that update remains unfinished, choose **Try again** in the panel's update Repair. It checks existing work before requesting another attempt; there is no scheduled retry. An old engine does not prevent setup and pairing, but the dashboard may still fail to display. The TPA10's signature-locked stock provider still needs its documented root swap before a differently signed replacement can be used.</span>

<a id="manual-fallback"></a>

## 手動備用方式

如果無法使用受管理的安裝方式，請依照下方適用於你面板的方法操作。這項作業需要在裝置上動手，與安裝或更新 Panel Assistant 不同，你需要一部備有 Android `adb` 工具的電腦。若要直接透過 adb 手動安裝標準 Android System WebView（套件 **`com.android.webview`**），請選擇符合面板 Android 版本與 ABI 的建置版本。過程不需要第三方應用程式商店。

:::tip
<span lang="en">The package name must be `com.android.webview` for the system to select it automatically. The **SystemWebView** builds from Cromite and LineageOS use `com.android.webview` and do register as the provider, but the regular Cromite **browser** app uses a different package and does not. Use the SystemWebView build, not the browser APK.</span>
:::

<a id="stock-versions-and-known-working-replacements"></a>

## 出廠版本與已確認可用的替代版本

「出廠版本」是製造商韌體隨附的版本，可透過檢查韌體或在實機上確認。「替代版本」是安裝後已確認可用的版本。可再散布的建置版本也會以 ha-paneld 的發行附件提供。下載後，用 `adb install -r <file>` 手動安裝。

| 面板                                   | ABI           | 出廠版本（製造商韌體）                                                                                      | 替代版本                                                                                                                                                                                                                                                                                                   | 下載                                                                                                                                                                                                                                                                                                                  |
| -------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NSPanel Pro 86P (PX30)                 | arm64-v8a     | 韌體 1.5.0 和 3.5.1 搭載 Chromium **107.0.5304.105**，4.0.12 搭載 **131.0.6778.200**                        | **LineageOS** 138.0.7204.63，適用於 Android **8.1** 的最後一個建置版本                                                                                                                                                                                                                                     | [發行附件](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk)、[APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download) |
| NSPanel Pro 120P (PX30)                | arm64-v8a     | 韌體 4.0.12 搭載 Chromium **129.0.6668.70**，其他韌體版本尚未確認                                           | **LineageOS** 138.0.7204.63，已在 120P 上驗證。這是 Android 8/9 可用的最高主版本。                                                                                                                                                                                                                         | 使用上方的 138 版發行附件                                                                                                                                                                                                                                                                                             |
| TPA10 (rk3566)                         | armeabi-v7a   | <span lang="en">**Chrome 83** (`com.android.webview`), too old for a current Home Assistant frontend</span> | <span lang="en">**LineageOS** SystemWebView 150.0.7871.63. Vanilla Chromium, so camera streams autoplay (Cromite 147 blocks autoplay and is kept as a fallback). **Signature-locked: needs the [root swap](/zh-hant/hardware/panels/tuya/tpa10/#webview-update-this-first), not a plain sideload.**</span> | [arm 版發行附件](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk)                                                                                                                                                                                 |
| WF1589T (rk3576)                       | arm64-v8a     | Google Play 版 WebView，會自動更新                                                                          | 從 Play 商店更新，無需手動安裝                                                                                                                                                                                                                                                                             | 無                                                                                                                                                                                                                                                                                                                    |
| S9E (rk3566)                           | **arm64-v8a** | 2024-07 韌體搭載 Chromium **83.0.4103.120**，2025-12 韌體搭載 **131.0.6778.200**                            | 這兩版韌體均沒有已確認可用的替代版本。光有 root 權限和 userdebug 建置，無法證明替代版本可用。                                                                                                                                                                                                              | 無                                                                                                                                                                                                                                                                                                                    |
| SMT1019 (rk3576)                       | arm64-v8a     | `com.google.android.webview` **124.0.6367.179**，Android 14 **含** Google Play                              | **從 Play 商店更新 _Android System WebView_**，無需手動安裝。請勿手動安裝 `com.android.webview` 建置版本。這款面板的 WebView 提供者清單由產品的覆疊設定提供，因此系統可能不會選用手動安裝的提供者。                                                                                                        | 無                                                                                                                                                                                                                                                                                                                    |
| ZX-SMT156 (RK3566_T)                   | arm64-v8a     | Google WebView **149.0.7827.164**（回報者裝置的韌體）                                                       | 從 Google Play 更新，尚未確認可更新到的最高版本                                                                                                                                                                                                                                                            | 無                                                                                                                                                                                                                                                                                                                    |
| Shelly Wall Display, original (MT6580) | armeabi-v7a   | **未知**（Android 7 基礎 ROM）                                                                              | [Shelly 官方 ZIP 檔](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip)中的 `com.google.android.webview` **119.0.6045.194**。詳見 [Shelly Wall Display 系列頁面](/zh-hant/hardware/panels/shelly/#webview)。                                                     | 無                                                                                                                                                                                                                                                                                                                    |
| Shelly Wall Display X2 (SC7731E)       | armeabi-v7a   | **未知**（Android 8.1 基礎 ROM）                                                                            | 尚未確認替代版本，請用 `adb shell dumpsys webviewupdate` 檢查                                                                                                                                                                                                                                              | 無                                                                                                                                                                                                                                                                                                                    |
| Shelly Wall Display X2i (RK3326-S)     | arm64-v8a     | 原廠韌體 2.5.4 搭載 Chromium **131.0.6778.200**                                                             | 2.8.5 之前只能使用製造商提供的 Chromium **131**。2.8.5 讓裝置擁有者可自行選擇 WebView 實作，目前尚未驗證有哪些實作可用。                                                                                                                                                                                   | 無                                                                                                                                                                                                                                                                                                                    |
| Shelly Wall Display X1i (arm64)        | arm64-v8a     | **未知**（Android 11 基礎 ROM，Shelly 的 OTA 更新不含此版本）                                               | 尚未確認替代版本，請用 `adb shell dumpsys webviewupdate` 檢查                                                                                                                                                                                                                                              | 無                                                                                                                                                                                                                                                                                                                    |
| Shelly Wall Display XL                 | arm64-v8a     | 回報者裝置的韌體搭載 Google WebView **131.0.6778.105**                                                      | 尚未確認替代版本。已安裝版本的簽署者與更新方式均未驗證。                                                                                                                                                                                                                                                   | 無                                                                                                                                                                                                                                                                                                                    |
| Meta Portal 10-inch (2nd gen)          | arm64-v8a     | Meta WebView，Chromium **131.0.6778.39**                                                                    | Chromium **131**，只能使用製造商提供的版本。目前沒有更新的 Meta WebView。                                                                                                                                                                                                                                  | 無                                                                                                                                                                                                                                                                                                                    |

所有鏡像建置版本都在 [Panel WebView 鏡像發行頁](https://github.com/panel-assistant/android/releases/tag/webview-mirror)，其中的可用版本清單由社群維護。如果你在其他面板或版本上成功使用某個 WebView 建置版本，歡迎提供資訊。

:::note

- <span lang="en">**Pick a verified compatible WebView for your panel and firmware.** The NSPanel Pro’s Android 8.1 caps at Chromium 138, the last major for Android 8 and 9. Android version alone does not establish whether a panel can install or select a newer provider: package, signer, ABI and the firmware’s provider rules also matter. The TPA10 has reached Chromium 156.0.8078.47 after its initial root swap and a verified same-signer update; the manual procedure below retains the known-working 150 build, not a final ceiling.</span>
- **APKMirror 的直接下載連結是短效的預先簽署網址，會在一小時內失效。** 請使用下載頁面或上方具有永久連結的發行附件。這份鏡像供沒有 Play、出廠韌體已落後多年的面板使用。若沒有鏡像，尋找可用的建置版本可能得花上好幾天。

:::

<a id="vendor-locked-panels"></a>

### 由製造商鎖定的面板

在 2.8.5 之前已驗證的韌體上，**Shelly X2i** 最高只能用到 Chromium **131**。Android 更新時只接受 Shelly 的簽章，會拒絕手動安裝的 Google WebView。韌體 2.8.5 讓裝置擁有者可自行選擇 WebView 實作。目前尚未驗證 X2i 上有哪些實作可用。 **Meta Portal 10-inch (2nd gen)** 同樣只能用到 Chromium **131**，鎖定的提供者清單只接受 Meta WebView。使用已驗證的原廠韌體時，只有製造商能提供系統接受的新版引擎，目前沒有這樣的版本。[社群對 Portal 設定方式的研究](/zh-hant/hardware/panels/meta/#cve-2026-43499-and-community-provisioning)尚未確認可行且經過驗證的 WebView 升級方式。Chromium 131 已不再收到 Chromium 安全性修正。這不代表儀表板目前一定無法顯示。其他 Portal 型號未經驗證，請勿假設其版本或版本上限與實測型號相同。

<a id="sideload-and-verify"></a>

## 手動安裝及驗證

1. 下載套件名稱為 **`com.android.webview`** 的新版 **Android System WebView** APK。各 Android 版本建議使用 **LineageOS** System WebView。138 是適用於 Android 8/9 的最後一個主版本，鏡像提供的 150 建置版本則需要 Android 10 以上以及經驗證的安裝方式。這些建置版本使用未經修改的 Chromium，不含 Cromite 的自動播放限制，因此不會因這項限制而擋住 Home Assistant 的攝影機串流。這些版本可自由再散布。只靠套件名稱相符，還無法確認系統是否接受該提供者，或其簽署者是否相容。選擇符合面板 ABI 的版本，並只使用已確認適用於該韌體的方式安裝。

   :::caution
   <span lang="en">The plain sideload below works on panels whose ROM waives the WebView signature check, such as the NSPanel Pro's `userdebug` build. **Signature-locked panels, including the TPA10 and probably other vendor `user` builds, reject it** with `signatures do not match`. The TPA10 has a verified one-time root swap that replaces the system WebView file and clears its `packages.xml` entry; this is not a general route for other locked panels. See [the TPA10 procedure](/zh-hant/hardware/panels/tuya/tpa10/#webview-update-this-first).</span>
   :::

2. <span lang="en">Sideload it. This needs no root:</span>

   ```sh
   adb install -r android-system-webview.apk
   ```

   <span lang="en">It installs to `/data/app` and supersedes the stale stock WebView.</span>

3. 確認目前使用的提供者及版本：

   ```sh
   adb shell dumpsys webviewupdate | grep "Current WebView package"
   ```

若面板列出多個提供者，請明確選取新安裝的提供者：

```sh
adb shell cmd webviewupdate set-webview-implementation com.android.webview
```

你也可以在 Developer options（開發人員選項）中使用 _WebView implementation_（WebView 實作方式）。
