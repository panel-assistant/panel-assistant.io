---
title: Zusätzliche Startzeit
description: Wie viel Zeit Panel Assistant beim Start von Home Assistant beansprucht, wie diese Zeit kurz gehalten wird und wie sie gemessen wurde.
sourceCommit: ec50b43619228092bc96b7b7df20595761b2a78c
---

Home Assistant wartet, bis alle Integrationen ihre Einrichtung abgeschlossen haben, bevor es den Start als abgeschlossen meldet. Die Messungen auf dieser Seite zeigen, welcher Teil dieser Wartezeit auf Panel Assistant 1.1 entfällt und wie er kurz gehalten wird.

## Wie viel Zeit hinzukommt

| Panels | Alle Panels antworten | Ausgeschaltete Panels | Panels, die eine Verbindung annehmen und nie antworten |
| ------ | --------------------- | --------------------- | ------------------------------------------------------ |
| 1      | 0.3 s                 | 0.1 s                 | 2.6 s (11.7 s in 1.0)                                  |
| 10     | 0.3 s                 | 0.1 s                 | 2.6 s (11.7 s in 1.0)                                  |
| 30     | 0.4 s                 | 0.2 s                 | 2.6 s (11.7 s in 1.0)                                  |

Jeder Wert ist die von Home Assistant gemeldete gesamte Einrichtungszeit von Panel Assistant, als Median aus drei Starts einer neuen Installation. Rund 0,14 s entfallen auf gemeinsame Arbeit, die unabhängig von der Zahl der Panels nur einmal anfällt. Den Rest bestimmt das langsamste Panel, weil die Panels parallel eingerichtet werden. Wenn die Panels antworten, entfällt fast die gesamte übrige Zeit auf die Antwortzeit des Panels selbst. Zusätzliche Panels erhöhen die Wartezeit daher kaum. Mit 30 Panels dauerte die Einrichtung 0,06 s länger als mit einem.

In denselben Messungen blockierte keiner der eigenen Arbeitsschritte von Panel Assistant die Ereignisschleife von Home Assistant während der Einrichtung länger als 0,03 s am Stück. Andere Integrationen, die gleichzeitig starten, müssen deshalb nicht warten.

In einer großen produktiven Home-Assistant-Installation mit etwa 200 Integrationen und zehn Panels meldete Home Assistant 8,3 s für einen Entwicklungsbuild von Panel Assistant 1.1 aus der Zeit vor diesen Änderungen. Bei diesem Start wurde gerade eines der Panels neu gestartet. Bei 29 Neustarts in einer Woche überschritt Panel Assistant einmal die Warnschwelle von Home Assistant bei 10 Sekunden.

## Wie die Startzeit kurz bleibt

- **Die Panels werden parallel abgefragt.** Die ersten Abfragen des Betriebszustands und des Update-Status laufen parallel zu denen aller anderen Panels. Auch die beiden Abfragen eines einzelnen Panels laufen gleichzeitig.
- **Ein Panel ohne Antwort kann den Start nicht aufhalten.** Die Einrichtung wartet höchstens 2,5 s auf die erste Antwort eines Panels. Das ist ungefähr das Doppelte der längsten gemessenen Wartezeit auf eine erste Antwort eines realen Panels vom Home-Assistant-Host aus. In 1.0 verzögerte ein Panel, das die Verbindung annahm und nie antwortete, den Start von Home Assistant um 11,7 s. Die Abfrage läuft im Hintergrund weiter. Sobald das Panel antwortet, werden seine Entitäten aktualisiert.
- **Ein verbundenes Panel wird nie als nicht verfügbar angezeigt.** Stellt ein Panel seine Verbindung zu Home Assistant her, während die erste Abfrage noch auf eine Antwort wartet, erscheint es sofort als verbunden.
- **Die Suche nach neuen Versionen verzögert den Start nicht.** Sie läuft im Hintergrund außerhalb der Einrichtung.
- **Ein Test sichert dieses Verhalten ab.** Die Testsuite von Panel Assistant richtet 30 Panels ein. Der Test schlägt fehl, wenn ein Panel ohne Antwort die Einrichtung aufhält oder wenn die Einrichtung die Home-Assistant-Warnschwelle für eine langsame Einrichtung von 10 Sekunden erreicht. Das gilt sowohl für antwortende Panels als auch für Panels, die nie antworten.

Bei jedem Start von Home Assistant schreibt Panel Assistant eine Zeile mit der Stufe info ins Protokoll. Sie enthält die eigene Einrichtungszeit, die Anzahl der Panels, das langsamste Panel und die Anzahl der Panels, die innerhalb der Wartezeit nicht geantwortet haben. Home Assistant blendet Zeilen dieser Stufe standardmäßig aus. Um die Zeile zu sehen, füge diesen Eintrag zu `configuration.yaml` hinzu.

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

## Wie gemessen wurde

- **Produktivsystem, nur lesend.** Die Messung erfasste die von Home Assistant ermittelten Einrichtungszeiten über dessen WebSocket-API (`integration/setup_info`), das Core-Protokoll von 29 Neustarts über eine Woche und die Antwortzeit der lokalen API jedes Panels bei drei Abfragen vom Home-Assistant-Host aus.
- **Entwicklungsumgebung.** Eine frische Home-Assistant-Installation mit derselben Home-Assistant-Version wie die Testsuite wurde mit 1, 10 und 30 Panel-Assistant-Einträgen jeweils dreimal gestartet. Die simulierten Panels liefen auf demselben Rechner. Sie antworteten entweder nach der vom Produktivhost aus gemessenen Wartezeit, lehnten die Verbindung ab (ausgeschaltetes Panel) oder nahmen sie an und antworteten nie (hängendes Panel). Eine kleine zusätzliche Integration zeichnete die Einrichtungsphasen von Panel Assistant, die Verzögerungen der Ereignisschleife und jede Anfrage an die simulierten Panels auf. Ein Lauf im Debug-Modus meldete jeden Callback der Ereignisschleife, der länger als 0,02 s dauerte.
- **Importe.** Das Laden des Panel-Assistant-Codes dauert etwa 0,45 s. Den größten Teil beansprucht die Audiostreaming-Bibliothek für die Sprachfunktionen. Home Assistant lädt den Code in einem separaten Worker-Thread, sodass die Ereignisschleife frei bleibt. Der Ladevorgang findet weiterhin während der Einrichtung statt. Home Assistant nimmt schon vor dem Abschluss des Starts Panelverbindungen an. Verbindet sich ein Panel, bevor der Sprachserver bereitsteht, steht für diese Verbindung kein Sprachstreaming zur Verfügung.
