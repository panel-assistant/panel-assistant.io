---
title: 韌體備份與還原
description: 透過網路備份已取得 root 權限的 Rockchip 壁掛面板的每個分割區，並以 rkdeveloptool 在 Loader 模式下還原分割區。
sidebar:
  label: 韌體備份與還原
  order: 3
---

Tuya TPA10 與 Electron WF1589T 沒有一般 Android 裝置用來進入復原模式的音量鍵與電源鍵組合。因此，以「同時按住音量降低鍵與電源鍵」開頭的一般指南不適用於這些面板。這些面板使用 Rockchip 的 Loader 通訊協定。如果面板出現黑畫面、應用程式沒有回應或不斷重新開機，請先試用[復原卡住的面板](/zh-hant/hardware/guides/rescue-a-stuck-panel/)中的方法，再操作分割區。

分割區備份只讀取分割區，但檔案可能很大。備份透過網路進行，不必切換模式，但需要 root 權限，且會將各映像檔暫存到面板的共用儲存空間（請參閱[立即備份](#back-up-now)）。開始前，請確認面板的可用空間足以容納最大的分割區。還原較為複雜，需要 USB 傳輸線與筆記型電腦。在備用機上完成並驗證整套復原流程之前，還原仍屬實驗性操作。

一般的 Loader 模式操作使用開放原始碼、跨平台的 `rkdeveloptool`。廠商舊有工具（`RKDevTool` 和 `AndroidTool`）僅提供 Windows 圖形介面，`rkdeveloptool` 則可在 Linux、macOS，或 Windows 上的 WSL2 執行。Sonoff NSPanel Pro 使用另外一套專用工具，詳見[各面板的注意事項](#per-panel-notes)。

:::note
下列指令只適用於[各面板的注意事項](#per-panel-notes)中記載、已取得 root 權限的 TPA10 與 WF1589T 分割區配置。請勿在未取得 root 權限的 ZHICAI SMT1019 或 ZX-SMT156、Shelly Wall Display，或使用 Generic 設定檔且硬體特性未確認的面板上使用。這套還原步驟尚未在無法開機的裝置上測試。由於尚未取得經驗證的專用載入器檔案，本指南不提供 Maskrom 復原步驟。
:::

<a id="back-up-now"></a>

## 立即備份

透過網路直接從正在運作的面板讀取每個分割區。下列指令不會寫入分割區或改變開機模式。開始前，請依文件所述的 `su 0` 方式確認可取得 root 權限，並確認能以 [adb](https://developer.android.com/tools/adb) 連線至面板位址的 TCP 5555 連接埠。韌體或面板的 <span lang="en">**Keep ADB off**</span>（保持 ADB 關閉）設定可能會讓網路 ADB 維持停用。具備這些條件後，備份便不需要 USB。

```bash
IP=192.168.1.50         # replace with your panel's IP address
DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
mkdir "$DIR" && cd "$DIR" || exit 1
adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
  || { echo "could not list partitions; stop"; exit 1; }
tr -d '\r' < partitions.txt > inventory.txt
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
echo "all $(wc -l < inventory.txt | tr -d ' ') partitions backed up and size-checked in $DIR"
```

請把資料夾存放在安全的位置。接著擷取 eMMC 開頭的 8 MiB，作為開機配置的補充證據。這段原始快閃記憶體內容**並非** Rockchip MiniLoader 檔案，請勿將它傳給 `rkdeveloptool db`：

```bash
DISK=/dev/block/mmcblk2   # mmcblk2 on TPA10; mmcblk1 on WF1589T
adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/idb_head.img && dd if=$DISK of=/sdcard/idb_head.img bs=1M count=8 2>/dev/null'" \
  && adb -s "$IP:5555" pull /sdcard/idb_head.img ./idb_head.img.part \
  && [ "$(wc -c < ./idb_head.img.part | tr -d ' ')" = 8388608 ] \
  && mv ./idb_head.img.part ./idb_head.img \
  || { rm -f ./idb_head.img.part; echo "eMMC head capture failed; the panel copy, if any, is kept"; false; } \
  && { adb -s "$IP:5555" shell "rm /sdcard/idb_head.img" \
       || echo "note: could not delete /sdcard/idb_head.img on the panel; idb_head.img here is complete"; }
```

:::note
**備份的內容。** 指令會備份各個具名分割區，並以 `blockdev --getsize64` 回報的大小逐一核對，包括開機載入器（`uboot`、`trust`、`security`）、系統（`boot`、`recovery`、`super` 等）和你的資料（`userdata`，可能很大）。每次執行都會寫入新的日期時間資料夾，不會更動先前的備份。指令碼會拒絕不完整或無法解析分割區裝置路徑的清單。第一個無法讀取、複製或核對大小的分割區就會使指令碼停止。映像檔大小相符後才會改用正式檔名。發生失敗時會保留該分割區在面板上的副本，請在排除問題後從 `/sdcard` 刪除。指令碼印出最後一行時，才算完成備份。這些指令需要 TPA10 或 WF1589T 上已驗證可用的 `su 0`。僅從 SoC 系列無法判定是否具備 root 權限。NSPanel Pro 使用[專用工具](#per-panel-notes)。
:::

<a id="stop-unwanted-updates"></a>

## 暫停不需要的更新

請依[韌體安全性與功能指南](/zh-hant/hardware/firmware/#firmware-updates-and-capabilities)評估是否延後廠商更新。僅有備份無法證明可以降級或恢復存取。如果決定暫停 **WF1589T** 的自動更新，下列指令會停用更新程式，`pm enable` 則可重新啟用：

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
各面板的更新程式不一定相同。**WF1589T** 使用 `com.elclcd.otaupdater`。**TPA10** 沒有專用更新程式，請留意 Tuya 推送的更新。詳見[各面板的注意事項](#per-panel-notes)。
:::

<a id="if-you-ever-need-to-restore"></a>

## 需要還原時

還原會寫入面板，因此與備份不同，需要用 **USB 傳輸線連接電腦**，並使用 `rkdeveloptool`。請將筆記型電腦帶到面板旁。若無法接觸 USB 連接埠，可能得從牆上取下面板。首次使用請依[設定 rkdeveloptool](#setting-up-rkdeveloptool)進行設定。請確認面板型號、備份，以及 Android 是否仍能啟動並透過網路 ADB 連線。

1. **是哪一款面板？** NSPanel Pro 86P 或 120P 請用[專用工具](#per-panel-notes)，這兩款不適用 `rkdeveloptool`。TPA10 或 WF1589T 可繼續。
2. **是否有經驗證的備份？** 每個檔案的大小都必須與 `blockdev --getsize64` 回報的大小核對過。若沒有，請先停止並按上文的唯讀備份步驟備份。
3. **Android 是否仍能啟動？** 若可啟動且可透過網路 ADB 連線，請使用下方支援的 Loader 模式操作：執行 `adb reboot loader`，以 `rkdeveloptool ld` 確認是 `Loader` 模式，以 `wlx` 依分割區名稱還原，再以 `rd` 重新啟動。
4. **如果 Android 無法啟動，請停止。** TPA10 或 WF1589T 透過硬體進入 Maskrom 的方式尚未驗證，本指南因此不提供進入方法。若裝置已處於 Maskrom，`rkdeveloptool ld` 會列出該裝置，但要從 Maskrom 寫入，必須有經驗證且與型號和記憶體相符的 MiniLoader。本文記載的面板都還沒有這樣的載入器。請只觀察 Maskrom 裝置：使用 `ld` 確認模式，請勿執行 `db`、`wl`、`wlx`、`gpt`、`ul` 或 `ef`。即使載入器已在備用機驗證，從 Maskrom 寫入也不在本指南的範圍內。

**Android 能啟動，並且可透過網路 ADB 連線。** 經由這個連線切換到 Loader 模式，再透過 USB 寫回分割區。

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

請先暫停。只有當 `ld` 恰好列出一個裝置、該裝置正是這台面板，且模式為 `Loader` 時，才可繼續。也請確認分割區名稱，以及映像檔確實是這台面板上該分割區經過驗證的備份。完成以上確認後才可寫入，且只在寫入成功後才重新啟動：

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**面板無法開機。** 請到此為止。TPA10 或 WF1589T 進入 Maskrom 的方式尚未驗證。若面板已處於 Maskrom，`rkdeveloptool ld` 會把它列出。從 Maskrom 寫入前，必須具備適用於該型號和記憶體的有效 MiniLoader。目前尚未取得這些面板的對應檔案，也未用它進行還原測試：

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
備份時擷取的原始 `idb_head.img` 不能替代 Rockchip MiniLoader。請勿將它重新命名為 `loader.bin`，或傳給 `rkdeveloptool db`。在擷取或取得載入器、核實其真實性，並在備用機上驗證前，本指南只記載上方透過軟體進入 Loader 模式的還原方式。
:::

<a id="reference"></a>

## 參考資料

以下是背景與查詢資料。執行備份時不需要這些資訊。

<a id="setting-up-rkdeveloptool"></a>

### 設定 rkdeveloptool

只有[還原](#if-you-ever-need-to-restore)時需要這套工具。`rkdeveloptool` 是舊版 Rockchip Windows 專用工具的開放原始碼替代方案。它透過 [libusb](https://libusb.info) 使用 USB 與面板通訊，可在你現有的筆記型電腦上執行：

| 電腦系統         | 是否可用                                                         | 操作方式                                                                                                                                                       |
| ---------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS            | 可以                                                             | 執行 `brew install automake autoconf libusb`，再依下方指令建置                                                                                                 |
| Windows          | 可以，透過 [WSL2](https://learn.microsoft.com/windows/wsl/about) | 安裝 [`usbipd-win`](https://github.com/dorssel/usbipd-win)，再執行 `usbipd bind` 與 `usbipd attach --wsl`，將 USB 裝置交給 Linux，接著在 WSL2 內依下方指令建置 |
| Linux            | 可以，原生支援                                                   | 依下方指令建置，`99-rk-rockusb.rules` udev 規則會授予 USB 存取權限                                                                                             |
| Windows 原生環境 | 僅有舊版工具                                                     | 使用舊版 `RKDevTool.exe` 圖形介面及專用驅動程式。建議改用 WSL2                                                                                                 |

各平台使用相同的指令建置：

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

<a id="docker-on-a-linux-host"></a>

#### 在 Linux 主機上使用 Docker

如果主機是 Linux，可以在容器內執行，不必在主機上建置：

```dockerfile
# Dockerfile
FROM debian:stable-slim
RUN apt-get update && apt-get install -y --no-install-recommends \
      build-essential autoconf automake pkg-config libusb-1.0-0-dev git ca-certificates \
 && git clone https://github.com/rockchip-linux/rkdeveloptool /src \
 && cd /src && autoreconf -i && ./configure && make && cp rkdeveloptool /usr/local/bin/ \
 && apt-get purge -y build-essential git && apt-get autoremove -y && rm -rf /var/lib/apt/lists/* /src
ENTRYPOINT ["rkdeveloptool"]
```

```bash
docker build -t rkdeveloptool .
docker run --rm -it --privileged -v /dev/bus/usb:/dev/bus/usb rkdeveloptool ld
```

macOS 和 Windows 上的 Docker Desktop 在虛擬機器中執行，無法存取 USB，因此這個容器做法僅適用於 Linux。

:::note
若 TCP 5555 連接埠上的網路 ADB 連線正常，可在不使用 USB 的情況下備份已取得 root 權限的面板，也可切換到 Loader 模式。`rkdeveloptool` 的步驟需要 USB，並須將筆記型電腦帶到面板旁。
:::

<a id="rkdeveloptool-commands"></a>

### rkdeveloptool 指令

下表取自工具本身的說明。請執行 `rkdeveloptool -h` 確認你的版本：

| 指令                               | 用途                                                                                          |
| ---------------------------------- | --------------------------------------------------------------------------------------------- |
| `ld`                               | 列出已連線的裝置，以及各裝置處於 `Loader` 或 `Maskrom` 模式                                   |
| `rfi` / `rid` / `rcb`              | 讀取快閃記憶體資訊、快閃記憶體 ID 與容量                                                      |
| `ppt`                              | 顯示分割表（名稱、起始 [LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) 與大小） |
| `rl <BeginSec> <SectorLen> <File>` | **讀取**一段 LBA 範圍並存成檔案（在主機端備份）                                               |
| `wl <BeginSec> <File>`             | 將檔案寫入指定的原始 LBA（進階操作）                                                          |
| `wlx <PartitionName> <File>`       | 將檔案**寫入**具名分割區（還原時較安全的選項）                                                |
| `db <Loader>`                      | 將載入器載入 **Maskrom** 模式的裝置                                                           |
| `ul <Loader>`                      | 升級快閃記憶體上的載入器                                                                      |
| `gpt <table>`                      | 寫入 [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table) 分割表                         |
| `ef`                               | 清除快閃記憶體                                                                                |
| `rd [subcode]`                     | 重設（重新啟動）裝置                                                                          |

<a id="why-these-panels-need-special-steps"></a>

### 為什麼這些面板需要專用步驟

TPA10 和 WF1589T 採用 [Rockchip](https://en.wikipedia.org/wiki/Rockchip) SoC（rk3566 和 rk3576），從 [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC) 開機。並非所有受支援的面板都採用相同設計。一般 Android 指南不適用於這兩款面板，原因如下。

- **沒有實體按鍵。** 要求「按住音量降低鍵與電源鍵，進入 [fastboot](https://en.wikipedia.org/wiki/Fastboot) 或復原模式」的指南不適用。
- **不使用 fastboot。** Rockchip 使用自己的 USB 通訊協定 _rockusb_，有兩種[刷寫模式](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools)：
  - **Loader**：使用軟體指令 `adb reboot loader` 進入，不需要按鍵。一般還原使用這種模式。
  - **Maskrom**：晶片 ROM 中的救援模式，即使開機載入器已遭清除也能運作。進入時尚未初始化 RAM，因此要存取分割區，須先有適用於該型號的有效 MiniLoader。eMMC 開頭擷取的原始內容不能充當這個載入器，本指南也不提供從 Maskrom 寫入的步驟。

各模式的關係如下。

- **Android 正在執行。** 有 root 權限且網路 ADB 連線可用時，可進行分割區的唯讀備份，無須切換模式。也可透過該連線執行 `adb reboot loader`，讓面板進入 Loader 模式。
- **Loader 模式。** `rkdeveloptool ld` 會回報 `Loader`。`wlx` 可還原一個具名分割區，`rkdeveloptool rd` 則會重新啟動並回到 Android。
- **Maskrom 模式。** 僅能透過硬體進入。TPA10 的針孔只是可能的入口，WF1589T 的測試點尚未找到。`ld` 只會回報模式，不會寫入。所有寫入操作（`db`、`wl`、`wlx`、`gpt`、`ul`、`ef`）均需要經驗證的專用 MiniLoader。目前尚未取得此載入器，本指南因此不記載這些寫入操作。

**本指南僅提供從 Loader 模式還原的方式。** 文件中透過軟體進入 Loader 模式的做法要求 Android 能啟動，且網路 ADB 連線可正常使用。請趁面板仍在運作且可存取時先做備份。Maskrom 復原仍缺少經驗證的載入器檔案。

<a id="per-panel-notes"></a>

### 各面板的注意事項

以下分割表是從實際運作的面板讀取的。

**Tuya TPA10**（rk3566、Android 11、7.28 GB eMMC `mmcblk2`）。透過 `su 0` 獲取 root。USB-C 連接埠。分割區：`security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`。ADB 不可用時，將面板從牆上背板取下，按住**右下角實體按鍵**，**僅透過 USB-C 供電**，即可進入供 `rkdeveloptool` 使用的 Rockchip Loader 模式。如果 USB 連接埠供電不足，裝置可能進入黑畫面的 Maskrom 模式。請勿依賴內凹針孔。在透過**牆上背板**通電時按住**右下角實體按鍵**，即可進入 Android Recovery，再用 `adb reboot fastboot` 進入 fastboot。絕不能擦除 `vendor_storage`，其中保存 `tuya.uuid`、`tuya.key`、`tuya.fwkey` 和 `tuya.cmiit`。切勿跨 TPA10 硬體修訂版（如 M2E 和 M3）刷入不匹配的 `boot`、`dtbo` 和 `vbmeta` 組合。

**Smatek S9E**（rk3566、Android 11）。`S9_Android_1.0.2` 和 `S9_Android_1.1.0` 均在啟動時啟用 TCP 5555 連接埠上的網路 ADB，請先試用 `adb connect <ip>:5555`，再考慮透過 USB 恢復。`1.0.2` 的 U-Boot 保留了由 `smatekrepair`/`user_reboot_count` 實現的連續中斷 5 次啟動後進入恢復的機制，**`1.1.0` 的 U-Boot 已移除 `smatekrepair`**。在 `1.1.0` 上，如果 `/data` 的可用空間一直低於 100 MB，且未能在 180 秒內完成啟動，`/system/bin/storage_detection.sh` 會將 `--wipe_data` 寫入 `/cache/recovery/command` 後重新啟動進入復原模式，請留足可用空間。連接 USB-OTG 前請斷開市電，切勿擦除 `vendor_storage`（其中的 `ralaysave` 保存繼電器狀態）、`security`、`trust` 或 `baseparameter`。

**Shelly Wall Display V2**（`Jenna` X2i、`Cally` X1i、`Blake` XL、`Maverick`、`Dayna`；Rockchip PX30/RK3326-S/RK3566，Android 11）。Shelly 未發佈官方完整 Rockchip 恢復映像檔。X2i/V2 的 U-Boot 沒有反復斷電 5 次觸發 `smatekrepair` 的恢復機制。**Loader 讀回陷阱（32 MiB）：**透過 USB 在 Rockchip Loader 模式讀回時，X2i（`Jenna`）對於從絕對 LBA `65536`（`32.0 MiB`）開始的所有扇區，都會悄悄返回填充位元組 `0xCC`，卻仍返回結束代碼 0。這會使從 LBA `51200` 開始的 `boot` 映像檔只有前 7 MiB 有效，並破壞 `recovery`、`super`、`stback` 和 `userdata` 的轉儲。請始終檢查魔術位元組和結構，且切勿在裝置之間交叉寫入 `security` 或 `trust`。

**Electron WF1589T**（rk3576、Android 14、58.24 GB eMMC `mmcblk1`）。使用 `su 0` 取得 root 權限。更新程式為 `com.elclcd.otaupdater`。尚未找到 Maskrom 測試點。分割區：`security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`。

**Sonoff NSPanel Pro 86P**（PX30）、**120P**（rk3326-S）和 **Gen2 86**（RK3326-S、Android 11）。請使用 seaky 已有的工具：[nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) 和包含韌體恢復功能的 [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk)。請避免使用 `rkdeveloptool`。以下要點來自韌體檢查和 seaky 的問題討論：

- **切勿擦除身份識別資訊或校準分割區：**請保留 `STSN`、`keypart`、`smatek`、`security`、`trust`、`misc` 及 Rockchip `vendor_storage`（`/dev/vendor_storage`）。`vendor_storage` 的槽位 **7** 存放許可證字符串（條目 4 和 5 為兩個 MAC 地址），槽位 **8** 存放產品 ID（`SN-RKPX30-NSP-01`），槽位 **11** 存放第二代的繼電器通電恢復狀態，槽位 **15** 存放 `smatekrepair` 的 5 次啟動計數器。擦除後面板會啟動到中文出廠二維碼介面。切勿透過 `adb shell dd` 的標準輸出轉儲分割區。PTY 將 `\n` 轉換為 `\r\n` 會損壞映像檔，請始終用 `dd` 寫入文件，再用 `adb pull` 取回。切勿將第一代 EFR32MG21 的 `.gbl` 文件刷入第二代 EFR32MG24 無線芯片。［[roottool 問題 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1)］
- **使用 `uncrypt` 在牆上經區域網路執行 OTA 更新：**由於 `/data` 未加密，已獲取 root 的面板無須連接 USB，即可透過網路 ADB 安裝原廠 OTA ZIP。執行 `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map`，將 `--update_package=@/cache/recovery/block.map` 寫入 `/cache/recovery/command`，再執行 `reboot recovery`。從 `3.x` 經 `4.0.12` 升至 `4.9.x` 可保留 `/data`、ADB 和 Panel Assistant。參閱 [NSPanel Pro 韌體指南](/zh-hant/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440)。
- **不刷寫即可從 QR 碼畫面復原。** 經由 adb 側載啟動器、連上 Wi-Fi、重新開啟 eWeLink 面板應用程式，並點按幾次 <span lang="en">**Activate**</span>（啟用）。裝置連線後會重新取得授權，面板即可復原。（[roottool 問題 9](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9)）
- **反覆通斷電五次**（在出現 Sonoff 開機標誌時斷電，重複五次）會還原原廠設定，使用 _復原分割區_ 上的韌體，通常是出廠版本。例如，安裝 2.3 的裝置會退回 1.7，因為透過網路安裝的更新不會寫入復原分割區。（[roottool 問題 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) 和 [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8)）
- **無法降級**（Android OTA 限制）。**開發人員模式與 root 權限會永久保留**，恢復原廠設定也不會移除。已取得 root 權限且向 eWeLink 註冊的裝置也會永久失去部分雲端功能。（[roottool 問題 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1)）
- **eMMC 損壞的徵兆。** 面板反覆開機，背光亮起後熄滅且復原模式無回應，或刷入確定可用的檔案時驗證失敗。這兩種情形都可能是 eMMC 故障，或是系統憑證已遭刪除，通常無法復原。（[roottool 問題 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) 和 [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12)）
- 原始映像檔刷寫在 Maskrom 模式透過 USB 使用 **RKDumper 和 Rockchip AndroidTool**。PX30 需要調整 USB 驅動程式。在復原模式下，adb 會將面板識別為 `product/model/device = px30_evb`，顯示為 `rockchipplatform … recovery`。（[roottool 問題 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2)、[tools 問題 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87)）
- **NSPanel Pro 86 PW 陷入復原迴圈。** 一位擁有者回報，裝置似乎自動更新後陷入迴圈。透過 USB 執行 `adb devices -l` 可看到面板顯示為 `recovery`。依該擁有者所述，他先執行 `adb reboot sideload`，再執行 `adb sideload nspanel-pro-tools-2.1.0-release.apk`，之後面板離開迴圈。復原模式是否真的安裝了 APK，仍不清楚。（[擁有者的復原回報](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356)）
- **使用與確切型號相符的韌體。** 一位擁有者回報，120P 更新在他的 NSPanel Pro 上通過驗證，但那台面板似乎是 86P。復原程式在安裝過程中撤銷了更新。seaky 也提醒，在不同的 T6E 變體上使用 Sonoff 更新可能無法安裝，或導致裝置無法開機。（[120P 更新遭撤銷的回報](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048)、[T6E 韌體討論](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643)）

<a id="safety-notes"></a>

### 安全注意事項

- 請依分割區**名稱**（`wlx`）還原，以免手動計算原始磁區位移出錯。寫入前確認分割區名稱、映像檔及面板型號完全相符。
- 避免從磁區 0 以 `wl` 對整顆磁碟做原始寫入。這類操作會遇到 rockusb 的 `0x2000` 磁區位移問題，請以 `wlx` 和 `rl` 分別對個別分割區操作。
- 未備妥經驗證的備份、已核實且適用於該型號的 MiniLoader，以及已在備用機驗證的還原方案前，請勿寫入 `uboot`、`trust`、載入器或分割表。
- 如果有備用機，建議先在備用機上演練還原，再對牆上的面板操作。

<a id="open-gaps"></a>

### 尚待確認的事項

希望有人協助完成以下事項。

- 確認各面板**進入 Maskrom 的方式**，包括判斷 TPA10 的針孔是重設孔還是 Maskrom 入口，以及找出 WF1589T 的測試點。
- 記錄如何取得或擷取每款面板的**載入器檔案**。這是進行 Maskrom 救援的必要條件。
- 在備用機上完成一次**從無法開機到還原的完整測試**，以驗證還原步驟。
