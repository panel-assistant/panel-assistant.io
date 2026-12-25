---
title: Leistung
description: Beschleunige ein langsames Wandpanel mit dem Entitätenfilter und finde heraus, was danach noch langsam ist.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Wenn dein Panel langsam ist, schalte zuerst **Entitätsfilterung** ein. Home Assistant sendet dem Panel dann nur die Entitäten, die das Dashboard laut den gelernten Daten nutzt. Wenn du zuerst messen möchtest, gehe zu [Herausfinden, was noch langsam ist](#find-what-is-still-slow).

<a id="1-filter-the-entities"></a>

## 1. Entitäten filtern

Der Filter funktioniert nur mit dem [integrierten Renderer](/de/manage/built-in-renderer/). Behalte deine andere Dashboard-App, wenn du Android-Push-Benachrichtigungen der Companion-App benötigst.

Beim automatischen Lernen kann eine Entität übersehen werden, die eine benutzerdefinierte Karte oder eine dynamische Vorlage benötigt. Wenn sich die Karte dann nicht mehr aktualisiert oder als nicht verfügbar angezeigt wird, [fixiere ihre Entität](#if-a-card-stops-updating). Wenn du mehrere Panels hast, beginne mit einem, auf das du nicht angewiesen bist.

Wähle auf der Geräteseite des Panels in Home Assistant **Besuchen** und suche nach dem Tab **Entitäten**. Fehlt dieser Tab, [verwaltet Panel Assistant 1.1 den Filter](#if-panel-assistant-manages-the-filter).

Ist der Tab vorhanden, folge diesen Schritten. Verschwindet er dabei, hat Panel Assistant 1.1 die Verwaltung übernommen. Überspringe dann die restlichen Schritte.

1. Wenn das Panel eine andere Dashboard-App nutzt, öffne **Konfiguration** und blende auf der Karte **Dashboard** die erweiterten Einstellungen ein. Wähle unter **Dashboard-App** die Option **Integrierter Renderer (Panel Assistant)**.
2. Schalte auf der Seite **Konfiguration** auf der Karte **Integrierter Renderer** die **Entitätsfilterung** ein und lass sie eingeschaltet.
3. Öffne den Tab **Entitäten** und wähle **Dashboard jetzt scannen**. Steht auf der Schaltfläche **Scan läuft…**, warte, bis der Scan abgeschlossen ist.
4. Besuche jeden Dashboard-Tab und verwende seine Steuerelemente, Pop-ups und bedingten Inhalte.
5. Prüfe die Listen der aktuellen, vorgeschlagenen und veralteten oder zu häufig aktualisierten Entitäten. Setze jede Entität auf **Fixiert**, die eine [benutzerdefinierte Karte oder Vorlage benötigt](/de/manage/built-in-renderer/#templates-and-manual-pins), die aber in den Listen fehlt.
6. Behebe alle Probleme, die bei der Prüfung des Entitätsfilters über den Listen angezeigt werden. Grenze eine zu weit gefasste oder dynamische Dashboardregel ein oder triff eine ausdrückliche Entscheidung und akzeptiere die Warnung.
7. Steht auf der Schaltfläche neben **Dashboard jetzt scannen** die Aufschrift **Regelsatz anwenden** oder **Automatische Aktualisierungen aktivieren**, wähle sie aus und bestätige. Steht dort **Abonnement aktuell**, ist der Filter bereits aktiv.

<a id="if-a-card-stops-updating"></a>

### Wenn sich eine Karte nicht mehr aktualisiert

Lass den Filter eingeschaltet. Suche im Tab **Entitäten** nach der Entität der Karte und setze sie auf **Fixiert**. Fehlt dieser Tab, [fixiere sie in Panel Assistant](#if-panel-assistant-manages-the-filter).

Um wieder alle Entitäten zu empfangen, schalte auf der Seite **Konfiguration** die **Entitätsfilterung** aus, sofern die Einstellung angezeigt wird, und lade das Dashboard neu. Wenn Panel Assistant 1.1 den Filter verwaltet, fixiere stattdessen die fehlende Entität.

Wenn die Listen nicht mehr zum Dashboard passen, [setze die gelernten Daten zurück](/de/manage/built-in-renderer/#reset-learned-data). Dabei werden auch deine Fixierungen gelöscht.

<a id="if-panel-assistant-manages-the-filter"></a>

### Wenn Panel Assistant den Filter verwaltet

Dafür benötigst du Panel Assistant 1.1 und die Panel-App in Version 1.1. Panel Assistant übernimmt die Verwaltung erst, wenn **Entitätsfilterung** eingeschaltet ist. Der Tab **Entitäten** und die Einstellung **Entitätsfilterung** auf dem Panel selbst verschwinden dann.

1. Wenn die **Entitätsfilterung** auf der Seite **Konfiguration** des Panels noch als ausgeschaltet angezeigt wird, schalte sie ein.
2. Öffne in der Seitenleiste von Home Assistant **Panel Assistant**, dann **Alle Panels → Entitätsfilter** und wähle das Dashboard aus.
3. Wenn sich eine Karte nicht mehr aktualisiert, fixiere dort ihre Entität. Die Änderung wird an alle Panels übertragen, die dieses Dashboard nutzen. Das kann einige Minuten dauern.

<a id="2-lighten-the-dashboard"></a>

## 2. Das Dashboard vereinfachen

- Teile ein überladenes Dashboard in übersichtliche Ansichten auf und entferne Karten, die das Panel nie benötigt.
- Bevorzuge integrierte Karten gegenüber benutzerdefinierten Karten, die ständig Animationen anzeigen oder viel JavaScript ausführen.
- Teste Kamera- und Diagrammkarten einzeln. Sie können auch bei funktionierendem Filter langsam sein.
- Vereinfache jede Ansicht, die deutlich langsamer ist als die übrigen. **Dashboard neu laden** auf der Geräteseite des Panels hilft vorübergehend.

<a id="3-slow-down-noisy-entities"></a>

## 3. Häufige Entitätsaktualisierungen reduzieren

Der Filter verringert nicht die Aktualisierungsrate der auf deinem Dashboard angezeigten Entitäten. Leistungsmesser, Bluetooth-Abstandssensoren und Vorlagen mit schnell wechselnden Werten können sich sehr häufig aktualisieren.

Senke die Aktualisierungsrate, soweit die Integration es erlaubt. Nutze ESPHome-Throttle- und Delta-Filter, Zigbee-Meldeintervalle, `scan_interval` oder seltenere Vorlagenaktualisierungen. Prüfe vor weiteren Änderungen, ob deine Automatisierungen und Verlaufsansichten noch funktionieren.

<a id="4-match-the-dashboard-to-the-hardware"></a>

## 4. Das Dashboard an die Hardware anpassen

PX30- und RK3566-Panels können ein auf das Wesentliche beschränktes Dashboard gut ausführen, haben aber meist nur 2 GB RAM. Vermeide große Kamerastreams, komplexe Animationen und sehr große Verlaufsdiagramme. Die [Hardwareseiten](/de/hardware/) vergleichen die unterstützten Panels.

<a id="find-what-is-still-slow"></a>

## Herausfinden, was noch langsam ist

Wähle **Besuchen** und öffne dann in der Panel-App den Tab **Dashboard**. Nutze vor und nach jeder Änderung dieselbe Dashboardansicht etwa gleich lange. Vergleiche anschließend die Messwerte.

Verwende immer **Besuchen**, sobald Panel Assistant 1.1 das Panel verwaltet. Unter der eigenen Adresse des Panels zeigen die ersten drei Einträge unten nur dann Livewerte an, wenn **REST API** eingeschaltet ist.

- **Reaktionsfähigkeit des Dashboards**: Ladezeit, unerwartete Neuladungen und Verzögerung beim Tippen, sofern WebView-Messwerte verfügbar sind.
- **Home Assistant-Zustandsdatenstrom**: Aktualisierungen pro Sekunde und Anzahl der Entitäten. Hier können auch bis zu drei Entitäten mit dem meisten Datenverkehr angezeigt werden.
- **Leistung** und **Top-Prozesse**: CPU, RAM, Temperatur und die aktivsten Prozesse, soweit verfügbar.
- **Kamerastream**, auf einem Panel, das eine Kamera bereitstellt: Zuschauer, Bitrate und Bildrate.

Bei einer separaten Dashboard-App kann die Panel-App die Verzögerung beim Tippen nicht messen. Sie zeigt die CPU-Auslastung des Renderers und die Android-Darstellungswerte nur mit Root-Zugriff oder dem Hilfsprogramm an.

Beim integrierten Renderer zeigt **Vermutliche Ursache** unter **Reaktionsfähigkeit des Dashboards** an, welche Ursache besonders wahrscheinlich ist und wie sicher diese Einschätzung ist, sofern sich eine Ursache klar abzeichnet.

| Was du beobachtest                                                                                                         | Vermutliche Ursache                                                  |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Verzögerte Reaktion auf Tippen oder ruckelndes Scrollen bei vielen Aktualisierungen pro Sekunde                            | Ein großer Entitätenstrom, manchmal zusätzlich aufwendige Karten     |
| Verzögerte Reaktion auf Tippen oder ruckelndes Scrollen bei wenigen Aktualisierungen                                       | Aufwendige Karten                                                    |
| Eine Ansicht ist deutlich langsamer als die anderen                                                                        | Aufwendige Karten, Kameras oder Verlaufsdiagramme                    |
| Die Ansicht wird leer oder der Renderer lädt sie immer wieder neu                                                          | WebView-Speichermangel oder Rendererfehler                           |
| Entitäten aktualisieren sich nicht mehr, dann kommen viele Aktualisierungen auf einmal                                     | Eine unterbrochene Verbindung oder ein überforderter Renderer        |
| Ein NSPanel Pro mit Originalfirmware wird etwa zehn Stunden nach dem Start langsam und `guard_process.sh` nutzt einen Kern | [Der Zigbee-Watchdog-Fehler](#nspanel-pro-check-the-zigbee-watchdog) |

Wenn sich die Messwerte wegen eines überlasteten Dashboards nicht mehr ändern, [miss von einem Computer aus](/de/reference/development-environment/#measuring-dashboard-performance-from-a-computer). Bleibt die Ursache unklar, kopiere den **Diagnosebericht** (`/diag`) von der Karte **Funktionen** in einen Fehlerbericht.

<a id="nspanel-pro-check-the-zigbee-watchdog"></a>

## NSPanel Pro: Zigbee-Watchdog prüfen

Ältere Originalfirmware des Sonoff NSPanel Pro kann einen Fehler im Herstellerskript `guard_process.sh` enthalten. Achte bei einem ansonsten untätigen Panel auf diese Anzeichen:

- `guard_process.sh` lastet einen CPU-Kern dauerhaft zu fast 100 % aus. Der Speicherbedarf des Prozesses steigt weit über den normalen Wert von etwa 9 MB.
- `zgateway` fehlt oder erholt sich nicht mehr. Dadurch ist Zigbee nicht verfügbar.
- Ein Neustart hilft, doch die Last kehrt ungefähr zehn Stunden später zurück.

Das fehlerhafte Skript führt alle fünf Sekunden `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` aus.

Eine [Community-Untersuchung](https://github.com/panel-assistant/android/issues/34) bestätigte den Fehler auf einem NSPanel Pro 120 mit Originalfirmware 3.8.0.

Andere Firmwareversionen von 1.x bis 3.x könnten betroffen sein. Das ist jedoch nicht bestätigt. Bei Prüfungen der Firmware 4.0.12 und 4.6.0 fand die Community den Fehler nicht.

Der [Zigbee-Zustandssensor](/de/hardware/panels/sonoff/#zigbee-gateway) des Panels warnt vor genau dieser Zeile.

:::caution
Wer den Fehler gemeldet hat, beschreibt im verlinkten Fehlerbericht eine Umgehungslösung, bei der das Herstellerskript mit Root-Zugriff und ADB geändert wird. Das Projekt hat sie nicht unabhängig geprüft. Wende sie nur an, wenn diese Zeile im Skript exakt so und nur einmal vorkommt.
:::

Wenn du das Skript reparierst:

1. Prüfe zuerst, ob die Sicherung vorhanden und nicht leer ist. Entspricht der Treffer nicht deinen Erwartungen, brich vor jeder Änderung ab.
2. Behalte Eigentümer, Modus und SELinux-Metadaten der Datei bei.
3. Mache die Änderung rückgängig, wenn der Neustart oder die Prüfung fehlschlägt.
4. Hänge `/vendor` wieder schreibgeschützt ein.
5. Prüfe `zgateway` und seine Verfügbarkeit in Home Assistant.

Ein Firmware-Update, das `/vendor` neu schreibt, entfernt die Reparatur. Der Fehler kehrt nur zurück, wenn die neue Firmware die Zeile weiterhin enthält.

<a id="remote-webview-debugging"></a>

## WebView-Ferndebugging

Verwende die Karte **WebView-Ferndebugging** nur, um den Seitenquellcode zu untersuchen. Das Netzwerk-Relay benötigt Root. Drücke bei beiden Dashboard-Varianten auf der Karte **Stopp**, wenn du fertig bist.

Aktiviere bei einer separaten Dashboard-App zuerst deren eigene Einstellung für das WebView-Ferndebugging und starte dann das Dashboard neu.

Beim integrierten Renderer benötigt das Relay **Netzwerk-ADB**. Solange diese Einstellung eingeschaltet ist, kann möglicherweise jeder in deinem Netzwerk das Panel steuern.

1. Schalte auf der Seite **Konfiguration** des Panels **Netzwerk-ADB** ein. Du findest diese erweiterte Einstellung unter **System**.
2. Starte das Panel neu.
3. Schalte **Netzwerk-ADB** wieder aus, wenn du fertig bist.
