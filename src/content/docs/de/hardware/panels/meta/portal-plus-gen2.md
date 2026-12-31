---
title: Meta Portal+ (2. Generation)
description: Hardwaredaten und Links zur Einrichtung des Meta Portal+ (2. Generation), des 14-Zoll-Portals von 2021, das noch nicht mit Panel Assistant getestet wurde.
vendor: Meta
model: Portal+ (2. Gen.)
soc: Nicht veröffentlicht
android: '10'
screen: 14 Zoll, 2160 × 1440
support: Nicht getestet
root: Kein Root nötig, Metas ADB-Schalter sollte ausreichen
webview_ships_with: 'Für dieses Modell nicht festgestellt'
webview_can_reach: 'Nicht festgestellt – die Firmware akzeptiert nur Metas WebView, daher kann nur Meta die Version anheben. Das geht aus der Firmware hervor und wurde noch nicht an einem Gerät überprüft'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2. Generation)
  order: 3
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Nicht mit Panel Assistant getestet.**

Folge der Anleitung für das getestete [Portal 10" (2. Generation)](/de/hardware/panels/meta/portal-10-gen2/). Sie sollte auch hier gelten, da beide Geräte dieselbe Meta-Software unter Android 10 verwenden.

<a id="setup-and-use"></a>

## Einrichtung und Nutzung

1. Lies [Vor dem Kauf](/de/hardware/panels/meta/portal-10-gen2/#before-you-buy). Das Meta-Konto muss angemeldet bleiben, und standardmäßig wird ADB bei einem Neustart deaktiviert.
2. [ADB aktivieren](/de/hardware/panels/meta/portal-10-gen2/#enabling-adb).
3. [Panel Assistant installieren](/de/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Optional mit dem Profil für die Meta-Portal-Gerätefamilie: Aktiviere unter **Konfigurieren** in den erweiterten Einstellungen für **System** die Option **USB-ADB aktiviert lassen**. Damit lässt sich nach einem Neustart das USB-Debugging wieder einschalten, das Netzwerk-Debugging jedoch nicht.
5. [Melde uns den Geräte-Codenamen](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md), den dein Portal angibt. Wir haben selbst noch keinen von diesem Modell gesehen.

Die App [wählt ihr Profil](/de/hardware/panels/meta/#how-to-tell-which-model-you-have) automatisch aus. Wenn dein Portal+ `cipher` oder `omni` meldet, verwendet sie das Profil für die Meta-Portal-Gerätefamilie. Andernfalls verwendet sie das Generic-Profil.

Die Community nennt `cipher` als Codenamen für dieses Modell. Vor 1.1.0-rc2 deaktiviert Panel Assistant Metas App-Prüfung auf `cipher` nicht. Daher können App-Updates abgelehnt werden.

Als letzter Ausweg sollte auch hier das [Zurücksetzen auf die Werkseinstellungen](/de/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) wie beim 10-Zoll-Modell funktionieren. Dabei wird alles gelöscht, und für die erneute Einrichtung musst du dich bei Meta anmelden.

## Hardware

|              | Portal+ (2. Generation)                                                   |
| ------------ | ------------------------------------------------------------------------- |
| Bildschirm   | 14 Zoll, 2160×1440, Querformat, neigbarer Standfuß                        |
| SoC          | Nicht veröffentlicht                                                      |
| Kamera       | 12 MP, 131° Sichtfeld                                                     |
| Audio        | Vier Mikrofone, zwei Lautsprecher und ein Subwoofer                       |
| Privatsphäre | Taste zum Abschalten von Kamera und Mikrofon, integrierte Kameraabdeckung |
| Netzwerk     | Dualband-Wi-Fi, Bluetooth 5.1                                             |

Zum Vergleich findest du hier die [technischen Daten des 10-Zoll-Modells](/de/hardware/panels/meta/portal-10-gen2/#specifications). Das drehbare 15,6-Zoll-Modell ist das [Portal+ (1. Generation)](/de/hardware/panels/meta/portal-gen1/).

## Firmware

Der [Firmware-Katalog](/de/hardware/firmware/builds/meta-portal-plus-gen2/) listet Builds und Downloads auf.

Die Community führt die Firmware `4051355900018050` mit dem Kernel `4.9.227-perf+` als getestetes Ziel für CVE-2026-43499 auf. Panel Assistant benötigt das nicht, und wir haben es nicht getestet. Siehe [Einschränkungen und Quelle](/de/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Quellen

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) und [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics): Bildschirm, Kamera, Bedienelemente für die Privatsphäre und Funktechnik.
- [Meta for Developers: Portal für Android-Apps einrichten](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android-Version und Vorgehen zum Aktivieren von ADB.
