---
title: 設定檔格式與相容性
description: 概述第 2 版結構描述的面板設定檔，以及面板應用程式執行的驗證、比對和相容性規則。
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

執行階段面板設定檔是採用封閉且有版本的結構描述的 YAML 文件。本文提供附說明的概述。編寫設定檔所需的機器可讀定義和驅動程式目錄，由執行中的面板應用程式提供。已發行的 1.0 版面板應用程式使用獨立的 <span lang="en">**Profile**</span> 頁面。使用 Panel Assistant 1.1 和 1.1 版面板應用程式時，請在**所有面板** → **設定檔**中的**檢查面板**選擇面板。編輯器會使用該面板的結構描述，**檢查**也會在該面板上執行驗證。

<a id="document-model"></a>

## 文件模型

每份設定檔含有下列概念區段：

| 區段           | 用途                                                                             |
| -------------- | -------------------------------------------------------------------------------- |
| 結構描述       | 選擇 ha-paneld 能解讀的設定檔文件語言。                                          |
| 識別           | 固定的設定檔 ID，以及獨立編號的設定檔內容版本。                                  |
| 中繼資料       | 易讀名稱、作者、來源、僅供顯示的連結、授權條款、成熟度、已測試的韌體與已知限制。 |
| 需求           | 相容的最低 ha-paneld 核心版本，以及文件所需的已編譯驅動程式與功能。              |
| 比對           | 範圍受限的面板指紋比對規則。                                                     |
| 功能與驅動程式 | 硬體資料、選用的已編譯驅動程式與具型別的參數。                                   |
| 具名策略       | 由核心程式管理的選用規則，只適用於少數支援且取決於韌體或機型的值。               |
| 佈建意圖       | 軟體與顯示建議、套件目標狀態，以及選用的核心程式管理配方。這些項目不會授予權限。 |

根層級欄位包括 `schema`、`id`、`version`、`display_name`、`soc_class`、`soc`、`metadata`、`requires`、`match`、`platform`、`hardware`、`sensors`、`identity`、`input`、`cpu`、`display` 和 `provisioning`。欄位名稱使用小寫 `snake_case`，欄位值除非另有說明，皆區分大小寫。請參閱[最小社群範例](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml)。

允許的確切列舉值、驅動程式與安裝套件名稱，由執行中版本提供的結構描述與驅動程式目錄定義。驗證時請使用實際要啟用設定檔的同一發行版本。

<a id="closed-schema"></a>

## 封閉式結構描述

未知欄位會造成錯誤，藉此捕捉可能默默移除安全屬性或遺漏功能設定的拼字錯誤。第 2 版結構描述沒有自由格式的擴充區。請將作者、HTTPS 來源、SPDX 樣式授權、`draft`／`experimental`／`verified` 成熟度、已測試韌體及限制放在 `metadata` 中。這些值無法定義比對、驅動程式、存取權或執行階段行為。

重複的 YAML 鍵、別名和遞迴鍵都會造成錯誤。只允許一份 YAML 文件。YAML 標籤無法建立應用程式或 Java 物件，設定檔也不能包含正規表示式的條件。載入程式最多接受 20 層巢狀結構、20,000 個剖析器事件、單一映射或清單 512 個項目，以及單一字串 16,384 個字元。即使 YAML 編輯器支援更複雜的語法，也請保持文件簡單明確。

每個 YAML 修訂版本以 128 KiB 為限。個別面板匯入的目錄與 Home Assistant 設定檔庫分開，總數以 128 個修訂版本為限，單一設定檔 ID 以 16 個修訂版本為限，YAML 總大小以 4 MiB 為限。儲存更多版本前，先匯出並刪除過時的本機非使用中修訂版本。使用中、待啟用和上次可正常運作的修訂版本仍受保護。這些限制可防止設定檔交換流程耗盡面板儲存空間，或讓啟動時必須剖析無上限的目錄。

必要欄位不能是 null。目前的讀取程式通常會將選用欄位的 null 視為未提供，不過建議直接省略未知的值，讓用意清楚。空字串、空清單或映射、零和 false 都是有效值，可能和省略欄位或使用文件所列的預設值有不同的結果。

<a id="identity-and-versions"></a>

## 識別與版本

請使用固定且可區分的設定檔 ID，長度為 1 至 128 個字元，由小寫 ASCII 字母或數字組成，點號與連字號只能出現在中間。不得出現連續的點號。若通用機型名稱可能重複，優先使用作者或組織前綴，例如 `org.example.wallpanel-x1`。若同一份設定檔及其具名策略可涵蓋整個硬體系列，請勿將韌體編號放進 ID。

