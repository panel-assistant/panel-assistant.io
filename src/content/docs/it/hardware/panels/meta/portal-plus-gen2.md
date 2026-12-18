---
title: Meta Portal+ (2ª gen.)
description: Caratteristiche hardware del Meta Portal+ (2ª gen.), il Portal da 14 pollici del 2021, e cosa aspettarsi usando Panel Assistant su questo dispositivo in base alle misurazioni sul Portal da 10 pollici (2ª gen.).
vendor: Meta
model: Portal+ (2nd gen)
soc: Non pubblicato
android: '10'
screen: 14 pollici, 2160 × 1440
support: Non testato
root: Non serve l’accesso root, l’interruttore ADB di Meta dovrebbe bastare
webview_ships_with: 'Non accertata per questo modello'
webview_can_reach: 'Non accertata. La limitazione di fabbrica alla sola WebView di Meta è stata verificata sul Portal da 10 pollici (2ª gen.), ma non su questo modello'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2ª gen.)
  order: 3
---

<div lang="en">

:::note
**Non testato.** Nessun Portal+ di seconda generazione è stato provato con Panel Assistant e il progetto non ha osservato il nome in codice riportato da Android su questo dispositivo. L’app del pannello gli assegna il profilo della famiglia Meta Portal se riporta `cipher`, il nome in codice indicato dalla ricerca della comunità per questo modello, oppure `omni`. Negli altri casi usa il profilo generico.
:::

The Portal+ (2nd gen) is the 2021 large-screen Portal: a 14 in landscape screen on a tilting stand, replacing the rotating 15.6 in [Portal+ (1st gen)](https://panel-assistant.io/hardware/panels/meta/portal-gen1/). Meta has not published its processor, but it runs the same Android 10 Portal software as the 10" (2nd gen), and the differences that matter for a panel are the larger, sharper screen and the camera.

</div>

|            | Portal+ (2ª gen.)                                                                     | Portal da 10 pollici (2ª gen.), misurato |
| ---------- | ------------------------------------------------------------------------------------- | ---------------------------------------- |
| Schermo    | 14 pollici, 2160×1440, orientamento orizzontale, supporto inclinabile                 | 10,1 pollici, 1280×800                   |
| SoC        | Non pubblicato                                                                        | Qualcomm QCS605                          |
| Fotocamera | 12 MP, campo visivo di 131°                                                           | Sensore da 13 MP                         |
| Privacy    | Pulsante per disattivare fotocamera e microfono, copertura integrata della fotocamera | Cursore a tre posizioni                  |
| Rete       | Wi-Fi a doppia banda, Bluetooth 5.1                                                   | Wi-Fi, Bluetooth LE                      |
| Android    | 10                                                                                    | 10                                       |
| Uscita     | 2021                                                                                  | 2019                                     |

<div lang="en">

## Setup and use

Everything below was measured on the [Portal 10" (2nd gen)](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform. It has not been checked on this model. Read each section on that page:

- [Before you buy](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#before-you-buy): the Meta account that has to stay signed in, and ADB that does not survive a restart.
- [Enabling ADB](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#enabling-adb) and [installing Panel Assistant](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [What works](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#what-works) and [current limitations](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Updates](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#updates), [privacy](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#privacy) and the [factory reset](https://panel-assistant.io/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

On first start the panel app picks the profile from what the Portal reports about itself; see [how the panel app recognises a Portal](https://panel-assistant.io/hardware/panels/meta/#how-to-tell-which-model-you-have). The device codename this model reports is the most useful thing an owner can [send in](https://github.com/panel-assistant/android/issues).

## Firmware

Community research reports Portal+ (2nd gen) on `cipher`, firmware `4051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. See [the family security and provisioning note](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

See the [Portal+ (2nd gen) firmware catalogue](https://panel-assistant.io/hardware/firmware/builds/meta-portal-plus-gen2/) for indexed builds, original Meta download URLs and Internet Archive copies.

## Sources

- [Reviewed hands-on review](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) and [Stuff review](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics): screen, camera, privacy controls and radios.
- [Meta for Developers: Portal setup for Android apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android version and the ADB procedure.

</div>
