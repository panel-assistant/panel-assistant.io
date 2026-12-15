---
title: Aqara Panel Hub S1 Plus
description: Відомості про обладнання з аналізу прошивки та обмеження заводської ОС і ADB для Aqara Panel Hub S1 Plus. Заводська прошивка заблокована й не підтримується; потрібен Android, підготовлений власником.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Дослідження
root: Немає на заводській прошивці; заблокований завантажувач і виробнича збірка user
webview_ships_with: 'AOSP System WebView на розділі product (прошивка 4.5.80_0016.0017)'
webview_can_reach: 'Не з’ясовано; потрібен 32-бітний WebView armeabi-v7a на Android, підготовленому власником'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

:::note
**Лише аналіз прошивки: проєкт не випробував жодного реального пристрою, а профіль для цієї панелі не постачається в комплекті.** Заводська прошивка Aqara не підтримується. Відомості про обладнання на цій сторінці наведено лише для довідки, зокрема для власників, які вже самостійно підтримують підготовлене середовище Android за межами інсталяційних можливостей Panel Assistant.
:::

## Обмеження заводської прошивки

Аналіз заводської збірки `4.5.80_0016.0017` підтверджує, що Aqara Panel Hub S1 Plus постачається із заблокованим завантажувачем і заблокованою виробничою збіркою Android 10 `user` (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`) без доступних користувачеві параметрів розробника чи перемикача ADB у `LumiSettings`. Оскільки заводська прошивка не надає способу встановлення через ADB без root, панель із заводською прошивкою не підтримується. Panel Assistant не розробляє підтримку заводської ОС і не надає інструкцій із розблокування завантажувача, перепрошивання чи отримання підвищених прав доступу.

## Моделі та ідентифікація плати

- **Торгові назви та ідентифікатори моделей:** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` глобальна EU/US/AU/KR; `lumi.switch.acn034` CN).
- **Ідентифікація плати:** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`).
- **Досліджена прошивка:** `4.5.80_0016.0017`.

## Довідка з обладнання для пристроїв, підготовлених власником

Наведені нижче інтерфейси визначено зі статичного аналізу прошивки `4.5.80_0016.0017`; їх не перевірено на реальному пристрої.

- **SoC та ABI:** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **лише 32-бітний користувацький простір `armeabi-v7a`** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` порожній). Будь-який APK або System WebView (`product/app/webview`), установлений на підготовленому власником пристрої, потребує виконуваних файлів `armeabi-v7a`; 64-бітні APK (`arm64-v8a`) не працюватимуть.
- **Реле настінної основи (`switch_ch`):** Керує MCU знімної базової пластини (`lichun`) через UART `/dev/ttyS5` (`system:system`), обробляючи фізичні канали реле та вимірювання потужності через послідовний інтерфейс, а не прямі GPIO чи вузли sysfs `/sys/class/strelay`.
- **Радіо Zigbee / Thread:** Silicon Labs EFR32 NCP на UART `/dev/ttyS3` (`0777`, `system:system`), у заводській прошивці поєднаний із `cpcd` і `zigbeed` / `Z3Gateway` (PTY `/dev/ttyZigbeeNCP`); прямий доступ до послідовного порту конкурує з цими демонами, коли вони працюють.
- **Мікрофони та звук:** 4-канальний масив цифрових мікрофонів (`SUNXI-DMIC`) через Android `AudioRecord` (карта мікшера ALSA `1`, регулятори `0..3` через `tinymix`) та динамік (`SUNXI-CODEC`).
- **Наближення / радар mmWave:** Доступні через Android `SensorManager` (`TYPE_PROXIMITY`), вузли sysfs порогів утримання радара — у `/sys/class/input/event6/device/{ahold,bhold}`.
- **Дисплей, дотик і температура:** Підсвічування через `Settings.System.screen_brightness` (`0`–`255`) або PWM sysfs `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}` (`/sys/class/leds/lcd-backlight/brightness` доступний лише `system:system`); `ro.sf.lcd_density=240`; ємнісний сенсорний контролер Goodix (`/sys/class/ctp/tp_version`); температура SoC у `/sys/class/thermal/thermal_zone0/temp` (тисячні частки градуса C).
- **Недоступні:** Параметри розробника чи перемикач ADB для користувача в заводській ОС, виконання 64-бітних файлів (`arm64-v8a`), фізична камера (попри заглушки HAL камери з відкладеним запуском у `/vendor/etc/init`) та прямі вузли реле GPIO sysfs.
