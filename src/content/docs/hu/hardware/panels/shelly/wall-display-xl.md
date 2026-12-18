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
released: '2025-09 (becslés)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

:::danger[Maradj a 2.8.5-ös vagy korábbi firmware-nél]
**Ne frissítsd a Shelly Wall Display XL panelt a 2.8.6-os vagy 2.8.7-es firmware-re, amíg a kompatibilitásukat nem igazolták.** A 2.8.6-os firmware megszünteti az eszköztulajdonosi zárolás modellfüggő kivételét, és az `ACTION_PREFERRED_ACTIVITY_CHANGED` eseményt figyelő mechanizmust vezet be. Valahányszor fut a Stargate fő tevékenysége vagy megváltozik a HOME alkalmazás, a figyelő mechanizmus feltétel nélkül visszaállítja a Shelly Stargate alkalmazásindítóját tartósan előnyben részesített HOME alkalmazásként. A 2.8.7-es firmware megtartja ezt a zárolást. A 2.8.6-os firmware eltávolítja az **Összes frissítés eltávolítása** menüpontot is. Lásd a [termékcsalád firmware-figyelmeztetését](/hu/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**A tulajdonosok diagnosztikát és nyers bemeneti eseménynaplókat küldtek [az XL támogatási hibajegyébe](https://github.com/panel-assistant/android/issues/165).** Ezek igazolják az alábbi hardverazonosítókat és bemeneti kódokat. A Panel Assistant gombkezelését, a közelségre ébresztést és a relékapcsolást még XL-en kell ellenőrizni. Lásd a [Wall Display család áttekintő oldalát](/hu/hardware/panels/shelly/) a forrásokért és a teljes sorozatra érvényes OTA-frissítési eljárásért, a hozzáférési lehetőségekért és a biztonsági tudnivalókért.
:::

A Wall Display XL, a firmware-ben **Blake**, 10,1 hüvelykes panel Rockchip RK3566 (Cortex-A55) rendszerchippel és Android 11-gyel. A [Shelly Wall Display család](/hu/hardware/panels/shelly/) legnagyobb és legtöbbet tudó modellje. Az [X1i](/hu/hardware/panels/shelly/wall-display-x1i/), az [X2i](/hu/hardware/panels/shelly/wall-display-x2i/), a Maverick és a Dayna mellett az újabb **WallDisplayV2** (arm64-v8a) OTA-ághoz tartozik. Eléri a beépített AppStore-t.

<a id="initial-debugging-access"></a>

## A hibakeresési hozzáférés első beállítása

**Számítógép nélküli hálózati ADB az 5555-ös TCP-porton: ezen a modellen nem igazolt.** Az USB-hibakeresés első bekapcsolását és a gyártói menü feloldását sem ellenőriztük ezen a modellen. [Az X2i-eljárást](/hu/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) csak az X2i-n igazolták. A közös firmware önmagában nem igazolja, hogy ezen a modellen is működik. A modelledhez és firmware-edhez megfelelő eljárást a Shellytől kérd. Az [USB-s telepítőt](/hu/install/install-over-usb/) csak akkor használd, ha működik az USB-hibakeresés és van USB-adatkapcsolat. A rootjogot támogató build önmagában nem engedélyezi a hibakeresést.

<a id="also-sold-as"></a>

## Más elnevezések

Shelly Wall Display XL, firmware-kódnév Blake.

|            |                                                                                                                                                                                                                                                                                                                                                                            |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | Rockchip **RK3566**, Cortex-A55                                                                                                                                                                                                                                                                                                                                            |
| Kijelző    | 10,1 hüvelyk                                                                                                                                                                                                                                                                                                                                                               |
| Android    | 11                                                                                                                                                                                                                                                                                                                                                                         |
| ABI        | arm64-v8a                                                                                                                                                                                                                                                                                                                                                                  |
| Érzékelők  | A tulajdonosi diagnosztika androidos fényérzékelőt és ébresztésre alkalmas közelségérzékelőt sorol fel. A `gpio_keys` mozgáseseményeihez még fizikai közel–távol ellenőrzés kell.                                                                                                                                                                                          |
| Relé       | 1 kimenet                                                                                                                                                                                                                                                                                                                                                                  |
| Rootjog    | Ezen a modellen nem igazolt. Az újabb OTA nem közöl buildtípust. Egy gyári 2.5.4 firmware-rel tesztelt [Wall Display X2i-n](/hu/hardware/panels/shelly/wall-display-x2i/) a Beállítások alkalmazásból bekapcsolhatók a fejlesztői beállítások és az USB-hibakeresés. Az adb ezután csatlakozik, továbbra is rootjog nélkül. Ezen a modellen még nem ellenőrizték ugyanezt. |
| Megjelenés | Kb. 2025. szeptember (becslés). A Shelly 2025. szeptember 10. körül vezette be az XL-t Európában. [Notebookcheck, 2025. szeptember](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html)                                                                                                                                       |

:::caution
Az XL beépített Home Assistant-böngészőjében megjelenítési és elrendezési hibák jelentkeztek a Home Assistant frontend 2025.12-es és egy 2026.1-es előzetes kiadásával. Lásd a [home-assistant/frontend#28755](https://github.com/home-assistant/frontend/issues/28755) és a `#28746` hibajegyet, valamint a Core kompatibilitásáról a [home-assistant/core#162665](https://github.com/home-assistant/core/issues/162665) hibajegyet. Ugyanezen az eszközön a rendszer WebView-ját használó alkalmazás helyesen jelenítette meg az oldalt, ami a beépített böngésző saját WebView-jára szűkítette a hibát.
:::

<a id="owner-reported-hardware"></a>

## Tulajdonosok által jelentett hardveradatok

[A tulajdonosi diagnosztika és a bemeneti eseménynaplók](https://github.com/panel-assistant/android/issues/165) az XL-t **Shelly Blake** néven azonosítják, 1280×800 képpontos kijelzővel, Android 11-gyel és a jelentett firmware-en Google WebView 131.0.6778.105-tel. A bemeneti eszközöket a nevük alapján azonosítjuk, mert az `event` sorszámok indításonként vagy modellenként változhatnak.

| Bemeneti eszköz | Jelentett események | Igazolt adatok                                                                                                                          |
| --------------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `adc-keys`      | `KEY_F1`–`KEY_F4`   | Négy előlapi gomb, felülről lefelé.                                                                                                     |
| `rk805 pwrkey`  | `KEY_F10`           | A képernyő be- és kikapcsológombja.                                                                                                     |
| `gpio_keys`     | `KEY_F5`, `KEY_F6`  | Mozgásesemények. A napló alapján az F5 a közeli, az F6 a távoli állapotot jelentheti. Ezt még jelölt fizikai próbával kell ellenőrizni. |

**Az XL saját gomb- és közelségérzékelési támogatása a panelalkalmazás 1.0.1-es verziójától érhető el.** Az alkalmazás a fenti neveket használja a bemeneti eszközök azonosítására. Ha az Android kisegítő lehetőségek szolgáltatása be van kapcsolva, azon keresztül hagyományos alkalmazásként is kezelheti az eseményeket. Az F5/F6 külön közelségérzékelési eseményként szerepel, az irányítópult nem kap belőle gombnyomást.

A nyers Linux-bemeneti események önmagukban nem igazolják, hogy az Android ugyanezeket a gombkódokat továbbítja a Panel Assistant kisegítő lehetőségek szolgáltatásának. A gombműveletek vagy a közelségre ébresztés igazolásához ezt a root nélküli útvonalat a készüléken kell rögzíteni. Az [X2i-nek](/hu/hardware/panels/shelly/wall-display-x2i/) nincsenek fizikai gombjai, ezért az XL gombjainak működése azon nem ellenőrizhető.

Az Android érzékelőszolgáltatása hagyományos fényérzékelőt és ébresztésre alkalmas közelségérzékelőt sorol fel. Egyikhez sem kell engedély. A tulajdonosi naplóban vannak aktív fénymérések, de kalibrált közelségértékeket és ébresztési működést nem igazol. Az X2i `/sys/class/st_psensor/psensor_value` nyers érzékelőfájlja ezen az XL-en hiányzott.

A diagnosztikai export a `/sys/class/strelay/relay1` fájlt is felsorolja. A Panel Assistant 1.1-ben az XL profilja ezen a fájlon keresztül, fordított polaritással kínálja az egyetlen relé vezérlését. A `0` beírása bekapcsolja a relét. A relé csak akkor jelenik meg, ha a panelalkalmazás rootjog nélkül tudja olvasni és írni a fájlt. A relé kimeneti kapcsai nem működnek, amíg a panel USB-ről kap áramot. XL-en még nem igazoltuk, hogy a fájl írása kapcsolja a relét. Az X2i-n méréssel igazolt, rootjog nélküli vezérlés annak a modellnek a hardverére és firmware-ére vonatkozik.

Az eredeti magas CPU-terhelés okát a tulajdonos feltárta. Az irányítópult négy kamerát jelenített meg. Üres irányítópulttal a négy magon együttesen kb. **360% üresjárat maradt a lehetséges 400%-ból**. A beszámoló nem igazol CPU-terhelési hibát a Panel Assistantban.

Az újabb Shelly-profil alapértékei [az X2i firmware-én megfigyelt viselkedésből](/hu/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) indulnak ki, beleértve a képernyő teljes kikapcsolását rootjog nélkül, valamint a Vissza és a Kezdőképernyő műveletet a Legutóbbi appok nélkül. Az XL saját kezelőszerveit ettől függetlenül fizikai készüléken kell ellenőrizni. Ezen a modellen nem igazolt, hogy a Panel Assistant rootjog vagy emelt jogosultságú segéd nélkül újra tudja indítani a panelt.

A hozzáférési lehetőségek részletes indoklása, az OTA-frissítés végpontjai (`WallDisplayV2` ág) és a firmware-verziók előzményei a [Wall Display család áttekintő oldalán](/hu/hardware/panels/shelly/) olvashatók.

<a id="source"></a>

## Forrás

[Shelly Wall Display XL tudásbázis](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl).
