---
title: Shelly Wall Display X2
description: A Shelly Wall Display X2 műszaki adatai. Pegasus kódnevű, 6,9 hüvelykes SC7731E panel Android 8.1-gyel.
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6,9 hüvelyk, 1440 × 720
support: Teszteletlen
root: Ezen a modellen nem igazolt
webview_ships_with: 'Nem ismert'
webview_can_reach: 'Nem ismert. Ezen a modellen nincs igazolt mód a WebView-szolgáltató frissítésére.'
released: '2025-01 (becsült)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Ebből a modellből még nem teszteltünk készüléket.** Kérdezd meg a Shellytől, hogyan kapcsolhatod be az USB-hibakeresést a modelleden a jelenlegi firmware-rel. Ha bekapcsoltad, használd az [USB-s telepítőt](/hu/install/install-over-usb/) USB-adatkábellel.

<a id="initial-debugging-access"></a>

## A hibakeresési hozzáférés első beállítása

[Az X2i feloldási eljárását](/hu/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) csak az X2i-n igazolták. Az X2-n nem igazolt, hogy számítógép nélkül, hálózati ADB-n keresztül, az 5555-ös TCP-porton is lehet telepíteni.

<a id="panel-profile"></a>

## Panelprofil

A panelalkalmazás 1.0.10-es verziójától az X2 saját profilt kapott, amely a Shelly firmware-én alapul, de valódi panelen még nem ellenőriztük. Az alkalmazás az alábbi kódnév vagy modellszám alapján választja ki a profilt. Ha a panel csak az alaplap nevét (`e500_7731e`) jelenti, a közös régi Shelly-profilt kapja.

<a id="specifications"></a>

## Műszaki adatok

|                 |                                                                                                                                                                   |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modellszám      | SAWD-2A1XX10EU1                                                                                                                                                   |
| Kódnév          | Pegasus                                                                                                                                                           |
| Eszközazonosító | e500_7731e_32u_o                                                                                                                                                  |
| SoC             | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                                                          |
| Kijelző         | **1440×720**, 6,9 hüvelyk                                                                                                                                         |
| Android         | 8.1                                                                                                                                                               |
| ABI             | armeabi-v7a                                                                                                                                                       |
| Hang            | A dokumentáció szerint **mikrofon** és 0,8 W-os **hangszóró**. A hangfunkciókat nem teszteltük.                                                                   |
| Érzékelők       | A dokumentáció szerint hőmérséklet-, páratartalom-, környezetifény- és közelségérzékelő. Nem ellenőriztük, hogy az alkalmazások ki tudják-e olvasni az adataikat. |
| Relé            | 1 kimenet. Lásd a [relé vezérlését](/hu/hardware/panels/shelly/#built-in-sensors-and-relay).                                                                      |
| Rootjog         | Nem igazolt                                                                                                                                                       |
| Firmware-ág     | **WallDisplay** (régi)                                                                                                                                            |
| Megjelenés      | 2025. január (becslés)                                                                                                                                            |

Firmware-frissítések és hozzáférés: [Wall Display család](/hu/hardware/panels/shelly/).

<a id="source"></a>

## Forrás

- [Shelly X2 tudásbázis](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)
- [A Shelly CES 2025 sajtóoldala](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)
