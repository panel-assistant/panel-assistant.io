---
title: 提交韌體傾印
description: 透過 ADB 以唯讀方式擷取 Android 韌體傾印，並私下上傳，協助新增對新款壁掛面板的支援。
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

如果 Panel Assistant 尚未支援你的 Android 面板，請將面板韌體傳給我們。如果面板的感測器、繼電器、按鈕、LED 或亮度控制未顯示，也請這麼做。

指令稿只會讀取面板資料，不會對面板做任何變更。它會略過你的個人檔案、密碼和帳戶，並移除能辨識的序號和網路位址。部分序號和位址可能未被移除，報告中也可能列出面板上目前開啟的應用程式名稱。

為求保險，請[先檢查檔案](#check-the-file-before-you-upload)。

只有 Panel Assistant 開發者能開啟你上傳的檔案。上傳儲存空間會在 60 天後自動刪除檔案，但開發者可能會私下保留一份副本。

<a id="1-get-a-submission-key"></a>

## 1. 取得提交金鑰

請在 [Discord](https://panel-assistant.io/go/discord) 私訊 Panel Assistant 開發者，並提供面板品牌和型號。預設情況下，你收到的金鑰有效期為 **7 天**，最多可嘗試上傳 **5 次**。

<a id="2-connect-your-panel-over-adb"></a>

## 2. 透過 ADB 連接面板

[啟用 ADB 偵錯](/zh-hant/install/prepare-a-panel/)，然後[透過 USB 或網路連線](/zh-hant/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb)。

**拆開面板或插入 USB 連接線前，請先關閉面板的市電斷路器。** 切勿同時接上市電和電腦的 USB 連接埠。若使用 Sonoff NSPanel Pro 120P，請透過網路連線，因為使用 USB 可能會清除面板上的應用程式和設定。

在 macOS 或 Linux 上，請先[安裝 `adb`](/zh-hant/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb)。

在 Windows 上，請先在 PowerShell 中執行以下指令：

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

接著從「開始」功能表開啟 **Git Bash**，並在其中執行下方所有指令，請勿使用 PowerShell 或命令提示字元。步驟 3 的指令稿也可在適用於 Linux 的 Windows 子系統（WSL）中執行。

確認清單中有你的面板：

```bash
adb devices
```

<a id="3-run-the-script"></a>

## 3. 執行指令稿

將 `<KEY>` 換成你的金鑰。指令稿會在你執行指令的資料夾中儲存一個 `.tar` 檔案，顯示完整路徑，然後上傳檔案：

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

檔案大小可能介於 500 MiB 至 2 GiB 之間。網路速度較慢時，請改傳約 100–250 MiB 的精簡資料：

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

如果上傳失敗，請[重新上傳已儲存的檔案](#upload-a-saved-file)。

<a id="check-the-file-before-you-upload"></a>

## 上傳前先檢查檔案

請先完成步驟 2。以下指令會在你的電腦上儲存單一 `.tar` 檔案，不會上傳任何內容：

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

請換成你的檔名，再解開封存檔：

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
```

請閱讀 `probe` 中的 `.txt` 檔案，裡面記錄了從面板讀取的詳細資料。`probe` 和 `fs` 中的封存檔包含面板的硬體描述和系統檔案。接著[上傳已儲存的檔案](#upload-a-saved-file)。

如果面板已有 root 存取權，[指令稿](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh)還會複製開機分割區。

<a id="upload-a-saved-file"></a>

## 上傳已儲存的檔案

請換成你的檔名和金鑰：

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

這會從頭開始上傳，不會再次從面板複製資料。你可以使用同一組金鑰，每次重試都會扣除一次上傳機會。
