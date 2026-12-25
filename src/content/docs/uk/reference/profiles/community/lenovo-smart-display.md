---
title: Lenovo Smart Display 7, 8 і 10
description: Профілі спільноти для підготовлених власниками Lenovo Smart Display 7 (ivy), 8 (amber) і 10 (blueberry).
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ці профілі працюють лише на дисплеях, на які власник уже встановив збірку Android Things 8.1 типу `userdebug`. Заблокована заводська прошивка не підтримується, і жоден із профілів їй не відповідає. Panel Assistant не розблоковує й не прошиває ці дисплеї.

Профілі створено на основі аналізу прошивки й не перевірено на обладнанні. Застосунок панелі ніколи не вибирає їх автоматично.

<a id="import-the-profile"></a>

## Імпорт профілю

Для обох профілів потрібен Panel Assistant 1.1.

1. Порівняйте характеристики своєї панелі зі значеннями в рядку **Мають збігатися всі значення** нижче, не зважаючи на регістр літер. Кнопка **Перевірити** на кроці 3 цього не перевіряє.

   На [сторінці спільноти](/uk/reference/profiles/community/#trying-a-community-profile-safely) показано, де знайти основні характеристики. Щоб дізнатися значення `oem_product_name`, виконайте `adb shell getprop ro.oem.product.name`.

2. Завантажте файл для своєї моделі з [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial).
3. Щоб імпортувати його, дотримуйтеся [інструкцій для профілів спільноти](/uk/reference/profiles/community/#trying-a-community-profile-safely).
4. Активуйте профіль лише тоді, коли можете бачити панель і торкатися її.

<a id="models-and-match-rules"></a>

## Моделі й правила зіставлення

|                              | Smart Display 8 (`amber`) і 10 (`blueberry`)                                                                                                                                                                        | Smart Display 7 (`ivy`)                                                                                                                                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Файл профілю                 | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                          | `community-lenovo-smart-display-7.yaml`                                                                                                                   |
| Номери моделей               | `SD-8501F` (8"), `SD-X701B` / `SD-X701F` (10")                                                                                                                                                                      | `CD-17302F` (7")                                                                                                                                          |
| Мають збігатися всі значення | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`, `sd-x701b` або `sd-x701f` + `build_display` починається з `oimk` + `build_type: userdebug` або `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` починається з `oimc` + `build_type: userdebug` або `eng` |
| Чип                          | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                                                      | MediaTek `MT8167S` (плата `mt8516`)                                                                                                                       |
| Android                      | Android Things 8.1 (`OIMK`, API 27)                                                                                                                                                                                 | Android Things 8.1 (`OIMC`, API 27)                                                                                                                       |
| Дисплей                      | 800×1280 (8,0") або 1200×1920 (10,1")                                                                                                                                                                               | 600×1024 (7,0")                                                                                                                                           |

Для всіх трьох моделей:

- **Застосунки:** лише 32-бітні `armeabi-v7a`.
- **Датчик освітленості:** `TYPE_LIGHT` через `com.google.android.things.sparrow.oem` (VCNL4200 на моделі 7).
- **Вимкнення екрана:** прошивка не дозволяє перейти у звичайний режим сну, тому профіль використовує `brightness-zero`. Підсвічування повністю гасне. Щоб пробудити панель, торкніться екрана. Якщо натомість вимкнути живлення екрана на моделях 8 і 10, пробудження дотиком теж перестане працювати.
- **WebView:** лише `com.android.webview`, до Chromium 138.

8-дюймовий пристрій може визначатися як `Lenovo Smart Display 10`. Для обох розмірів підходить той самий профіль.

Дві версії не відповідають правилам зіставлення:

- **M10 для Японії (`SD-X501F`):** не може відтворювати звук через динамік.
- **Smart Display 7 з `ivy-aosp81`:** вам потрібна власна копія профілю. Змініть у ній правила зіставлення, спосіб вимкнення екрана, рекомендації щодо пакетів і обмеження версії WebView відповідно до цієї збірки. Вона підтримує стандартний режим сну Android.

<a id="packages-you-can-disable"></a>

## Пакети, які можна вимкнути

Ніколи не вимикайте `com.google.android.things.sparrow.oem`. Без нього датчик освітленості й кнопки гучності перестануть працювати. На моделях 8 і 10 також залиште ввімкненим `com.google.assistant.gallium.client.androidthingshost`.

На всіх трьох моделях можна безпечно вимкнути:

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

Лише на окремих моделях можна безпечно вимкнути:

- **Smart Display 8 і 10:** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7:** `com.google.android.apps.quartz` і `com.google.assistant.core`

<a id="known-problems"></a>

## Відомі проблеми

- **Застарілий WebView:** [оновіть WebView](/uk/hardware/guides/update-the-webview/). Вбудований у застосунок засіб відображення теж його використовує. У цьому посібнику немає жодної збірки, сумісність якої з цими дисплеями підтверджено.
- **Сертифікати Let's Encrypt:** у системі немає `ISRG Root X2`. Зворотний проксі має надавати типовий сертифікат із ланцюжком до `ISRG Root X1`.
- **На моделях 8 і 10 мікрофон надто тихий для голосового керування:** відредагуйте `/system/etc/mixer_paths.xml`. Додайте `DEC1 Volume=108` і `DEC2 Volume=108` до `speaker-dmic-endfire-TERT_MI2S_TX`.
- **Немає екранної клавіатури:** на 10-дюймовій моделі `SD-X701B` зі збіркою `OIMK` клавіатура Lenovo може не з’являтися. Скористайтеся іншим застосунком клавіатури або налаштуйте Wi-Fi через ADB.
- **Годинник показує час із похибкою в одну годину:** перехід на літній час може працювати неправильно, доки ви не оновите `/system/usr/share/zoneinfo/tzdata`.
