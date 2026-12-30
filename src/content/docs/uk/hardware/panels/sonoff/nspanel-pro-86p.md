---
title: Sonoff NSPanel Pro 86P
description: Технічні характеристики Sonoff NSPanel Pro 86P — квадратної панелі 480×480 на базі Rockchip PX30 із вбудованим радіомодулем Zigbee.
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 дюйми, 480 × 480, лише вертикальна орієнтація
support: Повна
root: userdebug, без пароля adb; su для вимкнення підсвічування
webview_ships_with: 'Chromium 107 на прошивках 1.5.0 і 3.5.1; 131 на 4.0.12'
webview_can_reach: 'Chromium 138 — ручне встановлення перевірено на відкритій прошивці userdebug; найвища основна версія для Android 8/9'
released: '2022-09 (орієнтовно)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="turn-on-debugging"></a>

## Увімкнення налагодження

Щоб під’єднати комп’ютер, виконайте [кроки для ввімкнення налагодження на NSPanel Pro](/uk/hardware/panels/sonoff/#gaining-adb-and-root-access) для вашої прошивки. Спершу спробуйте під’єднатися через мережу, оскільки порт USB розташований усередині корпусу. Якщо панель не під’єднується через мережу, скористайтеся інструкціями для USB.

На [сторінці NSPanel Pro](/uk/hardware/panels/sonoff/) також описано оновлення WebView, світлодіод, датчики, Zigbee й особливості прошивки.

<a id="specifications"></a>

## Технічні характеристики

|             |                                                                                                                                                                                                           |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC         | Rockchip **PX30**                                                                                                                                                                                         |
| CPU         | 4× **Cortex-A35** із частотою до **1,512 ГГц**                                                                                                                                                            |
| GPU         | **Mali-G31**                                                                                                                                                                                              |
| Екран       | **Квадратний, 480×480** (1:1), приблизно 4 дюйми, 160 dpi (mdpi, фізична щільність приблизно 170 ppi), 60 Гц, полотно **480×480 dp**                                                                      |
| RAM         | **2 ГБ** (доступно приблизно 1960 МБ)                                                                                                                                                                     |
| Сховище     | eMMC, `/data` приблизно 3,5 ГБ                                                                                                                                                                            |
| Android     | 8.1 (API 27)                                                                                                                                                                                              |
| ABI         | arm64-v8a                                                                                                                                                                                                 |
| Радіомодулі | **Zigbee 3.0** ([координатор Silicon Labs EFR32](/uk/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Немає NFC, ІЧ, Ethernet або стільникового зв’язку.                                       |
| Звук        | Вбудовані **мікрофон** і **динамік**. Мікрофон працює з [голосовим помічником](/uk/manage/voice-assistant/)                                                                                               |
| Випуск      | Початок постачання було заплановано на 20 вересня 2022 року ([CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

Серед панелей із повною підтримкою моделі NSPanel Pro мають найнижчу продуктивність. Див. [порівняння продуктивності](/uk/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Як визначити модель панелі

**86P** — квадратна модель NSPanel Pro першого покоління, названа за розміром європейської монтажної коробки 86 мм. [120P](/uk/hardware/panels/sonoff/nspanel-pro-120p/) — висока модель. [NSPanel Pro Gen2 86](/uk/hardware/panels/sonoff/nspanel-pro-gen2-86/) також квадратна, але має два реле й працює на Android 11.

- **Як програмно відрізнити 86P від 120P:** виконайте `adb shell getprop ro.product.version`. На 86P з’явиться `NSPanel86P_x.y.z` або `s6_android_x.y.z` на деяких прошивках. Не зважайте на `ro.product.model` і `ro.product.device`, оскільки обидві панелі повертають `px30_evb`.
- **Номери моделей Sonoff:** **NSPanel86PW** — біла, а **NSPanel86PB** — темно-сіра ([список моделей Sonoff](https://sonoff.tech/en-us/pages/eu-data-act)).
- **Також продається як:** NSPanel Pro 86 і NSPanel Pro Gen1. Модель 120P теж продається як Gen1.
- **Інші назви:** SN-RKPX30-NSP-01 і nspanel-pro. В оголошеннях про продаж 86P іноді вказують NSPanel120P, тому перевірте, чи екран квадратний.

Плати Tuya S6E і T6E — це інше обладнання. Після заміни прошивки на пристрої, який вважають S6E, [також відображалося `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736).

<a id="firmware"></a>

## Прошивка

У каталозі є повні образи ROM для версій до **3.0.0** включно та для **4.0.12**. Інші випуски на [сторінці прошивки](/uk/hardware/firmware/nspanel-pro/) — це різницеві оновлення або оновлення лише застосунку.

Прошивка **4.0.12** відновила на 86P [вимірювання відстані датчиком наближення](/uk/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
