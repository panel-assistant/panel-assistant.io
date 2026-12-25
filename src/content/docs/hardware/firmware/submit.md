---
title: Submit a firmware dump
description: Collect a read-only Android firmware dump over ADB and upload it privately to help add support for a new wall panel.
---

If you have an Android wall panel that Panel Assistant does not yet support cleanly — or whose sensors, relays, buttons, LEDs or brightness controls are not mapped yet — sharing a read-only firmware dump lets us add a hardware profile or driver without needing your physical panel.

The dump script is open source under the Apache-2.0 licence, runs read-only on your panel, excludes personal storage and device-unique partitions, and uploads nothing unless you explicitly pass an upload key or URL. The script lives in the public Android repository, and `https://panel-assistant.io/go/dump-firmware` redirects directly to it on GitHub. You can read every line of [tools/dump-android-firmware.sh on GitHub](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) before running it, or run it in local mode first and inspect the `.tar` archive yourself.

## Privacy and what is collected

The script only reads from your panel over ADB. It does not write to the panel, install anything, change settings or reboot the device.

### Collected

- **Diagnostic probes (`probe/`):** kernel, SoC, sysfs, `/dev`, input, audio and storage topology, `pm list packages -s` (system packages only), `pm list features`, `cmd overlay list`, redacted `getprop`, `/proc/cmdline` and `/proc/cpuinfo`, filtered `/sys/firmware/devicetree/base`, and raw `dumpsys` output for `sensorservice`, `display`, `audio`, `media.camera`, `power`, `battery`, `input` and `webviewupdate`. Raw `dumpsys` output (especially `dumpsys input` and `dumpsys display`) reflects live system state and can include currently focused app package or window names.
- **Firmware trees and partitions (`fs/`, `raw_partitions/`):** read-only system firmware trees from a strict allowlist (`/system`, `/vendor`, `/product`, `/system_ext`, `/odm`, `/oem`, including HAL libraries, framework files and core system APKs).
- **Boot partitions:** When root access is already available (`uid=0` or `su`), the script also captures a strict allowlist of boot-chain partitions (`boot`, `init_boot`, `vendor_boot`, `dtbo`, `dtb`, `vbmeta`, `vbmeta_system`, `vbmeta_vendor`, `recovery`, `lk`, `uboot`, `tee`, `tee1`, `trust` and their `_a` slot variants except for `tee1`, plus `resource` and `logo`, and raw `super` only when `--include-super` is explicitly passed); without root it falls back to what standard ADB `shell` (`uid=2000`) can read and never calls `adb root`.

### Excluded storage and redaction

- **Excluded storage and partitions:** firmware collection only reads the allowlisted system trees and boot-chain partitions above (plus `super` only with `--include-super`), so `/data`, `/sdcard`, `/storage`, `/cache`, user-app APKs and app data, accounts, Wi-Fi passwords, Home Assistant credentials and vendor device-unique/DRM/calibration partitions (such as `userdata`, `idme`, `nvram`, `nvdata`, `modemst1`/`modemst2`, `efs`, `proinfo`, `persist`, `frp`, `sec1`, `seccfg`, `vendor_storage`, `misc` and `metadata`) are not read from storage. As noted under Diagnostic probes above, live `dumpsys` text can still mention currently focused app or window names.
- **Redacted identifiers:** the script looks for serial numbers (`ro.serialno`, `dsn`, `usid`, `imei`, `meid`), MAC addresses, and IP, gateway and DNS addresses in `getprop` and `/proc/cmdline`. It replaces matches with placeholders. Embedded addresses and unfamiliar property names can escape filtering. [Inspect the archive locally](#inspect-locally-before-uploading) before sharing it.
- **CPU and device tree:** the `Serial` value in `/proc/cpuinfo` is replaced with `<REDACTED>` (the redacted line itself remains), and device-tree captures omit files whose names match `serial-number`, `bootargs`, `*serial*`/`*SERIAL*`, `*imei*`/`*IMEI*`, `*meid*`/`*MEID*`, `*dsn*`/`*DSN*`, `*mac*`/`*MAC*` or `*ethaddr*`/`*ETHADDR*`.
- **Private staging and archive retention:** uploaded archives land in private staging storage accessible only to the Panel Assistant developer (automatically deleted from staging after 60 days) and may be kept privately in the project's firmware archive to maintain hardware support for your panel.
- **No upload by default:** without `--upload-key` or `--upload-url`, the script writes only a local `.tar` file on your computer.

## 1. Get a submission key

To upload directly without wrestling with file-sharing size limits, send a direct message to the Panel Assistant developer on [Discord](https://panel-assistant.io/go/discord) naming your panel brand and model. You will receive a temporary submission key (for example `PA-XXXX-XXXX`).

- By default, each key is valid for **7 days** and allows up to **5 upload attempts**, so you can safely retry with the same key if your connection drops.
- The script creates and hashes the local `.tar` archive before requesting an upload URL, so a failed ADB connection never consumes a key attempt.

## 2. Connect your panel over ADB

Make sure ADB debugging is enabled on the panel and `adb devices` lists it (over USB or network ADB). See [Prepare the panel](/install/prepare-a-panel/) if you have not enabled debugging before.

## 3. Run the dump script

### Linux, macOS, and Windows (Git Bash)

Run the one-liner below, replacing `<KEY>` with the key you received on Discord:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

### Slow connections (`--lite`)

A full firmware dump can be 500 MiB to 2 GiB depending on the panel. On a slow connection, pass `--lite` to capture a smaller ~100–250 MiB subset (hardware probes, properties, `etc/`, `framework/`, HALs, WebView and core system APKs):

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

### Inspect locally before uploading

To review the archive on your own machine before uploading anything, run the script with no upload flag and `--split-mb 0` so it writes a single `.tar` file instead of splitting large archives:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

The outer `.tar` holds `probe/*.txt` plus nested archives (`probe/devicetree.tar.gz` and `fs/*.tar.gz` or `fs/*.tar.zst`), so `tar -tf` on the outer archive only shows those top-level paths. Extract it into an empty directory to read `probe/*.txt` (including `dumpsys_*.txt`) and list any nested archive before uploading:

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
tar -tzf inspect/*/probe/devicetree.tar.gz
```

When you are happy with its contents, upload that exact `.tar` file without re-dumping the panel or needing `adb`:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

The same `--retry-upload` command restarts the upload from your existing local archive without dumping the panel again if a previous transfer failed (each retry uses one of the key's upload attempts).

## Windows setup (Git Bash)

Do not run the `curl ... | bash` command in bare Windows PowerShell or Command Prompt (`cmd.exe`) — Windows PowerShell aliases `curl` to `Invoke-WebRequest` and does not provide `bash`.

1. Install **Git for Windows** (which includes Git Bash and `curl`) and **Android Platform-Tools** (`adb`) from a PowerShell or Terminal window:

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

2. Open **Git Bash** from the Start menu (not PowerShell or `cmd.exe`).
3. Verify `adb devices` sees your panel, then run the Linux/macOS/Git Bash one-liner above.

Windows Subsystem for Linux (WSL) also works: the script automatically falls back to Windows `adb.exe` when `adb` is not installed inside WSL.
