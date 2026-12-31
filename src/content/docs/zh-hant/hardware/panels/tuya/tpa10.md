---
title: Tuya TPA10
description: 在搭載 Rockchip rk3566 的 10.1 吋 Tuya TPA10 壁掛面板上啟用 ADB、替換舊版 WebView，並查看各韌體版本可用的功能。
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10.1 吋，1920 × 1200
support: 完整支援
root: '視韌體而定。已在 2.6.8-beta.33 上驗證可透過 root 輔助程式完整控制硬體。據使用者回報，3.6.023 沒有 root 權限，應用程式仍可執行。'
webview_ships_with: '經測試的 2.6.8-beta.33 搭載 Chromium 83，3.6.023 則搭載 141.0.7390.111（使用者回報）'
webview_can_reach: '已在 2.6.8-beta.33 上使用 root 權限替換 WebView，再以相同簽署者的版本更新，確認可使用 Chromium 156.0.8078.47。尚未確定版本上限。'
released: '2023-08（估計）'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: 'Tuya 產品目錄中的名稱'
  - brand: Tuya
    name: 'Control Panel MAX'
    note: '零售和 FCC 登錄名稱'
  - brand: Tuya
    name: 'T2E'
    note: '商貿和購物平台上列出的型號'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'MOES 零售商品，SKU 為 CCP-TY10。一位使用者回報，包裝內的裝置為 TPA10-M2E'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

開始前，請先查看面板的韌體版本。以下步驟已在執行 `2.6.8-beta.33` 且[已取得 root 權限](/zh-hant/hardware/guides/root-access/)的 Android 11 裝置上測試過。

