---
title: Профілі панелей від спільноти
description: Імпортуйте профіль спільноти, переважно для панелей без вбудованого профілю, або ввімкніть камеру, яку не вказано в профілі.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Огляд
  order: 0
---

Знайдіть свою панель у [каталозі](#catalogue), завантажте її файл YAML і виконайте кроки для своєї версії. Якщо вашої панелі немає в каталозі, ви можете [написати профіль](/uk/reference/profiles/).

Застосунок панелі ніколи не вибирає ці профілі автоматично. Профіль може описувати модифіковану панель або одну встановлену систему, про яку повідомив користувач. Наявність панелі в каталозі не означає, що застосунок панелі ha-paneld працює на ній у заводській конфігурації.

<a id="trying-a-community-profile-safely"></a>

## Безпечне випробування профілю спільноти

Робіть це лише тоді, коли хтось може бачити панель і торкатися її. Дотримуйтеся [переліку перевірок профілю](/uk/reference/profiles/testing/).

Перед імпортом прочитайте YAML. Зазначені в ньому прошивка, модифікації та всі правила однієї повної [групи зіставлення](/uk/reference/profiles/format/#match) мають відповідати вашій панелі.

Щоб переглянути значення параметрів панелі, відкрийте `http://<panel-ip>:8888/diag`. Наприкінці поля `Device` вказано модель, а за нею в дужках — пристрій. `Firmware` — це `build_display`, а `ha-paneld` — версія застосунку. Щоб дізнатися значення параметра з назвою `ro.…` у каталозі, виконайте `adb shell getprop`, додавши після команди назву параметра.

<a id="released-panel-app-10"></a>

### Застосунок панелі 1.0 (випущена версія)

1. У Home Assistant відкрийте сторінку пристрою панелі, виберіть **Відвідати**, потім відкрийте **Профіль**. Або відкрийте `http://<panel-ip>:8888/profiles` (типовий порт).
2. Експортуйте активну редакцію й [зробіть повну резервну копію панелі](/uk/manage/updates-and-recovery/#make-a-backup).
3. Виберіть **Імпорт**, потім **Перевірити YAML**. Не продовжуйте, якщо ідентифікаційні дані збігаються не повністю, бракує потрібного драйвера або повідомлено про небезпечне зіставлення вводу.
4. Виберіть **Зберегти редакцію**.
5. Виберіть **Активувати**. Застосунок панелі перезапуститься.
6. Перевірте активну редакцію, потім випробуйте елементи керування й сутності Home Assistant. Успішна активація не доводить, що всі вони працюють.
7. Перевірте дію кнопки **Відкотити**, перш ніж залишати панель без нагляду. Якщо застосунок не запуститься належним чином, він може самостійно повернутися до останнього робочого профілю.

**Автоматичний вибір** повертає панель до вбудованого профілю або до Generic, якщо жоден вбудований профіль не підходить.

<a id="panel-assistant-11-with-the-11-panel-app"></a>

### Panel Assistant 1.1 із застосунком панелі 1.1

1. [Зробіть повну резервну копію панелі](/uk/manage/updates-and-recovery/#make-a-backup).

   У Home Assistant відкрийте **Усі панелі** → **Профілі**, потім активний профіль. Скопіюйте весь його текст і збережіть разом із новим YAML.

2. Виберіть **Новий профіль** і замініть текст у редакторі новим YAML.
3. У полі **Перевірити на** виберіть панель і натисніть **Перевірити**. Не продовжуйте, якщо бракує потрібного драйвера або повідомлено про небезпечне зіставлення вводу.

   Під час перевірки кнопкою **Перевірити** ви не отримаєте попередження, якщо профіль призначено для іншого обладнання, тому самостійно звірте правила зіставлення.

4. Виберіть **Зберегти профіль**. Якщо натомість відредагувати спільний профіль, зміни можуть поширитися на всі панелі, яким його призначено.
5. Натисніть кнопку **Випробувати на** з назвою вашої панелі. Застосунок панелі перезапуститься.
6. Перевірте, яка редакція працює, потім випробуйте елементи керування й сутності Home Assistant. Успішна активація не доводить, що всі вони працюють.
7. Випробуйте повернення до попереднього профілю, перш ніж залишати панель без нагляду. У розділі **Ваші панелі** виберіть **Автоматично** або попередній профіль панелі.

В обох версіях, якщо екран згасне або перестане реагувати, виконайте [ці кроки для відновлення](/uk/reference/profiles/testing/#the-panel-is-dark-or-unresponsive).

<a id="enabling-the-camera-on-a-panel-whose-profile-does-not-declare-one"></a>

## Увімкнення камери, яку не вказано в профілі панелі

На більшості панелей із робочою камерою змінювати профіль не потрібно. Якщо камера недоступна для вибору, відкрийте сторінку пристрою панелі в Home Assistant, виберіть **Відвідати**, потім **Налаштування**. На картці «Камера» буде вказано одну з таких причин:

- **Профіль приховує камеру.** `hardware.camera: false` позначає пристрій, непридатний для знімання приміщення, наприклад пристрій захоплення HDMI. Щоб камера стала доступною для вибору, видаліть цей рядок або встановіть значення `true`.
- **Android не знайшов жодної камери.** Якщо панель має камеру, задайте `hardware.camera: true` у її профілі.
- **Android ще не відповів.** Зачекайте кілька секунд і перезавантажте сторінку **Налаштування**.

Щоб змінити профіль, створіть його копію, відредагуйте її та застосуйте на панелі за [інструкцією для 1.1](/uk/reference/profiles/#panel-assistant-11) або [інструкцією для 1.0](/uk/reference/profiles/#panel-app-10). Параметр `hardware.camera` описано в [довіднику формату](/uk/reference/profiles/format/#platform-and-hardware).

Якщо вказати в профілі камеру, якої немає на панелі, спроба відкрити її завершиться помилкою `no_camera_id`. Коли екран вимкнений, камера працює лише за наявності справного світлодіодного індикатора на панелі.

Камера залишається вимкненою, доки ви її не ввімкнете. Якщо вмикати її через відповідну сутність Home Assistant, на екрані панелі з’явиться запит на схвалення.

<a id="catalogue"></a>

## Каталог

Усі ці профілі — чернетки. Файли без окремого посилання розміщено в [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial). Для них потрібен Panel Assistant 1.1 із застосунком панелі 1.1.

Розблокування, прошивання й обслуговування ROM тут не розглядаються.

<a id="amazon-echo-show-5--8-and-echo-spot"></a>

### Amazon Echo Show 5 / 8 і Echo Spot

Для пристроїв із MT8163, на які власник установив LineageOS 18.1. Заводська Fire OS не підтримується. Знайдіть кодову назву свого пристрою в [таблиці моделей](/uk/hardware/panels/amazon/echo-show-5-gen2/#models), потім прочитайте [примітки про перевірку профілю](/uk/reference/profiles/community/echo-show-5-gen2/).

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml): `cronos`.
- `community-amazon-echo-show-lineageos18.yaml`: `checkers`, `cronos` і `crown`.
- `community-amazon-echo-spot-lineageos18.yaml`: Echo Spot `rook`.

Для чернетки `cronos` за посиланням потрібен застосунок панелі 1.1. У версії 1.0 використовуйте [чернетку `cronos` для 1.0](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml), яка вимикає екран через `brightness-zero`.

Версія для 1.0 не перевіряє наявність LineageOS і передбачає доступ застосунків до root. Вона підходить лише за точного збігу назви моделі в Android із `AMZN Echo Show 5 (2nd Generation)`.

У Panel Assistant 1.1 усі три чернетки:

- вимагають `ro.product.system.device` та ідентифікатора збірки LineageOS;
- працюють без root через Android `AccessibilityService`, без доступу застосунку до `su`;
- за замовчуванням вимикають екран через `brightness-zero`;
- передбачають, що в `rook` немає датчика наближення, а його `OPT3001` вимірює лише освітленість;
- залишають перемикач захисної шторки камери Show 5/8 доступним лише для читання.

Чернетка `cronos` за посиланням також задає `dashboard_zoom: 85`.

<a id="aqara-magicpad-s1-and-s1-pro"></a>

### Aqara MagicPad S1 і S1 Pro

Для пристроїв, підготовлених власником. На заводських пристроях власник не має доступу до налаштування ADB. Для підготовки потрібен FEL (S1) або MediaTek BROM/fastboot (S1 Pro).

|                   | MagicPad S1                            | MagicPad S1 Pro                                   |
| ----------------- | -------------------------------------- | ------------------------------------------------- |
| Файл              | `community-aqara-magicpad-s1.yaml`     | `community-aqara-magicpad-s1-pro.yaml`            |
| Модель            | `lumi.controller.a4acn1`               | `lumi.controller.acn002` / `AIP10A`               |
| Процесор          | Allwinner R311                         | MediaTek MT8788                                   |
| Android           | 8.1                                    | 9                                                 |
| ABI               | Лише `armeabi-v7a`                     | `arm64-v8a` + `armeabi-v7a`                       |
| Датчик наближення | Інвертований `Si1151` `TYPE_PROXIMITY` | Інвертований `STK3x1x`/`EPL2219` `TYPE_PROXIMITY` |
| Радіомодуль       | UART `EFR32MG21` на `/dev/ttyS2`       | Немає радіомодуля Zigbee                          |
| Реле              | Немає                                  | Немає                                             |

### JBL Link View

- `community-jbl-link-view.yaml`: підготовлені власником пристрої `opal` з Android Things 8.1 (`OIMK.211005.001`).
- Профіль вимагає, щоб значенням `ro.oem.product.brand` було `jbl` незалежно від регістру, тому він ніколи не підходить для Lenovo Smart Display 8/10.
- Вимикає екран через `brightness-zero`.
- Залиште `com.google.android.things.sparrow.oem` увімкненим. Див. [примітки про перевірку профілю](/uk/reference/profiles/community/jbl-link-view/).

### Lenovo Smart Clock 2

- `community-lenovo-smart-clock-2.yaml`: підготовлені власником пристрої `CD-24502F` (`Helios`) зі штатною версією Android 10 Go.
- Профіль призначено для 32-бітного застосунку головного екрана або режиму кіоску на `armeabi-v7a` без root. Див. [примітки про перевірку профілю](/uk/reference/profiles/community/lenovo-smart-clock-2/).

<a id="lenovo-smart-display-7-8-and-10"></a>

### Lenovo Smart Display 7, 8 і 10

- `community-lenovo-smart-display-8-10.yaml`: підготовлені власником пристрої 8 (`amber`) і 10 (`blueberry`) з Android Things `OIMK`.
- `community-lenovo-smart-display-7.yaml`: підготовлені власником пристрої 7 (`ivy`) лише з `OIMC`. Профіль не підходить для системи `ivy-aosp81` від спільноти.
- Звірте номер моделі й прошивку з [примітками про перевірку профілів](/uk/reference/profiles/community/lenovo-smart-display/).
- Обидва профілі підтримують лише 32-бітну архітектуру `armeabi-v7a` і вимикають екран через `brightness-zero`.
- Залиште `com.google.android.things.sparrow.oem` увімкненим.

### Lenovo ThinkSmart View

[`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) призначено для пристроїв, на які власник установив LineageOS 15.1 (Android 8.1). Профіль відповідає `lenovo starview` / `starfire`.

- Вимикає екран через `KEYCODE_SLEEP`.
- Дотик не пробуджує панель, а кнопка гучності пробуджує.
- Учасник спільноти підтвердив, що з Home Assistant можна зменшувати яскравість, вимикати екран і пробуджувати панель. Див. [кроки налаштування](/uk/reference/profiles/community/lenovo-thinksmart-view/).

Для чернетки за посиланням (`0.4.1`) потрібні застосунок панелі 1.1 і `ro.lineage.device=starfire`. У версії 1.0 використовуйте [чернетку `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml).

### Portworld YC-SM10P

[`community-yc-sm10p.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-yc-sm10p.yaml) призначено для версії [Portworld YC-SM10P](/uk/hardware/panels/portworld/yc-sm10p/) із RK3566 та Android 11. Застосункам потрібен доступ до root. У версіях 1.0 і 1.1 використовуйте той самий файл.

### Raspberry Pi 4

[`community-rpi4-konstakang-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-rpi4-konstakang-lineageos.yaml) призначено для KonstaKANG LineageOS (Android 16) з окремо придбаним сенсорним екраном. Дотик пробуджуватиме екран лише після того, як ви додасте для нього файл конфігурації вводу Android. У версіях 1.0 і 1.1 використовуйте той самий файл.

### Sunworld YC-SM55P

Спочатку випробуйте вбудований профіль `sunworld-p76s01`. Починаючи з версії застосунку панелі 1.0.10, він розпізнає YC-SM55P і YC-SM08P за префіксом `P76S01-` у відображуваній назві збірки. У версії 1.1 він також зчитує показники датчика руху, якщо той установлений.

[`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) створено на основі 5,5-дюймової панелі YC-SM55P із процесором RK3576S, що належить одному з учасників спільноти.

- У цій моделі використано плату Portworld P76S01, яку також установлено у 8-дюймовій YC-SM08P та її варіантах під марками Wiren Board, ALLNET і herry-24.
- Додаткові датчики й камера залишаються вимкненими до перевірки на реальній панелі. Див. [примітки про перевірку профілю](/uk/reference/profiles/community/sunworld-yc-sm55p/).
- Для чернетки за посиланням потрібен застосунок панелі 1.1. У версії 1.0 використовуйте [редакцію `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
