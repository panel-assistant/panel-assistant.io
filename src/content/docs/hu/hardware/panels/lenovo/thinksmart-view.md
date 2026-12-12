---
title: Lenovo ThinkSmart View
description: Egy tulajdonos beszámolója az irányítópult működéséről és a LineageOS 8.1-et futtató Lenovo ThinkSmart View készülékén végzett próbákról.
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
      - A panelen a Lenovo gyári firmware-e helyett közösségi LineageOS 8.1 rendszerkép fut rootjoggal. A készülék feloldása és a firmware cseréje kívül esik a Panel Assistant támogatási körén.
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

A ThinkSmart View Microsoft Teamshez és Zoomhoz készült kiadásban is kapható volt. A hardver azonos, a konferenciaszoftver eltér, így ez az oldal mindkét kiadásra vonatkozik. Egy tulajdonos szerint az irányítópult működött a ThinkSmart View készülékén, amelyre a gyári rendszer helyett LineageOS 8.1-et telepített. A képernyő kikapcsolásához és a panel ébresztéséhez importálni kell a [közösségi profilt](/hu/reference/profiles/community/lenovo-thinksmart-view/). A profil oldalán megtalálod az aktiválás lépéseit és a teljes tesztbeszámolót. A tulajdonosi beszámolók külön közlik az egyes vezérlők és érzékelők eredményeit. Ezek egy tulajdonos megfigyelései, és sem műszeres vizsgálatot, sem a Lenovo saját firmware-ének kompatibilitását nem igazolják.
