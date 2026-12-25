---
title: Gaining adb and root access
description: How each documented wall panel reaches adb and root, and what the panel app uses root for.
sidebar:
  label: adb and root access
  order: 1
---

The panel app installs and runs without root. For the [extras that need root](#what-root-is-for), read the checks below, then follow [your panel's page](#routes-by-panel).

## Before you change anything

:::caution
Get adb working reliably before disabling any vendor launcher, settings or other app, or you can be locked out.
:::

- **Authorise your computer's adb key**, ideally with adb over the network.
- **Keep a way to navigate.** If the panel has no buttons, use the panel app's navigation actions for Back and Recents.
- **Back up first.** On a rooted Rockchip panel, [take a partition backup](/hardware/guides/firmware-backup-and-restore/) before modifying firmware.
- **Be at the panel if it has a PIN.** Some routes need `adb disable-verity`, which reboots the panel. Its apps cannot start until someone enters the PIN.
- **Check [vendor updates](/hardware/firmware/#firmware-updates-and-capabilities) before installing or deferring.** They can undo access changes, but also fix security flaws.

## Routes by panel

- **[Sonoff NSPanel Pro](/hardware/panels/sonoff/#gaining-adb-and-root-access)**: No adb password; the `userdebug` build allows `adb root`. Developer mode access varies with eWeLink firmware.
- **[Tuya TPA10](/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)**: adb is password-protected. On the tested `2.6.8-beta.33` build, use the USB diagnostics app; `su` is already present. Owners report no `su` on `2.9.604` and `3.0.605`.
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
- **Relays and GPIO lines**, where the panel exposes them only to root.

Without root, some of these controls may still show but fail.

## Potential routes on other firmware

[CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) is a Linux kernel flaw and only a research candidate. Panel Assistant does not use it.

A kernel version alone does not show it works on your firmware. The [Meta Portal research](/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) lists reported builds and limits. The flaw is unproven on Shelly panels and patched vendor builds.
