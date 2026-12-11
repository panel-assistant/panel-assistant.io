---
title: Leistung
description: Warum ein Wandpanel bei einem auf dem Telefon flüssigen Dashboard langsam wirken kann, wie du das misst und welche Maßnahmen am meisten helfen.
sourceCommit: 396e908e6370b88a9fd555abcb67b0816c4cd6f4
---

Ein günstiges Android-Wandpanel kann träge reagieren, beim Scrollen ruckeln, leer werden oder keine Aktualisierungen mehr zeigen, obwohl dasselbe Dashboard auf einem Telefon oder Desktop gut funktioniert. Beginne bei der Arbeit, die Home Assistant an das Panel sendet, und miss danach die verbleibenden Dashboard- und Hardwaregrenzen, bevor du von einem nötigen Austausch ausgehst.

:::tip
Eine häufige Ursache ist die Anzahl der Home Assistant-Entitätenzustände und Aktualisierungen, die das Dashboard erreichen. [Das Wettrennen](/de/manage/drag-race/) vergleicht zwei identische, nebeneinander gefilmte Panels mit unterschiedlichen Renderern, WebView-Engines und Entitätenabonnements. Eine große Installation kann ein leistungsschwaches Panel Tausende Entitäten verarbeiten lassen, die es nie anzeigt. Mit dem [integrierten Renderer](/de/manage/built-in-renderer/) solltest du zuerst den Entitätenfilter versuchen.
:::

## Vor jeder Änderung messen

**Besuchen** auf der Geräteseite des Panels in Home Assistant öffnet das Panel normalerweise in der Panel Assistant-Seitenleiste. Kannst du das Panel direkt erreichen, kannst du seine Weboberfläche auch unter der konfigurierten Adresse öffnen (zum Beispiel `http://<panel-ip>:8888/` beim Standardport). Öffne in der Panel-App den Tab **Dashboard** und zeichne vor und nach jeder Änderung dieselbe Dashboardansicht über einen ähnlich langen Zeitraum auf, damit der Vergleich aussagekräftig ist.

- **Reaktionsfähigkeit des Dashboards**: Zeit bis zur Bedienbarkeit und unerwartete Renderer-Neuladungen. Sind WebView-Messwerte verfügbar, zeigt die Karte außerdem die gemessene Tipp-Latenz, die langsamste gemessene Interaktion aufgeschlüsselt nach Eingabe-, Handler- und Darstellungszeit sowie Blockierungen des Hauptthreads.
- **Home Assistant-Zustandsdatenstrom**: Zustandsaktualisierungen pro Sekunde, unkomprimierte JSON-Datenrate, Anzahl der anfänglich geladenen Zustände und eine stichprobenbasierte Schätzung der Verzögerung im Hauptthread. Hat das automatische Entitätenlernen den Datenverkehr pro Entität erfasst, zeigt die Karte außerdem bis zu drei Entitäten mit der größten beobachteten Gesamtmenge an Zustandsdaten in etwa der letzten Stunde und die Anzahl ihrer Aktualisierungen im selben Zeitraum.
- **Leistung** und **Top-Prozesse**: CPU, RAM, GPU, Taktfrequenz, Temperatur und die aktivsten Prozesse, soweit auf dem Panel verfügbar.
- **Kamerastream**, auf einem Panel mit angebotener Kamera: die Abonnenten, die die Sitzung offenhalten, der verwendete Encoder, angeforderte neben gelieferter Bildrate und gelieferte Bitrate neben der Encodergrenze. Eine deutlich niedrigere Rate als angefordert wird so gemeldet, ohne Ursachenzuweisung: Aufnahmegeschwindigkeit bei wenig Licht, Kodierweg und Konkurrenz um Videohardware sind mögliche Ursachen. Die Karte rät nicht. Die Anforderung wird niemals still verringert. Kann die Sitzung einem Stream die angeforderte Rate nicht liefern, zeigt die Karte die Anforderung neben der an den Encoder gegebenen Rate. Sie nennt bewusst keinen CPU-Wert, denn Hardwarekodierung läuft sowohl in Codec-Hardware und Compositor als auch in der App. Kein einzelner Prozess entspricht den Kamerakosten. Lies die Gesamtlast unter „Leistung“ und „Top-Prozesse“ ab.
- Seite **Entitäten**, auf Panels mit lokaler Steuerung des Entitätenfilters: was der integrierte Renderer aktuell abonniert, was automatisches Lernen gefunden hat und welche Dashboardregeln noch eine Entscheidung benötigen.
- **Diagnosebericht** (`/diag`): ein Bericht zum Einfügen in eine Fehlermeldung, wenn die Ursache unklar bleibt.

