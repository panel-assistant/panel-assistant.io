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

Before you buy, check that the listing says **Rockchip PX30** and **Android 8.1**. Panel Assistant is not yet verified on any T6E.

Some 4-inch Tuya panels look identical but run Linux and cannot run Panel Assistant. Retailers sell both under the same listings. The Linux ones are commonly labelled `TPP01-Z` or Smatek `P6EL`, with a Rockchip RK3308 and 256 MB RAM.

## Hardware

Smatek lists these parts; other brands may differ.

- 4-inch, 480 × 480 in-wall screen
- 1 GB RAM and 8 GB storage
- 2.4 GHz Wi-Fi, Bluetooth Low Energy (BLE) and a Tuya Zigbee gateway
- Two **microphones** and a 1 W **speaker**; voice is untested

Sources: [Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/), [Tuya](https://pages.tuya.com/iot/Touch-Control-Panel).

## Also sold as

- [Zemismart](https://www.zemismart.com/products/t6e): 4-inch EU panel, Tuya or Alexa edition.
- Avatto: one T6E has [PX30 and Android 8.1](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf). Another T6E, the [Smart Control Panel S](https://avattoeg.com/product/smart-control-panel-s/), runs Linux on an RK3308B-S.
- MOES: 4-inch Android T6E, from a [retailer listing](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

## Panel Assistant profile

Use Panel Assistant 1.1 or newer. It recognises these panels and applies one of two experimental profiles, unverified on real panels:

- `smatek-t6e-s6e`: Smatek T6E and the related [S6E](/hardware/panels/smatek/s6e/)
- `sznaner-px30`: Sznaner 86M 4-inch, FX 6.8-inch and F7 7-inch

They do not control the relays or Zigbee radio.

**Wrong profile:** releases before 1.1 can give a T6E or S6E the Sonoff NSPanel Pro name and settings. Version 1.1 still does if the product version begins with `s6_android_` or eWeLink software is installed. Reports: [panel with replaced firmware, possibly an S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [T6E owner](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

**WebView:** current Home Assistant dashboards need a newer `com.android.webview` than the panel ships with. The newest it can take is Chromium 138. [Updating it](/hardware/guides/update-the-webview/) is unconfirmed on this panel.

**HTTPS:** a Let's Encrypt certificate must chain to `ISRG Root X1`, because the firmware lacks `ISRG Root X2`. [Fix a certificate error](/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

## Reported wiring

| Part           | S6E                                | Sznaner 86M, FX and F7              |
| -------------- | ---------------------------------- | ----------------------------------- |
| Zigbee radio   | `/dev/ttyS5`                       | `/dev/ttyS3`                        |
| Relays         | `gpio114` and `gpio115` (optional) | `/proc/vendor/relay_{first..forth}` |
| Climate sensor | CHT8305 on `twi.1` (optional)      | Not recorded                        |

On the S6E, `/oem/ember-host/bin/*` and `ty_launcher` must be stopped before other software can use the Zigbee radio.

From firmware analysis and owner reports: [Zigbee serial](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [gateway directory](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [S6E relays](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [T6E firmware comparison](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