設定檔內容版本由作者管理。對硬體的認識或行為變更時，請更新版本。若會分享設定檔，請使用語意化版本：

- 修訂版本：釐清說明或更新中繼資料，且不變更比對或執行階段行為。
- 次版本：補充功能資料、加入相容的韌體變體，或提供更安全的建議。
- 主版本：比對識別、驅動程式選擇、權限需求或其他需要明確遷移的變更。

結構描述版本由 ha-paneld 管理。作者不得藉由遞增它來為自己的設定檔編號。

<a id="annotated-schema-2-field-overview"></a>

## 第 2 版結構描述欄位概覽

「必要」代表必須提供指定型別的鍵。「選用，預設……」代表省略欄位（或選用欄位為 null）時採用該值。`metadata.maturity`、條件的 `field` 和 `op`，以及套件的 `desired_state` 和 `importance` 可以省略，但不能是 null。任何層級的未知鍵都會造成錯誤。整數必須先符合有號 32 位元整數的範圍，才會檢查欄位更窄的範圍。使用數值的欄位將數字轉換為 32 位元浮點數後，仍必須是有限值。

<a id="root-fields"></a>

### 根層級欄位

| 欄位           | 是否必要         | 型別與驗證                                                                                                                                                                  |
| -------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | 必要             | 整數，必須是 `2`。不接受第 1 版結構描述。                                                                                                                                   |
| `id`           | 必要             | 1 至 128 個字元的字串，使用小寫 ASCII 字母或數字。`.` 或 `-` 只能出現在中間，禁止 `..`。                                                                                    |
| `version`      | 必要             | 設定檔內容版本，必須正好三段，以點號分隔。各段為 `0` 或 1 至 9 位且不以零開頭的數字。可加上以點號分隔、由 ASCII 字母、數字和 `-` 組成的預發行識別，不允許建置中繼資料後綴。 |
| `display_name` | 必要             | 1 至 100 個字元的非空白字串。                                                                                                                                               |
| `soc_class`    | 必要             | 1 至 100 個字元的非空白字串。                                                                                                                                               |
| `soc`          | 選用，預設不提供 | 有設定檔證據支持的結構化 SoC 資料，欄位見下文。                                                                                                                             |
| `metadata`     | 必要             | 映射，欄位見下文。                                                                                                                                                          |
| `requires`     | 必要             | 映射，欄位見下文。                                                                                                                                                          |
| `match`        | 必要             | 映射，欄位見下文。                                                                                                                                                          |
| `platform`     | 必要             | 映射，欄位見下文。                                                                                                                                                          |
| `hardware`     | 必要             | 映射，欄位見下文。                                                                                                                                                          |
| `sensors`      | 選用，預設 `{}`  | 映射，欄位見下文。                                                                                                                                                          |
| `identity`     | 選用，預設 `{}`  | 映射，欄位見下文。                                                                                                                                                          |
| `input`        | 選用，預設 `{}`  | 映射，欄位見下文。                                                                                                                                                          |
| `cpu`          | 選用，預設 `{}`  | 映射，欄位見下文。                                                                                                                                                          |
| `display`      | 選用，預設 `{}`  | 實體顯示器資料，欄位見下文。                                                                                                                                                |
| `provisioning` | 必要             | 佈建意圖映射，欄位見下文。                                                                                                                                                  |

<a id="metadata-and-requires"></a>

### `metadata` 與 `requires`

| 欄位                        | 是否必要           | 型別與驗證                                                                                                                                                                                 |
| --------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `metadata.author`           | 必要               | 1 至 100 個字元的非空白字串。                                                                                                                                                              |
| `metadata.source`           | 選用，預設不提供   | 最多 500 個字元的絕對 HTTPS 網址，主機不得為空，且無使用者資訊部分。                                                                                                                       |
| `metadata.links`            | 選用，預設 `[]`    | 最多八個僅供顯示的外部連結。ha-paneld 不會擷取、預先載入連結，也不會用於佈建。網址和標籤皆不得重複，連結也不得與 `metadata.source` 重複。                                                  |
| `metadata.links[].label`    | 每項必要           | 1 至 48 個字元的非空白顯示標籤，不含控制字元或 Unicode 格式字元。設定檔介面也會將目的地主機名稱放在隔離的文字區段中顯示。                                                                  |
| `metadata.links[].url`      | 每項必要           | 絕對 HTTPS 網址，遵循與 `metadata.source` 相同的 500 字元、主機和不含使用者資訊的規則。                                                                                                    |
| `metadata.license`          | 必要               | SPDX 樣式字串，含一個或多個 1 至 64 個字元且符合 `[A-Za-z0-9][A-Za-z0-9.+-]*` 的識別碼，只能用 `AND` 或 `OR` 分隔。不接受括號、`WITH` 或任意說明文字。                                     |
| `metadata.maturity`         | 選用，預設 `draft` | `draft`、`experimental` 或 `verified`。                                                                                                                                                    |
| `metadata.tested_firmware`  | 選用，預設 `[]`    | 最多 32 個非空白字串，每個最多 120 個字元。                                                                                                                                                |
| `metadata.limitations`      | 選用，預設 `[]`    | 最多 32 個非空白字串，每個最多 500 個字元。                                                                                                                                                |
| `requires.min_core_version` | 選用，預設不提供   | 不超過 64 個字元的點號分隔發行版本，由 1 至 4 段數字組成，每段 1 至 6 位。可附加以點號分隔的 ASCII 英數字元或 `-` 組成的預發行後綴。含預發行排序在內，執行中的核心程式版本必須相同或更新。 |
| `requires.drivers`          | 必要               | 核心驅動程式 ID 清單。未知的 ID 會造成錯誤，已填寫的功能所需的驅動程式必須列出。未使用的驅動程式會產生警告。                                                                               |

