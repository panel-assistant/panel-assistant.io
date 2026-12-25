---
title: Portworld YC-SM10P
description: Сумісність за звітами власника й технічні характеристики Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; RK3576 у версії 2026 року з Android 14
android: '11'
screen: 10,1 дюйма, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Деякі продавці пропонують панель під назвою Sunworld'
support: Перевірено спільнотою
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-138-generic
    source: https://github.com/panel-assistant/android/issues/138
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.6
      appBuild: '527'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: Власник повідомив, що інформаційна панель добре працювала із вбудованим рушієм відтворення у профілі Generic. Роботу сенсорного керування окремо не підтверджено.
    limitations:
      - Цей звіт про інформаційну панель передує пізнішим перевіркам із профілем спільноти. Виправлені відомості про датчики наведено в наступному звіті.
  - schemaVersion: 1
    id: android-138-corrected-hardware
    source: https://github.com/panel-assistant/android/issues/138#issuecomment-5570358840
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.7-rc3
      appBuild: '707'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.yc-sm10p
      revision: unknown
    results:
      - behavior: brightness
        outcome: works
        notes: Регулювання яскравості запрацювало після надання дозволу WRITE_SETTINGS.
      - behavior: sleep-wake
        outcome: works
        notes: Під час переходу в режим сну та пробудження власник зафіксував значення 4 / 0 для живлення підсвічування та 0 / 120 для яскравості.
      - behavior: light
        outcome: fails
        notes: 'Виправлення. Датчик, про який повідомили спочатку, не реагував. Запис у журналі про запуск датчиків не підтвердив отримання показів.'
      - behavior: proximity
        outcome: fails
        notes: 'Виправлення. Заявлений датчик не реагував. Попереднє повідомлення про його роботу відкликано.'
      - behavior: buttons
        outcome: not-fitted
        notes: Про фізичні кнопки не повідомлялося.
      - behavior: leds
        outcome: not-fitted
        notes: Про світлодіоди не повідомлялося.
      - behavior: relays
        outcome: not-fitted
        notes: Про реле не повідомлялося.
    limitations:
      - Використовувався профіль спільноти версії 0.1.1. Точний хеш ревізії невідомий.
      - Прямий виклик su працював. Питання постійної доступності допоміжної програми залишилося невирішеним.
      - Про сумісність інформаційної панелі раніше повідомляли для профілю Generic. У цьому звіті її не підтверджено окремо для профілю спільноти.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Власник повідомив про базову сумісність інформаційної панелі з профілем Generic на версії з RK3566 та Android 11. У звітах вище наведено окремі результати для елементів керування й датчиків. Ми самі цих перевірок не проводили. Вони не охоплюють усіх версій прошивки.

<a id="published-specifications"></a>

## Опубліковані характеристики

Під однією назвою моделі продаються дві версії, тому перед купівлею перевірте чип (RK3566 або RK3576) і версію Android. Продавці вказують 10,1-дюймовий екран із роздільною здатністю 1280 × 800.

- **[Оголошення для RK3566](https://www.aliexpress.com/item/1005011952795896.html):** Android 11, версія зі звітів власника.
- **[Оголошення для RK3576](https://www.aliexpress.com/item/1005012371267912.html):** версія 2026 року з Android 14, 4 ГБ оперативної пам’яті, IPS-екраном, RJ45, RS485 та USB Type-C.

Панель також продається як [Sunworld YC-SM10P](https://www.aliexpress.com/item/1005012467458518.html). Це відомості з описів продавців, переглянутих у листопаді 2026 року, а не результати вимірювань.
