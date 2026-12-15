---
title: Lenovo ThinkSmart View
description: Egy tulajdonos beszámolója az irányítópult működéséről és a LineageOS 15.1 (Android 8.1)-et futtató Lenovo ThinkSmart View készülékén végzett próbákról.
vendor: Lenovo
model: ThinkSmart View
android: '8.1'
support: Community-tested
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 hüvelyk, 1280×800
root: Gyári Lenovo firmware-en nincs (Teams vagy Zoom kiadás); a tulajdonos által telepített LineageOS 15.1 userdebug rootjogot és hálózati ADB-t biztosít
webview_ships_with: 'Elavult AOSP System WebView a LineageOS 15.1-en (Android 8.1)'
webview_can_reach: 'Android 8.1-en legfeljebb Chromium 138 (com.android.webview, kizárólag 32 bites armeabi-v7a)'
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
        notes: A tulajdonos szerint a képernyő kikapcsolásán kívül minden működött. Az érintéses vezérlést külön nem ellenőrizték.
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
        notes: A közösségi profillal a Home Assistant csökkenteni tudta a fényerőt, teljesen kikapcsolta a képernyőt, majd újra fel tudta ébreszteni a panelt. Érintésre a panel nem ébred fel. Bármelyik hangerőgomb felébreszti.
      - behavior: light
        outcome: untested
        notes: Az Android jelzi a környezeti fényérzékelőt. Arról nincs tulajdonosi beszámoló, hogy az érzékelő reagál-e a fényviszonyok változására.
      - behavior: proximity
        outcome: untested
        notes: Az Android jelzi a közelségérzékelőt. Arról nincs tulajdonosi beszámoló, hogy az érzékelő reagál-e.
      - behavior: microphone
        outcome: untested
        notes: Ezen a firmware-en nem igazolták a működését. A profil letiltva hagyja a mikrofont.
    limitations:
      - A megfigyelések egyetlen tulajdonos paneljére és firmware-buildjére vonatkoznak. A profilt importálni kell, és a panel nem választja ki automatikusan.
      - A panelen ne állíts be PIN-kódot, feloldási mintát vagy jelszót. A képernyő kikapcsolására szolgáló eljárás a PIN-kóddal, mintával vagy jelszóval védett panelen csak a fényerőt csökkenti, alvó állapotba nem kapcsolja a panelt.
sourceCommit: 161663cc1017c4c51696b7e49bd7749771910b78
---

A ThinkSmart View Microsoft Teamshez és Zoomhoz készült kiadásban is kapható volt. A hardver azonos, a konferenciaszoftver eltér, így ez az oldal mindkét kiadásra vonatkozik. Egy tulajdonos szerint az irányítópult működött a ThinkSmart View készülékén, amelyre a gyári rendszer helyett LineageOS 15.1 (Android 8.1)-et telepített. A képernyő kikapcsolásához és a panel ébresztéséhez importálni kell a [közösségi profilt](/hu/reference/profiles/community/lenovo-thinksmart-view/). A profil oldalán megtalálod az aktiválás lépéseit és a teljes tesztbeszámolót. A tulajdonosi beszámolók külön közlik az egyes vezérlők és érzékelők eredményeit. Ezek egy tulajdonos megfigyelései, és sem műszeres vizsgálatot, sem a Lenovo saját firmware-ének kompatibilitását nem igazolják.

## A gyári firmware korlátai

A Lenovo ThinkSmart View gyári firmware-e a saját konferenciaalkalmazására van korlátozva (Microsoft Teams a Teams kiadáson, Zoom a Zoom kiadáson), és nem kínál szokásos Android-telepítési eljárást. A gyári firmware egyik kiadáson sem támogatott. A Panel Assistant nem ad útmutatást a rendszerbetöltő feloldásához, a firmware cseréjéhez vagy egyedi operációs rendszer telepítéséhez. A profil `0.4.0` revíziója (az 1.1.0+ panelalkalmazáshoz) hozzáadja a `ro.lineage.device=starfire` feltételt, így a gyári Lenovo firmware soha nem felel meg neki (a `main` ágon hivatkozott `0.3.0` tervezet modell és eszköz alapján illeszkedik, e LineageOS-feltétel nélkül).

