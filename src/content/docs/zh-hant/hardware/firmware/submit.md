---
title: 提交韌體傾印
description: 透過 ADB 擷取經隱私處理的唯讀 Android 韌體傾印，並以私人方式上傳，以協助新增壁掛面板的支援。
---

如果 Panel Assistant 尚未完整支援你的 Android 壁掛面板，或還沒對應面板的感測器、繼電器、按鈕、LED 或亮度控制，你可以分享一份唯讀韌體傾印。這樣我們無須取得你的實體面板，就能新增硬體設定檔或驅動程式。

傾印指令稿採 Apache-2.0 授權開放原始碼，以唯讀方式存取面板，排除個人儲存空間和裝置專屬分割區。只有明確傳入上傳金鑰或網址時，指令稿才會上傳。指令稿位於公開的 Android 儲存庫，`https://panel-assistant.io/go/dump-firmware` 會直接轉址至 GitHub 上的指令稿。執行前可在 GitHub 上逐行查看 [tools/dump-android-firmware.sh](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh)，也可先在本機模式執行，再自行檢查 `.tar` 封存檔。

## 隱私權與擷取範圍

指令稿僅透過 ADB 讀取面板資料，不會寫入面板、安裝任何項目、變更設定或重新啟動裝置。

### 擷取的資料

- **診斷探測（`probe/`）**：核心、SoC、sysfs、`/dev`、輸入、音訊與儲存配置，`pm list packages -s`（僅系統套件）、`pm list features`、`cmd overlay list` 的輸出，經隱私處理的 `getprop`、`/proc/cmdline` 和 `/proc/cpuinfo`，經篩選的 `/sys/firmware/devicetree/base`，以及 `sensorservice`、`display`、`audio`、`media.camera`、`power`、`battery`、`input` 與 `webviewupdate` 的原始 `dumpsys` 輸出。原始 `dumpsys` 輸出（尤其是 `dumpsys input` 和 `dumpsys display`）反映即時系統狀態，可能含有目前取得焦點的應用程式套件名稱或視窗名稱。
- **韌體目錄樹及分割區（`fs/`、`raw_partitions/`）**：以唯讀方式擷取嚴格允許清單中的系統韌體目錄樹（`/system`、`/vendor`、`/product`、`/system_ext`、`/odm`、`/oem`，包含 HAL 程式庫、架構檔案及核心系統 APK）。面板已有 root 存取權（`uid=0` 或 `su`）時，指令稿還會擷取嚴格允許清單中的開機鏈分割區（`boot`、`init_boot`、`vendor_boot`、`dtbo`、`dtb`、`vbmeta`、`vbmeta_system`、`vbmeta_vendor`、`recovery`、`lk`、`uboot`、`tee`、`tee1`、`trust` 與這些分割區的 `_a` 插槽版本，另有 `resource` 和 `logo`。只有明確傳入 `--include-super`，才會讀取原始 `super` 分割區）。沒有 root 存取權時，擷取範圍僅限標準 ADB `shell`（`uid=2000`）可以讀取的內容。指令稿一律不會呼叫 `adb root`。

### 排除的儲存空間與隱私處理

- **排除的儲存空間與分割區**：韌體擷取僅讀取上述允許清單內的系統目錄樹及開機鏈分割區（僅在指定 `--include-super` 時額外讀取 `super`）。指令稿不會從儲存空間讀取 `/data`、`/sdcard`、`/storage`、`/cache`、使用者應用程式的 APK 和資料、帳戶、Wi-Fi 密碼、Home Assistant 憑證，以及原廠的裝置專屬、DRM 或校正分割區，例如 `userdata`、`idme`、`nvram`、`nvdata`、`modemst1`/`modemst2`、`efs`、`proinfo`、`persist`、`frp`、`sec1`、`seccfg`、`vendor_storage`、`misc` 和 `metadata`。如上方診斷探測所述，即時 `dumpsys` 文字仍可能含有目前取得焦點的應用程式或視窗名稱。
- **遮蔽的識別資訊**：封裝前，指令稿會以遮蔽用的預留文字取代 `getprop` 和 `/proc/cmdline` 中的序號（`ro.serialno`、`dsn`、`usid`、`imei`、`meid`）、MAC 位址、IP 位址、閘道及 DNS 位址。`/proc/cpuinfo` 中的 `Serial` 值會替換為 `<REDACTED>`，但該行本身仍會保留。擷取裝置樹時會略過名稱符合 `serial-number`、`bootargs`、`*serial*`/`*SERIAL*`、`*imei*`/`*IMEI*`、`*meid*`/`*MEID*`、`*dsn*`/`*DSN*`、`*mac*`/`*MAC*` 或 `*ethaddr*`/`*ETHADDR*` 的檔案。
- **私人暫存與封存保留**：上傳的封存檔會儲存在僅有 Panel Assistant 開發者可存取的私人暫存空間，60 天後會自動從暫存空間刪除。專案可能將封存檔保留在私人韌體典藏中，以維護對你的面板的硬體支援。
- **預設不上傳**：未傳入 `--upload-key` 或 `--upload-url` 時，指令稿只會在你的電腦上寫入本機 `.tar` 檔案。

