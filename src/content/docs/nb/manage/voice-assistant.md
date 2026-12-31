---
title: Taleassistent
description: Slå på panelets taleassistent for Assist i Home Assistant, velg aktiveringsord og Assist-kjeder og løs vanlige problemer.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Et panel med mikrofon kan ta imot talekommandoer for [Assist](https://www.home-assistant.io/voice_control/) i Home Assistant og lese opp svarene.

<a id="turn-it-on"></a>

## Slå på taleassistenten

Du trenger en Assist-kjede med både tale-til-tekst og tekst-til-tale. Home Assistant kaller en kjede for en assistent, og assistenten som opprettes for deg, kan mangle begge deler. Følg [Home Assistants dokumentasjon for Assist](https://www.home-assistant.io/voice_control/) for å legge dem til.

1. Velg **Besøk** på enhetssiden for panelet i Home Assistant, og åpne deretter **Konfigurer**.
2. Slå på **Taleassistent** på kortet **Stemme**. Den kan allerede være på etter en ny installasjon.
3. Velg aktiveringsord:
   - **Hvis kortet Stemme viser Endre i Alle paneler**, åpner du **Alle paneler → Innstillinger** i sidefeltet i Panel Assistant. Merk av for aktiveringsordene på kortet **Taleassistent**.
   - **Ellers** merker du av for dem under **Aktiveringsord** på panelets **Stemme**-kort.
4. Utvid de avanserte innstillingene på det aktuelle kortet for å gi et aktiveringsord en egen Assist-kjede, for eksempel for et annet språk. På panelets **Stemme**-kort bruker du **Assist-kjeder for aktiveringsord**.

Hvis bryteren **Taleassistent** mangler, melder ikke panelet at det har mikrofon. Panelets [maskinvareside](/nb/hardware/) kan ha informasjon om mikrofonen og høyttaleren.

Slå av **Taleassistent** for å få panelet til å slutte å lytte etter et aktiveringsord. Andre funksjoner, for eksempel kameraets romlyd, kan fremdeles bruke mikrofonen.

Bruk [**Demp mikrofonen**](#settings) for å stoppe all lytting (Panel Assistant 1.1 med panelapp 1.1). Med panelapp 1.0 slår du av **Taleassistent** og, hvis valget vises, **Kamera** på siden **Konfigurer**.

<a id="wake-words-and-pipelines"></a>

## Aktiveringsord og Assist-kjeder

Panelet leveres med **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** og **Alexa**. Du kan bruke flere samtidig eller legge til og [finjustere](/nb/manage/custom-wake-words/#testing-and-tuning) [egendefinerte aktiveringsord](/nb/manage/custom-wake-words/). Et aktiveringsord bruker Home Assistants foretrukne Assist-kjede med mindre du velger en annen.

- **Panel Assistant 1.1 med panelapp 1.1:** Paneler med mikrofon deler én liste over aktiveringsord og Assist-kjeder. Listen inneholder i utgangspunktet ordene disse panelene allerede bruker, så et panel kan begynne å lytte etter et nytt ord. Når listen er opprettet, kan du ikke lenger endre aktiveringsord i Assist-entitetens innstillinger.
- **Panelapp 1.0:** Hvert panel har egne aktiveringsord og Assist-kjeder på siden Konfigurer.
- **Panel Assistant 1.0:** Du kan også endre aktiveringsord, men ikke Assist-kjedene deres, under **Innstillinger > Taleassistenter**.

Panelet gjenkjenner aktiveringsordene lokalt. Mens taleassistenten venter på et aktiveringsord, sender den ingen lyd til Home Assistant.

Etter aktivering sender panelet lyd til du er ferdig med kommandoen. Hvis [**Lagre lydklipp før aktivering**](#wake-clips) er på, sender panelet også de 3 sekundene med lyd før aktiveringen.

Fra og med 1.1.0-rc2 får også **Neste generasjons tale** i Home Assistant Labs panelet til å sende disse 3 sekundene. Si da aktiveringsordet og kommandoen i ett, for panelet spiller ikke av noen aktiveringslyd.

Oppfølgingsspørsmål, samtaler som startes av en automasjon, og Assist-knappen på dashbordet krever ikke aktiveringsord. Opptak på dashbordet og kameraets romlyd kan også bruke mikrofonen.

<a id="during-a-conversation"></a>

## Under en samtale

Panelet spiller av en kort lyd og viser en bølge på skjermen når det hører et aktiveringsord. Skjermkantene pulserer i en farge som viser hvilken Assist-kjede som er i bruk. Hvis samtaleagenten stiller et oppfølgingsspørsmål, lytter panelet igjen uten at du må gjenta aktiveringsordet. Et fast oransje lys langs skjermkantene betyr at en fellesmelding spilles av, eller at det ringer på panelet.

I Panel Assistant 1.1 skrus lyden ned eller helt av på mediespillere som spiller av noe i panelets område. Lyden gjenopprettes etterpå. Hvis du vil slå av denne funksjonen, åpner du trinnet **Stemme** i panelets innstillinger i Home Assistant. Slå av **Senk lyden på andre mediespillere i området mens panelet lytter**.

Hvis to enheter melder det samme aktiveringsordet med høyst to sekunders mellomrom, svarer bare én av dem, selv om de er i forskjellige områder. Blant paneler i samme område med panelappen 1.1.0-rc2 svarer det som hørte aktiveringsordet best.

Gi enhetene ulike aktiveringsord for å velge hvilken som svarer. Hvis de deler listen under **Alle paneler**, slår du av **Taleassistent** på enheten som ikke skal svare.

<a id="announcements-and-starting-a-conversation"></a>

## Kunngjøringer og start av en samtale

Disse handlingene krever at **Taleassistent** er på:

- **`assist_satellite.announce`** leser opp en melding, eventuelt med en kort lyd først.
- **`assist_satellite.start_conversation`** leser opp et spørsmål eller en beskjed og lytter deretter etter svaret. Samtaleagenten må støtte dette. Den innebygde samtaleagenten i Home Assistant gjør ikke det.

Hvis panelet mangler mikrofon eller taleassistenten er av, kan du bruke [tekst-til-tale](/nb/manage/text-to-speech/#use-a-text-to-speech-voice).

Fra og med 1.1.0-rc2 kan du bruke kortet **Panel Assistant Fellesmelding** til å sende fellesmeldinger til panelene eller ringe dem. På en telefon eller datamaskin må du åpne Home Assistant via HTTPS for å gjøre dette, også hjemme. Panelets eget dashbord trenger ikke HTTPS.

<a id="the-dashboards-own-assist-button"></a>

## Dashbordets egen Assist-knapp

Fra panelapp 1.1 kan Home Assistants egen Assist-knapp starte taleassistenten på panelet over HTTP eller HTTPS. **Taleassistent** må være på, og mikrofonen må kunne brukes. Ellers åpner Home Assistant sin egen Assist-dialog. Hvis mikrofonen er dempet, sier panelet at det ikke kan lytte.

Fra panelapp 1.1 kan en side på dashbordet ta opp lyd hvis Home Assistant lastes over HTTPS. Lytting etter aktiveringsordet settes på pause mens en side tar opp lyd. Slå av **Mikrofon for dashbordet** under Konfigurer → Dashbord for å stoppe opptak på dashbordet.

<a id="settings"></a>

## Innstillinger

Utvid de avanserte innstillingene på kortet **Stemme** for å se disse valgene:

- **Følsomhet for aktivering:** Lav, Normal eller Høy. Med Høy reagerer panelet lettere, men også oftere ved en feil.
- **Mikrofonforsterkning (dB):** Øk verdien hvis panelet oppfatter aktiveringsordet, men misforstår kommandoer fra den andre siden av rommet.
- **Lydkilde:** Behold **Talegjenkjenning** med mindre du har fått beskjed om å velge en annen verdi.

Panel Assistant 1.1 og panelapp 1.1 legger til disse innstillingene på kortet Stemme:

- **Demp mikrofonen:** Stopper all lytting på panelet, inkludert aktiveringsord, Assist, kameraets romlyd og sider på dashbordet. Valget finnes også som bryter på panelets enhet i Home Assistant.
- **Støysensor for rommet** (av som standard): Sensoren Støynivå i rommet viser støynivået i desibel over panelets eget nivå i et stille rom. Ingen lyd tas opp eller sendes. Sensoren bruker mikrofonen selv når taleassistenten er av.
- **Adaptivt talevolum** (av som standard): Spiller av svar og kunngjøringer på lavere volum i et stille rom. Dette krever at støysensoren for rommet er på. **Adaptivt volum i et stille rom (%)** angir det lavere volumet. Standardverdien er 70 % av panelets volum.

<a id="wake-clips"></a>

## Lydklipp før aktivering

Med **Lagre lydklipp før aktivering** kan du høre hva panelet reagerte på. Funksjonen sender Home Assistant de 3 sekundene med lyd før hver aktivering som starter en samtale.

Funksjonen krever Panel Assistant 1.1 og panelapp 1.1. Den vises bare mens panelet er koblet til Panel Assistant.

1. Utvid de avanserte innstillingene på kortet **Stemme** på selve panelet eller på siden Konfigurer for panelet i Panel Assistant.
2. Velg å lagre klipp i 1 time, 1 dag eller 7 dager. Deretter stopper innsamlingen automatisk.
3. Spill av, last ned eller slett klippene på siden Konfigurer i Panel Assistant.

Home Assistant sletter hvert klipp omtrent 30 dager etter at det ble mottatt. Klippene inngår ikke i sikkerhetskopier av Home Assistant.

<a id="troubleshooting"></a>

## Feilsøking

**Panelet reagerer aldri.** Sjekk at **Taleassistent** er på, og at det er merket av for aktiveringsordet ditt. Sett deretter [**Følsomhet for aktivering**](#settings) til Høy.

**Panelet reagerer, men forstår ikke kommandoen eller viser «Fikk ikke med meg det».** Sjekk at Assist-kjeden for aktiveringsordet har både tale-til-tekst og tekst-til-tale. Øk deretter [**Mikrofonforsterkning (dB)**](#settings) litt.

**Assist-entiteten er utilgjengelig eller deaktivert.** Sjekk at panelet er koblet til Home Assistant, og at **Taleassistent** er på. Panel Assistant deaktiverer entiteten når et tilkoblet, kompatibelt panel melder at taleassistenten er av.
