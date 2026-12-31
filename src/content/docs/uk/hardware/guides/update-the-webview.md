---
title: Оновлення системного WebView
description: Оновіть застарілий Android System WebView, щоб на настінній панелі відображалася інформаційна панель Home Assistant.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
sidebar:
  label: Оновлення WebView
  order: 2
---

Якщо інформаційна панель порожня, відображається неправильно, на ній бракує карток або з’являється повідомлення «браузер не підтримується», оновіть **Android System WebView** на панелі. Він відповідає за відображення інформаційної панелі.

<a id="update-from-home-assistant"></a>

## Оновлення з Home Assistant

1. Відкрийте **Налаштування → Система → Оновлення** й виберіть оновлення панелі. Якщо після номера версії вказано **+ WebView**, зміниться лише WebView.
2. Установіть оновлення. На NSPanel Pro 86P або 120P воно може містити WebView. На TPA10 з `2.6.8-beta.33` спершу потрібно замінити WebView з правами root.
3. Якщо оновлення не завершується, відкрийте **Налаштування → Система → Виправлення**. Виберіть **Спробувати ще раз** у [виправленні](/uk/home-assistant/repairs/) для оновлення панелі.

Якщо на панелі є **Google Play**, оновіть _Android System WebView_ через Play Store.

Щоб дізнатися версію, виберіть **Відвідати** на сторінці пристрою панелі в Home Assistant. Відкрийте **Інформаційну панель** і знайдіть _Системний WebView_.

Намагайтеся використовувати версію WebView, вищу за [мінімальну для сучасного інтерфейсу Home Assistant](/uk/hardware/guides/home-assistant-frontend-floor/). Якщо версія нижча, інформаційна панель буде старішою й повільнішою або може взагалі не відображатися.

<a id="if-the-webview-cannot-be-updated"></a>

## Якщо не вдається оновити WebView

Починаючи з 1.1.0-rc2, Panel Assistant може встановлювати на деяких панелях застосунок із власним браузерним рушієм GeckoView. На Fire HD 10 Panel Assistant робить це автоматично, а на NSPanel Pro або TPA10 — якщо версія WebView надто стара й відхиляє оновлення. На панелі потрібно близько 1.5 GB вільного місця. Щоб вибрати цей рушій, у розділі **Усі панелі** на картці панелі встановіть для параметра **Рушій для наступного оновлення** значення **GeckoView**, якщо воно доступне.

З GeckoView сповіщення на панелі не працюють, виклики з картки «Голосове оголошення» не супроводжуються дзвінком, а під час відеовикликів передається лише звук.

<a id="stock-versions-and-known-working-replacements"></a>

## Заводські версії й відомі робочі заміни

Якщо Home Assistant не пропонує WebView, скористайтеся способом із таблиці. Роботу варіантів із позначкою «не підтверджено» ми не підтвердили на панелі.