## Modellek és alaplap-azonosítók

- **Kereskedelmi nevek és modellazonosító:** Lenovo ThinkSmart View (`CD-18781Y`, Microsoft Teams és Zoom kiadásban forgalmazva).
- **LineageOS-alaplapazonosítók:** `ro.product.model=Lenovo StarView`, `ro.product.device=starfire`, `ro.lineage.device=starfire`.
- **Elemzett közösségi firmware:** `lenovo-thinksmart-view-lineage-15.1-20240531` (`OPM7.181205.001`, `lineage_starfire-userdebug`).

## Hardverreferencia a tulajdonos által előkészített készülékekhez

Az alábbi hardveradatok a közösségi LineageOS 15.1 rendszerkép statikus elemzéséből és a fenti egyetlen tulajdonosi beszámolóból származnak. A beszámolókban működőként nem jelölt elemeket működő hardveren nem ellenőrizték.

- **SoC és ABI:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`), Android 8.1.0 (API 27, megengedő SELinux), **kizárólag 32 bites `armeabi-v7a` felhasználói környezet** (`ro.product.cpu.abilist=armeabi-v7a`; az `abilist64` üres). A 64 bites (`arm64-v8a`) binárisok nem futtathatók.
- **WebView-futtatókörnyezet felső határa:** Az Android 8.1 keretrendszer konfigurációja kizárólag a `com.android.webview` csomagot engedélyezi (a rendszer engedélyezési listája elutasítja a `com.google.android.webview` csomagot), API 27-en legfeljebb Chromium 138 használható.
- **Kijelző, háttérvilágítás és képernyő-kikapcsolás:** 8,0 hüvelykes 1280×800 (`ro.sf.lcd_density=260`) Goodix (`gt9xx-i2c@14`) kapacitív érintőképernyő. A fényerőt a szabványos `Settings.System.screen_brightness` (`0`–`255`) vezérli **A rendszerbeállítások módosítása** engedéllyel. Mivel az Android nulla fényerejénél a kijelző még láthatóan világít, a tényleges képernyő-kikapcsolás a közösségi profil `keyevent` eljárásán keresztül `KEYCODE_SLEEP` eseményt használ; érintésre nem ébred fel helyben, fizikai hangerőgombra viszont igen. Ne állíts be zárolási PIN-kódot, mintát vagy jelszót.
- **Érzékelők:** A környezeti fény-, közelség- és IMU-érzékelők az Android `SensorManager` felületén érhetők el (`sensors.qcom` és `/sys/devices/iio:device*`), de a működő készülék mérési jellemzőit tulajdonosi beszámoló még nem írta le.
- **Gombok, kamera és hang:** A fizikai gombok szabványos billentyűkiosztásokon keresztül működnek (`VOLUME_UP`, `HOMEPAGE`, `POWER`, `VOLUME_DOWN`); 5 MP-es előlapi kamera fizikai elcsúsztatható takaróval az Android `Camera2` felületén; kétmikrofonos tömb hardveres némítókapcsolóval és 10 W-os hangszóró szabványos Android hang-API-kon keresztül (a kamera és mikrofon rögzítése a közösségi builden továbbra sem ellenőrzött).
- **Hőmérséklet és hibakeresés:** Szabványos Linux hőmérsékleti zónák a `/sys/class/thermal/thermal_zone*/temp` alatt (ezred Celsius-fok); a LineageOS 15.1 tartalmaz hálózati ADB-t (`service.adb.tcp.port=5555`), ha a tulajdonos engedélyezi a Fejlesztői beállításokban.
- **Nem érhető el:** Telepítés a gyári rendszerre, 64 bites (`arm64-v8a`) végrehajtás, alaplapi relék, valamint Zigbee- vagy Thread-rádióhardver.
