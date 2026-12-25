---
title: Firmware backup and restore
description: Back up every partition except userdata from a rooted Tuya TPA10 or Electron WF1589T over the network, and restore a partition with rkdeveloptool.
sidebar:
  label: Firmware backup and restore
  order: 3
---

Back up a rooted **Tuya TPA10** or **Electron WF1589T** over your network, with no USB cable. Do not use these commands on any other panel.

This page has no full backup steps for other panels. The [per-panel notes](#per-panel-notes) say what is known about the NSPanel Pro, Smatek S9E and Shelly. If the panel is stuck, first try [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/).

## Back up now

The backup does not save `userdata`, which holds your apps, settings and files.

1. [Install adb and connect to the panel](/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) over the network, on TCP port 5555. The firmware or the panel's **Keep ADB off** setting can block this.
2. Run `adb shell su 0 id`. It must show `uid=0`, which means you have root; if not, see the [TPA10](/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) or [WF1589T](/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access) page.
3. Check that the panel has free space for its largest partition other than `userdata`.
4. Put your panel's address in the first line. Then run the script in `bash` on Linux or macOS (type `bash` first on a Mac); Windows is untested:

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

5. Wait for the final line, which starts with `all`. Without it, the backup is not complete.
6. Keep the folder somewhere safe.

If the script stops, read its last message. A failed copy can leave an `.img` file in `/sdcard` on the panel. Delete it once the problem is fixed.

## Stop unwanted updates

Pausing updates also leaves out their security fixes. [Weigh those against the access you could lose](/hardware/firmware/#firmware-updates-and-capabilities). A backup does not prove that you can downgrade or get access back.

To pause updates on a **WF1589T**, first [install adb and connect to the panel](/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb). Then turn off its updater:

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

To undo this, set `IP` again if the terminal window is new, then run:

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

**TPA10** updates come through `com.smartos.xinch.hardware` and `com.smartos.xinch.setting`, which also run other panel functions, including the hardware buttons. Leave both on unless adb is reliable and you have [a replacement for the buttons](/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Otherwise you can lock yourself out.

On an **NSPanel Pro 86P or 120P** running `4.0.12`, use **Settings → About → Block Firmware Updates** on the panel.

This site has no steps for pausing updates on the NSPanel Pro Gen2 86, Smatek S9E or Shelly Wall Display.

## If you ever need to restore

These steps are for a TPA10 or WF1589T only. You need a laptop and a USB cable.

:::danger
Restoring is experimental: nobody has yet proved a full recovery on a spare panel. If you can, try it on a spare panel first. Never write `uboot`, `trust`, a loader or a partition table, even from your own backup.
:::

1. Check that you have a complete backup from this same panel. Without one, [take one](#back-up-now) if Android still starts; otherwise stop.
2. [Set up rkdeveloptool](#setting-up-rkdeveloptool) on the laptop.
3. Put the panel into Loader mode:
   - **Android starts and network ADB works:** run this. In a new terminal window, set `IP` to the panel's address first.

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **A TPA10 does not start, or network ADB does not work:** take it off its wall backplate. Hold the **bottom-right physical button** while connecting **USB-C power only**, and do not press the recessed pin-hole. A weak USB port can start Maskrom mode with a blank screen instead.
   - **A WF1589T does not start, or network ADB does not work:** stop here. This guide cannot put it into Loader mode.

4. With the panel connected to the laptop by USB, check the mode:

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   Stop unless it lists only this panel, in `Loader` mode. If it says `Maskrom`, do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef`. Writing in that mode needs a loader file that has not been found and tested for these panels.

5. Read your panel's [notes](#per-panel-notes). Check the partition name, and that the image is this panel's own backup of that partition.

   This example, run in the backup folder, restores `boot`:

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   If the write fails, do not reboot the panel. Always write by name with `wlx`. Do not use `wl` to write the whole disk, because it can put data in the wrong place.

## Reference

### Setting up rkdeveloptool

1. Prepare your computer:
   - **macOS:** run `brew install automake autoconf pkgconf libusb`.
   - **Linux (Debian or Ubuntu):** run `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev`.
   - **Windows:** install [WSL2](https://learn.microsoft.com/windows/wsl/about) and [`usbipd-win`](https://github.com/dorssel/usbipd-win). Pass the panel's USB connection to Linux with `usbipd bind`, then `usbipd attach --wsl`. Inside WSL2, run the Linux command above.
2. Build the tool:

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

### Per-panel notes

**Tuya TPA10** (rk3566, Android 11, 7.28 GB eMMC `mmcblk2`)

- For Android Recovery, hold the **bottom-right physical button** while powering on from the **wall backplate**.
- Never erase `vendor_storage`. It holds `tuya.uuid`, `tuya.key`, `tuya.fwkey` and `tuya.cmiit`.
- Never mix `boot`, `dtbo` and `vbmeta` images from different hardware revisions, such as M2E and M3.

**Electron WF1589T** (rk3576, Android 14, 58.24 GB eMMC `mmcblk1`)

- Its Maskrom test point has not been found.

**Smatek S9E** (rk3566, Android 11)

- Try `adb connect <ip>:5555` before USB. Network ADB is on at boot on both `S9_Android_1.0.2` and `S9_Android_1.1.0`.
- On `1.0.2`, five interrupted starts open recovery. `1.1.0` removes this.
- On `1.1.0`, keep more than 100 MB free on `/data`. Below that, the panel erases `/data` if it does not finish starting within 180 seconds.
- Disconnect mains power before you connect USB.
- Never erase `vendor_storage`, `security`, `trust` or `baseparameter`. `vendor_storage` holds the saved relay state.

**Shelly Wall Display V2** (X2i, X1i, XL, U1 and D1; Android 11)

- Shelly publishes no full recovery images, and five power cycles do not open recovery on the X2i.
- Do not trust an X2i backup read over USB in Loader mode. Everything past the first 32 MiB comes back as filler, with no error.
- Never write `security` or `trust` from another panel.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) and **Gen2 86** (RK3326-S, Android 11)

Do not use `rkdeveloptool`. On an 86P or 120P that still starts Android, seaky's [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) installs official Sonoff updates. It is not documented for restoring a backup, or for the Gen2 86.

- **Update over the network:** on a rooted panel, follow [Flashing a panel](/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440), tested on a 120P up to `4.4.0`. Try a later build first on one panel you can recover.
- **Use firmware for the exact model.** One owner's 120P update passed its check on what appears to have been an 86P, then [rolled back](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048). Seaky warns that a Sonoff update may fail to install, or leave a [different T6E variant](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643) unable to start.
- **Do not downgrade from 3.5.0 or later to below 3.0.0.** Seaky [warns never to do it](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514). Do not count on the panel refusing an older package.
- **Never erase** `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` or `vendor_storage`. They hold identity and calibration data. Wiping `vendor_storage` leaves the panel [on a Chinese factory QR screen](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Never flash a Gen 1 EFR32MG21 `.gbl` file** onto a Gen 2 EFR32MG24 radio.
- **Copying a partition:** use `dd` to a file on the panel, then `adb pull`. Sending `dd` output straight through `adb shell` corrupts the image.
- **Developer mode and root are permanent**, even after a factory reset. Rooted panels registered with eWeLink also [lose some cloud features for good](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Stuck on the QR screen:** install a launcher over adb and join Wi-Fi. Reopen the eWeLink panel app and [tap **Activate** a few times](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9).
- **Switching off at the Sonoff logo five times factory-resets the panel.** It goes back to its recovery firmware, often the version it shipped with. (roottool issues [1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) and [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Recovery loop on an 86 PW:** over USB, one owner ran `adb reboot sideload`, then `adb sideload nspanel-pro-tools-2.1.0-release.apk`. They [reported that this freed the panel](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356). Whether recovery installed the app is unclear.
- **An update fails its check:** check free space and that the right file copied completely. If a correct file still fails, [a deleted system certificate or failing storage](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12) is possible.
- **A restart loop where the backlight comes on then off, and recovery does not respond:** the storage has probably failed. This is [usually unrecoverable](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8).
- **Raw reflash:** this uses RKDumper and Rockchip AndroidTool over USB in Maskrom mode. The PX30 needs a USB driver change. ([roottool issue 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [tools issue 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
