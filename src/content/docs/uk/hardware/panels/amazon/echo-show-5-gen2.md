---
title: Amazon Echo Show 5 (2-ге покоління, лише звіт власника про LineageOS)
description: Один звіт власника про LineageOS 18.1 на Echo Show 5 2021 року. Команда Panel Assistant не перевіряла цього на пристрої. Заводська Fire OS не підтримується.
vendor: Amazon
model: Echo Show 5 (2-ге покоління)
soc: MediaTek MT8163
screen: 5,5 дюйма 960×480
android: '11'
support: Лише звіт власника
root: У заводській Fire OS немає доступу root. Установлена власником LineageOS 18.1 userdebug дає змогу налагоджувати систему з правами root
webview_ships_with: 'AOSP System WebView у LineageOS 18.1 (Android 11)'
webview_can_reach: 'Поточний System WebView для Android 11 (com.android.webview або com.google.android.webview, лише 32-бітний armeabi-v7a)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2-ге покоління, cronos), 5,5 дюйма 960×480, один звіт власника про LineageOS 18.1'
covers:
  - name: Echo Show 5 (1st generation)
    note: Кодова назва checkers, екран 5,5 дюйма 960×480, MT8163, лише аналіз прошивки LineageOS 18.1 (без випробувань на реальному обладнанні)
  - name: Echo Show 8 (1st generation)
    note: Кодова назва crown, екран 8,0 дюйма 1280×800, MT8163, лише аналіз прошивки LineageOS 18.1 (без випробувань на реальному обладнанні)
  - name: Echo Spot (1st generation)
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
      - Звіт стосується одного образу LineageOS 18.1 від спільноти. Panel Assistant не має підтримуваного способу встановлення на заводську Fire OS.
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
        notes: 'За повідомленням власника, діапазон регулювання підсвічування в Android становить від 10 до 255. Про зменшення яскравості з Home Assistant окремо не повідомлялося.'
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
      - Обидва звіти надійшли від одного власника й стосуються того самого пристрою другого покоління 2021 року та того самого образу LineageOS.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Купуєте панель для Home Assistant? Виберіть іншу в [посібнику з вибору панелей](/uk/install/supported-panels/).

Якщо ваш Echo є [у списку нижче](#models) і вже працює на LineageOS 18.1, файл налаштувань для нього знайдете в [посібнику з профілю спільноти](/uk/reference/profiles/community/echo-show-5-gen2/). Наведені в посібнику кроки стосуються лише Echo Show 5 (2-ге покоління).

Для інших трьох моделей потрібен Panel Assistant 1.1. Завантажте [файл для `checkers` і `crown`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml) або [файл для `rook`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml), а потім [імпортуйте його](/uk/reference/profiles/community/).

Fire OS, з якою постачається Echo, не підтримується. У ній немає придатного для використання режиму розробника чи звичайного способу встановлення сторонніх застосунків Android. Panel Assistant не надає інструкцій із розблокування завантажувача чи заміни Fire OS на LineageOS.

<a id="what-has-been-tested"></a>

## Що перевірено

[Один власник повідомив](https://github.com/panel-assistant/android/issues/28), що запустив застосунок для панелі (ha-paneld) на Echo Show 5 (2-ге покоління, `cronos`) із LineageOS 18.1. Команда проєкту ще не підтвердила цього на пристрої.

Інші три моделі не випробувано на реальному обладнанні. Версії Kids не охоплено. Новіші покоління, як-от Echo Show 8 (2-ге покоління) або Echo Show 5 (3-тє покоління), також не охоплено.

<a id="models"></a>

## Моделі

У Panel Assistant 1.1 профілі спільноти перевіряють `ro.product.system.device` та ідентифікатор збірки LineageOS. У попередній чернетці профілю `cronos` для застосунку панелі версії 1.0 перевірки LineageOS немає.

| Модель                       | `ro.product.system.device` | Екран                      | Проаналізований образ LineageOS              |
| ---------------------------- | -------------------------- | -------------------------- | -------------------------------------------- |
| Echo Show 5 (1-ше покоління) | `checkers`                 | 5,5 дюйма 960×480          | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5 (2-ге покоління) | `cronos`                   | 5,5 дюйма 960×480          | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8 (1-ше покоління) | `crown`                    | 8,0 дюйма 1280×800         | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot (1-ше покоління)   | `rook`                     | 2,5 дюйма 480×480, круглий | `amazon-rook-lineage-18.1-rook-v0.3`         |

<a id="hardware-details"></a>

## Відомості про обладнання

Ці відомості отримано під час аналізу чотирьох образів LineageOS. На реальному пристрої їх не перевіряли.

- **Процесор:** MediaTek MT8163, Android 11. Працюють лише 32-бітні застосунки `armeabi-v7a`.
- **WebView:** `com.android.webview` або `com.google.android.webview`.
- **Вимкнення екрана:** У профілях версії 1.1 за замовчуванням використовується `brightness-zero`, щоб зберегти можливість пробудження дотиком до отримання результатів стендових випробувань. Пробудження дотиком не підтверджено. Також невідомо, чи в режимі `accessibility-lock` екран прокидається від дотику, чи потрібно натиснути кнопку гучності.
- **Сенсорне керування:** На `checkers`, `cronos` і `rook` у файлі `goodix-ts.idc` не оголошено `touch.wake = 1`. Сенсорний контролер на `crown` не підтверджено.
- **Доступ root:** Профілі версії 1.1 працюють без root, тому застосунок не має прав root. Увімкніть службу `AccessibilityService` в Android для віддалених дотиків, знімків екрана й керування панеллю навігації. `/system/bin/adb_root` призначено лише для налагодження через ADB.
- **Розмір інформаційної панелі:** У файлі `community-cronos-lineageos18.yaml` задано `dashboard_zoom: 85`. На Echo Show 8 стандартні інформаційні панелі вміщуються в масштабі 100%. Для Echo Spot потрібне компонування з карткою короткого огляду або годинника.
- **Шторка камери:** На `checkers`, `cronos` і `crown` Panel Assistant може лише зчитувати стан фізичного перемикача. Echo Spot не має служби шторки камери.
- **Камера й мікрофон:** Роботу не підтверджено на жодній із чотирьох моделей.
- **Датчики Echo Show 5 і 8 (показники на реальних пристроях не перевірено):** Образи надають доступ до даних про освітленість і наближення (`JSA1214`). У звіті власника для Echo Show 5 (2-ге покоління) датчика наближення не зазначено.
- **Датчики Echo Spot (показники на реальному пристрої не перевірено):** Є датчик освітленості `OPT3001`, оптичного датчика наближення немає.
- **Кнопки й звук:** Клавіші гучності, кнопка вимкнення мікрофона та стандартна звукова система Android.
- **Не встановлено:** Реле, Ethernet, PoE, Zigbee і Thread.
