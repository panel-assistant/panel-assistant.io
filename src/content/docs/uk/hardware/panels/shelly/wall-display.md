---
title: Shelly Wall Display (оригінальний)
description: Відомості про обладнання оригінального Shelly Wall Display — 4-дюймової панелі на MT6580 з Android 7, кодова назва Stargate.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Shelly
model: Wall Display (оригінальний)
soc: MT6580
android: '7.0'
screen: 4 дюйми, 480 × 480
support: Дослідження
root: Невідомо; базова збірка userdebug, не підтверджено
webview_ships_with: 'Заводська версія невідома'
webview_can_reach: 'Chromium 119.0.6045.194 через офіційний ZIP-архів WebView від Shelly; найвища основна версія для Android 7'
released: '2023-09 (орієнтовно)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (оригінальний)
  order: 1
---

**На цю модель неможливо встановити Panel Assistant.** На ній установлено Android 7.0, а потрібна щонайменше версія Android 8.0. На прошивці 2.3.0 або новішій ви все ж можете користуватися [вбудованим браузером Home Assistant від Shelly](/uk/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware).

Жодного пристрою цієї моделі не перевірено. Прошивку й оновлення можна знайти на [сторінці сімейства Wall Display](/uk/hardware/panels/shelly/).

<a id="initial-debugging-access"></a>

## Початковий доступ до налагодження

Для цієї моделі не підтверджено жодного способу ввімкнути налагодження через USB. Також не підтверджено, чи можна використовувати ADB через мережу на TCP-порту 5555 без комп’ютера.

[Процедуру для X2i](/uk/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) підтверджено лише на X2i. Спільна прошивка не доводить, що ця процедура працює й на цій моделі. Зверніться до Shelly по інструкції для вашої моделі та версії прошивки.

<a id="specification"></a>

## Технічні характеристики

|                          |                                                                                                                                                                                                                                                                             |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Модель                   | SAWD-0A1XX10EU1                                                                                                                                                                                                                                                             |
| Прошивка                 | Кодова назва **Stargate**, ID пристрою `k400_mt6580_32_n`, стара гілка OTA **WallDisplay**, спільна з [X2](/uk/hardware/panels/shelly/wall-display-x2/)                                                                                                                     |
| SoC                      | MediaTek **MT6580**                                                                                                                                                                                                                                                         |
| Екран                    | **Квадратний, 480×480**, 4 дюйми                                                                                                                                                                                                                                            |
| Android                  | 7.0                                                                                                                                                                                                                                                                         |
| ABI                      | armeabi-v7a                                                                                                                                                                                                                                                                 |
| Аудіо                    | Не встановлено, чи є **мікрофон** або **динамік**                                                                                                                                                                                                                           |
| Датчики                  | У документації зазначено датчики температури, вологості й навколишнього освітлення. Доступ до них через API Android не перевірено                                                                                                                                           |
| Реле                     | 1 вихід                                                                                                                                                                                                                                                                     |
| WebView (рушій браузера) | Відсутній у стандартному OTA-оновленні. [Окремий ZIP-архів від Shelly](/uk/hardware/panels/shelly/#webview) встановлює `com.google.android.webview` **119.0.6045.194** — найновішу версію для Android 7                                                                     |
| Root (повний контроль)   | Наявність root-доступу не підтверджено. В OTA-оновленні вказано базову збірку `userdebug` (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), тому `adb root` може працювати, **якщо** вдасться встановити з’єднання через adb. На пристрої це не підтверджено. |
| Випуск                   | Орієнтовно вересень 2023 року. Того ж місяця модель уперше показали на IFA Berlin ([Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/))                                                 |

<a id="source"></a>

## Джерело

[База знань Shelly Wall Display](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
