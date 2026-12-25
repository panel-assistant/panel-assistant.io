---
title: Egendefinerte aktiveringsord
description: Importer en microWakeWord-modell på panelene dine, test den, finjuster den eller tren din egen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Du trenger to filer. Den ene er manifestet, en liten `.json`-fil som beskriver modellen. Den andre er en `.tflite`-fil med den tilhørende kvantiserte [microWakeWord](https://github.com/kahrendt/microWakeWord)-modellen som behandler lyd fortløpende.

Last ned et filpar som hører sammen, fra en kilde du stoler på, for eksempel `models/v2/` i [ESPHome-arkivet for modeller til aktiveringsord](https://github.com/esphome/micro-wake-word-models). Eller [tren din egen modell](#training-a-model).

<a id="importing-the-model"></a>

## Importer modellen

Åpne **Konfigurer** på et panel med mikrofon. Hvis kortet **Stemme** viser **Endre i Alle paneler**, importerer du for alle paneler. Ellers importerer du på ett panel.

<a id="on-all-panels-panel-assistant-11"></a>

### På alle paneler (Panel Assistant 1.1)

1. Åpne **Alle paneler → Innstillinger** i sidemenyen i Panel Assistant.
2. Utvid de avanserte innstillingene på kortet **Stemmeassistent**. Under **Legg til et aktiveringsord** velger du **Importer et trent aktiveringsord …** og trykker på **Legg til**.
3. Velg `.json`- og `.tflite`-filen sammen.
4. Sjekk at det nye ordet er merket av under **Aktiveringsord**, og velg deretter [Assist-kjeden](/nb/manage/voice-assistant/#wake-words-and-pipelines) for ordet under **Starter** på samme kort.

Panel Assistant sender modellen til kompatible paneler med mikrofon som følger de felles stemmeinnstillingene, etter hvert som de kobler til.

ID-en til aktiveringsordet hentes fra navnet på `.json`-filen. Hvis det allerede finnes andre filer med samme ID, følger du veiledningen i [Erstatt et delt aktiveringsord](#replacing-a-shared-wake-word).

<a id="on-one-panel"></a>

### På ett panel

Hvis du importerer via sidemenyen i Panel Assistant, deles modellen også med andre kompatible paneler med mikrofon. Importen kan erstatte en delt modell med samme ID. Hvis du bare vil importere på dette panelet, åpner du panelet direkte på `http://<panel>:8888`.

1. På siden **Konfigurer** på panelet finner du **Importer et trent aktiveringsord** i de avanserte innstillingene på kortet **Stemme**.
2. Velg `.json`- og `.tflite`-filen sammen, og trykk på **Importer**. Hvis du åpnet et panel i Hardened-modus direkte fra en annen enhet, må du godkjenne importen på selve panelet.
3. Merk av for aktiveringsordet under **Aktiveringsord**, og velg Assist-kjeden for ordet under **Assist-kjeder for aktiveringsord**. I 1.0 må du gjøre dette på hvert panel som skal bruke ordet.

Her hentes ID-en fra navnet på `.tflite`-filen. Den må begynne med en bokstav og kan ikke være lik ID-en til et medfølgende aktiveringsord. Importerer du samme ID på nytt, erstattes den tidligere kopien, med mindre panelet ikke kan kjøre den nye modellen.

Manifestet kan være opptil 16 KiB, og modellen opptil 2 MiB.

<a id="if-a-panel-does-not-take-the-model"></a>

### Hvis et panel ikke tar imot modellen

Se etter [Aktiveringsordet ble beholdt](/nb/home-assistant/repairs/#wake-word-kept) eller [Aktiveringsordet ble avvist](/nb/home-assistant/repairs/#wake-word-refused) under Reparasjoner i Home Assistant. Hvis panelet ikke er tilkoblet, kan det hende at det ikke vises noen reparasjon.

<a id="replacing-a-shared-wake-word"></a>

### Erstatt et delt aktiveringsord

I Panel Assistant 1.1:

1. Gi `.json`-filen et nytt navn. Det er ikke nok å gi bare `.tflite`-filen et nytt navn.
2. Åpne **Alle paneler → Innstillinger**, og importer begge filene i de avanserte innstillingene på kortet **Stemmeassistent**.
3. Velg samme alternativ under **Starter** for det nye ordet som for det gamle, og fjern deretter avmerkingen for det gamle. Hvis begge har samme navn, står det gamle over det nye.
4. Når det nye ordet fungerer på panelene dine, velger du **Fjern** for det gamle. Da fjernes det fra alle panelene. Hvis det nye ordet ikke fungerer, merker du av for det gamle igjen og velger alternativet under **Starter** på nytt.

<a id="testing-and-tuning"></a>

## Testing og finjustering

1. I Panel Assistant 1.1 åpner du **Alle paneler → Logger** og filtrerer på panelets **App**-logg. I 1.0 åpner du `http://<panel>:8888/logs`.
2. Vis meldinger på nivået **Info**, og si deretter aktiveringsordet mens stemmeassistenten lytter.
3. Se etter en skår under terskelen som viser at aktiveringsordet nesten ble gjenkjent. Et eksempel er `wake word my_wake_word heard at 0.86, short of its cutoff`.

**Skårene havner ofte like under terskelen:** Øk **Følsomhet for aktivering** på kortet **Stemme**. Eller senk `probability_cutoff` litt i manifestet.

**Assistenten aktiveres ved en feil:** Senk **Følsomhet for aktivering**, eller øk `probability_cutoff`. I Panel Assistant 1.1 kan du bruke [aktiveringsklipp](/nb/manage/voice-assistant/#wake-clips) for å høre hva assistenten reagerte på.

**Loggen viser ingen skårer like under terskelen:** Sjekk at mikrofonen virker og at aktiveringsordet er valgt. Svært lave skårer logges ikke.

**Gjenkjenningen er fortsatt dårlig:** Tren modellen på nytt med mer varierte lydeksempler.

Når du har endret manifestet eller modellen, importerer du begge filene på nytt. For et delt aktiveringsord i 1.1 følger du veiledningen i [Erstatt et delt aktiveringsord](#replacing-a-shared-wake-word).

<a id="training-a-model"></a>

## Tren en modell

Følg [treningsnotatboken for microWakeWord](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) av Kevin Ahrendt. Du angir frasen, og notatboken lager talte eksempler, trener modellen og eksporterer en `.tflite`-fil. Deretter [skriver du manifestet](#writing-the-manifest).

Ifølge notatboken egner modeller som er trent med eksempeldatasettene i den, seg til personlig, ikke-kommersiell bruk.

<a id="writing-the-manifest"></a>

## Skriv manifestet

Tilpass dette eksempelet, manifestet til det medfølgende aktiveringsordet Hey Jarvis, til modellen din:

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

| Felt                  | Verdi                                                                                                                                                       |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`                | `micro`                                                                                                                                                     |
| `model`               | Navnet på `.tflite`-filen uten mappesti                                                                                                                     |
| `probability_cutoff`  | 0 til 1. En høyere verdi gir færre falske aktiveringer, men flere aktiveringer uteblir. De medfølgende modellene bruker `0.9` til `0.97`.                   |
| `feature_step_size`   | Hele millisekunder, 1 til 30 i versjon 1.1. De medfølgende modellene bruker 10.                                                                             |
| `sliding_window_size` | Antall skårer det tas gjennomsnitt av, 1 til 1 000 i versjon 1.1. Et mindre vindu gir raskere respons. Et større vindu filtrerer bedre bort kortvarig støy. |
| `wake_word`           | Valgfritt. Navnet som vises i innstillingene. Standardverdien er ID-en.                                                                                     |
| `tensor_arena_size`   | Valgfritt, opptil 1 MiB                                                                                                                                     |

`author`, `website`, `trained_languages` og `version` er også valgfrie. `minimum_esphome_version` er ESPHome-metadata. Start med verdiene for terskel og vindusstørrelse som anbefales i dokumentasjonen for modellen eller i resultatene fra treningskjøringen i notatboken.