<a id="soc"></a>

### `soc` 資料

`soc_class` 仍是必要的廣泛系列標籤。選用的結構化區塊可記錄 Android 通常無法可靠辨識的資料，例如標稱四核心的面板使用 Cortex-A35 還是 Cortex-A55。面板的儀表板和已發行的 1.0 版 <span lang="en">**Profile**</span> 頁面可以顯示這些資料，精簡的公開 `/diag` 報告則省略。只加入有公開來源或硬體證據支持的資料，未知的欄位請省略。

| 欄位                           | 是否必要          | 型別與驗證                                                                               |
| ------------------------------ | ----------------- | ---------------------------------------------------------------------------------------- |
| `soc.model`                    | 提供 `soc` 時必要 | 1 至 100 個字元的非空白型號名稱，不含 C0 或 DEL 控制字元。                               |
| `soc.introduced_year`          | 選用，預設不提供  | 1970 至 2100 的整數。使用 SoC 首次公開年份，而非面板發行年份。                           |
| `soc.cpu_cores`                | 選用，預設 `[]`   | 最多八個架構叢集，共最多 256 個核心。空清單表示已知型號，但缺乏足以確認 CPU 拓撲的證據。 |
| `soc.cpu_cores[].architecture` | 每項必要          | 1 至 64 個字元的非空白核心架構，不含控制字元。忽略大小寫後，各架構仍不得重複。           |
| `soc.cpu_cores[].count`        | 每項必要          | 1 至 128 的整數。                                                                        |

<a id="match"></a>

### `match` 比對

`match.any` 對各群組取 OR，同一群組的 `all` 清單對各條件取 AND，同一條件的 `values` 清單取 OR。ha-paneld 已將建置資料轉為小寫，比對仍區分大小寫。

| 欄位                       | 是否必要            | 型別與驗證                                                                                                                                                                                                                                                     |
| -------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | 必要                | 0 至 1000 的整數。比對群組優先順序相同時，用來決定設定檔的優先順序。                                                                                                                                                                                           |
| `match.fallback`           | 必要                | 布林值。`true` 只適用於 ID 為 `generic` 的隨附設定檔。匯入或社群設定檔不能作為備用。                                                                                                                                                                           |
| `match.any`                | 必要                | 最多 64 個群組物件。非備用的設定檔至少須有一個群組，隨附的 Generic 可以使用空清單。                                                                                                                                                                            |
| `match.any[].priority`     | 必要                | 0 至 1000 的整數。先依此值比較比對分支的精確程度，再看設定檔優先順序。                                                                                                                                                                                         |
| `match.any[].all`          | 必要                | 1 至 8 個條件物件。                                                                                                                                                                                                                                            |
| `match.any[].all[].field`  | 選用，預設 `model`  | `model`、`device`、`product_version` 或 `build_display`。1.1 版面板應用程式也接受：`lineage_device`、`system_device`、`smatek_show_navigationbar`、`oem_product_brand`、`px30_evb_variant`、`oem_product_name`、`build_type`、`hardware`、`board`、`product`。 |
| `match.any[].all[].op`     | 選用，預設 `equals` | `equals`、`starts_with` 或 `contains`。1.1 版面板應用程式也接受：`not_equals`。在 1.1 中，每個群組至少要有一個不使用 `not_equals` 的條件。                                                                                                                     |
| `match.any[].all[].values` | 必要                | 1 至 32 個非空白小寫字串。每個最多 100 個字元，不得包含 C0 或 DEL 控制字元。                                                                                                                                                                                   |

