---
title: Egne aktiveringsord
description: Importér en microWakeWord-model på dine paneler, test den, finjustér den, eller træn din egen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Du skal bruge to filer. Den ene er manifestet, en lille `.json`-fil, der beskriver modellen. Den anden er den tilhørende kvantiserede [microWakeWord](https://github.com/kahrendt/microWakeWord)-model, der behandler lyd løbende. Det er en `.tflite`-fil.

Hent et filpar, der hører sammen, fra en kilde, du har tillid til, f.eks. `models/v2/` i [ESPHome-lageret med modeller til aktiveringsord](https://github.com/esphome/micro-wake-word-models). Eller [træn din egen model](#training-a-model).

<a id="importing-the-model"></a>

## Importér modellen

Åbn **Konfigurér** på et panel med mikrofon. Hvis kortet **Stemme** viser **Skift i Alle paneler**, skal du importere for alle paneler. Ellers skal du importere på ét panel.

<a id="on-all-panels-panel-assistant-11"></a>

### På alle paneler (Panel Assistant 1.1)

1. Åbn **Alle paneler → Indstillinger** i Panel Assistants sidebjælke.
2. Fold de avancerede indstillinger på kortet **Stemmeassistent** ud. Under **Tilføj et aktiveringsord** skal du vælge **Importér et trænet aktiveringsord…** og trykke på **Tilføj**.
3. Vælg `.json`- og `.tflite`-filen sammen.
4. Kontrollér, at det nye ord er markeret under **Aktiveringsord**, og vælg derefter dets [pipeline](/da/manage/voice-assistant/#wake-words-and-pipelines) under **Starter** på samme kort.

Panel Assistant sender modellen til kompatible paneler med mikrofon, der følger de fælles stemmeindstillinger, når de opretter forbindelse.

Aktiveringsordets id dannes ud fra `.json`-filens navn. Hvis der allerede er andre filer med dette id, skal du følge vejledningen i [Udskift et fælles aktiveringsord](#replacing-a-shared-wake-word).

<a id="on-one-panel"></a>

### På ét panel

Når du importerer via Panel Assistants sidebjælke, deles modellen også med andre kompatible paneler med mikrofon. Importen kan erstatte en fælles model med samme id. Hvis du kun vil importere på dette panel, skal du åbne panelet direkte på `http://<panel>:8888`.

1. På panelets side **Konfigurér** skal du finde **Importér et trænet aktiveringsord** i de avancerede indstillinger på kortet **Stemme**.
2. Vælg `.json`- og `.tflite`-filen sammen, og tryk derefter på **Importér**. Hvis du har åbnet et panel i tilstanden Hardened direkte fra en anden enhed, skal du godkende importen på selve panelet.
3. Markér aktiveringsordet under **Aktiveringsord**, og vælg dets pipeline under **Pipelines til aktiveringsord**. I 1.0 skal du gøre dette på hvert panel, der skal bruge ordet.

Her dannes id'et ud fra `.tflite`-filens navn. Det skal begynde med et bogstav og må ikke være det samme som id'et for et medfølgende aktiveringsord. Hvis du importerer samme id igen, erstattes den tidligere kopi, medmindre panelet ikke kan køre den nye model.

Manifestet må højst fylde 16 KiB og modellen 2 MiB.

<a id="if-a-panel-does-not-take-the-model"></a>

### Hvis et panel ikke tager imod modellen

Se efter [Panelet beholdt sit aktiveringsord](/da/home-assistant/repairs/#wake-word-kept) eller [Panelet afviste aktiveringsordet](/da/home-assistant/repairs/#wake-word-refused) under Reparationer i Home Assistant. Hvis et panel ikke har forbindelse, vises der muligvis ingen reparation.

<a id="replacing-a-shared-wake-word"></a>

### Udskift et fælles aktiveringsord

I Panel Assistant 1.1:

1. Omdøb `.json`-filen. Det er ikke nok kun at omdøbe `.tflite`-filen.
2. Åbn **Alle paneler → Indstillinger**, og importér derefter begge filer i de avancerede indstillinger på kortet **Stemmeassistent**.
3. Vælg det samme under **Starter** for det nye ord som for det gamle, og fjern derefter markeringen af det gamle. Hvis begge vises med samme navn, står det gamle over det nye.
4. Når det nye ord virker på dine paneler, skal du vælge **Fjern** for det gamle ord. Det fjerner det fra alle paneler. Hvis det nye ord ikke virker, skal du markere det gamle igen og vælge indstillingen under **Starter** igen.

<a id="testing-and-tuning"></a>

## Test og finjustering

1. I Panel Assistant 1.1 skal du åbne **Alle paneler → Logfiler** og filtrere på panelets **App**-log. I 1.0 skal du åbne `http://<panel>:8888/logs`.
2. Vis meddelelser på niveauet **Info**, og sig derefter aktiveringsordet, mens stemmeassistenten lytter.
3. Se efter et næsten genkendt aktiveringsord, hvor scoren ligger under tærsklen. Et eksempel er `wake word my_wake_word heard at 0.86, short of its cutoff`.

**Scorerne ligger ofte lige under tærsklen:** Øg **Følsomhed for aktiveringsord** på kortet **Stemme**. Eller sænk `probability_cutoff` lidt i manifestet.

**Assistenten aktiveres ved en fejl:** Sænk **Følsomhed for aktiveringsord**, eller hæv `probability_cutoff`. I Panel Assistant 1.1 kan du bruge [lydklip fra aktiveringer](/da/manage/voice-assistant/#wake-clips) til at høre, hvad der udløste aktiveringen.

**Der vises ingen næsten genkendte aktiveringsord:** Kontrollér, at mikrofonen virker, og at aktiveringsordet er valgt. Meget lave scorer logges ikke.

**Genkendelsen er stadig dårlig:** Træn modellen igen med mere varierede lydeksempler.

Når du har ændret manifestet eller modellen, skal du importere begge filer igen. For et fælles aktiveringsord i 1.1 skal du følge vejledningen i [Udskift et fælles aktiveringsord](#replacing-a-shared-wake-word).

<a id="training-a-model"></a>

## Træn en model

Følg Kevin Ahrendts [træningsnotebook til microWakeWord](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb). Du angiver din sætning, og notebooken genererer indtalte eksempler, træner modellen og eksporterer en `.tflite`-fil. [Skriv derefter modellens manifest](#writing-the-manifest).

Notebooken beskriver modeller trænet på dens eksempeldatasæt som egnede til personlig, ikke-kommerciel brug.

<a id="writing-the-manifest"></a>

## Skriv manifestet

Tilpas dette eksempel, det medfølgende manifest til Hey Jarvis, til din model:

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

| Felt                  | Værdi                                                                                                                                                                             |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`                | `micro`                                                                                                                                                                           |
| `model`               | Navnet på `.tflite`-filen uden mappesti                                                                                                                                           |
| `probability_cutoff`  | 0 til 1. En højere værdi giver færre falske aktiveringer, men flere oversete aktiveringer. De medfølgende modeller bruger `0.9` til `0.97`.                                       |
| `feature_step_size`   | Hele millisekunder, 1 til 30 i version 1.1. De medfølgende modeller bruger 10.                                                                                                    |
| `sliding_window_size` | Antallet af scorer, der beregnes et gennemsnit af, 1 til 1.000 i version 1.1. Et mindre vindue giver hurtigere respons. Et større vindue er bedre til at ignorere kortvarig støj. |
| `wake_word`           | Valgfrit. Navnet, der vises i indstillingerne. Som standard bruges id'et.                                                                                                         |
| `tensor_arena_size`   | Valgfrit, op til 1 MiB                                                                                                                                                            |

`author`, `website`, `trained_languages` og `version` er også valgfrie. `minimum_esphome_version` er ESPHome-metadata. Start med de værdier for tærskel og vinduesstørrelse, som modellens dokumentation eller din træningskørsel i notebooken anbefaler.
