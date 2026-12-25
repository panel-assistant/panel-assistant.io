---
title: Lenovo ThinkSmart View
description: A Lenovo ThinkSmart View hardveradatai és egy tulajdonos beszámolója arról, hogy mi működik a készüléken LineageOS 15.1 (Android 8.1) alatt.
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 hüvelyk, 1280×800
android: '8.1'
support: A közösség tesztelte
root: Gyári Lenovo firmware-en nincs (Teams vagy Zoom kiadás). A tulajdonos által telepített LineageOS 15.1 userdebug rootjogot és hálózati ADB-t biztosít
webview_ships_with: 'Elavult AOSP System WebView a LineageOS 15.1-en (Android 8.1)'
webview_can_reach: 'Android 8.1-en legfeljebb Chromium 138 (com.android.webview, kizárólag 32 bites armeabi-v7a)'
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
requires_custom_os: true
ownerReports:
  - schemaVersion: 1
    id: android-130-generic
    source: https://github.com/panel-assistant/android/issues/130
    observed: '2026-08-29'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: A tulajdonos szerint a képernyő kikapcsolásán kívül minden működött. Az érintéses vezérlés működését külön nem igazolták.
      - behavior: brightness
        outcome: works
        notes: A fényerő csökkentése a rendszerbeállítások módosításához szükséges engedély megadása után működött.
      - behavior: sleep-wake
        outcome: fails
        notes: A Generic profillal az irányítópult nulla fényerőnél is láthatóan világított. Ezen a firmware-en nincs olyan háttérvilágítás-vezérlés, amely kikapcsolná a kijelzőt.
    limitations:
      - A panelen a Lenovo gyári firmware-e helyett közösségi LineageOS 15.1 (Android 8.1) rendszerkép fut rootjoggal. A készülék feloldása és a firmware cseréje kívül esik a Panel Assistant támogatási körén.
  - schemaVersion: 1
    id: android-130-community-profile
    source: https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655
    observed: '2026-09-09'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: unknown
      appBuild: unknown
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.lenovo-thinksmart-view-lineageos
      revision: unknown
    results:
      - behavior: sleep-wake
        outcome: works
        notes: A közösségi profillal a Home Assistant képes volt csökkenteni a fényerőt, teljesen kikapcsolni a képernyőt, majd újra felébreszteni a panelt. Érintésre a panel nem ébred fel. Bármelyik hangerőgomb felébreszti.
      - behavior: light
        outcome: untested
        notes: Az Android jelzi a környezeti fényérzékelőt. Arról nincs tulajdonosi beszámoló, hogy az érzékelő reagál-e a fényviszonyok változására.
      - behavior: proximity
        outcome: untested
        notes: Az Android jelzi a közelségérzékelőt. Arról nincs tulajdonosi beszámoló, hogy az érzékelő reagál-e.
      - behavior: microphone
        outcome: untested
        notes: Ezen a firmware-en nem igazolták a működését. A profil nem ad meg mikrofont, ezért a panelalkalmazás 1.0-s és újabb verziói csak akkor kínálják fel a hangasszisztenst, ha az Android beépített mikrofont jelez. A hangfigyelés megkezdése előtt ellenőrzik, hogy a mikrofon érzékel-e hangot.
    limitations:
      - A megfigyelések egyetlen tulajdonos paneljére és firmware-buildjére vonatkoznak. A profilt importálni kell, és a panel nem választja ki automatikusan.
      - A panelen ne állíts be PIN-kódot, feloldási mintát vagy jelszót. Ha így véded a panelt, a képernyő kikapcsolásakor a panel alvó állapot helyett csak elsötétül.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

A Panel Assistant használatához előbb le kell cserélned a Lenovo szoftverét LineageOS 15.1-re (Android 8.1). A gyári firmware sem a Teams, sem a Zoom kiadáson nem támogatott. A Panel Assistant nem ad útmutatást a készülék feloldásához vagy a firmware cseréjéhez.

[Egy tulajdonos beszámolója szerint](https://github.com/panel-assistant/android/issues/130) az irányítópult alapvető funkciói működnek LineageOS 15.1 alatt.

1. Ne állíts be PIN-kódot, feloldási mintát vagy jelszót. Ha beállítasz egyet, a panel kikapcsolás helyett csak a fényerőt csökkenti.
2. Add meg a panelalkalmazásnak [**A rendszerbeállítások módosítása** engedélyt](/hu/home-assistant/repairs/#panel-permissions), hogy csökkenteni tudja a képernyő fényerejét.
3. [Importáld és aktiváld a közösségi profilt](/hu/reference/profiles/community/lenovo-thinksmart-view/#first-activation), hogy a képernyő teljesen kikapcsolhasson. Ha csak nullára állítod a fényerőt, a képernyő továbbra is világít.
4. A Home Assistantban kapcsold ki vagy be a **Képernyő** kapcsolót. Érintésre a panel nem ébred fel, de bármelyik hangerőgomb felébreszti.

<a id="community-profile-version"></a>

## A közösségi profil verziója

A közösségi profil revíziója `0.4.1`. A panelalkalmazás 1.1.0-rc1 vagy újabb verziója szükséges hozzá. A profil csak azokra a LineageOS-buildekre illeszkedik, amelyek a `ro.lineage.device=starfire` értéket jelentik.

Az ellenőrzéshez futtasd az `adb shell getprop ro.lineage.device` parancsot.

A korábbi `0.3.0` revízió nem ellenőrzi a LineageOS-t. Ha ezt importáltad, az alkalmazás frissítése után is aktív marad, amíg nem importálod és aktiválod az újabb fájlt.

<a id="stock-firmware-limits"></a>

## A gyári firmware korlátai

A gyári firmware csak a saját konferenciaalkalmazását engedi használni (a Teams kiadáson a Microsoft Teamst, a Zoom kiadáson a Zoomot). Android-alkalmazásokat a szokásos módon nem lehet telepíteni.

<a id="hardware-details"></a>

## Hardveradatok

Az alábbi adatok a fenti tulajdonosi beszámolókból és a `lenovo-thinksmart-view-lineage-15.1-20240531` LineageOS-rendszerkép vizsgálatából származnak. Aminek a működését a beszámolók nem erősítik meg, az ellenőrizetlen.

- **Modell:** `CD-18781Y`. A Teams és a Zoom kiadás hardvere azonos.
- **Processzor:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`). Csak 32 bites `armeabi-v7a` alkalmazásokat futtat.
- **WebView:** Az Android 8.1 (API 27) csak a `com.android.webview` csomagot fogadja el, legfeljebb a Chromium 138-as verziójáig.
- **Képernyő:** 8,0 hüvelykes, 1280×800 képpontos kapacitív érintőképernyő. A profil a `KEYCODE_SLEEP` eseménnyel kapcsolja ki.
- **Érzékelők:** A környezeti fényt, a közelséget és magának a panelnek a mozgását érzékelik. Élő mérési adatokat egyetlen tulajdonosi beszámoló sem igazol.
- **Kamera:** 5 MP-es előlapi kamera elcsúsztatható takaróval.
- **Hang:** Két mikrofon hardveres némítókapcsolóval és egy 10 W-os hangszóró. Sem a kamera, sem a mikrofonok működését nem erősíti meg tulajdonosi beszámoló.
- **Nem érhető el:** Alaplapi relék, Zigbee- vagy Thread-rádiók.
