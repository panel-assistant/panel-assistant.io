---
title: Portworld YC-SM10P
description: Сумісність інформаційної панелі за звітом власника й результати окремих перевірок Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566; RK3576 on the 2026 Android 14 version
android: '11'
screen: 10.1 in, 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Деякі продавці пропонують панель під назвою Sunworld'
support: Community-tested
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
        notes: Власник повідомив, що інформаційна панель добре працювала з вбудованим рушієм відтворення у профілі Generic. Роботу сенсорного керування окремо не підтверджено.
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
sourceCommit: 4818f3643b069620cac3e87e1d37a390a0e87b25
---

Власник повідомив про базову сумісність інформаційної панелі у профілі Generic. Нижче наведено окремі результати для елементів керування й датчиків. Це результати перевірок власника для зазначеної версії прошивки, без стендового огляду обладнання.

## Опубліковані характеристики

За даними оголошень на AliExpress, панель має 10,1-дюймовий екран із роздільною здатністю 1280 × 800. Під однією назвою моделі продаються дві версії. В одному оголошенні зазначено Rockchip RK3566 і Android 11. Саме цієї версії стосуються звіти власника вище. В іншому описано версію 2026 року з RK3576, Android 14, 4 ГБ оперативної пам’яті, IPS-екраном і роз’ємами RJ45, RS485 та USB Type-C. У третьому оголошенні панель продається як Sunworld YC-SM10P.

Ці дані взято з описів продавців, переглянутих у листопаді 2026 року. Вимірювань не проводили. Назва бренду в оголошенні не вказує, хто є продавцем. Див. [оголошення для RK3566](https://www.aliexpress.com/item/1005011952795896.html), [оголошення для RK3576](https://www.aliexpress.com/item/1005012371267912.html) та [оголошення під назвою Sunworld](https://www.aliexpress.com/item/1005012467458518.html).
