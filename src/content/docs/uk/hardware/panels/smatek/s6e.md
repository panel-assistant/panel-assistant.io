---
title: Smatek S6E
description: 'Апаратні характеристики Smatek S6E та варіантів S6EPro-NZ і S6PE-NZ.'
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
sold_as_note: 'Шлюз Tuya Zigbee і два дротові реле'
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: 'Android 11, живлення від мережі змінного струму, Ethernet, RS485 і два реле'
  - brand: Smatek
    name: S6PE-NZ
    note: 'Android 11 і живлення через Ethernet'
evidence: [documented]
sourceCommit: 1eade83613e2dddb8cd4b94f16689f0b8a18b9be
---

Smatek описує S6E як 4-дюймову панель з Android 8.1, 2 ГБ оперативної пам’яті, 8 ГБ сховища, шлюзом Tuya Zigbee і двома дротовими реле. [Сторінка Smatek S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/).

## Споріднені моделі

S6EPro-NZ — панель на PX30 з Android 11, живленням від електромережі, Ethernet, RS485 і двома реле. [Сторінка Smatek S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/).

За даними Smatek, S6PE-NZ з Android 11 призначена для встановлення з живленням через Ethernet. [Сторінка Smatek S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/).

## Повідомлення власників

Один із власників припустив, що в його панелі встановлено плату S6E, і повідомив про ідентифікатори Android `px30_evb` та `s6_android_1.0.2` після запису образу прошивки. Інший власник S6E повідомляє про дві лінії керування реле на `gpio114` і `gpio115`. Керування реле й встановлення Panel Assistant залишаються неперевіреними. На [сторінці сімейства T6E](/uk/hardware/panels/tuya/t6e/#%D0%BF%D1%80%D0%BE%D1%84%D1%96%D0%BB%D1%8C-panel-assistant) описано, як ці ідентифікатори Android можуть призвести до вибору профілю Sonoff. [Повідомлення про запис образу](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [повідомлення про реле](https://github.com/seaky/nspanel_pro_tools_apk/issues/95).
