---
title: Forskning og interoperabilitet
description: Panel Assistant har til formål at holde velfungerende hardware sikkert i brug og give producenter et alternativ til selv at udvikle understøttelse af Home Assistant.
sourceCommit: f48cae37b1569e09b02fb20336a54a662dfcbac6
---

Panel Assistant har til formål at holde velfungerende hardware sikkert i brug og give producenter et alternativ til selv at udvikle understøttelse af Home Assistant.

Mange vægpaneler sælges til én producents tjeneste og mister deres anvendelse, når tjenesten lukker, eller producenten opgiver produktet. Hardwaren fungerer stadig. Hvis panelet ikke kan bruges til noget andet, ender det som affald. Med Panel Assistant kan ejeren i stedet bruge panelet til sit eget Home Assistant-dashboard.

Målet på længere sigt er en fælles løsning. Enhver producent skal kunne tage én åben integration i brug, så panelet fungerer med Home Assistant, uden at producenten selv skal skrive eller vedligeholde kode. Projektet bruger enkle tekstprofiler til at beskrive enheden og give ejeren rimelig adgang til den hardware, vedkommende har betalt for. Koden er åben, profilerne kan læses, og ejeren kan se, hvad panelet kan.

**Vores principper**

- **Ejerens egen hardware.** Arbejdet gælder enheder, som operatøren ejer eller udtrykkeligt har tilladelse til at ændre. Det må ikke bruges til at få adgang til andres enheder eller konti.
- **Respekt for producentens valg og køberens rimelige forventninger.** Vi respekterer producentens sikkerhedsbeslutninger. Hvis en politik fjerner en funktion, som slutbrugeren i god tro har betalt for og med rimelighed kunne forvente at bruge, bør ejeren dog kunne genvinde funktionen på sin egen hardware. Det tydeligste eksempel er et produkt, som producenten har opgivet.
- **Sikkerhed først.** Sikkerhed har forrang for nye funktioner. Genbrug af en enhed bør gøre den sikrere. Vores mål er at yde bedre beskyttelse end ældre firmware ved at holde projektet opdateret og åbent, når firmwaren ikke længere opdateres. Appen og integrationen vedligeholdes og får rettelser. Adgangen til hver sensor, der kan sende personlige eller følsomme oplysninger ud af enheden, begrænses, så en profil kun giver adgang til det, dashboardet har brug for. På en vægmonteret enhed udgør mikrofonerne den mest umiddelbare risiko og får derfor opmærksomhed først, derefter kameraerne. Vi udviser samme tilbageholdenhed med alle sensorer, der kan sende private oplysninger eller gøre personer identificerbare. Hver udgivelse skal efter vores egen målestok give bedre beskyttelse end den hidtidige løsning.
- **Åben dokumentation.** Metoder, profiler, resultater og begrænsninger offentliggøres. Ingen metoder holdes hemmelige. Åbenhed gør det muligt for ejerne at træffe et informeret valg og for producenter og fællesskabet at gennemgå vores arbejde.
- **Kun konstruktiv brug.** Projektet er til lovlig interoperabilitet, reparation, bevaring og undervisning. Det må ikke bruges til at opnå uautoriseret adgang, omgå beskyttelse på hardware, du ikke ejer, eller distribuere producentens nøgler eller loginoplysninger.

Panel Assistant er open source under Apache 2.0-licensen. Bidrag er velkomne.
