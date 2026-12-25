---
title: Sunworld YC-SM55P
description: Connect a Sunworld YC-SM55P to Panel Assistant, and see what an owner reported working.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5.5 in, 1280 × 720
support: Community-tested
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-129-generic
    source: https://github.com/panel-assistant/android/issues/129
    observed: '2026-08-28'
    model:
      manufacturer: Sunworld
      name: YC-SM55P
    firmware:
      build: P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01
      android: '14'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: The owner reported it working as a Generic device; the built-in renderer reported rendered. Touch interaction was not separately established.
      - behavior: proximity
        outcome: not-fitted
        notes: The owner confirmed proximity hardware was absent.
      - behavior: leds
        outcome: not-fitted
        notes: The owner reported no colored LEDs.
    limitations:
      - Reported on Generic. A later published community profile does not establish activation or hardware support.
      - Sold as Sunworld YC-SM55P on a Portworld P76S01 board; the raw Android model is rk3576s_u.
      - The owner confirmed no camera was fitted. Firmware declarations alone do not establish physical hardware.
---

## Initial debugging access

1. Connect the panel to Wi-Fi or Ethernet and read its IP address in Settings.
2. In Panel Assistant, choose **Add a panel on your network** and enter that address without a port. It tries port 5555 by itself.

Or use a data-capable USB cable and the [USB installer](/install/install-over-usb/). Where the USB port is on the case is not recorded here.

The examined build runs Android 14: `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`. It has USB debugging and network ADB on TCP port 5555 enabled out of the box.

If debugging is off on yours, tap **Settings → About tablet → Build number** seven times. Then open **System → Developer options** and [turn it on](/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

If the panel gets stuck, see [Rescue a stuck panel](/hardware/guides/rescue-a-stuck-panel/).

## What works

One owner reported the dashboard working on Android 14, using the Generic profile. Controls and sensors are listed in the owner report above. Other firmware versions may differ.

## Before you buy

Ask the seller which Android version you will get. Some listings offer Android 11 or 13, which is unverified.

[One AliExpress listing](https://www.aliexpress.com/item/1005012430488902.html), read in November 2026, claims:

- IPS screen, no camera
- two microphones, 1 W speaker
- RJ45 network socket; only the title mentions RS485
- power from 12 V DC or over Ethernet
