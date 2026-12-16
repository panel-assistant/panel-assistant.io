---
title: Amazon Echo Show 5 (2. generáció, egy tulajdonosi beszámoló LineageOS-ről)
description: Egy tulajdonos beszámolója a LineageOS 18.1-et futtató 2021-es Echo Show 5-ről. A Panel Assistant ezt még nem ellenőrizte készüléken, és a gyári Fire OS nem támogatott.
vendor: Amazon
model: Echo Show 5 (2nd generation)
android: '11'
support: Csak tulajdonosi beszámoló
evidence: []
soc: MediaTek MT8163
screen: 5,5 hüvelyk, 960×480
root: Gyári Fire OS-en nincs; a tulajdonos által telepített LineageOS 18.1 userdebug rootjogú hibakeresést biztosít
webview_ships_with: 'AOSP System WebView a LineageOS 18.1-en (Android 11)'
webview_can_reach: 'Aktuális Android 11 System WebView (com.android.webview vagy com.google.android.webview, kizárólag 32 bites armeabi-v7a)'
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2. generáció, cronos), 5,5 hüvelyk, 960×480, egy tulajdonosi beszámoló LineageOS 18.1-ről'
covers:
  - name: Echo Show 5 (1. generáció)
    note: checkers kódnév, 5,5 hüvelykes 960×480 kijelző, MT8163, kizárólag a LineageOS 18.1 firmware elemzése (működő hardveren nem tesztelt)
  - name: Echo Show 8 (1. generáció)
    note: crown kódnév, 8,0 hüvelykes 1280×800 kijelző, MT8163, kizárólag a LineageOS 18.1 firmware elemzése (működő hardveren nem tesztelt)
  - name: Echo Spot (1. generáció)
    note: rook kódnév, 2,5 hüvelykes 480×480 kör alakú kijelző, TI OPT3001 kizárólag környezeti fényhez (közelségérzékelő nélkül), kameratakaró-szolgáltatás nélkül, MT8163, kizárólag a LineageOS 18.1 firmware elemzése (működő készüléken nem tesztelték)
ownerReports:
  - schemaVersion: 1
    id: android-28-generic
    source: https://github.com/panel-assistant/android/issues/28
    observed: '2026-07-10'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.0
      appBuild: '158'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: untested
        notes: A tulajdonos szerint az alkalmazás jól működött a Generic profillal. Az irányítópult, az érintéses vezérlés és a Home Assistant-kapcsolat teszteléséről nem számolt be.
    limitations:
      - A beszámoló egyetlen közösségi LineageOS 18.1 rendszerképre vonatkozik. A Panel Assistant telepítéséhez nincs támogatott eljárás a gyári Fire OS-en.
  - schemaVersion: 1
    id: android-28-profile
    source: https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989
    observed: '2026-07-15'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.2-rc1
      appBuild: '200'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: echo-show-5-gen2
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: A tulajdonos az Android háttérvilágítási tartományát 10 és 255 közöttinek adta meg. A Home Assistantból végzett fényerő-csökkentésről külön nem számolt be.
      - behavior: light
        outcome: untested
        notes: Az Android jelez egy környezeti fényérzékelő-bemenetet. Nem igazolták, hogy reagál a fényviszonyok tényleges változására.
      - behavior: proximity
        outcome: untested
        notes: Közelségérzékelőről nem érkezett beszámoló.
      - behavior: leds
        outcome: untested
        notes: LED-ekről nem érkezett beszámoló.
      - behavior: relays
        outcome: untested
        notes: Relékről nem érkezett beszámoló.
    limitations:
      - A tulajdonos július 12-i diagnosztikai jelentése szerint az előzetes profil illeszkedett a készülékhez, amikor a profil még az alkalmazás része volt. A v0.9.5 óta a profiltervezet kézzel importálható. Ez a beszámoló korábbi a tervezetnél.
      - A két beszámoló ugyanattól a tulajdonostól származik, és ugyanarra a 2021-es, második generációs készülékre, valamint ugyanarra a LineageOS-rendszerképre vonatkozik.
---

