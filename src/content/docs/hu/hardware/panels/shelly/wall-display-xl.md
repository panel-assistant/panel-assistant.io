---
title: Shelly Wall Display XL
description: A Shelly Wall Display XL műszaki adatai. Blake kódnevű, 10,1 hüvelykes RK3566 panel Android 11-gyel.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10,1 hüvelyk
support: Teszteletlen
root: Ezen a modellen nem igazolt
webview_ships_with: 'Google WebView 131.0.6778.105 a beszámolóban szereplő firmware-en'
webview_can_reach: 'Nem ismert. A telepített WebView aláírója és a frissítés módja nincs ellenőrizve.'
released: '2025-09 (becsült)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Maradj a 2.8.5-ös vagy korábbi firmware-nél]
**Egyelőre ne frissíts a 2.8.6-os vagy újabb firmware-re.** A 2.8.6-os és a 2.8.7-es verzió a választott kezdőképernyődet a Shelly sajátjára cseréli. Ez minden alkalommal megtörténik, amikor a Shelly alkalmazása fut, vagy megváltozik a kezdőképernyő-alkalmazás.

A Shelly Beállítások menüjében nem tudod visszavonni a frissítést, mert az **Összes frissítés eltávolítása** menüpont megszűnt. Lásd a [firmware-rel kapcsolatos figyelmeztetést](/hu/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## A Panel Assistant telepítése

<a id="initial-debugging-access"></a>

### A hibakeresési hozzáférés első beállítása

A telepítéshez USB-hibakeresés kell. Az XL-en még nem igazolták, hogyan lehet bekapcsolni. Azt sem igazolták, hogy számítógép nélkül használható a hálózati ADB az 5555-ös TCP-porton.

1. Kérdezd meg a Shellytől, hogyan kapcsolhatod be az USB-hibakeresést a modelleden a jelenlegi firmware-rel. A kisebb Shelly panelhez, az [X2i-hez leírt eljárást](/hu/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) csak azon a modellen igazolták.
2. Ha az USB-hibakeresés már működik USB-adatkapcsolaton keresztül, használd az [USB-s telepítőt](/hu/install/install-over-usb/).

<a id="what-to-expect"></a>

## Mire számíthatsz?

Az XL-en még senki sem igazolta a gombműveletek, a közelségre ébresztés vagy a relékapcsolás működését.

- **Gombok és közelségre ébresztés:** a panelalkalmazás az 1.0.1-es verziótól támogatja ezeket. Ehhez a [kisegítő lehetőségek szolgáltatása](/hu/install/installing-ha-paneld/#on-the-panel) kell, amelyet az alkalmazás induláskor bekapcsol.
- **Relé (a beépített kapcsoló):** a panelalkalmazás 1.1-es verziója kell hozzá. Az alkalmazás csak akkor kínálja fel a relé vezérlését, ha rootjog nélkül tudja olvasni és írni a relé fájlját. A relé nem működik, amíg a panel USB-ről kap áramot.
- **Képernyő:** [az X2i-n végzett vizsgálatok](/hu/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) szerint a képernyő rootjog nélkül teljesen kikapcsolható, és van Vissza és Kezdőképernyő gomb, de nincs Legutóbbi appok gomb. Az XL-en ezeket még nem ellenőrizték.
- **Újraindítás:** nem igazolt, hogy a Panel Assistant rootjog vagy emelt jogosultságú segéd nélkül újra tudja indítani a panelt.
- **A Shelly beépített Home Assistant-böngészője:** [megjelenítési hibák](https://github.com/home-assistant/frontend/issues/28755) jelentkeztek a Home Assistant frontend 2025.12-es és egy 2026.1-es előzetes kiadásával. A rendszer WebView-ját használó alkalmazás helyesen jelenítette meg az oldalt.

<a id="specifications"></a>

## Műszaki adatok

[Shelly tudásbázis](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)

|             |                                                                                                                                         |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| SoC         | Rockchip **RK3566**, Cortex-A55                                                                                                         |
| Kijelző     | 10,1 hüvelyk, 1280×800                                                                                                                  |
| Android     | 11                                                                                                                                      |
| ABI         | arm64-v8a                                                                                                                               |
| WebView     | Google WebView 131.0.6778.105 a beszámolóban szereplő firmware-en                                                                       |
| Firmware-ág | **WallDisplayV2**, beépített AppStore-ral                                                                                               |
| Hang        | A dokumentáció szerint **négy mikrofon** és két 2 W-os **hangszóró**. Beszédtesztről nincs feljegyzés.                                  |
| Érzékelők   | Fényérzékelő és ébresztésre alkalmas közelségérzékelő                                                                                   |
| Relé        | 1 kimenet                                                                                                                               |
| Rootjog     | Nem igazolt                                                                                                                             |
| Megjelenés  | [Európában 2025. szeptember 10. körül](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html) |

<a id="owner-reported-hardware"></a>

## Tulajdonosok által jelentett hardveradatok

Az adatok [a tulajdonosi diagnosztikából és a bemeneti eseménynaplókból](https://github.com/panel-assistant/android/issues/165) származnak. A panel **Shelly Blake** néven azonosítja magát.

| Bemeneti eszköz | Jelentett események | Igazolt adatok                                                               |
| --------------- | ------------------- | ---------------------------------------------------------------------------- |
| `adc-keys`      | `KEY_F1`–`KEY_F4`   | Négy előlapi gomb, felülről lefelé                                           |
| `rk805 pwrkey`  | `KEY_F10`           | A képernyő be- és kikapcsológombja                                           |
| `gpio_keys`     | `KEY_F5`, `KEY_F6`  | Mozgásesemények. Feltehetően az F5 a közeli, az F6 a távoli állapotot jelzi. |

- **Fényérzékelő:** engedély nélkül is ad mérési értékeket.
- **Közelségérzékelő:** szerepel a listán, nem kell hozzá engedély. A kalibrált mérési értékeket és az ébresztés működését még nem igazolták.
- **A nyers közelségadatok fájlja:** a `/sys/class/st_psensor/psensor_value` hiányzott.
- **A relé fájlja:** `/sys/class/strelay/relay1`, fordított logikával (a `0` kapcsolja be).
