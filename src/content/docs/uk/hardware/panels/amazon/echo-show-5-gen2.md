---
title: Amazon Echo Show 5 (2-ге покоління, лише звіт власника про LineageOS)
description: Один звіт власника про LineageOS 18.1 на Echo Show 5 2021 року. Panel Assistant не перевірив це на пристрої; заводська Fire OS не підтримується.
vendor: Amazon
model: Echo Show 5 (2nd generation)
soc: MediaTek MT8163
screen: 5,5 дюйма 960×480
android: '11'
support: Лише звіт власника
root: Немає на заводській Fire OS; встановлена власником LineageOS 18.1 userdebug надає налагодження з правами root
webview_ships_with: 'AOSP System WebView у LineageOS 18.1 (Android 11)'
webview_can_reach: 'Поточний System WebView для Android 11 (com.android.webview або com.google.android.webview, лише 32-бітний armeabi-v7a)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2-ге покоління, cronos), 5,5 дюйма 960×480, один звіт власника про LineageOS 18.1'
covers:
  - name: Echo Show 5 (1-ше покоління)
    note: Кодова назва checkers, екран 5,5 дюйма 960×480, MT8163, лише аналіз прошивки LineageOS 18.1 (без випробувань на реальному обладнанні)
  - name: Echo Show 8 (1-ше покоління)
    note: Кодова назва crown, екран 8,0 дюйма 1280×800, MT8163, лише аналіз прошивки LineageOS 18.1 (без випробувань на реальному обладнанні)
  - name: Echo Spot (1-ше покоління)
    note: Кодова назва rook, круглий екран 2,5 дюйма 480×480, TI OPT3001 лише для вимірювання освітленості (без датчика наближення), без служби шторки камери, MT8163, лише аналіз прошивки LineageOS 18.1 (без випробувань на реальному обладнанні)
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
        notes: Власник повідомив, що застосунок добре працював із Generic. Звіт не описує перевірки інформаційної панелі, сенсорного керування чи підключення до Home Assistant.
    limitations:
      - Працює на образі LineageOS 18.1 від спільноти. Panel Assistant не має підтримуваного способу встановлення на заводську Fire OS.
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
        notes: 'За повідомленням власника, діапазон регулювання підсвічування в Android становить від 10 до 255. Про регулювання яскравості з Home Assistant окремо не повідомлялося.'
      - behavior: light
        outcome: untested
        notes: 'Android повідомляє про вхідний канал для вимірювання навколишньої освітленості. Реакцію на фактичні зміни освітленості не підтверджено.'
      - behavior: proximity
        outcome: untested
        notes: 'Про датчик наближення не повідомлялося.'
      - behavior: leds
        outcome: untested
        notes: 'Про світлодіоди не повідомлялося.'
      - behavior: relays
        outcome: untested
        notes: 'Про реле не повідомлялося.'
    limitations:
      - Діагностика власника від 12 липня показала, що попередній профіль розпізнав пристрій, коли ще постачався із застосунком. Із v0.9.5 чернетка доступна для ручного імпорту. Звіт передує цій чернетці.
      - Обидва звіти надав той самий власник про той самий пристрій другого покоління 2021 року й той самий образ LineageOS.
sourceCommit: ead1bdbb4717afd2d2256102c0163658d84a6bd9
---

Один власник повідомив про роботу ha-paneld на Echo Show 5 (2-ге покоління, 2021 рік, `cronos`) із LineageOS 18.1. Проєкт ще не підтвердив цього на пристрої. Заводська Fire OS не підтримується. Статичний аналіз образів LineageOS 18.1 від спільноти також описує споріднені моделі на MediaTek MT8163 (`checkers`, `crown` і `rook`, наведені вище), які ще не випробувано на реальному обладнанні; версії Kids і новіші покоління (як-от Echo Show 8 Gen 2 або Echo Show 5 Gen 3) не охоплено.

Радимо вибрати іншу панель для інформаційної панелі Home Assistant. Якщо ви вже маєте одну з цих моделей Echo на MT8163 із LineageOS 18.1, дивіться [профіль спільноти й поради щодо вибору](/uk/reference/profiles/community/echo-show-5-gen2/): там наведено звіт власника, обмеження чернеток профілів і варіанти з кращою підтримкою.

## Обмеження заводської прошивки

Заводська Amazon Fire OS на Echo Show та Echo Spot не надає придатного режиму розробника чи звичайного способу встановлення сторонніх застосунків Android, тому заводська прошивка не підтримується. Panel Assistant не надає інструкцій із розблокування завантажувача, перепрошивання чи встановлення іншої операційної системи. У Panel Assistant 1.1 профілі спільноти лише для імпорту вимагають установленої власником LineageOS 18.1 (`ro.product.system.device` зі значенням `checkers`, `cronos`, `crown` або `rook` разом з ідентифікатором збірки LineageOS), тому заводська Fire OS ніколи їм не відповідає (попередня чернетка `cronos` для 1.0 у `main` з’явилася до цих перевірок LineageOS).

## Моделі та ідентифікація плати

