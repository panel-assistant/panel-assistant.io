---
title: Stemmeassistent
description: Brug panelets mikrofon som stemmeassistent for Assist i Home Assistant. Vælg aktiveringsord og Assist-pipelines, afspil meddelelser, og løs problemer.
---

Et panel med mikrofon kan fungere som stemmeassistent for [Assist](https://www.home-assistant.io/voice_control/) i Home Assistant. Panelet lytter efter et aktiveringsord, sender din kommando til Home Assistant og afspiller svaret i panelets højttaler. Du skal ikke tilføje en separat enhed. Stemmeassistenten er entiteten `assist_satellite.<panel>` på panelets eksisterende enhed i Home Assistant, og lyden sendes via den forbindelse, panelet allerede bruger.

:::note
Kortet **Stemme** vises, når enhedsprofilen angiver, at der er en mikrofon, eller når Android melder om en indbygget mikrofon på et panel, hvor profilen ikke angiver det. En mikrofon, der endnu ikke er verificeret, skal bestå panelets optagekontrol, før panelet begynder at lytte. Hvis profilen udtrykkeligt angiver, at der ikke er nogen mikrofon, vises kortet ikke.
:::

<a id="turn-it-on"></a>

## Slå stemmeassistenten til

På en ny installation er stemmeassistenten slået til som standard, når panelets enhedsprofil angiver en mikrofon. Allerede gemte indstillinger bevares. På andre paneler, hvor kortet **Stemme** vises, skal du selv slå **Stemmeassistent** til. Slå den fra, hvis panelet ikke skal lytte efter et aktiveringsord.

1. Vælg **Besøg** på panelets enhedsside i Home Assistant, og åbn derefter **Konfigurér** (f.eks. på `http://<panel>:8888/` med standardporten).
2. Slå **Stemmeassistent** til på kortet **Stemme**.
3. Markér hvert ord, panelet skal lytte efter, under **Aktiveringsord**.
4. Vælg, hvilken Assist-pipeline hvert markeret ord skal bruge, under **Pipelines til aktiveringsord**.

I panelapp 1.0.7 vises de engelske navne <span lang="en">**Configure**, **Voice**, **Voice assistant**, **Wake words**, **Wake word pipelines**</span>.

Når stemmeassistenten er slået fra, frigiver den sin adgang til mikrofonen. Når et tilsluttet, kompatibelt panel melder, at stemmeassistenten er slået fra, deaktiverer Panel Assistant-integrationen panelets Assist-entitet i Home Assistant. Andre aktive funktioner kan stadig bruge mikrofonen, f.eks. kameraets rumlyd.

<a id="wake-words-and-pipelines"></a>

## Aktiveringsord og pipelines

Panelet leveres med fire aktiveringsord, **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** og **Alexa**. Flere ord kan være aktive samtidig, og hvert ord kan bruge sin egen Assist-pipeline. Det gør det muligt at svare på forskellige sprog eller bruge forskellige samtaleagenter. Hvis du lader et ord stå på standardvalget, bruger det den pipeline, Home Assistant til enhver tid foretrækker. Sletter du en tildelt pipeline, bruger ordet også den foretrukne pipeline.

Du kan også ændre de aktive aktiveringsord i Home Assistant. Assist-entitetens egne indstillinger under **Indstillinger → Stemmeassistenter** eller på panelets enhedsside viser den samme liste og gemmer ændringerne på panelet. På panelets side **Konfigurér** vælger du, hvilken pipeline hvert ord bruger.

Panelet genkender selv aktiveringsordene lokalt. Det sender først lyd til Home Assistant, når det har hørt et aktiveringsord, og kun mens tale-til-tekst stadig modtager din kommando. Overførslen stopper, så snart Home Assistant melder, at kommandoen er afsluttet. Undtagelsen er **Gem lydklip før aktivering**. Mens funktionen er slået til, sender panelet også de 3 sekunders lyd før hver aktivering, der starter en samtale, så du kan høre, hvad panelet reagerede på ([Lydklip før aktivering](#lydklip-før-aktivering)).

Vil du bruge et andet aktiveringsord, kan du se [egne aktiveringsord](/da/manage/custom-wake-words/).

<a id="what-the-panel-shows"></a>

## Det viser panelet

Når panelet hører et aktiveringsord, afspiller det en kort lyd og viser en bølge på skærmen. Mens det lytter, behandler kommandoen eller svarer, pulserer skærmens kanter blidt i en bestemt farve. Farven viser, hvilken pipeline der svarer. Panel Assistant tildeler en farve til en pipeline, første gang et panel bruger den, og beholder tildelingen. Derfor ser den samme pipeline ens ud på alle paneler i hjemmet. Det kræver ingen opsætning.

Hvis pipelinens samtaleagent stiller et opfølgende spørgsmål, begynder panelet selv at lytte igen, uden at du skal gentage aktiveringsordet.

I Panel Assistant 1.1 kan panelet begynde at læse svaret op, så snart den første lyd kommer, når Home Assistant streamer svaret. Stiller agenten et opfølgende spørgsmål, lytter panelet igen, når svaret er læst færdigt.

<a id="announcements-and-starting-a-conversation"></a>

## Meddelelser og start af en samtale

Når stemmeassistenten er slået til, kan en automatisering eller et script bruge `assist_satellite.announce` til at afspille en oplæst meddelelse på panelet, eventuelt med en kort lyd først. `assist_satellite.start_conversation` læser et spørgsmål eller en besked op og lytter derefter til svaret. Home Assistant tillader kun den handling med en samtaleagent, der selv kan starte en samtale. Den indbyggede Home Assistant-agent har ikke den funktion. Begge handlinger kræver, at stemmeassistenten er slået til. På paneler uden mikrofon, eller når stemmeassistenten er slået fra, kan du bruge panelets medieafspiller med en valgfri stemme til tekst til tale. Se [Tekst til tale](/da/manage/text-to-speech/#use-a-text-to-speech-voice).

## Andre afspillere i rummet

I Panel Assistant 1.1 findes indstillingen **Dæmp andre afspillere i området, mens panelet lytter**. Den findes på trinnet **Stemme** i panelets indstillinger i Home Assistant og er slået til som standard. Medieafspillere fra alle integrationer, der spiller i panelets område, får lydstyrken sænket eller lyden slået fra under samtalen. Bagefter gendannes lyden. Kun panelet, der reagerer på aktiveringsordet og overtager samtalen, dæmper de andre afspillere.

<a id="several-assistants-in-one-room"></a>

## Flere assistenter i samme rum

Hvis to enheder rapporterer det samme aktiveringsord til Assist på samme Home Assistant-instans med højst to sekunders mellemrum, ignorerer Assist den anden rapport. Det gælder også, hvis enhederne er i forskellige områder. Giv dem forskellige aktiveringsord for at vælge, hvilken enhed der svarer.

<a id="the-dashboards-own-assist-button"></a>

## Betjeningspanelets egen Assist-knap

Fra panelapp 1.1 kan Home Assistants egen Assist-knap starte panelets stemmeassistent via HTTP eller HTTPS, hvis **Stemmeassistent** er slået til, og mikrofonen virker. Hvis panelet ikke tilbyder indbygget Assist, åbner Home Assistant sin egen Assist-dialog.

Optagelse i browseren kræver, at Home Assistant indlæses via HTTPS. Kun sider med samme weboprindelse som Home Assistant kan bruge mikrofonen. Andre websteder kan ikke optage, selv når de er indlejret i betjeningspanelet. Mens en side optager, sættes registrering af aktiveringsord på pause. Den fortsætter, når optagelsen slutter.

Slå **Kontrolpanelets mikrofon** fra under **Konfigurér → Betjeningspanel** for at stoppe optagelse i browseren. Indstillingen styrer kun optagelse i browseren.

<a id="settings"></a>

## Indstillinger

Ud over listen over aktiveringsord har kortet **Stemme** nogle indstillinger, du kan justere.

- **Følsomhed for aktiveringsord:** Lav, Normal eller Høj. Høj sænker modellens tærskel, så panelet lettere reagerer, men også oftere kan reagere på et forkert signal. Lav kræver et tydeligere match.
- **Mikrofonforstærkning (dB):** forstærker kun den lyd, der sendes til Home Assistant til transskription. Den lyd, der analyseres for aktiveringsordet, forstærkes ikke. Skru op, hvis panelet registrerer aktiveringsordet, men har svært ved at opfange eller forstå kommandoer fra den anden ende af rummet.
- **Lydkilde:** den lydkilde i Android, der bruges til at optage mikrofonen. Behold standarden (`voice_recognition`), medmindre du er blevet bedt om at vælge noget andet.

I panelapp 1.0.7 hedder indstillingerne <span lang="en">**Wake sensitivity**, **Microphone gain (dB)**, **Audio source**</span>, og følsomhedsværdierne hedder <span lang="en">**Low**, **Normal**, **High**</span>.

Panel Assistant 1.1 og panelapp 1.1 føjer disse indstillinger til kortet **Stemme**:

- **Slå mikrofonen fra** stopper al lytning på panelet, herunder aktiveringsord, Assist, kameraets rumlyd og sider i betjeningspanelet. Et igangværende opkald på betjeningspanelet, f.eks. via et samtaleanlægskort, forbliver forbundet, men sender kun stilhed. Android kan derfor stadig vise, at mikrofonen er i brug. Indstillingen er også en kontakt på panelets enhed i Home Assistant, så en automatisering kan slå mikrofonen fra. På paneler med Androids egen mikrofonafbryder fungerer den separat.
- **Sensor til støjniveau i rummet** er slået fra som standard. Den rapporterer støjen til Home Assistant via sensoren **Støjniveau i rummet** i decibel over panelets eget niveau i et stille rum. Kun tallet forlader panelet. Funktionen optager eller sender ingen lyd. Hvis stemmeassistenten er slået fra, aktiverer denne indstilling mikrofonen udelukkende til målingen.
- **Adaptiv lydstyrke for stemmesvar** er slået fra som standard. Den bruger støjmålingen til at afspille svar og meddelelser ved lavere lydstyrke i stille rum og op til panelets lydstyrke i støjende rum. Den kræver, at sensoren til støjniveau i rummet er slået til. Musik og andre medier afspilles stadig ved panelets lydstyrke. **Adaptiv lydstyrke i et stille rum (%)** angiver den lavere lydstyrke. Standardværdien er 40 % af panelets lydstyrke.

## Lydklip før aktivering

**Gem lydklip før aktivering** gemmer de 3 sekunders lyd før hver aktivering, der starter en samtale, og sender klippet til Home Assistant. Du kan høre, hvad panelet reagerede på, f.eks. ved en fejlaktivering, eller når du [træner et aktiveringsord](/da/manage/custom-wake-words/#testing-and-tuning). Funktionen kræver Panel Assistant 1.1 og panelapp 1.1 og er kun tilgængelig, mens panelet er forbundet med Panel Assistant.

På kortet **Stemme** angiver du et sluttidspunkt for indsamlingen ved at vælge 1 time, 1 dag eller 7 dage. Indsamlingen stopper automatisk, når perioden udløber. Home Assistant sletter hvert klip 30 dage efter optagelsen. Klippene indgår ikke i Home Assistants sikkerhedskopier. På panelets side **Konfigurér** i Panel Assistant kan du afspille eller slette hvert klip og hente eller slette alle klip på én gang. Hvert klip viser aktiveringsordet, dets score, og om det blev fulgt af en kommando. Kun panelets ejer kan slå funktionen til. Hverken Panel Assistant, profiler eller importerede indstillinger kan aktivere den.

<a id="troubleshooting"></a>

## Fejlfinding

**Panelet reagerer aldrig.** Kontrollér, at **Stemmeassistent** er slået til, og at det ord, du siger, er markeret under **Aktiveringsord**. Prøv at sætte **Følsomhed for aktiveringsord** til **Høj**, og tal fra det sted, hvor du normalt bruger panelet, frem for lige ved mikrofonen.

**Panelet reagerer, men forstår ikke kommandoen.** Skru lidt op for **Mikrofonforstærkning (dB)**, og prøv igen. Det påvirker kun den lyd, der sendes til transskription, og gør derfor ikke i sig selv panelet mere følsomt over for aktiveringsordet. Hvis du træner dit eget aktiveringsord, kan du se resultatet for næsten-træffere i panelets log. Scoren viser, hvor tæt genkendelsen var på tærsklen. Se [egne aktiveringsord](/da/manage/custom-wake-words/#testing-and-tuning).

**Assist-entiteten er utilgængelig eller deaktiveret.** Kontrollér, at panelet er tilsluttet Home Assistant, og at **Stemmeassistent** er slået til. Når både panelappen og integrationen er på version 1.0.0 eller nyere, kan du genaktivere Assist-entiteten i Home Assistant og dermed slå stemmeassistenten til på et tilsluttet, kompatibelt panel. Det virker, hvis integrationen deaktiverede entiteten, fordi stemmeassistenten var slået fra. Du kan også slå **Stemmeassistent** til på panelets side **Konfigurér**, hvis indstillingen vises.
