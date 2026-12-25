---
title: Tidsforbrug ved opstart
description: Hvor meget Panel Assistant forlænger opstarten af Home Assistant, og hvordan du ser tidsforbruget på dit eget system.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

I test, hvor alle paneler svarede, brugte Panel Assistant 1.1 0,3 til 0,4 s under opstarten af Home Assistant. Et panel, der er gået i stå, kan forsinke opstarten med cirka 2,6 s eller 11,7 s i version 1.0. Flere paneler gør næsten ingen forskel.

<a id="see-your-own-setup-time"></a>

## Se opstartstiden på dit eget system

Det kræver Panel Assistant 1.1. Tilføj følgende i `configuration.yaml`:

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

Genstart Home Assistant. Åbn **Indstillinger → System → Logfiler**, og vælg **Vis rå logfiler** i menuen. Linjen med `Panel Assistant set up in` viser:

- Panel Assistants egen opstartstid
- antallet af paneler
- det langsomste panels opstartstid
- hvor mange paneler der ikke havde svaret i tide

<a id="what-it-costs"></a>

## Så lang tid tager det

| Paneler | Alle paneler svarer | Panelerne er tændt, men appen kører ikke | Panelerne er gået i stå |
| ------- | ------------------- | ---------------------------------------- | ----------------------- |
| 1       | 0,3 s               | 0,1 s                                    | 2,6 s                   |
| 10      | 0,3 s               | 0,1 s                                    | 2,6 s                   |
| 30      | 0,4 s               | 0,2 s                                    | 2,6 s                   |

Tallene gælder for Panel Assistant 1.1 med simulerede paneler. Hvert tal er medianen af tre opstarter af en ny installation af Home Assistant.

Der blev ikke målt på slukkede paneler. Forvent en ventetid på op til 2,5 s som ved et panel, der er gået i stå.

En stor Home Assistant-installation med omkring 200 integrationer og ti paneler rapporterede 8,3 s, mens et panel var ved at genstarte. Det var en udviklingsudgave af 1.1 fra før arbejdet med at forkorte opstartstiden.

<a id="when-a-panel-does-not-answer"></a>

## Når et panel ikke svarer

Panel Assistant 1.1 venter højst 2,5 s på panelets første svar og fortsætter derefter uden det. Panelets entiteter opdateres, så snart panelet svarer.
