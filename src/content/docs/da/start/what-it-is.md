---
title: Sådan fungerer det
description: Hvad Panel Assistant installerer på panelet, hvad der bliver i Home Assistant, og hvorfor hele løsningen kan have åben kildekode.
---

Panel Assistant består af to dele. Den ene ligger i Home Assistant, og det er den, du ser og bruger. Den anden kører på hvert panel og gør panelet hurtigt.

<a id="in-home-assistant-the-integration"></a>

## Integrationen i Home Assistant

Integrationen er den del, du installerer fra Marketplace. Her tilføjer du paneler, og hvert panel vises som en enhed med sin egen status og diagnostik. Administratorer kan vælge et panel i sidepanelet Panel Assistant og bruge panelets eget webinterface direkte i Home Assistant.

Integrationen står også for installationen. Angiv det nye panels adresse, eller slut panelet til din bærbare computer. Installationsprogrammet undersøger, hvad der allerede er på panelet, installerer og starter panelappen og opretter først derefter enheden. <span lang="en">If a panel is already running the app, it adopts it instead.</span>

<a id="on-the-panel-the-app"></a>

## Appen på panelet

Et vægpanel er en lille Android-computer. At de fleste føles langsomme, skyldes den software, de blev leveret med. Panel Assistant erstatter de centrale dele af den software med sin egen app, som gør tre ting.

- **Viser dit betjeningspanel.** Appen indlæser selv dit eksisterende betjeningspanel i Home Assistant. Når entitetsfiltrering er slået til, lærer den, hvilke entiteter betjeningspanelet bruger, og beder Home Assistant om netop dem. På et billigt panel står det for det meste af forskellen mellem træg og hurtig respons.
- **Styrer panelets hardware.** Appen styrer direkte skærmen, lysstyrken og dvaletilstanden samt lysdioder, knapper, relæer, nærheds- og lyssensorer og andet udstyr, som modellen har. Funktionerne vises i Home Assistant som entiteter på panelets enhed. En hardwareprofil beskriver hver model i almindelig tekst. Du kan læse, redigere og validere profilen i panelets webinterface uden udviklingsværktøjer. Et kompatibelt Android-panel med ARM-processor, som projektet endnu ikke kender, starter med den forsigtige profil Generic. Den giver adgang til betjeningspanelet og de sensorer samt den styring af lysstyrke, lyd og navigation, som Android kan tilbyde. Flere funktioner bliver tilgængelige, efterhånden som profilen bliver udbygget. Når panelappen kører, kontrollerer den hver erklæret funktion, før den bruges. Manglende funktioner vises som låst med en forklaring. Hvis en profil fejler ved start, vender appen tilbage til den seneste profil, der virkede.
- **Fungerer som en dedikeret enhed.** Appen erstatter producentens app som panelets startskærm, giver paneler uden fysiske knapper navigation på skærmen, har sin egen statusside på dit netværk og <span lang="en">recovers on its own when something goes wrong, so a panel can be fitted once and left alone.</span>

Appen hedder ha-paneld. Navnet stammer fra dengang, appen var en baggrundstjeneste, som andre programmer til betjeningspaneler var afhængige af. Siden er den vokset til hele den del af Panel Assistant, der kører på panelet. Du vil se navnet i referencedokumentationen og på panelets egen statusside. Det er værd at kende, så du genkender det. Du behøver aldrig skrive navnet eller tænke over det for at bruge Panel Assistant.

<a id="why-it-can-be-open-source"></a>

## Derfor kan kildekoden være åben

De fleste panelproducenter leverer hardwaresupport i form af lukkede biblioteker, som kun producentens egen app må bruge. ha-paneld styrer hardwaren direkte gennem sine egne, modelspecifikke profiler. Det arbejde er grunden til, at projektet overhovedet understøtter panelernes hardware. Hele løsningen kan derfor også distribueres gratis. Den indeholder ingen kode fra producenterne, så projektet kan være gratis og have åben kildekode under tilladende licenser på tværs af panelmærker.

Af samme grund er hardwareunderstøttelse det område, hvor projektet har mest brug for hjælp. Hver rapport fra et panel gør den næste profil bedre, også når noget ikke fungerer. Se [Vælg et panel](/da/install/supported-panels/) for at finde ud af, hvad der understøttes i dag.

<a id="where-the-pieces-live"></a>

## Her ligger delene

| Del                    | Hvad det er                                                                                                         | Hvor du finder den                                                                  |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Panel Assistant        | Integrationen i Home Assistant med installationsprogram og enheder, <span lang="en">and the all-panels page.</span> | [panel-assistant/ha-integration](https://github.com/panel-assistant/ha-integration) |
| ha-paneld              | Appen på panelet med betjeningspanel, hardwarestyring, startskærm og statusside.                                    | [panel-assistant/android](https://github.com/panel-assistant/android)               |
| Hardwareprofiler       | De modelspecifikke beskrivelser af panelets udstyr, og hvordan appen skal styre det.                                | [Hardwaredokumentation](/da/hardware/)                                              |
| Referencedokumentation | En nærmere beskrivelse af API'et, hardwareprofilerne og sikkerhedsmodellen.                                         | [Opslagsværk](/da/reference/api/)                                                   |

<a id="what-it-is-not"></a>

## Anvendelsesområde

Panel Assistant er lavet til dedikerede vægpaneler. Det kan køre på tablets og telefoner, men enheder med batteri skal have et strømkabel. Løsningen er designet til et panel med fast strømforsyning, som sættes op én gang og derefter lades i fred. Appens opgave er at vise de betjeningspaneler, du allerede har. De oprettes uden for appen. Projektet udvikles stadig med det mål at understøtte al panelhardware og administrere hvert panel uden manuel indgriben.
