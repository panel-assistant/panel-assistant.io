---
title: 'Amazon Echo Show 5 (2-ге покоління)'
description: 'Повідомлення власника про сумісність панелі керування та результати обмежених випробувань Echo Show 5 2021 року після встановлення LineageOS 18.1.'
vendor: Amazon
model: Echo Show 5 (2nd generation)
android: '11'
support: Community-tested
sold_as:
  - brand: Amazon
    name: 'Echo Show 5 Kids (2nd generation)'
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
        outcome: works
        notes: 'Власник повідомив, що застосунок добре працював із профілем Generic. Роботу сенсорного керування окремо не підтверджено.'
    limitations:
      - 'Пристрій працює на образі LineageOS 18.1 від спільноти замість Fire OS від Amazon. Заводська Fire OS не може запускати застосунок панелі. Розблокування й перепрошивання не належать до сфери Panel Assistant.'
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
      level: community
      id: community.cronos-lineageos18
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: 'За повідомленням власника, діапазон регулювання підсвічування в Android становить від 10 до 255. Про регулювання яскравості з Home Assistant окремо не повідомлялося.'
      - behavior: light
        outcome: untested
        notes: 'Android повідомляє про вхідний канал для вимірювання навколишньої освітленості. Реакцію на фактичні зміни освітленості не підтверджено.'
      - behavior: proximity
        outcome: not-fitted
        notes: 'Про датчик наближення не повідомлялося.'
      - behavior: leds
        outcome: not-fitted
        notes: 'Про світлодіоди не повідомлялося.'
      - behavior: relays
        outcome: not-fitted
        notes: 'Про реле не повідомлялося.'
    limitations:
      - 'Застосунок підбирав цей профіль для цієї панелі, коли профіль ще був вбудований, до перенесення в каталог профілів спільноти, доступних лише для імпорту вручну. Профіль не вибирається автоматично.'
      - 'Відомості стосуються лише другого покоління 2021 року (кодова назва cronos). Вони нічого не засвідчують про Echo Show 5 першого чи третього покоління або будь-який Echo Show 8.'
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

Echo Show 5 Kids (2-ге покоління) — той самий пристрій 2021 року, який продається з дитячим чохлом і підпискою. Ця сторінка також охоплює цей варіант. Один власник повідомив про базову сумісність панелі керування на Echo Show 5 2021 року після встановлення LineageOS 18.1. Ці результати не поширюються на інші моделі Echo Show або на Fire OS від Amazon. Усі дані наведено на сторінці [профілю спільноти](/uk/reference/profiles/community/echo-show-5-gen2/), який імпортують лише вручну. У звітах власників окремо наведено результати для окремих функцій керування й датчиків. Це не стендовий огляд пристрою.
