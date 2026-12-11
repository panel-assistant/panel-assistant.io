---
title: Slik fungerer det
description: Hva Panel Assistant legger på panelet, hva som blir værende i Home Assistant, og hvorfor hele løsningen kan ha åpen kildekode.
---

Panel Assistant består av to deler. Den ene kjører i Home Assistant og er den du ser og bruker. Den andre kjører på hvert panel og gjør panelet raskt.

<a id="in-home-assistant-the-integration"></a>

## Integrasjonen i Home Assistant

Du installerer integrasjonen fra Marketplace. I integrasjonen legger du til paneler, og hvert panel vises som en egen enhet med status og diagnostikk. Administratorer kan velge et panel i sidepanelet til Panel Assistant og bruke panelets eget nettgrensesnitt inne i Home Assistant.

Integrasjonen er også installasjonsprogrammet. Oppgi adressen til et nytt panel eller koble panelet til den bærbare datamaskinen din. Installasjonsprogrammet sjekker hva som allerede finnes på panelet, installerer og starter panelappen, og oppretter først deretter enheten. <span lang="en">If a panel is already running the app, it adopts it instead.</span>

<a id="on-the-panel-the-app"></a>

## Appen på panelet

Et veggpanel er en liten Android-datamaskin. Grunnen til at de fleste veggpaneler føles trege, er programvaren som fulgte med. Panel Assistant erstatter den delen av programvaren som betyr mest, med sin egen app. Appen har tre oppgaver.

- **Viser dashbordet ditt.** Appen laster selv inn Home Assistant-dashbordet du allerede har. Når entitetsfilteret er aktivert, lærer appen hvilke entiteter dashbordet bruker, og ber Home Assistant bare om dem. På et rimelig panel er dette det som i hovedsak avgjør om dashbordet hakker eller går jevnt.
- **Styrer maskinvaren på panelet.** Appen styrer skjermen, lysstyrken, hvilemodusen, LED-lys, knapper, reléer, lys- og nærhetssensorer og annen maskinvare modellen har. Appen styrer maskinvaren direkte, og funksjonene vises som entiteter på panelets enhet i Home Assistant. Hver modell beskrives i en maskinvareprofil i ren tekst. Du kan lese, redigere og validere profilen i nettleseren på panelet uten utviklerverktøy. Et kompatibelt ARM-panel med Android som prosjektet ikke kjenner fra før, starter med den forsiktige Generic-profilen. Den gir dashbord, sensorer, lysstyrke, lyd og navigasjon som Android-enheter kan tilby. De øvrige funksjonene blir tilgjengelige etter hvert som profilen fylles ut. Panelet sjekker hver funksjon som er oppgitt i profilen før den tas i bruk. Mangler en funksjon, vises den som låst med en forklaring. Hvis en profil feiler ved oppstart, går panelet tilbake til den siste profilen som fungerte.
- **Fungerer som et eget apparat.** Appen tar over for produsentens startprogram, gir paneler uten knapper navigasjon på skjermen, gjør sin egen statusside tilgjengelig på nettverket ditt, og <span lang="en">recovers on its own when something goes wrong, so a panel can be fitted once and left alone.</span>

Appen heter ha-paneld. Før var den et hjelpeprogram som kjørte i bakgrunnen for annen dashbordprogramvare. Siden har den vokst til å dekke hele delen av produktet som kjører på panelet. Du møter navnet i referansedokumentasjonen og på panelets egen statusside. Det er greit å kjenne igjen navnet, selv om du aldri trenger å skrive det inn eller tenke på det for å bruke Panel Assistant.

<a id="why-it-can-be-open-source"></a>

## Hvorfor kildekoden kan være åpen

De fleste panelprodusenter leverer maskinvarestøtten som lukkede biblioteker som bare produsentens egen app får bruke. ha-paneld bruker ikke disse bibliotekene. Appen styrer maskinvaren direkte via egne profiler for hver modell. Det har krevd mye arbeid, og det er grunnen til at prosjektet i det hele tatt kan støtte maskinvaren. Det gjør også at hele løsningen kan deles gratis. Koden inneholder ingen kode fra produsentene, så løsningen kan være gratis og ha åpen kildekode med tillatende lisenser, uansett panelmerke.

Av samme grunn er det med maskinvarestøtten prosjektet trenger mest hjelp. Hver rapport om et panel, enten det fungerer eller ikke, gjør den neste profilen bedre. Se [Velg et panel](/nb/install/supported-panels/) for å finne ut hvilke paneler som støttes i dag.

<a id="where-the-pieces-live"></a>

## Hvor du finner hver del

| Del                    | Hva det er                                                                                                              | Hvor                                                                                |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Panel Assistant        | Home Assistant-integrasjonen omfatter installasjonsprogrammet, enhetene <span lang="en">and the all-panels page.</span> | [panel-assistant/ha-integration](https://github.com/panel-assistant/ha-integration) |
| ha-paneld              | Appen på panelet håndterer dashbordet, maskinvaren, startprogrammet og statussiden.                                     | [panel-assistant/android](https://github.com/panel-assistant/android)               |
| Maskinvareprofiler     | Beskrivelser per modell som forteller appen hvilken maskinvare panelet har, og hvordan den skal styres.                 | [Maskinvarereferanse](/nb/hardware/)                                                |
| Referansedokumentasjon | Detaljer om API-et, maskinvareprofilene og sikkerhetsmodellen.                                                          | [Referanse](/nb/reference/api/)                                                     |

<a id="what-it-is-not"></a>

## Hva løsningen ikke er

Panel Assistant er laget for dedikerte veggpaneler. Det kan kjøre på nettbrett og telefoner, men også enheter med batteri må ha en strømkabel. Løsningen forutsetter et panel som er koblet til strømnettet, settes opp én gang og kan stå i fred. Den viser dashbordene du allerede har, og brukes ikke til å lage nye. Prosjektet er fortsatt under utvikling. Målet er å støtte all panelmaskinvare og å kunne drifte hvert panel uten manuelle inngrep.
