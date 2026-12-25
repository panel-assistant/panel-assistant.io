---
title: Meta Portal Mini
description: Як налаштувати Panel Assistant на 8-дюймовому Meta Portal Mini, на якому його ще не перевіряли, та які характеристики має пристрій.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 дюймів, 1280 × 800
support: Не перевірено
root: Root-доступ не потрібен; імовірно, достатньо перемикача ADB від Meta
webview_ships_with: 'Для цієї моделі невідомо'
webview_can_reach: 'Невідомо — прошивка приймає лише WebView від Meta, тому оновити його до новішої версії може лише Meta. Це з’ясували під час аналізу прошивки, але на пристрої ще не перевіряли'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Не перевірено.** Panel Assistant ще не запускали на жодному Portal Mini.

Виконайте кроки для [Portal 10" (2-ге покоління)](/uk/hardware/panels/meta/portal-10-gen2/). Очікується, що вони підійдуть і для цієї моделі.

<a id="set-it-up"></a>

## Налаштування

1. Прочитайте розділ [Перед купівлею](/uk/hardware/panels/meta/portal-10-gen2/#before-you-buy). Не виходьте з облікового запису Facebook, інакше ви ризикуєте втратити можливість знову ввімкнути ADB.
2. [Увімкніть ADB](/uk/hardware/panels/meta/portal-10-gen2/#enabling-adb) (налагодження через USB). За замовчуванням після перезапуску ADB вимикається.
3. [Установіть Panel Assistant](/uk/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). Початкове значення параметра **Масштаб (%)** на Portal Mini — 100, а не 85. Змінюйте його лише тоді, коли інформаційна панель відображається неправильно.
4. За бажанням увімкніть у застосунку панелі параметр **Залишати ADB через USB увімкненим**. Після перезапуску він може відновити налагодження через USB, але не через мережу.

Для звичайних [оновлень](/uk/hardware/panels/meta/portal-10-gen2/#updates) не потрібне налагодження ні через USB, ні через мережу.

Потім перегляньте розділи [Що працює](/uk/hardware/panels/meta/portal-10-gen2/#what-works), [Поточні обмеження](/uk/hardware/panels/meta/portal-10-gen2/#current-limitations) і [Конфіденційність](/uk/hardware/panels/meta/portal-10-gen2/#privacy).

Вдавайтеся до [скидання до заводських налаштувань](/uk/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) лише в крайньому разі. Воно стирає все, зокрема застосунок панелі та його налаштування. Для повторного налаштування потрібно пройти процедуру входу від Meta.

За повідомленням одного власника, Portal Mini визначає себе як `omni`, тому отримує [профіль сімейства Meta Portal](/uk/hardware/panels/meta/#how-to-tell-which-model-you-have). Якщо у вас є Portal Mini, [повідомте кодову назву пристрою](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

<a id="hardware"></a>

## Апаратні характеристики

|                    | Portal Mini                                        |
| ------------------ | -------------------------------------------------- |
| Екран              | 8 дюймів, 1280×800                                 |
| SoC                | Qualcomm QCS605                                    |
| Оперативна пам’ять | 3 ГБ LPDDR4X                                       |
| Сховище            | 8 ГБ                                               |
| Android            | 10                                                 |
| Аудіо              | Динамік; наявність мікрофонів не підтверджено      |
| Підключення        | Wi-Fi 5, Bluetooth 5.0, USB-C за решіткою динаміка |
| Рік випуску        | 2019                                               |

<a id="firmware"></a>

## Прошивка

Збірки можна знайти в [каталозі прошивок Portal Mini](/uk/hardware/firmware/builds/meta-portal-mini-8/).

За даними дослідників зі спільноти, на прошивці `3051355900018050` перевіряли експлойт для [CVE-2026-43499](/uk/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant не потребує цього експлойта, і команда Panel Assistant його не перевіряла.

<a id="sources"></a>

## Джерела

- [TechInsights, розбір Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804): процесор QCS605.
- [Вікіпедія, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal): екран, оперативна пам’ять, сховище, версія Android, підключення та рік випуску.
