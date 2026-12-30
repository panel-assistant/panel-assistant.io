---
title: Shelly Wall Display X1i
description: A Shelly Wall Display X1i műszaki adatai. Cally kódnevű, 4 hüvelykes RK3326-S panel Android 11-gyel.
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 hüvelyk, 720 × 720
support: Teszteletlen
root: Ezen a modellen nem igazolt
webview_ships_with: 'Nem ismert'
webview_can_reach: 'Nem ismert. Ezen a modellen nincs igazolt mód a WebView-szolgáltató frissítésére.'
released: '2026-07 (becsült)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Maradj a 2.8.5-ös vagy korábbi firmware-nél]
**Egyelőre ne frissíts a 2.8.6-os vagy újabb firmware-re.**

A 2.8.6-os és a 2.8.7-es verzió a Panel Assistant helyére a Shelly kezdőképernyőjét állítja be. Ez minden alkalommal megtörténik, amikor elindul a Shelly alkalmazásindítója vagy megváltozik a kezdőképernyő alkalmazása. Ezek a verziók az **Összes frissítés eltávolítása** menüpontot is eltávolítják, így a Shelly beállításaiból nem tudsz visszatérni a korábbi verzióra.

Lásd az [Aktuális firmware és kompatibilitás](/hu/hardware/panels/shelly/#current-firmware-and-compatibility) részt.
:::

**Ebből a modellből még nem teszteltünk készüléket.**

<a id="initial-debugging-access"></a>

## A hibakeresési hozzáférés első beállítása

Az X1i-n még nem ellenőriztük, hogyan kapcsolható be az USB-hibakeresés.

1. Kérdezd meg a Shellytől, hogyan kapcsolhatod be az USB-hibakeresést a modelleden a jelenlegi firmware-rel. [Az X2i feloldási eljárását](/hu/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) csak az X2i-n igazolták.
2. Ha már működik az USB-hibakeresés és az USB-adatkapcsolat, használd az [USB-s telepítőt](/hu/install/install-over-usb/).

**Számítógép nélküli hálózati ADB az 5555-ös TCP-porton: ezen a modellen nem igazolt.**

<a id="what-to-expect"></a>

## Mire számíthatsz?

A panelalkalmazás 1.0.10-es verziójától az X1i saját profilt kapott, amely az [X2i](/hu/hardware/panels/shelly/wall-display-x2i/) profilján alapul. Az alábbiak egyikét sem igazoltuk még X1i-n:

- A képernyő rootjog nélkül teljesen kikapcsolható.
- A Vissza és a Kezdőképernyő gomb működik. Nincs Legutóbbi appok gomb.
- Legfeljebb két relé (kapcsolt kimenet) érhető el, ha az alkalmazás rootjog nélkül tudja olvasni és írni a relék fájljait. Ellenkező esetben használd a [Home Assistant Shelly-integrációját](/hu/hardware/panels/shelly/#built-in-sensors-and-relay).

<a id="hardware"></a>

## Hardver

|                 |                                                                                                                                                                                   |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Firmware-kódnév | **Cally**                                                                                                                                                                         |
| SoC             | Rockchip **RK3326-S**, Cortex-A35                                                                                                                                                 |
| Kijelző         | **720×720 képpontos, négyzetes**, 4 hüvelyk                                                                                                                                       |
| Android         | 11                                                                                                                                                                                |
| ABI             | arm64-v8a                                                                                                                                                                         |
| Firmware-ág     | **WallDisplayV2**, beépített AppStore-ral                                                                                                                                         |
| Hang            | A dokumentáció szerint **mikrofon** és 1 W-os **hangszóró**. A beszédfunkciókat nem teszteltük.                                                                                   |
| Érzékelők       | A dokumentáció szerint környezetifény- és közelségérzékelő. Nem ellenőriztük, hogy az alkalmazások ki tudják-e olvasni az adataikat. Hőmérséklet- és páratartalom-érzékelő nincs. |
| Relé            | Cserélhető talp: alapfelszereltségként 1 kimenetes, opcionálisan 2 kimenetes                                                                                                      |
| Rootjog         | Nem igazolt                                                                                                                                                                       |

<a id="source"></a>

## Forrás

[Shelly Wall Display X1i tudásbázis](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
