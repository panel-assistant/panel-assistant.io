---
title: Lenovo ThinkSmart View
description: Що, за словами одного власника, працює на Lenovo ThinkSmart View із LineageOS 15.1 (Android 8.1) та які характеристики має пристрій.
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 дюйма 1280×800
android: '8.1'
support: Перевірено спільнотою
root: У заводській прошивці Lenovo (Teams або Zoom) немає root-доступу. Встановлена власником LineageOS 15.1 userdebug надає root-доступ і доступ до ADB через мережу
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
      - Панель працює на образі LineageOS 15.1 (Android 8.1) від спільноти з root-доступом замість заводської прошивки Lenovo. У документації Panel Assistant немає інструкцій із розблокування й перепрошивання.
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
        notes: Роботу на цій прошивці не підтверджено. У профілі мікрофон не вказано, тому застосунок панелі версії 1.0 або новішої пропонує голосового помічника лише тоді, коли Android повідомляє про вбудований мікрофон, і перед прослуховуванням перевіряє, чи вловлює він звук.
    limitations:
      - Результати стосуються панелі одного власника та її збірки прошивки. Профіль доступний лише через імпорт і не вибирається автоматично.
      - Не встановлюйте PIN-код, графічний ключ або пароль на панелі. На захищеній панелі функція вимкнення екрана зменшує яскравість, а панель не переходить у режим сну.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Щоб користуватися Panel Assistant, спочатку замініть програмне забезпечення Lenovo на LineageOS 15.1 (Android 8.1). Заводська прошивка не підтримується ні у версії Teams, ні у версії Zoom. Panel Assistant не надає інструкцій із розблокування чи перепрошивання пристрою.

[Один власник повідомляє](https://github.com/panel-assistant/android/issues/130), що базові функції інформаційної панелі працюють на LineageOS 15.1.

1. Не встановлюйте PIN-код, графічний ключ або пароль. Інакше замість вимкнення екрана панель лише зменшуватиме його яскравість.
2. Надайте застосунку панелі [дозвіл **Змінювати системні налаштування**](/uk/home-assistant/repairs/#panel-permissions), щоб він міг зменшувати яскравість екрана.
3. [Імпортуйте й активуйте профіль спільноти](/uk/reference/profiles/community/lenovo-thinksmart-view/#first-activation), щоб екран міг повністю вимикатися. Якщо лише зменшити яскравість до нуля, екран залишиться підсвіченим.
4. Вимикайте або вмикайте **Екран** у Home Assistant. Дотик не пробуджує панель, але її можна пробудити будь-якою з двох кнопок гучності.

<a id="community-profile-version"></a>

## Версія профілю спільноти

Поточна редакція профілю спільноти — `0.4.1`. Для неї потрібен застосунок панелі версії 1.1.0-rc1 або новішої. Профіль підходить лише для збірок LineageOS, які повідомляють `ro.lineage.device=starfire`.

Щоб перевірити свою збірку, виконайте `adb shell getprop ro.lineage.device`.

У попередній редакції `0.3.0` немає перевірки LineageOS. Якщо ви її імпортували, після оновлення застосунку вона залишатиметься активною, доки ви не імпортуєте й не активуєте новіший файл.

<a id="stock-firmware-limits"></a>

## Обмеження заводської прошивки

Заводська прошивка дозволяє користуватися лише застосунком для зустрічей (Microsoft Teams у версії Teams або Zoom у версії Zoom). Звичайного способу встановлення застосунків Android у ній немає.

<a id="hardware-details"></a>

## Характеристики обладнання

Ці відомості ґрунтуються на наведених вище звітах власника та результатах аналізу образу LineageOS `lenovo-thinksmart-view-lineage-15.1-20240531`. Усе, що в цих звітах не позначено як працездатне, залишається неперевіреним.

- **Модель:** `CD-18781Y`. Версії Teams і Zoom мають однакове обладнання.
- **Процесор:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`). Підтримує лише 32-бітні застосунки `armeabi-v7a`.
- **WebView:** Android 8.1 (API 27) підтримує лише `com.android.webview` до Chromium 138 включно.
- **Екран:** Ємнісний сенсорний екран із діагоналлю 8,0 дюйма та роздільною здатністю 1280×800. Профіль вимикає його за допомогою `KEYCODE_SLEEP`.
- **Датчики:** Зовнішньої освітленості, наближення та руху самої панелі. Жоден звіт власника не підтверджує отримання показань у реальному часі.
- **Камера:** Фронтальна камера 5 МП зі зсувною шторкою.
- **Звук:** Два мікрофони з апаратним вимикачем і динамік потужністю 10 Вт. Жоден звіт власника не підтверджує роботу камери чи мікрофонів.
- **Недоступні:** Вбудовані реле та радіомодулі Zigbee чи Thread.
