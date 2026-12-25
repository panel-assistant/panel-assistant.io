---
title: Meta Portal Mini
description: So richtest du Panel Assistant auf dem noch nicht getesteten Meta Portal Mini mit 8-Zoll-Bildschirm ein und findest die Hardwaredaten.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 Zoll, 1280 × 800
support: Nicht getestet
root: Kein Root nötig, Metas ADB-Schalter sollte ausreichen
webview_ships_with: 'Für dieses Modell nicht festgestellt'
webview_can_reach: 'Nicht festgestellt – die Firmware akzeptiert nur Metas WebView, daher kann nur Meta die Version anheben. Das geht aus der Firmware hervor und wurde noch nicht an einem Gerät überprüft'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Nicht getestet.** Panel Assistant wurde bislang auf keinem Portal Mini ausgeführt.

Folge der Anleitung für das [Portal 10" (2. Generation)](/de/hardware/panels/meta/portal-10-gen2/). Sie dürfte auch hier funktionieren.

<a id="set-it-up"></a>

## Einrichtung

1. Lies [Vor dem Kauf](/de/hardware/panels/meta/portal-10-gen2/#before-you-buy). Du musst mit deinem Facebook-Konto angemeldet bleiben, sonst kannst du ADB möglicherweise nicht wieder aktivieren.
2. [Aktiviere ADB](/de/hardware/panels/meta/portal-10-gen2/#enabling-adb) (USB-Debugging). Standardmäßig ist es nach einem Neustart wieder deaktiviert.
3. [Installiere Panel Assistant](/de/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). **Zoom (%)** steht beim Portal Mini anfangs auf 100, nicht auf 85. Ändere den Wert nur, wenn das Dashboard falsch dargestellt wird.
4. Optional: Aktiviere in der Panel-App die Einstellung **USB-ADB aktiviert lassen**. Nach einem Neustart kann sie das USB-Debugging wieder aktivieren, das Netzwerk-Debugging jedoch nicht.

Für normale [Updates](/de/hardware/panels/meta/portal-10-gen2/#updates) brauchst du weder USB- noch Netzwerk-Debugging.

Lies anschließend, [was funktioniert](/de/hardware/panels/meta/portal-10-gen2/#what-works), welche [aktuellen Einschränkungen](/de/hardware/panels/meta/portal-10-gen2/#current-limitations) es gibt und was zum [Datenschutz](/de/hardware/panels/meta/portal-10-gen2/#privacy) gilt.

Setze das Gerät nur als letzten Ausweg [auf die Werkseinstellungen zurück](/de/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset). Dabei wird alles gelöscht, auch die Panel-App und ihre Einstellungen. Bei der erneuten Einrichtung musst du dich wieder bei Meta anmelden.

Laut einem Besitzer meldet sich das Portal Mini als `omni` und erhält daher das [Profil für die Meta-Portal-Familie](/de/hardware/panels/meta/#how-to-tell-which-model-you-have). Wenn du ein Portal Mini hast, [melde bitte den Gerätecodenamen](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

## Hardware

|                     | Portal Mini                                                 |
| ------------------- | ----------------------------------------------------------- |
| Bildschirm          | 8 Zoll, 1280×800                                            |
| SoC                 | Qualcomm QCS605                                             |
| RAM                 | 3 GB LPDDR4X                                                |
| Speicher            | 8 GB                                                        |
| Android             | 10                                                          |
| Audio               | Lautsprecher, Mikrofone nicht bestätigt                     |
| Anschlüsse und Funk | Wi-Fi 5, Bluetooth 5.0, USB-C hinter dem Lautsprechergitter |
| Erschienen          | 2019                                                        |

## Firmware

Builds findest du im [Firmware-Katalog des Portal Mini](/de/hardware/firmware/builds/meta-portal-mini-8/).

Laut Berichten aus der Community wurde [CVE-2026-43499](/de/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) mit der Firmware `3051355900018050` getestet. Panel Assistant benötigt diesen Exploit nicht und hat ihn nicht getestet.

<a id="sources"></a>

## Quellen

- [TechInsights, Teardown des Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804): der QCS605-Prozessor.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal): Bildschirm, Arbeitsspeicher, Speicherplatz, Android-Version, Konnektivität und Erscheinungsjahr.
