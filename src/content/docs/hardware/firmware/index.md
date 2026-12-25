---
title: Firmware
description: Browse indexed Sonoff, Shelly and Meta Portal firmware builds by model and version, with recorded availability and archive links.
sidebar:
  label: Overview
  order: 0
---

[Find a firmware build by model and version](/hardware/firmware/builds/). Before changing firmware on any panel, read [Firmware backup and restore](/hardware/guides/firmware-backup-and-restore/).

:::danger[Shelly Wall Display: hold at firmware 2.8.5 or earlier]
**Do not upgrade an X2i, XL, X1i, U1 or D1 to firmware 2.8.6 or 2.8.7 until qualified.** Both versions make Shelly's launcher take back the home screen whenever it runs or the home app changes. Version 2.8.6 also removes **Uninstall all updates**.

Gen 1 (`WallDisplay`) models do not have this home screen lock. See the [Shelly firmware advisory](/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

## Firmware by vendor

- **Sonoff NSPanel Pro:** [download addresses, update path and flashing steps](/hardware/firmware/nspanel-pro/). The build index lists the 86P and 120P separately.
- **Shelly Wall Display:** [update tracks and file format](/hardware/panels/shelly/#firmware-ota-mechanism). The build index shows which track each documented model uses.
- **Meta Portal:** [panel details](/hardware/panels/meta/). The build index links to archived vendor downloads.
- **Smatek S9E:** [the two analysed stock images](/hardware/panels/smatek/s9e/#firmware-versions).

If your panel is not covered yet, [submit a firmware dump](/hardware/firmware/submit/).

The index lists only builds that have been found, so a missing build may still exist. A listed build has not necessarily been assessed.

## Firmware updates and capabilities

An update can fix a security fault and also close access that Panel Assistant uses. Before you update, check your exact model and build on its panel page. Delaying an update also leaves its security fixes out, so weigh them against the access you would lose.

Advice to delay one update is not advice to downgrade or to keep every old firmware.

If the page does not cover your build, treat both the lost access and the security fix as unknown. The [kernel version alone](/hardware/guides/root-access/#potential-routes-on-other-firmware) does not settle it.
