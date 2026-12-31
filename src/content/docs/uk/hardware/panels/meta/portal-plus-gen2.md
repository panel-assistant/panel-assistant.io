---
title: Meta Portal+ (2-ге покоління)
description: Характеристики й посилання на інструкції з налаштування Meta Portal+ (2-ге покоління), 14-дюймового Portal 2021 року, роботу якого з Panel Assistant ще не перевірено.
vendor: Meta
model: Portal+ (2-ге покоління)
soc: Не оприлюднено
android: '10'
screen: 14 дюймів, 2160 × 1440
support: Не перевірено
root: Root-доступ не потрібен; імовірно, достатньо перемикача ADB від Meta
webview_ships_with: 'Для цієї моделі версію не з’ясовано'
webview_can_reach: 'Версію не з’ясовано — прошивка приймає лише WebView від Meta, тому підвищити версію може лише Meta. Це з’ясовано з аналізу прошивки, але ще не перевірено на пристрої'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2-ге покоління)
  order: 3
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Роботу з Panel Assistant не перевірено.**

Виконайте кроки для перевіреної моделі [Portal 10" (2-ге покоління)](/uk/hardware/panels/meta/portal-10-gen2/). Очікується, що вони підійдуть і для цієї моделі, оскільки обидві працюють на Android 10 з однаковим програмним забезпеченням Meta.

<a id="setup-and-use"></a>

## Налаштування й використання

1. Прочитайте розділ [Перед купівлею](/uk/hardware/panels/meta/portal-10-gen2/#before-you-buy). Не можна виходити з облікового запису Meta, а за замовчуванням після перезапуску доступ до ADB втрачається.
2. [Увімкніть ADB](/uk/hardware/panels/meta/portal-10-gen2/#enabling-adb).
3. [Установіть Panel Assistant](/uk/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. За бажанням, якщо використовуєте профіль сімейства Meta Portal, на сторінці **Налаштувати** в розширених налаштуваннях розділу **Система** увімкніть **Залишати ADB через USB увімкненим**. Після перезапуску ця функція може знову ввімкнути налагодження через USB, але не через мережу.
5. [Надішліть кодову назву пристрою](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md), яку повідомляє ваш Portal. Ми ще не бачили, яку назву повідомляє ця модель.

Застосунок сам [вибирає профіль](/uk/hardware/panels/meta/#how-to-tell-which-model-you-have). Якщо ваш Portal+ повідомляє `cipher` або `omni`, застосунок використовує профіль сімейства Meta Portal. В інших випадках він використовує профіль Generic.

За даними досліджень спільноти, кодова назва цієї моделі — `cipher`. У версіях до 1.1.0-rc2 Panel Assistant не вимикає перевірку застосунків, яку виконує Meta на `cipher`, тому пристрій може відхиляти оновлення застосунків.

У крайньому разі тут теж має спрацювати [скидання до заводських налаштувань](/uk/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) за інструкцією для 10-дюймової моделі. Воно видаляє всі дані, а для повторного налаштування потрібно ввійти в обліковий запис Meta.

<a id="hardware"></a>

## Апаратні характеристики

|                  | Portal+ (2-ге покоління)                                                        |
| ---------------- | ------------------------------------------------------------------------------- |
| Екран            | 14 дюймів, 2160×1440, горизонтальна орієнтація, підставка з регулюванням нахилу |
| SoC              | Не оприлюднено                                                                  |
| Камера           | 12 Мп, кут огляду 131°                                                          |
| Звук             | Чотири мікрофони, два динаміки й сабвуфер                                       |
| Конфіденційність | Кнопка вимкнення камери й мікрофона, вбудована шторка камери                    |
| Мережа           | Дводіапазонний Wi-Fi, Bluetooth 5.1                                             |

Для порівняння див. [характеристики 10-дюймової моделі](/uk/hardware/panels/meta/portal-10-gen2/#specifications). Модель із поворотним екраном діагоналлю 15,6 дюйма — це [Portal+ (1-ше покоління)](/uk/hardware/panels/meta/portal-gen1/).

<a id="firmware"></a>

## Прошивка

У [каталозі прошивок](/uk/hardware/firmware/builds/meta-portal-plus-gen2/) наведено збірки й посилання для завантаження.

За даними досліджень спільноти, CVE-2026-43499 перевірено на прошивці `4051355900018050` з ядром `4.9.227-perf+`. Panel Assistant не потребує використання цієї вразливості, і ми її не перевіряли. Див. [обмеження й джерело](/uk/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Джерела

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) і [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics): екран, камера, засоби керування конфіденційністю й радіомодулі.
- [Meta for Developers: налаштування Portal для застосунків Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): версія Android і процедура ввімкнення ADB.
