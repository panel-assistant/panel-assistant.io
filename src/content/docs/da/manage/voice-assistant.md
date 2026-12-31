---
title: Stemmeassistent
description: Slå panelets stemmeassistent til for Assist i Home Assistant, vælg aktiveringsord og pipelines, og løs almindelige problemer.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Et panel med mikrofon kan modtage talte kommandoer til [Assist](https://www.home-assistant.io/voice_control/) i Home Assistant og læse svarene op.

<a id="turn-it-on"></a>

## Slå stemmeassistenten til

Du skal bruge en Assist-pipeline med både tale til tekst og tekst til tale. Home Assistant kalder en pipeline for en assistent, og den assistent, der oprettes til dig, kan mangle begge dele. Følg [Home Assistants vejledning til Assist](https://www.home-assistant.io/voice_control/) for at tilføje dem.

1. Vælg **Besøg** på panelets enhedsside i Home Assistant, og åbn derefter **Konfigurér**.
2. Slå **Stemmeassistent** til på kortet **Stemme**. Den er muligvis allerede slået til efter en ny installation.
3. Vælg aktiveringsord:
   - **Hvis kortet Stemme viser Skift under Alle paneler**, skal du åbne **Alle paneler → Indstillinger** i sidepanelet i Panel Assistant. Markér aktiveringsordene på kortet **Stemmeassistent**.
   - **Ellers** skal du markere dem under **Aktiveringsord** på panelets kort **Stemme**.
4. Hvis du vil give et aktiveringsord sin egen pipeline, f.eks. til et andet sprog, skal du folde kortets avancerede indstillinger ud. På panelets kort **Stemme** skal du bruge **Pipelines til aktiveringsord**.

Hvis kontakten **Stemmeassistent** mangler, melder panelet ikke om nogen mikrofon. Panelets [hardwareside](/da/hardware/) har muligvis oplysninger om mikrofonen og højttaleren.

Slå **Stemmeassistent** fra, hvis panelet ikke skal lytte efter et aktiveringsord. Andre funktioner kan stadig bruge mikrofonen, f.eks. kameraets rumlyd.

Brug [**Slå mikrofonen fra**](#settings) for at stoppe al lytning (Panel Assistant 1.1 med panelapp 1.1). Med panelapp 1.0 skal du på siden **Konfigurér** slå **Stemmeassistent** fra og også **Kamera**, hvis indstillingen vises.

<a id="wake-words-and-pipelines"></a>

## Aktiveringsord og pipelines

Panelet leveres med **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** og **Alexa**. Du kan bruge flere ord samtidig eller tilføje og [finjustere](/da/manage/custom-wake-words/#testing-and-tuning) [egne aktiveringsord](/da/manage/custom-wake-words/). Et aktiveringsord bruger Home Assistants foretrukne pipeline, medmindre du vælger en anden.

- **Panel Assistant 1.1 med panelapp 1.1:** Paneler med mikrofon deler én liste over aktiveringsord og pipelines. Listen indeholder fra starten de ord, som panelerne allerede bruger, så et panel kan begynde at lytte efter et nyt ord. Når listen er oprettet, kan du ikke længere ændre aktiveringsord i Assist-entitetens indstillinger.
- **Panelapp 1.0:** Hvert panel har sine egne aktiveringsord og pipelines på siden Konfigurér.
- **Panel Assistant 1.0:** Du kan også ændre aktiveringsord under **Indstillinger > Stemmeassistenter**, men ikke deres pipelines.

Panelet genkender selv aktiveringsordene. Mens stemmeassistenten venter på et aktiveringsord, sender den ingen lyd til Home Assistant.

Efter aktivering sender panelet lyd, indtil din kommando er slut. Hvis [**Gem lydklip før aktivering**](#wake-clips) er slået til, sender panelet også de 3 sekunders lyd før aktiveringen.

Fra 1.1.0-rc2 får **Næste generation af stemmestyring** i Home Assistant Labs også panelet til at sende de 3 sekunder. Sig i så fald aktiveringsordet og kommandoen i ét stræk, da panelet ikke afspiller nogen aktiveringslyd.

Opfølgende spørgsmål, samtaler startet af en automatisering og betjeningspanelets Assist-knap kræver ikke noget aktiveringsord. Optagelse i betjeningspanelet og kameraets rumlyd kan også bruge mikrofonen.

<a id="during-a-conversation"></a>

## Under en samtale

Når panelet hører et aktiveringsord, afspiller det en kort lyd og viser en bølge på skærmen. Skærmens kanter pulserer i en farve, der viser, hvilken pipeline der bruges. Hvis agenten stiller et opfølgende spørgsmål, lytter panelet igen, uden at du skal gentage aktiveringsordet. Et konstant orange skær langs skærmens kanter betyder, at en fællesbesked afspilles, eller at et opkald ringer.

I Panel Assistant 1.1 bliver lyden på medieafspillere, der spiller i panelets område, dæmpet eller slået fra under samtalen. Bagefter gendannes lyden. Hvis du vil undgå det, skal du åbne trinnet **Stemme** i panelets indstillinger i Home Assistant. Slå **Dæmp andre afspillere i området, mens panelet lytter** fra.

Hvis to enheder rapporterer det samme aktiveringsord med højst to sekunders mellemrum, svarer kun den ene, også hvis enhederne er i forskellige områder. Blandt paneler i samme område med panelappen 1.1.0-rc2 svarer det panel, der hørte aktiveringsordet bedst.

Giv dem forskellige aktiveringsord for at vælge, hvilken enhed der svarer. Hvis de deler listen under **Alle paneler**, skal du slå **Stemmeassistent** fra på den enhed, der ikke skal svare.

<a id="announcements-and-starting-a-conversation"></a>

## Meddelelser og start af en samtale

Disse handlinger kræver, at **Stemmeassistent** er slået til:

- **`assist_satellite.announce`** læser en meddelelse op, eventuelt med en kort lyd først.
- **`assist_satellite.start_conversation`** læser et spørgsmål eller en besked op og lytter derefter til svaret. Samtaleagenten skal understøtte dette, og det gør den indbyggede agent i Home Assistant ikke.

Hvis panelet ikke har en mikrofon eller en stemmeassistent, kan du bruge [tekst til tale](/da/manage/text-to-speech/#use-a-text-to-speech-voice).

Fra 1.1.0-rc2 kan kortet **Panel Assistant Fællesbesked** sende fællesbeskeder til dine paneler eller ringe dem op. På en telefon eller computer skal du åbne Home Assistant via HTTPS for at bruge funktionen, også derhjemme. Panelets eget betjeningspanel kræver ikke HTTPS.

<a id="the-dashboards-own-assist-button"></a>

## Betjeningspanelets egen Assist-knap

Fra panelapp 1.1 kan Home Assistants egen Assist-knap starte panelets stemmeassistent via HTTP eller HTTPS. **Stemmeassistent** skal være slået til, og mikrofonen skal kunne bruges. Ellers åbner Home Assistant sin egen Assist-dialog. Hvis mikrofonen er slået fra, siger panelet, at det ikke kan lytte.

Fra panelapp 1.1 kan en side i betjeningspanelet optage lyd, hvis Home Assistant indlæses via HTTPS. Mens en side optager, sættes registrering af aktiveringsord på pause. Slå **Betjeningspanelets mikrofon** fra under Konfigurér → Betjeningspanel for at stoppe optagelse i betjeningspanelet.

<a id="settings"></a>

## Indstillinger

Fold de avancerede indstillinger på kortet **Stemme** ud for at se følgende:

- **Følsomhed for aktiveringsord:** Lav, Normal eller Høj. Med Høj reagerer panelet lettere, men også oftere ved en fejl.
- **Mikrofonforstærkning (dB):** Skru op, hvis panelet registrerer aktiveringsordet, men hører forkert, når du giver kommandoer fra den anden ende af rummet.
- **Lydkilde:** Behold **Stemmegenkendelse**, medmindre du er blevet bedt om at vælge noget andet.

Panel Assistant 1.1 og panelapp 1.1 føjer disse indstillinger til kortet Stemme:

- **Slå mikrofonen fra:** Stopper al lytning på panelet, herunder aktiveringsord, Assist, kameraets rumlyd og sider i betjeningspanelet. Indstillingen findes også som en kontakt på panelets enhed i Home Assistant.
- **Sensor til støjniveau i rummet** (slået fra som standard): Viser via sensoren Støjniveau i rummet, hvor mange decibel støjen ligger over panelets eget niveau i et stille rum. Der optages eller sendes ingen lyd. Sensoren bruger mikrofonen, selv når stemmeassistenten er slået fra.
- **Adaptiv stemmelydstyrke** (slået fra som standard): Afspiller svar og meddelelser ved lavere lydstyrke i et stille rum. Funktionen kræver, at sensoren til støjniveau i rummet er slået til. **Adaptiv lydstyrke i stille rum (%)** angiver den lavere lydstyrke. Standardværdien er 70 % af panelets lydstyrke.

<a id="wake-clips"></a>

## Lydklip før aktivering

Med **Gem lydklip før aktivering** kan du høre, hvad panelet reagerede på. Funktionen sender Home Assistant de 3 sekunders lyd før hver aktivering, der starter en samtale.

Funktionen kræver Panel Assistant 1.1 og panelapp 1.1. Den vises kun, mens panelet er forbundet med Panel Assistant.

1. Fold de avancerede indstillinger på kortet **Stemme** ud på selve panelet eller på panelets side Konfigurér i Panel Assistant.
2. Vælg at gemme klip i 1 time, 1 dag eller 7 dage. Derefter stopper indsamlingen automatisk.
3. Afspil, hent eller slet klippene på siden Konfigurér i Panel Assistant.

Home Assistant sletter hvert klip cirka 30 dage efter modtagelsen. Klippene indgår ikke i Home Assistants sikkerhedskopier.

<a id="troubleshooting"></a>

## Fejlfinding

**Panelet reagerer aldrig.** Kontrollér, at **Stemmeassistent** er slået til, og at dit aktiveringsord er markeret. Sæt derefter [**Følsomhed for aktiveringsord**](#settings) til Høj.

**Panelet reagerer, men forstår ikke kommandoen eller viser Det fik jeg ikke fat i.** Kontrollér, at aktiveringsordets pipeline har både tale til tekst og tekst til tale. Skru derefter lidt op for [**Mikrofonforstærkning (dB)**](#settings).

**Assist-entiteten er utilgængelig eller deaktiveret.** Kontrollér, at panelet er tilsluttet Home Assistant, og at **Stemmeassistent** er slået til. Panel Assistant deaktiverer entiteten, når et tilsluttet, kompatibelt panel melder, at stemmeassistenten er slået fra.
