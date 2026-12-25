---
title: Smatek S6E
description: Hardware facts for the Smatek S6E and the S6EPro-NZ and S6PE-NZ variants.
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
sold_as_note: Tuya Zigbee gateway and two wired relays
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: Android 11, AC, Ethernet, RS485 and two relays
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 and Power over Ethernet
evidence: [documented]
---

Installing Panel Assistant and controlling the relays are unverified. Before you buy, [check that the panel runs Android](/hardware/panels/tuya/t6e/): `TPP01-Z` lookalikes run Linux on an RK3308 and cannot run Panel Assistant.

[Smatek lists the S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/) with:

- a 4-inch screen, Android 8.1, 2 GB RAM and 8 GB storage
- a Tuya Zigbee gateway and two wired relays
- two **microphones** and a 1 W **speaker**; voice is untested

## Related models

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/): PX30, Android 11, mains power, Ethernet, RS485 and two relays.
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/): Android 11, powered over Ethernet.

## Panel Assistant profile

Panel Assistant 1.1 adds the `smatek-t6e-s6e` profile. In 1.1, automatic detection still selects [the wrong profile](/hardware/panels/tuya/t6e/#panel-assistant-profile), Sonoff, for a `px30_evb` panel whose product version begins with `s6_android_`. Version 1.0 can also do this for a `px30_evb` panel.

## Owner reports

- One owner, who suspected an S6E board, [reported `px30_evb` and `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) after flashing a firmware image.
- An S6E owner [reported relay lines](https://github.com/seaky/nspanel_pro_tools_apk/issues/95) at `gpio114` and `gpio115`.
