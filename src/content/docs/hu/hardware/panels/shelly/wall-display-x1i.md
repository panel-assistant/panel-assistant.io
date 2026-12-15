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
released: '2026-07 (becslés)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

:::danger[Maradj a 2.8.5-ös vagy korábbi firmware-nél]
**Ne frissítsd a Shelly Wall Display X1i panelt a 2.8.6-os vagy 2.8.7-es firmware-re, amíg a kompatibilitásukat nem igazolták.** A 2.8.6-os firmware megszünteti az eszköztulajdonosi zárolás modellfüggő kivételét, és az `ACTION_PREFERRED_ACTIVITY_CHANGED` eseményt figyelő mechanizmust vezet be. Valahányszor fut a Stargate fő tevékenysége vagy megváltozik a HOME alkalmazás, a figyelő mechanizmus feltétel nélkül visszaállítja a Shelly Stargate alkalmazásindítóját tartósan előnyben részesített HOME alkalmazásként. A 2.8.7-es firmware megtartja ezt a zárolást. A 2.8.6-os firmware eltávolítja az **Összes frissítés eltávolítása** menüpontot is. Lásd a [termékcsalád firmware-figyelmeztetését](/hu/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Ebből a modellből még nem teszteltünk készüléket.** Lásd a [Wall Display család áttekintő oldalát](/hu/hardware/panels/shelly/) a forrásokért és a teljes sorozatra érvényes OTA-frissítési eljárásért, a hozzáférési lehetőségekért és a biztonsági tudnivalókért.
:::

A Wall Display X1i, a firmware-ben **Cally**, 4 hüvelykes, 720×720 képpontos panel Rockchip RK3326-S (Cortex-A35) rendszerchippel és Android 11-gyel. Az [X2i](/hu/hardware/panels/shelly/wall-display-x2i/), az [XL](/hu/hardware/panels/shelly/wall-display-xl/), a Maverick és a Dayna mellett az újabb **WallDisplayV2** (arm64-v8a) OTA-ághoz tartozik. Eléri a beépített AppStore-t.

<a id="initial-debugging-access"></a>

## A hibakeresési hozzáférés első beállítása

**Számítógép nélküli hálózati ADB az 5555-ös TCP-porton: ezen a modellen nem igazolt.** Az USB-hibakeresés első bekapcsolását és a gyártói menü feloldását sem ellenőriztük ezen a modellen. [Az X2i-eljárást](/hu/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) csak az X2i-n igazolták. A közös firmware önmagában nem igazolja, hogy ezen a modellen is működik. A modelledhez és firmware-edhez megfelelő eljárást a Shellytől kérd. Az [USB-s telepítőt](/hu/install/install-over-usb/) csak akkor használd, ha működik az USB-hibakeresés és van USB-adatkapcsolat. A rootjogot támogató build önmagában nem engedélyezi a hibakeresést.

<a id="also-sold-as"></a>

## Más elnevezések

Shelly Wall Display X1i, firmware-kódnév Cally.

|            |                                                                                                                                                                                                                                                                                                                                                                            |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | Rockchip **RK3326-S**, Cortex-A35                                                                                                                                                                                                                                                                                                                                          |
| Kijelző    | **720×720 képpontos, négyzetes**, 4 hüvelyk                                                                                                                                                                                                                                                                                                                                |
| Android    | 11                                                                                                                                                                                                                                                                                                                                                                         |
| ABI        | arm64-v8a                                                                                                                                                                                                                                                                                                                                                                  |
| Érzékelők  | A dokumentáció szerint környezetifény- és közelségérzékelő. Hőmérséklet- és páratartalom-érzékelő nincs. Az Android API-n keresztüli elérhetőség nincs ellenőrizve.                                                                                                                                                                                                        |
| Relé       | Cserélhető talp, alapból egy kimenettel, opcionálisan kétkimenetes talppal.                                                                                                                                                                                                                                                                                                |
| Rootjog    | Ezen a modellen nem igazolt. Az újabb OTA nem közöl buildtípust. Egy gyári 2.5.4 firmware-rel tesztelt [Wall Display X2i-n](/hu/hardware/panels/shelly/wall-display-x2i/) a Beállítások alkalmazásból bekapcsolhatók a fejlesztői beállítások és az USB-hibakeresés. Az adb ezután csatlakozik, továbbra is rootjog nélkül. Ezen a modellen még nem ellenőrizték ugyanezt. |
| Megjelenés | Kb. 2026. július (becslés). A Shelly 2026. július 15-én jelentette be az X1i-t. [TechBuzz Ireland, 2026. július](https://techbuzzireland.com/2026/07/15/shelly-expands-its-smart-home-portfolio-with-wall-display-x1i-and-blu-motion-zb/)                                                                                                                                  |

A Panel Assistant 1.0-tól az X1i a közös Shelly-profilt használja, amely az [X2i-n](/hu/hardware/panels/shelly/wall-display-x2i/) megfigyelt firmware-viselkedésből indul ki: az X2i képernyője rootjog nélkül teljesen kikapcsolható, és elérhető rajta a Vissza és a Kezdőképernyő művelet a Legutóbbi appok nélkül. Az X1i saját érzékelőit a Panel Assistant induláskor ellenőrzi a panelen. Az X1i működését még nem igazoltuk, ezért szívesen fogadunk tulajdonosi beszámolót. Lásd [az X2i-n mért eredmények jelentőségét a többi modellre nézve](/hu/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line).

A hozzáférési lehetőségek részletes indoklása, az OTA-frissítés végpontjai (`WallDisplayV2` ág) és a firmware-verziók előzményei a [Wall Display család áttekintő oldalán](/hu/hardware/panels/shelly/) olvashatók.

<a id="source"></a>

## Forrás

[Shelly Wall Display X1i tudásbázis](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
