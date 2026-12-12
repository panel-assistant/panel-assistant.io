---
title: Sonoff NSPanel Pro Gen2 86
description: Відомості про обладнання Sonoff NSPanel Pro Gen2 86, моделі NSPanel Pro з двома реле на тій самій платформі Rockchip і з тією самою лінійкою версій прошивки, що й у 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 дюйма, 480 × 480
support: Лише звіт власника
root: Так, збірка userdebug із su (звіт власника)
webview_ships_with: '131.0.6778.200 на двох пристроях власника; чи це заводська версія, не встановлено'
webview_can_reach: 'Для цієї моделі не встановлено'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (два реле)
    firmware:
      build: ns_relay_4.6.0 і ns_relay_4.7.0 (два пристрої), продукт PX30_Android11, userdebug
      android: '11'
    software:
      appVersion: 1.0.6
      appBuild: '2841'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: nspanel-pro-gen2
      revision: 1.0.1
    results:
      - behavior: dashboard
        outcome: untested
        notes: Звіт охоплює обладнання й датчик наближення. Роботу інформаційної панелі не описано.
      - behavior: proximity
        outcome: fails
        notes: Датчик працював як двійковий датчик Android із профілем NSPanel Pro першого покоління. Після переходу обох пристроїв на профіль Gen2 у версії 1.0.6 збережене калібрування перестало застосовуватися, а покрокове налаштування не вдалося завершити. Сире значення в /sys/class/st_psensor/psensor_value змінюється залежно від відстані.
    limitations:
      - Під час запуску власний застосунок панелі Sonoff видаляв службу спеціальних можливостей Panel Assistant, тож власник тримає застосунок Sonoff вимкненим.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Новий продукт на тій самій платформі.** Gen2 86 — модель із двома реле в [сімействі NSPanel Pro](/uk/hardware/panels/sonoff/). Вона має ту саму лінійку версій прошивки, що й [86P](/uk/hardware/panels/sonoff/nspanel-pro-86p/), але працює на Android 11 замість 8.1. Починаючи з версії 1.0.5 застосунку панелі, для неї є окремий профіль NSPanel Pro Gen2, який розпізнає ідентифікатор продукту `PX30_Android11` й перемикає два реле. Власник fxsml установив Panel Assistant 1.0.6 на два пристрої Gen2 і повідомив наведені нижче відомості. Дякуємо, fxsml. Якщо ваш Gen2 поводиться інакше, надішліть [звіт про помилку або звіт для підтримки](https://github.com/panel-assistant/android/issues/new/choose).
:::

Sonoff продає NSPanel Pro Gen2 86 як нову панель для європейської монтажної коробки 86 мм у чорному (NSPanel86PB-Relay) та білому (NSPanel86PW-Relay) кольорах. Від 86P вона відрізняється обладнанням навколо тієї самої платформи. Це два реле, новіший радіомодуль Zigbee й варіант чипа Rockchip RK3326-S. Почніть зі [сторінки сімейства](/uk/hardware/panels/sonoff/), де зібрано спільні відомості, зокрема про root, оновлення WebView та шлюз Zigbee. Про будь-яку відмінність, яку ви виявите на Gen2, варто повідомити.

<a id="also-sold-as"></a>

## Також продається як

NSPanel Pro Gen2, NSPanel86PB-Relay, NSPanel86PW-Relay, NSPanel Pro Gen2 dual-channel relay smart home control panel, 86 type (панель керування розумним домом із двоканальним реле, тип 86).

|                    |                                                                                                                                                       |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC                | Rockchip **RK3326-S**: 4× Cortex-A35 із частотою до 1,5 ГГц, Mali-G31 (за даними виробника)                                                           |
| Екран              | **Квадратний, 480×480**, 3,95 дюйма (за даними виробника)                                                                                             |
| Оперативна пам’ять | 2 ГБ (за даними виробника)                                                                                                                            |
| Сховище            | 32 ГБ eMMC (за даними виробника)                                                                                                                      |
| Android            | **11** (API 30), збірка `userdebug` із `su`, SELinux у режимі permissive (за звітом власника)                                                         |
| Реле               | **Два**, 5 А на канал, 10 А загалом для резистивного навантаження (за даними виробника). Профіль Gen2 перемикає їх із версії 1.0.5 застосунку панелі. |
| Радіомодулі        | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, тоді як у 86P — MG21), дводіапазонний Wi-Fi, Bluetooth LE                                                 |
| Датчики            | Датчики освітлення й наближення, динамік і мікрофон (за даними виробника)                                                                             |
| Джерело            | [Сторінка продукту Sonoff](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)                  |

<a id="reported-by-an-owner"></a>

## Відомості зі звіту власника

У [звіті android #227](https://github.com/panel-assistant/android/issues/227) fxsml описав два пристрої Gen2 86 із реле. Один працював на прошивці `ns_relay_4.6.0`, інший — на `ns_relay_4.7.0`. Наведені відомості збігаються для обох пристроїв і в кількох деталях відрізняються від [NSPanel Pro першого покоління](/uk/hardware/panels/sonoff/).

|                         | Gen2 86 (обидва пристрої)                                                                                                           |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Прошивка                | `ns_relay_4.6.0` і `ns_relay_4.7.0`                                                                                                 |
| Android                 | 11 (API 30), `userdebug`, є `su`, SELinux у режимі permissive                                                                       |
| Продукт                 | `PX30_Android11`                                                                                                                    |
| Освітлення й наближення | `2-0048`: `ls_stk3acx` і `ps_stk3acx` (Sensortek). Панелі першого покоління використовують `2-0046` `stk3a5x`.                      |
| Сенсорний екран         | `1-002e`: `chsc_cap_touch`                                                                                                          |
| Сигнал наближення       | Двійкове значення 0 або 1 через датчик Android. Сире значення з ширшим діапазоном доступне в `/sys/class/st_psensor/psensor_value`. |
| Системний WebView       | Установлено 131.0.6778.200. Чи це заводська версія, чи оновлена, не встановлено.                                                    |

Базове значення датчика наближення на цих двох пристроях різне, як і на панелях першого покоління, тож важлива лише зміна відносно стану спокою. На пристрої з версією 4.7.0 сире значення становило близько 5780, коли нікого не було перед панеллю, близько 7950, коли людина стояла на відстані, з якої можна користуватися панеллю, і від 28 000 до 36 000, коли рука була приблизно за 10 см.

У версії 1.0.6 після переходу з профілю NSPanel Pro першого покоління на профіль Gen2 покрокове налаштування наближення не вдалося завершити на жодному з двох пристроїв. Застосунок панелі версії 1.0.7 містить профіль Gen2 редакції 1.0.2, у якому вказано мікрофон і датчики освітленості та наближення. Застосунок також може повторно використати сумісне калібрування, збережене для того самого датчика наближення в попередньому профілі. Звіт про обидва пристрої надійшов до цих змін.

<a id="what-carries-over-from-the-86p"></a>

## Що спільного з 86P

Sonoff випускає прошивки для Gen2 і панелей першого покоління в одній лінійці версій. Версія 4.7.0 охоплює обидва покоління. <span lang="en">Before panel app 1.0.5 the panel app's NSPanel Pro profile matched on the RK3326 board name, so installation, the dashboard, screen control and the shared NSPanel Pro behaviour work as on the 86P, and an owner has confirmed this on a Gen2.</span> Із версії 1.0.5 Gen2 має власний профіль, який додає керування реле. Версія Android, чип датчиків і контролер сенсорного екрана відрізняються від 86P, як зазначено вище.
