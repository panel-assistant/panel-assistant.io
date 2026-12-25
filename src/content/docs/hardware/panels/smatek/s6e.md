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

Nobody has confirmed installing Panel Assistant on this panel or switching its relays with it.

Before you buy, [check for lookalikes](/hardware/panels/tuya/t6e/). `TPP01-Z` panels (RK3308) run Linux and cannot run Panel Assistant. Ignore that page's Android 8.1 check for the S6EPro-NZ and S6PE-NZ, which run Android 11.

[Smatek lists the S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/) with:

- a 4-inch screen, Android 8.1, 2 GB RAM and 8 GB storage
- a Tuya Zigbee gateway and two wired relays
- two **microphones** and a 1 W **speaker**; voice is untested

## Related models

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/): PX30, Android 11, mains power, Ethernet, RS485 and two relays.
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/): Android 11, powered over Ethernet.

## Panel Assistant profile

Panel Assistant 1.1 adds the `smatek-t6e-s6e` profile for the S6E. It does not control the relays.

Version 1.0 can [mistake a `px30_evb` panel for a Sonoff](/hardware/panels/tuya/t6e/#panel-assistant-profile). Version 1.1 still does if its product version begins with `s6_android_`.

## Owner reports

- One owner, who suspected an S6E board, [reported `px30_evb` and `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) after flashing a firmware image.
- An S6E owner [reported relay lines](https://github.com/seaky/nspanel_pro_tools_apk/issues/95) at `gpio114` and `gpio115`.
