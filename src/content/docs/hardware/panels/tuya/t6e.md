---
title: Tuya T6E
description: Hardware facts, retail variants and Panel Assistant profile limitations for the 4-inch Android T6E.
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
sold_as:
  - brand: Smatek
    name: T6E
    note: Android 8.1 with Tuya Zigbee
  - brand: Zemismart
    name: T6E
    note: 4-inch EU panel
  - brand: Avatto
    name: T6E
    note: PX30 Android version
  - brand: MOES
    name: T6E
    note: 4-inch Android version
evidence: [documented]
---

The Android T6E is a 4-inch, 480 × 480 in-wall panel. Smatek specifies a Rockchip PX30, Android 8.1, 1 GB RAM, 8 GB storage, 2.4 GHz Wi-Fi, BLE and a Tuya Zigbee gateway. The [Smatek S6E](/hardware/panels/smatek/s6e/) is a related design with two wired relays. [Tuya panel comparison](https://pages.tuya.com/iot/Touch-Control-Panel), [Smatek T6E product page](https://smatek.com/product/4-inch-smart-control-panel-t6e/). Smatek also lists two **microphones** and a 1 W **speaker**; voice has not been tested, and other brands' versions may differ.

:::caution[Watch out for non-Android RK3308 Linux lookalikes (TPP01-Z)]
Retailers sell visually identical 4-inch Tuya panels under the same listings that use a Rockchip RK3308 (256 MB RAM, 256 MB SPI NAND, Linux 5.10) — commonly labelled `TPP01-Z` or Smatek `P6EL` Linux. Those Linux units cannot run Android apps or Panel Assistant. Look for the Android 8.1 Rockchip PX30 units (`T6E`, `S6E` and Sznaner `86M`, with 1–2 GB RAM and 8 GB eMMC); Panel Assistant is still unverified on all of them.
:::

## Also sold as

- Zemismart lists a 4-inch EU T6E in Tuya and Alexa editions. [Zemismart T6E listing](https://www.zemismart.com/products/t6e).
- The manual for one Avatto T6E lists PX30 and Android 8.1. Avatto also uses T6E for a Linux/RK3308B-S version called Smart Control Panel S. Check the operating system and processor on the exact listing. [Android T6E manual (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [Linux T6E product page](https://avattoeg.com/product/smart-control-panel-s/).
- A retailer lists a MOES 4-inch Android panel as T6E. [MOES T6E retail listing](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

## Panel Assistant profile

In releases before Panel Assistant 1.1, which match the Sonoff NSPanel Pro profile on shared Android identifiers alone, a model or device name containing `px30` or `rk3326` or a product version beginning with `s6_android_` can give a T6E or S6E the Sonoff name and settings. The Sonoff profile expects the Sonoff Zigbee gateway directory and a suppressed native navigation bar. It recognises the eWeLink launcher package and has no S6E relay mapping.

In Panel Assistant 1.1, dedicated experimental `smatek-t6e-s6e` (Smatek T6E/S6E) and `sznaner-px30` (Sznaner 86M 4-inch, FX 6.8-inch, and F7 7-inch) profiles recognise these panels by their own vendor software and hardware; they remain unverified on live hardware. A panel whose product version begins with `s6_android_`, or that has eWeLink software installed, still gets the Sonoff profile in 1.1. [Flashed-image report on a possible S6E board](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [T6E owner discussion](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

Firmware analysis of both families indicates Android 8.1 (API 27, `arm64-v8a` + `armeabi-v7a`) with `com.android.webview` only (capped at Chromium 138) and `ISRG Root X1` without `ISRG Root X2`; modern Home Assistant dashboards on API 27 panels need an upgraded `com.android.webview` (up to Chromium 138), which the built-in renderer normally draws with too, and an X1-chained certificate over HTTPS. S6E firmware and owner reports describe a Zigbee radio on `/dev/ttyS5` (requiring `/oem/ember-host/bin/*` and `ty_launcher` to be quiesced), optional CHT8305 climate on `twi.1`, and optional relay lines at `gpio114` and `gpio115`; Sznaner `86M`/`FX`/`F7` images expose `/proc/vendor/relay_{first..forth}` and Zigbee on `/dev/ttyS3`. The Panel Assistant 1.1 profiles for these panels do not include relay or Zigbee radio control, and installing Panel Assistant on them remains unverified on live hardware. [Zigbee serial report](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [gateway directory report](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [S6E relay report](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [T6E firmware comparison](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
