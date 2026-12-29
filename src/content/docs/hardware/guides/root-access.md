---
title: Gaining adb and root access
description: How each documented wall panel reaches adb and root, and what the panel app uses root for.
sidebar:
  label: adb and root access
  order: 1
---

The panel app installs and runs without root, the full control of Android that ordinary apps lack. For the [extras that need root](#what-root-is-for), read the checks below, then follow [your panel's page](#routes-by-panel).

## Before you change anything

:::caution
Get adb working reliably before you disable any vendor home screen (launcher), settings or other app. Otherwise you can be locked out.
:::

- **Authorise your computer's adb key**, ideally with adb over the network.
- **Keep a way to navigate.** If the panel has no buttons, use the panel app's navigation actions for Back and Recents.
- **Back up before modifying firmware.** Once a Tuya TPA10 or Electron WF1589T is rooted, [back up its firmware](/hardware/guides/firmware-backup-and-restore/). For an NSPanel Pro, Smatek S9E or Shelly, read the [per-panel notes](/hardware/guides/firmware-backup-and-restore/#per-panel-notes) instead.
- **Know the way back.** If the panel gets stuck, follow [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/).
- **Be at the panel if it has a PIN.** Some routes need `adb disable-verity`, which reboots the panel. Its apps cannot start until someone enters the PIN.
- **Check [vendor updates](/hardware/firmware/#firmware-updates-and-capabilities) before installing or [pausing them](/hardware/guides/firmware-backup-and-restore/#stop-unwanted-updates).** They can undo access changes, but also fix security flaws.

## Routes by panel

- **[Sonoff NSPanel Pro](/hardware/panels/sonoff/#gaining-adb-and-root-access)**: No adb password; the `userdebug` build allows `adb root`. Developer mode access varies with eWeLink firmware.
- **[Tuya TPA10](/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)**: adb is password-protected. On the tested `2.6.8-beta.33` build, use the panel's own diagnostics app over USB; root (`su`) is already present. Owners report no `su` on `2.9.604`, `3.0.605` and `3.6.023`.
- **[Electron WF1589T](/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)**: The `userdebug` build allows `adb root`. The app drives the LED without root.
- **[Electron WF2489T (ZHICAI SMT1019)](/hardware/panels/electron/wf2489t/#root-access-by-firmware-build)**: The retail production build has no root; the supplier `userdebug` build does.
- **[SMT156](/hardware/panels/electron/smt156/)**: The reported installation has no `su` that apps can use. USB `adb root`, vendor engineering mode and persistent unlock are untested.
- **[Smatek S9E](/hardware/panels/smatek/s9e/)**: Some units ship with developer mode unlocked. App-level `su` has been reported on firmware 1.1.0, but access varies by unit and firmware.
- **[Shelly Wall Display X2i](/hardware/panels/shelly/wall-display-x2i/)**: On tested factory firmware 2.5.4, USB debugging unlocks from the Settings app; there is no root. Full screen-off and the relays do not need it.
- **[Other Shelly Wall Displays](/hardware/panels/shelly/)**: Untested. If you can connect adb, `adb root` may work on the legacy firmware, which targets a `userdebug` base build.

## What root is for

The dashboard, standard sensors, brightness and supported navigation work without root. Depending on the panel, root can add:

- **LED, button backlight and climate sensors**, where Android keeps them from ordinary apps.
- **Turning the backlight fully off.** Without root, some panels only dim to zero brightness.
- **Restarting the panel from the app and changing the CPU governor.** Neither works without root.
- **Lock Android to dashboard**, a setting in Configure.
- **Relays and GPIO lines**, where the panel exposes them only to root.

Without root, some of these controls may still show but fail.

## Potential routes on other firmware

[CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) is a Linux kernel flaw and only a research candidate. Panel Assistant does not use it.

A kernel version alone does not show it works on your firmware. The [Meta Portal research](/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) lists reported builds and limits. The flaw is unproven on Shelly panels and patched vendor builds.
