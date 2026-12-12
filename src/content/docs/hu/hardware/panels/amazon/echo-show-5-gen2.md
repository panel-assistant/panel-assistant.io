---
title: Amazon Echo Show 5 (2. generáció, egy tulajdonosi beszámoló LineageOS-ről)
description: Egy tulajdonos beszámolója a LineageOS 18.1-et futtató 2021-es Echo Show 5-ről. A Panel Assistant ezt még nem ellenőrizte készüléken, és a gyári Fire OS nem támogatott.
vendor: Amazon
model: Echo Show 5 (2nd generation)
android: '11'
support: Csak tulajdonosi beszámoló
evidence: []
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

Egy tulajdonos beszámolója szerint a ha-paneld futott a LineageOS 18.1-et használó Echo Show 5 készülékén (2. generáció, 2021, `cronos`). A projekt ezt még nem ellenőrizte készüléken. A gyári Fire OS nem támogatott. A beszámoló a Kids kiadás és a többi Echo Show modell támogatását sem igazolja.

Home Assistant-irányítópulthoz másik panelt ajánlunk. Ha már van ilyen Echo készüléked, a [közösségi profil és vásárlási útmutató](/hu/reference/profiles/community/echo-show-5-gen2/) ismerteti a tulajdonos tapasztalatait, a profiltervezet korlátait és a jobban támogatott lehetőségeket.
