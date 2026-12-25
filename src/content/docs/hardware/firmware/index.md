---
title: Firmware
description: Browse indexed Sonoff, Shelly and Meta Portal firmware builds by model and version, with recorded availability and archive links.
sidebar:
  label: Overview
  order: 0
---

[Find a firmware build by model and version](/hardware/firmware/builds/). If the vendor's link is dead, use the archived copy where one is recorded. Before changing firmware on any panel, read [Firmware backup and restore](/hardware/guides/firmware-backup-and-restore/).

:::danger[Shelly Wall Display: hold at firmware 2.8.5 or earlier]
**Do not upgrade an X2i, XL, X1i, U1 or D1 to firmware 2.8.6 or 2.8.7 yet.** In both versions, Shelly's own home screen replaces the one you chose whenever it runs or the home app changes. You cannot undo either upgrade from Shelly's Settings menu, because version 2.8.6 removed **Uninstall all updates**.

The original Wall Display and X2 (Gen 1, `WallDisplay`) do not have this home screen problem. See the [Shelly firmware advisory](/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

## Firmware by vendor

- **Sonoff NSPanel Pro:** [download addresses, update path and flashing steps](/hardware/firmware/nspanel-pro/). The build index lists the 86P and 120P separately.
- **Shelly Wall Display:** [choosing and installing a build](/hardware/panels/shelly/#firmware-ota-mechanism). The build index shows which update files each documented model uses.
- **Meta Portal:** [builds for each model](/hardware/panels/meta/#firmware), with archived vendor downloads.
- **Smatek S9E:** [the two vendor versions we analysed](/hardware/panels/smatek/s9e/#firmware-versions). The original downloads no longer work.

If your panel is not covered yet, [send us a copy of its firmware](/hardware/firmware/submit/) to help add support.

The index lists only builds that have been found, so a missing build may still exist. Being listed does not mean we have assessed a build.

## Firmware updates and capabilities

An update can fix a security fault and also close access that Panel Assistant features need. Before you update, check your exact model and build on [its panel page](/hardware/#panels). Delaying an update also leaves its security fixes out, so weigh them against the access you would lose.

Advice to delay one update is not advice to downgrade or to keep every old firmware.

If the panel page does not cover your build, treat both the lost access and the security fix as unknown. The [kernel version alone](/hardware/guides/root-access/#potential-routes-on-other-firmware) does not show whether a fault is fixed.