<a id="platform-and-hardware"></a>

### `platform` 與 `hardware`

| 欄位                                     | 是否必要              | 型別與驗證                                                                                                                                                                                                                                                                                               |
| ---------------------------------------- | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | 必要                  | `none`、`android` 或 `toolbox`。                                                                                                                                                                                                                                                                         |
| `platform.app_can_su`                    | 必要                  | 布林值。必須是 `false`（若 `su_form` 為 `none`）。受沙箱限制的應用程式，仍可宣告 `android` 或 `toolbox` 形式並填入 `false`。                                                                                                                                                                             |
| `platform.has_recents`                   | 選用，預設 `true`     | 布林值。                                                                                                                                                                                                                                                                                                 |
| `platform.has_native_navbar`             | 選用，預設不提供      | 省略時會探測韌體的導覽列可見性。明確指定 `true` 或 `false` 會覆寫探測結果。                                                                                                                                                                                                                              |
| `platform.launcher.vendor_home_packages` | 選用，預設空白        | 最多 8 個不得重複的 Android 套件名稱，適用於註冊為 Android 主畫面、但不提供應用程式列表的廠商應用程式，例如廠商控制應用程式。導覽列的啟動器按鈕會略過這些套件，沒有其他符合條件的啟動器時，會開啟仍將它們列為應用程式的面板啟動器。                                                                      |
| `hardware.led`                           | 必要                  | 包含下列 LED 欄位的映射。                                                                                                                                                                                                                                                                                |
| `hardware.led.mechanism`                 | 必要                  | `none`、`autodetect`、`rk3576-ioctl`、`rk3576-ioctl-daemon` 或 `sysfs-daemon`。`platform.app_can_su` 為 `true` 時，只適用於常駐程式的機制會遭拒。                                                                                                                                                        |
| `hardware.led.transfer`                  | 選用，預設 `identity` | 選擇已編譯的轉換曲線，例如 `identity`、`rk3576-four-bit`、`perceptual`、`gamma` 及實測的 `points`。參數請參閱執行中版本提供的結構描述。                                                                                                                                                                  |
| `hardware.screen_off`                    | 必要                  | 選擇已編譯的螢幕關閉驅動程式，例如 `brightness-zero`、`su-blpower`、`daemon-blpower`、`keyevent`、`screen-timeout`、`device-admin` 或 `vendor-rpc`。權限與本機喚醒需求視所選路徑而定。請參閱執行中版本提供的結構描述並在實機驗證路徑。                                                                   |
| `hardware.has_button_backlight`          | 選用，預設 `false`    | 布林值。為真時，選用由輔助程式提供、範圍受限的按鈕背光功能。                                                                                                                                                                                                                                             |
| `hardware.local_wake`                    | 選用，預設不提供      | 由 `touch`、`proximity`、`button` 組成且值不得重複的清單，說明如何在面板本機喚醒完全黑屏的面板。`touch` 表示任意觸碰即可喚醒，`proximity` 表示校準接近感測後可揮手喚醒，`button` 表示可用實體按鈕喚醒。未知時請省略，空清單表示只能透過 Home Assistant 喚醒。Home Assistant 一律可以喚醒，因此不會列入。 |
| `hardware.zigbee_gateway_dir`            | 選用，預設不提供      | 只接受允許清單中的確切路徑 `/vendor/bin/siliconlabs_host`。                                                                                                                                                                                                                                              |
| `hardware.relay_base`                    | 選用，預設不提供      | 使用允許清單中的一條確切路徑：`/sys/class/relay`、`/sys/class/st_relay` 或 `/sys/class/strelay`。1.1 版面板應用程式也接受：`/sys/devices/platform/leds`。                                                                                                                                                |
| `hardware.relay_base_fallbacks`          | 選用，預設 `[]`       | 取自同一繼電器允許清單的路徑，最多三條。項目不得重複，也不得與 `relay_base` 相同。                                                                                                                                                                                                                       |
| `hardware.button_led_gpio_base`          | 選用，預設不提供      | 0 至 4092 的整數，表示一組四個 GPIO 中的第一個。                                                                                                                                                                                                                                                         |
| `hardware.camera`                        | 選用，預設不提供      | 有三種狀態的布林欄位：省略時允許 Android 列舉，`true` 表示即使列舉失敗也宣告候選攝影機，`false` 則停用攝影機。擷取時一律須有隨攝影機使用狀態顯示的螢幕指示。關閉螢幕時還需要可正常運作的 LED 指示。若沒有不依賴螢幕的指示機制，關閉螢幕時會停止擷取。                                                    |
| `hardware.microphone`                    | 選用，預設不提供      | `true` 宣告已證明可用的麥克風，`false` 停用。省略時會使用 Android 內建麥克風列舉，在開始收音前檢查擷取是否可用。此欄位與有無攝影機無關。                                                                                                                                                                 |
| `hardware.camera_lens_offset_px`         | 選用                  | 整數，從有效顯示區域頂端往上到攝影機鏡頭中心的螢幕像素數。攝影機使用中指示會畫成以鏡頭為中心的圓弧，因此用這個值定位。這是面板邊框上的量測值，會因主板而異。未量測時請省略，指示會採用預設位置。                                                                                                         |
| `hardware.touch_click_gain`              | 選用，預設 `0.2`      | 0.05 至 1.0 的數值。若主板採用系統預設時的觸碰回饋音量過大或過小，可用來調整。                                                                                                                                                                                                                           |

