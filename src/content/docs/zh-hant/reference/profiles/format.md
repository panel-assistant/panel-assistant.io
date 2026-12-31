---
title: 設定檔格式與相容性
description: 概述採用第 2 版結構描述的面板設定檔有哪些欄位、值與限制，以及面板應用程式採用的比對與相容性規則。
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

請從[最小社群範例](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml)開始，編輯下列欄位。然後在要使用這份檔案的面板上檢查：

- **Panel Assistant 1.1 搭配 1.1 版面板應用程式：** 開啟**所有面板** → **設定檔**。在**檢查面板**下選擇面板，再選取**檢查**。
- **1.0 版面板應用程式：** 開啟面板的**設定檔**頁面，選取**驗證 YAML**。

請使用實際要啟用設定檔的應用程式版本進行檢查。本頁僅提供概述，所有欄位和允許的值都由該版本的結構描述與驅動程式目錄定義。完整步驟請參閱[執行階段面板設定檔](/zh-hant/reference/profiles/)。

若檢查失敗，請前往錯誤訊息指出的欄位路徑和行號。請參閱[無法匯入 YAML](/zh-hant/reference/profiles/testing/#the-yaml-will-not-import)。

<a id="writing-rules"></a>

## 編寫規則

- 欄位名稱使用小寫 `snake_case`。欄位值除非另有說明，皆區分大小寫。
- 面板應用程式無法辨識的欄位、重複的鍵、別名和遞迴鍵都會造成錯誤。
- YAML 標籤無法建立物件。不支援正規表示式。
- 必要欄位不能是 null。若不知道選用欄位的值，請省略該欄位。
- 空字串、空清單、空映射、零和 `false` 的效果可能與省略欄位不同。

<a id="syntax-and-storage-quotas"></a>

### 語法與儲存配額

| 範圍                       | 上限                                   |
| -------------------------- | -------------------------------------- |
| 單一原始 YAML 修訂版本     | 以 UTF-8 編碼計算，最多 128 KiB。      |
| YAML 文件數量              | 必須正好一份，不接受空輸入。           |
| YAML 別名                  | 零。                                   |
| 巢狀層級                   | 最多 20 層集合。                       |
| 剖析器工作量               | 最多 20,000 個剖析器事件。             |
| 單一映射或清單             | 最多 512 個項目，個別欄位可能更少。    |
| 單一字串                   | 最多 16,384 個字元，個別欄位可能更少。 |
| 面板上匯入的設定檔         | 最多 128 個修訂版本。                  |
| 面板上單一匯入設定檔 ID    | 最多 16 個修訂版本。                   |
| 面板上匯入的 YAML 儲存空間 | 總計最多 4 MiB。                       |

最後三項限制不適用於 Home Assistant 設定檔庫。如需釋放面板儲存空間，請參閱[本機設定檔目錄已滿](/zh-hant/reference/profiles/testing/#the-local-profile-catalogue-is-full)。

<a id="identity-and-versions"></a>

## 識別與版本

請選用固定不變的 `id`。若機型名稱可能重複，請加上前綴，例如 `org.example.wallpanel-x1`。

設定檔變更時，請遞增 `version`。將 `schema` 維持在 `2`。若會分享設定檔，請使用語意化版本：

- 修訂版本：不變更比對或行為。
- 次版本：新增功能、加入相容的韌體變體，或提供更安全的建議。
- 主版本：變更比對識別、驅動程式或權限需求，或有其他需要遷移的變更。

<a id="fields"></a>

## 欄位

「必要」表示必須提供該鍵。若為 `[]` 欄位，每個項目都必須提供該鍵。只標示「選用」表示沒有預設值。大多數選用欄位設為 null 的效果與省略該鍵相同。

「純文字」是指不含 C0 或 DEL 控制字元的非空白字串。

下列選用欄位不能是 null：

- `metadata.maturity`。
- 比對條件的 `field` 和 `op`。
- 套件的 `desired_state` 和 `importance`。

整數必須在有號 32 位元整數的範圍內。其他數值若使用 32 位元浮點數，則必須是有限值。

<a id="root-fields"></a>

### 根層級欄位

| 欄位           | 是否必要        | 型別與驗證                                                                                                                                                    |
| -------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | 必要            | 整數，必須是 `2`。                                                                                                                                            |
| `id`           | 必要            | 1 至 128 個字元的字串，使用小寫 ASCII 字母或數字。`.` 或 `-` 只能出現在中間，禁止 `..`。                                                                      |
| `version`      | 必要            | 必須正好三段，以點號分隔。各段為 `0` 或 1 至 9 位且不以零開頭的數字。可加上以點號分隔、由 ASCII 字母、數字和 `-` 組成的預發行識別碼，不允許建置中繼資料後綴。 |
| `display_name` | 必要            | 1 至 100 個字元的非空白字串。                                                                                                                                 |
| `soc_class`    | 必要            | 晶片系列的大類標籤。1 至 100 個字元的非空白字串。                                                                                                             |
| `soc`          | 選用            | 映射。                                                                                                                                                        |
| `metadata`     | 必要            | 映射。                                                                                                                                                        |
| `requires`     | 必要            | 映射。                                                                                                                                                        |
| `match`        | 必要            | 映射。                                                                                                                                                        |
| `platform`     | 必要            | 映射。                                                                                                                                                        |
| `hardware`     | 必要            | 映射。                                                                                                                                                        |
| `sensors`      | 選用，預設 `{}` | 映射。                                                                                                                                                        |
| `identity`     | 選用，預設 `{}` | 映射。                                                                                                                                                        |
| `input`        | 選用，預設 `{}` | 映射。                                                                                                                                                        |
| `cpu`          | 選用，預設 `{}` | 映射。                                                                                                                                                        |
| `display`      | 選用，預設 `{}` | 映射。                                                                                                                                                        |
| `provisioning` | 必要            | 映射。                                                                                                                                                        |

<a id="metadata-and-requires"></a>

### `metadata` 與 `requires`

| 欄位                        | 是否必要           | 型別與驗證                                                                                                                                                                                       |
| --------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `metadata.author`           | 必要               | 1 至 100 個字元的非空白字串。                                                                                                                                                                    |
| `metadata.source`           | 選用               | 最多 500 個字元的絕對 HTTPS 網址，主機不得為空，且不得含有使用者資訊。                                                                                                                           |
| `metadata.links`            | 選用，預設 `[]`    | 最多八個連結，僅供顯示。網址和標籤皆不得重複，連結也不得與 `metadata.source` 重複。                                                                                                              |
| `metadata.links[].label`    | 必要               | 1 至 48 個字元的非空白字串，不含控制字元或 Unicode 格式字元。                                                                                                                                    |
| `metadata.links[].url`      | 必要               | 規則與 `metadata.source` 相同。                                                                                                                                                                  |
| `metadata.license`          | 必要               | 一個或多個 SPDX 樣式的識別碼，每個為 1 至 64 個字元且符合 `[A-Za-z0-9][A-Za-z0-9.+-]*`，只能用 `AND` 或 `OR` 分隔。不接受括號、`WITH` 或說明文字。                                               |
| `metadata.maturity`         | 選用，預設 `draft` | `draft`、`experimental` 或 `verified`。                                                                                                                                                          |
| `metadata.tested_firmware`  | 選用，預設 `[]`    | 最多 32 個非空白字串，每個最多 120 個字元。                                                                                                                                                      |
| `metadata.limitations`      | 選用，預設 `[]`    | 最多 32 個非空白字串，每個最多 500 個字元。                                                                                                                                                      |
| `requires.min_core_version` | 選用               | 以點號分隔的發行版本，最多 64 個字元，由 1 至 4 段數字組成，每段 1 至 6 位。可附加以點號分隔、由 ASCII 英數字元和 `-` 組成的預發行後綴。計入預發行版本的排序後，面板應用程式版本必須相同或更新。 |
| `requires.drivers`          | 必要               | 核心驅動程式 ID 清單。未知的 ID 會造成錯誤，未使用的驅動程式會產生警告。請參閱[驅動程式表](#conditional-driver-requirements)。                                                                   |

中繼資料無法影響比對、驅動程式、存取權或行為。

### `soc`

只加入有公開來源或硬體證據支持的資料。

| 欄位                           | 是否必要          | 型別與驗證                                                           |
| ------------------------------ | ----------------- | -------------------------------------------------------------------- |
| `soc.model`                    | 提供 `soc` 時必要 | 1 至 100 個字元的純文字。                                            |
| `soc.introduced_year`          | 選用              | 1970 至 2100 的整數。請填入 SoC 的推出年份，而非面板的推出年份。     |
| `soc.cpu_cores`                | 選用，預設 `[]`   | 最多八個架構叢集，合計最多 256 個核心。空清單表示 CPU 核心配置不明。 |
| `soc.cpu_cores[].architecture` | 必要              | 1 至 64 個字元的純文字。忽略大小寫後仍不得重複。                     |
| `soc.cpu_cores[].count`        | 必要              | 1 至 128 的整數。                                                    |

### `match`

只要 `match.any` 中有任一群組符合，設定檔就符合。群組的 `all` 清單中，每個條件（單一欄位測試）都必須符合。每個條件只要符合其 `values` 中的任一值即可。

請使用小寫值，因為面板應用程式會先將面板的建置資料轉為小寫。

在使用 Generic 的 1.0 版面板上，[產生裝置草稿](/zh-hant/reference/profiles/#starting-from-generic)會記錄面板本身的值。在 Panel Assistant 1.1 中，開啟**所有面板** → **設定檔**，在**面板工具**下選擇面板，即可查看產品版本、機型和裝置。

| 欄位                       | 是否必要            | 型別與驗證                                                                                                                                                                                                                                                                                              |
| -------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | 必要                | 0 至 1000 的整數。群組優先順序相同時，用來決定設定檔的優先順序。                                                                                                                                                                                                                                        |
| `match.fallback`           | 必要                | 布林值。`true` 只適用於隨附的 `generic` 設定檔。                                                                                                                                                                                                                                                        |
| `match.any`                | 必要                | 最多 64 個群組物件。只有隨附的 Generic 可以使用空清單。                                                                                                                                                                                                                                                 |
| `match.any[].priority`     | 必要                | 0 至 1000 的整數。先比較此值，再比較設定檔優先順序。                                                                                                                                                                                                                                                    |
| `match.any[].all`          | 必要                | 1 至 8 個條件物件。                                                                                                                                                                                                                                                                                     |
| `match.any[].all[].field`  | 選用，預設 `model`  | `model`、`device`、`product_version` 或 `build_display`。1.0.10 版及更新版本的面板應用程式也接受 `smatek_show_navigationbar`。1.1 版面板應用程式也接受 `lineage_device`、`system_device`、`oem_product_brand`、`px30_evb_variant`、`oem_product_name`、`build_type`、`hardware`、`board` 和 `product`。 |
| `match.any[].all[].op`     | 選用，預設 `equals` | `equals`、`starts_with` 或 `contains`。1.1 版面板應用程式也接受 `not_equals`。在 1.1 中，每個群組至少要有一個不使用 `not_equals` 的條件。                                                                                                                                                               |
| `match.any[].all[].values` | 必要                | 1 至 32 個小寫純文字值，每個最多 100 個字元。                                                                                                                                                                                                                                                           |

精確比對產品的群組優先順序應高於範圍較廣的備用群組。只比對 `px30`、`rk3326`、`rk3566` 或 `rk3576` 等共用名稱，不足以證明硬體專用控制可用。

<a id="platform-and-hardware"></a>

### `platform` 與 `hardware`

這裡的許多選項，包括關閉螢幕和繼電器，也需要在 `requires.drivers` 中列出對應的驅動程式。請參閱[驅動程式表](#conditional-driver-requirements)。

| 欄位                                     | 是否必要              | 型別與驗證                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------------------------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | 必要                  | `none`、`android` 或 `toolbox`。                                                                                                                                                                                                                                                                                                                                                                                             |
| `platform.app_can_su`                    | 必要                  | 布林值。`su_form` 為 `none` 時必須是 `false`，為 `android` 或 `toolbox` 時也可以是 `false`。                                                                                                                                                                                                                                                                                                                                 |
| `platform.has_recents`                   | 選用，預設 `true`     | 布林值。                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `platform.has_native_navbar`             | 選用                  | 布林值。會覆寫面板應用程式本身的檢查結果。若要保留檢查，請省略此欄位。                                                                                                                                                                                                                                                                                                                                                       |
| `platform.launcher.vendor_home_packages` | 選用，預設為空清單    | 最多 8 個不重複的 Android 套件名稱。列出不屬於應用程式抽屜的廠商主畫面應用程式。導覽列的啟動器按鈕會略過這些套件，沒有其他符合條件的啟動器時，會開啟面板啟動器。                                                                                                                                                                                                                                                             |
| `hardware.led`                           | 必要                  | 映射。                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `hardware.led.mechanism`                 | 必要                  | `none`、`autodetect`、`rk3576-ioctl`、`rk3576-ioctl-daemon` 或 `sysfs-daemon`。從 1.1.0-rc2 起，也可使用 `sysfs`，並在 `hardware.led.sysfs` 中指定 LED 路徑。`platform.app_can_su` 為 `true` 時，只適用於常駐程式的機制會遭拒。                                                                                                                                                                                              |
| `hardware.led.transfer`                  | 選用，預設 `identity` | 轉換曲線，例如 `identity`、`rk3576-four-bit`、`perceptual`、`gamma` 或實測的 `points`。參數請參閱執行中版本提供的結構描述。                                                                                                                                                                                                                                                                                                  |
| `hardware.screen_off`                    | 必要                  | 關閉螢幕的驅動程式，例如 `brightness-zero`、`su-blpower`、`daemon-blpower`、`keyevent`、`screen-timeout`、`device-admin`、`vendor-rpc` 或 `accessibility-lock`（1.0.9 版及更新版本）。`vendor-rpc` 還需要 `platform.launcher.vendor_service`，這個映射包含廠商應用程式的 `activity`（例如 `com.example.app/.MainActivity`）和本機 TCP `port`。存取權與喚醒需求因驅動程式而異，請查閱執行中版本提供的結構描述並在實機上測試。 |
| `hardware.has_button_backlight`          | 選用，預設 `false`    | 布林值。`true` 會透過輔助程式啟用按鈕背光。                                                                                                                                                                                                                                                                                                                                                                                  |
| `hardware.local_wake`                    | 選用                  | 列出螢幕全黑時可喚醒面板的方式，值不得重複。可選 `touch`、`proximity`（校準後揮手）和 `button`（實體按鈕）。未知時請省略。空清單或 null 表示只能透過 Home Assistant 喚醒。                                                                                                                                                                                                                                                   |
| `hardware.zigbee_gateway_dir`            | 選用                  | 只接受 `/vendor/bin/siliconlabs_host`。                                                                                                                                                                                                                                                                                                                                                                                      |
| `hardware.relay_base`                    | 選用                  | `/sys/class/relay`、`/sys/class/st_relay` 或 `/sys/class/strelay` 其中之一。1.0.7 版及更新版本的面板應用程式也接受 `/sys/devices/platform/leds`。                                                                                                                                                                                                                                                                            |
| `hardware.relay_base_fallbacks`          | 選用，預設 `[]`       | 從上述路徑中選取最多三條。項目不得重複，也不得與 `relay_base` 相同。                                                                                                                                                                                                                                                                                                                                                         |
| `hardware.relay_polarity`                | 選用，預設 `normal`   | 適用於 1.1 版及更新版本的面板應用程式。`normal`（1 為開啟）或 `inverted`（0 為開啟）。設錯值會使所有繼電器的開關狀態反轉。                                                                                                                                                                                                                                                                                                   |
| `hardware.button_led_gpio_base`          | 選用                  | 0 至 4092 的整數，表示一組四個 GPIO 中的第一個。                                                                                                                                                                                                                                                                                                                                                                             |
| `hardware.camera`                        | 選用                  | 布林值。省略時使用 Android 列出的攝影機。`true` 表示即使 Android 未列出任何攝影機，也會提供候選攝影機，`false` 則隱藏攝影機。擷取時一律須有螢幕指示。螢幕關閉時，LED 指示燈也必須亮著，否則會停止擷取。                                                                                                                                                                                                                      |
| `hardware.microphone`                    | 選用                  | `true` 宣告已確認可用的麥克風，`false` 則隱藏麥克風。省略時會先檢查能否收音，再使用 Android 列出的麥克風。                                                                                                                                                                                                                                                                                                                   |
| `hardware.camera_lens_offset_px`         | 選用                  | 整數，從有效顯示區域頂端往上到鏡頭中心的螢幕像素數。用來定位攝影機使用中指示燈。未量測時請省略，指示燈會採用預設位置。                                                                                                                                                                                                                                                                                                       |
| `hardware.touch_click_gain`              | 選用，預設 `0.2`      | 0.05 至 1.0 的數值，用來調整觸碰點擊音量。                                                                                                                                                                                                                                                                                                                                                                                   |

<a id="sensors-and-identity"></a>

### `sensors` 與 `identity`

| 欄位                            | 是否必要                  | 型別與驗證                                                            |
| ------------------------------- | ------------------------- | --------------------------------------------------------------------- |
| `sensors.proximity_technology`  | 選用                      | 1 至 100 個字元的純文字。宣告使用 Android 接近感測器。                |
| `sensors.proximity_gpio`        | 選用                      | 0 至 4095 的整數，需要 root 權限。                                    |
| `sensors.light_technology`      | 選用                      | 1 至 100 個字元的純文字。宣告使用 Android 環境光感測器。              |
| `sensors.vi530x`                | 選用，預設 `false`        | 布林值。VI530x 飛行時間測距感測器。需要已驗證身分的輔助程式。         |
| `sensors.cht8305`               | 選用，預設 `false`        | 布林值。與 CHT8305 相容的室內溫濕度感測器。需要已驗證身分的輔助程式。 |
| `sensors.room_temp_offset_c`    | 選用，預設 `0.0`          | -30 至 30 °C 的有限數值。                                             |
| `identity.manufacturer`         | 選用                      | 1 至 100 個字元的純文字。省略時自動偵測。                             |
| `identity.model`                | 選用                      | 1 至 100 個字元的純文字。省略時自動偵測。                             |
| `identity.model_label_strategy` | 選用，預設 `display-name` | `display-name` 或 `nspanel-product-version`。                         |

`nspanel-product-version` 會從面板的產品版本讀取 NSPanel 變體與韌體標籤。

`sensors.proximity_calibration` 可為符合條件的即時來源提供實測的校準預設值。

仍接受下列四個已淘汰的鍵，但會忽略其值：`proximity_near_below`、`proximity_near_raw`、`proximity_far_raw` 和 `proximity_graded_strategy`。

<a id="input-cpu-and-display"></a>

### `input`、`cpu` 與 `display`

| 欄位                                | 是否必要                    | 型別與驗證                                                                                                                                                         |
| ----------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `input.evdev_buttons`               | 選用，預設 `[]`             | 最多 32 個 evdev 對應物件。即使節點不同，重複的 `(sw, code)` 組合仍會遭拒。`device_name` 值不同的對應可以使用相同的組合。                                          |
| `input.evdev_buttons[].node`        | 未設定 `device_name` 時必要 | 符合 `/dev/input/eventN` 的字串，其中 `N` 為 1 至 3 位數字。                                                                                                       |
| `input.evdev_buttons[].device_name` | 未設定 `node` 時必要        | Android 輸入裝置的確切名稱，最多 128 個字元。按鍵透過 Android 的 `AccessibilityService` 接收，不需要輔助程式。不能與 `node`、`grab: true` 或 `sw: true` 同時使用。 |
| `input.evdev_buttons[].code`        | 必要                        | 1 至 767 的 Linux 輸入或開關整數代碼。                                                                                                                             |
| `input.evdev_buttons[].grab`        | 必要                        | 布林值。為真時要求 `EVIOCGRAB` 獨佔存取。                                                                                                                          |
| `input.evdev_buttons[].event_type`  | 必要                        | 最多 64 個字元且符合 `KEYCODE_[A-Z0-9_]+` 的字串。                                                                                                                 |
| `input.evdev_buttons[].sw`          | 選用，預設 `false`          | 布林值。為假時選擇 `EV_KEY`，為真時選擇 `EV_SW`。                                                                                                                  |
| `input.evdev_buttons[].release`     | 選用，預設 `false`          | 布林值。為真時，也會回報按鍵放開，其值為 `event_type` 的值加上 `_RELEASED`。                                                                                       |
| `cpu.governors`                     | 選用                        | 映射，只允許 `Performance`、`Efficiency` 與 `Auto` 鍵。每個值為 1 至 32 個字元且符合 `[a-z][a-z0-9_-]*` 的 CPU 調節策略名稱。                                      |
| `display.physical_ppi`              | 選用                        | 50 至 1000 的整數。                                                                                                                                                |

### `provisioning`

| 欄位                                          | 是否必要                                      | 型別與驗證                                                                                                                                              |
| --------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | 已淘汰                                        | 接受但忽略。                                                                                                                                            |
| `provisioning.software`                       | 選用，預設 `{}`                               | 映射。                                                                                                                                                  |
| `provisioning.software.webview.artifact`      | 提供 `provisioning.software.webview` 時必要   | 下表中的一個 ID。                                                                                                                                       |
| `provisioning.software.companion.max_version` | 提供 `provisioning.software.companion` 時必要 | 語法和長度限制與 `requires.min_core_version` 相同。                                                                                                     |
| `provisioning.display.density`                | 選用                                          | 80 至 640 dpi 的整數，或 `nspanel-variant`。                                                                                                            |
| `provisioning.display.font_scale`             | 選用                                          | 0.5 至 1.5 的有限數值。                                                                                                                                 |
| `provisioning.packages`                       | 選用，預設 `[]`                               | 最多 128 個套件物件。                                                                                                                                   |
| `provisioning.packages[].package`             | 必要                                          | 不重複且符合 `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+` 的 Android 套件名稱。                                                                            |
| `provisioning.packages[].desired_state`       | 選用，預設 `disabled`                         | `disabled`。只描述目標狀態，並未授權套用。                                                                                                              |
| `provisioning.packages[].importance`          | 選用，預設 `optional`                         | `recommended` 或 `optional`。只影響呈現方式，一律不會預設套用。                                                                                         |
| `provisioning.packages[].tags`                | 選用，預設 `[]`                               | 最多八個標籤。每個為 1 至 24 個字元，以小寫 ASCII 字母開頭，後面只能有小寫 ASCII 字母、數字或 `-`。                                                     |
| `provisioning.packages[].note`                | 選用，預設空字串                              | 最多 500 個字元的字串。                                                                                                                                 |
| `provisioning.recipes`                        | 選用，預設 `[]`                               | 最多 32 個配方。                                                                                                                                        |
| `provisioning.recipes[].id`                   | 必要                                          | 不重複的已登錄 ID。第 2 版結構描述可辨識 `nspanel-pro.watchdog-e2big-repair` 與 `tpa10.vendor-stack-minimize`。不得含有引數、命令、網址或工作流程定義。 |

`nspanel-variant` 會根據面板的產品版本，選擇文件記載的 86P 或 120P 畫面密度。

`provisioning.software.webview.artifact` 接受下列 ID：

| 安裝套件 ID           | 建置版本                                                                                                          |
| --------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`，ARM ABI 為 `armeabi-v7a` 與 `arm64-v8a`，適用於 Android 8–9。           |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`，ARM ABI 為 `armeabi-v7a`，適用於 Android 10 或更新版本。                |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`，ARM ABI 為 `armeabi-v7a` 與 `arm64-v8a`，適用於 Android 10 或更新版本。 |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`，ARM ABI 為 `armeabi-v7a`，適用於 Android 10 或更新版本。                |

匯入或啟用設定檔不會啟動更新。詳見[更新 WebView](/zh-hant/hardware/guides/update-the-webview/)。

<a id="conditional-driver-requirements"></a>

### 有條件的驅動程式需求

驅動程式內建於面板應用程式。請在 `requires.drivers` 中列出各欄位選用的所有驅動程式。其中有些不需要 root 權限。

| 設定檔條件                                                          | 必要驅動程式                |
| ------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` 與 `platform.app_can_su: true`          | `access.android-su`         |
| `platform.su_form: toolbox` 與 `platform.app_can_su: true`          | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                              | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                       | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                              | `led.sysfs-daemon`          |
| `hardware.led.mechanism: sysfs`（1.1.0-rc2 及更新版本）             | `led.sysfs`                 |
| `hardware.screen_off: brightness-zero`                              | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                   | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                               | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                     | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                               | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                 | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                   | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock`（1.0.9 版及更新版本）     | `screen.accessibility-lock` |
| 已提供 `hardware.zigbee_gateway_dir`                                | `radio.siliconlabs-host`    |
| 已提供 `hardware.relay_base`，或 `relay_base_fallbacks` 清單不為空  | `relay.sysfs`               |
| 已提供 `hardware.button_led_gpio_base`                              | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                               | `input.button-backlight`    |
| 已提供 `sensors.proximity_technology` 或 `sensors.light_technology` | `sensor.android`            |
| 已提供 `sensors.proximity_gpio`                                     | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                             | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                              | `sensor.vi530x-daemon`      |
| 已提供 `input.evdev_buttons[].node`                                 | `input.evdev`               |
| 已提供 `input.evdev_buttons[].device_name`                          | `input.android-keys`        |
| 已提供 `provisioning.software.webview`                              | `update.webview`            |

<a id="capabilities-and-compiled-drivers"></a>

## 功能與已編譯的驅動程式

設定檔無法提供：

- shell 命令或引數陣列。
- 輔助常駐程式的命令名稱。
- 任意檔案系統讀寫操作。
- 原生程式庫、ioctl 編號或位元組承載資料。
- APK 網址、簽署者雜湊或新的更新套件。
- 能存取網路、檔案系統、行程、反射或時鐘的可執行運算式。
- 登入憑據、Home Assistant 權杖或 MQTT 設定。

宣告功能不代表該功能確實可用。

<a id="match-rules"></a>

## 比對規則

面板會依下列順序採用第一個符合條件的設定檔：

1. 你選擇的有效設定檔，鎖定確切的修訂版本。
2. 與產品精確相符的隨附設定檔（內建於應用程式）。
3. 隨附的相容性備用設定檔。
4. Generic。

在相符的隨附設定檔中，面板會選用相符群組優先順序最高的那一份。若優先順序相同，再比較 `match.priority`。若仍相同，就使用 Generic。

無論優先順序多高，面板都不會自動選用匯入的設定檔。你必須自行選擇，且設定檔的規則必須符合面板。

在 1.0 版面板應用程式中，先儲存設定檔，再到**設定檔**頁面選取**啟用**。必須有人在面板旁。請參閱[1.0 版面板應用程式](/zh-hant/reference/profiles/#panel-app-10)。

在 Panel Assistant 1.1 中，開啟**所有面板** → **設定檔**，即可為單一面板或某類面板選擇設定檔。在此儲存共用設定檔的變更後，使用該設定檔的面板會自動更新。

<a id="compatibility-behaviour"></a>

## 相容性處理

設定檔不相容不會妨礙面板應用程式啟動。

- 第 1 版結構描述的修訂版本可列出、匯出和刪除，但無法啟用。
- 若必要驅動程式或轉換無法辨識，就無法啟用。
- 應用程式更新後，面板會重新檢查本機修訂版本。
- 若選取的修訂版本不相容，面板會改用上次可正常運作的修訂版本、符合的隨附設定檔或 Generic。
- 啟用失敗時會回復至上次可正常運作的修訂版本。
- 若面板專用設定檔均無法執行，面板會使用隨附的 `generic.yaml`。
- 若該檔案遺失或損毀，本機管理頁面仍可使用，但不提供任何硬體功能。

<a id="compatibility-checklist-for-authors"></a>

## 作者的相容性檢查清單

分享新修訂版本前，請確認：

- 每個欄位和必要驅動程式都可在檔案聲稱支援的最舊面板應用程式版本上正常運作。
- 每款聲稱支援的機型及韌體系列都有精確比對測試。
- 檔案不會比對到使用相同 SoC 的其他產品。
- 每個具名策略（例如 `nspanel-variant`）都已測試略低於、等於和略高於轉換臨界值的情況。
- 每個精確比對群組的優先順序都高於範圍較廣的備用群組，且已測試與其他設定檔的比對衝突。
- 缺少選用硬體或存取權不會妨礙啟動。
- 仍可回復至前一個修訂版本。
