---
title: Резервне копіювання й відновлення прошивки
description: Створіть через мережу резервну копію всіх розділів, крім userdata, на Tuya TPA10 або Electron WF1589T із root-доступом і відновіть розділ за допомогою rkdeveloptool.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Резервне копіювання й відновлення прошивки
  order: 3
---

Створіть резервну копію **Tuya TPA10** або **Electron WF1589T** із root-доступом через мережу без USB-кабелю. Не використовуйте ці команди на жодній іншій панелі.

На цій сторінці немає інструкцій із повного резервного копіювання інших панелей. У [примітках щодо окремих панелей](#per-panel-notes) описано, що відомо про NSPanel Pro, Smatek S9E та Shelly. Якщо панель зависла, спершу спробуйте кроки з посібника [Відновлення доступу до завислої панелі](/uk/hardware/guides/rescue-a-stuck-panel/).

<a id="back-up-now"></a>

## Створити резервну копію зараз

Резервна копія не містить розділу `userdata`, де зберігаються ваші застосунки, налаштування й файли.

1. [Установіть adb і підключіться до панелі](/uk/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) через мережу на TCP-порту 5555. Прошивка або параметр панелі **Не вмикати ADB** можуть блокувати це підключення.
2. Виконайте `adb shell su 0 id`. Команда має вивести `uid=0`, що означає наявність root-доступу. Якщо ні, див. сторінку [TPA10](/uk/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) або [WF1589T](/uk/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access).
3. Переконайтеся, що на панелі достатньо вільного місця для найбільшого розділу, якщо не враховувати `userdata`.
4. У першому рядку вкажіть адресу панелі. Потім запустіть скрипт у `bash` на Linux або macOS (на Mac спершу введіть `bash`). У Windows скрипт не перевіряли.

   ```bash
   IP=192.168.1.50         # replace with your panel's IP address
   DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
   mkdir "$DIR" && cd "$DIR" || exit 1
   adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
     || { echo "could not list partitions; stop"; exit 1; }
   # userdata holds /sdcard itself, so it cannot be copied this way
   tr -d '\r' < partitions.txt | grep -v '^userdata ' > inventory.txt
   [ -s inventory.txt ] || { echo "the partition list is empty; stop"; exit 1; }
   while read -r name dev extra; do
     case "$name" in ''|*[!A-Za-z0-9_.-]*) echo "bad partition name '$name'; stop"; exit 1 ;; esac
     case "$dev" in /dev/block/by-name/*|'') echo "$name did not resolve to a block device; stop"; exit 1 ;; esac
     case "$dev" in /dev/block/*) ;; *) echo "$name resolved to '$dev'; stop"; exit 1 ;; esac
     [ -z "$extra" ] || { echo "unexpected line for $name; stop"; exit 1; }
   done < inventory.txt || exit 1
   while read -r name dev; do
     echo "backing up $name ($dev)"
     size=$(adb -s "$IP:5555" shell "su 0 blockdev --getsize64 $dev" </dev/null) \
       || { echo "could not read the size of $name; stop"; exit 1; }
     size=$(printf '%s' "$size" | tr -d '\r\n')
     case "$size" in ''|*[!0-9]*) echo "could not read the size of $name; stop"; exit 1 ;; esac
     adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/$name.img && dd if=$dev of=/sdcard/$name.img bs=1M 2>/dev/null'" </dev/null \
       || { echo "reading $name failed; stop"; exit 1; }
     adb -s "$IP:5555" pull "/sdcard/$name.img" "./$name.img.part" </dev/null \
       || { rm -f "./$name.img.part"; echo "copying $name failed; the panel copy is kept; stop"; exit 1; }
     [ "$(wc -c < "./$name.img.part" | tr -d ' ')" = "$size" ] \
       || { rm -f "./$name.img.part"; echo "$name was not $size bytes; the panel copy is kept; stop"; exit 1; }
     mv "./$name.img.part" "./$name.img" || exit 1
     adb -s "$IP:5555" shell "rm /sdcard/$name.img" </dev/null \
       || echo "note: could not delete /sdcard/$name.img on the panel; $name.img here is complete"
   done < inventory.txt || exit 1
   echo "all $(wc -l < inventory.txt | tr -d ' ') partitions except userdata backed up and size-checked in $DIR"
   ```

5. Дочекайтеся останнього рядка, який починається з `all`. Без нього резервне копіювання не завершено.
6. Збережіть папку в надійному місці.

Якщо скрипт зупиниться, прочитайте його останнє повідомлення. Після невдалого копіювання в `/sdcard` на панелі може залишитися файл `.img`. Видаліть його, коли усунете проблему.

<a id="stop-unwanted-updates"></a>

## Зупинення небажаних оновлень

Якщо призупинити оновлення, ви також не отримуватимете виправлень безпеки. [Зважте їхню користь і ризик втрати доступу](/uk/hardware/firmware/#firmware-updates-and-capabilities). Сама резервна копія не доводить, що ви зможете повернути старішу версію або відновити доступ.

Щоб призупинити оновлення на **WF1589T**, спершу [установіть adb і підключіться до панелі](/uk/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb). Потім вимкніть застосунок оновлення панелі.

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

Щоб знову ввімкнути оновлення, задайте `IP` ще раз, якщо відкрили нове вікно термінала, і виконайте команду:

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

На **TPA10** оновлення надходять через `com.smartos.xinch.hardware` і `com.smartos.xinch.setting`. Вони також забезпечують роботу інших функцій панелі, зокрема фізичних кнопок. Залиште обидва ввімкненими, якщо adb не працює надійно або ви не маєте [заміни для кнопок](/uk/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Інакше ви можете втратити доступ до панелі.

На **NSPanel Pro 86P або 120P** із версією `4.0.12` виберіть на панелі **Налаштування → Про пристрій → Блокувати оновлення прошивки**.

На цьому сайті немає інструкцій із призупинення оновлень для NSPanel Pro Gen2 86, Smatek S9E або Shelly Wall Display.

<a id="if-you-ever-need-to-restore"></a>

## Якщо колись знадобиться відновлення

Ці кроки призначені лише для TPA10 або WF1589T. Вам знадобляться ноутбук і USB-кабель.

:::danger
Відновлення залишається експериментальним. Ще ніхто не підтвердив повне відновлення на запасній панелі. За можливості спершу спробуйте відновити запасну панель. Ніколи не записуйте `uboot`, `trust`, завантажувач або таблицю розділів, навіть із власної резервної копії.
:::

1. Переконайтеся, що маєте повну резервну копію саме цієї панелі. Якщо копії немає, [створіть її](#back-up-now), якщо Android досі завантажується, а інакше зупиніться.
2. [Налаштуйте rkdeveloptool](#setting-up-rkdeveloptool) на ноутбуці.
3. Переведіть панель у режим Loader:
   - **Android завантажується й мережевий ADB працює:** виконайте наведену нижче команду. Якщо ви відкрили нове вікно термінала, спершу задайте для `IP` адресу панелі.

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **TPA10 не завантажується або мережевий ADB не працює:** зніміть панель із настінної основи. Утримуйте **нижню праву фізичну кнопку**, під’єднуючи **лише живлення через USB-C**, і не натискайте заглиблену кнопку в отворі. За недостатньої потужності USB-порту панель може натомість перейти в режим Maskrom із порожнім екраном.
   - **WF1589T не завантажується або мережевий ADB не працює:** зупиніться тут. За допомогою цього посібника перевести панель у режим Loader не вдасться.

4. Підключіть панель до ноутбука через USB і перевірте режим:

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   Продовжуйте, лише якщо в списку є тільки ця панель і вона в режимі `Loader`. Якщо вказано `Maskrom`, не запускайте `db`, `wl`, `wlx`, `gpt`, `ul` або `ef`. Для запису в цьому режимі потрібен файл завантажувача, якого для цих панелей ще не знайдено й не перевірено.

5. Прочитайте [примітки](#per-panel-notes) щодо своєї панелі. Перевірте ім’я розділу й переконайтеся, що образ є резервною копією цього розділу саме з цієї панелі.

   Якщо виконати наведені нижче команди в папці резервної копії, вони відновлять `boot`:

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   Якщо запис не вдасться, не перезавантажуйте панель. Завжди використовуйте `wlx` для запису розділу за ім’ям. Не використовуйте `wl` для запису всього диска, оскільки ця команда може записати дані не туди.

<a id="reference"></a>

## Довідка

<a id="setting-up-rkdeveloptool"></a>

### Налаштування rkdeveloptool

1. Підготуйте комп’ютер:
   - **macOS:** виконайте `brew install automake autoconf pkgconf libusb`.
   - **Linux (Debian або Ubuntu):** виконайте `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev`.
   - **Windows:** установіть [WSL2](https://learn.microsoft.com/windows/wsl/about) і [`usbipd-win`](https://github.com/dorssel/usbipd-win). Передайте USB-з’єднання панелі в Linux за допомогою `usbipd bind`, а потім `usbipd attach --wsl`. У WSL2 виконайте наведену вище команду для Linux.
2. Зберіть інструмент:

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

<a id="per-panel-notes"></a>

### Примітки щодо окремих панелей

**Tuya TPA10** (rk3566, Android 11, eMMC 7.28 GB `mmcblk2`)

- Щоб увійти в Android Recovery, утримуйте **нижню праву фізичну кнопку** під час подачі живлення від **настінної основи**.
- Ніколи не стирайте `vendor_storage`. Там зберігаються `tuya.uuid`, `tuya.key`, `tuya.fwkey` і `tuya.cmiit`.
- Ніколи не поєднуйте образи `boot`, `dtbo` і `vbmeta` з різних апаратних ревізій, як-от M2E і M3.

**Electron WF1589T** (rk3576, Android 14, eMMC 58.24 GB `mmcblk1`)

- Контрольну точку Maskrom ще не знайдено.

**Smatek S9E** (rk3566, Android 11)

- Перед підключенням через USB спробуйте `adb connect <ip>:5555`. У `S9_Android_1.0.2` і `S9_Android_1.1.0` мережевий ADB вмикається під час завантаження.
- У `1.0.2` після п’яти перерваних завантажень відкривається режим відновлення. У `1.1.0` цю можливість вилучено.
- У `1.1.0` залишайте понад 100 MB вільного місця в `/data`. Якщо місця менше й завантаження не завершується за 180 секунд, панель стирає `/data`.
- Перед підключенням USB від’єднайте живлення від електромережі.
- Ніколи не стирайте `vendor_storage`, `security`, `trust` чи `baseparameter`. У `vendor_storage` зберігається стан реле.

**Shelly Wall Display V2** (X2i, X1i, XL, U1 і D1; Android 11)

- Shelly не публікує повних образів для відновлення, а п’ять циклів вимкнення й увімкнення живлення не відкривають режим відновлення на X2i.
- Не покладайтеся на резервну копію X2i, зчитану через USB у режимі Loader. Після перших 32 MiB замість усіх даних повертається заповнювач без повідомлення про помилку.
- Ніколи не записуйте `security` чи `trust` з іншої панелі.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) і **Gen2 86** (RK3326-S, Android 11)

Не використовуйте `rkdeveloptool`. На 86P або 120P, де Android досі завантажується, [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) від seaky встановлює офіційні оновлення Sonoff. Використання цього інструмента для відновлення з резервної копії або для Gen2 86 не задокументовано.

- **Оновлення через мережу:** на панелі з root-доступом дотримуйтеся інструкцій із розділу [Прошивання панелі](/uk/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440). Їх перевірено на 120P до версії `4.4.0` включно. Новішу збірку спершу випробуйте на одній панелі, яку зможете відновити.
- **Використовуйте прошивку саме для своєї моделі.** В одного власника оновлення для 120P пройшло перевірку на панелі, яка, імовірно, була 86P, а потім [відбувся відкат](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048). Seaky попереджає, що оновлення Sonoff може не встановитися або після нього [інший варіант T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643) може перестати завантажуватися.
- **Не переходьте з версії 3.5.0 або новішої на версію нижче 3.0.0.** Seaky [застерігає ніколи цього не робити](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514). Не розраховуйте, що панель відхилить старіший пакет.
- **Ніколи не стирайте** `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` чи `vendor_storage`. Вони містять дані ідентифікації й калібрування. Після стирання `vendor_storage` панель [застрягає на заводському екрані китайською мовою з QR-кодом](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Ніколи не записуйте файл `.gbl` для EFR32MG21 Gen 1** на радіомодуль EFR32MG24 Gen 2.
- **Копіювання розділу:** запишіть дані за допомогою `dd` у файл на панелі, потім виконайте `adb pull`. Передавання виводу `dd` безпосередньо через `adb shell` пошкоджує образ.
- **Режим розробника й root-доступ залишаються назавжди**, навіть після скидання до заводських налаштувань. Панелі з root-доступом, зареєстровані в eWeLink, також [назавжди втрачають деякі хмарні функції](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Панель застрягла на екрані з QR-кодом:** установіть лаунчер через adb і підключіться до Wi-Fi. Знову відкрийте застосунок панелі eWeLink і [кілька разів натисніть **Активувати**](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9).
- **Якщо п’ять разів вимкнути живлення під час показу логотипа Sonoff, панель скинеться до заводських налаштувань.** Вона повернеться до прошивки для відновлення, часто до версії, з якою постачалася. (Проблеми roottool [1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) та [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Цикл відновлення на 86 PW:** один власник через USB виконав `adb reboot sideload`, а потім `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Він [повідомив, що це вивело панель із циклу](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356). Чи встановився застосунок у режимі відновлення, незрозуміло.
- **Оновлення не проходить перевірку:** перевірте вільне місце й переконайтеся, що потрібний файл скопійовано повністю. Якщо правильний файл усе одно не проходить перевірку, можливо, [видалено системний сертифікат або виходить із ладу сховище](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12).
- **Панель циклічно перезавантажується, підсвічування вмикається й вимикається, а режим відновлення не реагує:** імовірно, сховище вийшло з ладу. У такому разі [відновлення зазвичай неможливе](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8).
- **Перепрошивання на рівні необроблених даних:** для цього використовують RKDumper та Rockchip AndroidTool через USB у режимі Maskrom. Для PX30 потрібно змінити USB-драйвер. ([Проблема roottool 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [проблема tools 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