<a id="sensors-and-identity"></a>

### `sensors` 與 `identity`

| 欄位                            | 是否必要                  | 型別與驗證                                                                                                |
| ------------------------------- | ------------------------- | --------------------------------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | 選用，預設不提供          | 1 至 100 個字元的非空白字串，不含 C0 或 DEL 控制字元。提供此欄位即表示使用 Android 接近感測器。           |
| `sensors.proximity_gpio`        | 選用，預設不提供          | 0 至 4095 的整數，供支援的 Root 二元 GPIO 路徑使用。                                                      |
| `sensors.light_technology`      | 選用，預設不提供          | 1 至 100 個字元的非空白字串，不含 C0 或 DEL 控制字元。提供此欄位即表示使用 Android 環境光感測器。         |
| `sensors.vi530x`                | 選用，預設 `false`        | 布林值，提供由輔助程式啟動的 VI530x 飛行時間測距來源。先以 ioctl 啟動，再輪詢。需要已驗證身分的輔助程式。 |
| `sensors.cht8305`               | 選用，預設 `false`        | 布林值，透過已驗證身分的輔助程式路徑，啟用核心程式明確支援的 CHT8305 相容室內溫濕度輸入。                 |
| `sensors.room_temp_offset_c`    | 選用，預設 `0.0`          | -30 至 30 °C 的有限數值。                                                                                 |
| `identity.manufacturer`         | 選用，預設不提供          | 1 至 100 個字元的非空白字串，不含 C0 或 DEL 控制字元；省略時在執行階段推斷。                              |
| `identity.model`                | 選用，預設不提供          | 1 至 100 個字元的非空白字串，不含 C0 或 DEL 控制字元；省略時在執行階段推斷。                              |
| `identity.model_label_strategy` | 選用，預設 `display-name` | `display-name` 或 `nspanel-product-version`。                                                             |

已儲存的第 2 版結構描述修訂版本可能包含 `proximity_near_below`、`proximity_near_raw`、`proximity_far_raw` 或 `proximity_graded_strategy`。載入程式僅為相容性接受這些已淘汰的鍵。載入時會略過，序列化設定檔文件時也不會輸出。匯出已儲存且不可變更的修訂版本時，會保留原始位元組。另有 `sensors.proximity_calibration` 欄位，可為符合條件的實際來源提供實測的校準預設值。執行階段會先檢查來源再回報正規化數值，也可以使用引導設定時儲存的校準值。

<a id="input-cpu-and-display"></a>

### `input`、`cpu` 與 `display`

| 欄位                                | 是否必要                    | 型別與驗證                                                                                                                                                         |
| ----------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `input.evdev_buttons`               | 選用，預設 `[]`             | 最多 32 個 evdev 對應物件。即使節點不同，重複的 `(sw, code)` 組合仍會遭拒。`device_name` 值不同的對應可以使用相同的組合。                                          |
| `input.evdev_buttons[].node`        | 未設定 `device_name` 時必要 | 符合 `/dev/input/eventN` 的字串，其中 `N` 為 1 至 3 位十進位數。不接受其他裝置路徑。                                                                               |
| `input.evdev_buttons[].device_name` | 未設定 `node` 時必要        | Android 輸入裝置的確切名稱，最多 128 個字元。按鍵透過 Android 的 `AccessibilityService` 接收，不需要輔助程式。不能與 `node`、`grab: true` 或 `sw: true` 同時使用。 |
| `input.evdev_buttons[].code`        | 每項必要                    | 1 至 767 的 Linux 輸入或開關整數代碼。                                                                                                                             |
| `input.evdev_buttons[].grab`        | 每項必要                    | 布林值。為真時要求 `EVIOCGRAB` 獨佔存取。                                                                                                                          |
| `input.evdev_buttons[].event_type`  | 每項必要                    | 最多 64 個字元且符合 `KEYCODE_[A-Z0-9_]+` 的字串。                                                                                                                 |
| `input.evdev_buttons[].sw`          | 選用，預設 `false`          | 布林值。為假時選擇 `EV_KEY`，為真時選擇 `EV_SW`。                                                                                                                  |
| `input.evdev_buttons[].release`     | 選用，預設 `false`          | 布林值。為真時，也會回報按鍵放開，其值為 `event_type` 的值加上 `_RELEASED`。                                                                                       |
| `cpu.governors`                     | 選用，預設不提供            | 映射，只允許 `Performance`、`Efficiency` 與 `Auto` 鍵。每個值為 1 至 32 個字元且符合 `[a-z][a-z0-9_-]*` 的 CPU 調節策略名稱。                                      |
| `display.physical_ppi`              | 選用，預設不提供            | 50 至 1000 的整數。                                                                                                                                                |

