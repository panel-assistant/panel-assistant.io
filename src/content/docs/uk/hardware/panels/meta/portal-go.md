---
title: Meta Portal Go
description: Характеристики Meta Portal Go, 10.1-дюймового Portal 2021 року з акумулятором, і чого очікувати від роботи Panel Assistant на ньому за результатами вимірювань на Portal 10 дюймів (2-ге покоління).
vendor: Meta
model: Portal Go
soc: Не оприлюднено
android: '10'
screen: 10.1 дюйма, 1280 × 800
support: Не перевірено
root: Root-доступ не потрібен; імовірно, достатньо перемикача ADB від Meta
webview_ships_with: 'Для цієї моделі не встановлено'
webview_can_reach: 'Для цієї моделі не встановлено. На Portal 10 дюймів (2-ге покоління) підтверджено, що штатна прошивка дозволяє використовувати лише WebView від Meta.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
---

<div lang="en">

:::note
**Не перевірено.** Проєкт ще не запускав Panel Assistant на Portal Go й не отримував кодову назву, яку повідомляє Android. У Panel Assistant 1.1 Portal Go має власний профіль. Застосунок панелі вибирає його, коли Portal повідомляє `terry` — кодову назву цієї моделі за даними спільноти. Профіль ще не підтверджено на пристрої. Камера й мікрофон залишаються вимкненими до перевірки на цій моделі. Профіль декларує акумулятор, тож панель надає Home Assistant датчики рівня заряду, стану, температури та справності акумулятора, а також бінарний датчик підключення зовнішнього живлення.
:::

The Portal Go is the portable 2021 Portal: the same 10.1 in, 1280×800 screen size as the 10" (2nd gen), with a 44 Wh battery and a charging cradle. As a wall panel it would normally sit on its cradle; the battery mainly matters because a panel that is always on keeps it fully charged. Meta's ADB documentation covers it, with its USB-C port behind a rubber cover.

</div>

|             | Portal Go                                                | Portal 10" (2-ге покоління), за вимірюваннями |
| ----------- | -------------------------------------------------------- | --------------------------------------------- |
| Екран       | 10.1 дюйма, 1280×800                                     | 10.1 дюйма, 1280×800                          |
| SoC         | Не оприлюднено                                           | Qualcomm QCS605                               |
| Камера      | 12 MP, надширококутна                                    | Сенсор 13 MP                                  |
| Звук        | Чотири мікрофони, два динаміки й низькочастотний динамік | Два мікрофони й один динамік                  |
| Живлення    | Акумулятор 44 Wh, зарядна підставка                      | Мережевий адаптер                             |
| Android     | 10                                                       | 10                                            |
| Рік випуску | 2021                                                     | 2019                                          |

<div lang="en">

## Setup and use

Everything below was measured on the [Portal 10" (2nd gen)](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform. It has not been checked on this model. Read each section on that page:

- [Before you buy](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#before-you-buy): the Meta account that has to stay signed in, and ADB that does not survive a restart.
- [Enabling ADB](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#enabling-adb) and [installing Panel Assistant](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [What works](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#what-works) and [current limitations](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Updates](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#updates), [privacy](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#privacy) and the [factory reset](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

On first start the panel app picks the profile from what the Portal reports about itself; see [how the panel app recognises a Portal](https://panel-assistant.io/hardware/panels/meta/#how-to-tell-which-model-you-have). The device codename this model reports is the most useful thing an owner can [send in](https://github.com/panel-assistant/android/issues).

## Firmware

Community research reports Portal Go on `terry`, firmware `5051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. See [the family security and provisioning note](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

See the [Portal Go firmware catalogue](https://panel-assistant.io/hardware/firmware/builds/meta-portal-go/) for indexed builds, original Meta download URLs and Internet Archive copies.

## Sources

- [Tech Advisor, Portal Go](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) and [Meta, Portal Go tech specs](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): screen, camera, audio and battery.
- [Meta for Developers: Portal setup for Android apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android version, the ADB procedure and the USB-C port.

</div>
