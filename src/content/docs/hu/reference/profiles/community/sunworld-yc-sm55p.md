---
title: Sunworld YC-SM55P
description: Hogyan válassz profilt a Portworld P76S01 alaplapot használó 5,5 hüvelykes Sunworld YC-SM55P panelhez, és mit kell még ellenőrizni.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

A panelen nyisd meg a **Beállítások → A táblagépről** menüpontot, és nézd meg a **Buildszám** értékét. Ha `P76S01-` előtaggal kezdődik, az 1.0.10-es vagy újabb panelalkalmazás felismeri a panelt, és nincs szükség importálásra. A mellékelt `sunworld-p76s01` profil az YC-SM55P és a 8 hüvelykes YC-SM08P modellhez is használható.

Az alábbi közösségi profilt kézzel kell importálni, és a projekt még nem ellenőrizte. Egy tulajdonos beszámolóján és a GitHub [#129](https://github.com/panel-assistant/android/issues/129) hibajegyében közzétett gyártói firmware-rendszerképen alapul.

<a id="try-the-community-profile"></a>

## A közösségi profil kipróbálása

Először a mellékelt profilt próbáld ki. Importálás előtt ellenőrizd, hogy a paneled az 5,5 hüvelykes YC-SM55P. A közösségi profil más P76S01 panelre is illeszkedhet.

1. Töltsd le a verziódhoz tartozó fájlt:
   - 1.1-es panelalkalmazás: [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
   - 1.0-s panelalkalmazás: [`0.1.0` revízió](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
2. Legyen valaki a panelnél, aki látja és meg tudja érinteni. Kövesd [a közösségi profil kipróbálásának lépéseit](/hu/reference/profiles/community/#trying-a-community-profile-safely).
3. Amikor a panelalkalmazás visszatér, ellenőrizd, hogy az `Unofficial Sunworld YC-SM55P (P76S01)` profil kipróbált revíziója fut.
4. Ellenőrizd a fényerőt, a képernyő kikapcsolását és az érintéses ébresztést a panel felületéről és a Home Assistantból is.
5. Ellenőrizd a hangerőgombokat, a hanglejátszást és a mikrofont, ha van.
6. Mielőtt felügyelet nélkül hagyod a panelt, próbáld ki az előző profil visszaállítását.
   - 1.0-s panelalkalmazás: használd a **Profil** lapon a **Visszaállítás** lehetőséget, ha elérhető.
   - Panel Assistant 1.1 az 1.1-es panelalkalmazással: keresd meg a panelt a **Paneljeid** alatt. Válaszd az **Automatikus** lehetőséget vagy a korábban használt profilt.

<a id="motion-sensor"></a>

## Mozgásérzékelő

A Panel Assistant 1.1-ben a mellékelt profil olvassa a mozgásérzékelő bemenetét. A közösségi profil nem. Az élő mérési adatok egy YC-SM08P készülékről származnak.

A képernyő elalvásának időzítéséről lásd [A képernyő elaltatása](/hu/manage/adaptive-proximity/#screen-sleep) című részt.

A Portworld `com.portworld.humansensor` alkalmazása is vezérelheti a képernyőt. A `persist.sys.humansensor.switch=true` beállítással 30 másodperccel a mozgás megszűnése után elaltatja a képernyőt. Ha a Panel Assistant vezérli a képernyőt, hagyd ezt a tulajdonságot `false` értéken, vagy tiltsd le az alkalmazást.

<a id="hardware-not-confirmed"></a>

## Még ellenőrizendő hardver

A tulajdonos szerint a panelben nincs kamera vagy közelségérzékelő. A gyártói firmware felsorolja az alábbi alkatrészeket, de a beépítésüket nem igazolták, és a közösségi profilban sem szerepelnek:

- AHT20 hőmérséklet- és páratartalom-érzékelő
- EM3071x fény- és közelségérzékelő
- GC2145 kamera

<a id="panel-facts"></a>

## A panel adatai

|                                        |                                                                                                                                        |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| A közösségi profil egyezési feltételei | `rk3576s_u` modell, `rk3576s_u` eszköz és `1.0.0` termékverzió                                                                         |
| Alaplap                                | Portworld YC-P76S01                                                                                                                    |
| Változatok                             | 5,5 hüvelykes `YC-SM55P` (`P76S01-…-55P-…`) és 8 hüvelykes `YC-SM08P` (`P76S01-…-SM08P-…`)                                             |
| Az YC-SM08P egyéb kereskedelmi nevei   | Wiren Board „Wall panel 8 inches Portworld”, ALLNET „Touch Display Tablet 8 Zoll” és herry-24 „Android Panel 8 Zoll POR-Serie”         |
| SoC                                    | Rockchip RK3576S, négy Cortex-A72 és négy Cortex-A53 mag                                                                               |
| Android                                | Android 14 (API 34), userdebug, kizárólag `arm64-v8a`                                                                                  |
| WebView                                | Csak `com.google.android.webview`                                                                                                      |
| Jelentett firmware                     | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                      |
| Vizsgált gyártói rendszerkép           | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                          |
| Kijelző                                | 720×1280, 5,5 hüvelyk; a beszámolóban szereplő panelen a logikai képpontsűrűség 240 dpi                                                |
| RAM és tárhely                         | A beszámolóban szereplő panelen 3,8 GB / 62,5 GB                                                                                       |
| Root                                   | A tulajdonos által telepített Magisk; a beszámoló szerint aktív volt az alkalmazásból elérhető `su` és a ha-paneld root segédprogramja |
| Érintés és gombok                      | CHSC kapacitív érintés és szabványos Android-hangerőgombok                                                                             |
| Mozgásérzékelő bemenete                | `/sys/ex_ctl/human`: `"0"` = van mozgás, `"1"` = nincs mozgás. A nyers értékek végén `\n\0` áll; mindkét karaktert távolítsd el        |
| LED                                    | A panelen nincs RGB LED                                                                                                                |
| Képernyő kikapcsolása                  | Közösségi profil: `brightness-zero`. A PWM-háttérvilágítás igazolt, a panel tápellátásának kikapcsolását nem tesztelték                |

Az eredményeid beküldéséhez kövesd a [Mit rögzíts?](/hu/reference/profiles/testing/#what-to-record) rész útmutatását.
