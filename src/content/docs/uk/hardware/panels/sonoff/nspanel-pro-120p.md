---
title: Sonoff NSPanel Pro 120P
description: Технічні характеристики Sonoff NSPanel Pro 120P — вертикальної панелі 750×1334 на базі Rockchip RK3326-S із вбудованим радіомодулем Zigbee.
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 дюйма, 750 × 1334, вертикальна орієнтація, доступна горизонтальна
support: Повна
root: userdebug, без пароля adb; su для вимкнення підсвічування
webview_ships_with: 'Chromium 129.0.6668.70 на прошивці 4.0.12; версія в інших прошивках невідома'
webview_can_reach: 'Chromium 138 — ручне встановлення перевірено на відкритій прошивці userdebug; найвища основна версія для Android 8/9'
released: '2024-08 (орієнтовно)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**120P** — висока модель [Sonoff NSPanel Pro](/uk/hardware/panels/sonoff/), назва якої походить від розміру європейської настінної монтажної коробки 120 мм. Модель повністю підтримується.

На [сторінці NSPanel Pro](/uk/hardware/panels/sonoff/) описано отримання root-доступу, оновлення WebView та Zigbee. Щоб вибрати один із двох розмірів, [порівняйте цю модель із квадратною 86P](/uk/hardware/panels/sonoff/#variants-86p-and-120p).

<a id="turn-on-debugging"></a>

## Увімкніть налагодження

Щоб установлювати застосунки з комп’ютера, виконайте [інструкції з налаштування adb для NSPanel Pro](/uk/hardware/panels/sonoff/#gaining-adb-and-root-access). Спочатку спробуйте підключитися через мережу. Доступність adb через мережу (TCP-порт 5555) залежить від установленої прошивки.

:::caution
На одній панелі 120P подача живлення через USB-порт запустила заводське оновлення, яке видалило застосунки й налаштування. Використовуйте USB, лише якщо немає доступу через мережу і ви готові налаштувати панель заново. Порт приховано всередині корпусу.
:::

<a id="specification"></a>

## Технічні характеристики

|             |                                                                                                                                                                                            |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC         | Rockchip **RK3326-S** (`ro.board.platform=rk3326`, дерево пристроїв `rockchip,px30`)                                                                                                       |
| CPU         | 4× **Cortex-A35** із частотою до **1,512 ГГц** (у простої 408 МГц)                                                                                                                         |
| GPU         | **Mali-G31**                                                                                                                                                                               |
| Екран       | **750×1334** вертикально, **240 dpi** (перевизначено на 250). Доступна горизонтальна орієнтація. Приблизно на 1 см вужчий і довший за [86P](/uk/hardware/panels/sonoff/nspanel-pro-86p/)   |
| RAM         | **2 ГБ** (доступно приблизно 1960 МБ)                                                                                                                                                      |
| Сховище     | eMMC, `/data` приблизно 3,5 ГБ                                                                                                                                                             |
| Android     | 8.1 (API 27)                                                                                                                                                                               |
| ABI         | arm64-v8a                                                                                                                                                                                  |
| Радіомодулі | **Zigbee 3.0** (координатор Silicon Labs EFR32, див. [Шлюз Zigbee](/uk/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Немає NFC, ІЧ-порту, Ethernet чи стільникового зв’язку. |
| Аудіо       | Вбудовані **мікрофон** і **динамік**. Мікрофон працює з [голосовим помічником](/uk/manage/voice-assistant/)                                                                                |
| Випуск      | Близько 14 серпня 2024 року (за оцінкою [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site))                                                    |

Лінійка NSPanel Pro має **початковий рівень продуктивності** серед повністю підтримуваних панелей. Див. [чого очікувати від панелі керування](/uk/hardware/panels/sonoff/#performance-expectations) та [порівняння продуктивності](/uk/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Перевірте, яка у вас модель

Виконайте `adb shell getprop ro.product.version`. На 120P відповідь починається з `NSPanel120P_`. Не зважайте на `ro.product.model` і `ro.product.device`, оскільки 86P повертає те саме значення `px30_evb`.

<a id="firmware-differences"></a>

## Відмінності прошивок

- **Датчик наближення:** на прошивці 4.x повідомляє лише про два стани — близько або далеко. Див. [Датчики](/uk/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
- **Повний образ ROM:** на [сторінці прошивок](/uk/hardware/firmware/nspanel-pro/) наведено лише **4.0.12**. Решта випусків на цій сторінці — часткові (диференційні) оновлення або оновлення лише застосунків.

<a id="also-sold-as"></a>

## Також продається як

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. Модель 86P також продається під назвою Gen1. [NSPanel Pro Gen2](/uk/hardware/panels/sonoff/nspanel-pro-gen2-86/) і плати Tuya S6E та T6E — це інше обладнання.
