---
title: Stemmeassistent
description: Brug panelets mikrofon som Assist-satellit i Home Assistant. Vælg aktiveringsord og Assist-pipelines, afspil meddelelser, og løs problemer.
---

Et panel med mikrofon kan fungere som [Assist-satellit](https://www.home-assistant.io/voice_control/) for Home Assistant. Panelet lytter efter et aktiveringsord, sender din kommando til Home Assistant og afspiller svaret i panelets højttaler. Du skal ikke tilføje en separat enhed. Satellitten er entiteten `assist_satellite.<panel>` på panelets eksisterende enhed i Home Assistant, og lyden sendes via den forbindelse, panelet allerede bruger.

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

Når stemmeassistenten er slået fra, frigiver den sin adgang til mikrofonen. Når et tilsluttet, kompatibelt panel melder, at stemmeassistenten er slået fra, deaktiverer Panel Assistant-integrationen panelets Assist-satellitentitet i Home Assistant. Andre aktive funktioner kan stadig bruge mikrofonen, f.eks. kameraets rumlyd.

<a id="wake-words-and-pipelines"></a>

## Aktiveringsord og pipelines

Panelet leveres med fire aktiveringsord, **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** og **Alexa**. Flere ord kan være aktive samtidig, og hvert ord kan bruge sin egen Assist-pipeline. Det gør det muligt at svare på forskellige sprog eller bruge forskellige samtaleagenter. Hvis du lader et ord stå på standardvalget, bruger det den pipeline, Home Assistant til enhver tid foretrækker. Sletter du en tildelt pipeline, bruger ordet også den foretrukne pipeline.

Du kan også ændre de aktive aktiveringsord i Home Assistant. Satellittens egne indstillinger under **Indstillinger → Stemmeassistenter** eller på panelets enhedsside viser den samme liste og gemmer ændringerne på panelet. På panelets side **Konfigurér** vælger du, hvilken pipeline hvert ord bruger.

Panelet genkender selv aktiveringsordene lokalt. Det sender først lyd til Home Assistant, når det har hørt et aktiveringsord, og kun mens tale-til-tekst stadig modtager din kommando. Overførslen stopper, så snart Home Assistant melder, at kommandoen er afsluttet.

Vil du bruge et andet aktiveringsord, kan du se [egne aktiveringsord](/da/manage/custom-wake-words/).

<a id="what-the-panel-shows"></a>

## Det viser panelet

Når panelet hører et aktiveringsord, afspiller det en kort lyd og viser en bølge på skærmen. Mens det lytter, behandler kommandoen eller svarer, pulserer skærmens kanter blidt i en bestemt farve. Farven viser, hvilken pipeline der svarer. Panel Assistant tildeler en farve til en pipeline, første gang et panel bruger den, og beholder tildelingen. Derfor ser den samme pipeline ens ud på alle paneler i hjemmet. Det kræver ingen opsætning.

Hvis pipelinens samtaleagent stiller et opfølgende spørgsmål, begynder panelet selv at lytte igen, uden at du skal gentage aktiveringsordet.

<a id="announcements-and-starting-a-conversation"></a>

## Meddelelser og start af en samtale

Når stemmeassistenten er slået til, kan en automatisering eller et script bruge `assist_satellite.announce` til at afspille en oplæst meddelelse på panelet, eventuelt med en kort lyd først. `assist_satellite.start_conversation` læser et spørgsmål eller en besked op og lytter derefter til svaret. Home Assistant tillader kun den handling med en samtaleagent, der selv kan starte en samtale. Den indbyggede Home Assistant-agent har ikke den funktion. Begge handlinger kræver, at stemmeassistenten er slået til. Se [Tekst til tale](/da/manage/text-to-speech/#play-an-announcement-with-the-voice-assistant-on) for et enklere REST-alternativ på paneler uden mikrofon.

<a id="several-assistants-in-one-room"></a>

## Flere assistenter i samme rum

Hvis to satellitter på samme Home Assistant-instans hører det samme aktiveringsord med højst to sekunders mellemrum, undertrykker Home Assistant det ene svar, så kun én satellit svarer. Det gælder alle satellitter på instansen, også i forskellige områder i Home Assistant. Det gælder derfor også et panel og en anden satellit, du allerede har. Giv dem forskellige aktiveringsord, hvis du vil vælge, hvilken enhed der svarer i et fælles rum.

<a id="the-dashboards-own-assist-button"></a>

## Betjeningspanelets egen Assist-knap

Fra panelapp 1.1.0 kan Home Assistants egen Assist-knap starte panelets stemmeassistent via HTTP eller HTTPS, hvis **Stemmeassistent** er slået til, og mikrofonen virker. Hvis panelet ikke tilbyder indbygget Assist, åbner Home Assistant sin egen Assist-dialog.

Optagelse i browseren kræver, at Home Assistant indlæses via HTTPS. Kun sider med samme weboprindelse som Home Assistant kan bruge mikrofonen. Andre websteder kan ikke optage, selv når de er indlejret i betjeningspanelet. Mens en side optager, sættes registrering af aktiveringsord på pause. Den fortsætter, når optagelsen slutter.

Slå **Kontrolpanelets mikrofon** fra under **Konfigurér → Betjeningspanel** for at stoppe optagelse i browseren. Indstillingen styrer kun optagelse i browseren.

<a id="settings"></a>

## Indstillinger

Ud over listen over aktiveringsord har kortet **Stemme** nogle indstillinger, du kan justere.

- **Følsomhed for aktiveringsord:** Lav, Normal eller Høj. Høj sænker modellens tærskel, så panelet lettere reagerer, men også oftere kan reagere på et forkert signal. Lav kræver et tydeligere match.
- **Mikrofonforstærkning (dB):** forstærker kun den lyd, der sendes til Home Assistant til transskription. Den lyd, der analyseres for aktiveringsordet, forstærkes ikke. Skru op, hvis panelet registrerer aktiveringsordet, men har svært ved at opfange eller forstå kommandoer fra den anden ende af rummet.
- **Lydkilde:** den lydkilde i Android, der bruges til at optage mikrofonen. Behold standarden (`voice_recognition`), medmindre du er blevet bedt om at vælge noget andet.

I panelapp 1.0.7 hedder indstillingerne <span lang="en">**Wake sensitivity**, **Microphone gain (dB)**, **Audio source**</span>, og følsomhedsværdierne hedder <span lang="en">**Low**, **Normal**, **High**</span>.

<a id="troubleshooting"></a>

## Fejlfinding

**Panelet reagerer aldrig.** Kontrollér, at **Stemmeassistent** er slået til, og at det ord, du siger, er markeret under **Aktiveringsord**. Prøv at sætte **Følsomhed for aktiveringsord** til **Høj**, og tal fra det sted, hvor du normalt bruger panelet, frem for lige ved mikrofonen.

**Panelet reagerer, men forstår ikke kommandoen.** Skru lidt op for **Mikrofonforstærkning (dB)**, og prøv igen. Det påvirker kun den lyd, der sendes til transskription, og gør derfor ikke i sig selv panelet mere følsomt over for aktiveringsordet. Hvis du træner dit eget aktiveringsord, kan du se resultatet for næsten-træffere i panelets log. Scoren viser, hvor tæt genkendelsen var på tærsklen. Se [egne aktiveringsord](/da/manage/custom-wake-words/#testing-and-tuning).

**Satellitentiteten er utilgængelig eller deaktiveret.** Kontrollér, at panelet er tilsluttet Home Assistant, og at **Stemmeassistent** er slået til. Når både panelappen og integrationen er på version 1.0.0 eller nyere, kan du genaktivere Assist-satellitentiteten i Home Assistant og dermed slå stemmeassistenten til på et tilsluttet, kompatibelt panel. Det virker, hvis integrationen deaktiverede entiteten, fordi stemmeassistenten var slået fra. Du kan også slå **Stemmeassistent** til på panelets side **Konfigurér**, hvis indstillingen vises.