<a id="provisioning"></a>

### `provisioning` 佈建

| 欄位                                          | 是否必要                                      | 型別與驗證                                                                                                                                                    |
| --------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provisioning.access.shizuku`                 | 已淘汰的相容性欄位                            | 接受舊值但忽略，不提供任何執行階段存取路徑。                                                                                                                  |
| `provisioning.software`                       | 選用，預設 `{}`                               | 由核心程式管理的軟體原則映射。                                                                                                                                |
| `provisioning.software.webview.artifact`      | 選用，預設不提供                              | 下表中由核心程式管理的 ID。設定檔無法提供網址、版本或簽署者雜湊。                                                                                             |
| `provisioning.software.companion.max_version` | 提供 `provisioning.software.companion` 時必要 | 以點號分隔的發行版本，使用與 `requires.min_core_version` 相同的語法和 64 字元上限。                                                                           |
| `provisioning.display.density`                | 選用，預設不提供                              | 80 至 640 dpi 的整數，或具名策略 `nspanel-variant`。                                                                                                          |
| `provisioning.display.font_scale`             | 選用，預設不提供                              | 0.5 至 1.5 的有限數值。                                                                                                                                       |
| `provisioning.packages`                       | 選用，預設 `[]`                               | 0 至 128 個套件目標狀態物件。                                                                                                                                 |
| `provisioning.packages[].package`             | 每項必要                                      | 不重複且符合 `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+` 的 Android 套件名稱。                                                                                  |
| `provisioning.packages[].desired_state`       | 選用，預設 `disabled`                         | `disabled`。只描述目標狀態，並未授權執行。                                                                                                                    |
| `provisioning.packages[].importance`          | 選用，預設 `optional`                         | `recommended` 或 `optional`。重要程度只影響呈現方式，永遠不代表預設要套用。                                                                                   |
| `provisioning.packages[].tags`                | 選用，預設 `[]`                               | 最多八個標籤。每個為 1 至 24 個字元，以小寫 ASCII 字母開頭，後面只能有小寫字母、數字或 `-`。                                                                  |
| `provisioning.packages[].note`                | 選用，預設空字串                              | 最多 500 個字元的字串。備註只供補充說明，不能用來指定操作程序。                                                                                               |
| `provisioning.recipes`                        | 選用，預設 `[]`                               | 最多 32 個由核心程式管理的配方選項。                                                                                                                          |
| `provisioning.recipes[].id`                   | 每項必要                                      | 不重複的已登錄 ID。結構描述第 2 版識別 `nspanel-pro.watchdog-e2big-repair` 與 `tpa10.vendor-stack-minimize`。配方項目不能含有引數、命令、網址或工作流程定義。 |

下列 WebView ID 會解析為核心程式管理的建置版本及相容性中繼資料：

| 安裝套件 ID           | 核心程式管理的建置版本                                                                                            |
| --------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`，ARM ABI 為 `armeabi-v7a` 與 `arm64-v8a`，適用於 Android 8–9。           |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`，ARM ABI 為 `armeabi-v7a`，適用於 Android 10 或更新版本。                |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`，ARM ABI 為 `armeabi-v7a` 與 `arm64-v8a`，適用於 Android 10 或更新版本。 |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`，ARM ABI 為 `armeabi-v7a`，適用於 Android 10 或更新版本。                |

WebView 安裝套件欄位選擇的建置版本，其下載位置、總和檢查碼、套件、版本和簽署者均已編譯進核心程式。從 Home Assistant 啟動面板應用程式更新時，也可以安裝相容的 WebView。若更新未完成，請使用對應的更新修復項目重試。匯入或啟用設定檔不會啟動更新。詳見[更新 WebView](/zh-hant/hardware/guides/update-the-webview/)。

<a id="conditional-driver-requirements"></a>

### 有條件的驅動程式需求

已填寫欄位所選用的每個驅動程式，都必須出現在 `requires.drivers` 中。執行中版本提供的驅動程式目錄會說明各驅動程式的權限要求，有些 Android 或廠商服務路徑不需要 Root 權限。

| 設定檔條件                                                          | 必要驅動程式                |
| ------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` 與 `platform.app_can_su: true`          | `access.android-su`         |
| `platform.su_form: toolbox` 與 `platform.app_can_su: true`          | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                              | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                       | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                              | `led.sysfs-daemon`          |
| `hardware.screen_off: brightness-zero`                              | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                   | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                               | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                     | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                               | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                 | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                   | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.1)                     | `screen.accessibility-lock` |
| 已提供 `hardware.zigbee_gateway_dir`                                | `radio.siliconlabs-host`    |
| 已提供 `hardware.relay_base`，或 `relay_base_fallbacks` 非空白      | `relay.sysfs`               |
| 已提供 `hardware.button_led_gpio_base`                              | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                               | `input.button-backlight`    |
| 已提供 `sensors.proximity_technology` 或 `sensors.light_technology` | `sensor.android`            |
| 已提供 `sensors.proximity_gpio`                                     | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                             | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                              | `sensor.vi530x-daemon`      |
| 已提供 `input.evdev_buttons[].node`                                 | `input.evdev`               |
| 已提供 `input.evdev_buttons[].device_name`                          | `input.android-keys`        |
| 已提供 `provisioning.software.webview`                              | `update.webview`            |

