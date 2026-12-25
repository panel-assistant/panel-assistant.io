---
title: Tidsbruk ved oppstart
description: Hvor mye Panel Assistant forlenger oppstarten av Home Assistant, og hvordan du kan se tidsbruken på ditt eget system.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

I tester der alle panelene svarte, brukte Panel Assistant 1.1 mellom 0,3 og 0,4 s av oppstartstiden til Home Assistant. Et panel som har hengt seg, kan forsinke oppsettet med omtrent 2,6 s, eller 11,7 s i versjon 1.0. Flere paneler har nesten ingenting å si for tidsbruken.

<a id="see-your-own-setup-time"></a>

## Se oppsettstiden på ditt eget system

Dette krever Panel Assistant 1.1. Legg til dette i `configuration.yaml`:

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

Start Home Assistant på nytt. Åpne **Innstillinger → System → Logger** og velg **Vis rålogger** i menyen. Linjen med `Panel Assistant set up in` viser:

- Panel Assistants egen oppsettstid
- antall paneler
- oppsettstiden for det tregeste panelet
- hvor mange paneler som ikke svarte i tide

<a id="what-it-costs"></a>

## Så lang tid tar det

| Paneler | Alle panelene svarer | Panelene er på, men appen kjører ikke | Panelene har hengt seg |
| ------- | -------------------- | ------------------------------------- | ---------------------- |
| 1       | 0,3 s                | 0,1 s                                 | 2,6 s                  |
| 10      | 0,3 s                | 0,1 s                                 | 2,6 s                  |
| 30      | 0,4 s                | 0,2 s                                 | 2,6 s                  |

Tallene gjelder Panel Assistant 1.1 med simulerte paneler. Hvert tall er medianen av tre oppstarter av en ny Home Assistant-installasjon.

Paneler som var slått av, ble ikke målt. Regn med en ventetid på opptil 2,5 s, som for et panel som har hengt seg.

En stor Home Assistant-installasjon med omtrent 200 integrasjoner og ti paneler rapporterte 8,3 s mens ett av panelene startet på nytt. Det var med en utviklingsversjon av 1.1 fra før arbeidet med å korte ned oppsettstiden.

<a id="when-a-panel-does-not-answer"></a>

## Når et panel ikke svarer

Panel Assistant 1.1 venter i opptil 2,5 s på panelets første svar og fortsetter deretter uten det. Panelets entiteter oppdateres så snart panelet svarer.
