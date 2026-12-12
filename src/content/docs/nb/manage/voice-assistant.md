---
title: Taleassistent
description: Bruk panelets mikrofon som Assist-satellitt i Home Assistant. Velg aktiveringsord og Assist-kjeder, spill av kunngjøringer og løs problemer.
---

Et panel med mikrofon kan fungere som [Assist-satellitt](https://www.home-assistant.io/voice_control/) for Home Assistant. Det lytter etter et aktiveringsord, sender kommandoen til Home Assistant og spiller av svaret i panelets høyttaler. Du trenger ingen egen enhet. Satellitten er entiteten `assist_satellite.<panel>` på panelets eksisterende enhet i Home Assistant, og lyden går over tilkoblingen panelet allerede bruker.

:::note
Kortet **Stemme** vises når enhetsprofilen angir at panelet har mikrofon, eller når Android melder at panelet har innebygd mikrofon og profilen ikke angir noe. En uverifisert mikrofon må bestå panelets opptakskontroll før panelet begynner å lytte. Hvis profilen uttrykkelig angir at panelet mangler mikrofon, vises ikke kortet.
:::

<a id="turn-it-on"></a>

## Slå på taleassistenten

På en ny installasjon er taleassistenten på som standard når panelets enhetsprofil angir en mikrofon. Innstillinger som allerede er lagret, beholdes. På andre paneler der kortet **Stemme** vises, kan du slå på **Taleassistent** for å bruke den. Slå den av hvis du ikke vil at panelet skal lytte etter et aktiveringsord.

1. Velg **Besøk** på enhetssiden for panelet i Home Assistant, og åpne deretter **Konfigurer** (for eksempel på `http://<panel>:8888/` med standardporten).
2. Slå på **Taleassistent** på kortet **Stemme**.
3. Merk av for hvert ord panelet skal lytte etter, under **Aktiveringsord**.
4. Velg hvilken Assist-kjede hvert av de valgte ordene skal bruke, under **Assist-kjeder for aktiveringsord**.

I panelapp 1.0.7 heter disse valgene <span lang="en">**Configure**, **Voice**, **Voice assistant**, **Wake words**, **Wake word pipelines**</span>.

Når taleassistenten slås av, gir den fra seg tilgangen til mikrofonen. Når et tilkoblet, kompatibelt panel melder at taleassistenten er av, deaktiverer Panel Assistant-integrasjonen panelets Assist-satellittentitet i Home Assistant. Andre aktive funksjoner, for eksempel kameraets romlyd, kan fremdeles bruke mikrofonen.

<a id="wake-words-and-pipelines"></a>

## Aktiveringsord og Assist-kjeder

Panelet leveres med fire aktiveringsord, **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** og **Alexa**. Du kan ha flere aktive samtidig og velge en egen Assist-kjede for hvert ord. Dermed kan ordene gi svar på ulike språk eller bruke ulike samtaleagenter. Med standardvalget bruker ordet kjeden Home Assistant til enhver tid foretrekker. Hvis du sletter en kjede du har tilordnet et ord, går ordet også tilbake til den foretrukne kjeden.

Du kan også endre aktive aktiveringsord i Home Assistant. Satellittens egne innstillinger under **Innstillinger → Taleassistenter** eller på panelets enhetsside viser den samme listen og lagrer endringene på panelet. Du velger hvilken kjede hvert ord skal bruke på panelets side **Konfigurer**.

Panelet gjenkjenner aktiveringsordene lokalt. Det begynner først å sende lyd til Home Assistant når det hører et aktiveringsord, og sender bare mens tale-til-tekst mottar kommandoen din. Overføringen stopper så snart Home Assistant melder at kommandoen er ferdig.

Vil du bruke et ord som ikke står i listen, kan du se [egendefinerte aktiveringsord](/nb/manage/custom-wake-words/).

<a id="what-the-panel-shows"></a>

## Dette viser panelet

Panelet spiller av en kort lyd og viser en bølge på skjermen når det hører et aktiveringsord. Mens det lytter, behandler kommandoen eller svarer, pulserer skjermkantene rolig i en farge. Fargen viser hvilken kjede som svarer. Panel Assistant gir en kjede en farge første gang et panel bruker den, og beholder den samme fargen. Dermed ser den samme kjeden lik ut på alle panelene i hjemmet. Du trenger ikke å konfigurere dette.

Hvis samtaleagenten stiller et oppfølgingsspørsmål, begynner panelet å lytte igjen på egen hånd, uten at du må gjenta aktiveringsordet.

<a id="announcements-and-starting-a-conversation"></a>

## Kunngjøringer og start av en samtale

Når taleassistenten er på, kan en automasjon eller et skript bruke `assist_satellite.announce` til å lese opp en melding på panelet, eventuelt med en kort lyd først. `assist_satellite.start_conversation` leser opp et spørsmål eller en beskjed og lytter deretter etter svaret. Home Assistant tillater bare denne handlingen med en samtaleagent som selv kan starte en samtale. Den innebygde Home Assistant-agenten har ikke denne funksjonen. Begge handlingene krever at taleassistenten er på. Se [Tekst til tale](/nb/manage/text-to-speech/#play-an-announcement-with-the-voice-assistant-on) for et enklere REST-alternativ på paneler uten mikrofon.

<a id="several-assistants-in-one-room"></a>

## Flere assistenter i samme rom

Hvis to satellitter på samme Home Assistant-instans hører det samme aktiveringsordet med høyst to sekunders mellomrom, sørger Home Assistant for at bare én av dem svarer. Dette gjelder alle satellitter på instansen, også på tvers av områder i Home Assistant. Det gjelder dermed også et panel og en annen satellitt du allerede har. Gi enhetene forskjellige aktiveringsord hvis du vil velge hvilken som svarer i et felles rom.

<a id="the-dashboards-own-assist-button"></a>

## Dashbordets egen Assist-knapp

Fra panelapp 1.1.0 kan Home Assistants egen Assist-knapp starte taleassistenten på panelet over HTTP eller HTTPS når **Taleassistent** er slått på og mikrofonen virker. Hvis panelet ikke tilbyr innebygd Assist, åpner Home Assistant sin egen Assist-dialog.

Opptak i nettleseren krever at Home Assistant lastes over HTTPS. Bare sider med samme nettopprinnelse som Home Assistant kan bruke mikrofonen. Andre nettsteder kan ikke ta opp, heller ikke når de er bygd inn i dashbordet. Lytting etter aktiveringsordet settes på pause mens en side tar opp, og fortsetter når opptaket er ferdig.

Slå av **Mikrofon for dashbordet** under **Konfigurer → Dashbord** for å stoppe opptak i nettleseren. Innstillingen styrer bare nettleseropptak.

<a id="settings"></a>

## Innstillinger

I tillegg til listen over aktiveringsord har kortet **Stemme** noen innstillinger du kan justere.

- **Følsomhet for aktivering:** Lav, Normal eller Høy. Høy senker modellens terskel, så panelet reagerer lettere, men også oftere kan reagere på feil lyd. Lav krever et tydeligere treff.
- **Mikrofonforsterkning (dB):** forsterker bare lyden som sendes til Home Assistant for transkribering. Lyden som analyseres for å gjenkjenne aktiveringsordet, forsterkes ikke. Øk verdien hvis panelet oppfatter aktiveringsordet, men overser eller misforstår kommandoer fra den andre siden av rommet.
- **Lydkilde:** lydkilden i Android som brukes til opptak fra mikrofonen. Behold standardverdien (`voice_recognition`) med mindre du har fått beskjed om å velge en annen verdi.

I panelapp 1.0.7 heter innstillingene <span lang="en">**Wake sensitivity**, **Microphone gain (dB)**, **Audio source**</span>, og verdiene for følsomhet heter <span lang="en">**Low**, **Normal**, **High**</span>.

<a id="troubleshooting"></a>

## Feilsøking

**Panelet reagerer aldri.** Sjekk at **Taleassistent** er på og at ordet du sier, er valgt under **Aktiveringsord**. Prøv **Høy** under **Følsomhet for aktivering**, og snakk fra stedet der du vanligvis bruker panelet, fremfor rett ved mikrofonen.

**Panelet reagerer, men forstår ikke kommandoen.** Øk **Mikrofonforsterkning (dB)** litt og prøv igjen. Dette påvirker bare lyden som sendes til transkribering, så det gjør ikke panelet mer følsomt for aktiveringsordet. Hvis du trener ditt eget aktiveringsord, viser panelets logg også poengsummen for nesten-treff. Det viser hvor nær gjenkjenningen var terskelen. Se [egendefinerte aktiveringsord](/nb/manage/custom-wake-words/#testing-and-tuning).

**Satellittentiteten er utilgjengelig eller deaktivert.** Sjekk at panelet er koblet til Home Assistant og at **Taleassistent** er på. Når både panelappen og integrasjonen er på versjon 1.0.0 eller nyere, kan det å aktivere Assist-satellittentiteten på nytt i Home Assistant slå på taleassistenten på et tilkoblet, kompatibelt panel. Dette virker når integrasjonen deaktiverte entiteten fordi taleassistenten var av. Du kan også slå på **Taleassistent** fra panelets side **Konfigurer** hvis valget vises.