| Панель                                          | ABI                     | Заводський WebView                                                                                                          | Як оновити                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NSPanel Pro 86P (PX30)                          | arm64-v8a               | Chromium **107.0.5304.105** на прошивках 1.5.0 і 3.5.1; **131.0.6778.200** на 4.0.12                                        | **Установіть вручну** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) ([APKMirror](https://www.apkmirror.com/apk/lineageos/android-system-webview-2/android-system-webview-138-0-7204-63-2-release/android-system-webview-138-0-7204-63-8-android-apk-download)), перевірено                                           |
| NSPanel Pro 120P (RK3326-S)                     | arm64-v8a               | Chromium **129.0.6668.70** на прошивці 4.0.12; для інших прошивок версія невідома                                           | **Установіть вручну** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk), перевірено                                                                                                                                                                                                                                      |
| Smatek T6E / S6E і Sznaner 86M (PX30)           | arm64-v8a + armeabi-v7a | `com.android.webview` на Android 8.1                                                                                        | **Установіть вручну** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (не підтверджено)                                                                                                                                                                                                                                |
| Lenovo ThinkSmart View (LineageOS 15.1)         | **лише armeabi-v7a**    | `com.android.webview` на Android 8.1                                                                                        | **Установіть вручну** [LineageOS 138.0.7204.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-138.0.7204.63.apk) (не підтверджено)                                                                                                                                                                                                                                |
| Aqara Panel Hub S1 Plus (R818)                  | **лише armeabi-v7a**    | Chromium **74.0.3729.186** (надто старий)                                                                                   | **Установіть вручну** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk), лише якщо на панелі вже працює ваша власна версія Android (не підтверджено)                                                                                                                                                                 |
| Amazon Echo Show 5/8 Gen 1 і 2 (LineageOS 18.1) | **лише armeabi-v7a**    | `com.android.webview` на Android 11                                                                                         | **Установіть вручну** [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Зважайте, що оперативної пам’яті лише 1 ГБ (не підтверджено)                                                                                                                                                                                |
| Tuya TPA10 (rk3566)                             | armeabi-v7a             | **Chrome 83** (застарий) на 2.6.8-beta.33; **141.0.7390.111** на 3.6.023 (за повідомленням власника)                        | На 2.6.8-beta.33 потрібна [одноразова заміна з правами root](/uk/hardware/panels/tuya/tpa10/#webview-update-this-first) на [LineageOS 150.0.7871.63](https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk). Система відхиляє звичайне встановлення з APK-файлу. Після цього вдалося оновити WebView до 156.0.8078.47 пакетом із тим самим підписом |
| Electron WF1589T (rk3576)                       | arm64-v8a               | Google Play WebView                                                                                                         | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                                   |
| ZHICAI SMT1019 / WF2489T (rk3576)               | arm64-v8a               | `com.google.android.webview` **124.0.6367.179** на Android 14                                                               | **Google Play**. Не встановлюйте `com.android.webview` вручну, бо панель може його не вибрати                                                                                                                                                                                                                                                                                                                     |
| ZX-SMT156 (RK3566_T)                            | arm64-v8a               | Google WebView **149.0.7827.164** (за повідомленням власника)                                                               | **Google Play**                                                                                                                                                                                                                                                                                                                                                                                                   |
| Sunworld YC-SM55P (P76S01)                      | **лише arm64-v8a**      | `com.google.android.webview` на Android 14                                                                                  | **Google Play**. Ніколи не встановлюйте `com.android.webview` вручну, бо Android його ігнорує                                                                                                                                                                                                                                                                                                                     |
| Shelly Wall Display, оригінальний (MT6580)      | armeabi-v7a             | **Невідомо** (Android 7)                                                                                                    | [Офіційний ZIP Shelly](https://repo.shelly.cloud/firmware/SAWD-0A1XX10EU1/stable/SAWD-0A1XX10EU1-WebViewUpdate.zip), `com.google.android.webview` **119.0.6045.194** (не підтверджено). Установіть його **до** `2.8.x` або повторно встановіть `2.8.x` після нього, щоб зберегти сертифікат `ISRG Root X2`. Див. [WebView на Shelly](/uk/hardware/panels/shelly/#webview)                                         |
| Shelly Wall Display X2 (SC7731E)                | armeabi-v7a             | **Невідомо** (Android 8.1)                                                                                                  | Спосіб не визначено                                                                                                                                                                                                                                                                                                                                                                                               |
| Shelly Wall Display X2i (RK3326-S)              | arm64-v8a               | Chromium **131.0.6778.200** на заводській прошивці 2.5.4                                                                    | До версії прошивки 2.8.5 доступний лише WebView **131** від виробника. У прошивці 2.8.5 власник може вибрати WebView у налаштуваннях, але доступних постачальників не перевірено                                                                                                                                                                                                                                  |
| Shelly Wall Display X1i                         | arm64-v8a               | **Невідомо** (Android 11)                                                                                                   | Спосіб не визначено                                                                                                                                                                                                                                                                                                                                                                                               |
| Shelly Wall Display XL                          | arm64-v8a               | Google WebView **131.0.6778.105** (за повідомленням власника)                                                               | Спосіб не визначено                                                                                                                                                                                                                                                                                                                                                                                               |
| Smatek S9E (rk3566)                             | **arm64-v8a**           | Chromium **83.0.4103.120** на прошивці 2024-07; **131.0.6778.200** на прошивці 2025-12                                      | Спосіб не визначено                                                                                                                                                                                                                                                                                                                                                                                               |
| Meta Portal Gen 1, Gen 2, Go, Plus Gen 2        | arm64-v8a + armeabi-v7a | `com.facebook.portal.webview`; Chromium **131.0.6778.39** на 10-дюймовій моделі 2-го покоління з прошивкою 3051355900018050 | **Лише оновлення від Meta**. Засіб оновлення Meta встановив WebView 16.0.1 (Chromium **138.0.7204.180**) на перевіреній 10-дюймовій моделі 2-го покоління. Інші моделі не перевірено                                                                                                                                                                                                                              |
| Amazon Fire HD 10 (11-те покоління, `KFTRWI`)   | arm64-v8a + armeabi-v7a | `com.amazon.webview.chromium`, Chromium **120** на Fire OS 7.3.3.1 (`PS7331.4494N`)                                         | **Лише через Amazon OTA або Appstore**. Не встановлюйте вручну `com.android.webview` або `com.google.android.webview`                                                                                                                                                                                                                                                                                             |

Chromium 138 — остання основна версія для Android 8 і 9. Вона більше не отримує виправлень безпеки. За самою версією Android не можна визначити, чи прийме панель новіший WebView. Якщо в рядку вашої панелі вказано **Спосіб не визначено**, нам не відомо про робочу заміну, тому не встановлюйте її вручну.

Якщо вашої панелі немає в списку, ми не маємо для неї підтвердженої заміни.

<a id="provider-regimes"></a>

## Правила вибору постачальника

Android ігнорує або відхиляє WebView, який не приймає прошивка. Установлюйте лише пакет, указаний у рядку вашої панелі.

<a id="vendor-locked-panels"></a>

### Панелі, що підтримують лише WebView від виробника

Meta Portal і Fire HD 10 приймають лише WebView від свого виробника. Замінити його можна лише оновленням від виробника.

### Shelly Wall Display V2

На панелях V2 (X1i, X2i, XL, U1 і D1) із прошивкою 2.8.5 або новішою скористайтеся налаштуваннями WebView у прошивці.

<a id="manual-fallback"></a>

## Запасний спосіб ручного встановлення

Виконуйте ці кроки, лише якщо в таблиці вказано **Установіть вручну**. Вам потрібен комп’ютер з інструментом Android `adb`. [Увімкніть налагодження](/uk/install/prepare-a-panel/) на панелі, а потім [установіть `adb` і підключіться до панелі](/uk/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="sideload-and-verify"></a>

## Ручне встановлення й перевірка

1. Завантажте збірку за посиланням у рядку вашої панелі.

   Якщо виберете іншу збірку **Android System WebView**, її пакет має називатися **`com.android.webview`**. ABI має відповідати вказаному в таблиці, а збірка має бути підписана тим самим ключем, що й установлений WebView. Збірки 150 потребують Android 10 або новішої версії.

   Cromite 147 блокує автоматичне відтворення, тому потоки з камер Home Assistant не запускаються автоматично.

2. Установіть збірку, указавши назву завантаженого файлу:

   ```sh
   adb install -r android-system-webview.apk
   ```

   - `signatures do not match`: панель не може прийняти цю збірку. Зупиніться на цьому. Заміна через root для TPA10 не є універсальним способом для інших панелей.
   - `INSTALL_FAILED_NO_MATCHING_ABIS`: файл має невідповідний ABI.

3. Перевірте активний WebView і його версію в рядку `Current WebView package`:

   ```sh
   adb shell dumpsys webviewupdate
   ```

4. Якщо старий WebView досі активний, відкрийте **Параметри розробника → Реалізація WebView**. Якщо в списку є кілька варіантів, виберіть новий або виконайте команду:

   ```sh
   adb shell cmd webviewupdate set-webview-implementation com.android.webview
   ```