<a id="syntax-and-storage-quotas"></a>

### 語法與儲存配額

| 範圍                       | 上限                                   |
| -------------------------- | -------------------------------------- |
| 單一原始 YAML 修訂版本     | 128 KiB 的 UTF-8 位元組。              |
| YAML 文件數量              | 必須正好一份，不接受空輸入。           |
| YAML 別名                  | 零。                                   |
| 巢狀層級                   | 最多 20 層集合。                       |
| 剖析器工作量               | 最多 20,000 個剖析器事件。             |
| 單一映射或清單             | 最多 512 個項目，個別欄位可能更少。    |
| 單一字串                   | 最多 16,384 個字元，個別欄位可能更少。 |
| 面板匯入目錄               | 最多接受 128 個修訂版本。              |
| 面板上單一匯入設定檔 ID    | 最多接受 16 個修訂版本。               |
| 面板上匯入的 YAML 儲存空間 | 總計最多 4 MiB。                       |

<a id="requirements"></a>

## 需求

設定檔會宣告所需的最低核心行為與已編譯驅動程式。任何需求無法使用時，驗證都會拒絕該設定檔。需求無法使用表示此 ha-paneld 建置不認得所要求的機制，和實際探測失敗不同。後者表示核心程式具備該機制，但在這台面板上無法存取。

請勿為尚不確定的用途預先擴大需求。要求未使用的特權驅動程式，不會增加功能，卻會提高執行和審查的難度。

<a id="match-rules"></a>

## 比對規則

比對規則只使用 ha-paneld 提供的不可變更資料 `match.any[].all[].field`。`match.any` 清單採用 OR，同一群組的 `all` 清單內的條件採用 AND。條件可以對預期的小寫值用 `equals`、`not_equals` (1.1)、`starts_with` 或 `contains` 比對，不支援正規表示式。

每個群組有 0 至 1000 的分支 `priority`。符合的隨附設定檔中，由符合的群組優先順序最高者勝出。同分時，用設定檔層級的 `match.priority` 決定；完全同分時，安全地退回 Generic。精確的產品識別應使用較高的群組優先順序，廣泛的相容備用規則則較低。只比對 `px30`、`rk3326`、`rk3566`、`rk3576` 或類似會被共用的參考機型名稱，不足以證明硬體專用控制可用。

比對只選出候選設定檔。驅動程式仍會實際檢查功能能否使用。證據與宣告不一致時，採用較保守的結果。

<a id="named-model-strategies"></a>

## 具名機型策略

結構描述沒有通用運算式語言或任意條件式修補區段。具名策略刻意只涵蓋少數用途，由核心程式管理：

- `identity.model_label_strategy: nspanel-product-version` 解讀 NSPanel 變體與韌體標籤。
- `provisioning.display.density: nspanel-variant` 選擇記載的 86P／120P 畫面密度。
- 預設的 `display-name` 及固定整數值不會套用這些轉換。

`hardware.relay_base_fallbacks` 是供已知且受支援的繼電器類別名稱變更使用的範圍受限資料，不是運算式，也不會任意搜尋路徑。

