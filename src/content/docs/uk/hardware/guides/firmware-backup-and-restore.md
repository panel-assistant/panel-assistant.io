---
title: Резервне копіювання й відновлення прошивки
description: Створіть через мережу резервну копію кожного розділу настінної панелі Rockchip із root-доступом і відновіть розділ у режимі Loader за допомогою rkdeveloptool.
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
sidebar:
  label: Резервне копіювання й відновлення прошивки
  order: 3
---

Tuya TPA10 та Electron WF1589T не мають звичної для Android комбінації кнопок гучності й живлення для переходу до режиму відновлення. Тому стандартні інструкції, що починаються з «утримуйте кнопки зменшення гучності й живлення», тут не підходять: ці панелі натомість використовують протокол Loader компанії Rockchip. Якщо настінна панель застрягла на чорному екрані, із завислим застосунком або в циклі завантаження, перш ніж працювати з розділами, спробуйте кроки з посібника [Відновлення доступу до завислої панелі](/uk/hardware/guides/rescue-a-stuck-panel/).

Резервне копіювання розділу виконується лише шляхом читання, але копія може бути великою. Воно відбувається через мережу без зміни режиму, потребує root-доступу й тимчасово зберігає кожен образ у спільному сховищі панелі ([Створити резервну копію зараз](#back-up-now)). Перш ніж починати, переконайтеся, що на панелі достатньо вільного місця для її найбільшого розділу. Відновлення складніше, потребує USB-кабелю й ноутбука та залишається експериментальним, доки повне відновлення не буде підтверджено на запасному пристрої.

Звичайний шлях відновлення в режимі Loader використовує кросплатформний інструмент із відкритим кодом `rkdeveloptool`. Старі інструменти виробника (`RKDevTool` та `AndroidTool`) мають графічний інтерфейс і працюють лише у Windows; `rkdeveloptool` працює в Linux, macOS або Windows через WSL2. Sonoff NSPanel Pro використовує окремі інструменти для конкретної моделі, описані в розділі [Примітки щодо окремих панелей](#per-panel-notes).

:::note
Наведені нижче команди призначені лише для схем розділів TPA10 та WF1589T із root-доступом, зафіксованих у розділі [Примітки щодо окремих панелей](#per-panel-notes). Не використовуйте їх на ZHICAI SMT1019 чи ZX-SMT156 без root-доступу, на Shelly Wall Display або на неперевіреному обладнанні з профілем Generic. Кроки відновлення не перевірялися шляхом навмисного виведення пристрою з ладу, а відновлення через Maskrom не описане, оскільки перевіреного файлу завантажувача для конкретної моделі ще немає.
:::

<a id="back-up-now"></a>

## Створити резервну копію зараз

Зчитайте кожен розділ безпосередньо з панелі, що працює, через мережу. Ці команди не записують дані в розділи й не змінюють режим завантаження. Перш ніж починати, перевірте root-доступ через задокументований спосіб `su 0` і переконайтеся, що можете підключитися до адреси панелі за допомогою [adb](https://developer.android.com/tools/adb) через TCP-порт 5555. Прошивка або параметр панелі **Не вмикати ADB** (<span lang="en">**Keep ADB off**</span> англійською) можуть залишати мережевий ADB вимкненим. Якщо ці передумови виконано, для резервного копіювання USB не потрібен.

```bash
IP=192.168.1.50         # replace with your panel's IP address
DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
mkdir "$DIR" && cd "$DIR" || exit 1
adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
  || { echo "could not list partitions; stop"; exit 1; }
tr -d '\r' < partitions.txt > inventory.txt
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
echo "all $(wc -l < inventory.txt | tr -d ' ') partitions backed up and size-checked in $DIR"
```

Збережіть папку в надійному місці. Потім зчитайте перші 8 MiB eMMC як додаткові дані про структуру завантаження. Цей необроблений початок флешпам’яті **не є** файлом Rockchip MiniLoader, і його не можна передавати команді `rkdeveloptool db`:

```bash
DISK=/dev/block/mmcblk2   # mmcblk2 on TPA10; mmcblk1 on WF1589T
adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/idb_head.img && dd if=$DISK of=/sdcard/idb_head.img bs=1M count=8 2>/dev/null'" \
  && adb -s "$IP:5555" pull /sdcard/idb_head.img ./idb_head.img.part \
  && [ "$(wc -c < ./idb_head.img.part | tr -d ' ')" = 8388608 ] \
  && mv ./idb_head.img.part ./idb_head.img \
  || { rm -f ./idb_head.img.part; echo "eMMC head capture failed; the panel copy, if any, is kept"; false; } \
  && { adb -s "$IP:5555" shell "rm /sdcard/idb_head.img" \
       || echo "note: could not delete /sdcard/idb_head.img on the panel; idb_head.img here is complete"; }
```

:::note
**Що ви щойно зберегли.** Кожен іменований розділ, розмір якого звірено зі значенням, що повертає `blockdev --getsize64`: завантажувач (`uboot`, `trust`, `security`), систему (`boot`, `recovery`, `super` та решту) і ваші дані (`userdata`, який може бути дуже великим). Кожен запуск записує дані до нової папки з датою й ніколи не змінює попередню резервну копію. Скрипт відхиляє неповний список розділів або список із нерозпізнаними пристроями та зупиняється на першому розділі, який не вдається зчитати, скопіювати чи перевірити за розміром. Образ отримує остаточне ім’я лише після збігу розміру, а копія розділу, на якому сталася помилка, залишається на панелі, тому видаліть її з `/sdcard`, коли усунете проблему. Резервне копіювання завершене лише тоді, коли скрипт виведе останній рядок. Ці команди потребують перевіреного способу `su 0` на TPA10 або WF1589T; саме лише сімейство SoC не означає наявності root-доступу. NSPanel Pro використовує [інструменти для конкретної моделі](#per-panel-notes).
:::

<a id="stop-unwanted-updates"></a>

## Зупинення небажаних оновлень

Вирішіть, чи відкладати оновлення виробника, спираючись на [рекомендації щодо безпеки й можливостей прошивки](/uk/hardware/firmware/#firmware-updates-and-capabilities). Сама резервна копія не доводить, що ви зможете повернути старішу версію або відновити доступ. Якщо ви вирішите призупинити автоматичні оновлення на **WF1589T**, ця команда вимкне його застосунок оновлення; `pm enable` увімкне його знову:

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
Застосунок оновлення залежить від панелі. **WF1589T** використовує `com.elclcd.otaupdater`; **TPA10** не має окремого застосунку оновлення, тому стежте за оновленнями від Tuya. Див. [Примітки щодо окремих панелей](#per-panel-notes).
:::

<a id="if-you-ever-need-to-restore"></a>

## Якщо колись знадобиться відновлення

Відновлення записує дані на панель, тому, на відміну від резервного копіювання, потребує **USB-кабелю до комп’ютера** й програми `rkdeveloptool`. Принесіть ноутбук до панелі; можливо, доведеться зняти панель зі стіни, щоб дістатися USB-порту. Одноразове налаштування описане в розділі [Налаштування rkdeveloptool](#setting-up-rkdeveloptool). Перевірте модель панелі, резервну копію й те, чи Android досі завантажується з робочим мережевим ADB-з’єднанням.

1. **Яка панель?** Для NSPanel Pro 86P або 120P використовуйте [інструменти для конкретної моделі](#per-panel-notes); `rkdeveloptool` для них не підходить. Для TPA10 або WF1589T продовжуйте.
2. **Чи маєте ви перевірену резервну копію**, у якій розмір кожного файлу звірено з `blockdev --getsize64`? Якщо ні, зупиніться й спочатку створіть її. Виконайте наведені вище кроки резервного копіювання, що лише зчитують дані.
3. **Чи Android досі завантажується?** Якщо так і ви можете підключитися через мережевий ADB, скористайтеся наведеним нижче підтримуваним шляхом через режим Loader: `adb reboot loader`, підтвердьте `Loader` командою `rkdeveloptool ld`, відновіть розділ за ім’ям через `wlx`, потім перезавантажте через `rd`.
4. **Якщо Android не завантажується**, зупиніться. Апаратний перехід у Maskrom не перевірений на TPA10 чи WF1589T, тому цей посібник не описує такої процедури. Пристрій, який уже перебуває в Maskrom, відображається в `rkdeveloptool ld`, але запис із Maskrom потребує перевіреного MiniLoader саме для цієї моделі й пам’яті. Для жодної з описаних тут панелей такого файлу немає. Використовуйте Maskrom лише для спостереження: запустіть `ld`, щоб підтвердити режим, і не запускайте `db`, `wl`, `wlx`, `gpt`, `ul` або `ef`. Шлях запису з Maskrom виходить за межі цього посібника, навіть якщо завантажувач перевірено на запасному пристрої.

**Android завантажується, і ви можете підключитися через мережевий ADB.** Перейдіть до режиму Loader через це з’єднання, потім запишіть розділ назад через USB.

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

Зупиніться тут, якщо `ld` не показує рівно один пристрій, цей пристрій не є цією панеллю або його режим не `Loader`. Також підтвердьте ім’я розділу й те, що образ є власною перевіреною резервною копією цього розділу саме цієї панелі. Лише після цього запишіть його й перезавантажте панель:

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**Панель не завантажується.** Зупиніться тут. Спосіб переведення TPA10 або WF1589T у Maskrom не перевірено. Якщо панель уже перебуває в Maskrom, `rkdeveloptool ld` покаже її, але для запису з Maskrom спочатку потрібен придатний MiniLoader саме для цієї моделі й пам’яті, а такий файл для цих панелей ще не отримано й не перевірено відновленням:

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
Необроблений образ `idb_head.img`, збережений під час резервного копіювання, не замінює Rockchip MiniLoader. Не перейменовуйте його на `loader.bin` і не передавайте команді `rkdeveloptool db`. Доки завантажувач не буде видобуто або отримано, перевірено на справжність і випробувано на запасному пристрої, задокументовано лише наведений вище шлях відновлення через програмний перехід до режиму Loader.
:::

<a id="reference"></a>

## Довідка

Усе нижче — пояснення й довідкові відомості; для створення резервної копії вони не потрібні.

<a id="setting-up-rkdeveloptool"></a>

### Налаштування rkdeveloptool

Потрібне лише для [відновлення](#if-you-ever-need-to-restore). `rkdeveloptool` — відкрита заміна старим інструментам Rockchip, які працювали лише у Windows. Він взаємодіє з панеллю через USB за допомогою [libusb](https://libusb.info), тож працює на ноутбуці, який ви вже маєте:

| Ваш комп’ютер     | Працює?                                                          | Як                                                                                                                                                                                                                |
| ----------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS             | Так                                                              | `brew install automake autoconf libusb`, потім зберіть, як описано нижче                                                                                                                                          |
| Windows           | Так, через [WSL2](https://learn.microsoft.com/windows/wsl/about) | Встановіть [`usbipd-win`](https://github.com/dorssel/usbipd-win), потім виконайте `usbipd bind` і `usbipd attach --wsl`, щоб передати USB-пристрій у Linux, і зберіть інструмент усередині WSL2, як описано нижче |
| Linux             | Так, безпосередньо                                               | Зберіть, як описано нижче; правило udev `99-rk-rockusb.rules` надає доступ до USB                                                                                                                                 |
| Windows, без WSL2 | Лише застарілий варіант                                          | Старий графічний інтерфейс `RKDevTool.exe` і спеціальний драйвер. Уникайте цього варіанта й використовуйте WSL2                                                                                                   |

На всіх платформах зберіть інструмент тими самими командами:

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

<a id="docker-on-a-linux-host"></a>

#### Docker на хості Linux

На хості Linux інструмент можна запустити з контейнера замість збирання:

```dockerfile
# Dockerfile
FROM debian:stable-slim
RUN apt-get update && apt-get install -y --no-install-recommends \
      build-essential autoconf automake pkg-config libusb-1.0-0-dev git ca-certificates \
 && git clone https://github.com/rockchip-linux/rkdeveloptool /src \
 && cd /src && autoreconf -i && ./configure && make && cp rkdeveloptool /usr/local/bin/ \
 && apt-get purge -y build-essential git && apt-get autoremove -y && rm -rf /var/lib/apt/lists/* /src
ENTRYPOINT ["rkdeveloptool"]
```

```bash
docker build -t rkdeveloptool .
docker run --rm -it --privileged -v /dev/bus/usb:/dev/bus/usb rkdeveloptool ld
```

Docker Desktop у macOS і Windows не має доступу до USB, оскільки працює у віртуальній машині, тому варіант із контейнером підходить лише для Linux.

:::note
За наявності робочого мережевого ADB-з’єднання через TCP-порт 5555 ви можете створити резервну копію панелі з root-доступом і перейти до режиму Loader без USB. Кроки з `rkdeveloptool` потребують USB і ноутбука біля панелі.
:::

<a id="rkdeveloptool-commands"></a>

### Команди rkdeveloptool

Із довідки самого інструмента; виконайте `rkdeveloptool -h`, щоб перевірити свою збірку:

| Команда                            | Призначення                                                                                                       |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `ld`                               | показати підключені пристрої та режим кожного: `Loader` чи `Maskrom`                                              |
| `rfi` / `rid` / `rcb`              | зчитати відомості про флешпам’ять, її ідентифікатор, місткість                                                    |
| `ppt`                              | вивести таблицю розділів: імена, початкову [LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) й розмір |
| `rl <BeginSec> <SectorLen> <File>` | **зчитати** діапазон LBA у файл (резервна копія на комп’ютері)                                                    |
| `wl <BeginSec> <File>`             | записати файл за необробленою адресою LBA (для досвідчених користувачів)                                          |
| `wlx <PartitionName> <File>`       | **записати** файл в іменований розділ (відновлення, безпечніший варіант)                                          |
| `db <Loader>`                      | завантажити завантажувач на пристрій у режимі **Maskrom**                                                         |
| `ul <Loader>`                      | оновити завантажувач у флешпам’яті                                                                                |
| `gpt <table>`                      | записати таблицю розділів [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table)                               |
| `ef`                               | стерти флешпам’ять                                                                                                |
| `rd [subcode]`                     | скинути (перезавантажити) пристрій                                                                                |

<a id="why-these-panels-need-special-steps"></a>

### Чому цим панелям потрібні особливі кроки

TPA10 та WF1589T використовують SoC [Rockchip](https://en.wikipedia.org/wiki/Rockchip) (rk3566 та rk3576) і завантажуються з [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC). Це не стосується всіх підтримуваних панелей. Для цих двох моделей звичайні поради щодо Android не працюють, тому що:

- **Кнопок немає.** Інструкції «утримуйте кнопки зменшення гучності й живлення для [fastboot](https://en.wikipedia.org/wiki/Fastboot) або відновлення» не можуть застосовуватися.
- **Це не fastboot.** Rockchip використовує власний USB-протокол _rockusb_ із двома [режимами прошивання](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools):
  - **Loader**: програмний перехід командою `adb reboot loader`, без кнопок. Звичайне відновлення використовує цей режим.
  - **Maskrom**: аварійний режим у ROM мікросхеми, який працює навіть зі стертим завантажувачем. Спочатку оперативну пам’ять не налаштовано, тому для доступу до розділів потрібен придатний MiniLoader для конкретної моделі. Необроблений початок eMMC не є таким завантажувачем, і цей посібник не містить процедури запису з Maskrom.

Як пов’язані ці режими:

- **Android працює.** За наявності root-доступу й робочого мережевого ADB-з’єднання можна створити резервні копії розділів лише шляхом читання, не змінюючи режиму. Через це з’єднання `adb reboot loader` переводить панель до режиму Loader.
- **Режим Loader.** `rkdeveloptool ld` повідомляє `Loader`. `wlx` відновлює один іменований розділ, а `rkdeveloptool rd` повертає до Android.
- **Режим Maskrom.** Перехід лише апаратний: отвір TPA10 — лише можливий варіант, а контрольну точку WF1589T ще не знайдено. `ld` повідомляє режим і нічого не записує. Будь-який запис (`db`, `wl`, `wlx`, `gpt`, `ul`, `ef`) потребує перевіреного MiniLoader для конкретної моделі, якого ще не отримано, тому тут він не описаний.

**Loader — єдиний режим, з якого цей посібник описує відновлення.** Задокументований програмний перехід потребує завантаженого Android і робочого мережевого ADB-з’єднання. Створіть резервну копію, поки панель працює й ви досі маєте доступ. Для відновлення через Maskrom досі бракує перевіреного файлу завантажувача.

<a id="per-panel-notes"></a>

### Примітки щодо окремих панелей

Таблиці розділів зчитано з реальних пристроїв у роботі.

**Tuya TPA10** (rk3566, Android 11, eMMC 7.28 GB `mmcblk2`). Root через `su 0`. Порт USB-C. Розділи: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`. Коли ADB недоступний, утримуйте **нижню праву фізичну кнопку**, під’єднуючи **лише живлення через USB-C** (знявши панель із настінної основи). Панель увійде в режим Rockchip Loader для `rkdeveloptool`. За недостатньої потужності USB-порту панель може перейти в Maskrom із порожнім екраном. Не покладайтеся на заглиблений отвір. Якщо утримувати **нижню праву фізичну кнопку** під час подачі живлення від **настінної основи**, панель увійде в Android Recovery (звідти `adb reboot fastboot` переводить її в fastboot). Ніколи не стирайте `vendor_storage` (там зберігаються `tuya.uuid`, `tuya.key`, `tuya.fwkey` і `tuya.cmiit`) та не прошивайте несумісні набори `boot`, `dtbo` і `vbmeta` між апаратними ревізіями TPA10, як-от M2E і M3.

**Smatek S9E** (rk3566, Android 11). У `S9_Android_1.0.2` і `S9_Android_1.1.0` мережевий ADB на TCP-порту 5555 вмикається під час завантаження, тож перед відновленням через USB спробуйте `adb connect <ip>:5555`. U-Boot у `1.0.2` зберігає запуск відновлення через `smatekrepair`/`user_reboot_count` після п’яти перерваних завантажень, а **в U-Boot `1.1.0` функцію `smatekrepair` вилучено**. У `1.1.0` сценарій `/system/bin/storage_detection.sh` записує `--wipe_data` у `/cache/recovery/command` і перезавантажує панель у режим відновлення, якщо в `/data` залишається менше 100 MB і завантаження не завершується за 180 с. Залишайте запас вільного місця. Перед під’єднанням USB-OTG від’єднайте живлення від електромережі. Ніколи не стирайте `vendor_storage` (там `ralaysave` зберігає стан реле), `security`, `trust` чи `baseparameter`.

**Shelly Wall Display V2** (`Jenna` X2i, `Cally` X1i, `Blake` XL, `Maverick`, `Dayna`; Rockchip PX30/RK3326-S/RK3566, Android 11). Shelly не публікує офіційних повних образів Rockchip для відновлення, а в U-Boot X2i/V2 немає запуску відновлення `smatekrepair` після п’яти циклів живлення. **Обмеження зчитування в Loader після 32 MiB:** через USB у режимі Rockchip Loader X2i (`Jenna`) без попередження повертає заповнювач `0xCC` для кожного сектора, починаючи з абсолютної адреси LBA `65536` (`32.0 MiB`), хоча код завершення дорівнює 0. Це обрізає `boot` (з LBA `51200`) після 7 MiB і пошкоджує дампи `recovery`, `super`, `stback` та `userdata`. Завжди перевіряйте сигнатурні байти й структуру даних, а не код завершення. Ніколи не записуйте `security` чи `trust` з одного пристрою на інший.

**Electron WF1589T** (rk3576, Android 14, eMMC 58.24 GB `mmcblk1`). Root через `su 0`. Застосунок оновлення — `com.elclcd.otaupdater`. Контрольну точку Maskrom ще не знайдено. Розділи: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) і **Gen2 86** (RK3326-S, Android 11). Використовуйте усталені інструменти seaky замість `rkdeveloptool`: [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) та [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk), що дає змогу відновити прошивку. Основні відомості з аналізу прошивок і обговорень проблем seaky:

- **Ніколи не стирайте розділи ідентифікації чи калібрування:** зберігайте `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` і сховище Rockchip `vendor_storage` (`/dev/vendor_storage`) без змін. Комірка **7** у `vendor_storage` містить ліцензійний рядок (елементи 4 і 5 — дві MAC-адреси), **8** — ідентифікатор продукту (`SN-RKPX30-NSP-01`), **11** — стан реле Gen 2 для відновлення після подачі живлення, а **15** — лічильник п’яти завантажень `smatekrepair`. Після стирання сховища панель завантажиться до китайського заводського екрана з QR-кодом. Ніколи не зчитуйте розділи через stdout команди `adb shell dd`: перетворення `\n` на `\r\n` у PTY пошкоджує образи. Завжди записуйте `dd` у файл і забирайте його через `adb pull`. Ніколи не прошивайте файли `.gbl` для EFR32MG21 Gen 1 на радіомодуль EFR32MG24 Gen 2. ([Проблема roottool 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Оновлення OTA встановленої на стіні панелі лише через LAN за допомогою `uncrypt`:** оскільки `/data` не зашифровано, на панелі з root-доступом можна встановити заводський ZIP OTA через мережевий ADB без USB. Виконайте `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map`, запишіть `--update_package=@/cache/recovery/block.map` у `/cache/recovery/command` і виконайте `reboot recovery`. Це зберігає `/data`, ADB і Panel Assistant під час переходів з `3.x` на `4.0.12`, а потім на `4.9.x`. Див. [посібник із прошивки NSPanel Pro](/uk/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440).
- **Відновлення з екрана QR без перепрошивання:** встановіть лаунчер через adb, підключіться до Wi-Fi, знову відкрийте застосунок панелі eWeLink і кілька разів натисніть **Активувати** (<span lang="en">**Activate**</span> англійською). Ліцензія повторно надається через інтернет, і панель відновлюється. ([Проблема roottool 9](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9))
- **П’ять циклів живлення** (вимкніть живлення на логотипі завантаження Sonoff п’ять разів) скидають панель до заводського стану з прошивкою з її _розділу відновлення_, часто тією версією, з якою вона постачалася. Наприклад, пристрій із 2.3 повертається до 1.7, оскільки бездротові оновлення не записуються до розділу відновлення. ([Проблеми roottool 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) та [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Повернення до старішої версії неможливе** (обмеження Android OTA). **Режим розробника й root залишаються назавжди** та зберігаються після скидання до заводських налаштувань; пристрої з root, зареєстровані в eWeLink, також назавжди втрачають деякі хмарні функції. ([Проблема roottool 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Ознаки несправної eMMC:** цикл завантаження, у якому підсвічування вмикається й вимикається, а відновлення не реагує, або помилка перевірки під час прошивання відомого справного файлу. Обидві ознаки вказують на несправність eMMC (або видалений системний сертифікат), і зазвичай відновлення неможливе. ([Проблеми roottool 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) та [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12))
- Необроблене перепрошивання використовує **RKDumper та Rockchip AndroidTool** через USB у режимі Maskrom; PX30 потребує коригування USB-драйвера. У режимі відновлення adb визначає панель як `product/model/device = px30_evb`, що відображається як `rockchipplatform … recovery`. ([Проблема roottool 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [проблема tools 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
- **Цикл відновлення на NSPanel Pro 86 PW.** Власник повідомив про цикл після, імовірно, автоматичного оновлення. Коли панель відображалася як `recovery` у `adb devices -l` через USB, за його повідомленням, її вдалося вивести з циклу після `adb reboot sideload`, а потім `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Чи встановив режим відновлення APK, незрозуміло. ([Повідомлення власника про відновлення](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356))
- **Використовуйте прошивку для точної моделі.** Один власник повідомив, що оновлення 120P пройшло перевірку на його NSPanel Pro, який, імовірно, був 86P. Режим відновлення відкотив оновлення під час встановлення. Seaky також попереджає, що оновлення Sonoff може не встановитися або залишити інший варіант T6E нездатним завантажитися. ([Повідомлення про відкат оновлення 120P](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048), [обговорення прошивки T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

<a id="safety-notes"></a>

### Примітки щодо безпеки

- Відновлюйте за **ім’ям** розділу (`wlx`), а не за необробленим сектором, щоб уникнути помилок ручного обчислення зсуву. Підтвердьте точне ім’я розділу, образ і модель панелі перед записом.
- Уникайте необробленого запису всього диска (`wl` у секторі 0). Він стикається з особливістю rockusb зі зсувом на `0x2000` секторів; дотримуйтеся операцій `wlx` і `rl` для окремих розділів.
- Не записуйте `uboot`, `trust`, завантажувач або таблицю розділів без перевіреної резервної копії, перевіреного на справжність MiniLoader для конкретної моделі й плану відновлення, уже випробуваного на запасному пристрої.
- За можливості відрепетируйте відновлення на запасному пристрої, перш ніж виконувати його на панелі у стіні.

<a id="open-gaps"></a>

### Невирішені питання

Потрібна допомога з таким:

- Підтвердити **перехід у Maskrom** для кожної панелі: чи отвір TPA10 виконує скидання, чи переводить у Maskrom, і де розташована контрольна точка WF1589T.
- Задокументувати, як отримати або видобути **файл завантажувача** для кожної панелі — необхідну передумову аварійного відновлення через Maskrom.
- Провести один повний **тест виведення з ладу й відновлення** на запасному пристрої, щоб перевірити кроки відновлення.
