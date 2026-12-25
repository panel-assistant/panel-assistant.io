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

Smatek lists the S6E as a 4-inch Android 8.1 panel with 2 GB RAM, 8 GB storage, a Tuya Zigbee gateway and two wired relays. [Smatek S6E product page](https://smatek.com/product/4-inch-smart-control-panel-s6e/). Smatek also lists two **microphones** and a 1 W **speaker**; voice has not been tested.

## Related models

The S6EPro-NZ is a PX30 panel with Android 11, mains power, Ethernet, RS485 and two relays. [Smatek S6EPro-NZ product page](https://smatek.com/product/4-inch-android-panel-s6epro-nz/).

Smatek lists the Android 11 S6PE-NZ for installations powered over Ethernet. [Smatek S6PE-NZ product page](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/).

## Owner reports

One owner suspected their panel used an S6E board and reported Android identifiers `px30_evb` and `s6_android_1.0.2` after flashing a firmware image. A separate S6E owner reports two relay lines at `gpio114` and `gpio115`. Relay control and installation with Panel Assistant are unverified. [Flashed-image report](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [relay report](https://github.com/seaky/nspanel_pro_tools_apk/issues/95).

See the [T6E family page](/hardware/panels/tuya/t6e/#panel-assistant-profile) for how shared `px30_evb` Android identifiers can select the Sonoff profile in Panel Assistant 1.0, the `smatek-t6e-s6e` profile added in Panel Assistant 1.1, and the warning about non-Android RK3308 Linux `TPP01-Z` lookalikes. In 1.1, automatic detection still selects the Sonoff profile for a `px30_evb` panel whose product version begins with `s6_android_`, as in the first report above.
