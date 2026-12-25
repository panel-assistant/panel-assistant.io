---
title: Lenovo ThinkSmart View (LineageOS)
description: A közösségi profil beállítása LineageOS 15.1 (Android 8.1) rendszerre átállított Lenovo ThinkSmart View készüléken.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Importáld ezt a közösségi profilt, hogy a Home Assistant teljesen ki tudja kapcsolni a képernyőt, majd újra be tudja kapcsolni. Nulla fényerőnél a képernyő még láthatóan világít. A profil csak olyan ThinkSmart View készüléken használható, amelyen már LineageOS 15.1 (Android 8.1) fut, a Lenovo gyári firmware-ével nem.

A projekt még nem ellenőrizte ezt a profilt, és a panelalkalmazás soha nem választja ki automatikusan. Egy közreműködő [beszámolt róla](https://github.com/panel-assistant/android/issues/130), és [megerősítette](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655), hogy a Home Assistant csökkenteni tudja a fényerőt, teljesen ki tudja kapcsolni a panel képernyőjét, majd fel tudja ébreszteni a panelt. A próbát a [Hardveradatok](#hardware-details) részben megadott firmware-rel végezte.

<a id="first-activation"></a>

## Első aktiválás

Maradj végig a panel előtt.

1. Távolíts el minden PIN-kódot, feloldási mintát vagy jelszót, és később se állíts be ilyet. Ha bármelyik be van állítva, a **Képernyő** kapcsoló kikapcsolása csak a fényerőt csökkenti, mert ébredéskor a panel a zárolási képernyőn ragadhat.
2. A panelalkalmazás 1.1.0-rc1 vagy újabb verziójához töltsd le a [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) fájlt. A panelalkalmazás 1.0-s verziójához a [korábbi `0.3.0` tervezetet](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) töltsd le, amely nem ellenőrzi, hogy LineageOS fut-e a készüléken.
3. A [közösségi profilokhoz megadott lépéseket](/hu/reference/profiles/community/#trying-a-community-profile-safely) követve importáld, ellenőrizd, majd aktiváld a fájlt.
4. Az újraindítás után ellenőrizd, hogy az aktív profil az `Unofficial Lenovo ThinkSmart View (LineageOS)`, és nem a Generic. A fényerő csökkentése csak akkor működik, ha a panelalkalmazás megkapta [**A rendszerbeállítások módosítása** engedélyt](/hu/home-assistant/repairs/#panel-permissions).
5. Kapcsold ki a **Képernyő** kapcsolót a Home Assistantban, és ellenőrizd, hogy a panel teljesen alvó állapotba kerül. Érintésre nem szabad felébrednie.
6. Kapcsold be a **Képernyő** kapcsolót, és ellenőrizd, hogy az irányítópult zárolási képernyő nélkül visszatér. Ha a képernyő kikapcsolva marad, nyomd meg bármelyik hangerőgombot.
7. Ellenőrizd, hogy a környezeti fény- és közelségérzékelő értékei reagálnak-e a környezet tényleges változásaira.
8. Mielőtt felügyelet nélkül hagynád a panelt, próbáld ki, hogyan állhatsz vissza az előző profilra. Ez a közösségi profilokhoz megadott eljárás utolsó lépése.

<a id="which-firmware-matches"></a>

## Melyik firmware felel meg a profilnak?

A hivatkozott profil a panelalkalmazás 1.1-es vagy újabb verziójához készült, és a `lenovo starview` / `starfire` azonosítókhoz csak akkor illeszkedik, ha a `ro.lineage.device=starfire` beállítás érvényes. A Lenovo gyári firmware-e soha nem felel meg a profilnak. A panelalkalmazás 1.0-s verziójához készült korábbi `0.3.0` tervezet ezt nem ellenőrzi.

A telepített rendszerverzió ellenőrzéséhez futtasd az `adb shell getprop ro.lineage.device` parancsot. A parancsnak a `starfire` értéket kell kiírnia.

<a id="hardware-details"></a>

## Hardveradatok

|                                  |                                                                                                                                                                                                          |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Android-azonosítók               | Modell: `lenovo starview`, eszköz: `starfire`                                                                                                                                                            |
| SoC                              | Qualcomm Snapdragon 624 / MSM8953, nyolc Cortex-A53 mag (kizárólag 32 bites `armeabi-v7a` felhasználói környezet)                                                                                        |
| Android                          | LineageOS 15.1 (Android 8.1, API 27), userdebug, a SELinux megengedő módban fut                                                                                                                          |
| A beszámolóban szereplő firmware | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                  |
| Kijelző                          | 1280×800, 8,0 hüvelyk (`ro.sf.lcd_density=260`), körülbelül 189 ppi                                                                                                                                      |
| RAM és tárhely                   | A beszámoló szerinti panelen 1,8 GB / 7,8 GB                                                                                                                                                             |
| Root                             | A beszámoló szerint az alkalmazások számára elérhető `su` és a ha-paneld root segédprogramja is aktív volt                                                                                               |
| Érzékelők                        | Környezeti fény és közelség, eszközspecifikus kalibráció és küszöbértékek nélkül. A tényleges változásokra adott reakciót nem igazolták                                                                  |
| LED                              | Egyik LED sem támogatott                                                                                                                                                                                 |
| Képernyő kikapcsolása            | `keyevent`: a `KEYCODE_SLEEP` ténylegesen alvó állapotba kapcsolja az Androidot. A `brightness-zero` (nulla fényerő) mellett a képernyő még láthatóan világít                                            |
| Ébresztés                        | A Home Assistanttal vagy bármelyik hangerőgombbal. Érintéssel vagy önmagában a `KEYCODE_WAKEUP` paranccsal nem működik                                                                                   |
| Kamera és mikrofon               | A Lenovo mindkettőt feltünteti, de a működésüket itt nem igazolták, és a profilban sem szerepelnek. A **Kamera** és a **Hangasszisztens** beállítás alapértelmezés szerint ki van kapcsolva, ha elérhető |
