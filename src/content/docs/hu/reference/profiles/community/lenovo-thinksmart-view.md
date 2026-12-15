---
title: Lenovo ThinkSmart View (LineageOS)
description: A közösségi profil alapjául szolgáló megfigyelések egy közreműködő LineageOS 15.1 (Android 8.1)-re átállított Lenovo ThinkSmart View készülékéről.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
Ez a közösségi profil csak importálással használható. Egy közreműködő diagnosztikai beszámolóján és a készülék mellett végzett képernyőtesztjein alapul, lásd a GitHub [#130](https://github.com/panel-assistant/android/issues/130) hibajegyét. A beszámoló a közösségi LineageOS 15.1 (Android 8.1)-re átállított Lenovo ThinkSmart View készülékre vonatkozik. A Lenovo gyári firmware-ére nem érvényes. Az alkalmazás nem mellékeli és nem választja ki automatikusan ezt a profilt. A projekt nem validálta.
:::

A beszámolóban szereplő Lenovo ThinkSmart View Android-azonosítói `lenovo starview` és `starfire`. A készüléken közösségi LineageOS 15.1 (Android 8.1) rendszerkép fut rootjoggal. A Generic profil **A rendszerbeállítások módosítása** (**Modify system settings**) engedély megadása után csökkenteni tudja a fényerőt. A kijelző az Android nulla fényerejénél is láthatóan világít, mert ez a firmware nem tesz elérhetővé Linux háttérvilágítási osztályba tartozó eszközt. A panel mellett végzett próba igazolta, hogy a `KEYCODE_SLEEP` teljesen alvó állapotba kapcsolja az Androidot.

|                              |                                                                                                                                                                                                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A profil egyezési feltételei | A hivatkozott `0.3.0` tervezetben a modell `lenovo starview` és az eszköz `starfire`; a profil `0.4.0` revíziója (az 1.1.0+ panelalkalmazáshoz) a `ro.lineage.device=starfire` feltételt is megköveteli, így a gyári Lenovo firmware soha nem felel meg |
| SoC                          | Qualcomm Snapdragon 624 / MSM8953, nyolc Cortex-A53 mag (kizárólag 32 bites `armeabi-v7a` felhasználói környezet)                                                                                                                                       |
| Android                      | LineageOS 15.1 (Android 8.1, API 27), userdebug, megengedő SELinux                                                                                                                                                                                      |
| Jelentett firmware           | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                                                                 |
| Kijelző                      | 1280×800, 8,0 hüvelyk (`ro.sf.lcd_density=260`), körülbelül 189 ppi                                                                                                                                                                                     |
| RAM és tárhely               | A beszámoló szerinti panelen 1,8 GB / 7,8 GB.                                                                                                                                                                                                           |
| Root                         | A beszámoló szerint működött az alkalmazásból elérhető, Android-féle `su` és a ha-paneld root segédprogramja.                                                                                                                                           |
| Érzékelők                    | Az exportált profiltervezetben szerepel az Android környezeti fény- és közelségérzékelője. A Lenovo mindkettőt feltünteti a termék adatlapján.                                                                                                          |
| LED                          | Nincs támogatott RGB LED a panelen. A diagnosztikai beszámoló Linux LED-bejegyzései közül egyik sincs a felhasználó számára vezérelhető fényként megadva.                                                                                               |
| Képernyő kikapcsolása        | `keyevent`. A próba igazolta, hogy a `KEYCODE_SLEEP` ténylegesen alvó állapotba kapcsolja az Androidot.                                                                                                                                                 |

<a id="screen-and-wake-behaviour"></a>

## A képernyő kikapcsolása és ébresztése

A [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) profil a képernyő kikapcsolását `brightness-zero` módról `keyevent` módra állítja. Így a Home Assistant **Képernyő** (**Screen**) kapcsolója az Android alvó módját kéri a még látható legkisebb fényerő beállítása helyett. A hivatkozott `0.3.0` tervezet a `lenovo starview` / `starfire` azonosítókhoz illeszkedik LineageOS-tulajdonság ellenőrzése nélkül; a profil `0.4.0` revíziója (az 1.1.0+ panelalkalmazáshoz) hozzáadja a `ro.lineage.device=starfire` feltételt, így a gyári Lenovo firmware soha nem felel meg.

A hardverteszt szerint érintésre nem ébred fel az alvó panel, bármelyik fizikai hangerőgomb viszont felébreszti. A profil használatával a közreműködő azt is igazolta, hogy a Home Assistant csökkenteni tudja a fényerőt, teljesen ki tudja kapcsolni a panel képernyőjét, majd újra fel tudja ébreszteni a panelt ([#130](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655)). A közvetlen `KEYCODE_WAKEUP` parancs ezen a firmware-en nem ébresztette fel a panelt. A ha-paneld keyevent ébresztési eljárása nem csak erre a parancsra támaszkodik. Rövid időre külön jogosultságot nem igénylő ébrenléti zárolást (wakelock) is kér.

Ne állíts be PIN-kódot, feloldási mintát vagy jelszót. Védett panelen a keyevent eljárás csak csökkenti a fényerőt, és nem kapcsol alvó módba. A hitelesítési képernyőre ébredő falipanel ugyanis elérhetetlenné válhat.

<a id="sensors-and-other-hardware"></a>

## Érzékelők és egyéb hardverelemek

Az eszköz exportált profiltervezetében az Android környezeti fény- és közelségérzékelőjének megfigyelései is szerepeltek. A Lenovo termékadatlapja ugyanezeket az érzékelőket sorolja fel. A profil ezért a szabványos Android-érzékelőillesztőt használja, eszközspecifikus küszöbök vagy kalibráció nélkül. Aktiválás után ellenőrizd, hogy mindkét érték követi-e a tényleges változásokat.

A Lenovo a ThinkSmart View konfigurációihoz kamerát és mikrofont is felsorol. Ezen a közösségi firmware-en egyik rögzítési mód működését sem igazolták, így a profil ebben a verzióban mindkettőt letiltva hagyja. A diagnosztikai beszámoló GPIO- és Linux LED-neveihez a profil szintén nem nyúl, mert nem igazoltak olyan támogatott LED-vezérlést, amely a felhasználó számára elérhető lenne.

<a id="first-activation"></a>

## Első aktiválás

A [közösségi katalógus eljárását](/hu/reference/profiles/community/) követve importáld a [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) (a hivatkozott `0.3.0` tervezetből hiányzik a `ro.lineage.device=starfire` feltétel, amelyet az 1.1.0+ panelalkalmazáshoz készült profil `0.4.0` revíziója ad hozzá) fájlt, ellenőrizd, majd aktiváld, miközben valaki a panel előtt áll. Az újraindítás után végezd el az alábbi próbákat.

1. Ellenőrizd, hogy az aktív profil az `Unofficial Lenovo ThinkSmart View (LineageOS)`, és a panel nem állt vissza a Generic profilra.
2. Kapcsold ki a **Képernyő** kapcsolót a Home Assistantban, és ellenőrizd, hogy az Android teljesen alvó állapotba kerül.
3. Kapcsold be a **Képernyő** kapcsolót a Home Assistantban, és ellenőrizd, hogy az irányítópult zárolási képernyő nélkül visszatér. Ha nem sikerül, a panel fizikai hangerőgombjával ébreszd fel.
4. Ellenőrizd, hogy az érintés önmagában nem ébreszti fel a panelt, ahogyan az eredeti hardvertesztnél sem.
5. Ellenőrizd, hogy a környezeti fény- és közelségérzékelő értékei reagálnak a környezet tényleges változásaira.
6. Amíg még van valaki a panelnél, próbáld ki a közösségi útmutatóban ismertetett helyreállítási eljárást, mielőtt felügyelet nélkül használnád a profilt.

A közreműködő beszámolója a 2. és a 3. lépést fedi le a jelentett firmware-en. Ezt rögzíti a `tested_firmware` mező.
