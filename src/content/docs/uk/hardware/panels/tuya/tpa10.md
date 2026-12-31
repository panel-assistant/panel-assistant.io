---
title: Tuya TPA10
description: Як відкрити доступ через ADB, замінити застарілий WebView на настінній панелі Tuya TPA10 із дисплеєм 10,1 дюйма й процесором Rockchip rk3566 та перевірити, що працює на кожній версії прошивки.
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10,1 дюйма, 1920 × 1200
support: Повна
root: 'Залежить від прошивки. Повне керування обладнанням перевірено з допоміжною програмою з правами root на 2.6.8-beta.33. За повідомленнями власників, на 3.6.023 прав root немає, а застосунок працює без них.'
webview_ships_with: 'Chromium 83 на перевіреній збірці 2.6.8-beta.33; 141.0.7390.111 на 3.6.023 (за повідомленням власника)'
webview_can_reach: 'Chromium 156.0.8078.47 перевірено на 2.6.8-beta.33 після заміни з правами root і оновлення, підписаного тим самим ключем. Максимальну версію не встановлено.'
released: '2023-08 (орієнтовно)'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: 'Назва в каталозі Tuya'
  - brand: Tuya
    name: 'Control Panel MAX'
    note: 'Назва в роздрібних пропозиціях і записі FCC'
  - brand: Tuya
    name: 'T2E'
    note: 'Назва моделі в торгових каталогах і на маркетплейсах'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'Роздрібна пропозиція MOES, артикул CCP-TY10. За повідомленням власника, у комплекті панель TPA10-M2E'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Спочатку перевірте версію прошивки панелі. Ці кроки перевірено на пристрої з Android 11, [правами root](/uk/hardware/guides/root-access/) і прошивкою `2.6.8-beta.33`.

