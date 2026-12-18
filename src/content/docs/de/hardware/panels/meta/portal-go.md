---
title: Meta Portal Go
description: Hardwaredaten zum Meta Portal Go, dem akkubetriebenen 10,1-Zoll-Portal von 2021, und was beim Einsatz von Panel Assistant auf diesem Gerät anhand der Messungen am Portal 10" (2. Generation) zu erwarten ist.
vendor: Meta
model: Portal Go
soc: Nicht veröffentlicht
android: '10'
screen: 10,1 Zoll, 1280 × 800
support: Nicht getestet
root: Kein Root nötig, Metas ADB-Schalter sollte ausreichen
webview_ships_with: 'Für dieses Modell nicht festgestellt'
webview_can_reach: 'Nicht festgestellt – die Beschränkung auf Metas WebView im Werkszustand wurde beim Portal 10" (2. Generation) bestätigt, bei diesem Modell hingegen nicht'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
---

<div lang="en">

:::note
**Nicht getestet.** Panel Assistant wurde noch auf keinem Portal Go erprobt. Das Projekt hat den vom Gerät gemeldeten Android-Codenamen noch nicht überprüft. In Panel Assistant 1.1 hat das Portal Go ein eigenes Profil. Die Panel-App wählt es bei Geräten mit dem Codenamen `terry`, den Untersuchungen aus der Community für dieses Modell nennen. Das Profil wurde noch nicht am Gerät bestätigt. Kamera und Mikrofon bleiben ausgeschaltet, bis beide bei diesem Modell geprüft wurden. Da das Profil den Akku vorsieht, stellt das Panel in Home Assistant Sensoren für Akkustand, Akkustatus, Akkutemperatur und Akkuzustand sowie den Binärsensor **Externe Stromversorgung angeschlossen** bereit.
:::

The Portal Go is the portable 2021 Portal: the same 10.1 in, 1280×800 screen size as the 10" (2nd gen), with a 44 Wh battery and a charging cradle. As a wall panel it would normally sit on its cradle; the battery mainly matters because a panel that is always on keeps it fully charged. Meta's ADB documentation covers it, with its USB-C port behind a rubber cover.

</div>

|                 | Portal Go                                           | Portal 10" (2. Generation), vermessen |
| --------------- | --------------------------------------------------- | ------------------------------------- |
| Bildschirm      | 10,1 Zoll, 1280×800                                 | 10,1 Zoll, 1280×800                   |
| SoC             | Nicht veröffentlicht                                | Qualcomm QCS605                       |
| Kamera          | 12 MP, Ultraweitwinkel                              | 13-MP-Sensor                          |
| Audio           | Vier Mikrofone, zwei Lautsprecher und ein Tieftöner | Zwei Mikrofone, ein Lautsprecher      |
| Stromversorgung | 44-Wh-Akku, Ladestation                             | Netzteil                              |
| Android         | 10                                                  | 10                                    |
| Erschienen      | 2021                                                | 2019                                  |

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
