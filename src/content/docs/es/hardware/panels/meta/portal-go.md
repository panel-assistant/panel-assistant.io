---
title: Meta Portal Go
description: Datos de hardware del Meta Portal Go, el Portal de 10,1 pulgadas de 2021 alimentado por batería, y qué cabe esperar al usar Panel Assistant en él según las mediciones del Portal de 10 pulgadas (2.ª gen.).
vendor: Meta
model: Portal Go
soc: No publicado
android: '10'
screen: 10,1 pulgadas, 1280 × 800
support: Sin probar
root: No requiere acceso root, se espera que baste con el interruptor de ADB de Meta
webview_ships_with: 'Sin determinar para este modelo'
webview_can_reach: 'Sin determinar. La restricción de fábrica que solo permite la WebView de Meta se ha verificado en el Portal de 10 pulgadas (2.ª gen.), pero no en este modelo'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
---

<div lang="en">

:::note
**Sin probar.** Aún no se ha ejecutado Panel Assistant en un Portal Go y el proyecto no ha podido observar el nombre en clave de Android que comunica. En Panel Assistant 1.1, el Portal Go tiene un perfil propio. La app del panel lo selecciona cuando el Portal comunica `terry`, el nombre en clave que la comunidad atribuye a este modelo. El perfil está pendiente de confirmar en una unidad física y mantiene la cámara y el micrófono desactivados hasta que se comprueben en este modelo. Como el perfil declara la batería, el panel ofrece a Home Assistant sensores de nivel, estado de carga, temperatura y salud de la batería, y el sensor binario **Alimentación externa conectada**.
:::

The Portal Go is the portable 2021 Portal: the same 10.1 in, 1280×800 screen size as the 10" (2nd gen), with a 44 Wh battery and a charging cradle. As a wall panel it would normally sit on its cradle; the battery mainly matters because a panel that is always on keeps it fully charged. Meta's ADB documentation covers it, with its USB-C port behind a rubber cover.

</div>

|              | Portal Go                                               | Portal de 10 pulgadas (2.ª gen.), medido |
| ------------ | ------------------------------------------------------- | ---------------------------------------- |
| Pantalla     | 10,1 pulgadas, 1280×800                                 | 10,1 pulgadas, 1280×800                  |
| SoC          | No publicado                                            | Qualcomm QCS605                          |
| Cámara       | 12 MP, ultra gran angular                               | Sensor de 13 MP                          |
| Audio        | Cuatro micrófonos, dos altavoces y un altavoz de graves | Dos micrófonos y un altavoz              |
| Alimentación | Batería de 44 Wh, base de carga                         | Adaptador de corriente                   |
| Android      | 10                                                      | 10                                       |
| Lanzamiento  | 2021                                                    | 2019                                     |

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
