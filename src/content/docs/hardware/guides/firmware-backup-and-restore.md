---
title: Firmware backup and restore
description: Back up every partition except userdata from a rooted Rockchip wall panel over the network, and restore a partition in Loader mode with rkdeveloptool.
sidebar:
  label: Firmware backup and restore
  order: 3
---

The Tuya TPA10 and Electron WF1589T do not provide the usual Android volume-and-power recovery combination. Standard guides that start with "hold Volume-Down and Power" therefore do not apply: these panels use Rockchip's Loader protocol instead. If your panel is stuck on a black screen, frozen app or boot loop, try [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/) first before doing partition-level work.

A partition backup is read-only but can be large. It runs over the network with no mode change, needs root, and stages each image temporarily on the panel's shared storage ([Back up now](#back-up-now)). Confirm that the panel has enough free space for its largest partition other than `userdata` before starting. `userdata` holds the shared storage itself, so this method cannot copy it. Restoring is more involved, needs a USB cable and a laptop, and remains experimental until an end-to-end recovery has been proved on a spare unit.

The normal Loader-mode path uses the open-source, cross-platform `rkdeveloptool`. The old vendor tools (`RKDevTool` and `AndroidTool`) are Windows-only GUIs; `rkdeveloptool` runs on Linux, macOS, or Windows through WSL2. The Sonoff NSPanel Pro uses separate model-specific tooling, described under [Per-panel notes](#per-panel-notes).

:::note
The commands below are scoped to the rooted TPA10 and WF1589T layouts recorded in [Per-panel notes](#per-panel-notes). Do not use them on an unrooted ZHICAI SMT1019 or ZX-SMT156, on a Shelly Wall Display, or on an uncharacterised Generic profile. The restore steps have not been brick-tested, and Maskrom recovery is not documented because no verified model-specific loader file has been established.
:::

## Back up now

Read every partition except `userdata` straight off the running panel, over the network. These commands do not write partitions or change boot mode.

Before starting, verify root access through the documented `su 0` route and confirm that you can connect to the panel's address with [adb](https://developer.android.com/tools/adb) on TCP port 5555. The firmware or the panel's **Keep ADB off** setting can leave network ADB disabled. With these prerequisites met, the backup needs no USB.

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

Keep the folder somewhere safe. Then capture the first 8 MiB of the eMMC as additional boot-layout evidence. This raw flash head is **not** a Rockchip MiniLoader file and must not be passed to `rkdeveloptool db`:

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
**What you just saved.** Every named partition except `userdata`, each checked against the size `blockdev --getsize64` reports for it: the bootloader (`uboot`, `trust`, `security`) and the system (`boot`, `recovery`, `super` and the rest). Your apps, settings and files live in `userdata` and are not in this backup. Each run writes to a new dated folder and never changes an earlier backup.

The script refuses an incomplete or unresolved partition list, and stops at the first partition it cannot read, copy or size-check; an image gets its final name only after its size matches, and the panel's copy is kept for a failed partition, so delete it from `/sdcard` once you have dealt with the failure. A backup is complete only when the script prints its final line.

These commands need the verified `su 0` route on the TPA10 or WF1589T; the SoC family alone does not imply root. The NSPanel Pro uses [model-specific tooling](#per-panel-notes).
:::

## Stop unwanted updates

Decide whether to defer a vendor update using the [firmware security and capability guidance](/hardware/firmware/#firmware-updates-and-capabilities). A backup alone does not prove you can downgrade or restore access. If you choose to pause automatic updates on a **WF1589T**, this disables its updater; `pm enable` puts it back:

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
The updater app differs per panel. The **WF1589T** uses `com.elclcd.otaupdater`; the **TPA10** has no separate updater app: its vendor updates come through `com.smartos.xinch.hardware` and `com.smartos.xinch.setting`, which also run other panel functions. Before disabling either one, read the warning in [Gaining adb and root access](/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). See [Per-panel notes](#per-panel-notes).
:::

## If you ever need to restore

Restoring writes to the panel, so unlike backup it needs a **USB cable to a computer** and the `rkdeveloptool` program. Bring a laptop to the panel; you may have to take the panel off the wall to reach the USB port. One-time setup is in [Setting up rkdeveloptool](#setting-up-rkdeveloptool). Check the panel model, the backup and whether Android still boots with a working network ADB connection.

1. **Which panel?** For an NSPanel Pro 86P or 120P, use the [model-specific tooling](#per-panel-notes); `rkdeveloptool` is not the route there. For a TPA10 or WF1589T, continue.
2. **Do you have a verified backup**, with every file's size compared against `blockdev --getsize64`? If not, stop and take one first. Follow the read-only backup steps above.
3. **Does Android still boot?** If it does and you can connect over network ADB, use the supported Loader-mode path below: `adb reboot loader`, confirm `Loader` with `rkdeveloptool ld`, restore by partition name with `wlx`, then reboot with `rd`.
4. **If Android does not boot**, a TPA10 can still be put into Loader mode with its bottom-right button and USB-C power, as described in [Per-panel notes](#per-panel-notes). If `rkdeveloptool ld` then reports `Loader`, continue from that check below. On a WF1589T, stop: this guide has no hardware route into Loader mode for it.

   Entering Maskrom by hardware has not been verified on either panel, so this guide gives no entry procedure. A device that is already in Maskrom appears to `rkdeveloptool ld`, but writing from Maskrom needs a verified, model- and memory-specific MiniLoader. No panel documented here has one. Treat Maskrom as observation only: run `ld` to confirm the mode and do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef`. A write path from Maskrom is outside what this guide documents, even with a loader proved on a spare.

**Android boots and you can connect over network ADB.** Switch to Loader mode over that connection, then write the partition back over USB.

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

Stop here unless `ld` lists exactly one device, that device is this panel, and its mode is `Loader`. Also confirm the partition name and that the image is this panel's own verified backup of that partition. Only then write it and reboot:

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**The panel will not boot.** On a TPA10, try the button route into Loader mode in [Per-panel notes](#per-panel-notes); if `ld` reports `Loader`, make the checks above and write the partition as shown. On a WF1589T, or if the panel shows `Maskrom` instead, stop here. How to put a TPA10 or WF1589T into Maskrom on purpose has not been verified. If a panel is already in Maskrom, `rkdeveloptool ld` lists it, but writing from Maskrom first requires a valid model- and memory-specific MiniLoader, and that file has not yet been sourced and restore-tested for these panels:

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
The raw `idb_head.img` captured during backup is not a substitute for a Rockchip MiniLoader. Do not rename it to `loader.bin` or pass it to `rkdeveloptool db`. Until a loader is extracted or obtained, authenticated and proved on a spare unit, only restoring from Loader mode, as above, is documented.
:::

## Reference

Everything below is background and look-up; you do not need it to take a backup.

### Setting up rkdeveloptool

Only needed for [restore](#if-you-ever-need-to-restore). `rkdeveloptool` is the open-source replacement for the old Windows-only Rockchip tools. It talks to the panel over USB through [libusb](https://libusb.info), so it runs on the laptop you already have:

| Your computer   | Works?                                                             | How                                                                                                                                                                         |
| --------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS           | Yes                                                                | `brew install automake autoconf pkgconf libusb`, then build as below                                                                                                        |
| Windows         | Yes, through [WSL2](https://learn.microsoft.com/windows/wsl/about) | Install [`usbipd-win`](https://github.com/dorssel/usbipd-win), then `usbipd bind` and `usbipd attach --wsl` to hand the USB device to Linux, and build as below inside WSL2 |
| Linux           | Yes, natively                                                      | Build as below; the `99-rk-rockusb.rules` udev rule grants USB access                                                                                                       |
| Windows, native | Legacy only                                                        | The old `RKDevTool.exe` GUI and a special driver. Avoid it and use WSL2 instead                                                                                             |

On Linux or inside WSL2, install the build tools first; on Debian or Ubuntu that is `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev`. Then build it with the same commands on every platform:

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

#### Docker on a Linux host

On a Linux host you can run it from a container instead of building it:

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

Docker Desktop on macOS and Windows cannot reach USB because it runs in a virtual machine, so the container route is Linux-only.

:::note
With a working network ADB connection on TCP port 5555, you can back up a rooted panel and switch to Loader mode without USB. The `rkdeveloptool` steps require USB and a laptop at the panel.
:::

### rkdeveloptool commands

From the tool's own help; run `rkdeveloptool -h` to confirm your build:

| Command                            | Purpose                                                                                                         |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `ld`                               | list connected devices, and whether each is in `Loader` or `Maskrom` mode                                       |
| `rfi` / `rid` / `rcb`              | read flash info (including its size), flash ID, and the functions the loader supports                           |
| `ppt`                              | print the partition table (names, start [LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) and size) |
| `rl <BeginSec> <SectorLen> <File>` | **read** an LBA range to a file (host-side backup)                                                              |
| `wl <BeginSec> <File>`             | write a file at a raw LBA (advanced)                                                                            |
| `wlx <PartitionName> <File>`       | **write** a file to a named partition (restore, the safer choice)                                               |
| `db <Loader>`                      | load a loader onto a **Maskrom** device                                                                         |
| `ul <Loader>`                      | upgrade the on-flash loader                                                                                     |
| `gpt <table>`                      | write a [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table) partition table                               |
| `ef`                               | erase flash                                                                                                     |
| `rd [subcode]`                     | reset (reboot) the device                                                                                       |

### Why these panels need special steps

The TPA10 and WF1589T are [Rockchip](https://en.wikipedia.org/wiki/Rockchip) SoCs (rk3566 and rk3576) booting from [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC). That does not describe every supported panel. On these two models the usual Android advice fails because:

- **There is no volume-and-power combination.** Guides that say "hold Volume-Down and Power for [fastboot](https://en.wikipedia.org/wiki/Fastboot) or recovery" cannot apply. The TPA10 does have a button route into Loader mode and Android Recovery; see [Per-panel notes](#per-panel-notes).
- **It is not fastboot.** Rockchip uses its own USB protocol, _rockusb_, with two [flashing modes](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools):
  - **Loader**, entered in software with `adb reboot loader`, or on the TPA10 with its bottom-right button and USB-C power. Normal restores use this mode.
  - **Maskrom**, a rescue mode in the chip's ROM that runs even with a wiped bootloader. It starts with no RAM set up, so a valid model-specific MiniLoader is required before partition access. The raw eMMC head is not that loader, and this guide does not provide a write procedure from Maskrom.

How the modes relate:

- **Android running.** With root and a working network ADB connection, you can back up partitions read-only without changing mode. Over that connection, `adb reboot loader` moves the panel to Loader mode.
- **Loader mode.** `rkdeveloptool ld` reports `Loader`. `wlx` restores one named partition, and `rkdeveloptool rd` returns to Android.
- **Maskrom mode.** Entered through hardware only: the TPA10 pin-hole is only a candidate and the WF1589T test-point has not been located. `ld` reports the mode and writes nothing. Every write (`db`, `wl`, `wlx`, `gpt`, `ul`, `ef`) needs a verified model-specific MiniLoader, which has not been sourced, so it is not documented here.

**Loader is the only mode this guide can restore from.** The software entry requires Android to boot and a working network ADB connection; only the TPA10 also has a documented button route. Take a backup while the panel is running and you still have access. Maskrom recovery still lacks a verified loader file.

### Per-panel notes

Partition tables were read from live units.

**Tuya TPA10** (rk3566, Android 11, 7.28 GB eMMC `mmcblk2`). Root with `su 0`. USB-C port. Partitions: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`. When ADB is unavailable, holding the **bottom-right physical button** while connecting **USB-C power only** (detached from the wall backplate) enters Rockchip Loader mode for `rkdeveloptool` (an under-powered USB port can drop into Maskrom with a blank screen; do not rely on the recessed pinhole). Holding the **bottom-right physical button** while powering on from the **wall backplate** enters Android Recovery (`adb reboot fastboot` reaches fastboot from there). Never erase `vendor_storage` (it stores `tuya.uuid`, `tuya.key`, `tuya.fwkey` and `tuya.cmiit`), and never cross-flash mismatched `boot`, `dtbo` and `vbmeta` sets across TPA10 hardware revisions (such as M2E vs M3).

**Smatek S9E** (rk3566, Android 11). Network ADB on TCP port 5555 is enabled at boot on both `S9_Android_1.0.2` and `S9_Android_1.1.0`, so test `adb connect <ip>:5555` before attempting USB recovery. `1.0.2` U-Boot retains the `smatekrepair`/`user_reboot_count` 5-interrupted-boot recovery trigger, whereas **`1.1.0` U-Boot removes `smatekrepair`**. On `1.1.0`, `/system/bin/storage_detection.sh` writes `--wipe_data` to `/cache/recovery/command` and reboots to recovery if `/data` free space stays below 100 MB and boot does not complete within 180 s, so keep free storage margin. Detach mains power before connecting USB-OTG, and never erase `vendor_storage` (holds `ralaysave` relay state), `security`, `trust` or `baseparameter`.

**Shelly Wall Display V2** (`Jenna` X2i, `Cally` X1i, `Blake` XL, `Maverick`, `Dayna`; Rockchip PX30/RK3326-S/RK3566, Android 11). Shelly publishes no official full Rockchip recovery images, and X2i/V2 U-Boot does not include the 5-power-cycle `smatekrepair` recovery trigger. **32 MiB loader readback trap:** over USB in Rockchip Loader mode, X2i (`Jenna`) silently returns `0xCC` padding for every sector at or beyond absolute LBA `65536` (`32.0 MiB`) while reporting exit 0 — truncating `boot` (at LBA `51200`) after 7 MiB and corrupting `recovery`, `super`, `stback` and `userdata` dumps. Always verify magic bytes and structure rather than trusting exit status, and never write `security` or `trust` across units.

**Electron WF1589T** (rk3576, Android 14, 58.24 GB eMMC `mmcblk1`). Root with `su 0`. Updater `com.elclcd.otaupdater`. Maskrom test-point not yet located. Partitions: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) and **Gen2 86** (RK3326-S, Android 11). Use seaky's established tooling rather than `rkdeveloptool`: [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk), which installs official Sonoff update packages on an 86P or 120P that still starts Android, and [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk) for everyday panel control. Neither is documented as restoring a partition backup, and neither is documented for the Gen2 86. Key facts distilled from firmware inspection and seaky's issue threads:

- **Never erase identity or calibration partitions:** keep `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` and Rockchip `vendor_storage` (`/dev/vendor_storage`) intact. `vendor_storage` slot **7** holds the licence string (items 4 and 5 are the two MAC addresses), slot **8** holds the product ID (`SN-RKPX30-NSP-01`), slot **11** holds Gen 2 relay power-on persistence, and slot **15** holds the 5-boot `smatekrepair` counter; wiping it boots the panel to a Chinese factory QR screen. Never dump partitions via `adb shell dd` stdout (PTY `\n` to `\r\n` translation corrupts images; always `dd` to a file and `adb pull`), and never flash Gen 1 EFR32MG21 `.gbl` files onto a Gen 2 EFR32MG24 radio. ([roottool issue 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **On-wall LAN-only OTA updates via `uncrypt`:** because `/data` is unencrypted, rooted panels can apply stock OTA ZIPs over network ADB without USB by running `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map`, writing `--update_package=@/cache/recovery/block.map` to `/cache/recovery/command`, and running `reboot recovery`. This kept `/data`, ADB and Panel Assistant on a 120P taken from `3.7.1` to `4.0.12` to `4.4.0`. Nothing newer has been flashed this way here, so try a later build on one recoverable panel first; see the [NSPanel Pro firmware guide](/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440).
- **Recovering from the QR screen without a reflash:** sideload a launcher over adb, join Wi-Fi, reopen the eWeLink panel app and tap **Activate** a few times. The licence re-provisions online and the panel recovers. ([roottool issue 9](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9))
- **Five power cycles** (power off at the Sonoff boot logo, five times) factory-reset the panel to the firmware in its _recovery partition_, which is often the version it shipped with. For example, a 2.3 unit reverts to 1.7, because over-the-air upgrades are not written to recovery. ([roottool issues 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) and [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Do not downgrade from 3.5.0 or later to below 3.0.0.** The author of these tools [warns never to do it](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514). Do not count on the panel refusing an older package. **Developer mode and root are permanent** and survive a factory reset; rooted devices registered with eWeLink also permanently lose some cloud features. ([roottool issue 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Signs of a dead eMMC:** a boot loop where the backlight comes on then off and recovery does not respond, which is usually unrecoverable. An update file that fails verification is a weaker sign: first check that the panel has free space, that you have the right file, and that it copied completely. If a correct, complete file still fails, a deleted system certificate or an eMMC fault is possible. ([roottool issues 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) and [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12))
- A raw reflash uses **RKDumper and Rockchip AndroidTool** over USB in Maskrom mode; the PX30 needs a USB driver tweak. In recovery mode, adb identifies the panel as `product/model/device = px30_evb`, shown as `rockchipplatform … recovery`. ([roottool issue 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [tools issue 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
- **Recovery loop on an NSPanel Pro 86 PW.** An owner reported a loop after an apparent automatic update. With the panel visible as `recovery` in `adb devices -l` over USB, they reported getting it unstuck after running `adb reboot sideload` followed by `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Whether recovery installed the APK is unclear. ([owner's recovery report](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356))
- **Use firmware for the exact model.** One owner reported that a 120P update passed verification on their NSPanel Pro, which appears to have been an 86P. Recovery rolled the update back during installation. Seaky also warns that a Sonoff update may fail to install or leave a different T6E variant unable to boot. ([120P update rollback report](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048), [T6E firmware discussion](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

### Safety notes

- Restore by partition **name** (`wlx`), not by raw sector, to avoid manual offset mistakes. Confirm the exact partition name, image and panel model before writing.
- Avoid raw full-disk writes (`wl` at sector 0). They hit a rockusb `0x2000`-sector offset quirk; stick to per-partition `wlx` and `rl`.
- Do not write `uboot`, `trust`, a loader or a partition table without a verified backup, an authenticated model-specific MiniLoader and a restore plan already proved on a spare.
- If you can, rehearse a restore on a spare unit before doing it on a panel in a wall.

### Open gaps

Help is wanted with:

- Confirming the **Maskrom entry** for each panel: whether the TPA10 pin-hole is reset or Maskrom, and where the WF1589T test-point is.
- Documenting how to source or extract the **loader file** for each panel, the one prerequisite for Maskrom rescue.
- One end-to-end **brick-and-restore test** on a spare unit to validate the restore steps.
