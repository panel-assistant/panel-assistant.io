---
title: Lenovo Smart Display 7, 8 і 10
description: Відомості, на яких ґрунтуються окремі профілі спільноти для підготовлених власниками Lenovo Smart Display 7 (ivy), 8 (amber) і 10 (blueberry).
sourceCommit: 7ecc99a0a7fea1356f88108b00aede55206eacf4
---

:::caution
Ці профілі спільноти доступні лише для імпорту й ґрунтуються на статичному аналізі збірок прошивки Android Things 8.1 (`OIMK` / `OIMC`) типу `userdebug`, які власники встановили на свої пристрої. Профілі належать до окремого рівня спільноти, не входять до комплекту, не вибираються автоматично й не перевірені проєктом на обладнанні. Panel Assistant не містить інструментів розблокування завантажувача, EDL чи прошивання. Підготовка, відновлення й обслуговування ROM виходять за межі проєкту.
:::

Розумні дисплеї Lenovo з Android Things, які втратили хмарну підтримку, належать до двох апаратних сімейств. В обох виключно 32-бітний користувацький простір `armeabi-v7a` на Android 8.1 (API 27) й однакова поведінка периферії Android Things. Моделі на 8 і 10 дюймів (`amber` та `blueberry`) використовують Qualcomm Snapdragon 624, а модель на 7 дюймів (`ivy`) — MediaTek MT8167S.

