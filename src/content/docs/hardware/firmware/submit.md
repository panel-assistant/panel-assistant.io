---
title: Submit a firmware dump
description: Collect a read-only Android firmware dump over ADB and upload it privately to help add support for a new wall panel.
---

Send us your Android panel's firmware if Panel Assistant does not support the panel. Do the same if its sensors, relays, buttons, LEDs or brightness are missing.

The script only reads from your panel and changes nothing on it. It skips your personal files, passwords and accounts, and removes the serial numbers and network addresses it recognises. It can miss some numbers and addresses, and its reports can name the app open on the panel.

To be sure, [check the file first](#check-the-file-before-you-upload).

Only the Panel Assistant developer can open your upload. The upload storage deletes it after 60 days, but the developer may keep a private copy.

## 1. Get a submission key

Send the Panel Assistant developer a direct message on [Discord](https://panel-assistant.io/go/discord) with your panel's brand and model. By default, the key you receive works for **7 days** and **5 upload attempts**.

## 2. Connect your panel over ADB

[Turn on ADB debugging](/install/prepare-a-panel/), then [connect over USB or the network](/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

**Before you open the panel or plug in a USB cable, switch off its mains breaker.** Never connect mains power and computer USB together. On a Sonoff NSPanel Pro 120P, use the network, because USB can erase its apps and settings.

On macOS or Linux, [install `adb`](/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) first.

On Windows, first run these in PowerShell:

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

Then use **Git Bash** from the Start menu for every command below, not PowerShell or Command Prompt. The script in step 3 also works in Windows Subsystem for Linux (WSL).

Check that your panel is listed:

```bash
adb devices
```

## 3. Run the script

Replace `<KEY>` with your key. This saves a `.tar` file in the folder you run it from, prints its full path, then uploads it:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

The file can be 500 MiB to 2 GiB. On a slow connection, send a smaller set of about 100–250 MiB:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

If the upload fails, [upload the saved file again](#upload-a-saved-file).

## Check the file before you upload

Finish step 2 first. This saves one `.tar` file on your computer and uploads nothing:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Unpack it, using your own file name:

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
```

Read the `.txt` files in `probe`, which hold the details read from your panel. The archives in `probe` and `fs` hold its hardware description and system files. Then [upload the saved file](#upload-a-saved-file).

If the panel already has root access, [the script](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) also copies the boot partitions.

## Upload a saved file

Use your own file name and key:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

This restarts the upload without copying from the panel again. You can use the same key, and each retry uses one upload attempt.
