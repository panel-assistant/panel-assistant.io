---
title: Meta Portal Go
description: Caratteristiche hardware del Meta Portal Go, il Portal da 10,1 pollici del 2021 alimentato a batteria, e cosa aspettarsi usando Panel Assistant su questo dispositivo in base alle misurazioni sul Portal da 10 pollici (2ª gen.).
vendor: Meta
model: Portal Go
soc: Non pubblicato
android: '10'
screen: 10,1 pollici, 1280 × 800
support: Non testato
root: Non serve l’accesso root, l’interruttore ADB di Meta dovrebbe bastare
webview_ships_with: 'Non accertata per questo modello'
webview_can_reach: 'Non accertata. La limitazione di fabbrica alla sola WebView di Meta è stata verificata sul Portal da 10 pollici (2ª gen.), ma non su questo modello'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
---

<div lang="en">

:::note
**Non testato.** Nessun Portal Go è stato provato con Panel Assistant e il progetto non ha osservato il nome in codice riportato da Android su questo dispositivo. In Panel Assistant 1.1, Portal Go ha un profilo dedicato. L’app del pannello lo sceglie se il Portal riporta `terry`, il nome in codice indicato dalla ricerca della comunità per questo modello. Il profilo è ancora da verificare su un esemplare e mantiene disattivati fotocamera e microfono finché non vengono verificati su questo modello. Poiché il profilo dichiara la batteria, il pannello fornisce a Home Assistant i sensori **Livello della batteria**, **Stato di ricarica della batteria**, **Temperatura della batteria**, **Stato di salute della batteria** e il sensore binario **Alimentazione esterna collegata**.
:::

The Portal Go is the portable 2021 Portal: the same 10.1 in, 1280×800 screen size as the 10" (2nd gen), with a 44 Wh battery and a charging cradle. As a wall panel it would normally sit on its cradle; the battery mainly matters because a panel that is always on keeps it fully charged. Meta's ADB documentation covers it, with its USB-C port behind a rubber cover.

</div>

|               | Portal Go                                       | Portal da 10 pollici (2ª gen.), misurato |
| ------------- | ----------------------------------------------- | ---------------------------------------- |
| Schermo       | 10,1 pollici, 1280×800                          | 10,1 pollici, 1280×800                   |
| SoC           | Non pubblicato                                  | Qualcomm QCS605                          |
| Fotocamera    | 12 MP, ultra grandangolare                      | Sensore da 13 MP                         |
| Audio         | Quattro microfoni, due altoparlanti e un woofer | Due microfoni e un altoparlante          |
| Alimentazione | Batteria da 44 Wh, base di ricarica             | Alimentatore di rete                     |
| Android       | 10                                              | 10                                       |
| Uscita        | 2021                                            | 2019                                     |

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
