---
title: Sunworld YC-SM55P
description: Сумісність інформаційної панелі за звітом власника й результати окремих перевірок Sunworld YC-SM55P.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5.5 in, 1280 × 720
support: Community-tested
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-129-generic
    source: https://github.com/panel-assistant/android/issues/129
    observed: '2026-08-28'
    model:
      manufacturer: Sunworld
      name: YC-SM55P
    firmware:
      build: P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01
      android: '14'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: Власник повідомив, що інформаційна панель працювала на пристрої у профілі Generic. Вбудований рушій відтворення повідомив, що її відображено. Роботу сенсорного керування окремо не підтверджено.
      - behavior: proximity
        outcome: not-fitted
        notes: Власник підтвердив відсутність обладнання для виявлення наближення.
      - behavior: leds
        outcome: not-fitted
        notes: Власник повідомив, що кольорових світлодіодів немає.
    limitations:
      - Результати повідомлено для профілю Generic. Пізніша публікація профілю спільноти не підтверджує його активацію чи підтримку обладнання.
      - Панель продається як Sunworld YC-SM55P і побудована на платі Portworld P76S01. Необроблене значення моделі в Android — rk3576s_u.
      - Власник підтвердив, що камеру не встановлено. Самих декларацій у прошивці недостатньо, щоб підтвердити фізичну наявність обладнання.
sourceCommit: d4bc441d28602654b5d4238abf58e5892392d3e6
---

Власник повідомив про базову сумісність інформаційної панелі у профілі Generic. Нижче наведено окремі результати для елементів керування й датчиків. Це результати перевірок власника для зазначеної версії прошивки, без стендового огляду обладнання.

## Опубліковані характеристики

В оголошенні на AliExpress, де брендом зазначено Sunworld, описано 5,5-дюймовий IPS-екран із роздільною здатністю 1280 × 720, два мікрофони, динамік потужністю 1 Вт, відсутність камери та роз’єм RJ45. Живлення подається від джерела 12 В постійного струму або через Ethernet. У назві оголошення також згадано RS485. Продавці пропонують панель з Android 11 або 13. Звіт власника вище стосується екземпляра з Android 14. Дані з цього [оголошення](https://www.aliexpress.com/item/1005012430488902.html) переглянуто в листопаді 2026 року. Їх навів продавець, вимірювань не проводили.
