---
title: Shelly Wall Display (eredeti)
description: Az eredeti Shelly Wall Display műszaki adatai. Stargate kódnevű, 4 hüvelykes MT6580 panel Android 7-tel.
vendor: Shelly
model: Wall Display (eredeti)
soc: MT6580
android: '7.0'
screen: 4 hüvelyk, 480 × 480
support: Vizsgálat alatt
root: A rootjog nem igazolt. Az OTA userdebug alapbuildet jelöl
webview_ships_with: 'A gyári verzió nem ismert'
webview_can_reach: 'Chromium 119.0.6045.194 a Shelly hivatalos WebView ZIP-csomagjából. Ez az Android 7 által támogatott legmagasabb főverzió.'
released: '2023-09 (becslés)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (eredeti)
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Csak kutatási adatok állnak rendelkezésre, élő készüléket még nem teszteltünk.** Lásd a [Wall Display család áttekintő oldalát](/hu/hardware/panels/shelly/) a forrásokért és a teljes sorozatra érvényes OTA-frissítési eljárásért, a hozzáférési lehetőségekért és a biztonsági tudnivalókért.
:::

:::caution
**Android 7.0-val érkezik**, amely régebbi a Panel Assistant által támogatott legkorábbi Android-verziónál.
:::

Az eredeti Wall Display, a firmware-ben **Stargate**, a [Shelly Wall Display család](/hu/hardware/panels/shelly/) belépőmodellje. Négy hüvelykes, 480×480 képpontos panel MediaTek MT6580 rendszerchippel és Android 7-tel. Az [X2-vel](/hu/hardware/panels/shelly/wall-display-x2/) együtt a régi **WallDisplay** (armeabi-v7a) OTA-ághoz tartozik.

<a id="initial-debugging-access"></a>

## A hibakeresési hozzáférés első beállítása

**Számítógép nélküli hálózati ADB az 5555-ös TCP-porton: ezen a modellen nem igazolt.** Az USB-hibakeresés első bekapcsolását és a gyártói menü feloldását sem ellenőriztük ezen a modellen. [Az X2i-eljárást](/hu/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) csak az X2i-n igazolták. A közös firmware önmagában nem igazolja, hogy ezen a modellen is működik. A modelledhez és firmware-edhez megfelelő eljárást a Shellytől kérd. A hibakeresési hozzáférés sem tenné telepíthetővé a Panel Assistantot. Az Android 7.0 régebbi az alkalmazás által támogatott legkorábbi verziónál, ezért ezen a modellen egyik telepítési mód sem használható.

<a id="also-sold-as"></a>

## Más elnevezések

Shelly Wall Display, SAWD-0A1XX10EU1, firmware-kódnév Stargate, eszközazonosító k400_mt6580_32_n.

|            |                                                                                                                                                                                                                                                        |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC        | MediaTek **MT6580**                                                                                                                                                                                                                                    |
| Kijelző    | **480×480 képpontos, négyzetes**, 4 hüvelyk                                                                                                                                                                                                            |
| Android    | 7.0                                                                                                                                                                                                                                                    |
| ABI        | armeabi-v7a                                                                                                                                                                                                                                            |
| Érzékelők  | A dokumentáció szerint hőmérséklet-, páratartalom- és környezetifény-érzékelő. Az Android API-n keresztüli elérhetőség nincs ellenőrizve.                                                                                                              |
| Relé       | 1 kimenet                                                                                                                                                                                                                                              |
| WebView    | A szokásos OTA-csomag nem tartalmazza. A Shelly külön ZIP-csomagot tesz közzé, amely a `com.google.android.webview` **119.0.6045.194** verzióját telepíti.                                                                                             |
| Rootjog    | Ezen a modellen nem igazolt. Az OTA-csomag `userdebug` alapbuildet jelöl (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), így az `adb root` működhet, **ha** létrejön az adb-kapcsolat. Ezt készüléken még nem erősítették meg.         |
| Megjelenés | Kb. 2023. szeptember (becslés). A Shelly először a 2023. szeptemberi berlini IFA-n mutatta be a Wall Displayt. [Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/) |

A hozzáférési lehetőségek részletes indoklása, az OTA-frissítés végpontjai (`WallDisplay` ág) és a firmware-verziók előzményei a [Wall Display család áttekintő oldalán](/hu/hardware/panels/shelly/) olvashatók.

<a id="source"></a>

## Forrás

[Shelly Wall Display tudásbázis](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