Der integrierte Renderer erfasst diese Browsermesswerte direkt und benötigt weder Root noch WebView-Debugging. Bei einer separaten Dashboard-App kann die Panel-App mit Root oder Helper die Renderer-CPU und Android-Darstellungswerte anzeigen, aber nicht die tatsächliche Interaktionslatenz dieser App messen.

Der Hauptthreadwert für Zustandsereignisse schätzt die Zeit zwischen einem Listener für eine relevante Home Assistant-Nachricht und einem Callback, der als spätere Aufgabe eingeplant wurde. Darin können Zeit für den Beobachter der Panel-App, für weitere Handler und Microtasks sowie Wartezeit auf den Callback enthalten sein. Die Datenrate misst das unkomprimierte JSON in den beobachteten WebSocket-Nachrichten.

Suche im zeitlich ausgerichteten Diagramm nach Zusammenhängen. Interaktionsspitzen bei starkem Zustandsverkehr und hoher Zustandsereignis-Belegung deuten auf die Größe des Zustandsstroms. Lange Handlerzeiten bei ruhigem Strom deuten auf Dashboard-JavaScript. Darstellungsverzögerung und lange Rendering-Frames deuten auf Layout, Animation, Kamera oder Medienarbeit. Wiederholtes Neuladen des Renderers deutet auf Speicher- oder Renderer-Instabilität. Lies die Werte gemeinsam. Eine einzelne CPU-Momentaufnahme kann die Ursache nicht bestimmen.

Die Zeile **Vermutliche Ursache** wendet diese Regeln zurückhaltend an und nennt ihre Sicherheit. Wenn die Nachweise keine vorherrschende Ursache stützen, sagt sie das.

### Gefiltert und ungefiltert von außerhalb des Panels vergleichen