|                  | Smart Display 8 (`amber`) і 10 (`blueberry`)                                                                                                                                       | Smart Display 7 (`ivy`)                                                                                                                                                         |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Файл профілю     | `community-lenovo-smart-display-8-10.yaml` (у Panel Assistant 1.1, у [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) | `community-lenovo-smart-display-7.yaml` (у Panel Assistant 1.1, у [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) |
| Номери моделей   | `SD-8501F` (8"), `SD-X701B` / `SD-X701F` (10"), `SD-X501F` (M10 для Японії, без підсилювача динаміка)                                                                              | `CD-17302F` (7")                                                                                                                                                                |
| Відбиток профілю | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                     | `model: iot_mt8167s_xl` + `device: mt8167s_xl` або `oem_product_name: cd-17302f`, або `model: cd-17302f`                                                                        |
| SoC              | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                     | MediaTek `MT8167S` (плата `mt8516`)                                                                                                                                             |
| Android / ABI    | Android Things 8.1 (`OIMK`, API 27, `userdebug`), лише `armeabi-v7a`                                                                                                               | Android Things 8.1 (`OIMC`, API 27, `userdebug`) або збірка спільноти `ivy-aosp81`, лише `armeabi-v7a`                                                                          |
| Дисплей          | 800×1280 (8,0", `amber`) або 1200×1920 (10,1", `blueberry`)                                                                                                                        | 600×1024 (7,0", `ivy`)                                                                                                                                                          |
| Освітленість     | Android `TYPE_LIGHT` через `com.google.android.things.sparrow.oem`                                                                                                                 | VCNL4200 `TYPE_LIGHT` через `com.google.android.things.sparrow.oem` (`OIMC`) або драйвер `ivy-aosp81`                                                                           |
| Вимкнення екрана | `brightness-zero` (підсвічування 0 й чорне накладення з пробудженням дотиком)                                                                                                      | `brightness-zero` на `OIMC`, стандартний сон Android доступний на `ivy-aosp81`                                                                                                  |
| WebView / TLS    | Лише `com.android.webview` (`armeabi-v7a`, до Chromium 138) або вбудований засіб відображення. `ISRG Root X1` є, `ISRG Root X2` немає                                              | Лише `com.android.webview` (`armeabi-v7a`, до Chromium 138) або вбудований засіб відображення. `ISRG Root X1` є, `ISRG Root X2` немає                                           |

<a id="scope-and-owner-provisioned-boundary"></a>

## Сумісність і підготовка власником

Panel Assistant не розблоковує завантажувачі, не запускає завантажувачі EDL і не прошиває системні розділи. Ці профілі підходять лише після того, як власник підготує власне обладнання, установивши Android Things 8.1 типу `userdebug` (`OIMK` / `OIMC`) або повну збірку AOSP від спільноти (`ivy-aosp81`). Заблокована заводська прошивка не підтримується.

<a id="screen-off-and-wake-behaviour"></a>

## Вимкнення екрана й пробудження

У збірках Android Things `OIMK` і `OIMC` служба `PowerManagerService` відхиляє всі запити на перехід у сон (`goToSleep()` і `lockNow()`). Вимкнення живлення дисплея Himax MIPI-DSI на `amber` і `blueberry` вимикає й пробудження дотиком. Тому обидва профілі спільноти використовують `brightness-zero`: значення яскравості підсвічування `0` повністю його гасить, а чорне повноекранне накладення зберігає можливість пробудження дотиком. На 7-дюймовій моделі з повною збіркою AOSP від спільноти (`ivy-aosp81`) власники можуть налаштувати стандартний сон Android на самому пристрої.

<a id="keep-list-and-package-disable-recommendations"></a>

## Які пакети залишити, а які можна вимкнути

Обидва профілі містять необов’язкові й рекомендовані записи для вимкнення невикористовуваних пакетів оболонки й телеметрії Google та Android Things. Служба периферії виробника має залишатися увімкненою.

- **Ніколи не вимикайте `com.google.android.things.sparrow.oem`:** у збірках Android Things `OIMK` і `OIMC` в `sparrow.oem` працює драйвер PIO користувацького простору для датчика освітленості Android Things (зокрема VCNL4200 на `ivy`) і фізичних кнопок гучності. Його вимкнення порушує їхню роботу. На `OIMK` також залиште `com.google.assistant.gallium.client.androidthingshost` увімкненим.
- **Можна безпечно вимкнути на `amber` / `blueberry` (`OIMK`):** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` і `com.google.android.things.customcheckin`.
- **Можна безпечно вимкнути на `ivy` (`OIMC`):** `com.google.android.apps.quartz`, `com.google.assistant.core`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` і `com.google.android.things.customcheckin`.

<a id="hardware-notes-and-known-quirks"></a>

## Особливості обладнання

- **Як розрізнити 8-дюймову (`amber`) та 10-дюймову (`blueberry`) моделі:** власники часто використовують 10-дюймовий образ `blueberry` `OIMK` на 8-дюймовій моделі `amber`, тому `ro.oem.product.model` повертає `Lenovo Smart Display 10` на обох. Профіль зіставляє `ro.product.model=iot_msm8x53_som`, `ro.product.device=msm8x53_som` і `ro.oem.product.brand=Lenovo` (відкидаючи пристрої `iot_msm8x53_som` інших виробників) і розрізняє два розміри за фізичною роздільною здатністю дисплея (`800×1280` або `1200×1920`).
- **Японська M10 без динаміка:** `SD-X501F` (M10 для Японії) поєднує плату `blueberry` з 8-дюймовим дисплеєм і не має підсилювача динаміка, тому відтворення через динамік недоступне.
- **Підсилення мікрофонів на `amber` / `blueberry` (`mixer_paths.xml`):** заводський `/system/etc/mixer_paths.xml` не задає `DEC1 Volume` і `DEC2 Volume` для `speaker-dmic-endfire-TERT_MI2S_TX`. Типове підсилення 0 dB надто мале для слова пробудження чи захоплення голосу Assist. Для захоплення голосу на збірках `userdebug` власникам потрібно додати `DEC1 Volume=108` і `DEC2 Volume=108` у `/system/etc/mixer_paths.xml`.
- **Виключно 32-бітний користувацький простір `armeabi-v7a` і довіра TLS:** `ro.product.cpu.abilist64` порожній на всіх трьох моделях, тому 64-бітні APK й нативні пакети `arm64-v8a` не працюють. Для Android 8.1 (API 27) оновлення системного WebView обмежено збірками `com.android.webview` для `armeabi-v7a` до Chromium 138. Також можна використовувати вбудований засіб відображення для `armeabi-v7a`. У системному сховищі центрів сертифікації є `ISRG Root X1` (`6187b673.0`), але немає `ISRG Root X2` (`8794b4e3.0`). Зворотні проксі із сертифікатами Let’s Encrypt мають надавати типовий сертифікат із ланцюжком до `ISRG Root X1`.
- **IME та база часових поясів:** на 10-дюймових `SD-X701B` зі збіркою `OIMK` екранна клавіатура Lenovo може не з’являтися. Скористайтеся альтернативним IME або налаштуйте Wi-Fi через ADB. Заводські збірки `OIMK` (2021) і `OIMC` (2019) містять застарілі файли `/system/usr/share/zoneinfo/tzdata`. Якщо власник їх не оновить, перехід на літній час може давати відхилення на годину.

<a id="first-activation"></a>

## Перша активація

Дотримуйтеся [процедури з каталогу спільноти](/uk/reference/profiles/community/), щоб імпортувати `community-lenovo-smart-display-8-10.yaml` або `community-lenovo-smart-display-7.yaml` з [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) (доступні в Panel Assistant 1.1). Переконайтеся, що попередній перегляд відповідає характеристикам вашого пристрою, і активуйте профіль, поки можете бачити панель і торкатися її.
