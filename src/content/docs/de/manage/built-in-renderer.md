---
title: Der integrierte Renderer
description: Richte die Dashboard-Anzeige der Panel-App ein, filtere ihre Entitäten und behebe Fehler.
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

Die Panel-App zeichnet dein Home Assistant-Dashboard selbst. Du brauchst also keine separate Dashboard-App. Die geführte Einrichtung wählt den integrierten Renderer für dich aus.

<a id="setting-it-up"></a>

## Einrichten

Auf einem neuen oder zurückgesetzten Panel:

1. Wähle auf dem Panel **Einrichten** oder öffne die Einrichtungsseite auf einem Laptop oder Telefon. Beim Standardport lautet die Adresse `http://<panel>:8888/setup`.
2. Melde dich auf dem Bildschirm des Panels oder im Browser des Laptops oder Telefons bei Home Assistant an.
3. Wähle den Kontostandard, ein Dashboard oder einen bestimmten Dashboard-Tab.
4. Wenn die Einrichtung nach der Entitätsfilterung fragt, entscheide, ob du den [Entitätenfilter](#entity-filter) verwenden möchtest.

Auf einem bereits eingerichteten Panel:

1. Wähle auf der Geräteseite des Panels in Home Assistant **Besuchen** und öffne dann **Konfiguration**.
2. Gib unter **Home Assistant-Verbindung** die Home Assistant-URL ein und wähle **Browser-Anmeldung**. Das funktioniert ohne Root.
3. Blende auf der Karte **Dashboard** die erweiterten Einstellungen ein.
4. Wähle unter **Dashboard-App** die Option **Integrierter Renderer (Panel Assistant)**.

Hat das Dashboard die falsche Größe, ändere die erweiterte Einstellung **Zoomstufe (%)** mit dem Standardwert 100 % oder lies den Abschnitt [Anzeigegröße](/de/manage/display-sizing/).

Damit das Panel zum **Start-Dashboard** zurückkehrt, wenn es niemand berührt, stelle auf der Karte **Integrierter Renderer** die **Rückkehr zum Start-Dashboard bei Inaktivität (Min.)** ein. `0` schaltet die Funktion aus. Unter **Start-Dashboard** auf der Karte **Dashboard** legst du fest, wohin das Panel zurückkehrt.

<a id="show-a-page-you-built-yourself"></a>

## Eine selbst erstellte Seite anzeigen

Ein Panel kann deine eigene Webseite in einem normalen Home Assistant-Dashboard anzeigen. Dafür reicht die integrierte Karte **Webseite** von Home Assistant. Du musst nichts zusätzlich installieren.

1. Lege die Seite im Ordner `www` deiner Home Assistant-Konfiguration ab, zum Beispiel als `www/hallway.html`. Falls du den Ordner erst erstellen musstest, starte Home Assistant neu.
2. Füge in Home Assistant einem Dashboard eine Ansicht hinzu und stelle ihr **Layout** auf **Panel (einzelne Karte)** ein.
3. Füge der Ansicht eine Karte vom Typ **Webseite** mit der Adresse `/local/hallway.html` hinzu.
4. Wähle auf der Konfigurationsseite des Panels unter **Start-Dashboard** das gewünschte Dashboard aus. Gib bei Bedarf über die Option für einen benutzerdefinierten Pfad die gewünschte Ansicht an.

Die Seite füllt das Dashboard unterhalb der oberen Leiste von Home Assistant aus. [Panel-Benachrichtigungen](/de/manage/notifications/) erscheinen weiterhin darüber.

Alle, die deine Home Assistant-Instanz erreichen können, können Dateien in `www` ohne Anmeldung öffnen. Speichere deshalb keine Passwörter oder Zugriffstoken auf der Seite. Wenn die Seite über das Dashboard Home Assistant-Entitäten ausliest und der [Entitätsfilter](#entity-filter) aktiviert ist, hefte diese Entitäten an.

<a id="entity-filter"></a>

## Entitätenfilter

Mit dem Filter sendet Home Assistant dem Panel nur die Entitäten, die sein Dashboard verwendet. Das bringt auf einem langsamen Panel meist die [größte Leistungsverbesserung](/de/manage/performance/). Der Filter funktioniert nur mit dem integrierten Renderer.

Der Filter kann Entitäten übersehen, die benutzerdefinierte Karten oder Vorlagen benötigen. Dadurch können Karten fehlen oder veraltete Daten anzeigen. Um wieder alle Entitäten zu empfangen, schalte auf der Seite „Konfiguration“ die **Entitätsfilterung** aus, sofern die Option angezeigt wird, und lade das Dashboard neu. Wenn Panel Assistant 1.1 den Filter verwaltet, hefte stattdessen die fehlende Entität an.

<a id="automatic-workflow"></a>

### Automatischer Ablauf

1. Wähle auf der Geräteseite des Panels **Besuchen** und öffne dann **Konfiguration**. Schalte auf der Karte **Integrierter Renderer** die **Entitätsfilterung** ein. Fehlt die Option, folge den Schritten für Panel Assistant 1.1 weiter unten.
2. Öffne den Tab **Entitäten** und wähle **Dashboard jetzt scannen**. Fehlt dieser Tab, folge denselben Schritten für Version 1.1.
3. Besuche jeden Dashboard-Tab und verwende seine Steuerelemente, Pop-ups und bedingten Inhalte.
4. Prüfe die Listen der aktuellen, vorgeschlagenen und veralteten oder besonders häufig aktualisierten Entitäten. Behebe alle Probleme, auf die die Prüfungen des Entitätenfilters über den Tabellen hinweisen.
5. Suche nach jeder Entität, die benutzerdefinierte Karten oder Vorlagen indirekt verwenden, und setze sie auf **Angeheftet**.
6. Steht auf der Schaltfläche neben **Dashboard jetzt scannen** entweder **Automatische Aktualisierungen aktivieren** oder **Regelsatz anwenden**, wähle sie und bestätige. **Abonnement aktuell** bedeutet, dass der Filter bereits aktiv ist.
7. Teste jeden Dashboard-Tab. Fehlt etwas, hefte die zugehörige Entität an. Prüfe die Listen nach jeder Änderung am Dashboard erneut.

![Der Tab „Entitäten“ der Weboberfläche des Panels mit dem Entitäten-Abonnementfilter, den aktuell abonnierten und den vorgeschlagenen Entitäten](/screenshots/ui-entities-dark.png)

Mit Panel Assistant 1.1 und der Panel-App 1.1 kann Panel Assistant die Verwaltung übernehmen, sobald die **Entitätsfilterung** eingeschaltet ist. Der Tab **Entitäten** und die Einstellung **Entitätsfilterung** verschwinden dann.

Öffne in der Seitenleiste **Panel Assistant**, dann **Alle Panels → Entitätenfilter** und wähle das Dashboard. Fehlt eine Karte oder wird sie nicht mehr aktualisiert, [hefte dort ihre Entität an](/de/manage/performance/#if-panel-assistant-manages-the-filter).

<a id="templates-and-manual-pins"></a>

### Vorlagen und manuell angeheftete Entitäten

Hefte jede Entität an, die eine Vorlage als Karte zurückgibt. Das Panel kann diese Entitäten nicht selbst finden. Auch wenn du nach einer Prüfung des Entitätenfilters fortfährst, werden sie nicht hinzugefügt. Entitäten, die eine Vorlage nur liest, musst du nicht anheften.

<a id="when-the-panel-holds-the-dashboard"></a>

### Wenn das Panel mit dem Öffnen des Dashboards wartet

Solange der Filter noch nicht bereit ist, kann das Panel einen Wartebildschirm anzeigen. Nach etwa 90 Sekunden kann es das Dashboard ungefiltert öffnen und den Filter im Hintergrund weiter prüfen.

Möglicherweise fordert dich das Panel zu einer Entscheidung auf. Du kannst dafür geeignete Regeln ignorieren und fortfahren, die Filterung ausschalten oder die Regeln prüfen. Wähle zum Prüfen **Entitätseinstellungen öffnen** oder öffne `http://<panel>:8888/entities` auf einem anderen Gerät.

Auf der Seite „Entitäten“ kannst du ignorierte Regeln wieder aktivieren. Nach einem Update der Panel-App kann das Panel selbst einige Regeln ignorieren.

<a id="reset-learned-data"></a>

### Gelernte Daten zurücksetzen

Sind die Vorschläge irreführend, wähle auf der Seite „Entitäten“ **Gelernte Daten zurücksetzen**. Dadurch werden alle manuellen Anheftungen und Ausschlüsse, ignorierte Sicherheitsentscheidungen und alle zum Dashboard gelernten Daten gelöscht. Der aktive Filter bleibt erhalten.

<a id="startup-and-recovery"></a>

## Start und Wiederherstellung

Ziehe vom obersten Bildschirmrand nach unten, um das Dashboard neu zu laden. Ziehe in der Panel-App 1.0 zweimal kurz hintereinander nach unten, um es vollständig neu zu laden.

| Was du siehst                                                                                                                 | Was du tun kannst                                                                                                                                                                    |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Verbindung zu Home Assistant wird wiederhergestellt…** oder ein Hinweis, dass Home Assistant herunterfährt oder offline ist | Warte. Das Panel versucht es weiterhin.                                                                                                                                              |
| Anmeldehinweise                                                                                                               | Home Assistant hat die Anmeldung abgelehnt. Folge den Hinweisen.                                                                                                                     |
| **Home Assistant-Aktualisierung erforderlich**                                                                                | Aktualisiere Home Assistant auf Version 2026.4.2 oder neuer und wähle dann **Erneut versuchen**.                                                                                     |
| **Die Webansicht dieses Panels ist zu alt**                                                                                   | [Aktualisiere die WebView](/de/hardware/guides/update-the-webview/). Bleibt die Meldung bestehen, starte das Panel neu. **Erneut versuchen** allein erkennt eine neue WebView nicht. |
| Der Verwaltungs-Launcher statt des Dashboards                                                                                 | Die Dashboard-Seite ist wiederholt abgestürzt. Siehe [Fehlerbehebung](/de/manage/troubleshooting/#the-dashboard-is-blank-half-drawn-or-full-of-script-errors).                       |

<a id="dashboard-appearance-and-the-android-lock"></a>

## Dashboarddarstellung und Android-Sperre

Diese Optionen findest du in den erweiterten Einstellungen auf der Seite „Konfiguration“:

| Option unter „Konfiguration“                                             | Funktion                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Navigation von Home Assistant ausblenden (nativ)** (standardmäßig aus) | Fordert Home Assistant auf, seine Navigation auszublenden. Nur beim integrierten Renderer verfügbar. Sperrt Android nicht.                                                                                                                                                                                                                                                                                           |
| **Android-Systemleisten ausblenden** (standardmäßig an)                  | Blendet die Status- und Navigationsleisten von Android aus. Wische von einem Bildschirmrand nach innen, um sie anzuzeigen. Nur beim integrierten Renderer verfügbar. Hindert niemanden am Verlassen der App.                                                                                                                                                                                                         |
| **Android auf Dashboard sperren** (standardmäßig aus)                    | Blendet die Android-Systemleisten aus und kehrt innerhalb von etwa drei Sekunden zum Dashboard zurück, wenn eine andere App oder „Zuletzt verwendet“ geöffnet wird. Erfordert [Root-Zugriff und Netzwerkdebugging](/de/hardware/guides/root-access/) und bleibt ohne Root wirkungslos. Erschwert die beiläufige Nutzung anderer Apps, bietet aber keinen Schutz vor Personen, die die Sperre gezielt umgehen wollen. |

Schalte **Navigation von Home Assistant ausblenden (nativ)** erst ein, wenn niemand mehr diese Navigation am Panel benötigt.

Bevor du **Android auf Dashboard sperren** einschaltest, teste die Möglichkeiten, die Sperre aufzuheben:

- die Seite „Konfiguration“;
- den Schalter **Android-Dashboard-Sperre** am Gerät des Panels in Home Assistant, der deaktiviert angelegt wird und den du daher zuerst aktivieren musst;
- `adb`;
- siebenmaliges schnelles Tippen in die obere linke Ecke, um die Sperre auszuschalten;
- das entsperrte Zeitfenster von 60 Sekunden nach einem Neustart, bevor die Sperre erneut greift.

Mit Panel-App und Integration in Version 1.1 legst du unter **Alle Panels → Einstellungen → Integrierter Renderer** gemeinsame Werte fest. Sie gelten für das Dashboard-Theme, die Rückkehr bei Inaktivität, die Android-Systemleisten und die Home Assistant-Navigation. Jedes Panel kann seinen eigenen Wert behalten.

<a id="gestures"></a>

## Gesten

In Panel Assistant 1.1 mit der Panel-App 1.1 legst du auf der Karte **Gesten** unter **Alle Panels → Einstellungen** fest, was jede Geste auf allen Panels auslöst. Um die Einstellung für ein einzelnes Panel zu ändern, wähle auf dessen Seite „Konfiguration“ auf der Karte **Gesten** die Option **Für dieses Panel festlegen**.

Anfangs löst nur das Ziehen vom oberen Rand eine Aktion aus. Du kannst folgende Gesten festlegen:

- vom oberen Rand nach unten ziehen oder vom linken oder rechten Rand nach innen wischen;
- mit zwei Fingern in eine beliebige Richtung wischen oder mit zwei Fingern doppeltippen;
- eine beliebige Ecke gedrückt halten;
- winken.

Eine Geste kann die Dashboard-Ansicht wechseln, ein Dashboard öffnen oder neu laden, den Bildschirm oder die Helligkeit steuern oder Assist starten. Sie kann auch die Lichter im Bereich des Panels ein- oder ausschalten, ein Home Assistant-Skript oder eine Automatisierung ausführen oder ein Gestenereignis senden.

Das Wischen vom unteren Rand nach oben, siebenmaliges Tippen oben links und das Aufwecken durch Berührung kannst du nicht ändern.

<a id="theming"></a>

## Design

Lege auf der Seite „Konfiguration“ unter **Integrierter Renderer** das **Dashboard-Theme** fest:

- **Home Assistant folgen** (Standard) überlässt Home Assistant die Wahl zwischen hell und dunkel.
- **Umgebungslicht** richtet sich nach dem Licht im Raum und setzt voraus, dass die automatische Helligkeitsregelung eingeschaltet ist. Für einen Wechsel muss es eine volle Minute lang hell oder dunkel bleiben.
- **Dunkel** und **Hell** legen das Erscheinungsbild dauerhaft auf dunkel bzw. hell fest.

Bei **Home Assistant folgen** hängt der Ausgangspunkt von der Android-Version ab:

- **Android 13 und neuer:** Das Panel übernimmt Änderungen der Systemeinstellung sofort.
- **Android 10 bis 12:** Das Panel übernimmt die Systemeinstellung beim Laden des Dashboards.
- **Android 9 und älter:** Das Panel richtet sich nach dem Schalter **Dunkelmodus** auf der Seite „Konfiguration“ unter **Anzeige**.

Home Assistant kann die Auswahl des Panels weiterhin überschreiben, etwa mit einem Design, das nur einen Modus bietet.

<a id="limits"></a>

## Grenzen

- Der Renderer benötigt **Home Assistant 2026.4.2 oder neuer**.
- Er benötigt eine [aktuelle Android System WebView](/de/hardware/guides/update-the-webview/), die WebMessage-Listener und Skripte beim Dokumentstart unterstützt.
- Er zeigt einen Home Assistant-Server pro Dashboard an.
- Er empfängt keine Android-Push-Benachrichtigungen der Companion-App. Mit Panel-App und Integration in Version 1.1 unterstützt er [Benachrichtigungskarten auf dem Panel](/de/manage/notifications/).
- Er bietet keine Dateiauswahl und keine Wiedergabe per Casting. Dashboard-Videos funktionieren im Vollbild.
- HTTPS mit einer privaten Zertifizierungsstelle funktioniert, sobald du die Zertifizierungsstelle auf dem Panel installiert hast.

Die [Assist-Sprachsteuerung](/de/manage/voice-assistant/) funktioniert auf einem Panel mit Mikrofon mit jeder Dashboard-App.

<a id="using-a-separate-dashboard-app-instead"></a>

## Stattdessen eine separate Dashboard-App verwenden

Verwende eine separate Dashboard-App, wenn du mehrere Home Assistant-Server oder Push-Benachrichtigungen der Companion-App benötigst.

1. Öffne die Seite „Konfiguration“ und blende auf der Karte **Dashboard** die erweiterten Einstellungen ein.
2. Wähle unter **Dashboard-App** die andere installierte App aus. Die Änderung greift sofort. Wähle nicht **Automatisch**, denn diese Option verwendet den integrierten Renderer, sobald er bereit ist.
