---
title: 'Amazon Fire HD 10 (11-те покоління)'
description: 'Технічні характеристики та посібник із налаштування настінної панелі для Amazon Fire HD 10 (11-те покоління, 2021, KFTRWI / trona) на Fire OS 7.3.3.1: Smart Suspend, Doze, обмеження екрана блокування, Show Mode, розташування датчика Холла, догляд за акумулятором і безпечне обмеження пакетів виробника.'
vendor: Amazon
model: 'Fire HD 10 (11-те пок.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 дюйма, 1200 × 1920'
support: Не перевірено
root: 'Відсутній на стандартній Fire OS (заблокований завантажувач, примусовий SELinux); для налаштування достатньо USB ADB'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 на Fire OS 7.3.3.1'
webview_can_reach: "Прив'язано до com.amazon.webview.chromium; оновлення надходять лише через Amazon OTA або Amazon Appstore (нижче за мінімальну вимогу сучасного інтерфейсу Home Assistant 2026.12 — Chromium 132)"
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11-те пок.)'
  order: 1
sourceCommit: bd5ac5abbd7346dafdbce5edf7ef35db32473cc6
---

:::note
**Не протестовано.** Уся інформація на цій сторінці отримана зі статичного аналізу стандартної Fire OS 7.3.3.1 (`PS7331.4494N`, Android 9 / API 28) та опублікованих апаратних специфікацій; фізичний пристрій на нашому стенді ще не запускався. У Panel Assistant 1.1 вбудований профіль `amazon-fire-hd-10-trona` автоматично відповідає моделі `KFTRWI` на платі `trona`. Він не підходить для Fire HD 10 Plus 11-го покоління (`KFTRPWI`) або інших поколінь Fire.
:::

Amazon Fire HD 10 (11-те покоління, 2021, модель `KFTRWI`, кодова назва `trona`) — це споживчий планшет із 10,1-дюймовим екраном 1200×1920 на базі MediaTek MT8183 із 3 ГБ оперативної пам'яті, 32 ГБ внутрішнього накопичувача eMMC, датчиком освітленості, акселерометром, акумулятором на 6300 мА·год, подвійними мікрофонами та передньою й задньою камерами. На відміну від пристроїв Echo Show на Fire OS, стандартна Fire OS на Fire HD 10 надає параметри розробника та налагодження по USB, тому Panel Assistant можна встановити безпосередньо через USB без розблокування чи перепрошивання планшета.

