---
title: SMT97T
description: Az Electron SMT97T egy 9,7 hüvelykes, Rockchip rk3566 alapú fali panel két relével és az alkalmazásból közvetlenül vezérelhető RGB LED-del. A ZX-SMT97 buildazonosító alapján ismerhető fel.
vendor: Electron (ELC)
model: SMT97T
soc: Rockchip RK3566
android: '13'
screen: 9,7 hüvelyk
support: Csak tulajdonosi beszámoló
root: Nem igazolt
webview_ships_with: 'Nem igazolt'
webview_can_reach: 'Nem igazolt'
sold_as:
  - brand: ELC
    name: 'SMT97T'
evidence: [owners]
sidebar:
  label: SMT97T
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Kérdezd meg a forgalmazótól, hogyan kapcsolhatod be az USB-hibakeresést a panel pontos firmware-verzióján. Kérj megerősítést arról, hogy a panelen van adatátvitelre alkalmas USB-port. A töltőport nem feltétlenül alkalmas adatátvitelre.

Ha elérhető az USB-hibakeresés, használd az [USB-telepítőt](/hu/install/install-over-usb/) egy számítógéppel és egy USB-adatkábellel.

Ehhez a panelhez a panelalkalmazás 1.0.5-ös vagy újabb verziója szükséges. A `zx-smt97` profil az 1.0.5-ös verzióban jelent meg.

A 9,7 hüvelykes **Electron** (ELC) panel alábbi adatai [egy tulajdonos hardverbeszámolójából](https://github.com/panel-assistant/ha-integration/issues/37) származnak.

<a id="initial-debugging-access"></a>

## A hibakeresés első bekapcsolása

- **Hálózati ADB az 5555-ös TCP-porton számítógép nélkül:** nem igazolt. Egyelőre nem ismert rá módszer.
- **Az USB-hibakeresés első bekapcsolásának menete:** nem igazolt. Kérdezd meg a forgalmazótól.
- **Roothozzáférés:** nem igazolt. A rootjog ellenőrzéséhez már működő ADB-kapcsolat kell.

<a id="what-the-owner-reported"></a>

## A tulajdonos tapasztalatai

|                              |                                                                                                            |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------- |
| A profil egyezési feltételei | Modell és eszköz `rk3566_t`, firmware `ZX-SMT97-R128V1.2A-GG-9.7-J4.62-20250106`                           |
| SoC                          | Rockchip rk3566                                                                                            |
| Android                      | 13 (API 33), `userdebug` build, SELinux megengedő módban                                                   |
| Irányítópult                 | Álló tájolással működik, az élő kameraképet mutató kártyával együtt.                                       |
| Fényerő és alvó mód          | Mindkettő vezérelhető a Home Assistantból. A bekapcsológombról még nincs visszajelzés a Home Assistantban. |
| RGB LED                      | A színek beállítása és az effektek is működnek.                                                            |
| Fényérzékelő                 | Csak nagy lépésekben változó értékeket jelez.                                                              |
| Közelségérzékelés            | Nincs mért érték. Kézmozdulattal nem ébreszthető a panel.                                                  |
| Hangszóró és mikrofon        | Működnek, a készüléken felismert ébresztőszóval együtt.                                                    |
| Relék                        | **Két** relé a `/dev/gpio_control` eszközön, GPIO 4 (1. relé) és GPIO 5 (2. relé).                         |

Az [SMT156](/hu/hardware/panels/electron/smt156/) ugyanazt a modell- és eszközazonosítót jelenti. Az SMT97T esetében a firmware neve (`ro.build.display.id`) `ZX-SMT97` előtaggal kezdődik.

<a id="relays"></a>

## Relék

A panelalkalmazás az 1.0.5-ös verziótól rootjog és segédprogram nélkül kapcsolja mindkét relét. Ezt még senki sem erősítette meg Panel Assistantot futtató SMT97T panelen. A relék csak akkor jelennek meg a Home Assistantban, ha elérhető a gyártó `/dev/gpio_control` reléinterfésze.

Kérjük, [írd meg nekünk](https://github.com/panel-assistant/android/issues/new/choose), hogy mindkét relé kapcsolható-e, és mindkettő visszajelzi-e az állapotát.