- **Echo Show 5 (1-ше покоління):** `ro.product.system.device=checkers`, `ro.product.system.model=Echo Show 5`, 5,5 дюйма 960×480, альбомна орієнтація (`amazon-checkers-lineage-18.1-checkers-v0.9`).
- **Echo Show 5 (2-ге покоління):** `ro.product.system.device=cronos`, `ro.product.system.model=Echo Show 5 (2nd Generation)`, 5,5 дюйма 960×480, альбомна орієнтація (`amazon-cronos-lineage-18.1-cronos-v0.6`).
- **Echo Show 8 (1-ше покоління):** `ro.product.system.device=crown`, `ro.product.system.model=Echo Show 8`, 8,0 дюйма 1280×800, альбомна орієнтація (`amazon-crown-lineage-18.1-crown-v0.7`).
- **Echo Spot (1-ше покоління):** `ro.product.system.device=rook`, `ro.product.system.model=Echo Spot`, круглий екран 2,5 дюйма 480×480 (`amazon-rook-lineage-18.1-rook-v0.3`). Кодова назва `rook` означає Echo Spot 1-го покоління й не охоплює Echo Show 8 (2-ге покоління).

## Довідка з обладнання для пристроїв, підготовлених власником

Наведені нижче відомості про обладнання походять зі статичного аналізу чотирьох образів LineageOS 18.1 від спільноти й не перевірені на реальному стендовому пристрої.

- **SoC та ABI:** MediaTek MT8163, Android 11 (API 30, `RQ3A.211001.001`, `userdebug`, SELinux у режимі permissive), **лише 32-бітний користувацький простір `armeabi-v7a`** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` порожній). 64-бітні виконувані файли (`arm64-v8a`) не працюватимуть. Конфігурація фреймворку Android 11 дозволяє як `com.android.webview`, так і `com.google.android.webview` (`armeabi-v7a`).
- **Підсвічування й вимкнення екрана:** Яскравість регулює стандартний параметр `Settings.System.screen_brightness` (`0`–`255`) через `mediatek,lcd-backlight`. Цей інтерфейс використовує клас LED MediaTek замість вузла `bl_power` у Linux. У прошивках із підтвердженим сенсорним контролером Goodix (`checkers`, `cronos` і `rook`) файл `goodix-ts.idc` не оголошує `touch.wake = 1`. Аналіз образів не підтвердив контролер на `crown`. Тому в Panel Assistant 1.1 профілі спільноти типово використовують `brightness-zero` без root, щоб зберегти можливість пробудження дотиком, доки стендові випробування не покажуть, чи `accessibility-lock` (`GLOBAL_ACTION_LOCK_SCREEN`) в Android 11 дає змогу пробудити екран дотиком чи потребує натискання фізичної кнопки гучності.
- **Робота без root:** Стандартна LineageOS 18.1 надає `/system/bin/adb_root` лише для налагодження через ADB, а команда `su` недоступна застосункам. У Panel Assistant 1.1 профілі спільноти працюють без root (`platform.su_form: none`, `platform.app_can_su: false`). Увімкніть Android `AccessibilityService` на панелі, щоб використовувати віддалені дотики, знімки екрана та керування панеллю навігації без доступу застосунку до `su`.
- **Типовий масштаб:** `community-cronos-lineageos18.yaml` задає `setting_defaults.dashboard_zoom: 85` для широкої й невисокої області перегляду 5,5-дюймового екрана 960×480. Echo Show 8 (`1280×800`) вміщує типові інформаційні панелі зі масштабом 100%, а для круглого екрана Echo Spot (`480×480`) потрібне окреме компонування з коротким оглядом або карткою годинника.
- **Захисна шторка камери (лише читання):** На `checkers`, `cronos` і `crown` служба `EchoParts` керує апаратним перемикачем `9` (`SW_CAMERA_LENS_COVER`). Panel Assistant вважає фізичний перемикач шторки доступним виключно для читання й ніколи не захоплює його та не записує в нього. Echo Spot (`rook`) не має служби шторки камери `EchoParts`.
- **Датчики:** На Echo Show 5/8 (`checkers`, `cronos`, `crown`) освітленість і наближення доступні через Android `SensorManager` (Solteam `JSA1214`, I2C `0x44`). На платі Echo Spot (`rook`) встановлено TI `OPT3001` (I2C `0x44`), який вимірює лише освітленість. Оптичного датчика наближення немає, тож окремий профіль вимикає його пошук. Показники на реальних пристроях ще не досліджено.
- **Кнопки, звук і температура:** Клавіші гучності й фізична кнопка вимкнення мікрофона через `gpio-keys` / `mute-gpio`; стандартні Android `AudioRecord` / `AudioTrack` (`amazon_wrapper`, з підсилювачем динаміка TI TAS5805M на `cronos`); стандартні теплові зони MediaTek у `/sys/class/thermal/thermal_zone*/temp` (тисячні частки градуса C); стандартне налагодження з правами root у LineageOS 18.1 (`/system/bin/adb_root`), коли власник увімкнув його в параметрах розробника.
- **Недоступні:** Встановлення на заводську Fire OS, вбудована команда `su` для застосунків у стандартній LineageOS 18.1, оптичний датчик наближення на Echo Spot (`rook`), виконання 64-бітних файлів (`arm64-v8a`), а також вбудовані реле, Ethernet/PoE чи радіомодулі Zigbee/Thread.
