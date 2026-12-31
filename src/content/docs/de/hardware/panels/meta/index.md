---
title: Meta-Portal-Familie
description: Auf welchen Meta-Portal-Modellen Panel Assistant läuft, wie du sie unterscheidest und was du vor dem Gebrauchtkauf wissen solltest.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
vendor: Meta
panelIndex: true
sidebar:
  label: Übersicht
  order: 0
---

Wenn du ein Portal kaufen möchtest, achte auf das **Portal 10" (2. Generation)**, Modell **WD50JM**. Es ist das einzige Portal, das wir getestet haben. Ein Meta-Konto muss angemeldet bleiben. Lies zuerst [Vor dem Kauf](/de/hardware/panels/meta/portal-10-gen2/#before-you-buy), denn die für die Einrichtung verwendete Debugging-Verbindung (ADB) geht bei einem Neustart standardmäßig verloren.

<a id="models-and-support"></a>

## Modelle und Unterstützung

| Modell                                                                     | Erschienen | Bildschirm                                    | Android | Geräte-Codename              | Status mit Panel Assistant                                                         |
| -------------------------------------------------------------------------- | ---------- | --------------------------------------------- | ------- | ---------------------------- | ---------------------------------------------------------------------------------- |
| **[Portal 10" (2. Generation)](/de/hardware/panels/meta/portal-10-gen2/)** | 2019       | 10,1 Zoll, 1280×800                           | 10      | `omni` (am Gerät ermittelt)  | **Vorläufig**: ein Gerät getestet                                                  |
| [Portal Mini](/de/hardware/panels/meta/portal-mini/)                       | 2019       | 8 Zoll, 1280×800                              | 10      | `omni` (ein Besitzerbericht) | Ungetestet. Familienprofil                                                         |
| [Portal+ (2. Generation)](/de/hardware/panels/meta/portal-plus-gen2/)      | 2021       | 14 Zoll, 2160×1440                            | 10      | `cipher` (Community-Bericht) | Ungetestet. Familienprofil                                                         |
| [Portal Go](/de/hardware/panels/meta/portal-go/)                           | 2021       | 10,1 Zoll, 1280×800, mit Akku                 | 10      | `terry` (Community-Bericht)  | Ungetestet                                                                         |
| [Portal (1. Generation)](/de/hardware/panels/meta/portal-gen1/)            | 2018       | 10,1 Zoll, 1280×800                           | 9       | `aloha` (Besitzerberichte)   | Ungetestet. Berichten zufolge mit Lichtsensor, aber ohne Bewegungssensor           |
| [Portal+ (1. Generation)](/de/hardware/panels/meta/portal-gen1/)           | 2018       | 15,6 Zoll, 1920×1080, drehbar                 | 9       | `aloha` (Besitzerberichte)   | Ungetestet                                                                         |
| Portal TV                                                                  | 2019       | Keiner, wird an einen Fernseher angeschlossen | 9       | `ripley` (Besitzerberichte)  | **Nicht unterstützt**: weder ein eigener Bildschirm noch eine eigene Touch-Eingabe |

Die Portal-Profile erfordern die Panel-App ab Version 1.0. Die Profile aus Version 1.1 wurden noch nicht am Gerät bestätigt. Die Angaben zu ungetesteten Modellen stammen von Meta und aus öffentlichen Berichten.

<a id="set-up-a-portal"></a>

## Ein Portal einrichten

:::caution
**Lass das Meta-Konto angemeldet und deaktiviere Metas Einrichtungs-App nicht.** Nachdem wir das Konto entfernt und die App deaktiviert hatten, verschwand auf dem getesteten Portal der ADB-Schalter. Nur ein [Hardware-Reset](/de/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) brachte ihn zurück. Dabei wird alles gelöscht.
:::

Diese Schritte funktionierten beim Portal 10" (2. Generation). Ob sie auch bei anderen Modellen funktionieren, ist noch nicht bestätigt. [Meta dokumentiert den ADB-Schalter](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) für jedes Modell.

In Schritt 3 versucht Panel Assistant, die Android-Paketprüfung auf Portal-Geräten zu deaktivieren, die `omni` oder `aloha` melden. Ab 1.1.0-rc2 gilt das auch für `cipher` und `terry`. In früheren Versionen können diese Modelle App-Updates ablehnen. Bei deaktivierter Paketprüfung überspringt Android Metas Signaturprüfung für Apps und Updates.

Über **Von diesem Panel entfernen** versucht Panel Assistant, die Einstellung per Netzwerk-ADB wiederherzustellen. Scheitert das, kann die App trotzdem entfernt werden.

1. Melde dich während der Einrichtung über Facebook bei Meta an, da WhatsApp bei uns nicht funktioniert hat. Lehne den Firmware-Download nach Möglichkeit ab, da Meta keinen Weg zurück zur vorherigen Version veröffentlicht.
2. Öffne **Einstellungen › Debugging** und tippe auf [**ADB aktiviert**](/de/hardware/panels/meta/portal-10-gen2/#enabling-adb). Gib bei Aufforderung die PIN ein, die du während der Einrichtung für das Meta-Konto festgelegt hast.
3. Installiere die Panel-App von Home Assistant aus mit dem [USB-Installationsprogramm](/de/install/install-over-usb/).

<a id="how-to-tell-which-model-you-have"></a>

## So erkennst du dein Modell

Beim Portal 10" (2. Generation) steht **WD50JM** auf dem Typenschild. Viele Verkäufer nennen alle Generationen einfach „Portal“. Das ältere Portal (1. Generation) hat die gleiche Bildschirmgröße, aber keinen Privatsphäreschieber mit drei Positionen.

Bei allen anderen Modellen vergleiche den Bildschirm mit den Angaben in [der Tabelle oben](#models-and-support).

Nach der Installation zeigt die [Diagnose](/de/manage/troubleshooting/) der Panel-App das ausgewählte Profil an. Der Codename steht in Klammern am Ende der Zeile `Device=`. Laut Besitzerberichten verwenden beide Modelle der 1. Generation den Codenamen `aloha`. Deshalb prüft die App auch den Hardwarenamen.

| Was Android meldet                                                 | Profil                                                                        |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| Modell **Portal** und Gerät `omni`                                 | [Portal 10" (2. Generation)](/de/hardware/panels/meta/portal-10-gen2/)        |
| `terry`                                                            | Portal Go, ab Version 1.1                                                     |
| Hardware `ohana`                                                   | Portal (1. Generation), ab Version 1.1                                        |
| Gerät und Hardware `aloha`                                         | Portal+ (1. Generation), ab Version 1.1                                       |
| Alle anderen Fälle mit `omni`, `aloha` oder `ohana` sowie `cipher` | Meta-Portal-Familie                                                           |
| Alle übrigen Angaben, einschließlich `ripley`                      | [Allgemeines Profil](/de/install/supported-panels/#every-other-android-panel) |

Mit dem Familienprofil lässt sich der Bildschirm vollständig ausschalten. Die Panel-App prüft selbst, ob Kamera, Mikrofon und Lichtsensor vorhanden sind.

Wenn du ein ungetestetes Modell besitzt, [melde uns](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) seinen Codenamen und sein Profil.

<a id="limits-to-expect"></a>

## Mit diesen Einschränkungen musst du rechnen

- **Du brauchst keinen Root-Zugriff.** Auf Portal-Geräten mit Original-Firmware gibt es keinen Root-Zugriff. Bleibt bei einem [Update](/de/hardware/panels/meta/portal-10-gen2/#updates) der Panel-App die Installationsaufforderung von Android auf dem Bildschirm, tippe auf **Installieren**.
- **Fernansicht:** Ab Version 1.1 kannst du das integrierte Dashboard von Home Assistant aus sehen und per Fingertipp bedienen, solange es angezeigt wird. Für andere Bildschirminhalte brauchst du Root-Zugriff oder Android 11. Das getestete Portal hat beides nicht.
- **Nur Meta kann die WebView aktualisieren**, wenn die geprüfte Original-Firmware installiert ist. Das getestete Portal wurde mit Chromium **131** ausgeliefert. Im November 2026 aktualisierte Meta es auf **138**.
- **Für Chromium 138 gibt es keine Chromium-Sicherheitsupdates mehr.** Uns ist kein dadurch verursachter Dashboard-Ausfall bekannt. Die WebView-Versionen anderer Modelle wurden nicht überprüft.
- [Meta stellte 2022 den Verkauf von Portal-Geräten ein](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). Rechne damit, dass weitere Meta-Dienste und möglicherweise auch die Anmeldung nicht mehr funktionieren werden. Die Panel-App ist nicht auf diese Dienste angewiesen.
- **Nur Meta hat die Kontrolle über das Konto.** Sowohl der ADB-Schalter als auch die Einrichtung nach dem Zurücksetzen auf die Werkseinstellungen hängen vom Konto ab.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 und die Einrichtungsmethode der Community

Panel Assistant benötigt und verwendet diese Methode nicht. Bei Versuchen kann sich das Gerät aufhängen oder neu starten.

[CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) ist eine Schwachstelle im Linux-Kernel, über die eine bösartige App die Kontrolle über das Gerät übernehmen kann. Ihr [Schweregrad ist hoch](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json), CVSS 3.1 **7.8**.

[Ein Forschungsprojekt aus der Community](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) nutzt die Schwachstelle, um auf Portal-Geräten vorübergehend erhöhte Rechte zu erhalten. Der Autor [hat nach eigenen Angaben folgende Builds getestet](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models) (Stand 29. Oktober 2026):

| Modell                                  | Firmware-Build     |
| --------------------------------------- | ------------------ |
| Portal und Portal+ (1. Generation)      | `1041515800015050` |
| Portal 10" (2. Generation), Portal Mini | `3051355900018050` |
| Portal+ (2. Generation)                 | `4051355900018050` |
| Portal Go                               | `5051355900018050` |

Wir haben diese Builds nicht getestet. Bei anderen Builds funktioniert die Methode möglicherweise nicht.

- **Die empfohlene Voreinstellung `kiosk` ersetzt Panel Assistant.** Sie installiert eine andere App als Startbildschirm und Geräteinhaber (Device Owner), entfernt Meta-Konten und deaktiviert Dienste.
- **Die Methode behebt die Schwachstelle nicht.** Sie hat auch keinen bestätigten Weg aufgezeigt, die WebView zu aktualisieren.

## Firmware

Builds, Downloads von Meta und Kopien im Internet Archive. Die Links von Meta können ablaufen.

- [Portal (1. Generation)](/de/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1. Generation)](/de/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2. Generation)](/de/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/de/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2. Generation)](/de/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/de/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/de/hardware/firmware/builds/meta-portal-tv/).

<a id="also-sold-as"></a>

## Auch verkauft als

Facebook Portal, Portal Plus.