Egy tulajdonos beszámolója szerint a ha-paneld futott a LineageOS 18.1-et használó Echo Show 5 készülékén (2. generáció, 2021, `cronos`). A projekt ezt még nem ellenőrizte készüléken. A gyári Fire OS nem támogatott. A közösségi LineageOS 18.1 rendszerképek statikus elemzése a rokon MediaTek MT8163 modelleket is dokumentálja (a fent felsorolt `checkers`, `crown` és `rook`), de ezeket működő hardveren még nem tesztelték; a Kids kiadások és az újabb generációk (például az Echo Show 8 Gen 2 vagy az Echo Show 5 Gen 3) nem tartoznak ide.

Home Assistant-irányítópulthoz másik panelt ajánlunk. Ha már van ilyen, LineageOS 18.1-et futtató MT8163 Echo készüléked, a [közösségi profil és vásárlási útmutató](/hu/reference/profiles/community/echo-show-5-gen2/) ismerteti a tulajdonos tapasztalatait, a profiltervezetek korlátait és a jobban támogatott lehetőségeket.

## A gyári firmware korlátai

Az Echo Show és Echo Spot készülékek gyári Amazon Fire OS rendszere nem biztosít használható fejlesztői módot vagy szokásos telepítési módot harmadik féltől származó Android-alkalmazásokhoz, ezért a gyári firmware nem támogatott. A Panel Assistant nem ad útmutatást a rendszerbetöltő feloldásához, a firmware cseréjéhez vagy egyedi operációs rendszer telepítéséhez. A Panel Assistant 1.1-ben a csak importálással használható közösségi profilok a tulajdonos által telepített LineageOS 18.1 buildeket igényelnek (`ro.product.system.device`: `checkers`, `cronos`, `crown` vagy `rook`, LineageOS-buildazonosítóval párosítva), így a gyári Fire OS soha nem felel meg nekik (a `main` ágon található korábbi 1.0-s `cronos` tervezet még a LineageOS-ellenőrzések előtt készült).

## Modellek és alaplap-azonosítók

- **Echo Show 5 (1. generáció):** `ro.product.system.device=checkers`, `ro.product.system.model=Echo Show 5`, 5,5 hüvelyk, 960×480, fekvő tájolás (`amazon-checkers-lineage-18.1-checkers-v0.9`).
- **Echo Show 5 (2. generáció):** `ro.product.system.device=cronos`, `ro.product.system.model=Echo Show 5 (2nd Generation)`, 5,5 hüvelyk, 960×480, fekvő tájolás (`amazon-cronos-lineage-18.1-cronos-v0.6`).
- **Echo Show 8 (1. generáció):** `ro.product.system.device=crown`, `ro.product.system.model=Echo Show 8`, 8,0 hüvelyk, 1280×800, fekvő tájolás (`amazon-crown-lineage-18.1-crown-v0.7`).
- **Echo Spot (1. generáció):** `ro.product.system.device=rook`, `ro.product.system.model=Echo Spot`, 2,5 hüvelykes 480×480 kör alakú kijelző (`amazon-rook-lineage-18.1-rook-v0.3`). A `rook` kódnév az 1. generációs Echo Spotot jelöli, nem az Echo Show 8 (2. generáció) modellt.

## Hardverreferencia a tulajdonos által előkészített készülékekhez

Az alábbi hardveradatok a négy közösségi LineageOS 18.1 rendszerkép statikus elemzéséből származnak; működő próbapadon lévő készüléken nem ellenőrizték őket.

