---
title: 韌體備份與還原
description: 透過網路備份已取得 root 權限的 Tuya TPA10 或 Electron WF1589T 上除 userdata 以外的所有分割區，並以 rkdeveloptool 還原分割區。
sidebar:
  label: 韌體備份與還原
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

透過網路備份已取得 root 權限的 **Tuya TPA10** 或 **Electron WF1589T**，不需要 USB 傳輸線。請勿在其他面板上使用這些指令。

本頁不提供其他面板的完整備份步驟。[各面板的注意事項](#per-panel-notes)列出 NSPanel Pro、Smatek S9E 和 Shelly 的已知資訊。如果面板卡住，請先試用[復原卡住的面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/)中的方法。

<a id="back-up-now"></a>

## 立即備份

備份不包含 `userdata`，你的應用程式、設定和檔案都存放在這個分割區。

1. [安裝 adb 並連線至面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb)，透過網路連線時使用 TCP 連接埠 5555。韌體或面板的**保持 ADB 關閉**設定可能會阻擋連線。
2. 執行 `adb shell su 0 id`。必須顯示 `uid=0`，才表示你有 root 權限。若未顯示，請參閱 [TPA10](/zh-hant/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) 或 [WF1589T](/zh-hant/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access) 頁面。
3. 確認面板的可用空間足以容納 `userdata` 以外最大的分割區。
4. 在第一行填入面板的 IP 位址。接著在 Linux 或 macOS 上用 `bash` 執行指令碼（在 Mac 上請先輸入 `bash`）。尚未在 Windows 上測試：

   ```bash
   IP=192.168.1.50         # replace with your panel's IP address
   DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
   mkdir "$DIR" && cd "$DIR" || exit 1
   adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
     || { echo "could not list partitions; stop"; exit 1; }
   # userdata holds /sdcard itself, so it cannot be copied this way
   tr -d '\r' < partitions.txt | grep -v '^userdata ' > inventory.txt
   [ -s inventory.txt ] || { echo "the partition list is empty; stop"; exit 1; }
   while read -r name dev extra; do
     case "$name" in ''|*[!A-Za-z0-9_.-]*) echo "bad partition name '$name'; stop"; exit 1 ;; esac
     case "$dev" in /dev/block/by-name/*|'') echo "$name did not resolve to a block device; stop"; exit 1 ;; esac
     case "$dev" in /dev/block/*) ;; *) echo "$name resolved to '$dev'; stop"; exit 1 ;; esac
     [ -z "$extra" ] || { echo "unexpected line for $name; stop"; exit 1; }
   done < inventory.txt || exit 1
   while read -r name dev; do
     echo "backing up $name ($dev)"
     size=$(adb -s "$IP:5555" shell "su 0 blockdev --getsize64 $dev" </dev/null) \
       || { echo "could not read the size of $name; stop"; exit 1; }
     size=$(printf '%s' "$size" | tr -d '\r\n')
     case "$size" in ''|*[!0-9]*) echo "could not read the size of $name; stop"; exit 1 ;; esac
     adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/$name.img && dd if=$dev of=/sdcard/$name.img bs=1M 2>/dev/null'" </dev/null \
       || { echo "reading $name failed; stop"; exit 1; }
     adb -s "$IP:5555" pull "/sdcard/$name.img" "./$name.img.part" </dev/null \
       || { rm -f "./$name.img.part"; echo "copying $name failed; the panel copy is kept; stop"; exit 1; }
     [ "$(wc -c < "./$name.img.part" | tr -d ' ')" = "$size" ] \
       || { rm -f "./$name.img.part"; echo "$name was not $size bytes; the panel copy is kept; stop"; exit 1; }
     mv "./$name.img.part" "./$name.img" || exit 1
     adb -s "$IP:5555" shell "rm /sdcard/$name.img" </dev/null \
       || echo "note: could not delete /sdcard/$name.img on the panel; $name.img here is complete"
   done < inventory.txt || exit 1
   echo "all $(wc -l < inventory.txt | tr -d ' ') partitions except userdata backed up and size-checked in $DIR"
   ```

5. 等待以 `all` 開頭的最後一行出現。若未出現，備份就還沒完成。
6. 請把資料夾存放在安全的位置。

如果指令碼停止執行，請查看最後一則訊息。複製失敗時，面板的 `/sdcard` 中可能會留下 `.img` 檔案。請在排除問題後刪除該檔案。

<a id="stop-unwanted-updates"></a>

## 暫停不需要的更新

暫停更新也會錯過更新中的安全性修補程式。[請權衡這些修補程式的效益與更新後可能失去的存取權限](/zh-hant/hardware/firmware/#firmware-updates-and-capabilities)。僅有備份無法證明可以降級或恢復存取權限。

若要暫停 **WF1589T** 的更新，請先[安裝 adb 並連線至面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb)。接著停用更新程式：

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

若要重新啟用更新程式，請執行下列指令。如果開了新的終端機視窗，請先重新設定 `IP`：

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

**TPA10** 透過 `com.smartos.xinch.hardware` 和 `com.smartos.xinch.setting` 接收更新。這兩個套件也負責面板的其他功能，包括實體按鍵。除非 adb 連線穩定，且你已有[替代實體按鍵的操作方式](/zh-hant/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)，否則請保持兩者啟用，以免無法再存取面板。

如果 **NSPanel Pro 86P 或 120P** 執行的是 `4.0.12`，請在面板上選擇**設定 → 關於 → 封鎖韌體更新**。

本站不提供暫停 NSPanel Pro Gen2 86、Smatek S9E 或 Shelly Wall Display 更新的步驟。

<a id="if-you-ever-need-to-restore"></a>

## 需要還原時

以下步驟僅適用於 TPA10 或 WF1589T。你需要一台筆記型電腦和一條 USB 傳輸線。

:::danger
還原仍屬實驗性操作，目前還沒有人在備用面板上驗證過完整的復原流程。如果可以，請先在備用面板上試做。即使是自己的備份，也絕不能寫入 `uboot`、`trust`、載入器或分割表。
:::

1. 確認你有這台面板的完整備份。如果沒有完整備份，請在 Android 仍能啟動時先[備份](#back-up-now)，否則請停止操作。
2. 在筆記型電腦上[設定 rkdeveloptool](#setting-up-rkdeveloptool)。
3. 讓面板進入 Loader 模式：
   - **Android 能啟動，且網路 ADB 可用：** 執行下列指令。如果開了新的終端機視窗，請先將 `IP` 設為面板的 IP 位址。

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **TPA10 無法啟動，或網路 ADB 無法使用：** 將面板從牆上背板取下。按住**右下角實體按鍵**，同時**僅接上 USB-C 電源**，請勿按壓內凹針孔。如果 USB 連接埠供電不足，面板可能會改為進入 Maskrom 模式，畫面全黑。
   - **WF1589T 無法啟動，或網路 ADB 無法使用：** 請在此停止操作。本指南無法協助你在這種情況下進入 Loader 模式。

4. 用 USB 將面板連接至筆記型電腦，然後確認模式：

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   清單中必須只有這台面板，且模式必須是 `Loader`，否則請停止操作。如果顯示 `Maskrom`，請勿執行 `db`、`wl`、`wlx`、`gpt`、`ul` 或 `ef`。在這個模式下寫入需要載入器檔案，目前尚未找到並測試適用於這些面板的檔案。

5. 閱讀適用於你面板的[注意事項](#per-panel-notes)。確認分割區名稱，並確認映像檔確實是這台面板上該分割區的備份。

   以下範例在備份資料夾中執行，會還原 `boot`：

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   如果寫入失敗，請勿重新啟動面板。務必使用 `wlx` 依分割區名稱寫入。請勿使用 `wl` 寫入整顆磁碟，否則可能會將資料寫到錯誤的位置。

<a id="reference"></a>

## 參考資料

<a id="setting-up-rkdeveloptool"></a>

### 設定 rkdeveloptool

1. 準備電腦：
   - **macOS：** 執行 `brew install automake autoconf pkgconf libusb`。
   - **Linux（Debian 或 Ubuntu）：** 執行 `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev`。
   - **Windows：** 安裝 [WSL2](https://learn.microsoft.com/windows/wsl/about) 和 [`usbipd-win`](https://github.com/dorssel/usbipd-win)。先執行 `usbipd bind`，再執行 `usbipd attach --wsl`，將面板的 USB 連線交給 Linux。接著在 WSL2 內執行上方的 Linux 指令。
2. 建置工具：

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

<a id="per-panel-notes"></a>

### 各面板的注意事項

**Tuya TPA10**（rk3566、Android 11、7.28 GB eMMC `mmcblk2`）

- 在透過**牆上背板**通電時按住**右下角實體按鍵**，即可進入 Android Recovery。
- 絕不能擦除 `vendor_storage`，其中保存 `tuya.uuid`、`tuya.key`、`tuya.fwkey` 和 `tuya.cmiit`。
- 切勿混用不同硬體修訂版（如 M2E 和 M3）的 `boot`、`dtbo` 和 `vbmeta` 映像檔。

**Electron WF1589T**（rk3576、Android 14、58.24 GB eMMC `mmcblk1`）

- 尚未找到 Maskrom 測試點。

**Smatek S9E**（rk3566、Android 11）

- 使用 USB 前，請先試用 `adb connect <ip>:5555`。`S9_Android_1.0.2` 和 `S9_Android_1.1.0` 都會在開機時啟用網路 ADB。
- 在 `1.0.2` 上，中斷開機 5 次即可進入復原模式。`1.1.0` 已移除此功能。
- 在 `1.1.0` 上，請讓 `/data` 保有超過 100 MB 的可用空間。如果可用空間低於 100 MB，且面板未能在 180 秒內完成啟動，就會清除 `/data`。
- 連接 USB 前，請先切斷市電。
- 切勿擦除 `vendor_storage`、`security`、`trust` 或 `baseparameter`。`vendor_storage` 保存繼電器狀態。

**Shelly Wall Display V2**（X2i、X1i、XL、U1 和 D1，Android 11）

- Shelly 未發布完整的復原映像檔。X2i 即使反覆斷電再通電 5 次，也不會進入復原模式。
- 請勿信賴在 Loader 模式下透過 USB 讀取的 X2i 備份。前 32 MiB 之後讀到的全是填充資料，卻不會顯示任何錯誤。
- 切勿寫入來自其他面板的 `security` 或 `trust`。

**Sonoff NSPanel Pro 86P**（PX30）、**120P**（rk3326-S）和 **Gen2 86**（RK3326-S、Android 11）

請勿使用 `rkdeveloptool`。如果 86P 或 120P 仍能啟動 Android，可用 seaky 的 [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) 安裝 Sonoff 官方更新。這套工具的文件未說明如何還原備份，也未說明如何用於 Gen2 86。

- **透過網路更新：** 如果面板已取得 root 權限，請依照[刷寫面板](/zh-hant/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440)的步驟操作。這套方法已在 120P 上測試至 `4.4.0`。若要使用較新的版本，請先在一台你能復原的面板上試用。
- **使用與確切型號相符的韌體。** 一位使用者的 120P 更新在一台疑似 86P 的面板上通過驗證，隨後卻[回復到先前版本](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048)。Seaky 提醒，Sonoff 更新可能無法安裝，也可能導致[其他 T6E 變體](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643)無法開機。
- **切勿從 3.5.0 或更新版本降級至低於 3.0.0 的版本。** Seaky [警告絕不可這麼做](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)。不要指望面板會拒絕安裝舊版更新套件。
- **切勿擦除** `STSN`、`keypart`、`smatek`、`security`、`trust`、`misc` 或 `vendor_storage`。這些分割區保存身分識別與校準資料。清除 `vendor_storage` 會讓面板[停在中文出廠 QR 碼畫面](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1)。
- **切勿將第一代 EFR32MG21 的 `.gbl` 檔案刷入**第二代 EFR32MG24 無線晶片。
- **複製分割區：** 先用 `dd` 將資料寫入面板上的檔案，再用 `adb pull` 取回。直接透過 `adb shell` 傳送 `dd` 的輸出會損壞映像檔。
- **開發人員模式與 root 權限會永久保留**，即使恢復原廠設定也不會移除。已取得 root 權限且向 eWeLink 註冊的面板也會[永久失去部分雲端功能](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1)。
- **卡在 QR 碼畫面：** 透過 adb 安裝啟動器並連上 Wi-Fi。重新開啟 eWeLink 面板應用程式，然後[點按幾次**啟用**](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9)。
- **在出現 Sonoff 標誌時斷電，重複 5 次會讓面板恢復原廠設定。** 面板會回到復原韌體的版本，通常是出廠版本。（roottool 問題 [1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) 和 [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8)）
- **86 PW 陷入復原迴圈：** 一位使用者透過 USB 先執行 `adb reboot sideload`，再執行 `adb sideload nspanel-pro-tools-2.1.0-release.apk`。他[回報這樣做讓面板脫離了迴圈](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356)。復原模式是否真的安裝了應用程式，仍不清楚。
- **更新未通過驗證：** 檢查可用空間，並確認複製的檔案正確且完整。如果檔案正確卻仍未通過驗證，可能是[系統憑證已遭刪除或儲存裝置開始故障](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12)。
- **面板反覆重新開機，背光亮起後熄滅，且復原模式沒有回應：** 儲存裝置很可能已故障。這種情況[通常無法復原](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8)。
- **重新刷寫原始映像檔：** 在 Maskrom 模式下透過 USB 使用 RKDumper 和 Rockchip AndroidTool。PX30 需要更換 USB 驅動程式。（[roottool 問題 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2)、[tools 問題 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87)）