Überlastet das ungefilterte Dashboard seine eigene WebView, können die Werte auf der Seite stehen bleiben. Mitwirkende, die einen aufgezeichneten Vergleich der beiden Zustände nebeneinander mit Messungen von außerhalb des Panels möchten, können das unter [Entwicklungsumgebung](/de/reference/development-environment/#dashboardleistung-von-einem-computer-aus-messen) beschriebene Erfassungsskript verwenden.

### Optionales WebView-Ferndebugging

Die integrierten Leistungskarten benötigen keine DevTools. Verwende die Karte **Remote-WebView-Debugging** nur, wenn du den Seitenquellcode eingehend untersuchen musst.

Aktiviere bei einer separaten Dashboard-App zuerst deren eigene WebView-Ferndebugging-Einstellung und starte das Dashboard neu. Ohne sie kann das Relay die WebView der App nicht finden. Das Netzwerk-Relay selbst benötigt Root.

### Den Zigbee-Watchdog-Fehler der originalen NSPanel Pro-Firmware ausschließen

Ältere originale Sonoff NSPanel Pro-Firmware mit der rekursiven Zuweisung `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` kann den Herstellerprozess `guard_process.sh` selbst zum Leistungsproblem machen. Eine [Community-Untersuchung](https://github.com/panel-assistant/android/issues/34) bestätigte den Fehler auf einem NSPanel Pro 120 mit Originalfirmware 3.8.0 und meldete ihn auf allen 16 Panels des Meldenden. Das Skript stellt sein Verzeichnis alle fünf Sekunden voran. Nach ungefähr zehn Stunden überschreitet die Umgebungszeichenfolge das Linux-Limit pro Zeichenfolge beim Programmstart. Externe Befehle schlagen mit `E2BIG` fehl, `sleep` verzögert die Schleife nicht mehr und der Watchdog kann einen CPU-Kern auslasten. Dann kann auch der Neustart eines beendeten `zgateway` scheitern und Zigbee ausfallen. Firmware von 1.x bis 3.x könnte überall dort betroffen sein, wo dieselbe Zeile vorkommt. Das wurde jedoch nicht unabhängig bestätigt.

Achte auf dieses Muster, wenn ein sonst untätiges originales NSPanel Pro regelmäßig Systemlast meldet:

- `guard_process.sh` bleibt nahe 100 % eines CPU-Kerns, und seine Prozessgröße wächst weit über den gesunden Wert von etwa 9 MB;
- `zgateway` fehlt oder erholt sich nicht mehr; und
- ein Neustart hilft, doch die Last kehrt ungefähr zehn Stunden später zurück.

Ein Neustart setzt die wachsende Umgebung nur vorübergehend zurück. Das verlinkte Issue enthält eine vom Meldenden bereitgestellte Umgehungslösung mit Root und ADB, die das Projekt nicht unabhängig geprüft hat. Wende sie nur an, wenn die genaue rekursive Zuweisung einmal im Herstellerskript vorkommt. Jede Reparatur muss zuerst eine nicht leere Sicherung prüfen und Eigentümer, Modus sowie SELinux-Metadaten erhalten. Stoppe bei unerwarteten Treffern vor jeder Änderung. Setze nach der Änderung zurück, wenn Neustart oder Prüfung scheitern, hänge `/vendor` wieder schreibgeschützt ein und prüfe sowohl `zgateway` als auch seine Verfügbarkeit in Home Assistant. Ein Firmware-Update, das `/vendor` neu schreibt, entfernt den lokalen Patch. Der Fehler kehrt nur zurück, wenn die neue Firmware die Zuweisung weiterhin enthält. Community-Prüfungen der Firmware 4.0.12 und 4.6.0 fanden sie nicht.

Dieser Fehler unterscheidet sich von einem stabilen `zgateway`, das in einer Warteschleife auf ein nicht antwortendes Funkmodul läuft. Der Zigbee-Zustandssensor des Panels unterscheidet die CPU-Auslastung von Wächter und Gateway, die Nachweise des Netzwerkbeitritts und den Neustartverlauf. Er warnt vor der genauen rekursiven Zuweisung, ohne Herstellerskripte zu ändern. Nach einer Schonfrist von 15 Minuten kann die App versuchen einzugreifen, wenn sie für den Betrieb des Gateways konfiguriert ist, dessen Aufbau erkennt und seinen Beitrittsstatus kennt. Bei einem nicht beigetretenen Gateway lösen fünf aufeinanderfolgende Messwerte über 50 % eines CPU-Kerns beim Wächter oder Gateway den Versuch aus. Die Messungen liegen normalerweise eine Minute auseinander. Bei einem beigetretenen Router führt eine dauerhaft hohe CPU-Auslastung allein nur zu einer Warnung. Wiederholte Gateway-Neustarts können auch bei einem beigetretenen Gateway einen Eingriff auslösen. Der Sensor meldet, ob der Eingriff erfolgreich war.

## Maßnahmen nach Wirkung

### 1. Entitätenabonnement des integrierten Renderers filtern

Das Home Assistant-Frontend abonniert normalerweise die Zustände jeder für den angemeldeten Benutzer sichtbaren Entität. Das Panel muss sie alle empfangen und verarbeiten, auch wenn sein Dashboard nur wenige nutzt. Der integrierte Renderer kann die gelernte Entitätenmenge des Dashboards zum Abonnement hinzufügen. Home Assistant filtert den Strom dann vor dem Serialisieren und Senden. Das Panel behält seine gewöhnliche authentifizierte Verbindung zu Home Assistant. Es sind weder Proxy noch zusätzlicher Server beteiligt.

Der Entitätenfilter gilt nur für den integrierten Renderer. Auf Panels mit lokaler Steuerung des Entitätenfilters fragt die geführte Einrichtung vor dem ersten Laden des Dashboards, ob er eingeschaltet werden soll. Auf einem bereits eingerichteten Panel, das diese Steuerung weiterhin anbietet:

1. Öffne auf dem Panel die Seite **Konfiguration** und suche den Abschnitt **Dashboard**. Wähle unter **Dashboard-App** die Option **Integrierter Renderer (Panel Assistant)** und schalte **Entitätsfilterung** ein.
2. Öffne den Tab **Entitäten** und wähle **Dashboard jetzt scannen**.
3. Besuche jeden Dashboard-Tab und verwende Steuerelemente, Pop-ups und bedingte Inhalte, damit Laufzeitabhängigkeiten beobachtet werden können.
4. Prüfe aktuelle, vorgeschlagene und ausgeschlossene Entitäten. Fixiere alles, was benutzerdefinierte Karten oder Vorlagen indirekt benötigen.
5. Kläre alle Entitätenfilter-Prüfungen. Grenze breite oder dynamische Dashboardregeln nach Möglichkeit ein oder triff eine ausdrückliche Entscheidung und akzeptiere die angezeigte Warnung.
6. Wende die Menge an, lass das Dashboard neu laden und vergleiche dieselben Ansichten anhand der Leistungskarten auf dem Dashboard-Tab.

Automatisches Lernen kann nicht jede Abhängigkeit einer benutzerdefinierten Karte oder dynamischen Vorlage nachweisen. Eine fehlende Entität kann eine Karte veraltet oder nicht verfügbar machen. Prüfe das Ergebnis daher zuerst auf einem Panel, auf das du nicht angewiesen bist, und lasse den Filter aus, bis der Kandidat glaubwürdig ist. Das ungefilterte Abonnement bleibt als Rückweg verfügbar: Schalte **Entitätsfilterung** aus und lade das Dashboard neu.

Wenn alte gelernte Nachweise oder manuelle Entscheidungen das Dashboard nicht mehr beschreiben, verwende **Gelernte Daten zurücksetzen** auf der Entitätenseite. Nach deiner Bestätigung werden gelernte Zugehörigkeiten, Fixierungen, Ausschlüsse und ignorierte Sicherheitsentscheidungen gelöscht. Der bewährte aktive Filter bleibt erhalten und ein neuer Scan beginnt. Während der Kandidat neu aufgebaut wird, bleibt der Filter als Rückfalloption bestehen.

In Entwicklungsbuilds der Panel Assistant-Integration 1.1 mit **Alle Panels → Entitätsfilter** kannst du die Dashboard-Ergebnisse prüfen und Entscheidungen auf dem Server speichern. Eine dort gespeicherte Entscheidung wird nicht auf den aktiven Filter eines Panels angewendet.

### 2. Das Dashboard selbst vereinfachen

- Teile ein dichtes Dashboard in gezielte Ansichten auf und lade keine Karten, die das Panel nie benötigt.
- Bevorzuge integrierte Karten, wenn eine benutzerdefinierte Karte ständig animiert, einen großen Dokumentbaum aufbaut oder häufig JavaScript ausführt.
- Beobachte Interaktionsverarbeitung, lange Animationsframes und Renderer-Neuladungen. Dominiert eine Ansicht, vereinfache sie oder verwende die Schaltfläche zum Neuladen am Panel als vorübergehende Abhilfe, bis du die aufwendige Karte gefunden hast. Ist die native Entität zum Neuladen in Home Assistant verfügbar, kann ihre ID wie `button.<panel>_reload` aussehen.
- Teste Kamera- und Diagrammkarten einzeln. Ihre Dekodierung, Verlaufsabfragen und Darstellung können selbst bei korrekt funktionierender Entitätenfilterung dominieren.

### 3. Unnötige Aktualisierungen an der Quelle reduzieren

Die Entitätenfilterung schützt das Panel vor nicht angezeigten Entitäten, macht eine benötigte Entität aber nicht günstiger. Zeigt das Dashboard tatsächlich einen Stromzähler, Bluetooth-Abstandssensor, eine schnell wechselnde Vorlage oder eine unruhige Diagnoseentität, senke die Aktualisierungsrate an der Quelle, soweit deren Integration es erlaubt. Das kann auch Recorder- und Datenbankarbeit für die gesamte Home Assistant-Installation verringern.

Nützliche Möglichkeiten sind ESPHome-Throttle- und Delta-Filter, Zigbee-Meldeintervalle, `scan_interval`-Einstellungen von Integrationen und seltenere Vorlagenaktualisierungen. Prüfe vor einer flächendeckenden Anwendung, ob die Änderung Automatisierungen oder Verlaufsansichten weniger nützlich macht.

### 4. Das verbleibende Dashboard an die Hardware anpassen

PX30- und RK3566-Panels können ein gezieltes Dashboard gut ausführen, haben aber weiterhin begrenzte Einzelthread-Leistung und meist nur 2 GB RAM. Die Entitätenfilterung entfernt unnötige Zustandsarbeit. Sie macht einen übergroßen Kamerastream, eine komplexe Animation oder ein sehr großes Verlaufsdiagramm nicht kostenlos. Gestalte für die logische Anzeigegröße des Panels und teste die schwerste Ansicht, statt nur den Start-Tab zu beurteilen. Die [Hardwareseiten](/de/hardware/) vergleichen die unterstützten Panels.

## Checkliste

- [ ] Der Renderer erfüllt die Anforderungen des Dashboards, einschließlich Android-Push-Benachrichtigungen der Companion-App, falls erforderlich
- [ ] Auf Panels mit lokalem Filter ist die automatische Entitätenfilterung eingeschaltet, das Dashboard wurde gescannt und der Filter wurde geprüft und ausdrücklich angewendet
- [ ] Jeder Dashboard-Tab, jedes Pop-up und jeder bedingte Pfad wurde beim Lernen verwendet
- [ ] Abhängigkeiten von benutzerdefinierten Karten und Vorlagen sind fixiert oder anderweitig berücksichtigt
- [ ] Entitätenfilter-Prüfungen wurden bewusst geklärt und nicht versehentlich ignoriert
- [ ] Dieselben Ansichten wurden vor und nach dem Filtern mit den Leistungskarten auf dem Dashboard-Tab verglichen
- [ ] Falls die ungefilterte Seite selbst stehen bleibt, wurden beide Durchläufe mit dem Messskript erfasst und geprüft
- [ ] Aufwendige Karten, Kamerastreams und Diagramme wurden einzeln getestet
- [ ] Benötigte hochfrequente Entitäten wurden gegebenenfalls an der Quelle angepasst
- [ ] Bei einem originalen NSPanel Pro-Zigbee-Stack wurde `guard_process.sh` geprüft
- [ ] Neuladen wurde ausprobiert, ebenso das Ausschalten des Filters, sofern eine lokale Steuerung verfügbar ist

## Referenz

### Warum eine große Home Assistant-Installation ein Panel verlangsamen kann

Das Home Assistant-Frontend hält ein WebSocket-Abonnement mit dem aktuellen Zustand und jeder späteren Aktualisierung der für den Benutzer verfügbaren Entitäten. Ohne eingeschränkte Entitätenmenge empfängt der Renderer weit mehr Daten, als ein gezieltes Wanddashboard nutzt. Sein JavaScript-Hauptthread muss die Nachrichten parsen, das Zustandsmodell des Frontends aktualisieren und ermitteln, ob sich Sichtbares geändert hat.

Günstige Panels reagieren besonders empfindlich, weil JavaScript, Layout und Zeichnen stark von einem Rendererthread abhängen. Zusätzliche CPU-Kerne helfen bei anderer Arbeit, beseitigen diese Verzögerung aber nicht. Begrenzter RAM macht die automatische Speicherbereinigung zunehmend störend, wenn der WebView-Speicher wächst.

### Häufige Symptome

| Symptom                                                                                                     | Wahrscheinliche Ursache                                                                           |
| ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Verzögerte Berührungen, träge Navigation oder ruckelndes Scrollen                                           | Hauptthreadarbeit des Renderers durch großen Entitätenstrom, aufwendige Karten oder beides        |
| Eine Dashboardansicht ist viel schlechter als die anderen                                                   | Aufwendige Karten, Kameradekodierung, Verlaufsdaten oder großer Dokumentbaum dieser Ansicht       |
| Die ganze Ansicht wird leer, während die umgebende Oberfläche bleibt                                        | WebView-Speicherdruck oder Rendererfehler                                                         |
| Das Dashboard wird über Tage schrittweise schlechter                                                        | Speicherwachstum, Fragmentierung oder eine Karte, die Arbeit ansammelt                            |
| Entitäten aktualisieren sich nicht mehr und kommen dann schubweise                                          | WebSocket-Unterbrechung, Neuverbindung oder ein überforderter Renderer                            |
| Ähnliche Panels verhalten sich unterschiedlich                                                              | Unterschiedliche Dashboardinhalte, Entitätenabonnements, WebView-Versionen, Laufzeiten oder Wärme |
| Ein originales NSPanel Pro ruckelt etwa zehn Stunden nach dem Start und `guard_process.sh` nutzt einen Kern | Die rekursive Zuweisung im Hersteller-Zigbee-Watchdog führt zu `E2BIG`                            |

Die automatische Speicherbereinigung pausiert JavaScript gelegentlich, um ungenutzten Speicher freizugeben. Nahe der Speichergrenze werden diese Pausen länger und häufiger. Das kann die Darstellung aushungern, selbst wenn der Android-Prozess nicht abgestürzt ist.
