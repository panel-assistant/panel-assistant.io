---
title: Smatek S6E
description: Апаратні характеристики Smatek S6E та варіантів S6EPro-NZ і S6PE-NZ.
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 дюйми, 480 × 480
support: Не перевірено
sold_as_note: Шлюз Tuya Zigbee і два дротові реле
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: Android 11, живлення від мережі змінного струму, Ethernet, RS485 і два реле
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 і живлення через Ethernet
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ніхто ще не підтвердив встановлення Panel Assistant на цій панелі чи перемикання її реле за допомогою Panel Assistant.

Перед покупкою [перевірте, чи не схожа панель на інші моделі](/uk/hardware/panels/tuya/t6e/). Панелі `TPP01-Z` (RK3308) працюють на Linux і не можуть запускати Panel Assistant. Пропустіть описану на тій сторінці перевірку на Android 8.1 для S6EPro-NZ і S6PE-NZ, оскільки вони працюють на Android 11.

[Smatek наводить такі характеристики S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/):

- 4-дюймовий екран, Android 8.1, 2 ГБ оперативної пам’яті та 8 ГБ сховища
- шлюз Tuya Zigbee і два дротові реле
- два **мікрофони** та **динамік** потужністю 1 Вт. Голосові функції не перевірено

<a id="related-models"></a>

## Споріднені моделі

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/): PX30, Android 11, живлення від електромережі, Ethernet, RS485 і два реле.
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/): Android 11, живлення через Ethernet.

<a id="panel-assistant-profile"></a>

## Профіль Panel Assistant

У Panel Assistant 1.1 додано профіль `smatek-t6e-s6e` для S6E. Він не керує реле.

Версія 1.0 може [помилково розпізнати панель `px30_evb` як Sonoff](/uk/hardware/panels/tuya/t6e/#panel-assistant-profile). Версія 1.1 досі припускається цієї помилки, якщо версія продукту починається з `s6_android_`.

<a id="owner-reports"></a>

## Повідомлення власників

- Один із власників, який припустив, що в його панелі встановлено плату S6E, після запису образу прошивки [повідомив про `px30_evb` та `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736).
- Власник S6E [повідомив про лінії керування реле](https://github.com/seaky/nspanel_pro_tools_apk/issues/95) на `gpio114` і `gpio115`.