1. 如果是這個版本，請[啟用 USB ADB](#gaining-adb-and-root-access)。
2. [替換 WebView](#webview-update-this-first)。這是用來顯示儀表板的瀏覽器引擎。原廠版本太舊，無法顯示目前的 Home Assistant 儀表板。
3. [安裝面板應用程式](/zh-hant/install/installing-ha-paneld/)。

韌體 `3.6.023` 的 WebView 版本夠新，無需 root 權限，但面板會拒絕透過 ADB 安裝應用程式。從 1.1.0-rc2 起，Panel Assistant 會[透過面板的「檔案」應用程式安裝](#install-on-firmware-36023)，並提示你該點選哪些項目。

若使用其他版本，請先閱讀[韌體與 root 權限](#firmware-and-root-access)。該版本可能沒有 root 權限，而更新 WebView 的步驟需要此權限。

不打算取得 root 權限嗎？購買或安裝前，請先查看[沒有 root 權限時可用的功能](#using-panel-assistant-without-root)。

TPA10 也以 TPA10-M2（M2A、M2E、M2U、M2X）、Panel MAX 和 SmartOS Xinch 等名稱銷售。其 FCC ID 為 [2A789-TPA10](https://fccid.io/2A789-TPA10)，登錄名稱為「Control Panel MAX」。原廠應用程式的套件名稱均以 `com.smartos.xinch` 開頭。

<a id="gaining-adb-and-root-access"></a>

## 取得 adb 和 root 存取權

以下步驟已在 `2.6.8-beta.33` 上驗證。你需要一台裝有 [`adb`](/zh-hant/hardware/tools/) 的電腦和一條 USB 傳輸線。面板從牆上背板取下後，可透過 USB-C 連接埠供電。

**1. 開啟開發人員選項。** 開啟「設定」中的「_關於_」，連點七下建構編號或版本號碼。

**2. 從開發人員選項開啟 Tuya 的診斷應用程式**（介面只有中文）。只要保持開啟，就能透過 USB 使用 ADB，不需要面板的 ADB 密碼。

**3. 連接 USB 並確認 root 權限。** 請勿按下 USB-C 連接埠旁的內凹針孔按鈕。

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

如果第二個指令沒有顯示 `uid=0`，請在此停止。

**4. 讓 ADB 在重新啟動後保持啟用。** 將以下指令碼儲存為 `persist-adb.sh`。

將每台要使用的電腦上 `~/.android/adbkey.pub` 的內容貼到 `PASTE` 那一行，取代原有文字，每行一把金鑰。

```bash
settings put global adb_enabled 1                   # USB debugging
settings put global development_settings_enabled 1  # keep Developer options visible
setprop persist.adb.tcp.port 5555                   # network adb on :5555

mkdir -p /data/misc/adb
cat >> /data/misc/adb/adb_keys <<'KEYS'
PASTE-EACH-adbkey.pub-LINE-HERE
KEYS
chmod 640 /data/misc/adb/adb_keys
chown system:shell /data/misc/adb/adb_keys 2>/dev/null
restorecon /data/misc/adb/adb_keys 2>/dev/null

setprop ctl.restart adbd                            # apply now
echo "adb persisted: adb_enabled=$(settings get global adb_enabled) tcp=$(getprop persist.adb.tcp.port)"
```

讓診斷應用程式保持開啟，並執行指令碼：

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. 透過 Wi-Fi 連線。** 面板連上 Wi-Fi 後，在上述任一台電腦上執行 `adb connect <panel-ip>:5555`。

恢復原廠設定會清除這些設定，之後請重新執行指令碼。

社群提供的「啟用 ADB」密碼產生方法在受測裝置上[無效](https://github.com/seaky/nspanel_pro_tools_apk/issues/123)。

:::danger
太早停用原廠的 `com.smartos.xinch.*` 套件，可能會讓你無法再操作面板。請等到 ADB 連線穩定，且已有其他方式可取代實體按鈕的功能，最後再停用這些套件。面板應用程式提供**返回**和**儀表板**動作，以及按鈕背光和 LED 實體。
:::

如果 ADB 仍可使用，你可以用 `pm enable` [重新啟用已停用的套件](/zh-hant/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb)。

<a id="webview-update-this-first"></a>

## WebView：請先更新

`2.6.8-beta.33` 內建的 WebView 是 **Chrome 83**。以下步驟會將其替換為 **LineageOS System WebView 150**，需要 root 權限。目前尚未驗證任何無需 root 權限的替換方式，Panel Assistant 也無法代您完成首次替換。韌體 `3.6.023` 無需執行這些步驟，據使用者回報，該版本內建 WebView 141。

第一次直接執行 `adb install -r` 會失敗，並顯示 `INSTALL_FAILED_UPDATE_INCOMPATIBLE`。`com.google.android.webview` 版本雖可安裝，但系統始終不會選用它。

開始前，請先[備份韌體](/zh-hant/hardware/guides/firmware-backup-and-restore/)。

**1. 下載 WebView** 到電腦：

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. 連線並確認 root 權限。** 執行所有步驟時，請保持這個終端機視窗開啟。

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. 關閉 verity。** 僅在面板系統從未修改過時執行一次。

請先接上 USB 傳輸線。透過 USB 執行 `adb root` 比透過網路更可靠。以下指令會重新啟動面板，之後請重複步驟 2。

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. 將新版 WebView 複製到面板，並備份舊檔案。** 兩份備份都成功後才能繼續。

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. 替換 WebView 檔案。**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. 從 `packages.xml` 移除舊版 WebView 的項目。** 請勿手動編輯檔案。如果指令碼回報錯誤，請停止操作。

```bash
adb -s $IP shell "su root sh -c 'cp /data/system/packages.xml /data/local/tmp/pkgs.xml; chmod 644 /data/local/tmp/pkgs.xml'"
adb -s $IP pull /data/local/tmp/pkgs.xml packages.xml
python3 - <<'PY'
import xml.etree.ElementTree as ET
d = open('packages.xml', encoding='utf-8').read()
m = '<package name="com.android.webview"'
assert d.count(m) == 1, 'expected exactly one com.android.webview package'
s  = d.find(m); ls = d.rfind('\n', 0, s) + 1                      # start of that line
e  = d.find('</package>', s) + len('</package>'); le = d.find('\n', e) + 1  # end of its closing line
new = d[:ls] + d[le:]
ET.fromstring(new)                                                # abort if the result isn't valid XML
open('packages.xml', 'w', encoding='utf-8').write(new)
print('removed com.android.webview; XML still valid')
PY
```

**7. 將檔案放回原處並重新啟動。**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. 檢查瀏覽器引擎。** 在面板上開啟任一可查詢使用者代理字串的網頁，查看是否有 `Chrome/150.0.7871.63`。

即使替換成功，Android 內建的 WebView 設定仍可能顯示 `83.0.4103.120`。

**如果發生任何問題**，請將步驟 4 的備份複製回原處，再重新啟動：

- 將 `/data/local/tmp/webview.bak` 複製到 `/product/app/webview/webview.apk`
- 將 `/data/local/tmp/packages.xml.bak` 複製到 `/data/system/packages.xml`

請使用與步驟 5 和 7 相同的 `mount`、`chown`、`chmod` 和 `restorecon` 指令。如果面板沒有回應，請參閱[救援卡住的面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/)。

後續版本的 LineageOS System WebView 可用 `adb install -r` 安裝。在受測韌體上，WebView 已成功更新至 **156.0.8078.47**。[Cromite 147](/zh-hant/hardware/tools/) 是備用選項，但使用時需要輕觸一下才能開始播放攝影機串流。

同時顯示多張 720p 攝影機即時影像卡片時，可能會掉幀。請使用解析度較低的串流，或減少自動播放的卡片數量。

<a id="firmware-and-root-access"></a>

## 韌體與 root 權限

找不到這款面板的原廠韌體版本說明。除了 `2.6.8-beta.33`，下表資訊均來自使用者回報。

| 韌體            | root 權限與 WebView                                                                                                                                                                                                                                                                                                                                                                                                   |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2.6.8-beta.33` | 已測試。`userdebug` 版本，可在 shell 中使用 `su`。                                                                                                                                                                                                                                                                                                                                                                    |
| `2.8.0beta9`    | [一位使用者](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861)的面板執行此版本，已取得 root 權限。[另一位使用者](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352)表示，TPA10 的 `userdebug` 韌體雖有 `su`，卻會阻止應用程式使用它。                                                                                                |
| `2.9.604`       | [原廠更新](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222)移除了 `su`、停用了 `adb root`，並還原為較舊的原廠 WebView。使用 Magisk 的結果不一，有人[恢復了 root 權限](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346)，也有人[在第二次開機時失去 root 權限](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250)。 |
| `3.0.605`       | [一位 TPA10-M3 使用者](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355)回報，系統沒有 `su`，拒絕執行 `adb disable-verity`，且 WebView 簽章不符。                                                                                                                                                                                                                                    |
| 其他 `3.x` 版本 | [一位 TPA10-M2A 使用者](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464)回報，ADB 密碼有效，但無法取得 root 權限。                                                                                                                                                                                                                                                                  |
| `3.6.023`       | [兩位 TPA10-M2E 使用者](https://github.com/panel-assistant/android/issues/249)回報，該版本沒有 root 權限，搭載 WebView 141.0.7390.111，透過 ADB 安裝時會出現 `SHELL Not Allowed` 錯誤。可[透過「檔案」應用程式安裝](#install-on-firmware-36023)。                                                                                                                                                                     |

如果你需要 root 權限或替換後的 WebView，除非能確認更新後仍會保留，否則請[略過原廠更新](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540)。

更換韌體前，請先閱讀 [TPA10 備份與復原注意事項](/zh-hant/hardware/guides/firmware-backup-and-restore/#per-panel-notes)。絕對不要清除 `vendor_storage`，也絕對不要混用不同硬體版本（例如 M2E 和 M3）的 `boot`、`dtbo` 和 `vbmeta` 檔案。

一家供應商將 TPA10-M2E 和 TPA10-M2U 列為[相容於大樓對講系統](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007)。一位使用者回報，面板隨附的視訊對講機[在更換韌體或重設後便無法使用](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695)。

<a id="install-on-firmware-36023"></a>

### 在韌體 3.6.023 上安裝

此韌體會拒絕所有透過 ADB 安裝應用程式的請求，並顯示 `SHELL Not Allowed` 錯誤。仍可透過面板內建的「檔案」應用程式安裝，無需 root 權限。spsneo 發現了這個方法，Jonnyboyraver 則用此方法安裝了 Panel Assistant 1.0.11，兩人各自使用自己的 TPA10-M2E（[android #249](https://github.com/panel-assistant/android/issues/249)）。我們尚未親自測試。

[spsneo 的指南](https://diy.spsneo.com/tpa10-home-assistant/)說明如何在此韌體上啟用 ADB，並提供所需密碼。從 1.1.0-rc2 起，啟用 ADB 後，請[照常安裝](/zh-hant/install/installing-ha-paneld/)，並依照「檔案」應用程式的相關提示操作。

如果使用較早的版本，或 Panel Assistant 無法開啟「檔案」應用程式，請手動安裝。你需要一台已安裝 [`adb`](/zh-hant/hardware/tools/) 的電腦和一條 USB 傳輸線。

1. 從[最新版本](https://github.com/panel-assistant/android/releases/latest)下載面板應用程式的 `.apk` 檔，並重新命名為 `panel-assistant.apk`。
2. 喚醒面板，將檔案複製到面板，允許「檔案」應用程式安裝應用程式，然後開啟「檔案」：

   ```bash
   adb push panel-assistant.apk /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES allow
   adb shell am start -n com.android.documentsui/.files.FilesActivity
   ```

3. 在面板上依序輕觸 **☰**、**TPA10**、**Download** 資料夾、該檔案、**安裝**，最後輕觸**開啟**。請勿使用 **Downloads** 捷徑，在該處輕觸檔案不會有反應。若找不到 **TPA10**，請輕觸 **⋮**，再輕觸**顯示內部儲存空間**。
4. 授予應用程式所需的權限，包括自行安裝更新：

   ```bash
   adb shell appops set io.panelassistant.android WRITE_SETTINGS allow
   adb shell appops set io.panelassistant.android REQUEST_INSTALL_PACKAGES allow
   adb shell cmd deviceidle whitelist +io.panelassistant.android
   adb shell pm grant io.panelassistant.android android.permission.CAMERA
   ```

5. 在面板的 Android 設定中，允許應用程式**顯示在其他應用程式上層**，讓螢幕能完全變黑。啟用其無障礙服務，以便使用側邊按鈕。
6. 最後，刪除複製的檔案，並撤銷「檔案」應用程式的安裝權限。此步驟由我們補充，並非來自使用者回報：

   ```bash
   adb shell rm /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES default
   ```

7. 在 Home Assistant 中[新增面板](/zh-hant/install/installing-ha-paneld/#over-the-network)。

之後更新時，應該只需在面板上輕觸一次。目前尚無人在此韌體上回報更新經驗，請[告訴我們您的更新情況](https://github.com/panel-assistant/android/issues/249)。

據 Jonnyboyraver 回報，螢幕開關與亮度調整、四個側邊按鈕、接近感測、光照強度感測及相機快照均可正常使用。應用程式無法在此韌體上控制 LED 或按鈕背光。按下側邊按鈕時，Tuya 韌體仍會變更亮度和音量。完全斷電後重新開機，儀表板會自動恢復顯示。

<a id="using-panel-assistant-without-root"></a>

### 在沒有 root 權限的情況下使用 Panel Assistant

韌體必須允許安裝應用程式，或像 [`3.6.023`](#install-on-firmware-36023) 一樣，允許透過「檔案」應用程式安裝。

**儀表板：**`2.6.8-beta.33` 內建的 WebView [版本太舊，無法支援目前的儀表板](/zh-hant/hardware/guides/home-assistant-frontend-floor/)，目前尚未驗證任何無需 root 權限的替換方式。據使用者回報，`3.6.023` 內建的版本夠新。其餘功能詳見下表。較新的韌體版本可能無法提供下列所有感測器或權限。

| 功能                                              | 沒有 root 權限時                                                             |
| ------------------------------------------------- | ---------------------------------------------------------------------------- |
| 距離感測與環境光                                  | 可用                                                                         |
| 室溫與濕度                                        | 面板應用程式 1.1 起可用                                                      |
| 螢幕亮度                                          | 需要**修改系統設定**權限                                                     |
| 四個側邊按鈕與返回功能                            | 需要開啟無障礙功能                                                           |
| 攝影機與麥克風                                    | 需要 Android 權限                                                            |
| 完全關閉螢幕                                      | 需要**顯示在其他應用程式上層**權限（`3.6.023` 使用者回報），否則只能調暗螢幕 |
| RGB LED 與按鈕背光                                | 需要 root 輔助程式                                                           |
| Home Assistant 中的橘色開關事件（`KEYCODE_MUTE`） | 需要 root 輔助程式                                                           |

root 輔助程式是 [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md)，一個以 root 權限執行的小型服務。

<a id="hardware"></a>

## 硬體

| 項目       | 詳細資訊                                                                                                                                                                                                               |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 處理器     | Rockchip **rk3566**，32 位元應用程式（`armeabi-v7a`）                                                                                                                                                                  |
| 螢幕       | 10.1 吋，**1920×1200** 橫向顯示，56 Hz。Android 顯示密度為 **240 dpi**，建議設為 212                                                                                                                                   |
| 音訊       | **麥克風**和**喇叭**。近距離可使用[語音助理](/zh-hant/manage/voice-assistant/)。尚未驗證遠距離收音及播放音樂時的收音效果                                                                                               |
| 無線通訊   | Wi-Fi、Bluetooth 和 BLE。**不支援 NFC、紅外線或行動網路。** 一位使用者回報 [MOES TPA10-M2E 配有 Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695)，Panel Assistant 不會使用它 |
| 有線網路   | 支援 PoE 的乙太網路，透過原廠的 `com.smartos.xinch.platform.ethernet` 運作                                                                                                                                             |
| 距離感測   | Evisionics **VI5300** 飛時測距感測器                                                                                                                                                                                   |
| 溫度與濕度 | **CHT8305**                                                                                                                                                                                                            |
| 環境光     | **CG5256**                                                                                                                                                                                                             |
| 攝影機     | GalaxyCore **GC05A2 / GC5035**，2592×1944，無閃光燈或自動對焦功能。配有 H.264 硬體編碼器，無 HEVC 硬體編碼器                                                                                                           |
| 上市時間   | 根據 [FCC ID 2A789-TPA10 核准資料](https://fccid.io/2A789-TPA10)推估，約為 2023 年 8 月                                                                                                                                |

## LED

正面的 RGB LED 位於 `/sys/class/leds/avs-pwm-led/`。請使用 `avsux_animation` 寫入。將 `custom_animation` 寫入 `avsux_select` 可能會**讓面板重新啟動**。

<a id="sensors"></a>

## 感測器

若要校正面板本身發熱造成的誤差，請在進階檢視中前往「設定」的「感測器」，設定**室溫偏移量**。

如要設定距離感測，請在面板上執行引導式設定。

<a id="buttons"></a>

## 按鈕

- **四個側邊按鈕：** 傳送 `F1` 到 `F4`。
- **橘色按鈕：** 從硬體端將麥克風靜音的開關。
- **針孔按鈕：** 請勿按下。其功能尚未確認，請勿仰賴它來復原面板。

<a id="camera"></a>

## 攝影機

攝影機**預設為關閉**。請在「設定」的「攝影機」卡片上開啟**攝影機**。初始設定為 720p、15 fps 和 2000 kbps。

串流格式為 H.264，網址為 `rtsp://<panel>:8554/live`。如果麥克風可用且已授予權限，串流也會包含室內聲音。

攝影機開啟時，螢幕頂端會閃爍紅燈。閃爍頻率會逐漸降至約每分鐘一次，因此沒看到紅燈不代表攝影機已關閉。

螢幕關閉時，會改由 RGB LED 亮紅燈。如果 LED 無法亮起，攝影機就會停止運作。

請勿在這台面板自己的儀表板上顯示其攝影機畫面。
