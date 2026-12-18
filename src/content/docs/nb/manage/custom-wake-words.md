---
title: Egendefinerte aktiveringsord
description: Tren en microWakeWord-modell, importer den på et panel eller via Panel Assistant, og juster gjenkjenningen.
---

De fire medfølgende aktiveringsordene er [microWakeWord](https://github.com/kahrendt/microWakeWord)-modeller. Panelets [taleassistent](/nb/manage/voice-assistant/) kan også bruke kompatible, kvantiserte microWakeWord-modeller som behandler lyd fortløpende. Her kan du se hvordan du trener modellen, skriver manifestet, importerer filene og tester resultatet.

<a id="training-a-model"></a>

## Tren en modell

microWakeWord er et selvstendig prosjekt med åpen kildekode av Kevin Ahrendt med lisensen Apache-2.0. Prosjektets [treningsnotatbok](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) viser hele prosessen og er den primære referansen. Kort fortalt:

1. **Velg en frase og generer syntetiske lydeksempler.** Angi ønsket frase. Notatboken bruker [piper-sample-generator](https://github.com/rhasspy/piper-sample-generator) til å generere opptil 1 000 talte eksempler med ulike stemmer.
2. **Varier lydeksemplene.** Notatboken endrer frekvensbalansen og tonehøyden, legger til forvrengning, simulerer romklang med impulsresponser og blander inn bakgrunnsstøy og musikk fra eksempeldatasett. Det hjelper modellen med å gjenkjenne mer enn ett rent opptak.
3. **Tren modellen.** Modellen trenes med et antall trinn du kan stille inn. Så konverteres den fra en modell uten fortløpende lydbehandling til formen panelet bruker til å behandle lyd fortløpende. Ifølge notatboken fungerer Google Colab, men det går merkbart saktere enn med en lokal GPU.
4. **Eksporter modellen.** Den trente modellen eksporteres som en kvantisert TensorFlow Lite-modell som behandler lyd fortløpende. Dette er `.tflite`-filen du skal importere.

Hvis det allerede finnes en modell for frasen din, kan du laste ned JSON-manifestet og den tilhørende modellen fra en kilde du stoler på. [ESPHome-arkivet for modeller til aktiveringsord](https://github.com/esphome/micro-wake-word-models) publiserer filpar under `models/v2/` med Apache-2.0-lisens. Panelet sjekker fortsatt om det kan kjøre modellen i sin egen motor. Notatboken omtaler modeller som er trent med eksempeldatasettene, som egnet til personlig, ikke-kommersiell bruk.

<a id="writing-the-manifest"></a>

## Skriv manifestet

Hvert aktiveringsord trenger et lite JSON-manifest ved siden av `.tflite`-filen. Bruk ESPHomes microWakeWord-format versjon 2 som utgangspunkt. Manifestet må også overholde grensene på panelet.

- `"type"` skal være `"micro"`.
- `"model"` er navnet på `.tflite`-filen uten mappesti.
- `"micro"` inneholder `probability_cutoff` (0 til 1), `feature_step_size` (et positivt heltall i millisekunder) og `sliding_window_size` (et positivt heltall). Med panelappen og integrasjonen i versjon 1.1 er grensene for de to siste feltene henholdsvis 1 til 30 ms og 1 til 1 000 skårer. De medfølgende modellene bruker et trinn på 10 ms.

Valgfrie felt omfatter `wake_word` (navnet i brukergrensesnittet, som har ID-en til aktiveringsordet som standardverdi), `author`, `website`, `trained_languages`, `version` og `micro.tensor_arena_size` (opptil 1 MiB). Feltet `minimum_esphome_version` i eksempelet er ESPHome-metadata.

Her er manifestet til det medfølgende Hey Jarvis som eksempel på formatet:

```json
{
  "type": "micro",
  "wake_word": "Hey Jarvis",
  "author": "Kevin Ahrendt",
  "website": "https://www.kevinahrendt.com/",
  "model": "hey_jarvis.tflite",
  "trained_languages": ["en"],
  "version": 2,
  "micro": {
    "probability_cutoff": 0.97,
    "feature_step_size": 10,
    "sliding_window_size": 5,
    "tensor_arena_size": 22860,
    "minimum_esphome_version": "2024.7.0"
  }
}
```

<a id="choosing-probability_cutoff-and-sliding_window_size"></a>

### Velg `probability_cutoff` og `sliding_window_size`

Begge verdiene avveier falske aktiveringer mot aktiveringer som panelet går glipp av. De riktige verdiene varierer med modellen.

- **`probability_cutoff`** er terskelen modellskåren må overstige før modellen rapporterer treff. Med en høyere terskel reagerer panelet sjeldnere på noe som bare ligner på frasen. Det kan samtidig gå glipp av den riktige frasen hvis du sier den lavere eller mer uformelt. En lavere terskel virker motsatt. De medfølgende modellene ligger rundt `0.97`. Notatboken anbefaler å justere terskelen etter å ha undersøkt hvordan den trente modellen faktisk fungerer.
- **`sliding_window_size`** bestemmer hvor mange påfølgende modellskårer panelet tar gjennomsnittet av før det aktiveres. Et mindre vindu reagerer raskere, men er mer følsomt for én støytopp. Et større vindu jevner ut toppen, men kan gjøre aktiveringen litt tregere.

Start med verdiene fra dokumentasjonen for modellen eller fra treningskjøringen. Importer modellen, og finjuster ved hjelp av panelets logg over nesten gjenkjente aktiveringsord, som beskrevet under [Testing og finjustering](#testing-and-tuning).

<a id="importing-the-model"></a>

## Importer modellen

<a id="from-the-panels-configure-page"></a>

### Fra konfigurasjonssiden på panelet

Bruk denne metoden på et panel med mikrofon der du administrerer aktiveringsordene på selve panelet. Åpne **Konfigurer**, og finn **Importer et trent aktiveringsord** på kortet **Stemme**. Utvid de avanserte innstillingene hvis de er skjult. Hvis **Konfigurer** viser **Endre i All panels (Alle paneler)**, importerer du i stedet under **Alle paneler → Innstillinger**. Velg `.json`-manifestet og `.tflite`-filen sammen, og trykk på **Importer**. I panelapp 1.0.7 må en fjernimport som åpnes direkte på et panel i modusen <span lang="en">**Hardened**</span>, godkjennes på selve panelet. Panelet validerer modellen med sin egen motor. Hvis valideringen mislykkes, beholdes en tidligere importert kopi med samme ID. Manifestet kan være opptil 16 KiB, og modellen opptil 2 MiB.

I panelapp 1.0.7 heter valgene <span lang="en">**Configure**, **Voice**, **Import trained wake word**, **Import**, **Wake words** og **Wake word pipelines**</span>.

Denne metoden lager ID-en fra navnet på `.tflite`-filen. Panelet tar filnavnet uten filendelsen, gjør det om til små bokstaver, erstatter grupper av tegn utenfor a–z og 0–9 med understreker, fjerner understreker først og sist og bruker opptil 64 tegn. ID-en må begynne med en bokstav. En import kan ikke bruke ID-en til et medfølgende aktiveringsord. En vellykket import med samme ID erstatter den tidligere importerte kopien på panelet.

Etter en lokal import kan du velge ordet. Merk det under **Aktiveringsord**, og velg en Assist-kjede for ordet under **Assist-kjeder for aktiveringsord**. Når Home Assistant mottar panelets oppdaterte taleinnstillinger, vises modellen også blant aktiveringsordene i panelets Assist-entitet.

<a id="on-several-panels"></a>

### På flere paneler

**Med integrasjonen i versjon 1.1 og kompatible panelapper.** Åpne **Alle paneler → Innstillinger** i sidemenyen i Panel Assistant, og finn kortet **Stemmeassistent**. Utvid de avanserte innstillingene. Under **Legg til et vekkeord** velger du **Importer et trent vekkeord …**, trykker på **Legg til** og velger `.json`- og `.tflite`-filen sammen. Denne metoden lager ID-en fra navnet på `.json`-filen. Gi filene samme navn før filendelsen hvis du også skal importere direkte på et panel.

Panel Assistant sjekker opplastingen og lagrer en delt kopi i Home Assistant. Modellen sendes til kompatible paneler med mikrofon som følger de felles stemmeinnstillingene, når de kobler til. Hvert panel sjekker modellen med sin egen motor. Panel Assistant velger også aktiveringsordet sentralt hvis det er plass blant de valgte ordene. Sjekk at ordet er valgt under **Vekkeord**, og velg Assist-kjede på samme kort. Hvis Panel Assistant allerede har andre filer med samme ID, må du først fjerne det delte aktiveringsordet eller importere et filpar med en ny ID.

**Med panelappen og integrasjonen i versjon 1.0.7.** En import direkte på et panel blir værende på det panelet. For å dele et aktiveringsord velger du et panel i sidemenyen i Panel Assistant og åpner <span lang="en">**Configure**</span> der. Når panelet har validert modellen, lagrer Panel Assistant en delt kopi og sender den til andre kompatible paneler med mikrofon. En nyere import fra sidemenyen med samme ID kan erstatte en tidligere delt kopi. Velg aktiveringsord og Assist-kjede på hvert panel for å bruke ordet.

Hvis Panel Assistant finner en annen modell med den delte ID-en og ikke kjenner den igjen som en tidligere delt kopi, beholdes modellen, og [Panelet beholdt sitt eget vekkeord](/nb/home-assistant/repairs/#wake-word-kept) vises under reparasjoner. Hvis panelet avviser modellen under installasjonen, se [Panelet avviste vekkeordet](/nb/home-assistant/repairs/#wake-word-refused) for å finne årsaken. Ved manglende forbindelse eller en installasjonskommando panelet ikke støtter, kan det hende at du bare får en advarsel.

<a id="testing-and-tuning"></a>

## Testing og finjustering

Velg **Besøk** på enhetssiden for panelet i Home Assistant, og åpne **Logger**. Hvis du når panelet direkte på standardporten, kan du bruke `http://<panel>:8888/logs`. I Panel Assistant 1.1 kan du også bruke **Alle paneler → Logger** og filtrere på panelets **App**-logg. Sørg for at loggen viser meldinger på nivået **Info**. Si et valgt aktiveringsord mens taleassistenten lytter. Appen kan logge en nesten gjenkjent aktivering som `wake word my_wake_word heard at 0.86, short of its cutoff`. Tallet viser den høyeste gjennomsnittsskåren under forsøket. Hvis skårene ofte havner like under terskelen, kan du prøve en litt lavere `probability_cutoff` i manifestet eller øke **Følsomhet for aktivering** på kortet **Stemme** på panelet. Hvis du ikke får en slik logglinje, sjekker du at mikrofonen virker og at ordet er valgt. I panelapp 1.0.7 heter de tilsvarende valgene <span lang="en">**Logs**</span> og <span lang="en">**Wake sensitivity**</span>. Skårer under diagnoseterskelen gir ingen logglinje for nesten gjenkjente ord. Hvis gjenkjenningen fortsatt er dårlig, kan du prøve mer varierte treningseksempler. I Panel Assistant 1.1 kan [lydklipp før aktivering](/nb/manage/voice-assistant/#lydklipp-før-aktivering) lagre lyden før en aktivering, slik at du kan høre hva panelet reagerte på, og laste ned klippene som WAV-filer med aktiveringsord og skårer.
