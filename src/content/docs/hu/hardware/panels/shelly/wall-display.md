---
title: Shelly Wall Display (eredeti)
description: Az eredeti Shelly Wall Display műszaki adatai. Stargate kódnevű, 4 hüvelykes MT6580 panel Android 7-tel.
vendor: Shelly
model: Wall Display (eredeti)
soc: MT6580
android: '7.0'
screen: 4 hüvelyk, 480 × 480
support: Vizsgálat alatt
root: A rootjog nem igazolt. Az alapbuild userdebug típusú, de ezt készüléken még nem ellenőrizték
webview_ships_with: 'A gyári verzió nem ismert'
webview_can_reach: 'Chromium 119.0.6045.194 a Shelly hivatalos WebView ZIP-csomagjából. Ez az Android 7 által támogatott legmagasabb főverzió.'
released: '2023-09 (becsült)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (eredeti)
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**A Panel Assistant nem telepíthető erre a modellre.** A rajta futó Android 7.0 régebbi a minimálisan szükséges Android 8.0-nál. A 2.3.0-s vagy újabb firmware-rel továbbra is használhatod a Shelly [beépített Home Assistant-böngészőjét](/hu/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware).

Ebből a modellből még egyetlen készüléket sem teszteltünk. A firmware-t és a frissítéseket a [Wall Display család áttekintő oldalán](/hu/hardware/panels/shelly/) találod.

<a id="initial-debugging-access"></a>

## A hibakeresési hozzáférés első beállítása

Ezen a modellen még nincs igazolt módszer az USB-hibakeresés bekapcsolására. Az sem igazolt, hogy a hálózati ADB számítógép nélkül használható az 5555-ös TCP-porton.

[Az X2i-eljárást](/hu/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) csak az X2i-n igazolták. A közös firmware önmagában nem igazolja, hogy ezen a modellen is működik. Kérd a Shellytől a készüléked típusának és firmware-verziójának megfelelő eljárást.

<a id="specification"></a>

## Műszaki adatok

|                             |                                                                                                                                                                                                                                                |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modell                      | SAWD-0A1XX10EU1                                                                                                                                                                                                                                |
| Firmware                    | Kódnév **Stargate**, eszközazonosító `k400_mt6580_32_n`, az [X2-vel](/hu/hardware/panels/shelly/wall-display-x2/) közös régi **WallDisplay** OTA-ág                                                                                            |
| SoC                         | MediaTek **MT6580**                                                                                                                                                                                                                            |
| Kijelző                     | **480×480 képpontos, négyzetes**, 4 hüvelyk                                                                                                                                                                                                    |
| Android                     | 7.0                                                                                                                                                                                                                                            |
| ABI                         | armeabi-v7a                                                                                                                                                                                                                                    |
| Hang                        | Nem igazolt, hogy van-e benne **mikrofon** vagy **hangszóró**                                                                                                                                                                                  |
| Érzékelők                   | A dokumentáció szerint a készülék méri a hőmérsékletet, a páratartalmat és a környezeti fényt. Nem ellenőrizték, hogy ezek az adatok elérhetők-e az Android API-n keresztül.                                                                   |
| Relé                        | 1 kimenet                                                                                                                                                                                                                                      |
| WebView (böngészőmotor)     | A szokásos OTA-csomag nem tartalmazza. [A Shelly külön ZIP-csomagja](/hu/hardware/panels/shelly/#webview) a `com.google.android.webview` **119.0.6045.194** verzióját telepíti, amely az Android 7-hez elérhető legújabb verzió.               |
| Rootjog (teljes hozzáférés) | Ezen a modellen nem igazolt. Az OTA-csomag `userdebug` alapbuildet jelöl (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), így az `adb root` működhet, **ha** létrejön az adb-kapcsolat. Ezt készüléken még nem erősítették meg. |
| Megjelenés                  | 2023. szeptember (becslés). Abban a hónapban mutatták be először a berlini IFA-n ([Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/))                     |

<a id="source"></a>

## Forrás

[Shelly Wall Display tudásbázis](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
