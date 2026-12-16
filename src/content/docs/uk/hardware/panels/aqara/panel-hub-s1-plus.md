---
title: Aqara Panel Hub S1 Plus
description: Відомості про обладнання з аналізу прошивки та обмеження заводської ОС і ADB для Aqara Panel Hub S1 Plus. Заводська прошивка заблокована й не підтримується; потрібен Android, підготовлений власником.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Дослідження
root: Немає на заводській прошивці; заблокований завантажувач і виробнича збірка user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, прошивка 4.5.80_0016.0017)'
webview_can_reach: 'Потрібне оновлення до сучасного 32-бітного WebView armeabi-v7a на Android, підготовленому власником'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 06eedd22c1d488c17fe799ed210242950c3e73b6
---

:::note
**Лише аналіз прошивки: проєкт не випробував жодного реального пристрою, а профіль для цієї панелі не постачається в комплекті.** Заводська прошивка Aqara не підтримується. Відомості про обладнання на цій сторінці наведено лише для довідки, зокрема для власників, які вже самостійно підтримують підготовлене середовище Android за межами інсталяційних можливостей Panel Assistant.
:::

## Обмеження заводської прошивки

Аналіз заводської збірки `4.5.80_0016.0017` підтверджує, що Aqara Panel Hub S1 Plus постачається із заблокованим завантажувачем і заблокованою виробничою збіркою Android 10 `user` (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`) без доступних користувачеві параметрів розробника чи перемикача ADB у `LumiSettings`. Оскільки заводська прошивка не надає способу встановлення через ADB без root, панель із заводською прошивкою не підтримується. Panel Assistant не розробляє підтримку заводської ОС і не надає інструкцій із розблокування завантажувача, перепрошивання чи отримання підвищених прав доступу.

## Моделі та ідентифікація плати

- **Торгові назви та ідентифікатори моделей:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` — глобальна версія EU/US/AU/KR, `lumi.switch.acn034` — CN, коди виробника `JYMKP01LM` — Wi-Fi та `JYMKP02LM` — з USB Ethernet `eth0`).
- **Ідентифікація плати й виробника:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`, `ro.board.platform=peony`). У `/vendor/etc/build.prop` задано `ro.sys.name=Aqara-Panel`, `ro.sys.model=lumi.switch.acn034` і `ro.sys.manufacturer=Aqara`.
- **Досліджена прошивка:** `4.5.80_0016.0017`.

## Довідка з обладнання для пристроїв, підготовлених власником

Наведені нижче інтерфейси визначено зі статичного аналізу прошивки `4.5.80_0016.0017`; їх не перевірено на реальному пристрої.

- **SoC, ABI, WebView і TLS:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **лише 32-бітний користувацький простір `armeabi-v7a`** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`, `abilist64` порожній). Будь-який APK або System WebView (`product/app/webview`), установлений на підготовленому власником пристрої, потребує виконуваних файлів `armeabi-v7a`. 64-бітні APK (`arm64-v8a`) не працюватимуть. Заводський WebView Chromium `74.0.3729.186` (`armeabi-v7a`) надто старий для сучасних інформаційних панелей Home Assistant. Оновіть WebView до сучасної версії `armeabi-v7a` або використовуйте вбудований засіб відображення. У `/system/etc/security/cacerts/` (138 кореневих центрів сертифікації) є `ISRG Root X1` від Let’s Encrypt (`6187b673.0`), але немає `ISRG Root X2` (`8794b4e3.0`). Ланцюжки HTTPS від Let’s Encrypt мають вести до `ISRG Root X1` безпосередньо або через перехресний підпис X1.
- **Реле настінної основи й облік електроенергії:** Ними керує мікроконтролер знімної настінної основи (Huada HC32 / `UniverBase`) через UART `/dev/ttyS3` (`115200 8N1`, `0777`, `system:system`). Прямі GPIO й вузли sysfs `/sys/class/strelay` не використовуються. Команда `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` звертається до каналів реле `4.1.85`–`4.3.85` (CH1–CH3), активної потужності навантаження `0.12.85` (W), накопиченої енергії `0.13.85`, стану захисту `8.0.2014` (`0` — норма, `1` — перегрів `85 °C`, `2` — перевантаження `2200 W`) і версії прошивки мікроконтролера основи `8.0.2022`. Перед прямим доступом до `/dev/ttyS3` зупиніть служби виробника `ha_*` (`sys.svc.gateway=100`), щоб `ha_master` не зайняла послідовний порт одночасно.
- **Радіомодуль Zigbee / Thread:** Silicon Labs EFR32MG Multi-PAN Zigbee/Thread RCP на SPI `/dev/spidev2.0` (`4 MHz` під час роботи, `2 MHz` під час OTA, IRQ `PH19` / `gpio243`, пробудження `PB8` / `gpio40`, скидання `PB7` / `gpio39`). У заводській прошивці працює з `cpcd` і `zigbeed` / `Z3Gateway` / `ha_matter` (PTY `/dev/ttyZigbeeNCP`). Зупиніть служби виробника `zigbee_*` (`sys.zigbee.ota=21`), перш ніж керувати SPI напряму.
- **Датчики наближення й освітленості:** Датчик наближення VisionICs `VI5300` із вимірюванням часу прольоту (ToF) (`twi1` `0x6c`, `"vi5300 Proximity Sensor"`) доступний через Android `SensorManager` (`TYPE_PROXIMITY`) з **інвертованою двійковою полярністю** (`1.0` — близько, `0.0` — далеко). Необроблену відстань у міліметрах можна зчитати, а поріг спрацювання — встановити через `/dev/vi5300`: `ioctl` `0x8010700c` зчитує 16-байтову структуру дальності, а `0x4004700f` установлює поріг у мм. Датчик освітленості — `MK6212` (`twi1` `0x43`, `"mk6212 Ambient Light Sensor"`, `TYPE_LIGHT`). Після перезапуску `VI5300` не працює до запуску `/system/bin/vi5300 -s` (`setprop sys.gateway.config 3`).
- **ПЗ виробника й запуск системи:** На підготовлених власником пристроях із заміненим інтерфейсом Aqara `com.lumi.systemmanager` (`SystemManager.apk`) виконує `setprop sys.gateway.config 3` під час завантаження, щоб `VI5300` почав вимірювати відстань. Якщо вимкнути `com.lumi.systemmanager` і не зберегти цей запуск, `TYPE_PROXIMITY` залишиться неактивним. Залиште `com.lumi.settings` (`LumiSettings.apk`), бо стандартного AOSP `Settings.apk` немає. Статичний аналіз прошивки виявив такі пакети виробника, які можна розглянути для вимкнення під час заміни інтерфейсу Aqara (жоден ще не перевірено на реальному пристрої, зокрема застосунок OTA `com.lumi.ota`): `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`, `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.goodix.rawdata`, `com.lumi.factory` і `com.android.gallery3d`.
- **Мікрофони та звук:** 4-канальний масив цифрових мікрофонів (`SUNXI-DMIC`) через Android `AudioRecord` (карта мікшера ALSA `1`, регулятори `0..3` через `tinymix`) і динамік (`SUNXI-CODEC`, увімкнення підсилювача через `PF2`).
- **Дисплей, дотик, RTC і температура:** 4-лінійний MIPI DSI `gc9702_lcd` (`720x1440` у портретній орієнтації, `1440x720` в альбомній, `ro.sf.lcd_density=240`). Підсвічування через `Settings.System.screen_brightness` (`0`–`255`) або `/sys/class/leds/lcd-backlight/brightness` (лише `system:system`, апаратний `pwm3` на `50 kHz`). Ємнісний сенсорний контролер Goodix (`twi0` `0x5d`, `/sys/class/ctp/tp_version`), апаратний годинник `sd2059` (`twi1` `0x32`), температура SoC у `/sys/class/thermal/thermal_zone0/temp` (тисячні частки градуса C).
- **Недоступні:** Параметри розробника або перемикач ADB для користувача в заводській прошивці, виконання 64-бітних файлів (`arm64-v8a`), `ISRG Root X2` Let’s Encrypt (`8794b4e3.0`) у заводському сховищі системних центрів сертифікації (є `ISRG Root X1`), фізична камера (попри неактивні заглушки HAL камери в `/vendor/etc/init`), акселерометр, гіроскоп, магнітометр, датчики температури й вологості, прямі вузли GPIO sysfs для реле та `/dev/ttyS2`, `/dev/ttyS4`, `/dev/ttyS5` (вимкнені в DTS).
