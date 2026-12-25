---
title: So funktioniert es
description: Was Panel Assistant auf das Panel bringt und was in Home Assistant bleibt.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Panel Assistant besteht aus zwei Teilen: einer Integration in Home Assistant und einer App auf jedem Panel. Die Integration installiert die App für dich. Los geht’s mit der Anleitung [Erste Schritte](/de/start/getting-started/).

<a id="in-home-assistant-the-integration"></a>

## In Home Assistant: die Integration

Ab Home Assistant 2026.11 installierst du die Integration über den Marketplace. Für die Versionen 2026.8.3 bis einschließlich 2026.10 [verwendest du HACS](/de/home-assistant/custom-integration/).

Gib der Integration die Netzwerkadresse eines neuen Panels oder schließe das Panel an deinen Laptop an. Die Integration prüft das Panel, installiert die App, startet sie und erstellt dann das Gerät.

Wenn die App auf einem Panel bereits läuft, fügt die Integration das Panel hinzu, ohne die App neu zu installieren.

Jedes Panel erscheint als Gerät mit eigenem Status und eigener Diagnose. Administratoren können über die Panel Assistant-Seitenleiste auch die eigene Weboberfläche eines Panels öffnen.

<a id="on-the-panel-the-app"></a>

## Auf dem Panel: die App

- **Zeigt dein bestehendes Home Assistant-Dashboard an.** Bei der Einrichtung wird dir möglicherweise ein Entitätenfilter angeboten. Ist er aktiviert, fordert die App nur die Entitäten an, die das Dashboard verwendet. Bei günstigen Panels hängt es vor allem davon ab, ob sie verzögert oder flüssig reagieren.
- **Steuert die Hardware.** Der Bildschirm, die LEDs, Tasten, Relais und Sensoren, über die dein Modell verfügt, erscheinen in Home Assistant als Entitäten. Eine fehlende Funktion wird weggelassen oder mit Angabe des Grundes als nicht verfügbar angezeigt.
- **Übernimmt den Startbildschirm.** Die App ersetzt den Startbildschirm des Herstellers. Beim [Entfernen](/de/manage/removal-risks/#what-removal-does) wird versucht, ihn wiederherzustellen. Auf Panels ohne Tasten ergänzt die App eine Bildschirmnavigation und stellt eine Statusseite in deinem Netzwerk bereit.
- **Erholt sich selbstständig**, wenn etwas schiefgeht.

Einige Modelle haben ein eigenes [Hardwareprofil](/de/reference/profiles/), eine reine Textdatei, die du im Browser bearbeiten kannst.

Ein [kompatibles Panel](/de/install/supported-panels/#what-a-panel-needs) ohne eigenes Profil startet mit dem Generic-Profil. Es unterstützt das Dashboard, Helligkeit, Audio, Navigation und die üblichen Android-Sensoren wie Licht- und Näherungssensoren. LEDs, Tasten und Relais brauchen ein Profil für dein Modell, das du [anfordern oder selbst schreiben](/de/install/supported-panels/#every-other-android-panel) kannst.

Auf einigen Seiten dieser Website heißt die App ha-paneld. Es ist dieselbe App, du musst also nichts zusätzlich installieren.

<a id="where-the-pieces-live"></a>

## Wo die Bestandteile zu finden sind

Die [Integration](https://github.com/panel-assistant/ha-integration) und die [App](https://github.com/panel-assistant/android) sind kostenlos und Open Source. Beide enthalten keinen Herstellercode.

<a id="what-it-is-not"></a>

## Was Panel Assistant nicht ist

Panel Assistant ist für netzbetriebene Wandpanels gedacht, die ausschließlich diesem Zweck dienen. Panel Assistant läuft auch auf Tablets und Smartphones, ist aber nicht dafür ausgelegt. Er zeigt deine vorhandenen Dashboards an und erstellt keine neuen.

Panel Assistant ist noch nicht fertig, und die Hardwareunterstützung variiert je nach Modell. Prüfe dein Modell unter [Wird mein Panel unterstützt?](/de/install/supported-panels/)
