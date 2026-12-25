---
title: Zusätzliche Startzeit
description: Wie viel Zeit Panel Assistant beim Start von Home Assistant beansprucht und wie du sie auf deinem eigenen System ablesen kannst.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

In Tests, bei denen alle Panels antworteten, beanspruchte Panel Assistant 1.1 beim Start von Home Assistant 0,3 bis 0,4 s. Ein eingefrorenes Panel kann die Einrichtung um etwa 2,6 s verzögern, in Version 1.0 um 11,7 s. Zusätzliche Panels erhöhen die Wartezeit kaum.

<a id="see-your-own-setup-time"></a>

## Deine Einrichtungszeit ablesen

Dafür brauchst du Panel Assistant 1.1. Füge diesen Eintrag zu `configuration.yaml` hinzu:

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

Starte Home Assistant neu. Öffne **Einstellungen → System → Protokolle** und wähle im Menü **Rohprotokolle anzeigen**. Die Zeile mit `Panel Assistant set up in` zeigt:

- die eigene Einrichtungszeit von Panel Assistant
- die Anzahl der Panels
- die Einrichtungszeit des langsamsten Panels
- wie viele Panels nicht rechtzeitig geantwortet haben

<a id="what-it-costs"></a>

## Wie viel Zeit hinzukommt

| Panels | Alle Panels antworten | Panels sind eingeschaltet, aber die App läuft nicht | Panels sind eingefroren |
| ------ | --------------------- | --------------------------------------------------- | ----------------------- |
| 1      | 0,3 s                 | 0,1 s                                               | 2,6 s                   |
| 10     | 0,3 s                 | 0,1 s                                               | 2,6 s                   |
| 30     | 0,4 s                 | 0,2 s                                               | 2,6 s                   |

Diese Werte stammen aus Tests mit Panel Assistant 1.1 und simulierten Panels. Jeder Wert ist der Median aus drei Starts einer neuen Home-Assistant-Installation.

Ausgeschaltete Panels wurden nicht getestet. Rechne wie bei einem eingefrorenen Panel mit einer Wartezeit von bis zu 2,5 s.

Eine große Home-Assistant-Installation mit etwa 200 Integrationen und zehn Panels meldete 8,3 s, während eines der Panels neu startete. Dabei kam ein Entwicklungsbuild von 1.1 zum Einsatz, der vor den Arbeiten zur Verkürzung der Einrichtungszeit entstand.

<a id="when-a-panel-does-not-answer"></a>

## Wenn ein Panel nicht antwortet

Panel Assistant 1.1 wartet höchstens 2,5 s auf die erste Antwort eines Panels und fährt dann ohne sie fort. Sobald das Panel antwortet, werden seine Entitäten aktualisiert.
