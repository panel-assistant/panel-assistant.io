---
title: Lenovo ThinkSmart View
description: Сумісність інформаційної панелі за звітом власника й результати окремих перевірок Lenovo ThinkSmart View із LineageOS 15.1 (Android 8.1).
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 дюйма 1280×800
android: '8.1'
support: Community-tested
root: Немає на заводській прошивці Lenovo (Teams або Zoom); встановлена власником LineageOS 15.1 userdebug надає root і мережевий ADB
webview_ships_with: 'Застарілий AOSP System WebView у LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Не вище Chromium 138 на Android 8.1 (com.android.webview, лише 32-бітний armeabi-v7a)'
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
        notes: Власник повідомив, що все працювало, крім вимкнення екрана. Роботу сенсорного керування окремо не підтверджено.
      - behavior: brightness
        outcome: works
        notes: Зменшення яскравості запрацювало після надання дозволу на зміну системних налаштувань.
      - behavior: sleep-wake
        outcome: fails
        notes: У профілі Generic за нульової яскравості інформаційна панель залишалася помітно підсвіченою. У цій прошивці немає керування підсвічуванням для вимкнення дисплея.
    limitations:
      - Панель працює на образі LineageOS 15.1 (Android 8.1) від спільноти з root-доступом замість заводської прошивки Lenovo. Panel Assistant не охоплює розблокування й перепрошивання.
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
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

ThinkSmart View продавався у версіях для Microsoft Teams і Zoom. Обидві мають однакове обладнання й різні програми для зустрічей, тож ця сторінка охоплює обидві версії. Один власник повідомив про базову сумісність інформаційної панелі на ThinkSmart View після встановлення LineageOS 15.1 (Android 8.1). Для вимкнення екрана й пробудження потрібно імпортувати [профіль спільноти](/uk/reference/profiles/community/lenovo-thinksmart-view/). На сторінці профілю наведено кроки активації та повні результати перевірок. У звітах власника наведено окремі результати для елементів керування й датчиків. Це результати перевірок власника, без стендового огляду обладнання чи висновків щодо заводської прошивки Lenovo.

## Обмеження заводської прошивки

Заводська прошивка Lenovo ThinkSmart View обмежена спеціалізованим клієнтом зустрічей (Microsoft Teams у версії Teams або Zoom у версії Zoom) і не надає звичайного способу встановлення застосунків Android. Заводська прошивка не підтримується в обох версіях. Panel Assistant не надає інструкцій із розблокування завантажувача, перепрошивання чи встановлення іншої операційної системи. Редакція профілю `0.4.0` (для застосунку панелі 1.1.0+) додає перевірку `ro.lineage.device=starfire`, тому заводська прошивка Lenovo ніколи не відповідає профілю (пов’язана чернетка `0.3.0` у `main` перевіряє модель і пристрій без цієї перевірки LineageOS).

## Моделі та ідентифікація плати

- **Торгові назви та ідентифікатор моделі:** Lenovo ThinkSmart View (`CD-18781Y`, продавався у версіях Microsoft Teams і Zoom).
- **Ідентифікація плати у LineageOS:** `ro.product.model=Lenovo StarView`, `ro.product.device=starfire`, `ro.lineage.device=starfire`.
- **Проаналізована прошивка спільноти:** `lenovo-thinksmart-view-lineage-15.1-20240531` (`OPM7.181205.001`, `lineage_starfire-userdebug`).

## Довідка з обладнання для пристроїв, підготовлених власником

Наведені нижче відомості про обладнання походять зі статичного аналізу образу LineageOS 15.1 від спільноти та єдиного звіту власника вище; пункти, не позначені у звітах власника як працездатні, не перевірені на реальному обладнанні.

- **SoC та ABI:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`), Android 8.1.0 (API 27, SELinux у режимі permissive), **лише 32-бітний користувацький простір `armeabi-v7a`** (`ro.product.cpu.abilist=armeabi-v7a`; `abilist64` порожній). 64-бітні виконувані файли (`arm64-v8a`) не працюватимуть.
- **Верхня межа WebView:** Конфігурація фреймворку Android 8.1 дозволяє лише `com.android.webview` (системний список дозволених пакетів відхиляє `com.google.android.webview`); для API 27 верхня межа — Chromium 138.
- **Дисплей, підсвічування й вимкнення екрана:** Ємнісний сенсорний екран Goodix (`gt9xx-i2c@14`) на 8,0 дюйма, 1280×800 (`ro.sf.lcd_density=260`). Яскравість використовує стандартний `Settings.System.screen_brightness` (`0`–`255`) з дозволом **Змінювати системні налаштування**. Оскільки за нульової яскравості Android екран залишається помітно підсвіченим, для повного вимкнення застосовується `KEYCODE_SLEEP` через маршрут `keyevent` профілю спільноти; дотик не пробуджує панель, а фізична кнопка гучності пробуджує. Не встановлюйте PIN-код, графічний ключ або пароль екрана блокування.
- **Датчики:** Датчики освітленості, наближення та IMU доступні через Android `SensorManager` (`sensors.qcom` і `/sys/devices/iio:device*`), але реальні показники не охарактеризовані у звітах власника.
- **Кнопки, камера та звук:** Фізичні кнопки використовують стандартні розкладки клавіш (`VOLUME_UP`, `HOMEPAGE`, `POWER`, `VOLUME_DOWN`); фронтальна камера 5 МП із фізичною зсувною шторкою через Android `Camera2`; два мікрофони з апаратним вимикачем і динамік 10 Вт через стандартні звукові API Android (захоплення з камери й мікрофонів на збірці спільноти ще не перевірене).
- **Температура й налагодження:** Стандартні теплові зони Linux у `/sys/class/thermal/thermal_zone*/temp` (тисячні частки градуса C); LineageOS 15.1 містить мережевий ADB (`service.adb.tcp.port=5555`), коли власник вмикає його в параметрах розробника.
- **Недоступні:** Встановлення на заводську ОС, виконання 64-бітних файлів (`arm64-v8a`), вбудовані реле та радіообладнання Zigbee чи Thread.
