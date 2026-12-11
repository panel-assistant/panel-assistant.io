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
released: '2025-01 (becslés)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Ebből a modellből még nem teszteltünk készüléket.** A Panel Assistant a beépített régi Shelly-profilhoz rendeli, amelyet még egyetlen X2-n sem futtattunk. Lásd a [Wall Display család áttekintő oldalát](/hu/hardware/panels/shelly/) a forrásokért és a teljes sorozatra érvényes OTA-frissítési eljárásért, a hozzáférési lehetőségekért és a biztonsági tudnivalókért.
:::

A Wall Display X2, a firmware-ben **Pegasus**, 6,9 hüvelykes, 1440×720 képpontos panel Spreadtrum/UNISOC SC7731E (Cortex-A7) rendszerchippel és Android 8.1-gyel. Az [eredeti modellel](/hu/hardware/panels/shelly/wall-display/) együtt a régi **WallDisplay** (armeabi-v7a) OTA-ághoz tartozik.

<a id="initial-debugging-access"></a>

## A hibakeresési hozzáférés első beállítása

**Számítógép nélküli hálózati ADB az 5555-ös TCP-porton: ezen a modellen nem igazolt.** Az USB-hibakeresés első bekapcsolását és a gyártói menü feloldását sem ellenőriztük ezen a modellen. [Az X2i-eljárást](/hu/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) csak az X2i-n igazolták. A közös firmware önmagában nem igazolja, hogy ezen a modellen is működik. A modelledhez és firmware-edhez megfelelő eljárást a Shellytől kérd. Az [USB-s telepítőt](/hu/install/install-over-usb/) csak akkor használd, ha működik az USB-hibakeresés és van USB-adatkapcsolat. A rootjogot támogató build önmagában nem engedélyezi a hibakeresést.

<a id="also-sold-as"></a>

## Más elnevezések

Shelly Wall Display X2, SAWD-2A1XX10EU1, firmware-kódnév Pegasus, eszközazonosító e500_7731e_32u_o.

|            |                                                                                                                                                                                                                                                     |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                                                                                                                                            |
| Kijelző    | **1440×720 képpontos**, 6,9 hüvelyk                                                                                                                                                                                                                 |
| Android    | 8.1                                                                                                                                                                                                                                                 |
| ABI        | armeabi-v7a                                                                                                                                                                                                                                         |
| Érzékelők  | A dokumentáció szerint hőmérséklet-, páratartalom-, környezetifény- és közelségérzékelő. Az Android API-n keresztüli elérhetőség nincs ellenőrizve.                                                                                                 |
| Relé       | 1 kimenet                                                                                                                                                                                                                                           |
| Rootjog    | Ezen a modellen nem igazolt. Kifejezetten ehhez a modellhez az OTA buildtípusa sem ismert.                                                                                                                                                          |
| Megjelenés | Kb. 2025. január (becslés). A Shelly a Gen4 sorozattal együtt jelentette be a CES 2025-ön. [A Shelly CES 2025 sajtóoldala](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025) |

A hozzáférési lehetőségek részletes indoklása, az OTA-frissítés végpontjai (`WallDisplay` ág) és a firmware-verziók előzményei a [Wall Display család áttekintő oldalán](/hu/hardware/panels/shelly/) olvashatók.

<a id="source"></a>

## Forrás

[Shelly Wall Display X2 tudásbázis](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2).
