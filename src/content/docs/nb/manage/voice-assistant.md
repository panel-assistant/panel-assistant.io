---
title: Taleassistent
description: Bruk panelets mikrofon som taleassistent for Assist i Home Assistant. Velg aktiveringsord og Assist-kjeder, spill av kunngjøringer og løs problemer.
---

Et panel med mikrofon kan fungere som taleassistent for [Assist](https://www.home-assistant.io/voice_control/) i Home Assistant. Det lytter etter et aktiveringsord, sender kommandoen til Home Assistant og spiller av svaret i panelets høyttaler. Du trenger ingen egen enhet. Taleassistenten er entiteten `assist_satellite.<panel>` på panelets eksisterende enhet i Home Assistant, og lyden går over tilkoblingen panelet allerede bruker.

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

Når taleassistenten slås av, gir den fra seg tilgangen til mikrofonen. Når et tilkoblet, kompatibelt panel melder at taleassistenten er av, deaktiverer Panel Assistant-integrasjonen panelets Assist-entitet i Home Assistant. Andre aktive funksjoner, for eksempel kameraets romlyd, kan fremdeles bruke mikrofonen.

<a id="wake-words-and-pipelines"></a>

## Aktiveringsord og Assist-kjeder

Panelet leveres med fire aktiveringsord, **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** og **Alexa**. Du kan ha flere aktive samtidig og velge en egen Assist-kjede for hvert ord. Dermed kan ordene gi svar på ulike språk eller bruke ulike samtaleagenter. Med standardvalget bruker ordet kjeden Home Assistant til enhver tid foretrekker. Hvis du sletter en kjede du har tilordnet et ord, går ordet også tilbake til den foretrukne kjeden.

Du kan også endre aktive aktiveringsord i Home Assistant. Assist-entitetens egne innstillinger under **Innstillinger → Taleassistenter** eller på panelets enhetsside viser den samme listen og lagrer endringene på panelet. Du velger hvilken kjede hvert ord skal bruke på panelets side **Konfigurer**.

Panelet gjenkjenner aktiveringsordene lokalt. Det begynner først å sende lyd til Home Assistant når det hører et aktiveringsord, og sender bare mens tale-til-tekst mottar kommandoen din. Overføringen stopper så snart Home Assistant melder at kommandoen er ferdig. Unntaket er **Lagre lydklipp før aktivering**. Når funksjonen er på, sender panelet også de 3 sekundene med lyd før hver aktivering som starter en samtale, slik at du kan høre hva panelet reagerte på ([Lydklipp før aktivering](#lydklipp-før-aktivering)).

Vil du bruke et ord som ikke står i listen, kan du se [egendefinerte aktiveringsord](/nb/manage/custom-wake-words/).

<a id="what-the-panel-shows"></a>

## Dette viser panelet

Panelet spiller av en kort lyd og viser en bølge på skjermen når det hører et aktiveringsord. Mens det lytter, behandler kommandoen eller svarer, pulserer skjermkantene rolig i en farge. Fargen viser hvilken kjede som svarer. Panel Assistant gir en kjede en farge første gang et panel bruker den, og beholder den samme fargen. Dermed ser den samme kjeden lik ut på alle panelene i hjemmet. Du trenger ikke å konfigurere dette.

Hvis samtaleagenten stiller et oppfølgingsspørsmål, begynner panelet å lytte igjen på egen hånd, uten at du må gjenta aktiveringsordet.

I Panel Assistant 1.1 kan panelet begynne å lese opp svaret så snart den første lyden kommer, når Home Assistant strømmer det. Hvis agenten stiller et oppfølgingsspørsmål, lytter panelet igjen når svaret er ferdig.

<a id="announcements-and-starting-a-conversation"></a>

## Kunngjøringer og start av en samtale

Når taleassistenten er på, kan en automasjon eller et skript bruke `assist_satellite.announce` til å lese opp en melding på panelet, eventuelt med en kort lyd først. `assist_satellite.start_conversation` leser opp et spørsmål eller en beskjed og lytter deretter etter svaret. Home Assistant tillater bare denne handlingen med en samtaleagent som selv kan starte en samtale. Den innebygde Home Assistant-agenten har ikke denne funksjonen. Begge handlingene krever at taleassistenten er på. På paneler uten mikrofon, eller når taleassistenten er av, kan du bruke panelets mediespiller med valgfri tekst-til-tale-stemme. Se [Tekst til tale](/nb/manage/text-to-speech/#use-a-text-to-speech-voice).

## Andre mediespillere i rommet

I Panel Assistant 1.1 finner du **Senk lyden på andre mediespillere i området mens panelet lytter** på trinnet **Stemme** i panelets innstillinger i Home Assistant. Valget er på som standard. Mediespillere fra alle integrasjoner som spiller av noe i panelets område, får lyden senket eller dempet under samtalen og gjenopprettet etterpå. Bare panelet som vant aktiveringen, demper de andre mediespillerne.

<a id="several-assistants-in-one-room"></a>

## Flere assistenter i samme rom

Hvis to enheter melder det samme aktiveringsordet til Assist på samme Home Assistant-instans med høyst to sekunders mellomrom, ignorerer Assist den andre meldingen. Det gjelder også hvis enhetene er i forskjellige områder. Gi dem ulike aktiveringsord for å velge hvilken enhet som svarer.

<a id="the-dashboards-own-assist-button"></a>

## Dashbordets egen Assist-knapp

Fra panelapp 1.1 kan Home Assistants egen Assist-knapp starte taleassistenten på panelet over HTTP eller HTTPS når **Taleassistent** er slått på og mikrofonen virker. Hvis panelet ikke tilbyr innebygd Assist, åpner Home Assistant sin egen Assist-dialog.

Opptak i nettleseren krever at Home Assistant lastes over HTTPS. Bare sider med samme nettopprinnelse som Home Assistant kan bruke mikrofonen. Andre nettsteder kan ikke ta opp, heller ikke når de er bygd inn i dashbordet. Lytting etter aktiveringsordet settes på pause mens en side tar opp, og fortsetter når opptaket er ferdig.

Slå av **Mikrofon for dashbordet** under **Konfigurer → Dashbord** for å stoppe opptak i nettleseren. Innstillingen styrer bare nettleseropptak.

<a id="settings"></a>

## Innstillinger

I tillegg til listen over aktiveringsord har kortet **Stemme** noen innstillinger du kan justere.

- **Følsomhet for aktivering:** Lav, Normal eller Høy. Høy senker modellens terskel, så panelet reagerer lettere, men også oftere kan reagere på feil lyd. Lav krever et tydeligere treff.
- **Mikrofonforsterkning (dB):** forsterker bare lyden som sendes til Home Assistant for transkribering. Lyden som analyseres for å gjenkjenne aktiveringsordet, forsterkes ikke. Øk verdien hvis panelet oppfatter aktiveringsordet, men overser eller misforstår kommandoer fra den andre siden av rommet.
- **Lydkilde:** lydkilden i Android som brukes til opptak fra mikrofonen. Behold standardverdien (`voice_recognition`) med mindre du har fått beskjed om å velge en annen verdi.

I panelapp 1.0.7 heter innstillingene <span lang="en">**Wake sensitivity**, **Microphone gain (dB)**, **Audio source**</span>, og verdiene for følsomhet heter <span lang="en">**Low**, **Normal**, **High**</span>.

Panel Assistant 1.1 og panelapp 1.1 legger til disse innstillingene på kortet **Stemme**:

- **Demp mikrofonen** stopper all lytting på panelet, inkludert aktiveringsord, Assist, kameraets romlyd og sider på dashbordet. En pågående samtale på dashbordet, for eksempel via et porttelefonkort, forblir tilkoblet, men sender bare stillhet. Android kan derfor fremdeles vise at mikrofonen er i bruk. Valget finnes også som bryter på panelets enhet i Home Assistant, slik at en automatisering kan dempe mikrofonen. Androids egen mikrofondemping er separat på paneler som har den.
- **Støysensor for rommet** er av som standard. Sensoren **Støynivå i rommet** rapporterer til Home Assistant hvor høy lyden er, målt i desibel over panelets nivå i et stille rom. Bare tallet forlater panelet. Funksjonen tar ikke opp eller sender lyd. Når taleassistenten er av, aktiverer denne innstillingen mikrofonen bare for å måle støynivået.
- **Adaptivt talevolum** er av som standard. Det bruker støymålingen til å spille av svar og kunngjøringer på lavere volum i et stille rom og opptil panelets volum i et støyende rom. Dette krever at støysensoren for rommet er på. Musikk og andre medier spilles fortsatt av på panelets volum. **Adaptivt volum i et stille rom (%)** angir det lavere volumet. Standardverdien er 40 % av panelets volum.

## Lydklipp før aktivering

**Lagre lydklipp før aktivering** lagrer de 3 sekundene med lyd før hver aktivering som starter en samtale, og sender klippet til Home Assistant. Da kan du høre hva panelet reagerte på, for eksempel når det aktiveres ved en feil, eller når du [trener et aktiveringsord](/nb/manage/custom-wake-words/#testing-and-tuning). Funksjonen krever Panel Assistant 1.1 og panelapp 1.1 og er bare tilgjengelig mens panelet er koblet til Panel Assistant.

På kortet **Stemme** angir du når innsamlingen skal slutte ved å velge 1 time, 1 dag eller 7 dager. Innsamlingen stopper automatisk når perioden er over. Home Assistant sletter hvert klipp 30 dager etter opptak. Klippene inngår ikke i sikkerhetskopier av Home Assistant. På panelets side **Konfigurer** i Panel Assistant kan du spille av eller slette enkeltklipp og laste ned eller slette alle klipp. Hvert klipp viser aktiveringsordet, skåren og om det ble fulgt av en kommando. Bare panelets eier kan slå på funksjonen. Verken Panel Assistant, profiler eller importerte innstillinger kan aktivere den.

<a id="troubleshooting"></a>

## Feilsøking

**Panelet reagerer aldri.** Sjekk at **Taleassistent** er på og at ordet du sier, er valgt under **Aktiveringsord**. Prøv **Høy** under **Følsomhet for aktivering**, og snakk fra stedet der du vanligvis bruker panelet, fremfor rett ved mikrofonen.

**Panelet reagerer, men forstår ikke kommandoen.** Øk **Mikrofonforsterkning (dB)** litt og prøv igjen. Dette påvirker bare lyden som sendes til transkribering, så det gjør ikke panelet mer følsomt for aktiveringsordet. Hvis du trener ditt eget aktiveringsord, viser panelets logg også poengsummen for nesten-treff. Det viser hvor nær gjenkjenningen var terskelen. Se [egendefinerte aktiveringsord](/nb/manage/custom-wake-words/#testing-and-tuning).

**Assist-entiteten er utilgjengelig eller deaktivert.** Sjekk at panelet er koblet til Home Assistant og at **Taleassistent** er på. Når både panelappen og integrasjonen er på versjon 1.0.0 eller nyere, kan det å aktivere Assist-entiteten på nytt i Home Assistant slå på taleassistenten på et tilkoblet, kompatibelt panel. Dette virker når integrasjonen deaktiverte entiteten fordi taleassistenten var av. Du kan også slå på **Taleassistent** fra panelets side **Konfigurer** hvis valget vises.