1. На цій збірці [відкрийте доступ до ADB через USB](#gaining-adb-and-root-access).
2. [Замініть WebView](#webview-update-this-first) — рушій браузера, який відображає інформаційну панель. Заводська версія застаріла для сучасної інформаційної панелі Home Assistant.
3. [Установіть застосунок панелі](/uk/install/installing-ha-paneld/).

На прошивці `3.6.023` версія WebView достатньо нова й права root не потрібні, але панель блокує встановлення застосунків через ADB. Починаючи з 1.1.0-rc2, Panel Assistant [встановлює застосунок через «Файли» на панелі](#install-on-firmware-36023) і підказує, що натискати.

Для будь-якої іншої збірки спершу прочитайте розділ [Прошивка та права root](#firmware-and-root-access). Права root можуть бути недоступні, а для оновлення WebView вони потрібні.

Не плануєте отримувати права root? Перед купівлею чи встановленням перевірте, [що працює без root](#using-panel-assistant-without-root).

TPA10 також продається під назвами TPA10-M2 (M2A, M2E, M2U, M2X), Panel MAX і SmartOS Xinch. Її FCC ID — [2A789-TPA10](https://fccid.io/2A789-TPA10), назва в реєстрі — «Control Panel MAX». Назви пакетів застосунків виробника починаються з `com.smartos.xinch`.

<a id="gaining-adb-and-root-access"></a>

## Отримання доступу до adb і прав root

Ці кроки перевірено на `2.6.8-beta.33`. Вам знадобляться комп’ютер з [`adb`](/uk/hardware/tools/) і USB-кабель. Коли панель знято з настінного кріплення, живлення можна подавати через порт USB-C.

**1. Увімкніть параметри розробника.** Відкрийте «Налаштування», _Про пристрій_ і сім разів торкніться номера збірки чи версії.

**2. Відкрийте діагностичний застосунок Tuya** в параметрах розробника (інтерфейс лише китайською). Поки застосунок відкритий, ADB через USB працює без пароля ADB панелі.

**3. Підключіть USB-кабель і перевірте права root.** Не натискайте заглиблену кнопку в отворі біля порту USB-C.

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

Якщо друга команда не виводить `uid=0`, зупиніться.

**4. Залиште ADB увімкненим після перезавантаження.** Збережіть наведений нижче скрипт як `persist-adb.sh`.

Замініть рядок `PASTE` вмістом файла `~/.android/adbkey.pub` з кожного комп’ютера, яким користуватиметеся. Кожен ключ має бути в окремому рядку.

```bash
settings put global adb_enabled 1                   # USB debugging
settings put global development_settings_enabled 1  # keep Developer options visible
setprop persist.adb.tcp.port 5555                   # network adb on :5555

mkdir -p /data/misc/adb
cat >> /data/misc/adb/adb_keys <<'KEYS'
PASTE-EACH-adbkey.pub-LINE-HERE
KEYS
chmod 640 /data/misc/adb/adb_keys
chown system:shell /data/misc/adb/adb_keys 2>/dev/null
restorecon /data/misc/adb/adb_keys 2>/dev/null

setprop ctl.restart adbd                            # apply now
echo "adb persisted: adb_enabled=$(settings get global adb_enabled) tcp=$(getprop persist.adb.tcp.port)"
```

Не закриваючи діагностичний застосунок, запустіть скрипт:

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. Підключіться через Wi-Fi.** Коли панель підключено до Wi-Fi, виконайте `adb connect <panel-ip>:5555` на одному з цих комп’ютерів.

Після скидання до заводських налаштувань ці зміни буде втрачено, тому запустіть скрипт знову.

Запропонований спільнотою спосіб визначення пароля «Увімкнути ADB» [не спрацював](https://github.com/seaky/nspanel_pro_tools_apk/issues/123) на перевіреному пристрої.

:::danger
Якщо зарано вимкнути пакети виробника `com.smartos.xinch.*`, можна втратити доступ до панелі. Робіть це в останню чергу, коли ADB вже надійно працює і ви маєте заміну апаратним кнопкам. Застосунок панелі має дії **Назад** та **Інформаційна панель**, а також сутності підсвічування кнопок і світлодіода.
:::

Якщо ADB досі працює, ви можете [знову ввімкнути вимкнений пакет](/uk/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) командою `pm enable`.

<a id="webview-update-this-first"></a>

## WebView: спочатку оновіть його

Штатний WebView на `2.6.8-beta.33` — **Chrome 83**. Ці дії замінюють його на **LineageOS System WebView 150** і потребують прав root. Жодного способу заміни без прав root не перевірено, а Panel Assistant не може виконати цю першу заміну за вас. На прошивці `3.6.023` ці дії не потрібні: за повідомленнями власників, вона постачається з WebView 141.

Під час першої спроби звичайна команда `adb install -r` завершується помилкою `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. Збірка `com.google.android.webview` встановлюється, але система ніколи її не вибирає.

Перш ніж почати, [створіть резервну копію прошивки](/uk/hardware/guides/firmware-backup-and-restore/).

**1. Завантажте WebView** на комп’ютер:

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. Підключіться й перевірте права root.** Не закривайте цей термінал до завершення всіх кроків.

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. Вимкніть verity** один раз, якщо систему панелі ще ніколи не змінювали.

Спочатку підключіть USB-кабель. Через USB команда `adb root` працює надійніше, ніж через мережу. Наведена нижче команда перезавантажить панель, тому після цього повторіть крок 2.

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. Скопіюйте новий WebView на панель і створіть резервні копії старих файлів.** Не продовжуйте, доки обидві резервні копії не буде успішно створено.

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. Замініть файл WebView.**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. Видаліть запис старого WebView із `packages.xml`.** Не редагуйте файл вручну. Якщо скрипт повідомить про помилку, зупиніться.

```bash
adb -s $IP shell "su root sh -c 'cp /data/system/packages.xml /data/local/tmp/pkgs.xml; chmod 644 /data/local/tmp/pkgs.xml'"
adb -s $IP pull /data/local/tmp/pkgs.xml packages.xml
python3 - <<'PY'
import xml.etree.ElementTree as ET
d = open('packages.xml', encoding='utf-8').read()
m = '<package name="com.android.webview"'
assert d.count(m) == 1, 'expected exactly one com.android.webview package'
s  = d.find(m); ls = d.rfind('\n', 0, s) + 1                      # start of that line
e  = d.find('</package>', s) + len('</package>'); le = d.find('\n', e) + 1  # end of its closing line
new = d[:ls] + d[le:]
ET.fromstring(new)                                                # abort if the result isn't valid XML
open('packages.xml', 'w', encoding='utf-8').write(new)
print('removed com.android.webview; XML still valid')
PY
```

**7. Поверніть файл на місце й перезавантажте панель.**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. Перевірте рушій.** Відкрийте на панелі будь-яку сторінку визначення User-Agent і знайдіть `Chrome/150.0.7871.63`.

Навіть після успішної заміни в налаштуваннях WebView в Android може досі відображатися `83.0.4103.120`.

**Якщо щось піде не так**, скопіюйте резервні копії з кроку 4 на початкові місця й перезавантажте панель:

- `/data/local/tmp/webview.bak` до `/product/app/webview/webview.apk`
- `/data/local/tmp/packages.xml.bak` до `/data/system/packages.xml`

Використовуйте ті самі команди `mount`, `chown`, `chmod` і `restorecon`, що й у кроках 5 і 7. Якщо панель не відповідає, див. [Відновлення панелі, що зависла](/uk/hardware/guides/rescue-a-stuck-panel/).

Новіші версії LineageOS встановлюються командою `adb install -r`. На перевіреній збірці оновлення до **156.0.8078.47** пройшло успішно. Запасний варіант — [Cromite 147](/uk/hardware/tools/), але тоді для запуску потоків із камер потрібно торкнутися екрана.

Якщо кілька карток камер одночасно показують відео наживо у форматі 720p, можливі пропуски кадрів. Використовуйте потоки нижчої роздільної здатності або зменште кількість карток з автоматичним відтворенням.

<a id="firmware-and-root-access"></a>

## Прошивка й доступ root

Для цієї панелі не знайдено приміток виробника до випусків прошивки. За винятком `2.6.8-beta.33`, дані в таблиці взято з повідомлень власників.

| Прошивка        | Доступ root і WebView                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2.6.8-beta.33` | Перевірено. Збірка `userdebug` із доступом до `su` в командній оболонці.                                                                                                                                                                                                                                                                                                                                                                                                    |
| `2.8.0beta9`    | [Один власник](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861) використовує цю версію на панелі з правами root. [Інший](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352) описує прошивку `userdebug` для TPA10 із `su`, яка не дозволяє застосункам користуватися цією командою.                                                                                                       |
| `2.9.604`       | [Оновлення виробника](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222) видалило `su`, вимкнуло `adb root` і повернуло старішу заводську версію WebView. Результати з Magisk різняться: [права root відновлено](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346), [права root втрачено під час другого завантаження](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250). |
| `3.0.605`       | [Власник TPA10-M3](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355) повідомляє про відсутність `su`, відхилення команди `adb disable-verity` і невідповідність підпису WebView.                                                                                                                                                                                                                                                           |
| Інші `3.x`      | [Власник TPA10-M2A](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464) повідомляє, що пароль ADB спрацював, але не надав прав root.                                                                                                                                                                                                                                                                                                         |
| `3.6.023`       | [Двоє власників TPA10-M2E](https://github.com/panel-assistant/android/issues/249) повідомляють, що прав root немає, версія WebView — 141.0.7390.111, а встановлення через ADB завершується помилкою `SHELL Not Allowed`. Застосунок [можна встановити через «Файли»](#install-on-firmware-36023).                                                                                                                                                                           |

Якщо вам потрібні права root або замінений WebView, [пропустіть оновлення виробника](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540), якщо не можете підтвердити, що воно їх збереже.

Перш ніж змінювати прошивку, прочитайте [примітки щодо резервного копіювання й відновлення TPA10](/uk/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Ніколи не стирайте `vendor_storage` і не поєднуйте файли `boot`, `dtbo` та `vbmeta` з різних апаратних ревізій, наприклад M2E і M3.

Постачальник зазначає, що TPA10-M2E і TPA10-M2U [сумісні з будинковими домофонами](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007). За повідомленням власника, відеодомофон із комплекту панелі [перестає працювати після зміни прошивки або скидання налаштувань](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695).

<a id="install-on-firmware-36023"></a>

### Установлення на прошивці 3.6.023

Ця прошивка блокує встановлення будь-яких застосунків через ADB з помилкою `SHELL Not Allowed`. Проте вбудований застосунок «Файли» на панелі дає змогу встановлювати їх без прав root. Цей спосіб знайшов spsneo, а Jonnyboyraver установив ним Panel Assistant 1.0.11, кожен на власній TPA10-M2E ([android #249](https://github.com/panel-assistant/android/issues/249)). Ми самі цей спосіб не перевіряли.

У [посібнику spsneo](https://diy.spsneo.com/tpa10-home-assistant/) описано, як увімкнути ADB на цій прошивці, і наведено пароль. Починаючи з 1.1.0-rc2, після ввімкнення ADB [виконайте встановлення як зазвичай](/uk/install/installing-ha-paneld/) і дотримуйтеся вказівок у повідомленні про застосунок «Файли».

Якщо у вас попередня версія або Panel Assistant не може відкрити застосунок «Файли», виконайте встановлення вручну. Вам знадобляться комп’ютер з [`adb`](/uk/hardware/tools/) і USB-кабель.

1. Завантажте файл `.apk` застосунку для панелі з [останнього випуску](https://github.com/panel-assistant/android/releases/latest) і перейменуйте його на `panel-assistant.apk`.
2. Виведіть панель із режиму сну, скопіюйте на неї файл, дозвольте застосунку «Файли» встановлювати застосунки й відкрийте «Файли»:

   ```bash
   adb push panel-assistant.apk /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES allow
   adb shell am start -n com.android.documentsui/.files.FilesActivity
   ```

3. На панелі натисніть **☰**, **TPA10**, **Download**, потім файл, **Установити** й **Відкрити**. Не використовуйте ярлик **Downloads**: якщо натиснути файл там, нічого не станеться. Якщо **TPA10** немає, натисніть **⋮**, а потім **Показати внутрішню пам’ять**.
4. Надайте застосунку потрібні дозволи, зокрема на встановлення власних оновлень:

   ```bash
   adb shell appops set io.panelassistant.android WRITE_SETTINGS allow
   adb shell appops set io.panelassistant.android REQUEST_INSTALL_PACKAGES allow
   adb shell cmd deviceidle whitelist +io.panelassistant.android
   adb shell pm grant io.panelassistant.android android.permission.CAMERA
   ```

5. У налаштуваннях Android на панелі надайте застосунку дозвіл **Показ поверх інших застосунків**, щоб екран міг ставати повністю чорним. Увімкніть службу спеціальних можливостей застосунку для роботи бічних кнопок.
6. На завершення видаліть копію файлу й відкличте дозвіл у застосунку «Файли». Цей крок додали ми, у повідомленнях власників його немає:

   ```bash
   adb shell rm /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES default
   ```

7. [Додайте панель](/uk/install/installing-ha-paneld/#over-the-network) у Home Assistant.

Після цього для оновлення має вистачити одного натискання на панелі. Поки що ніхто не повідомляв про оновлення на цій прошивці, тож [розкажіть нам, як воно пройде у вас](https://github.com/panel-assistant/android/issues/249).

За повідомленням Jonnyboyraver, працюють увімкнення й вимкнення екрана, регулювання яскравості, чотири бічні кнопки, датчики наближення й освітленості та знімки з камери. На цій прошивці застосунок не може керувати світлодіодом або підсвічуванням кнопок. Прошивка Tuya також досі змінює яскравість і гучність під час натискання бічної кнопки. Після повного вимкнення живлення інформаційна панель відновилася автоматично.

<a id="using-panel-assistant-without-root"></a>

### Використання Panel Assistant без root

Прошивка має дозволяти встановлення застосунків або надавати такий дозвіл застосунку «Файли», як на [`3.6.023`](#install-on-firmware-36023).

**Інформаційна панель:** штатний WebView на `2.6.8-beta.33` [застарий для сучасної інформаційної панелі](/uk/hardware/guides/home-assistant-frontend-floor/), а жодного способу заміни без прав root не перевірено. За повідомленнями власників, версія на `3.6.023` достатньо нова. Решту можливостей наведено в таблиці. У новіших збірках деякі з перелічених нижче датчиків або дозволів можуть бути недоступні.

| Функція                                                          | Без root                                                                                                               |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Наближення й освітленість                                        | Працюють                                                                                                               |
| Температура й вологість у кімнаті                                | Працюють із версії 1.1 застосунку панелі                                                                               |
| Яскравість екрана                                                | Потрібен дозвіл **Зміна системних налаштувань**                                                                        |
| Чотири бічні кнопки й кнопка «Назад»                             | Потрібно ввімкнути спеціальні можливості                                                                               |
| Камера й мікрофони                                               | Потрібні дозволи Android                                                                                               |
| Повне вимкнення екрана                                           | Потрібен дозвіл **Показ поверх інших застосунків** (за повідомленням власника на `3.6.023`), інакше екран лише тьмяніє |
| RGB-світлодіод і підсвічування кнопок                            | Потрібна допоміжна служба root                                                                                         |
| Подія помаранчевого перемикача (`KEYCODE_MUTE`) у Home Assistant | Потрібна допоміжна служба root                                                                                         |

Допоміжна служба root — [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md), невелика служба, яка працює з правами root.

<a id="hardware"></a>

## Обладнання

| Компонент               | Характеристики                                                                                                                                                                                                                                       |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Процесор                | Rockchip **rk3566**, 32-бітні застосунки (`armeabi-v7a`)                                                                                                                                                                                             |
| Дисплей                 | 10,1 дюйма, **1920×1200**, горизонтальна орієнтація, 56 Гц. Щільність в Android — **240 dpi**, рекомендовано 212                                                                                                                                     |
| Аудіо                   | **Мікрофони** й **динамік**. [Голосовий асистент](/uk/manage/voice-assistant/) працює зблизька. Уловлювання звуку здалеку та прослуховування на тлі музики не перевірено                                                                             |
| Радіоінтерфейси         | Wi-Fi, Bluetooth і BLE. **Без NFC, ІЧ-зв’язку та стільникового зв’язку.** Власник повідомляє про [Zigbee на MOES TPA10-M2E](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695). Panel Assistant його не використовує |
| Дротова мережа          | Ethernet із PoE через пакет виробника `com.smartos.xinch.platform.ethernet`                                                                                                                                                                          |
| Наближення              | Evisionics **VI5300**, датчик часу прольоту                                                                                                                                                                                                          |
| Температура й вологість | **CHT8305**                                                                                                                                                                                                                                          |
| Освітленість            | **CG5256**                                                                                                                                                                                                                                           |
| Камера                  | GalaxyCore **GC05A2 / GC5035**, 2592×1944, без спалаху й автофокуса. Є апаратний кодувальник H.264, апаратного кодувальника HEVC немає                                                                                                               |
| Випуск                  | Орієнтовно серпень 2023 року, за [записом схвалення FCC ID 2A789-TPA10](https://fccid.io/2A789-TPA10)                                                                                                                                                |

<a id="led"></a>

## Світлодіод

Передній RGB-світлодіод доступний у `/sys/class/leds/avs-pwm-led/`. Для запису використовуйте `avsux_animation`. Запис `custom_animation` до `avsux_select` може **перезавантажити панель**.

<a id="sensors"></a>

## Датчики

Щоб компенсувати вплив нагрівання самої панелі, у розширеному режимі відкрийте «Налаштування» → «Датчики» й задайте **Зсув температури в приміщенні**.

Для датчика наближення запустіть покрокове налаштування на панелі.

<a id="buttons"></a>

## Кнопки

- **Чотири бічні кнопки:** надсилають коди від `F1` до `F4`.
- **Помаранчева кнопка:** перемикач, який фізично вимикає мікрофони.
- **Кнопка в отворі:** не натискайте її. Її функцію не підтверджено, тому не покладайтеся на неї для відновлення панелі.

<a id="camera"></a>

## Камера

Камеру **за замовчуванням вимкнено**. У розділі «Налаштування» на картці камери ввімкніть перемикач **Камера**. Початкові параметри — 720p, 15 кадрів/с і 2000 кбіт/с.

Потік H.264 доступний за адресою `rtsp://<panel>:8554/live` зі звуком із кімнати, якщо мікрофон доступний і надано дозвіл на його використання.

Коли камера вмикається, угорі екрана блимає червоний індикатор. Згодом він блимає приблизно раз на хвилину, тому відсутність світла не означає, що камеру вимкнено.

Коли екран вимкнено, натомість червоним світиться RGB-світлодіод. Якщо він не може засвітитися, камера припиняє роботу.

Не показуйте відео з камери цієї панелі на її власній інформаційній панелі.
