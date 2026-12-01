---
title: Tuya T6E
description: 'Апаратні характеристики, варіанти в продажу й обмеження профілю Panel Assistant для 4-дюймової T6E з Android.'
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
sold_as:
  - brand: Smatek
    name: T6E
    note: 'Android 8.1 із Tuya Zigbee'
  - brand: Zemismart
    name: T6E
    note: '4-дюймова панель для ринку ЄС'
  - brand: Avatto
    name: T6E
    note: 'Версія з PX30 та Android'
  - brand: MOES
    name: T6E
    note: '4-дюймова версія з Android'
evidence: [documented]
sourceCommit: 1eade83613e2dddb8cd4b94f16689f0b8a18b9be
---

T6E з Android — 4-дюймова панель для вбудованого монтажу в стіну з екраном 480 × 480. Smatek вказує Rockchip PX30, Android 8.1, 1 ГБ оперативної пам’яті, 8 ГБ сховища, Wi-Fi 2.4 ГГц, BLE і шлюз Tuya Zigbee. [Smatek S6E](/uk/hardware/panels/smatek/s6e/) має споріднену конструкцію з двома дротовими реле. [Порівняння панелей Tuya](https://pages.tuya.com/iot/Touch-Control-Panel), [сторінка Smatek T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

## Інші назви в продажу

- У каталозі Zemismart зазначено 4-дюймову T6E для ринку ЄС у версіях Tuya й Alexa. [T6E у каталозі Zemismart](https://www.zemismart.com/products/t6e).
- У посібнику до однієї з версій Avatto T6E зазначено PX30 і Android 8.1. Avatto також використовує назву T6E для моделі Smart Control Panel S з Linux і RK3308B-S. Перевіряйте операційну систему й процесор в описі конкретної товарної пропозиції. [Посібник до T6E з Android (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [сторінка T6E з Linux](https://avattoeg.com/product/smart-control-panel-s/).
- Один із продавців указує T6E як назву 4-дюймової панелі MOES з Android. [Пропозиція MOES T6E у продавця](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

## Профіль Panel Assistant

У випусках, які визначають профіль Sonoff NSPanel Pro лише за спільними ідентифікаторами Android, T6E або S6E може отримати назву й налаштування Sonoff, якщо назва моделі чи пристрою містить `px30` або `rk3326` чи версія продукту починається з `s6_android_`. Профіль Sonoff розрахований на наявність каталогу шлюзу Zigbee від Sonoff і приховану системну панель навігації. Він розпізнає пакет застосунку головного екрана eWeLink і не має зіставлення для реле S6E. [Повідомлення про запис образу на ймовірну плату S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [обговорення власників T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

Власники S6E повідомляють про радіомодуль Zigbee на `ttyS5`, тест, для якого знадобилося створити каталог шлюзу Sonoff, і лінії керування реле на `gpio114` та `gpio115`. Супровідник Tools також зауважив, що T6E і Sonoff 86P мали схожі системні компоненти, але по-різному обробляли широкомовні повідомлення від несистемних застосунків. Встановлення Panel Assistant і керування радіомодулем та реле на цих варіантах залишаються неперевіреними. [Повідомлення про послідовний порт Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [повідомлення про каталог шлюзу](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [повідомлення про реле S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [порівняння прошивок T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
