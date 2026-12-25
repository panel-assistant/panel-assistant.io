---
title: Відновлення завислої панелі
description: Як безпечно відновити завислу настінну панель Android. Спочатку — електробезпека й способи збереження даних.
sidebar:
  label: Відновлення завислої панелі
  order: 4
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Екран чорний, головний екран завис чи оновлення зупинилося? Спочатку прочитайте наведені нижче правила безпеки.

Під’єднайте USB-клавіатуру й спробуйте [варіант A](#option-a-plug-in-a-usb-keyboard). Якщо це не допоможе, скористайтеся [варіантом B](#option-b-recover-over-adb) з комп’ютером.

<a id="safety-and-cables-first"></a>

## Спочатку подбайте про безпеку й перевірте кабелі

:::danger
**Вимкніть автоматичний вимикач електромережі** й вийміть панель із настінної монтажної коробки. Зробіть це, перш ніж відкривати задню кришку чи під’єднувати USB-кабель комп’ютера. Якщо порт USB розміщено за монтажною пластиною з контактами мережевого живлення, ніколи не під’єднуйте мережеве живлення та USB від комп’ютера одночасно.
:::

- **Використовуйте USB-кабель із підтримкою передавання даних.** Через кабель лише для заряджання комп’ютер не виявить панель.
- **Під’єднуйте комп’ютер до порту OTG.** Часто це USB-C або заглиблений micro-USB.

<a id="stage-1-rescue-without-wiping"></a>

## Етап 1. Відновлення без стирання даних

<a id="option-a-plug-in-a-usb-keyboard"></a>

### Варіант A. Під’єднайте USB-клавіатуру

Під’єднайте будь-яку стандартну USB-клавіатуру до порту USB чи OTG панелі. За потреби скористайтеся перехідником.

- **`Win + I`** відкриває налаштування Android (Android 14 і новіші).
- **`Win + N`** на старіших панелях відкриває шторку сповіщень. Натисніть значок шестірні, щоб перейти до налаштувань.
- **`Alt + Tab`** дає змогу перейти із завислого застосунку до іншого.
- **`Win + Backspace`** і **`Win + Enter`** відповідають діям «Назад» і «На головний екран».
- **Клавішами зі стрілками вгору й униз** та **Enter** переміщуйтеся меню Android Recovery.

<a id="option-b-recover-over-adb"></a>

### Варіант B. Відновіть доступ через ADB

ADB надсилає команди з комп’ютера на панель. Установіть на комп’ютері Android Platform Tools (`adb`).

- **Windows**. Завантажте [ZIP-архів Platform Tools](https://developer.android.com/tools/releases/platform-tools). Розпакуйте його в `C:\platform-tools`, потім відкрийте в цій папці **PowerShell**.
- **macOS**. Виконайте в Терміналі `brew install --cask android-platform-tools`.
- **Linux (Debian/Ubuntu)**. Виконайте `sudo apt install adb fastboot`.

Якщо у власних налаштуваннях панелі ввімкнено параметр **Тримати ADB вимкненим**, вимкніть його. Поки панель під’єднана до Home Assistant, цей параметр блокує ADB і через мережу, і через USB.

Виконайте **один** із наведених нижче блоків команд відповідно до вашого комп’ютера та способу під’єднання. Він задає значення `TARGET`, яке використовують наступні команди. IP-адресу панелі можна знайти в списку пристроїв маршрутизатора.

На таких панелях мережевий ADB уже ввімкнено під час запуску:

- Smatek S9E з версіями `1.0.2` і `1.1.0`
- Sunworld YC-SM55P з Android 14 `V0.02` (ADB через USB теж увімкнено)
- ZHICAI SMT1019 V2.0
- Sonoff NSPanel Pro з увімкненим режимом розробника

На будь-якій іншій панелі відкрийте налаштування за [варіантом A](#option-a-plug-in-a-usb-keyboard), потім [увімкніть налагодження](/uk/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

**macOS і Linux, через мережу:**

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS і Linux, через USB-OTG:**

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows PowerShell, через мережу:**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows PowerShell, через USB-OTG:**

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

У списку навпроти панелі має бути зазначено `device`. Якщо там `unauthorized`, натисніть **Дозволити** на екрані панелі. Якщо список порожній, перевірте кабель і порт OTG ще раз.

Виконайте лише ту групу команд, яка відповідає вашій проблемі. Жодна з них не стирає дані застосунків.

У Windows використовуйте `.\adb.exe -s $TARGET` замість `adb -s "$TARGET"` і `$VAR = "value"` замість `VAR=value`.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Find a package name: apps added to the panel, then disabled apps
adb -s "$TARGET" shell pm list packages -3
adb -s "$TARGET" shell pm list packages -d

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3   # replace with your panel's own launcher package
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
# List the home screens on this panel, then put the right one in HOME_ACTIVITY
adb -s "$TARGET" shell cmd package query-activities --brief -a android.intent.action.MAIN -c android.intent.category.HOME
HOME_ACTIVITY=com.android.launcher3/.uioverrides.QuickstepLauncher   # replace with your panel's own home screen
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

<a id="removing-a-broken-app-or-standalone-webview-update"></a>

## Видалення несправного застосунку чи окремого оновлення WebView

Під час видалення **безповоротно стираються локальні налаштування й дані цього застосунку**. Спочатку спробуйте наведену вище команду `pm disable-user`. Видаляйте лише несправний сторонній застосунок чи окреме оновлення WebView, дані яких не потрібно зберігати.

Щоб видалити сам Panel Assistant, скористайтеся дією **Видалити з цієї панелі** в Home Assistant. Спочатку прочитайте, [що перевірити перед видаленням](/uk/manage/removal-risks/).

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

<a id="stage-2-vendor-recovery-routes"></a>

## Етап 2. Способи відновлення від виробника

Використовуйте ці способи, лише якщо на етапі 1 до панелі не вдалося під’єднатися. **Відновлення заводського стану або запис повного образу стирає дані користувача на панелі.**

На Sonoff, Smatek S9E чи Tuya TPA10 ADB може ще відповідати. Якщо так, виконайте `adb -s "$TARGET" reboot recovery` або `adb -s "$TARGET" reboot loader`. Інакше знайдіть свою панель нижче.

Після відновлення прошивки зачекайте **від 3 до 5 хвилин** на перший запуск Android і не вимикайте живлення. Якщо перервати перший запуск, плати Sonoff і Smatek можуть знову потрапити в цикл відновлення. Перш ніж установити панель назад у настінну монтажну коробку, від’єднайте USB-кабель комп’ютера.

<a id="sonoff-nspanel-pro-86p-120p-and-gen2-86"></a>

### Sonoff NSPanel Pro 86P, 120P і Gen2 86

- **Якщо ADB не відповідає:** щоб запустити відновлення заводського стану, **5 разів перервіть запуск вимкненням живлення**. **Це зітре весь вміст панелі, зокрема Panel Assistant і його налаштування.** Панель повернеться до прошивки з розділу відновлення. Часто це старіша версія, з якою панель надійшла в продаж.
  1. Корпус має бути закритий, а USB-кабель — від’єднаний. Вимкніть живлення, поки видно логотип завантаження й Android ще не завантажився повністю.
  2. Зачекайте 5 секунд і знову ввімкніть живлення.
  3. Повторіть 5 разів.
- **Відновлення через USB (лише 86P або 120P):** від’єднайте мережеве живлення, під’єднайте USB-OTG і дотримуйтеся [приміток щодо прошивок окремих панелей](/uk/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Не використовуйте `rkdeveloptool` на жодній із цих панелей.
- **Ніколи не стирайте** `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` або `misc`.
- **Ніколи не записуйте** файли радіомодуля `.gbl` від Gen 1 MG21 на панель Gen2 MG24.

Докладніше про [панелі Sonoff](/uk/hardware/panels/sonoff/).

### Smatek S9E

- **Лише у версії `1.0.2`:** якщо 5 разів вимкнути живлення під час запуску, почнеться відновлення. **У `1.1.0` цю можливість прибрано.**
- **Перевірте тип живлення** перед під’єднанням USB-OTG — від електромережі (`100–240 V`) чи через PoE/DC (`S9PE-NZ`).
- **Якщо ADB не відповідає:** від’єднайте мережеве живлення й відновіть повний заводський образ `.img` через USB-OTG за допомогою [`RKDevTool` у Windows](#setting-up-rockchip-tools-rockchip-panels-only). Зверніться до служби підтримки Smatek по образ саме для вашої моделі.
- **У версії `1.1.0` залишайте щонайменше 100 МБ вільного місця в `/data`.** Якщо місця менше й запуск не завершиться за 180 секунд, `storage_detection.sh` може стерти `/data`.
- **Ніколи не стирайте** `vendor_storage`, `security`, `trust` або `baseparameter`.

Докладніше про [Smatek S9E](/uk/hardware/panels/smatek/s9e/).

<a id="zhicai-smt1019-electron-wf2489t-and-smt156"></a>

### ZHICAI SMT1019, Electron WF2489T і SMT156

**Ніколи не стирайте й не форматуйте розділ `updatekey`.**

1. Налаштуйте [засоби Rockchip](#setting-up-rockchip-tools-rockchip-panels-only).
2. Якщо ADB ще відповідає, натисніть **Перемкнути** в `RKDevTool` або виконайте `adb -s "$TARGET" reboot loader`.
3. Якщо ні, утримуйте заглиблену **кнопку оновлення в отворі корпусу** скріпкою або ключем для лотка SIM, під’єднуючи USB-OTG до комп’ютера. Відпустіть кнопку, коли `RKDevTool` покаже `Found One LOADER Device` або `rkdeveloptool ld` виведе `Loader`.
4. Запишіть повний заводський образ `.img` від постачальника саме для цієї моделі за допомогою `RKDevTool` (`Upgrade Firmware`) у Windows.

Докладніше про [Electron WF2489T](/uk/hardware/panels/electron/wf2489t/).

### Electron WF1589T

Якщо ADB відповідає, можна [відновити панель із власної резервної копії](/uk/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore). Якщо ні, відомих способів відновлення немає.

### Sunworld / Portworld YC-SM55P

- **Якщо ADB не відповідає:** від’єднайте живлення й відкрийте задню кришку. Утримуйте внутрішній перемикач `RECOVERY`, подаючи живлення через USB-OTG, щоб перейти в режим Loader/Recovery. Перемикач `MASKROM` призначений для низькорівневого відновлення Rockchip.
- **32-бітні APK не встановлюються.** Це нормально, оскільки Android 14 `V0.02` підтримує лише `arm64-v8a`.

Докладніше про [Sunworld YC-SM55P](/uk/hardware/panels/sunworld/yc-sm55p/).

### Tuya TPA10

- **Не натискайте заглиблену кнопку в отворі корпусу.**
- **Щоб увійти до Android Recovery:** утримуйте **фізичну кнопку в правому нижньому куті**, подаючи живлення через **настінну контактну пластину**.
- **Щоб увійти в режим Rockchip Loader:** зніміть панель із настінної контактної пластини. Утримуйте ту саму кнопку, під’єднуючи **лише живлення через USB-C**. Потім скористайтеся `RKDevTool` через USB-C OTG або [відновіть панель із власної резервної копії](/uk/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore).
- **Ніколи не стирайте `vendor_storage`.** Ніколи не поєднуйте образи `boot`, `dtbo` та `vbmeta` з різних ревізій обладнання.
- **Перш ніж приймати оновлення виробника**, перегляньте [сторінку TPA10](/uk/hardware/panels/tuya/tpa10/). Оновлення виробника `2.9.604` та `3.x` замінюють збірку `2.6.8`.

<a id="shelly-wall-display-family"></a>

### Сімейство Shelly Wall Display

- **Якщо панель доступна через мережу:** скористайтеся функцією скидання на пристрої Shelly або локальним запитом HTTP `POST /rpc/Shelly.FactoryReset`.
- **Якщо ADB відповідає:** вимкніть або видаліть несправний застосунок і знову ввімкніть `cloud.shelly.stargate`.
- **У прошивках `2.8.6` і `2.8.7`:** скидання до заводського стану **не** повертає `/system/priv-app` до версії `2.8.5`. Команду `Shelly.UninstallAllUpdates` прибрано.
- Shelly не публікує офіційних повних заводських образів для відновлення Rockchip чи MediaTek.
- **V2 / X2i:** якщо 5 разів вимкнути й знову ввімкнути живлення під час запуску, відновлення **не** почнеться.
- **Ніколи не копіюйте** розділи `security` або `trust` між пристроями.

Докладніше про [панелі Shelly Wall Display](/uk/hardware/panels/shelly/).

<a id="meta-portal-family"></a>

### Сімейство Meta Portal

**Не скидайте справний Meta Portal до заводського стану**, доки не переконаєтеся, що сервери входу Meta досі активують ваш обліковий запис. Скидання видаляє дані початкового налаштування, і панель застрягає на екрані входу до Meta через інтернет.

Перезапустіть панель або відновіть її за допомогою ADB через USB-C (`Settings → Debug → ADB enabled`). Завантажувач заблоковано, тому записати образ неможливо.

Докладніше про [Meta Portal](/uk/hardware/panels/meta/).

<a id="lenovo-thinksmart-view-and-amazon-echo-show-lineageos"></a>

### Lenovo ThinkSmart View і Amazon Echo Show (LineageOS)

Лише для пристроїв, на яких уже працює LineageOS.

1. Під час увімкнення живлення утримуйте кнопку **збільшення гучності** (або **зменшення гучності**, залежно від моделі), щоб увійти до LineageOS Recovery.
2. Виберіть **Застосувати оновлення → Застосувати через ADB**.
3. Виконайте `adb -s "$TARGET" sideload lineage.zip`. Це відновить систему без стирання ваших даних.

Докладніше про [Lenovo ThinkSmart View](/uk/hardware/panels/lenovo/thinksmart-view/) і [Amazon Echo Show](/uk/hardware/panels/amazon/echo-show-5-gen2/).

<a id="setting-up-rockchip-tools-rockchip-panels-only"></a>

### Налаштування засобів Rockchip (лише для панелей Rockchip)

- **Windows**. Установіть драйвер Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`), потім **перезапустіть Windows**. Відкрийте [`RKDevTool`](/uk/hardware/tools/#rockchip-flashing-and-recovery) (`v3.30`) і перевірте, чи з’явилося `Found One LOADER Device` або `Found One MASKROM Device`.
- **Debian або Ubuntu**. Виконайте `sudo apt install rkdeveloptool`.
- **macOS**. Зберіть програму за інструкціями в розділі [Налаштування rkdeveloptool](/uk/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool).

У macOS і Linux команда `rkdeveloptool ld` виводить `Loader` або `Maskrom`, коли панель під’єднано. Ця програма не може встановити повний заводський образ. Для цього скористайтеся `RKDevTool` у Windows.

Перш ніж записувати навіть один розділ, прочитайте [Резервне копіювання й відновлення прошивки](/uk/hardware/guides/firmware-backup-and-restore/). Ніколи не стирайте `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` чи `updatekey` і не записуйте в них образи з іншої панелі.

Якщо жоден із цих способів не допоміг, див. [Заміна несправної панелі](/uk/manage/replace-a-panel/).
