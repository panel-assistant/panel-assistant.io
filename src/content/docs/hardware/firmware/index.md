---
title: Firmware
description: Browse indexed Sonoff, Shelly and Meta Portal firmware builds by model and version, with recorded availability and archive links.
sidebar:
  label: Overview
  order: 0
---

Wall panel vendors publish almost nothing about their firmware. Download URLs are unlisted, change without notice and disappear when a newer release ships, and release notes are often missing. The firmware index records what has been found so that a known build can still be located, verified and, where it has been archived, recovered after the vendor removes it.

## What the index records

The index records each firmware object’s model, version, download URL and size, with availability checks and Wayback captures where recorded. [Browse all indexed builds by model and version](/hardware/firmware/builds/). The [source data files](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) combine Sonoff and Shelly catalogue data with manually checked Meta Portal package metadata. The daily URL monitor supplies availability history for Sonoff and Shelly.

:::note
The index lists only builds that have been found. A missing entry does not establish whether the vendor released that build.
:::

## Firmware by vendor

:::danger[Shelly Wall Display: hold at firmware 2.8.5 or earlier]
**Do not upgrade modern Shelly Wall Display models (X2i, XL, X1i, U1 or D1) to firmware 2.8.6 or 2.8.7 until qualified.** On WallDisplayV2 models, firmware 2.8.6 removes the per-model device-owner skip guard and adds an `ACTION_PREFERRED_ACTIVITY_CHANGED` watchdog that unconditionally re-pins Shelly's Stargate launcher as persistent preferred HOME whenever Stargate's main activity runs or the HOME app changes (Gen 1 `WallDisplay` compiles a no-op `DeviceAdminBridge` stub and omits `ShellyDeviceAdminReceiver` and `PreferredActivityReceiver`, so it does not enforce this HOME lockdown); firmware 2.8.6 also removes **Uninstall all updates**. Firmware 2.8.7 retains the same lockdown. See the [Shelly Wall Display firmware advisory](/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

- [Sonoff NSPanel Pro](/hardware/firmware/nspanel-pro/): the CoolKit CDN URL scheme, how to verify a URL, the update path and the hardware-verified flashing procedure. Its [86P and 120P builds](/hardware/firmware/builds/) are listed separately.
- Shelly Wall Display: the OTA tracks, update endpoints and file format are on the [Shelly Wall Display family page](/hardware/panels/shelly/#firmware-ota-mechanism). The [build index](/hardware/firmware/builds/) maps shared OTA tracks to each documented model.
- [Meta Portal](/hardware/panels/meta/): the [build index](/hardware/firmware/builds/) lists manually checked package metadata and links to archived vendor downloads.
- Smatek S9E: the two analysed stock images and their differences are on the [Smatek S9E](/hardware/panels/smatek/s9e/#firmware-versions) page.

Before changing firmware on any panel, read [Firmware backup and restore](/hardware/guides/firmware-backup-and-restore/).

To help add support for a panel that is not covered yet, follow [Submit a firmware dump](/hardware/firmware/submit/) to collect and share a read-only, privacy-scrubbed ADB dump.

## Firmware updates and capabilities

Panel Assistant's assessments of new panel families and vendor firmware releases consider both security fixes and useful owner access, including potential [CVE-2026-43499 routes](/hardware/guides/root-access/#potential-routes-on-other-firmware). An indexed download is not evidence that a build has been assessed.

When an update is verified to close access that provides useful Panel Assistant functionality, the model's guidance should name the exact working and affected builds, the lost capability, the security consequence of retaining the older build and the available recovery route. Deferring that specific update can then be recommended where the capability benefit justifies the security tradeoff for that setup. This is not a recommendation to retain every vulnerable firmware or downgrade a panel.

Before deciding, check your exact model and build against that guidance. A fix in upstream Linux does not prove a vendor has shipped it; an unchanged kernel version does not prove it is absent. Without verified build-specific evidence, treat both capability preservation and vulnerability status as unknown.
