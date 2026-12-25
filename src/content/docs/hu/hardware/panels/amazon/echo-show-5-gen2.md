---
title: Amazon Echo Show 5 (2. generáció, csak tulajdonosi beszámoló LineageOS-ről)
description: Egy tulajdonos beszámolója a LineageOS 18.1-et futtató 2021-es Echo Show 5-ről. A Panel Assistant ezt még nem ellenőrizte készüléken, és a gyári Fire OS nem támogatott.
vendor: Amazon
model: Echo Show 5 (2. generáció)
soc: MediaTek MT8163
screen: 5,5 hüvelyk, 960×480
android: '11'
support: Csak tulajdonosi beszámoló
root: Gyári Fire OS-en nincs; a tulajdonos által telepített LineageOS 18.1 userdebug rootjogú hibakeresést biztosít
webview_ships_with: 'AOSP System WebView a LineageOS 18.1-en (Android 11)'
webview_can_reach: 'Aktuális Android 11 System WebView (com.android.webview vagy com.google.android.webview, kizárólag 32 bites armeabi-v7a)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2. generáció, cronos), 5,5 hüvelyk, 960×480, egy tulajdonosi beszámoló LineageOS 18.1-ről'
covers:
  - name: Echo Show 5 (1st generation)
    note: checkers kódnév, 5,5 hüvelykes 960×480 kijelző, MT8163, kizárólag a LineageOS 18.1 firmware elemzése (működő hardveren nem tesztelték)
  - name: Echo Show 8 (1st generation)
    note: crown kódnév, 8,0 hüvelykes 1280×800 kijelző, MT8163, kizárólag a LineageOS 18.1 firmware elemzése (működő hardveren nem tesztelték)
  - name: Echo Spot (1st generation)
    note: rook kódnév, 2,5 hüvelykes 480×480 kör alakú kijelző, kizárólag a környezeti fényt mérő TI OPT3001 érzékelő (közelségérzékelő nélkül), kameratakaró-szolgáltatás nélkül, MT8163, kizárólag a LineageOS 18.1 firmware elemzése (működő készüléken nem tesztelték)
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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panelt vásárolsz a Home Assistanthoz? Válassz másikat a [panelútmutatóból](/hu/install/supported-panels/).

Ha az Echo készüléked [szerepel az alábbi listán](#models), és már LineageOS 18.1-et futtat, a beállítási fájlját a [közösségi profil útmutatójában](/hu/reference/profiles/community/echo-show-5-gen2/) találod. Az útmutató lépései csak az Echo Show 5 (2. generáció) modellre vonatkoznak.

A másik három modellhez Panel Assistant 1.1 szükséges. Töltsd le a [`checkers` és `crown` modellekhez tartozó fájlt](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml) vagy a [`rook` modellhez tartozó fájlt](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml), majd [importáld](/hu/reference/profiles/community/).

Az Echo készülékek gyári rendszere, a Fire OS nem támogatott. Nincs benne használható fejlesztői mód, és a szokásos módon nem telepíthetők rá harmadik féltől származó Android-alkalmazások. A Panel Assistant nem ad útmutatást a rendszerbetöltő feloldásához vagy a Fire OS LineageOS-re cseréléséhez.

<a id="what-has-been-tested"></a>

## Mit teszteltek?

[Egy tulajdonos beszámolója szerint](https://github.com/panel-assistant/android/issues/28) a panelalkalmazás (ha-paneld) futott a LineageOS 18.1-et használó Echo Show 5 készülékén (2. generáció, `cronos`). A projekt ezt még nem ellenőrizte készüléken.

A másik három modellt működő hardveren még nem tesztelték. A leírás nem terjed ki a Kids kiadásokra. Az újabb generációkra, például az Echo Show 8 (2. generáció) és az Echo Show 5 (3. generáció) modellekre sem vonatkozik.

<a id="models"></a>

## Modellek

A Panel Assistant 1.1-ben a közösségi profilok ellenőrzik a `ro.product.system.device` értékét és a LineageOS buildazonosítóját. Az 1.0-s panelalkalmazáshoz készült korábbi `cronos` profiltervezet nem ellenőrzi a LineageOS-t.

| Modell                     | `ro.product.system.device` | Kijelző                         | Elemzett LineageOS-rendszerkép               |
| -------------------------- | -------------------------- | ------------------------------- | -------------------------------------------- |
| Echo Show 5 (1. generáció) | `checkers`                 | 5,5 hüvelyk, 960×480            | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5 (2. generáció) | `cronos`                   | 5,5 hüvelyk, 960×480            | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8 (1. generáció) | `crown`                    | 8,0 hüvelyk, 1280×800           | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot (1. generáció)   | `rook`                     | 2,5 hüvelyk, 480×480, kör alakú | `amazon-rook-lineage-18.1-rook-v0.3`         |

<a id="hardware-details"></a>

## Hardveradatok

Az alábbi adatok a négy LineageOS-rendszerkép elemzéséből származnak. Működő készüléken még nem ellenőrizték őket.

- **Processzor:** MediaTek MT8163, Android 11. Csak 32 bites `armeabi-v7a` alkalmazások futnak.
- **WebView:** `com.android.webview` vagy `com.google.android.webview`.
- **Képernyő kikapcsolása:** Az 1.1-es profilok alapértelmezésben a `brightness-zero` módot használják, hogy a készüléken végzett tesztekig megmaradjon az érintéses ébresztés lehetősége. Még nem igazolták, hogy működik az érintéses ébresztés. Az sem ismert, hogy `accessibility-lock` módban elég-e az érintés az ébresztéshez, vagy meg kell nyomni egy hangerőgombot.
- **Érintés:** A `checkers`, `cronos` és `rook` modelleken a `goodix-ts.idc` nem tartalmazza a `touch.wake = 1` beállítást. A `crown` érintésvezérlőjének típusát még nem erősítették meg.
- **Root:** Az 1.1-es profilok rootjog nélkül futnak, így az alkalmazásnak nincs roothozzáférése. A távoli koppintáshoz, képernyőképek készítéséhez és a navigációs sáv vezérléséhez engedélyezd az Android `AccessibilityService` szolgáltatását. A `/system/bin/adb_root` csak ADB-hibakeresésre szolgál.
- **Irányítópult mérete:** A `community-cronos-lineageos18.yaml` fájlban a `dashboard_zoom: 85` beállítás szerepel. Az Echo Show 8-on 100%-os nagyítás mellett elférnek a szokásos irányítópultok. Az Echo Spothoz áttekintő- vagy órakártyákból álló elrendezés kell.
- **Kameratakaró:** A Panel Assistant a `checkers`, `cronos` és `crown` modelleken csak olvashatóként kezeli a fizikai kapcsolót. Az Echo Spoton nincs kameratakaró-szolgáltatás.
- **Kamera és mikrofon:** A négy modell egyikén sem igazolták a működésüket.
- **Az Echo Show 5 és 8 érzékelői (a tényleges mérési értékeket nem ellenőrizték):** A rendszerképek elérhetővé teszik a környezeti fény és a közelség érzékelését (`JSA1214`). A tulajdonosi beszámoló az Echo Show 5 (2. generáció) esetében nem említ közelségérzékelőt.
- **Az Echo Spot érzékelői (a tényleges mérési értékeket nem ellenőrizték):** Van `OPT3001` fényérzékelő, optikai közelségérzékelő nincs.
- **Gombok és hang:** Hangerőgombok, mikrofonnémító gomb és szabványos Android-hangkezelés.
- **Nincs beépítve:** Relé, Ethernet, PoE, Zigbee és Thread.
