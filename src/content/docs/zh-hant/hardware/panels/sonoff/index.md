---
title: Sonoff NSPanel Pro
description: 初代 Sonoff NSPanel Pro 86P 與 120P 的硬體資訊。初代 NSPanel Pro 採用 Rockchip PX30，內建 Zigbee 無線電模組。
vendor: Sonoff
panelIndex: true
sidebar:
  label: 概覽
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

先在手機的 eWeLink 應用程式中[啟用 adb](#gaining-adb-and-root-access)，再[安裝面板應用程式](/zh-hant/install/installing-ha-paneld/)。

本頁介紹 **[86P](/zh-hant/hardware/panels/sonoff/nspanel-pro-86p/)** 和 **[120P](/zh-hant/hardware/panels/sonoff/nspanel-pro-120p/)**，不涵蓋雙繼電器型號 **[NSPanel Pro Gen2 86](/zh-hant/hardware/panels/sonoff/nspanel-pro-gen2-86/)**。

<a id="gaining-adb-and-root-access"></a>

## 取得 adb 和 root 權限

:::caution
**有一台 120P 透過 USB 連接埠供電後，啟動了原廠更新，清除了面板上的應用程式和設定。** 如果使用 120P，請先試試 eWeLink 的方式。只有在你已準備好重新設定面板時，才使用 USB。
:::

透過 adb，電腦或 Home Assistant 就能在面板上安裝應用程式。**adb 不需密碼**。執行任何含 `adb` 指令的步驟前，請先[在電腦上安裝 adb](/zh-hant/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb)。

<a id="1-turn-on-adb"></a>

### 1. 啟用 adb

**韌體 1.3.2 以上，或不確定韌體版本時：**

1. 將面板連結至你的 eWeLink 帳號。
2. 在手機的 **eWeLink 應用程式**中開啟面板的 _裝置設定_，請勿在面板上操作。
3. 點按 **裝置 ID** 八次，或直到出現 _開發人員模式_。
4. 在這裡啟用 adb。

部分韌體也會同時啟用網路 adb，這樣就不必拆開外殼。

若要確認，請在電腦上執行 `adb connect <panel-ip>:5555`。你可以在路由器的已連線裝置清單中找到面板的位址。

如果連線成功，請略過步驟 2 的指令。若連線失敗，請依照下方舊版韌體的 USB 步驟操作。在 120P 上，這些步驟可能會清除面板上的應用程式和設定。

**舊版韌體：** 使用外殼內的 USB 連接埠。

1. 關閉斷路器以切斷市電。面板連接電腦期間，請保持市電斷開。
2. 如果使用 86P，請卸下背面的螺絲並拔開觸控接頭。連接埠位於背蓋和電路板後方。
3. 透過 USB 連接電腦。在 120P 上，這可能會清除面板上的應用程式和設定。

120P 的連接埠也在外殼內，但步驟 2 只適用於 86P。

**只有在 eWeLink 應用程式未提供開發人員模式時**（有使用者回報從 1.4 起的部分韌體有此情況），才強制以復原模式開機。**這會清除面板上的應用程式和設定。** 面板也會還原為復原分割區中的韌體，通常是出廠時的舊版韌體。

1. 將 [Ultra Small Launcher](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) 下載到電腦。
2. 關閉斷路器以切斷市電，再拆開外殼，透過 USB 連接電腦。連接期間請保持市電斷開。
3. 在 Sonoff 開機動畫播放時，讓面板**斷電再通電五次**。外殼開啟時，絕不可使用市電斷路器進行此操作。
4. 在面板以復原模式開機期間，執行 `adb install ultra-small-launcher.apk`。
5. 重新啟動後，將這個啟動器（主畫面應用程式）設為預設。
6. 依序前往 _設定、系統、關於平板電腦、版本號碼_，點按「版本號碼」七次，再開啟 USB 偵錯。

<a id="2-switch-to-network-adb"></a>

### 2. 切換到網路 adb

在 adb 可透過 USB 正常運作時，於電腦上執行以下指令：

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # keep network adb on after a restart
```

若要安裝自己的應用程式，請執行 `adb -s <panel-ip>:5555 install your-app.apk`。

<a id="3-root"></a>

### 3. 取得 root 權限

取得 root 權限並非必要，面板應用程式[無需 root 即可安裝和執行](/zh-hant/hardware/guides/root-access/#what-root-is-for)。在這款面板上，取得 root 權限後，應用程式就能完全關閉背光。

root 權限會永久保留，即使恢復原廠設定也一樣。已向 eWeLink 註冊的面板取得 root 權限後，還會[永久失去部分雲端功能](/zh-hant/hardware/guides/firmware-backup-and-restore/#per-panel-notes)。

面板應用程式需要永久安裝 `su` 才能取得 root 權限。這個程式可授予應用程式 root 權限。已測試的版本是 **SuperSU `su` 2.76**：

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

在確認 adb 與 `su` 都能穩定運作之前，請勿停用 eWeLink 應用程式（`com.eWeLinkNSPro.dev`、`com.eWeLinkControlPanel`）。你還需要其他方式回到主畫面及返回上一頁，例如面板應用程式的導覽操作。在韌體 4.x 上，除非已開啟 [Zigbee 路由器開關](#zigbee-gateway)，否則停用 `com.eWeLinkControlPanel` 可能會讓 Zigbee 閘道器維持關閉狀態。

資料來源：blakadder 的[手動安裝指南](https://blakadder.com/nspanel-pro-sideload/)與[進階操作指南](https://blakadder.com/nspanel-pro-secrets/)。

<a id="webview-update-this-first"></a>

## WebView：請先更新

系統 WebView 負責顯示儀表板。從 Home Assistant 啟動安裝或更新面板應用程式時，可以安裝已驗證的相容 WebView。

如果更新一直未完成，請在面板的更新修復項目中選擇 **再試一次**。[手動備用方式](/zh-hant/hardware/guides/update-the-webview/#manual-fallback)是透過 adb 更新。

一台搭載韌體 3.5.1 的 86P 內建 Chromium 107（`107.0.5304.105`），版本太舊，無法顯示目前的 Home Assistant 儀表板。透過 adb 更新後，這台面板執行的是 Chromium 138。請先查看已安裝的版本。

<a id="variants-86p-and-120p"></a>

## 型號差異：86P 與 120P

|                      | 86P                                              | 120P                                               |
| -------------------- | ------------------------------------------------ | -------------------------------------------------- |
| 螢幕                 | **480×480** 正方形，約 4 吋，160 dpi，僅支援直向 | **750×1334** 直向，240 dpi（覆寫為 250），支援橫向 |
| 晶片                 | Rockchip **PX30**                                | Rockchip **RK3326-S**，同系列                      |
| `ro.product.version` | `NSPanel86P_x.y.z` 或 `s6_android_x.y.z`         | `NSPanel120P_x.y.z`                                |
| 完整韌體映像檔       | **3.0.0** 及更早版本，以及 **4.0.12**            | 僅 **4.0.12**                                      |

兩款面板都有以下規格：

- Android 8.1（API 27）、arm64-v8a、2 GB RAM，`/data` 儲存空間約 3.5 GB
- 支援 Zigbee 3.0、Wi-Fi 和藍牙，但沒有 NFC、紅外線、乙太網路或行動網路
- 可搭配[語音助理](/zh-hant/manage/voice-assistant/)使用的麥克風和喇叭

兩款面板回報的型號都是 `px30_evb`。可依螢幕尺寸區分，或執行 `adb shell getprop ro.product.version`。

<a id="firmware-quirks-by-version"></a>

### 各韌體版本的特性

兩款面板若要採取保守做法，建議維持在 **4.0.12**。任何較新的版本都請先在一台面板上試用。刷寫程序僅在實機上測試至 **4.4.0**。

下表使用 eWeLink 應用程式顯示的版本號，並非 `ro.product.version`。

| 韌體               | 變更內容                                                                                                                                                                                     | 處理方式                                                                                            |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| **1.4 以上**       | 曾有回報指出開發人員模式已移除，但也有使用者回報在 1.7.0 和 3.4.0 上仍可使用。已檢查的 4.x 韌體仍包含此模式                                                                                  | [先試試 eWeLink 應用程式](#gaining-adb-and-root-access)。備用方式**會清除面板上的應用程式和設定**。 |
| **4.0.0**          | 內建 F-Droid 應用程式商店                                                                                                                                                                    | 確認 **APP** 與 **OS** 版本都顯示 4.0.0 或以上。                                                    |
| **4.5.1 與 4.5.2** | 兩款型號都有大量使用者回報約每 10 到 60 分鐘就會重新啟動一次，我們尚未重現此問題                                                                                                             | 使用 4.0.12，或先在一台面板上測試較新的版本。                                                       |
| **4.5.3**          | 新增 Matter 自動探索功能。120P 會更新系統韌體，86P 則只更新應用程式                                                                                                                          | 目前沒有證據顯示此版本會反覆重新啟動。                                                              |
| **4.6.0**          | 可透過 `nspanelpro.local` 開啟本機網頁入口，使用 MQTT Discovery 匯出至 Home Assistant，也可使用 Matter 橋接器。這兩項功能都[在 4.1.0 推出](/zh-hant/hardware/firmware/nspanel-pro/)          | 4.6.2 只更新應用程式。                                                                              |
| **4.7.0**          | 可在螢幕上控制 BASIC-1GS 開關。[有使用者回報](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789)子裝置連線出現問題，尚未驗證                                                      | 部分使用者重新啟動後問題就解決了，但並非所有人都有效。                                              |
| **4.8.0**          | 支援螢幕旋轉、更多 Zigbee 裝置，以及從 Home Assistant 控制 Smart Security。eWeLink 工作人員[介紹了自動更新選項](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) | 穩定性未知。請檢查自動更新設定，否則面板可能會自行更新。                                            |
| **4.9.x**          | `com.eWeLinkControlPanel` 新增 BTHome 藍牙閘道器                                                                                                                                             | 如果面板正在執行藍牙代理，請停用此應用程式。請先閱讀[何時可安全停用](#3-root)。                     |

發行說明請參閱 [Sonoff 的變更記錄](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq)，下載與刷寫方式請參閱 [NSPanel Pro 韌體](/zh-hant/hardware/firmware/nspanel-pro/)。更換韌體前，請先閱讀[韌體備份與還原](/zh-hant/hardware/guides/firmware-backup-and-restore/#per-panel-notes)。請勿在這款面板上使用 `rkdeveloptool`。

請使用完全符合面板型號的韌體。Tuya S6E 和 T6E 採用不同的硬體，相容性仍未經驗證。Seaky 提醒，Sonoff 更新[可能會讓另一款 T6E 變體無法開機](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643)。使用者回報：[S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852) 與 [S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944)。

<a id="zigbee-gateway"></a>

## Zigbee 閘道器

安裝面板應用程式後，面板就能作為 Zigbee **路由器**，擴充既有的 ZHA 或 Zigbee2MQTT 網路。這需要**韌體 2.2.0 以上**，其中包含 Sonoff 自家的 Zigbee 閘道器軟體。沒有這套軟體，下方的開關就不會出現。

1. 在 ZHA 或 Zigbee2MQTT 中允許裝置加入網路。
2. 開啟 `switch.<panel>_zigbee_router`。
3. 如果使用韌體 4.x，還需在面板應用程式的「設定」分頁選擇 **送出加入要求**。在這些版本上，單獨開啟開關不會搜尋網路。

面板隨後會在 ZHA 或 Zigbee2MQTT 中顯示為路由器。如果 15 分鐘後仍未加入，請再試一次或關閉開關。反覆嘗試加入可能會耗用大量 CPU 資源。

在韌體 3.x 及更早版本上，如果閘道器運作異常，面板應用程式可以關閉開關。感測器 `sensor.<panel>_zigbee_gateway_health` 會顯示閘道器的狀態。如果無法辨識 4.x 的配置，則會顯示 `unknown`。

面板應用程式支援 4.0.12 的閘道器配置。較新的 4.x 版本可能需要更新面板應用程式。社群來源為 seaky 工具的問題回報 [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241)、[244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) 與 [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255)。

目前沒有文件記載這款面板具備 Thread 邊界路由器功能。

**原廠韌體 3.8.0 的 CPU 使用率過高：** 一位使用者在 120P 上[確認原廠 Zigbee 看門狗存在缺陷](https://github.com/panel-assistant/android/issues/34)。這個缺陷可能會占滿一個 CPU 核心，並導致 Zigbee 無法恢復運作。重新啟動只能暫時排除問題。

社群檢查 4.0.12 和 4.6.0 時，未發現此缺陷。面板應用程式偵測到此缺陷時可以發出警告。嘗試修復前，請先閱讀[效能調校](/zh-hant/manage/performance/)。

**從 NSPanelTools 遷移：** 請先移除 NSPanelTools，再啟用 Panel Assistant 的螢幕與感測器控制。NSPanelTools 安裝在 `/vendor` 中的閘道器仍會保留，Panel Assistant 可以使用它。

若要改在面板上執行完整的 Zigbee2MQTT 或 ZHA 協調器，請參閱 [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee)。這會取代原廠閘道器。

<a id="sensors-light-and-proximity-are-app-direct"></a>

## 感測器：應用程式可直接讀取光線與接近訊號

面板應用程式無需 root 權限即可讀取光線與接近訊號。面板也有加速度計，但沒有溫度或濕度感測器。

接近感測讀值會因個別裝置、型號和韌體而異，請執行引導式接近感測設定。靜止時讀值偏高屬正常現象。

- **舊版韌體：** 提供多階讀值。
- **約從 3.0.0 至 3.4 之間的某個版本開始（各方回報不一），直到 4.0.12：** 大多只能辨識近或遠。一位 86P 使用者在 3.7.0 上仍有多階讀值。
- **4.0.12：** 86P 恢復多階讀值，120P 仍只能辨識近或遠。

資料來源為 seaky 工具的問題回報 [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142)、[144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144)、[171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) 與 [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262)。

## LED

尚未找到可控制的 RGB LED。

<a id="performance-expectations"></a>

## 效能表現

在完整支援的面板中，這款面板的[效能屬於入門等級](/zh-hant/hardware/#performance-comparison)。大型儀表板若有大量卡片、大圖或涵蓋長時間的歷史圖表，可能會出現畫面卡頓和重新載入的情況。請先使用[效能調校](/zh-hant/manage/performance/)介紹的自動儀表板實體篩選器。

<a id="also-sold-as"></a>

## 其他名稱

NSPanel Pro 86、NSPanel Pro 120、NSPanel Pro Gen1、SN_3326S、SN-RKPX30-NSP-01、nspanel-pro-ver120。
