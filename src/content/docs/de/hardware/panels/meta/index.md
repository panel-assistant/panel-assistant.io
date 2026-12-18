---
title: Meta-Portal-Familie
description: Welche Meta-Portal-Modelle mit Panel Assistant laufen, was darauf funktioniert, wie die Panel-App sie erkennt und was du vor dem Kauf eines gebrauchten oder originalverpackten Portals als Wandpanel für Home Assistant wissen solltest.
sourceCommit: 08db8a47ec8dc9404eb3d23533cd5779916c3d63
vendor: Meta
panelIndex: true
sidebar:
  label: Übersicht
  order: 0
---

Zu den erfassten Portal-Buildnummern ließen sich keine Firmware-Versionshinweise des Herstellers finden. Der Firmware-Katalog enthält Paketmetadaten und archivierte Downloads. Aus Metas Produktankündigungen gehen die Änderungen in einzelnen Builds nicht hervor.

:::note
**Ein Modell wurde am Gerät untersucht: das [Portal 10" (2nd gen)](/de/hardware/panels/meta/portal-10-gen2/).** Auf seiner Seite steht, was bei der Messung und beim Test herauskam, was funktioniert, was nicht funktioniert und welche Einrichtungsschritte wichtig sind. Die Panel-App unterstützt Portal-Geräte ab Version 1.0 mit beiden Portal-Profilen. Frühere Versionen verwenden auf einem Portal das Generic-Profil. Panel Assistant 1.1 ergänzt eigene Profile für Portal (1. Generation), Portal+ (1. Generation) und Portal Go. Alle Angaben zu den anderen Modellen auf dieser Seite stammen aus Metas Entwicklerdokumentation und öffentlichen Erfahrungsberichten von Besitzern. An einem Gerät wurden sie nicht überprüft.
:::

Meta (früher Facebook) verkaufte das Portal ab 2018 als Smart-Display für Videoanrufe und stellte den Verkauf der Modelle für Privatkunden 2022 ein ([MobileSyrup, Juni 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)). Alle Portals laufen unter Metas eigener Oberfläche mit Android. Metas Entwicklerdokumentation beschreibt für jedes Modell den Schalter **ADB Enabled** unter **Settings › Debug** ([Meta, Portal für Android-Apps einrichten](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)). Über diesen Schalter kann Panel Assistant seine Panel-App installieren. Damit ist das Portal eines der wenigen preiswerten, leicht erhältlichen Smart-Displays, die sich ohne Root als Home-Assistant-Panel nutzen lassen.

Gebraucht ist das Portal oft für wenig Geld zu haben. Es bietet einen gut verarbeiteten 10-Zoll-Bildschirm, eine Kamera, Mikrofone, einen Lautsprecher und einen Privatsphäreschieber. Anders als bei einem eigens dafür gebauten Wandpanel muss dabei vor allem das Meta-Konto angemeldet bleiben, und die Debugging-Verbindung geht bei einem Neustart verloren. Lies vor dem Kauf die [Seite zum Portal 10" (2nd gen)](/de/hardware/panels/meta/portal-10-gen2/#vor-dem-kauf).

<a id="also-sold-as"></a>

## Auch verkauft als

Facebook Portal, Meta Portal, Portal (2nd gen), Portal 10", Portal Mini, Portal+, Portal Plus, Portal Go, Modell WD50JM (10 Zoll, 2. Generation), Geräte-Codenamen `omni`, `aloha`, `ohana`, `cipher` und `terry`, Metas Paketpräfix `com.facebook.aloha`.

<a id="models-and-support"></a>

## Modelle und Unterstützung

| Modell                                                          | Erschienen | Bildschirm                                    | Android | Geräte-Codename              | Status mit Panel Assistant                                                                                                                                                                     |
| --------------------------------------------------------------- | ---------- | --------------------------------------------- | ------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Portal (2nd gen)**                                            | 2019       | 10,1 Zoll, 1280×800, Querformat               | 10      | `omni` (am Gerät ermittelt)  | **[Vorläufig](/de/hardware/panels/meta/portal-10-gen2/)**. Ein Gerät mit eigenem Hardwareprofil getestet                                                                                       |
| [Portal Mini](/de/hardware/panels/meta/portal-mini/)            | 2019       | 8 Zoll, 1280×800                              | 10      | `omni` (ein Besitzerbericht) | Familienprofil, ungetestet                                                                                                                                                                     |
| [Portal+ (2nd gen)](/de/hardware/panels/meta/portal-plus-gen2/) | 2021       | 14 Zoll, 2160×1440                            | 10      | `cipher` (Community-Bericht) | Ungetestet. Familienprofil                                                                                                                                                                     |
| [Portal Go](/de/hardware/panels/meta/portal-go/)                | 2021       | 10,1 Zoll, 1280×800, mit Akku                 | 10      | `terry` (Community-Bericht)  | Ungetestet. Eigenes Profil in Panel Assistant 1.1, noch nicht am Gerät bestätigt                                                                                                               |
| [Portal (1st gen)](/de/hardware/panels/meta/portal-gen1/)       | 2018       | 10,1 Zoll, 1280×800                           | 9       | `aloha` (Besitzerberichte)   | Ungetestet. Eigenes Profil in Panel Assistant 1.1, noch nicht am Gerät bestätigt. Ältere Plattform mit weniger Sensoren. Berichten zufolge mit Umgebungslichtsensor, aber ohne Bewegungssensor |
| [Portal+ (1st gen)](/de/hardware/panels/meta/portal-gen1/)      | 2018       | 15,6 Zoll, 1920×1080, drehbar                 | 9       | `aloha` (Besitzerberichte)   | Ungetestet. Eigenes Profil in Panel Assistant 1.1, noch nicht am Gerät bestätigt                                                                                                               |
| Portal TV                                                       | 2019       | Keiner, wird an einen Fernseher angeschlossen | 9       | `ripley` (Besitzerberichte)  | **Nicht unterstützt**, da das Gerät weder einen eigenen Bildschirm noch eine eigene Touch-Eingabe hat                                                                                          |

Die Android-Versionen stammen aus Metas Entwicklerdokumentation. Dort sind die Modelle der 2. Generation, Mini und Go mit Android 10 aufgeführt und die Modelle der 1. Generation mit Android 9. Beide Versionen liegen über der Mindestanforderung von Panel Assistant, Android 8.0.

<a id="how-to-tell-which-model-you-have"></a>

## So erkennst du dein Modell

Beim **Portal 10" (2nd gen)** steht die Modellnummer **WD50JM** auf dem Typenschild. Achte bei Gebrauchtangeboten auf diese Nummer. Viele Verkäufer nennen alle Generationen einfach „Portal“, obwohl das Modell der 1. Generation auf einer anderen, älteren Plattform beruht.

Bei der automatischen Profilauswahl verwendet die Panel-App die von Android gemeldeten Gerätedaten. Der Name auf Metas Verpackung spielt dabei keine Rolle.

- Meldet ein Gerät das Modell **Portal** und den Geräte-Codenamen **`omni`**, erkennt die App es als Portal 10" (2nd gen) und lädt das [eigene Profil](/de/hardware/panels/meta/portal-10-gen2/). Es aktiviert die am Gerät geprüften Funktionen für Kamera, Mikrofone und Lichtsensor.
- In Panel Assistant 1.1 erhält ein Portal mit **`terry`** das eigene Profil für das Portal Go. Ein Portal der 1. Generation mit der Hardwarekennung **`ohana`** erhält das Profil für das Portal (1. Generation). Meldet es **`aloha`** als Geräte- und Hardwarekennung, erhält es das Profil für das Portal+ (1. Generation). Diese drei Profile wurden noch nicht am Gerät bestätigt.
- Alle anderen Portals mit **`omni`** (die Android-10-Plattform, die Berichten zufolge auch das Mini nutzt), **`aloha`** oder **`ohana`** (die Android-9-Plattform von Portal und Portal+ der 1. Generation) oder **`cipher`** (laut Berichten beim Portal+ der 2. Generation) erhalten das **Familienprofil für Meta Portal**. Es unterstützt weiterhin das tatsächliche Ausschalten des Bildschirms und den Umgang mit Metas Launcher. Ob Kamera und Mikrofon verfügbar sind, prüft das Panel selbst. Einen Lichtsensor oder eine bestimmte Bildschirmdichte gibt das Profil nicht vor. Diese Merkmale wurden an den betreffenden Modellen noch nicht gemessen.
- Bei allen anderen Geräteangaben, einschließlich `ripley` beim Portal TV, läuft die App mit dem [Generic-Profil](/de/install/supported-panels/#jedes-andere-android-panel).

Die Diagnose der Panel-App zeigt das ausgewählte Profil an. Wenn du ein Portal Mini, Portal+ oder Portal Go besitzt, kannst du uns Geräte-Codename und ausgewähltes Profil [melden](https://github.com/panel-assistant/android/issues). Das hilft, den Eintrag des Modells in der [Panel-Liste](/de/install/supported-panels/) zu überprüfen.

<a id="what-applies-to-the-whole-family"></a>

## Was für die ganze Familie gilt

Diese Punkte stammen aus Metas Dokumentation oder betreffen die gemeinsame Meta-Software. Sie wurden am Portal 10" (2nd gen) bestätigt und gelten voraussichtlich auch für die anderen Modelle. Dort stehen die Tests noch aus.

- **ADB wird in Metas Einstellungen aktiviert.** Die Android-Entwickleroptionen sind dafür nicht zuständig. Der Eintrag steht unter **Settings › Debug › ADB Enabled**. Laut Meta musst du bei Aufforderung deine PIN eingeben. Auf dem Testgerät war das die PIN, die bei der Einrichtung für das Meta-Konto vergeben wurde.
- **Für die Einrichtung ist eine Anmeldung bei Meta erforderlich.** Erst danach sind die Einstellungen erreichbar. Meta bietet die Anmeldung über Facebook oder WhatsApp an. Bei unserem Test funktionierte nur Facebook. Lass das Konto angemeldet, solange du das Portal als Panel nutzt. Warum das nötig ist, steht auf der [Seite zum Portal 10" (2nd gen)](/de/hardware/panels/meta/portal-10-gen2/#vor-dem-kauf).
- **Die Original-Firmware bietet keinen Root-Zugriff.** Geräte aus dem Handel laufen mit gesperrten Produktionsversionen ohne `su`. Eine Möglichkeit zum Entsperren des Bootloaders ist nicht bekannt. Aus der Community gibt es inzwischen Berichte über vorübergehende Änderungen mit erhöhten Rechten auf bestimmten Builds. Siehe [CVE-2026-43499](#cve-2026-43499-and-community-provisioning). Panel Assistant braucht auf einem Portal keinen Root-Zugriff. Selbstupdates, die Root voraussetzen, und Fernsteuerung mit Screenshots stehen jedoch nicht zur Verfügung. Das getestete Portal läuft mit Android 10. Screenshots über die Bedienungshilfen ohne Root setzen Android 11 voraus.
- **Bei der Einrichtung versucht Panel Assistant, die Paketprüfung auf Portals zu deaktivieren, die `omni` oder `aloha` melden.** Ist die Prüfung ausgeschaltet, überspringt das Android-Installationsprogramm Metas Signaturprüfung für Apps und Updates, auch für Updates der Panel-App. Die Einrichtung speichert, welche Einstellung bei der Entfernung wiederhergestellt werden soll. Ist die Prüfung bei der ersten Erfassung bereits ausgeschaltet, speichert die Einrichtung den ab Werk aktivierten Zustand. Über **Von diesem Panel entfernen** versucht Panel Assistant, die gespeicherte Einstellung per Netzwerk-ADB wiederherzustellen. Scheitert das, kann die App trotzdem entfernt werden.
- **Metas eigene WebView.** Die geprüfte Original-Firmware akzeptiert nur Metas WebView-Anbieter. Deshalb kann nur Meta die WebView aktualisieren. Das getestete Portal 10" (2. Generation) wurde mit Chromium **131** ausgeliefert. Metas eigener Updater installierte im November 2026 WebView 16.0.1 mit Chromium **138**. Für Chromium 138 gibt es keine Chromium-Sicherheitsupdates mehr. Ein Dashboard-Fehler wurde bisher nicht darauf zurückgeführt. Aus den unten genannten Untersuchungen der Community ergibt sich kein bestätigter Weg, die WebView zu aktualisieren. Welche Versionen und Grenzen bei anderen Portal-Modellen gelten, wurde noch nicht geprüft.
- **Meta stellt Portal nach und nach ein.** Seit dem Verkaufsstopp 2022 hat Meta bereits Funktionen zurückgezogen. Rechne damit, dass im Laufe der Zeit weitere Meta-Dienste und womöglich auch Anmeldewege wegfallen. Die Panel-App nutzt diese Dienste nicht. Über das Meta-Konto und den daran geknüpften ADB-Schalter entscheidet allein Meta.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 und Untersuchungen der Community

**Stand 29. Oktober 2026.** [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) wurde am 21. Mai 2026 veröffentlicht. Eine Schwachstelle in der rtmutex/futex-Sperrlogik des Linux-Kernels kann bereits lokal ausgeführtem Code höhere Rechte verschaffen. Der [offizielle CVE-Eintrag](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) stuft sie als hoch ein (CVSS 3.1 **7.8**). Nicht vertrauenswürdiger lokaler Code, etwa eine bösartige App, könnte so die Kontrolle über das Gerät übernehmen. Besitzer könnten damit auch Einstellungen ändern, die ihnen sonst nicht zugänglich sind.

Forschende aus der Community berichten, dass auf bestimmten Portal-Firmware-Builds vorübergehend erhöhte Rechte möglich sind. Die Berichte liefern keine unabhängige Prüfung durch Panel Assistant und lassen sich nicht auf alle Firmware-Builds übertragen. Das Forschungsprojekt nennt auch Portal TV. Panel Assistant unterstützt dieses Modell nicht.

Panel Assistant verwendet weiterhin die [USB-Installation auf der Original-Firmware](/de/hardware/panels/meta/portal-10-gen2/#panel-assistant-installieren) und bindet den Exploit nicht ein. Bei Ausnutzungsversuchen kann sich das Gerät aufhängen oder neu starten. Dauerhafte Änderungen an der Einrichtung schließen die Sicherheitslücke nicht. Für die Messungen auf der Original-Firmware und den Unterstützungsstatus der Modelle gelten die Angaben auf diesen Seiten.

Weitere Angaben zu den Untersuchungen der Community stehen in der [englischen Fassung dieses Abschnitts](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

## Firmware

Die Kataloge führen erfasste Builds, die ursprünglichen Download-Links von Meta und Kopien im Internet Archive auf. Die Original-URLs sind signierte CDN-Links und können ablaufen.

- [Portal (1st gen)](/de/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1st gen)](/de/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2nd gen)](/de/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/de/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2nd gen)](/de/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/de/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/de/hardware/firmware/builds/meta-portal-tv/), als Panel für Panel Assistant nicht unterstützt.

<a id="sources"></a>

## Quellen

- Die Anleitung für **Settings › Debug › ADB Enabled**, die Liste der unterstützten Modelle und deren jeweilige Android-Version stehen in [Meta for Developers: Portal für Android-Apps einrichten](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/).
- Über das Aus für Metas Portal-Modelle für Privatkunden berichtete [MobileSyrup im Juni 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/).
