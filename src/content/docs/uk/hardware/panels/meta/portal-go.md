---
title: Meta Portal Go
description: Чого очікувати від роботи Panel Assistant на Meta Portal Go, 10,1-дюймовому Portal 2021 року з акумулятором. Поки що не перевірено.
vendor: Meta
model: Portal Go
soc: Не оприлюднено
android: '10'
screen: 10,1 дюйма, 1280 × 800
support: Не перевірено
root: Root-доступ не потрібен; імовірно, достатньо перемикача ADB від Meta
webview_ships_with: 'Для цієї моделі версія невідома'
webview_can_reach: 'Версія невідома — прошивка приймає лише WebView від Meta, тому підвищити версію може лише Meta. Це з’ясовано з аналізу прошивки, але на пристрої ще не перевірено'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Не перевірено:** Panel Assistant ще не запускали на жодному Portal Go. Посилання нижче ведуть до інструкцій для [Portal 10" (2-ге покоління)](/uk/hardware/panels/meta/portal-10-gen2/) — моделі, яку ми перевірили. Більшість інструкцій має підійти й тут, адже обидві моделі працюють на Android 10 з однаковим програмним забезпеченням Meta.

На Portal Go можливі дві відмінності:

- **У версіях до 1.1.0-rc2 пристрій може відхиляти оновлення застосунку.** На пристроях із кодовою назвою `terry` попередні версії Panel Assistant не вимикають перевірку застосунків, яку виконує Meta, заставку та панель для проведення пальцем угору. За даними дослідників зі спільноти, саме таку кодову назву має ця модель.
- **Скидання до заводських налаштувань може не спрацювати.** Спочатку потрібно від’єднати живлення, а ця модель має акумулятор. Скидання стирає всі дані, а для повторного налаштування потрібно ввійти в обліковий запис Meta.

<a id="setup"></a>

## Налаштування

1. Прочитайте розділ [Перед купівлею](/uk/hardware/panels/meta/portal-10-gen2/#before-you-buy). Не виходьте з облікового запису Meta, інакше ви можете втратити можливість знову ввімкнути ADB.
2. [Увімкніть ADB](/uk/hardware/panels/meta/portal-10-gen2/#enabling-adb), щоб установити застосунок із комп’ютера через кабель USB-C для передавання даних. Порт USB-C розташований під гумовою заглушкою.
3. [Установіть Panel Assistant](/uk/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. За бажанням увімкніть **Залишати ADB через USB увімкненим** у розширених налаштуваннях розділу **Система** на сторінці **Налаштувати** на панелі. Після перезапуску ця функція може знову ввімкнути налагодження через USB, але не через мережу.

Див. також [що працює](/uk/hardware/panels/meta/portal-10-gen2/#what-works), [поточні обмеження](/uk/hardware/panels/meta/portal-10-gen2/#current-limitations), [оновлення](/uk/hardware/panels/meta/portal-10-gen2/#updates), [конфіденційність](/uk/hardware/panels/meta/portal-10-gen2/#privacy) і [скидання до заводських налаштувань](/uk/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

<a id="camera-voice-and-battery"></a>

## Камера, голосовий помічник і акумулятор

Нічого з наведеного нижче ще не перевірено на Portal Go.

- **Камера й голосовий помічник:** спочатку обидва вимкнені. Їх можна ввімкнути на сторінці **Налаштувати**, якщо Android повідомляє про наявність камери й мікрофона.
- **Акумулятор:** у Home Assistant мають з’явитися датчики рівня заряду, стану, температури та справності акумулятора, а також бінарний датчик **Зовнішнє живлення підключено**. Для цього потрібні Panel Assistant 1.1 і панель, яка повідомляє кодову назву `terry`.

Якщо у вас є Portal Go, будь ласка, [надішліть](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) [кодову назву, яку повідомляє пристрій](/uk/hardware/panels/meta/#how-to-tell-which-model-you-have).

<a id="hardware"></a>

## Апаратні характеристики

|             | Portal Go                                                |
| ----------- | -------------------------------------------------------- |
| Екран       | 10,1 дюйма, 1280×800                                     |
| SoC         | Не оприлюднено                                           |
| Камера      | 12 Мп, надширококутна                                    |
| Звук        | Чотири мікрофони, два динаміки й низькочастотний динамік |
| Живлення    | Акумулятор 44 Вт·год, зарядна підставка                  |
| Android     | 10                                                       |
| Рік випуску | 2021                                                     |

<a id="firmware"></a>

## Прошивка

[Збірки прошивки Portal Go та посилання для завантаження](/uk/hardware/firmware/builds/meta-portal-go/).

Дослідники зі спільноти повідомляють, що перевірили вразливість CVE-2026-43499 на пристрої `terry` із прошивкою `5051355900018050` і ядром `4.9.227-perf+`. Panel Assistant не потребує цієї вразливості й не використовує її. Команда Panel Assistant її не перевіряла. Див. [примітку про безпеку](/uk/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Джерела

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) і [технічні характеристики від Meta](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): екран, камера, звук і акумулятор.
- [Meta for Developers](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): версія Android, ADB і порт USB-C.
