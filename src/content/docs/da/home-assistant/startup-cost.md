---
title: Tidsforbrug ved opstart
description: Hvor meget Panel Assistant forlænger opstarten af Home Assistant, hvordan tiden holdes nede, og hvordan den blev målt.
---

Home Assistant venter på, at alle integrationer er færdige med at konfigurere sig, før den melder, at den er startet. Her kan du se, hvor meget af ventetiden der skyldes Panel Assistant, målt for Panel Assistant 1.1, og hvad der holder tiden nede.

<a id="what-it-costs"></a>

## Så lang tid tager det

| Paneler | Alle paneler svarer | Panelerne er slukkede | Panelerne accepterer forbindelsen, men svarer aldrig |
| ------- | ------------------- | --------------------- | ---------------------------------------------------- |
| 1       | 0,3 s               | 0,1 s                 | 2,6 s (11,7 s i 1.0)                                 |
| 10      | 0,3 s               | 0,1 s                 | 2,6 s (11,7 s i 1.0)                                 |
| 30      | 0,4 s               | 0,2 s                 | 2,6 s (11,7 s i 1.0)                                 |

Hvert tal viser den samlede konfigurationstid for Panel Assistant, som Home Assistant rapporterede, angivet som medianen af tre opstarter af en ny installation. Omkring 0,14 s går til fælles arbejde, der udføres én gang uanset antallet af paneler. Resten afhænger af det langsomste panel, fordi panelerne konfigureres parallelt. For paneler, der svarer, går næsten hele den resterende tid med at vente på panelets eget svar. Flere paneler gør derfor næsten ingen forskel. Med 30 paneler tog konfigurationen 0,06 s længere end med ét panel.

I de samme målinger blokerede Panel Assistants eget arbejde aldrig Home Assistants hændelsesløkke i mere end 0,03 s ad gangen under konfigurationen. Andre integrationer, der starter samtidig, behøver derfor ikke at vente.

På en stor Home Assistant-installation i drift med omkring 200 integrationer og ti paneler rapporterede Home Assistant 8,3 s for en udviklingsudgave af Panel Assistant 1.1 fra før dette arbejde. Under den opstart var et af panelerne selv ved at genstarte. I løbet af en uge med 29 genstarter overskred Panel Assistant Home Assistants advarselsgrænse på 10 sekunder én gang.

<a id="how-it-is-kept-down"></a>

## Sådan holdes tiden nede

- **Panelerne aflæses parallelt.** Den første aflæsning af hvert panels driftstilstand og opdateringsstatus foregår samtidig for alle paneler. De to aflæsninger for hvert enkelt panel kører også parallelt.
- **Et panel, der ikke svarer, kan ikke holde opstarten tilbage.** Konfigurationen venter højst 2,5 s på panelets første svar. Det er cirka dobbelt så længe som den længste tid, der blev målt ved en første aflæsning fra en Home Assistant-vært til et fysisk panel. I 1.0 forsinkede et panel, der accepterede forbindelsen uden nogensinde at svare, Home Assistants opstart med 11,7 s. Aflæsningen fortsætter i baggrunden, og panelets entiteter opdateres, så snart panelet svarer.
- **Et tilsluttet panel vises aldrig som utilgængeligt.** Et panel, der opretter forbindelse til Home Assistant, mens den første aflæsning stadig venter på svar, vises straks som tilsluttet.
- **Søgning efter nye versioner forsinker ikke opstarten.** Søgningen kører i baggrunden uden for konfigurationen.
- **En test sikrer, at det bliver ved sådan.** Panel Assistants testpakke konfigurerer 30 paneler. Testen fejler, hvis et panel, der aldrig svarer, holder konfigurationen tilbage, eller hvis konfigurationstiden når Home Assistants egen grænse på 10 sekunder for en advarsel om langsom konfiguration. Testen dækker både paneler, der svarer, og paneler, der aldrig svarer.

Hver gang Home Assistant starter, skriver Panel Assistant én linje i loggen på niveauet info med sin egen konfigurationstid, antallet af paneler, det langsomste panel og hvor mange der ikke havde svaret inden for ventetiden. Home Assistant skjuler som standard linjer på niveauet info. Tilføj følgende i `configuration.yaml` for at se linjen.

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

<a id="how-it-was-measured"></a>

## Sådan blev tiden målt

- **Produktionsmiljø, kun læsning.** Målingerne brugte Home Assistants egne konfigurationstider, aflæst via dets WebSocket-API (`integration/setup_info`), kerneloggen fra 29 genstarter på en uge og svartiden for den lokale API på hvert panel, målt tre gange fra Home Assistant-værten.
- **Udviklingsmiljø.** En ny installation af Home Assistant med samme Home Assistant-version som testpakken blev startet med 1, 10 og 30 konfigurationsposter for Panel Assistant, tre gange for hvert antal. Simulerede paneler på samme maskine svarede efter den svartid, der var målt fra produktionsværten, afviste forbindelsen (et slukket panel) eller accepterede den uden nogensinde at svare (et panel, der var gået i stå). En lille hjælpeintegration registrerede faserne i Panel Assistants konfiguration, forsinkelserne i hændelsesløkken og hver anmodning, de simulerede paneler modtog. En kørsel med fejlfinding registrerede alle tilbagekald i hændelsesløkken, der tog mere end 0,02 s.
- **Import af kode.** Det tager cirka 0,45 s at indlæse Panel Assistants kode. Størstedelen af tiden går til det bibliotek til lydstreaming, som stemmefunktionerne bruger. Home Assistant indlæser biblioteket i en arbejdstråd uden for hændelsesløkken. Indlæsningen sker stadig under konfigurationen. Home Assistant accepterer panelforbindelser, inden opstarten er færdig. Et panel, der opretter forbindelse, inden stemmeserveren er klar, får ingen stemmestreaming via den forbindelse.
