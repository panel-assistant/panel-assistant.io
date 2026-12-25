---
title: 社群面板設定檔
description: 匯入社群設定檔，主要適用於沒有內建設定檔的面板，或啟用設定檔未宣告的攝影機。
sidebar:
  label: 概覽
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

在[目錄](#catalogue)中找到你的面板，下載對應的 YAML 檔，再依照你使用的版本操作。如果目錄中沒有你的面板，可以[自行編寫設定檔](/zh-hant/reference/profiles/)。

面板應用程式絕不會自動選用這些設定檔。設定檔可能描述的是修改過的面板，或是單一使用者回報的安裝案例。列入目錄不表示面板應用程式 ha-paneld 能在原廠狀態的面板上運作。

<a id="trying-a-community-profile-safely"></a>

## 安全試用社群設定檔

只有在現場有人能看見並觸碰面板時才可操作。請依照[設定檔測試檢查清單](/zh-hant/reference/profiles/testing/)操作。

匯入前請先閱讀 YAML。檔案中指定的韌體、修改情況，以及至少一個完整[比對群組](/zh-hant/reference/profiles/format/#match)中的每條規則，都必須符合你的面板。

若要查看面板的各項值，請開啟 `http://<panel-ip>:8888/diag`。`Device` 末尾會顯示型號，接著是括號中的裝置名稱。`Firmware` 是 `build_display`，`ha-paneld` 是應用程式版本。若要查看目錄中名稱為 `ro.…` 的值，請在 `adb shell getprop` 後面加上該名稱再執行。

<a id="released-panel-app-10"></a>

### 已發行的 1.0 版面板應用程式

1. 在 Home Assistant 開啟面板的裝置頁面，選擇**造訪**，再開啟**設定檔**。也可以直接開啟 `http://<panel-ip>:8888/profiles`（預設連接埠）。
2. 匯出使用中的修訂版本，並[建立面板的完整備份](/zh-hant/manage/updates-and-recovery/#make-a-backup)。
3. 選擇**匯入**，再選擇**驗證 YAML**。識別資料未完全相符、缺少必要的驅動程式，或回報有不安全的輸入對應時，請停止操作。
4. 選擇**儲存修訂版本**。
5. 選擇**啟用**。面板應用程式會重新啟動。
6. 確認使用中的修訂版本，再測試控制項與 Home Assistant 實體。啟用成功不代表這些功能都能正常運作。
7. 在讓面板無人看管前，請先測試**回復**。如果應用程式無法正常啟動，可能會自動回復至上次可正常運作的設定檔。

選擇**使用自動設定**會讓面板恢復使用內建設定檔。如果沒有相符的內建設定檔，則會使用通用設定檔。

<a id="panel-assistant-11-with-the-11-panel-app"></a>

### Panel Assistant 1.1 搭配 1.1 版面板應用程式

1. [建立面板的完整備份](/zh-hant/manage/updates-and-recovery/#make-a-backup)。

   在 Home Assistant 開啟**所有面板** → **設定檔**，再開啟使用中的設定檔。複製全部文字，與新的 YAML 一起保存。

2. 選擇**新增設定檔**，以新的 YAML 取代編輯器中的文字。
3. 在**檢查面板**下選擇面板，再選擇**檢查**。缺少必要的驅動程式或回報有不安全的輸入對應時，請停止操作。

   如果設定檔適用於其他硬體，**檢查**不會發出警告，因此請自行核對比對規則。

4. 選擇**儲存設定檔**。如果改為編輯共用設定檔，可能會更新所有使用該設定檔的面板。
5. 按下標有面板名稱的**在…上試用**按鈕。面板應用程式會重新啟動。
6. 確認目前執行的修訂版本，再測試控制項與 Home Assistant 實體。啟用成功不代表這些功能都能正常運作。
7. 在讓面板無人看管前，請先測試能否切換回原本的設定。在**你的面板**下選擇**自動**或面板先前使用的設定檔。

無論使用哪個版本，如果螢幕變黑或沒有回應，請依照[這些復原步驟](/zh-hant/reference/profiles/testing/#the-panel-is-dark-or-unresponsive)操作。

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## 啟用設定檔未宣告的面板攝影機

只要攝影機能正常運作，大多數面板都不必修改設定檔。如果沒有攝影機選項，請在 Home Assistant 開啟面板的裝置頁面，選擇**造訪**，再選擇**設定**。攝影機卡片會顯示下列原因之一：

- **設定檔停用了攝影機。** `hardware.camera: false` 表示該裝置無法作為室內攝影機，例如 HDMI 擷取裝置。若要提供攝影機功能，請移除這一行，或將它設為 `true`。
- **Android 找不到攝影機。** 如果面板有攝影機，請在設定檔中設定 `hardware.camera: true`。
- **Android 尚未回應。** 請等幾秒再重新載入**設定**頁面。

若要變更設定檔，請建立副本，編輯後套用至面板。請參閱 [1.1 版步驟](/zh-hant/reference/profiles/#panel-assistant-11)或 [1.0 版步驟](/zh-hant/reference/profiles/#panel-app-10)。[格式參考](/zh-hant/reference/profiles/format/#platform-and-hardware)中有 `hardware.camera` 的說明。

如果宣告了面板沒有的攝影機，開啟時會失敗並顯示 `no_camera_id`。螢幕關閉時，只有面板具備可正常運作的 LED 指示燈，攝影機才能運作。

攝影機在啟用前會維持關閉。透過 Home Assistant 的攝影機實體開啟時，面板螢幕會要求你核准。

<a id="catalogue"></a>

## 目錄

以下設定檔都是草稿。沒有個別連結的檔案位於 [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)，需要 Panel Assistant 1.1 搭配 1.1 版面板應用程式。

解鎖、刷機和 ROM 維護不在本指南的範圍內。

<a id="amazon-echo-show-5--8-and-echo-spot"></a>

### Amazon Echo Show 5 / 8 和 Echo Spot

適用於持有者已自行安裝 LineageOS 18.1 的 MT8163 機型。原廠 Fire OS 不受支援。請在[型號表](/zh-hant/hardware/panels/amazon/echo-show-5-gen2/#models)中找到你的裝置代號，再閱讀[證據說明](/zh-hant/reference/profiles/community/echo-show-5-gen2/)。

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml)：`cronos`。
- `community-amazon-echo-show-lineageos18.yaml`：`checkers`、`cronos` 和 `crown`。
- `community-amazon-echo-spot-lineageos18.yaml`：Echo Spot `rook`。

連結中的 `cronos` 草稿需要 1.1 版面板應用程式。如果使用 1.0 版，請改用 [1.0 版的 `cronos` 草稿](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml)，該版本使用 `brightness-zero` 關閉螢幕。

1.0 版不會檢查是否使用 LineageOS，且需要應用程式可使用的 root 權限。只有 Android 型號名稱與 `AMZN Echo Show 5 (2nd Generation)` 完全相同才會相符。

在 Panel Assistant 1.1 中，這三份草稿都會：

- 要求 `ro.product.system.device` 和 LineageOS 建置識別資訊同時相符；
- 在完全不使用 root 權限的情況下，透過 Android `AccessibilityService` 執行，應用程式不使用 `su`；
- 預設使用 `brightness-zero` 關閉螢幕；
- 視 `rook` 為沒有接近感測器的裝置，其 `OPT3001` 只能感測環境光；
- 將 Show 5/8 的攝影機隱私遮蓋開關維持為唯讀。

連結中的 `cronos` 草稿還設定了 `dashboard_zoom: 85`。

<a id="aqara-magicpad-s1-and-s1-pro"></a>

### Aqara MagicPad S1 和 S1 Pro

適用於持有者已自行準備好系統的裝置。原廠裝置沒有持有者可存取的 ADB 設定。準備系統需要使用 FEL（S1）或 MediaTek BROM/fastboot（S1 Pro）。

|            | MagicPad S1                               | MagicPad S1 Pro                                 |
| ---------- | ----------------------------------------- | ----------------------------------------------- |
| 檔案       | `community-aqara-magicpad-s1.yaml`        | `community-aqara-magicpad-s1-pro.yaml`          |
| 型號       | `lumi.controller.a4acn1`                  | `lumi.controller.acn002` / `AIP10A`             |
| 處理器     | Allwinner R311                            | MediaTek MT8788                                 |
| Android    | 8.1                                       | 9                                               |
| ABI        | 僅 `armeabi-v7a`                          | `arm64-v8a` + `armeabi-v7a`                     |
| 接近感測器 | 讀值反向的 `Si1151` `TYPE_PROXIMITY`      | 讀值反向的 `STK3x1x`/`EPL2219` `TYPE_PROXIMITY` |
| 無線模組   | `/dev/ttyS2` 上經 UART 連接的 `EFR32MG21` | 無 Zigbee 無線模組                              |
| 繼電器     | 無                                        | 無                                              |

### JBL Link View

- `community-jbl-link-view.yaml`：適用於持有者已自行準備好系統、執行 Android Things 8.1（`OIMK.211005.001`）的 `opal` 裝置。
- `ro.oem.product.brand` 必須是 `jbl`，不分大小寫，因此絕不會與 Lenovo Smart Display 8/10 相符。
- 使用 `brightness-zero` 關閉螢幕。
- 請保持 `com.google.android.things.sparrow.oem` 啟用。請參閱[證據說明](/zh-hant/reference/profiles/community/jbl-link-view/)。

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml`：適用於持有者已自行準備好系統、執行原廠 Android 10 Go 的 `CD-24502F`（`Helios`）裝置。
- 適用於無 root 權限的 32 位元 `armeabi-v7a` 啟動器或自助終端設定。請參閱[證據說明](/zh-hant/reference/profiles/community/lenovo-smart-clock-2/)。

<a id="lenovo-smart-display-7-8-and-10"></a>

### Lenovo Smart Display 7、8 和 10

- `community-lenovo-smart-display-8-10.yaml`：適用於持有者已自行準備好系統、執行 Android Things `OIMK` 的 8（`amber`）和 10（`blueberry`）機型。
- `community-lenovo-smart-display-7.yaml`：僅適用於持有者已自行準備好系統、執行 `OIMC` 的 7（`ivy`）機型。與社群的 `ivy-aosp81` 系統不相符。
- 請對照[證據說明](/zh-hant/reference/profiles/community/lenovo-smart-display/)核對型號與韌體。
- 兩份設定檔都僅支援 32 位元 `armeabi-v7a`，並使用 `brightness-zero` 關閉螢幕。
- 請保持 `com.google.android.things.sparrow.oem` 啟用。

### Lenovo ThinkSmart View

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) 適用於持有者已自行安裝 LineageOS 15.1（Android 8.1）的裝置。比對的識別資訊為 `lenovo starview` / `starfire`。

- 使用 `KEYCODE_SLEEP` 關閉螢幕。
- 觸碰螢幕無法喚醒面板，按音量鍵則可以。
- 貢獻者已確認可透過 Home Assistant 調暗螢幕、關閉螢幕及喚醒面板。請參閱[設定步驟](/zh-hant/reference/profiles/community/lenovo-thinksmart-view/)。

連結中的草稿（`0.4.1`）需要 1.1 版面板應用程式，且須符合 `ro.lineage.device=starfire`。如果使用 1.0 版，請改用 [`0.3.0` 草稿](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml)。

### Portworld YC-SM10P

[`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) 適用於搭載 RK3566、執行 Android 11 的 [Portworld YC-SM10P](/zh-hant/hardware/panels/portworld/yc-sm10p/)。需要應用程式可使用的 root 權限。1.0 和 1.1 版使用同一個檔案。

### Raspberry Pi 4

[`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) 適用於搭配另購觸控螢幕的 KonstaKANG LineageOS（Android 16）系統。必須先為觸控螢幕新增 Android 輸入設定檔，才能透過觸控喚醒螢幕。1.0 和 1.1 版使用同一個檔案。

### Sunworld YC-SM55P

請先試用隨附的 `sunworld-p76s01` 設定檔。從面板應用程式 1.0.10 版起，此設定檔會比對 YC-SM55P 和 YC-SM08P 的建置顯示名稱前綴 `P76S01-`。在 1.1 版中，如果面板配有動作感測器，也會讀取其資料。

[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) 是依據一位貢獻者搭載 RK3576S 的 5.5 英吋 YC-SM55P 編寫的。

- 此機型使用 Portworld P76S01 主機板。8 英吋 YC-SM08P 及掛 Wiren Board、ALLNET 和 herry-24 品牌銷售的同款面板也使用這款主機板。
- 選配感測器和攝影機在實際面板上測試前會維持停用。請參閱[證據說明](/zh-hant/reference/profiles/community/sunworld-yc-sm55p/)。
- 連結中的草稿需要 1.1 版面板應用程式。如果使用 1.0 版，請改用[修訂版本 `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml)。