- **SoC és ABI:** MediaTek MT8163, Android 11 (API 30, `RQ3A.211001.001`, `userdebug`, megengedő SELinux), **kizárólag 32 bites `armeabi-v7a` felhasználói környezet** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; az `abilist64` üres). A 64 bites (`arm64-v8a`) binárisok nem futtathatók. Az Android 11 keretrendszer konfigurációja a `com.android.webview` és a `com.google.android.webview` csomagot is engedélyezi (`armeabi-v7a`).
- **Háttérvilágítás és képernyő-kikapcsolás:** A fényerőt a szabványos `Settings.System.screen_brightness` (`0`–`255`) vezérli a `mediatek,lcd-backlight` felületen keresztül. Ez a MediaTek LED-osztályát használja a Linux háttérvilágítási `bl_power` csomópontja helyett. Az igazolt Goodix érintésvezérlővel szerelt modellek (`checkers`, `cronos` és `rook`) rendszerképeiben a `goodix-ts.idc` nem deklarálja a `touch.wake = 1` beállítást. A `crown` érintésvezérlőjét a statikus elemzés nem igazolta. A Panel Assistant 1.1-ben a közösségi profilok ezért alapértelmezésben a rootjog nélküli `brightness-zero` módot használják az érintéses ébresztés megőrzésére, amíg a fizikai teszt nem tisztázza, hogy az Android 11 `accessibility-lock` (`GLOBAL_ACTION_LOCK_SCREEN`) módjában elég-e az érintés, vagy hangerőgomb kell az ébresztéshez.
- **Működés rootjog nélkül:** A gyári LineageOS 18.1 `/system/bin/adb_root` programja csak ADB-hibakeresésre szolgál, az alkalmazásoknak nem ad `su` hozzáférést. A Panel Assistant 1.1-ben a közösségi profilok rootjog nélkül futnak (`platform.su_form: none`, `platform.app_can_su: false`). A panelen engedélyezett Android `AccessibilityService` távoli koppintást, képernyőképeket és navigációssáv-vezérlést tesz lehetővé alkalmazásszintű `su` nélkül.
- **A megjelenítés alapértékei:** A `community-cronos-lineageos18.yaml` a széles, alacsony, 5,5 hüvelykes 960×480 nézethez `setting_defaults.dashboard_zoom: 85` értéket ad meg. Az Echo Show 8-on (`1280×800`) 100%-os nagyítás mellett elfér a szokásos irányítópult, az Echo Spot kör alakú (`480×480`) kijelzőjéhez pedig külön, gyors áttekintést adó vagy órakártyákból álló elrendezés kell.
- **Kamera adatvédelmi takarója (csak olvasható):** A `checkers`, `cronos` és `crown` modelleken az `EchoParts` kezeli a `9` hardverkapcsolót (`SW_CAMERA_LENS_COVER`). A Panel Assistant a fizikai takaró kapcsolóját szigorúan csak olvashatóként kezeli, soha nem foglalja le kizárólagosan és nem ír rá. Az Echo Spot (`rook`) nem rendelkezik `EchoParts` kameratakaró-szolgáltatással.
- **Érzékelők:** Az Echo Show 5/8 (`checkers`, `cronos`, `crown`) környezeti fény- és közelségérzékelője az Android `SensorManager` felületén érhető el (Solteam `JSA1214`, I2C `0x44`). Az Echo Spot (`rook`) alaplapján TI `OPT3001` környezetifény-érzékelő található (I2C `0x44`), optikai közelségérzékelő nincs, ezért az 1.1.0-s vagy újabb verzióhoz készült külön profil nem keres közelségérzékelőt. A működő készülékek mérési jellemzői még nem ismertek.
- **Gombok, hang és hőmérséklet:** Hangerőgombok és fizikai mikrofonnémító gomb `gpio-keys` / `mute-gpio` útján; szabványos Android `AudioRecord` / `AudioTrack` (`amazon_wrapper`, a `cronos` modellen TI TAS5805M hangerősítővel); szabványos MediaTek hőmérsékleti zónák a `/sys/class/thermal/thermal_zone*/temp` alatt (ezred Celsius-fok); szabványos LineageOS 18.1 rootjogú hibakeresés (`/system/bin/adb_root`), ha a tulajdonos engedélyezi a Fejlesztői beállításokban.
- **Nem érhető el:** Telepítés gyári Fire OS-re, beépített, alkalmazásból hívható `su` a gyári LineageOS 18.1-en, optikai közelségérzékelő az Echo Spoton (`rook`), 64 bites (`arm64-v8a`) végrehajtás, illetve alaplapi relé, Ethernet/PoE vagy Zigbee/Thread rádióhardver.
