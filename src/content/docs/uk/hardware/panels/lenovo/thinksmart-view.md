---
title: Lenovo ThinkSmart View
description: Сумісність інформаційної панелі за звітом власника й результати окремих перевірок Lenovo ThinkSmart View із LineageOS 8.1.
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
        notes: Власник повідомив, що все працювало, крім вимкнення екрана. Роботу сенсорного керування окремо не підтверджено.
      - behavior: brightness
        outcome: works
        notes: Зменшення яскравості запрацювало після надання дозволу на зміну системних налаштувань.
      - behavior: sleep-wake
        outcome: fails
        notes: У профілі Generic за нульової яскравості інформаційна панель залишалася помітно підсвіченою. У цій прошивці немає керування підсвічуванням для вимкнення дисплея.
    limitations:
      - Панель працює на образі LineageOS 8.1 від спільноти з root-доступом замість заводської прошивки Lenovo. Panel Assistant не охоплює розблокування й перепрошивання.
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
        notes: З профілем спільноти Home Assistant міг зменшити яскравість панелі, повністю вимкнути екран і знову пробудити панель. Дотик її не пробуджує. Для пробудження можна натиснути будь-яку з двох кнопок гучності.
      - behavior: light
        outcome: untested
        notes: Android повідомляє про датчик зовнішньої освітленості. Реакції на фактичні зміни освітленості не задокументовано.
      - behavior: proximity
        outcome: untested
        notes: Android повідомляє про датчик наближення. Даних про його реакцію немає.
      - behavior: microphone
        outcome: untested
        notes: Роботу на цій прошивці не підтверджено. У профілі мікрофон залишається вимкненим.
    limitations:
      - Результати стосуються панелі одного власника та її збірки прошивки. Профіль потрібно імпортувати, він не вибирається автоматично.
      - Не встановлюйте PIN-код, графічний ключ або пароль на панелі. На захищеній панелі функція вимкнення екрана зменшує яскравість, а панель не переходить у режим сну.
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

ThinkSmart View продавався у версіях для Microsoft Teams і Zoom. Обидві мають однакове обладнання й різні програми для зустрічей, тож ця сторінка охоплює обидві версії. Один власник повідомив про базову сумісність інформаційної панелі на ThinkSmart View після встановлення LineageOS 8.1. Для вимкнення екрана й пробудження потрібно імпортувати [профіль спільноти](/uk/reference/profiles/community/lenovo-thinksmart-view/). На сторінці профілю наведено кроки активації та повні результати перевірок. У звітах власника наведено окремі результати для елементів керування й датчиків. Це результати перевірок власника, без стендового огляду обладнання чи висновків щодо заводської прошивки Lenovo.