## 1. 取得提交金鑰

若要直接上傳並避開檔案分享服務的大小限制，請在 [Discord](https://panel-assistant.io/go/discord) 私訊 Panel Assistant 開發者，並提供面板品牌和型號。你會收到一組臨時提交金鑰，例如 `PA-XXXX-XXXX`。

- 每組金鑰的有效期為 **7 天**，最多可嘗試上傳 **5 次**。若連線中斷，可以使用同一組金鑰重試。
- 指令稿會先建立本機 `.tar` 封存檔並計算雜湊值，接著才要求取得上傳網址。ADB 連線失敗不會扣除金鑰的上傳次數。

## 2. 透過 ADB 連接面板

請確認面板已啟用 ADB 偵錯，且 `adb devices` 會列出面板。USB 或網路 ADB 皆可。如果從未啟用過偵錯，請參閱[準備面板](/zh-hant/install/prepare-a-panel/)。

## 3. 執行傾印指令稿

### Linux、macOS 和 Windows（Git Bash）

執行下方單行指令，把 `<KEY>` 換成你在 Discord 收到的金鑰。

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

### 網路速度較慢時（`--lite`）

依面板而定，完整韌體傾印約為 500 MiB 至 2 GiB。網路速度較慢時，可傳入 `--lite` 擷取約 100–250 MiB 的子集，包含硬體探測、屬性、`etc/`、`framework/`、HAL、WebView 及核心系統 APK。

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

### 上傳前先在本機檢查

如果想在上傳之前先在自己的電腦上檢查封存檔，執行時請省略上傳旗標，並加上 `--split-mb 0`。這樣指令稿會寫入單一 `.tar` 檔案，不會分割大型封存檔。

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

外層 `.tar` 存放 `probe/*.txt` 及巢狀封存檔（`probe/devicetree.tar.gz`，以及 `fs/*.tar.gz` 或 `fs/*.tar.zst`），因此對外層封存檔執行 `tar -tf` 只會顯示這些最外層的路徑。上傳前，請將封存檔解壓縮至空目錄，再讀取 `probe/*.txt`（包括 `dumpsys_*.txt`），並列出巢狀封存檔的內容。

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
tar -tzf inspect/*/probe/devicetree.tar.gz
```

確認內容無誤後，可直接上傳這份 `.tar` 檔案，無須重新傾印面板或使用 `adb`。

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

若先前傳輸失敗，可用同一個 `--retry-upload` 指令，從現有的本機封存檔重新上傳，無須再次傾印面板。每次重試都會扣除金鑰可用的 5 次嘗試中的一次。

## Windows 設定（Git Bash）

請勿直接在 Windows PowerShell 或命令提示字元（`cmd.exe`）執行 `curl ... | bash` 指令。Windows PowerShell 會將 `curl` 設為 `Invoke-WebRequest` 的別名，且未提供 `bash`。

1. 在 PowerShell 或終端機視窗中安裝 **Git for Windows**（內含 Git Bash 和 `curl`）及 **Android Platform-Tools**（`adb`）。

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

2. 從開始功能表開啟 **Git Bash**。請勿開啟 PowerShell 或 `cmd.exe`。
3. 確認 `adb devices` 會列出面板，然後執行上方適用於 Linux、macOS 和 Git Bash 的單行指令。

也可使用適用於 Linux 的 Windows 子系統（WSL）。若 WSL 內未安裝 `adb`，指令稿會自動改用 Windows 的 `adb.exe`。
