---
title: Sunworld YC-SM55P
description: A közösségi profil alapjául szolgáló megfigyelések egy közreműködő 5,5 hüvelykes Sunworld YC-SM55P készülékéről a Portworld P76S01 alaplapon.
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::caution
Ez a közösségi profil csak importálással használható. Egy közreműködő diagnosztikai beszámolóján és a GitHub [#129](https://github.com/panel-assistant/android/issues/129) hibajegyében átadott gyártói firmware-rendszerképen alapul. A projekt nem mellékeli, nem választja ki automatikusan és nem validálta.
:::

A jelentett panelt 5,5 hüvelykes Sunworld YC-SM55P néven árulják, és Portworld YC-P76S01 alaplapot használ. Android 14-et futtat Rockchip RK3576S processzoron, tulajdonosa Magiskkel biztosított rajta rootjogot. A beküldött gyártói rendszerkép megerősíti az alaplap, a kijelző, az érintés és a gombok hardverét anélkül, hogy kizárólag a futó Android-rendszerre támaszkodnánk.

|                              |                                                                                                                                                |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| A profil egyezési feltételei | `rk3576s_u` modell, `rk3576s_u` eszköz és `1.0.0` termékverzió                                                                                 |
| SoC                          | Rockchip RK3576S, négy Cortex-A72 és négy Cortex-A53 mag                                                                                       |
| Android                      | Android 14 (API 34), userdebug                                                                                                                 |
| Jelentett firmware           | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                              |
| Vizsgált gyártói rendszerkép | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                  |
| Kijelző                      | 720×1280, 5,5 hüvelyk; a jelentett panelen logikai 240 dpi                                                                                     |
| RAM és tárhely               | A jelentett panelen 3,8 GB / 62,5 GB                                                                                                           |
| Root                         | A tulajdonos által telepített Magisk; a beszámolóban aktív volt az alkalmazásból elérhető Android-féle `su` és a ha-paneld root segédprogramja |
| Érintés és gombok            | CHSC kapacitív érintés és szabványos Android-hangerőgombok                                                                                     |
| LED                          | Nincs panel-RGB-LED. A firmware eMMC-aktivitási LED-je nem felhasználói panelfény, és érintetlen marad.                                        |
| Képernyő kikapcsolása        | `brightness-zero`; a PWM-háttérvilágítás igazolt, de a kijelző tápellátását ténylegesen lekapcsoló eljárást nem tesztelték                     |

<span id="why-it-is-import-only"></span>

## Miért csak importálással használható?

A firmware `rk3576s_u` néven azonosítja magát, `1.0.0` termékverzióval. Ezek általános Rockchip-buildértékek, nem egyedi kereskedelmi termékazonosítók, ezért a profil mellékelése azzal a kockázattal járna, hogy másik P76S01 panelen is kiválasztódik. A kézi importálás a tulajdonosnál hagyja a választást, aki ellenőrizheti az előtte lévő terméket.

A profil szándékosan nem deklarál fizikai kijelzősűrűséget. A kereskedői oldal 5,5 hüvelykes képátlót ad meg, de a firmware panelméretei inkább általános alaplapadatnak tűnnek, nem a késztermék megbízható mérésének.

<span id="hardware-still-to-confirm"></span>

## Még ellenőrizendő hardver

A gyártói rendszerkép eszközfa-bejegyzéseket tartalmaz AHT20 hőmérséklet- és páratartalom-érzékelőhöz, EM3071x fény- és közelségérzékelőhöz, valamint GC2145 kamerához. Egyező bejegyzések a futó rendszer I2C-buszain is megjelennek, de egy eszközfa-csomópont nem bizonyítja, hogy az alkatrész be van építve, az Android elérhetővé teszi, vagy a ha-paneld használni tudja. A bejelentő szerint a késztermékben nincs kamera vagy közelségérzékelő, ezért ez a tervezet egyik választható eszközt sem deklarálja.

A firmware Portworld automatikus indítási és emberérzékelő segédprogramokat is tartalmaz. Ez a revízió nem tiltja le őket, mert céljukat és az adott termékre gyakorolt hatásukat még nem ellenőrizték.

<span id="first-activation"></span>

## Első aktiválás

A telepített verziódhoz tartozó [közösségi katalógus eljárását](/hu/reference/profiles/community/) követve ellenőrizd és próbáld ki a [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) profilt. Legyen valaki a panelnél, aki látja és meg tudja érinteni. Amikor a panelalkalmazás visszatér:

1. Ellenőrizd, hogy a futó profil az `Unofficial Sunworld YC-SM55P (P76S01)`, azzal a revízióval, amelyet kipróbáltál. Ellenőrizd, hogy az alkalmazás nem állította vissza az előző profilt.
2. Ellenőrizd a fényerőt, a képernyő kikapcsolását és az érintéses ébresztést a panel felületéről és a Home Assistantból is.
3. Ellenőrizd a hangerőgombokat, a hanglejátszást és a mikrofont, ha a kereskedelmi készülék tartalmaz ilyet.
4. Rögzítsd, hogy fizikailag elérhető-e környezeti fény-, közelség-, hőmérséklet-, páratartalom- vagy kameraadat. Az I2C-busz eszközbejegyzése nem igazolja a beépítettséget.
5. Amíg valaki még a panelnél van, ellenőrizd és teszteld a helyreállítást, mielőtt felügyelet nélkül támaszkodnál a profilra. A kiadott 1.0-s panelalkalmazásban használd a **<span lang="en">Profile</span>** lapon a **<span lang="en">Rollback</span>** lehetőséget, ha elérhető. Kompatibilis panelalkalmazással használt Panel Assistant 1.1 fejlesztői buildekben válaszd a tesztpanelt a **Paneleszközök** alatt, és ellenőrizd a **Helyreállítás** lehetőséget. Központi hozzárendelés vagy alapértelmezettprofil-szabályzat felülírhatja vagy megakadályozhatja a helyreállítást.

Csak akkor adj firmware-buildet a `tested_firmware` listához, ha az adott builden a pontos revíziót tesztelted és az eredményt rögzítetted. Választható eszközt csak akkor deklarálj, ha működő készüléken végzett teszt igazolja a beépítettségét és használhatóságát.
