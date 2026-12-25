---
title: Tuya T6E
description: 'Апаратні характеристики, варіанти в продажу й обмеження профілю Panel Assistant для 4-дюймової панелі T6E з Android.'
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 дюйми, 480 × 480
support: Не перевірено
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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Перед купівлею перевірте, чи в описі товару вказано **Rockchip PX30** і **Android 8.1**. Panel Assistant ще не перевірено на жодній T6E.

Деякі 4-дюймові панелі Tuya зовні ідентичні, але працюють на Linux і не можуть запускати Panel Assistant. Продавці пропонують обидва варіанти в тих самих оголошеннях. Панелі з Linux зазвичай маркують `TPP01-Z` або Smatek `P6EL`. Вони мають Rockchip RK3308 і 256 МБ оперативної пам’яті.

<a id="hardware"></a>

## Апаратні характеристики

Smatek указує такі компоненти. В інших брендів вони можуть відрізнятися.

- 4-дюймовий екран 480 × 480 для вбудованого монтажу в стіну
- 1 ГБ оперативної пам’яті та 8 ГБ сховища
- Wi-Fi 2,4 ГГц, Bluetooth Low Energy (BLE) і шлюз Tuya Zigbee
- Два **мікрофони** й **динамік** потужністю 1 Вт. Голосові функції не перевірено

Джерела: [Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/), [Tuya](https://pages.tuya.com/iot/Touch-Control-Panel).

<a id="also-sold-as"></a>

## Інші назви в продажу

- [Zemismart](https://www.zemismart.com/products/t6e): 4-дюймова панель для ринку ЄС у версії Tuya або Alexa.
- Avatto: одна з версій T6E має [PX30 і Android 8.1](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf). Інша T6E, [Smart Control Panel S](https://avattoeg.com/product/smart-control-panel-s/), працює на Linux із процесором RK3308B-S.
- MOES: 4-дюймова T6E з Android за даними [оголошення продавця](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Профіль Panel Assistant

Використовуйте Panel Assistant версії 1.1 або новішої. Застосунок розпізнає ці панелі й застосовує один із двох експериментальних профілів, які ще не перевірено на реальних панелях:

- `smatek-t6e-s6e`: Smatek T6E і споріднена модель [S6E](/uk/hardware/panels/smatek/s6e/)
- `sznaner-px30`: Sznaner 86M 4 дюйми, FX 6,8 дюйма й F7 7 дюймів

Ці профілі не керують реле чи радіомодулем Zigbee.

**Неправильний профіль:** версії до 1.1 можуть призначити T6E або S6E назву й налаштування Sonoff NSPanel Pro. Версія 1.1 досі робить це, якщо версія продукту починається з `s6_android_` або встановлено програмне забезпечення eWeLink. Повідомлення: [панель із заміненою прошивкою, можливо, S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [власник T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

**WebView:** для сучасних інформаційних панелей Home Assistant потрібна новіша версія `com.android.webview`, ніж та, з якою постачається панель. Найновіша сумісна версія — Chromium 138. Можливість [оновлення WebView](/uk/hardware/guides/update-the-webview/) на цій панелі не підтверджено.

**HTTPS:** ланцюжок сертифіката Let's Encrypt має вести до `ISRG Root X1`, оскільки в прошивці немає `ISRG Root X2`. [Як виправити помилку сертифіката](/uk/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="reported-wiring"></a>

## Відомі дані про підключення

| Компонент          | S6E                             | Sznaner 86M, FX і F7                |
| ------------------ | ------------------------------- | ----------------------------------- |
| Радіомодуль Zigbee | `/dev/ttyS5`                    | `/dev/ttyS3`                        |
| Реле               | `gpio114` і `gpio115` (опційно) | `/proc/vendor/relay_{first..forth}` |
| Датчик клімату     | CHT8305 на `twi.1` (опційно)    | Немає даних                         |

На S6E потрібно зупинити `/oem/ember-host/bin/*` і `ty_launcher`, перш ніж інше програмне забезпечення зможе використовувати радіомодуль Zigbee.

За результатами аналізу прошивок і повідомленнями власників: [послідовний порт Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [каталог шлюзу](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [реле S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [порівняння прошивок T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