Використання планшета Fire як цілодобової настінної панелі Home Assistant потребує обходу кількох стандартних налаштувань живлення, екрана блокування та лаунчера Fire OS. Пройдіть контрольний список [налаштування настінної панелі](#wall-panel-setup-on-fire-os-7331) нижче перед монтажем планшета на стіну.

## Короткий огляд апаратного забезпечення

|                          |                                                                                                                                                                                                |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Модель                   | `KFTRWI` (`ro.product.device=trona`, `ro.product.board=trona`, пакет `com.amazon.trona.android.os`)                                                                                            |
| SoC                      | MediaTek **MT8183**, 8 ядер (4× Arm Cortex-A73 + 4× Arm Cortex-A53)                                                                                                                            |
| ОЗП                      | **3 ГБ** (близько 2,86 ГБ доступно, без swap)                                                                                                                                                  |
| Накопичувач              | **32 ГБ** eMMC (`24 GiB` `/data`, ext4 із `noatime`, без `dirsync`, без `discard`); примусовий SELinux блокує вузли зносу eMMC у sysfs, тому телеметрія використовує `StatFs`                  |
| Дисплей                  | **1200×1920** нативний портретний IPS LCD, 10,1 дюйма, базова щільність 240 dpi, 60 Гц, підтримка автоповороту; яскравість через `Settings.System` (`3`–`255`, за замовчуванням `77`)          |
| Android                  | **9** (API 28) / Fire OS **7.3.3.1** (`PS7331.4494N`), релізна збірка `user`, SELinux enforcing, `arm64-v8a` + `armeabi-v7a`                                                                   |
| WebView                  | **Лише `com.amazon.webview.chromium`** (Chromium **120** у `PS7331.4494N`); Google Play та AOSP `com.android.webview` вибрати неможливо                                                        |
| Кореневі TLS-сертифікати | 134 системні ЦС, включно з **ISRG Root X1** (`6187b673.0`); **ISRG Root X2** (`8794b4e3.0`) відсутній                                                                                          |
| Датчики                  | **Освітленості** (`TYPE_LIGHT`, MTK), **акселерометр** (`TYPE_ACCELEROMETER`, MTK), **магнітний датчик Холла для чохла**. **Немає датчика наближення, гіроскопа та компаса**                   |
| Камери                   | **2 МП фронтальна** (`Camera2 FULL`, 1600×1200, опціональний відеопотік або пробудження за рухом) і **5 МП основна** (`Camera2 FULL`, 2592×1944, перекривається при монтажі врівень зі стіною) |
| Аудіо                    | Подвійні вбудовані мікрофони, динаміки, роз'єм 3,5 мм, USB-C і Bluetooth-аудіо; **25 кроків гучності медіа** (`ro.config.media_vol_steps=25`) з активним обмеженням безпечної гучності         |
| Акумулятор               | **6300 мА·год** Li-ion, доступний через `BatteryManager` (сутності рівня заряду, стану, температури, здоров'я та зовнішнього живлення в Home Assistant)                                        |
| Бездротові інтерфейси    | Дводіапазонний Wi-Fi (`wlan0`), Bluetooth / BLE; дротовий Ethernet можливий через розгалужувач USB-C OTG Ethernet/PD                                                                           |
| Роз'єми                  | **USB-C** (ADB, заряджання, OTG, виявлення вологи), слот microSD, аудіороз'єм 3,5 мм                                                                                                           |
| Кнопки                   | Живлення, Гучність +, Гучність −; вібромотор відсутній                                                                                                                                         |
| Root                     | Відсутній на стандартній Fire OS (заблокований завантажувач, `ro.adb.secure=1`, примусовий SELinux)                                                                                            |

<a id="wall-panel-setup-on-fire-os-7331"></a>

## Налаштування настінної панелі на Fire OS 7.3.3.1

### 1. Увімкніть налагодження по USB і встановіть Panel Assistant

1. Відкрийте **Settings › Device Options › About Fire Tablet** і натисніть **Serial Number** сім разів, щоб розблокувати Developer Options.
2. Відкрийте **Settings › Device Options › Developer Options** і ввімкніть **Enable ADB** (налагодження по USB).
3. Підключіть планшет до комп'ютера кабелем передачі даних USB-C, підтвердьте запит налагодження на екрані та встановіть Panel Assistant за допомогою [USB-інсталятора](/uk/install/install-over-usb/).

Оскільки стандартна Fire OS не має root-доступу та скидає мережевий ADB після перезавантаження, будьте готові повторно підключити кабель USB, якщо перезавантаження перерве мережеве налагодження перед оновленням застосунку (див. [панель, яку неможливо оновити](/uk/manage/updates-and-recovery/#панель-яку-неможливо-оновити)).

### 2. Вимкніть Fire OS Smart Suspend (запобігає нічному відключенню Wi-Fi)

Fire OS за замовчуванням вмикає **Smart Suspend** (`config_smartsuspend_enabled=1`, `config_smartsuspend_autowifiEnabled=1`, попередньо задано нічний розклад). Якщо залишити цю функцію активною, планшет вимикатиме Wi-Fi під час простою та вночі, через що панель переходитиме в офлайн у Home Assistant.

Вимкніть Smart Suspend у **Settings › Battery › Smart Suspend**. Там, де це дозволено через ADB, можна також перевірити `smartsuspend_enabled=0` і `smartsuspend_auto_wifi_enabled=0` або не давати планшету переходити в режим сну під час живлення від мережі.

### 3. Додайте Panel Assistant у винятки Doze (Fire OS Smart Idle)

Fire OS встановлює `config_AmazonSmartIdle_bypass_motion=true`, що дозволяє нерухомому настінному планшету швидко переходити в Deep Doze, навіть коли датчики руху не фіксують активності. Вимкніть оптимізацію батареї для Panel Assistant у налаштуваннях Fire OS або додайте його до білого списку Doze через USB ADB:

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. Обмеження накладання поверх екрана блокування та реклама Special Offers

Fire OS встановлює `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true`, забороняючи стороннім застосункам відображатися поверх екрана блокування (`FLAG_SHOW_WHEN_LOCKED`). Планшети Fire з підтримкою реклами також запускають Special Offers (`com.amazon.kindle.kso`), який показує рекламу на екрані блокування і не може бути вимкнений через `pm disable-user` на Fire OS 7.3.2.2+.

Для надійного пробудження одразу на панель керування використовуйте екран блокування без реклами (вимкніть Special Offers через обліковий запис Amazon або налаштування пристрою) і встановіть **Screen Lock** у значення **None**. Якщо прибрати рекламу на екрані блокування неможливо, тримайте екран увімкненим від мережевого живлення та приглушуйте його до мінімальної яскравості Panel Assistant (`3` за шкалою `3`–`255` у `Settings.System`), замість того щоб дозволяти Android засинати до екрана блокування.

### 5. Вимкніть Show Mode, Alexa Hands-Free та Screen Saver (Dreams)

Fire OS за замовчуванням активує Screen Saver / Dreams під час підключення до док-станції або зміни живлення (`config_dreamsActivatedOnDockByDefault=true`), а Show Mode (`com.amazon.alexa.multimodal.gemini`) може перехоплювати фокус переднього плану в Home Assistant після зникнення й відновлення живлення. Вимкніть **Alexa Hands-Free**, **Show Mode** і **Screen Saver / Dreams** у налаштуваннях Fire OS та за бажанням вимкніть `com.amazon.alexa.multimodal.gemini`, скориставшись списком [безпечного обмеження програм виробника](#safe-rootless-vendor-app-taming-fire-os-7322) нижче.

### 6. Уникайте магнітних кріплень поблизу датчика Холла та портів USB-C у вологих приміщеннях

Fire HD 10 оснащено магнітним **датчиком Холла** для чохла з параметром `config_lidControlsSleep=true`. Магнітне настінне кріплення поруч із датчиком Холла миттєво переводить екран у сплячий режим і конфліктує з налаштуваннями запобігання засинанню. Перевірте розташування магнітів із увімкненим екраном перед остаточним монтажем або використовуйте немагнітну настінну рамку.

Fire OS також вмикає **виявлення вологи в USB-C** (`com.amazon.feature.liquiddetection`), яке може призупинити заряджання через USB-C при виявленні вологи в роз'ємі. Будьте обережні під час монтажу у вологих ванних кімнатах або на кухнях і тримайте роз'єм USB-C сухим та добре вентильованим.

### 7. Захистіть акумулятор на 6300 мА·год за допомогою розумної розетки (20–80%)

Стандартна Fire OS не надає root-керування лімітом заряду через sysfs, тому постійне тримання планшета з Li-ion акумулятором на 6300 мА·год підключеним при 100% прискорює здуття батареї. У Panel Assistant 1.1 профіль `amazon-fire-hd-10-trona` оголошує реальний акумулятор і передає в Home Assistant сутності **Battery level**, **Battery status**, **Battery temperature**, **Battery health** і **External power**.

Підключіть зарядний пристрій планшета через розумну розетку Home Assistant і налаштуйте автоматизацію, щоб вимикати заряджання при **80%** і знову вмикати при **20%**. Стежте за сутністю температури акумулятора всередині закритих настінних рамок.

## Дисплей, аудіо, датчики, WebView і HTTPS

- **Яскравість (`3`–`255`, `Settings.System`):** Планшет не відкриває вузол `/sys/class/backlight`. Керування яскравістю працює через Android `Settings.System.SCREEN_BRIGHTNESS` з апаратним мінімумом `3` (за замовчуванням `77`), тому профіль задає `min_brightness: 3` і `backlight.route: setting`.
- **Гучність медіа (25 кроків):** Fire OS налаштовує `ro.config.media_vol_steps=25` замість 15 в AOSP, із активною безпечною гучністю медіа. Panel Assistant динамічно запитує `AudioManager.getStreamMaxVolume()`, завдяки чому відсотки гучності в Home Assistant коректно відображаються на всі 25 кроків.
- **Датчики та опціональна фронтальна камера:** Датчик освітленості (`TYPE_LIGHT`) підтримує адаптивну яскравість і передавання освітленості в люксах у Home Assistant, а акселерометр — портретний або альбомний монтаж. У пристрої **немає апаратного датчика наближення**, гіроскопа, магнітометра та вібромотора; використовуйте дотик, зовнішні тригери присутності Home Assistant або опціональну 2 МП фронтальну камеру (`Camera2 FULL`, за замовчуванням вимкнена в розділі Configure), якщо потрібні перегляд із камери чи тригери руху.
- **Телеметрія сховища:** `/data` (`24 GiB`, ext4 без `dirsync` і `discard`) має нижчий ризик зносу флеш-пам'яті, ніж 8 ГБ настінні панелі з `dirsync`. Оскільки примусовий SELinux забороняє звичайним застосункам читати `/sys/block/mmcblk0/device/{life_time,pre_eol_info}`, Panel Assistant коректно переходить на визначення вільного та загального обсягу через `StatFs("/data")` без повторюваних помилок у логах. Зверніть увагу, що `/cache` (`519 MiB`) може бути заповнений майже на 98% через підготовлені образи Fire OS OTA — це нормально для стандартної прошивки.
- **WebView (лише `com.amazon.webview.chromium`) і TLS Let's Encrypt:** `config_webview_packages.xml` дозволяє **лише `com.amazon.webview.chromium`**. Ніколи не намагайтеся вручну встановлювати `com.android.webview` або `com.google.android.webview` — Android ігнорує їх, а Panel Assistant відхиляє їх у цьому профілі. Fire OS `7.3.3.1` постачається з Chromium **120**, який сьогодні відображає панелі Home Assistant, але є нижчим за [мінімальну вимогу сучасного фронтенду](/uk/hardware/guides/home-assistant-frontend-floor/) Home Assistant (Chromium 132 у 2026.12), тому Home Assistant видаватиме застарілу збірку, доки Amazon не випустить новіший WebView через OTA або Amazon Appstore. Для зворотних HTTPS-проксі використовуйте стандартний сертифікат із ланцюжком до **ISRG Root X1** (`6187b673.0` присутній); **ISRG Root X2** (`8794b4e3.0`) відсутній у сховищі ЦС Fire OS 7.3.3.1.

<a id="safe-rootless-vendor-app-taming-fire-os-7322"></a>

## Безпечне обмеження програм виробника без root (Fire OS 7.3.2.2+)

Fire OS 7.3.2.2 і новіші версії (включно з 7.3.3.1) примусово застосовують `LauncherHijackPreventer` і `ControlProtectedPackagesCallback` у `system_server`. Спроба виконати `pm disable-user --user 0` для захищених пакетів Amazon спеціально завершується помилкою. Профіль Fire HD 10 у Panel Assistant виключає всі захищені пакети зі своїх пресетів обмеження, щоб під час початкового налаштування не виникало хибних збоїв.

- **Захищено у Fire OS 7.3.2.2+ (не намагайтеся вимикати):** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Замість спроб вимкнути Fire Launcher використовуйте режим кіоску без засинання, Screen Pinning, повернення на передній план через спеціальні можливості або налаштування Device Owner (після повного скидання до заводських налаштувань до входу в обліковий запис Amazon).
- **Залиште ввімкненими (потрібно для стабільності ОС, WebView та інтерфейсу):** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3` (Нещодавні/Огляд), `com.amazon.platform` і `com.amazon.venezia` (якщо ви покладаєтеся на Amazon Appstore для оновлень `com.amazon.webview.chromium`).
- **Безпечно вимкнути через USB ADB для виділеної настінної панелі (можна повернути командою `pm enable <pkg>`):**
  - _Рекомендовано (Show Mode, Alexa, демонстраційний режим для магазинів і телеметрія):_ `com.amazon.alexa.multimodal.gemini`, `com.amazon.dee.app`, `com.amazon.kor.demo`, `com.amazon.advertisingidsettings`, `com.amazon.hybridadidservice`, `com.amazon.device.metrics`, `com.amazon.client.metrics`, `com.amazon.wirelessmetrics.service`.
  - _Опціонально (споживчі медіа, браузер, дитячі та офісні застосунки):_ `com.amazon.kindle`, `com.amazon.mp3`, `com.amazon.cloud9`, `com.amazon.cloud9.kids`, `com.amazon.comms.kids`, `com.amazon.avod`, `com.audible.application.kindle`, `com.amazon.tahoe`, `com.amazon.imdb.tv.mobile.app`, `com.amazon.photos`, `com.amazon.ags.app`, `com.amazon.windowshop`, `com.amazon.weather`, `com.kingsoft.office.amz`.

```sh
# Example: disable the recommended Show Mode, demo and telemetry set over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```
