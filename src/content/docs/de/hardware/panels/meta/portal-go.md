---
title: Meta Portal Go
description: Was du beim Einsatz von Panel Assistant auf dem Meta Portal Go erwarten kannst, dem akkubetriebenen 10,1-Zoll-Portal von 2021. Bisher nicht getestet.
vendor: Meta
model: Portal Go
soc: Nicht veröffentlicht
android: '10'
screen: 10,1 Zoll, 1280 × 800
support: Nicht getestet
root: Kein Root nötig, Metas ADB-Schalter sollte ausreichen
webview_ships_with: 'Für dieses Modell nicht festgestellt'
webview_can_reach: 'Nicht festgestellt – die Firmware akzeptiert nur Metas WebView, daher kann nur Meta die Version anheben. Das geht aus der Firmware hervor und wurde noch nicht an einem Gerät überprüft'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Nicht getestet:** Panel Assistant ist bisher auf keinem Portal Go gelaufen. Die folgenden Links führen zu Anleitungen für das [Portal 10" (2. Generation)](/de/hardware/panels/meta/portal-10-gen2/), das wir getestet haben. Die meisten Anleitungen sollten auch hier gelten, da auf beiden Geräten dieselbe Meta-Software unter Android 10 läuft.

Zwei Dinge können beim Portal Go anders sein:

- **Vor 1.1.0-rc2 werden App-Updates möglicherweise abgelehnt.** Auf Geräten mit dem Codenamen `terry` deaktivieren frühere Versionen weder Metas App-Prüfung noch den Bildschirmschoner oder die Leiste zum Hochwischen. Untersuchungen aus der Community nennen diesen Codenamen für das Modell.
- **Das Zurücksetzen auf die Werkseinstellungen funktioniert möglicherweise nicht.** Der erste Schritt besteht darin, die Stromversorgung zu trennen. Dieses Modell hat jedoch einen Akku. Beim Zurücksetzen wird alles gelöscht. Für die erneute Einrichtung musst du dich bei Meta anmelden.

<a id="setup"></a>

## Einrichtung

1. Lies [Vor dem Kauf](/de/hardware/panels/meta/portal-10-gen2/#before-you-buy). Das Meta-Konto muss angemeldet bleiben, sonst kannst du ADB möglicherweise nicht wieder einschalten.
2. [Aktiviere ADB](/de/hardware/panels/meta/portal-10-gen2/#enabling-adb), damit du die App von deinem Computer aus über ein USB-C-Datenkabel installieren kannst. Der USB-C-Anschluss befindet sich hinter einer Gummiabdeckung.
3. [Installiere Panel Assistant](/de/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Optional: Aktiviere auf der Seite **Konfigurieren** des Panels in den erweiterten Einstellungen unter **System** die Option **USB-ADB aktiviert lassen**. Damit lässt sich nach einem Neustart das USB-Debugging wieder einschalten, das Netzwerk-Debugging jedoch nicht.

Siehe auch [Was funktioniert](/de/hardware/panels/meta/portal-10-gen2/#what-works), [Aktuelle Einschränkungen](/de/hardware/panels/meta/portal-10-gen2/#current-limitations), [Updates](/de/hardware/panels/meta/portal-10-gen2/#updates), [Datenschutz](/de/hardware/panels/meta/portal-10-gen2/#privacy) und [Zurücksetzen auf die Werkseinstellungen](/de/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

<a id="camera-voice-and-battery"></a>

## Kamera, Sprachassistent und Akku

Nichts davon wurde bisher auf einem Portal Go überprüft.

- **Kamera und Sprachassistent:** Beide sind anfangs ausgeschaltet. Du kannst sie unter **Konfigurieren** einschalten, wenn Android eine Kamera und ein Mikrofon meldet.
- **Akku:** In Home Assistant sollten Sensoren für Akkustand, Akkustatus, Akkutemperatur und Akkuzustand sowie der Binärsensor **Externe Stromversorgung angeschlossen** verfügbar sein. Dafür brauchst du Panel Assistant 1.1 und ein Panel, das `terry` meldet.

Wenn du ein Portal Go hast, [teile uns bitte mit](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md), [welchen Codenamen es meldet](/de/hardware/panels/meta/#how-to-tell-which-model-you-have).

## Hardware

|                 | Portal Go                                           |
| --------------- | --------------------------------------------------- |
| Bildschirm      | 10,1 Zoll, 1280×800                                 |
| SoC             | Nicht veröffentlicht                                |
| Kamera          | 12 MP, Ultraweitwinkel                              |
| Audio           | Vier Mikrofone, zwei Lautsprecher und ein Tieftöner |
| Stromversorgung | 44-Wh-Akku, Ladestation                             |
| Android         | 10                                                  |
| Erschienen      | 2021                                                |

## Firmware

[Builds und Downloads für das Portal Go](/de/hardware/firmware/builds/meta-portal-go/).

Untersuchungen aus der Community nennen `terry` mit Firmware `5051355900018050` und Kernel `4.9.227-perf+` als getestetes Ziel für CVE-2026-43499. Panel Assistant benötigt und nutzt diese Schwachstelle nicht und hat sie auch nicht getestet. Siehe [Sicherheitshinweis](/de/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Quellen

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) und [technische Daten von Meta](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): Bildschirm, Kamera, Audio und Akku.
- [Meta for Developers](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android-Version, ADB und USB-C-Anschluss.
