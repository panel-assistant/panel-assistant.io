---
title: Egne aktiveringsord
description: Træn en microWakeWord-model, importér den på et panel eller via Panel Assistant, og tilpas genkendelsen.
---

De fire medfølgende aktiveringsord er [microWakeWord](https://github.com/kahrendt/microWakeWord)-modeller. Panelets [stemmeassistent](/da/manage/voice-assistant/) kan også bruge kompatible, kvantiserede microWakeWord-modeller, der behandler lyd løbende. Her kan du se, hvordan du træner modellen, skriver manifestet, importerer filerne og tester resultatet.

<a id="training-a-model"></a>

## Træn en model

microWakeWord er et selvstændigt open source-projekt af Kevin Ahrendt under Apache-2.0-licensen. Projektets [træningsnotebook](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) gennemgår hele processen og er den primære reference. Her er trinnene i korte træk:

1. **Vælg en sætning, og generér syntetiske lydeksempler.** Indtast den ønskede sætning. Notebooken bruger [piper-sample-generator](https://github.com/rhasspy/piper-sample-generator) til at syntetisere op til 1.000 indtalte eksempler med forskellige stemmer.
2. **Variér lydeksemplerne.** Notebooken tilføjer effekter til den syntetiske lyd. Den justerer frekvenser og tonehøjde, tilføjer forvrængning, simulerer rumklang med impulsresponser og blander baggrundsstøj og musik fra eksempeldatasæt i lyden. Det gør, at modellen lærer mere end at genkende én ren optagelse.
3. **Træn modellen.** Den trænes med et antal trin, du kan indstille. Derefter konverteres den fra en model uden løbende lydbehandling til den form, som panelet bruger til at behandle lyd løbende. Ifølge notebooken kan Google Colab bruges, men det er mærkbart langsommere end en lokal GPU.
4. **Eksportér modellen.** Den trænede model eksporteres som en kvantiseret TensorFlow Lite-model, der behandler lyd løbende. Det er den `.tflite`-fil, du skal importere.

Hvis der allerede findes en model til din sætning, kan du hente dens JSON-manifest og den tilhørende model fra en kilde, du har tillid til. [ESPHome-lageret med modeller til aktiveringsord](https://github.com/esphome/micro-wake-word-models) udgiver filpar under `models/v2/` på Apache-2.0-licensen. Panelet kontrollerer stadig, om det kan køre modellen i sin egen motor. Notebooken beskriver modeller trænet på dens eksempeldatasæt som egnede til personlig, ikke-kommerciel brug.

<a id="writing-the-manifest"></a>

## Skriv manifestet

Hvert aktiveringsord skal have et lille JSON-manifest ved siden af sin `.tflite`-fil. Brug ESPHomes microWakeWord-format, version 2, som udgangspunkt. Manifestet skal stadig overholde panelets grænser.

- `"type"` skal være `"micro"`.
- `"model"` er navnet på `.tflite`-filen uden mappesti.
- `"micro"` indeholder `probability_cutoff` (0 til 1), `feature_step_size` (et positivt heltal i millisekunder) og `sliding_window_size` (et positivt heltal). Med panelappen og integrationen i version 1.1 er grænserne henholdsvis 1 til 30 ms og 1 til 1.000 scorer for de sidste to felter. De medfølgende modeller bruger et trin på 10 ms.

Valgfrie felter omfatter `wake_word` (navnet i brugerfladen, der som standard er aktiveringsordets id), `author`, `website`, `trained_languages`, `version` og `micro.tensor_arena_size` (op til 1 MiB). Feltet `minimum_esphome_version` i eksemplet er ESPHome-metadata.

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

### Vælg `probability_cutoff` og `sliding_window_size`

Begge valg afvejer falske aktiveringer mod aktiveringer, panelet overser. De rette værdier afhænger af modellen.

- **`probability_cutoff`** er den tærskel, modelscoren skal overstige, før modellen melder, at den har genkendt ordet. Med en højere tærskel reagerer panelet sjældnere på noget, der bare lyder som din sætning. Til gengæld kan det lettere overse den rigtige sætning, hvis du siger den mere stille eller uformelt. En lavere tærskel har den modsatte virkning. De medfølgende modeller ligger omkring `0.97`. Notebooken anbefaler at justere tærsklen efter at have undersøgt, hvordan din trænede model faktisk fungerer.
- **`sliding_window_size`** bestemmer, hvor mange på hinanden følgende modelscorer panelet tager gennemsnittet af, før det aktiverer. Et mindre vindue reagerer hurtigere, men er mere følsomt over for en enkelt støjspids. Et større vindue udjævner spidsen, men kan gøre aktiveringen lidt langsommere.

Start med værdierne fra modellens dokumentation eller din træningskørsel. Importér modellen, og finjustér den ved hjælp af panelets log over næsten genkendte aktiveringsord, som beskrevet under [Test og finjustering](#testing-and-tuning).

<a id="importing-the-model"></a>

## Importér modellen

<a id="from-the-panels-configure-page"></a>

### Fra panelets konfigurationsside

Brug denne metode på et panel med mikrofon, hvor aktiveringsordene administreres på selve panelet. Åbn **Konfigurér**, og find **Importér et trænet vækkeord** på kortet **Stemme**. Fold de avancerede indstillinger ud, hvis de er skjult. Hvis **Konfigurér** viser **Skift i All panels (Alle paneler)**, skal du i stedet importere under **Alle paneler → Indstillinger**. Vælg `.json`-manifestet og `.tflite`-filen sammen, og tryk på **Importér**. I panelapp 1.0.7 skal fjernimport direkte på et panel i tilstanden <span lang="en">**Hardened**</span> godkendes på selve panelet. Panelet validerer modellen med sin egen motor. Hvis valideringen mislykkes, bevares en tidligere importeret kopi med samme id. Manifestet må højst fylde 16 KiB og modellen 2 MiB.

I panelapp 1.0.7 vises de engelske navne <span lang="en">**Configure**, **Voice**, **Import trained wake word**, **Import**, **Wake words** og **Wake word pipelines**</span>.

Denne metode danner id'et ud fra `.tflite`-filens navn. Den tager filnavnet uden endelsen, ændrer det til små bogstaver, erstatter grupper af tegn uden for a–z og 0–9 med understregninger, fjerner understregninger først og sidst og bruger højst 64 tegn. Id'et skal begynde med et bogstav. En import må ikke bruge id'et for et medfølgende aktiveringsord. En vellykket import med samme id erstatter den tidligere importerede kopi på panelet.

Efter en lokal import kan du vælge ordet. Markér det under **Aktiveringsord**, og vælg en pipeline til det under **Pipelines til aktiveringsord**. Når Home Assistant modtager panelets opdaterede stemmeindstillinger, vises modellen også blandt aktiveringsordene i panelets Assist-entitet.

<a id="on-several-panels"></a>

### På flere paneler

**Med integrationen i version 1.1 og kompatible panelapps.** Åbn **Alle paneler → Indstillinger** i Panel Assistants sidebjælke, og find kortet **Stemmeassistent**. Fold de avancerede indstillinger ud. Under **Tilføj et aktiveringsord** vælger du **Importér et trænet aktiveringsord…**, trykker **Tilføj** og vælger `.json`- og `.tflite`-filen sammen. På denne måde dannes id'et ud fra `.json`-filens navn. Giv de to filer samme navn før endelsen, hvis du også importerer direkte på et panel.

Panel Assistant kontrollerer de uploadede filer og gemmer en fælles kopi i Home Assistant. Modellen sendes til kompatible paneler med mikrofon, der følger fælles stemmeindstillinger, når de opretter forbindelse. Hvert panel kontrollerer modellen med sin egen motor. Panel Assistant markerer også aktiveringsordet centralt, hvis der er plads på listen over valgte ord. Kontrollér, at ordet er valgt under **Aktiveringsord**, og vælg dets pipeline på samme kort. Hvis Panel Assistant allerede har andre filer med samme id, skal du først fjerne det fælles aktiveringsord eller importere et filpar med et nyt id.

**Med panelappen og integrationen i version 1.0.7.** En import direkte på et panel bliver på det panel. Du kan dele et ord ved at vælge et panel i Panel Assistants sidebjælke og åbne <span lang="en">**Configure**</span> der. Når panelet har valideret modellen, beholder Panel Assistant en fælles kopi og sender den til andre kompatible paneler med mikrofon. En nyere import fra sidebjælken med samme id kan erstatte en tidligere fælles kopi. Vælg aktiveringsord og pipeline på hvert panel for at bruge ordet.

Hvis Panel Assistant finder en anden model med det fælles id og ikke genkender den som en tidligere fælles kopi, bevares modellen, og [Panelet beholdt sit aktiveringsord](/da/home-assistant/repairs/#wake-word-kept) vises under reparationer. Hvis panelet afviser modellen under installationen, kan du finde årsagen under [Panelet afviste aktiveringsordet](/da/home-assistant/repairs/#wake-word-refused). En manglende forbindelse eller en installationskommando, panelet ikke understøtter, kan nøjes med at udløse en advarsel.

<a id="testing-and-tuning"></a>

## Test og finjustering

Vælg **Besøg** på panelets enhedsside i Home Assistant, og åbn **Logfiler**. Hvis du kan tilgå panelet direkte på standardporten, kan du bruge `http://<panel>:8888/logs`. I Panel Assistant 1.1 kan du også åbne **Alle paneler → Logfiler** og filtrere på panelets **App**-log. Sørg for, at loggen viser meddelelser på niveauet **Info**. Sig et valgt aktiveringsord, mens stemmeassistenten lytter. Appen kan logge en næsten genkendt aktivering som `wake word my_wake_word heard at 0.86, short of its cutoff`. Tallet er det højeste gennemsnit af scorerne under forsøget. Hvis det gentagne gange ligger lige under tærsklen, kan du prøve en lidt lavere `probability_cutoff` i manifestet eller øge **Følsomhed for aktiveringsord** på panelets kort **Stemme**. Hvis der ikke vises en sådan loglinje, skal du kontrollere, at mikrofonen virker, og at ordet er valgt. I panelapp 1.0.7 hedder de tilsvarende valg <span lang="en">**Logs**</span> og <span lang="en">**Wake sensitivity**</span>. Scorer under diagnosetærsklen giver ingen loglinje om næsten genkendte ord. Hvis genkendelsen stadig er dårlig, kan du prøve mere varierede træningseksempler. I Panel Assistant 1.1 kan [lydklip før aktivering](/da/manage/voice-assistant/#lydklip-før-aktivering) gemme lyden før en aktivering, så du kan høre, hvad panelet reagerede på, og hente klippene som WAV-filer med aktiveringsord og scorer.
