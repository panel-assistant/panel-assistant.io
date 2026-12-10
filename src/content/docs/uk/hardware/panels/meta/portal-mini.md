---
title: Meta Portal Mini
description: Характеристики Meta Portal Mini, 8-дюймового Portal другого покоління на тій самій платформі Qualcomm QCS605, що й перевірений у вимірюваннях Portal 10 дюймів (2-ге покоління), і чого очікувати від роботи Panel Assistant на цій моделі.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 дюймів, 1280 × 800
support: Не перевірено
root: Root-доступ не потрібен; імовірно, достатньо перемикача ADB від Meta
webview_ships_with: 'Для цієї моделі не встановлено'
webview_can_reach: 'Для цієї моделі не встановлено. На Portal 10 дюймів (2-ге покоління) підтверджено, що штатна прошивка дозволяє використовувати лише WebView від Meta.'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
---

:::note
**Не перевірено.** Panel Assistant ще не запускали на жодному Portal Mini. За повідомленням одного власника, пристрій визначає себе як `omni`: це та сама платформа Android, що й у [Portal 10" (2-ге покоління)](/uk/hardware/panels/meta/portal-10-gen2/), тому пристрій отримує профіль сімейства Meta Portal.
:::

Portal Mini — найменший Portal другого покоління, з екраном 8 дюймів. В опублікованому розборі пристрою вказано той самий процесор Qualcomm **QCS605**, що й у 10-дюймової моделі другого покоління, на якій проводили вимірювання, і такий самий обсяг пам’яті. Тому, за винятком екрана, очікується, що Mini працюватиме так само.

|                    | Portal Mini                                        | Portal 10" (2-ге покоління), за вимірюваннями |
| ------------------ | -------------------------------------------------- | --------------------------------------------- |
| Екран              | 8 дюймів, 1280×800                                 | 10,1 дюйма, 1280×800                          |
| SoC                | Qualcomm QCS605 (розбір TechInsights)              | Qualcomm QCS605                               |
| Оперативна пам’ять | 3 GB LPDDR4X                                       | Близько 3 GB                                  |
| Сховище            | 8 GB                                               | 6,7 GB для застосунків і даних                |
| Android            | 10                                                 | 10                                            |
| Підключення        | Wi-Fi 5, Bluetooth 5.0, USB-C за решіткою динаміка | Wi-Fi, Bluetooth LE, USB-C                    |
| Рік випуску        | 2019                                               | 2019                                          |

## Налаштування й використання

Усе описане нижче виміряно на [Portal 10" (2-ге покоління)](/uk/hardware/panels/meta/portal-10-gen2/). Очікується, що це стосується й Mini, оскільки на ньому працює те саме програмне забезпечення Meta на тій самій платформі Android 10. На Mini цього ще не перевіряли. Прочитайте такі розділи на тій сторінці:

- [Перед купівлею](/uk/hardware/panels/meta/portal-10-gen2/#перед-купівлею): потрібно залишатися в обліковому записі Meta й знову вмикати ADB після перезапуску.
- [Увімкнення ADB](/uk/hardware/panels/meta/portal-10-gen2/#увімкнення-adb) і [встановлення Panel Assistant](/uk/hardware/panels/meta/portal-10-gen2/#встановлення-panel-assistant).
- [Що працює](/uk/hardware/panels/meta/portal-10-gen2/#що-працює) і [поточні обмеження](/uk/hardware/panels/meta/portal-10-gen2/#поточні-обмеження).
- [Оновлення](/uk/hardware/panels/meta/portal-10-gen2/#оновлення), [конфіденційність](/uk/hardware/panels/meta/portal-10-gen2/#приватність) і [скидання до заводських налаштувань](/uk/hardware/panels/meta/portal-10-gen2/#відновлення-заводське-скидання).

Під час першого запуску застосунок панелі вибирає профіль за відомостями, які повідомляє Portal. Дивіться, [як застосунок панелі розпізнає Portal](/uk/hardware/panels/meta/#how-to-tell-which-model-you-have). Найкорисніші відомості, які власник може [надіслати](https://github.com/panel-assistant/android/issues), — це кодова назва, яку повідомляє пристрій.

## Прошивка

<div lang="en">

Community research reports Portal Mini on `omni`, firmware `3051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. See [the family security and provisioning note](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

</div>

У [каталозі прошивок Portal Mini](/uk/hardware/firmware/builds/meta-portal-mini-8/) є перелік збірок, оригінальні посилання на завантаження від Meta й копії в Internet Archive.

## Джерела

- [TechInsights, розбір Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804): процесор QCS605.
- [Вікіпедія, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal): екран, оперативна пам’ять, сховище, версія Android, підключення та рік випуску.