策略是結構描述所列、已編譯且範圍受限的轉換，無法從設定檔提供指令碼，也不能呼叫 I/O 或驅動程式。由執行中版本提供的結構描述會說明支援的策略與輸入。

若沒有具名策略可表達差異，或產品須使用不同的已編譯驅動程式、權限層級、復原做法或獨立維護的證據，就請建立各自的設定檔。

<a id="capabilities-and-compiled-drivers"></a>

## 功能與已編譯的驅動程式

功能宣告包含硬體資料，必要時也包含驅動程式 ID 與具型別的參數。驅動程式 ID 對應已編譯進 ha-paneld 的實作。驅動程式負責驗證路徑、範圍、事件代碼、套件名稱與其他影響安全性的輸入。特權路徑取自核心程式的允許清單。保留的 `provisioning.software.webview.artifact` 中繼資料會指向已編譯進核心程式並一同稽核的網址、版本、安裝套件總和檢查碼及簽署者雜湊。設定檔無法重新定義該信任根。擁有者啟動更新時，會先檢查已安裝的提供者及相容性，再使用該安裝套件。設定檔無法提供不同的下載位置或信任根。

設定檔無法提供：

- shell 命令或引數陣列。
- 輔助常駐程式的命令名稱。
- 任意檔案系統讀寫操作。
- 原生程式庫、ioctl 編號或位元組承載資料。
- APK 網址、簽署者雜湊或新的更新套件。
- 能存取網路、檔案系統、行程、反射或時鐘的可執行運算式。
- 憑證、Home Assistant 權杖或 MQTT 設定。

已宣告的功能只有在驅動程式確認後才可視為可用。介面與診斷資料應區分**已宣告**、**可用**、**無法使用**與**缺少權限**，不能以 YAML 當作功能實際可用的證據。

<a id="compatibility-behaviour"></a>

## 相容性處理

ha-paneld 會將相容性失敗當成需保持停用的設定檔問題，不會因而讓面板啟動失敗：

- 只接受結構描述 `2` 的文件語言。已儲存的第 1 版結構描述修訂版本仍可列出、匯出和刪除，但無法啟用。選中的修訂版本若不相容，就退回相容的第 2 版上次可正常運作修訂版本、符合的隨附設定檔，或隨附的 `generic.yaml`。
- 若必要驅動程式或轉換無法辨識，就無法啟用。
- 應用程式更新後，會重新驗證已安裝的本機修訂版本。
- 驗證及正規化之後，原始 YAML 與內容雜湊值仍可辨識。
- 啟用失敗時會回復至上次可正常運作的修訂版本。
- 若面板專用設定檔均無法執行，ha-paneld 會使用隨附的 `generic.yaml` 保守行為啟動。若該備用檔案遺失或損毀，不宣告硬體功能的緊急設定會維持本機管理介面可用。

內容雜湊與另行發佈的簽章有不同用途。在面板本機啟用交易流程中，修訂版本雜湊可識別儲存和選擇的確切 YAML。外部簽章可以協助辨識發佈者，但設定檔載入程式不會將它視為權限依據。兩者都不會授予 Root 權限，也不能略過驗證和確認。

<a id="matching-precedence"></a>

## 比對優先順序

解析原則會防止社群檔案在沒有明確選擇的情況下，於已知產品自動啟用：

1. 管理員所做的明確有效選擇，鎖定確切的隨附或本機修訂版本。
2. 隨附設定檔的自動精確比對。
3. 隨附設定檔的自動相容備用比對。
4. Generic。

本機及社群設定檔的比對規則只用於預覽和比對，不會參與自動選擇。因此匯入或儲存檔案無法覆寫隨附的偵測結果。啟用這些設定檔，一律需要明確選擇並鎖定指定版本。

<a id="compatibility-checklist-for-authors"></a>

## 作者的相容性檢查清單

分享新修訂版本前，請確認：

- 結構描述 `2` 和每個欄位都可在檔案聲稱支援的最舊核心程式版本通過驗證。
- 該版本已提供所有必要的驅動程式。
- 精確指紋測試資料涵蓋每款聲稱支援的機型及韌體系列。
- 相似但不應符合的測試資料，不會比對到使用相同 SoC 的不同產品。
- 在適用的情況下，針對每個具名策略的轉換邊界，測試緊鄰邊界下方、正好位於邊界和緊鄰邊界上方的值。
- 每個精確比對群組的分支優先順序都高於範圍較廣的備用群組，且有跨設定檔比對衝突的測試資料。
- 在選用硬體無法使用或缺少權限時，設定檔仍能運作，不會妨礙啟動。
- 前一個使用中的修訂版本仍可作為回復目標。
