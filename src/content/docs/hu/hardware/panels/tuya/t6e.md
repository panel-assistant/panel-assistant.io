---
title: Tuya T6E
description: A 4 hüvelykes androidos T6E hardveradatai, kereskedelmi változatai és a Panel Assistant-profil korlátai.
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 hüvelyk, 480 × 480
support: Teszteletlen
sold_as:
  - brand: Smatek
    name: T6E
    note: Android 8.1, Tuya Zigbee-vel
  - brand: Zemismart
    name: T6E
    note: 4 hüvelykes EU-panel
  - brand: Avatto
    name: T6E
    note: PX30-as Android-változat
  - brand: MOES
    name: T6E
    note: 4 hüvelykes Android-változat
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Vásárlás előtt ellenőrizd, hogy a hirdetésben **Rockchip PX30** és **Android 8.1** szerepel-e. A Panel Assistant működését még egyetlen T6E-n sem ellenőriztük.

Egyes 4 hüvelykes Tuya panelek ugyanúgy néznek ki, de Linux fut rajtuk, így nem tudják futtatni a Panel Assistantot. A kereskedők mindkét változatot ugyanabban a hirdetésben kínálják. A linuxos változatok jelölése általában `TPP01-Z` vagy Smatek `P6EL`, és Rockchip RK3308 processzorral, valamint 256 MB RAM-mal rendelkeznek.

<a id="hardware"></a>

## Hardver

A Smatek az alábbi alkatrészeket adja meg. Más márkáknál ezek eltérhetnek.

- 4 hüvelykes, 480 × 480-as, falba építhető kijelző
- 1 GB RAM és 8 GB tárhely
- 2,4 GHz-es Wi-Fi, Bluetooth Low Energy (BLE) és Tuya Zigbee-átjáró
- Két **mikrofon** és egy 1 W-os **hangszóró**. A hangfunkciókat még nem teszteltük.

Források: [Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/), [Tuya](https://pages.tuya.com/iot/Touch-Control-Panel).

<a id="also-sold-as"></a>

## További kereskedelmi változatok

- [Zemismart](https://www.zemismart.com/products/t6e): 4 hüvelykes EU-panel, Tuya vagy Alexa kiadásban.
- Avatto: az egyik T6E [PX30 processzorral és Android 8.1-gyel](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf) készül. Egy másik T6E-n, a [Smart Control Panel S](https://avattoeg.com/product/smart-control-panel-s/) modellen Linux fut RK3308B-S processzoron.
- MOES: 4 hüvelykes androidos T6E egy [kereskedő hirdetése](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548) szerint.

<a id="panel-assistant-profile"></a>

## Panel Assistant-profil

Használd a Panel Assistant 1.1-es vagy újabb verzióját. Ez felismeri ezeket a paneleket, és az alábbi két kísérleti profil egyikét alkalmazza. A profilokat valódi paneleken még nem ellenőriztük:

- `smatek-t6e-s6e`: Smatek T6E és a rokon [S6E](/hu/hardware/panels/smatek/s6e/)
- `sznaner-px30`: Sznaner 86M (4 hüvelyk), FX (6,8 hüvelyk) és F7 (7 hüvelyk)

Egyik profil sem vezérli a reléket vagy a Zigbee-rádiót.

**Téves profil:** az 1.1 előtti kiadásokban a T6E vagy az S6E a Sonoff NSPanel Pro nevét és beállításait kaphatja. Az 1.1-es verzióban is ez történik, ha a termékverzió `s6_android_` előtaggal kezdődik, vagy eWeLink szoftver van telepítve. Beszámolók: [panel cserélt firmware-rel, esetleg S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [egy T6E-tulajdonos beszámolója](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

**WebView:** a jelenlegi Home Assistant-irányítópultokhoz a `com.android.webview` gyárilag telepített verziójánál újabb kell. A panelen használható legújabb verzió a Chromium 138. Ezen a panelen még nem ellenőriztük, hogy [a frissítés](/hu/hardware/guides/update-the-webview/) működik-e.

**HTTPS:** a Let's Encrypt tanúsítványláncának az `ISRG Root X1` gyökértanúsítványhoz kell vezetnie, mert a firmware-ből hiányzik az `ISRG Root X2`. [Tanúsítványhiba javítása](/hu/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="reported-wiring"></a>

## Bekötés a beszámolók alapján

| Alkatrész     | S6E                                   | Sznaner 86M, FX és F7               |
| ------------- | ------------------------------------- | ----------------------------------- |
| Zigbee-rádió  | `/dev/ttyS5`                          | `/dev/ttyS3`                        |
| Relék         | `gpio114` és `gpio115` (opcionális)   | `/proc/vendor/relay_{first..forth}` |
| Klímaérzékelő | CHT8305 a `twi.1` buszon (opcionális) | Nincs adat                          |

Az S6E-n le kell állítani a `/oem/ember-host/bin/*` és a `ty_launcher` folyamatokat, mielőtt más szoftver használhatná a Zigbee-rádiót.

A firmware elemzése és tulajdonosi beszámolók alapján: [a Zigbee soros portja](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [az átjáró könyvtára](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [az S6E reléi](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [a T6E firmware-verzióinak összehasonlítása](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
