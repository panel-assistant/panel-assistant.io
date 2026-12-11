---
title: Tidsbruk ved oppstart
description: Hvor mye Panel Assistant forlenger oppstarten av Home Assistant, hvordan tidsbruken holdes nede, og hvordan den ble målt.
---

Home Assistant venter til alle integrasjonene er ferdige med oppsettet før det melder at det har startet. Her kan du se hvor mye av ventetiden som skyldes Panel Assistant, målt for Panel Assistant 1.1, og hva som holder tidsbruken nede.

<a id="what-it-costs"></a>

## Så lang tid tar det

| Paneler | Alle panelene svarer | Panelene er slått av | Panelene godtar tilkoblingen, men svarer aldri |
| ------- | -------------------- | -------------------- | ---------------------------------------------- |
| 1       | 0,3 s                | 0,1 s                | 2,6 s (11,7 s i 1.0)                           |
| 10      | 0,3 s                | 0,1 s                | 2,6 s (11,7 s i 1.0)                           |
| 30      | 0,4 s                | 0,2 s                | 2,6 s (11,7 s i 1.0)                           |

Hvert tall viser den samlede oppsettstiden for Panel Assistant som Home Assistant rapporterte, oppgitt som medianen av tre oppstarter av en ny installasjon. Omtrent 0,14 s går til felles arbeid som gjøres én gang uansett hvor mange paneler det er. Resten av tiden avgjøres av det tregeste panelet, fordi panelene settes opp parallelt. For paneler som svarer, går nesten hele den gjenværende tiden med til å vente på panelets eget svar. Flere paneler har derfor nesten ingenting å si. Med 30 paneler tok det 0,06 s lenger enn med ett.

I de samme målingene blokkerte Panel Assistants eget arbeid aldri hendelsesløkken til Home Assistant i mer enn 0,03 s om gangen under oppsettet. Andre integrasjoner som starter samtidig, slipper derfor å vente.

På en stor Home Assistant-installasjon i produksjon med omtrent 200 integrasjoner og ti paneler rapporterte Home Assistant 8,3 s for en utviklingsversjon av Panel Assistant 1.1 fra før dette arbeidet. Under den oppstarten holdt et av panelene selv på å starte på nytt. I løpet av en uke med 29 omstarter passerte Panel Assistant varslingsgrensen til Home Assistant på 10 sekunder én gang.

<a id="how-it-is-kept-down"></a>

## Slik holdes tidsbruken nede

- **Panelene leses av parallelt.** Første avlesning av driftstilstanden og oppdateringsstatusen til hvert panel skjer samtidig for alle panelene. De to avlesningene for hvert panel kjøres også parallelt.
- **Et panel som ikke svarer, kan ikke stanse oppstarten.** Oppsettet venter maksimalt 2,5 s på panelets første svar. Det er omtrent dobbelt så lenge som den lengste målte svartiden for en første avlesning fra en Home Assistant-vert til et fysisk panel. I 1.0 forsinket et panel som godtok tilkoblingen uten noen gang å svare, oppstarten av Home Assistant med 11,7 s. Avlesningen fortsetter i bakgrunnen, og panelets entiteter oppdateres så snart panelet svarer.
- **Et tilkoblet panel vises aldri som utilgjengelig.** Et panel som kobler seg til Home Assistant mens den første avlesningen fortsatt venter på svar, vises straks som tilkoblet.
- **Søk etter nye versjoner forsinker ikke oppstarten.** Søket kjøres i bakgrunnen utenom oppsettet.
- **En test sikrer at det fortsetter slik.** Testpakken til Panel Assistant setter opp 30 paneler. Testen mislykkes hvis et panel som aldri svarer, hindrer oppsettet i å fullføre, eller hvis oppsettet når Home Assistants egen grense på 10 sekunder for varsel om tregt oppsett. Testen dekker både paneler som svarer, og paneler som aldri svarer.

Hver gang Home Assistant starter, skriver Panel Assistant én linje i loggen på nivået info med sin egen oppsettstid, antall paneler, det tregeste panelet og hvor mange som ikke svarte innen ventetiden. Home Assistant skjuler linjer på nivået info som standard. Legg til dette i `configuration.yaml` for å se linjen.

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

<a id="how-it-was-measured"></a>

## Slik ble det målt

- **Produksjonsmiljø, kun lesing.** Målingene brukte Home Assistants egne oppsettstider, lest via WebSocket-API-et (`integration/setup_info`), kjerneloggen fra 29 omstarter i løpet av en uke og svartiden til hvert panels lokale API, målt tre ganger fra Home Assistant-verten.
- **Utviklingsmiljø.** En ny installasjon av Home Assistant med samme Home Assistant-versjon som testpakken ble startet med 1, 10 og 30 konfigurasjonsoppføringer for Panel Assistant, tre ganger for hvert antall. Simulerte paneler på samme maskin svarte etter svartiden som var målt fra produksjonsverten, avviste tilkoblingen (et panel som var slått av) eller godtok den uten noen gang å svare (et panel som hadde hengt seg). En liten hjelpeintegrasjon registrerte fasene i oppsettet av Panel Assistant, forsinkelsene i hendelsesløkken og hver forespørsel de simulerte panelene mottok. En kjøring med feilsøking rapporterte hvert tilbakekall i hendelsesløkken som tok mer enn 0,02 s.
- **Import av kode.** Det tar omtrent 0,45 s å laste koden til Panel Assistant. Mesteparten av tiden går til å laste biblioteket for lydstrømming som stemmefunksjonene bruker. Home Assistant laster biblioteket på en arbeidstråd utenfor hendelsesløkken. Innlastingen skjer fortsatt under oppsettet. Home Assistant godtar paneltilkoblinger før oppstarten er ferdig. Et panel som kobler seg til før stemmeserveren er klar, får ingen stemmestrømming på den tilkoblingen.
