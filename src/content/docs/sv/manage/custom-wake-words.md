---
title: Egna väckningsord
description: Importera en microWakeWord-modell på dina paneler, testa och finjustera den eller träna en egen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Du behöver två filer. Den ena är manifestet, en liten `.json`-fil som beskriver modellen. Den andra är den kvantiserade [microWakeWord](https://github.com/kahrendt/microWakeWord)-modellen som bearbetar ljudet löpande, en `.tflite`-fil.

Hämta två filer som hör ihop från en källa du litar på, till exempel från `models/v2/` i [ESPHomes modellarkiv för väckningsord](https://github.com/esphome/micro-wake-word-models). Eller [träna en egen modell](#training-a-model).

<a id="importing-the-model"></a>

## Importera modellen

Öppna **Konfigurera** på en panel med mikrofon. Om kortet **Röst** visar **Ändra i Alla paneler** importerar du modellen för alla paneler. Annars importerar du den på en enda panel.

<a id="on-all-panels-panel-assistant-11"></a>

### På alla paneler (Panel Assistant 1.1)

1. Öppna **Alla paneler → Inställningar** i Panel Assistant-sidofältet.
2. Fäll ut de avancerade inställningarna på kortet **Röstassistent**. Under **Lägg till ett väckningsord** väljer du **Importera ett tränat väckningsord…** och trycker på **Lägg till**.
3. Välj `.json`- och `.tflite`-filerna tillsammans.
4. Kontrollera att det nya ordet är markerat under **Väckningsord** och välj sedan dess [röstflöde](/sv/manage/voice-assistant/#wake-words-and-pipelines) under **Startar** på samma kort.

Panel Assistant skickar modellen till kompatibla paneler med mikrofon som följer de gemensamma röstinställningarna när de ansluter.

Väckningsordets ID hämtas från `.json`-filens namn. Om det redan finns andra filer med samma ID följer du anvisningarna i [Ersätt ett delat väckningsord](#replacing-a-shared-wake-word).

<a id="on-one-panel"></a>

### På en panel

Om du importerar via Panel Assistant-sidofältet delas modellen även med andra kompatibla paneler med mikrofon. Importen kan ersätta en delad modell med samma ID. Om du bara vill importera på den här panelen öppnar du den direkt på `http://<panel>:8888`.

1. På panelens sida **Konfigurera** hittar du **Importera ett tränat väckningsord** i de avancerade inställningarna på kortet **Röst**.
2. Välj `.json`- och `.tflite`-filerna tillsammans och tryck sedan på **Importera**. Om du öppnade en panel i härdat läge direkt från en annan enhet måste du godkänna importen på själva panelen.
3. Markera väckningsordet under **Väckningsord** och välj dess röstflöde under **Röstflöden per väckningsord**. I version 1.0 gör du detta på varje panel som ska använda väckningsordet.

Här hämtas ID:t från `.tflite`-filens namn. Det måste börja med en bokstav och får inte vara samma som ID:t för ett medföljande väckningsord. Om du importerar samma ID igen ersätts den tidigare kopian, såvida inte panelen saknar stöd för att köra den nya modellen.

Manifestet får vara högst 16 KiB och modellen högst 2 MiB.

<a id="if-a-panel-does-not-take-the-model"></a>

### Om en panel inte tar emot modellen

Leta efter [Väckningsordet behölls](/sv/home-assistant/repairs/#wake-word-kept) eller [Väckningsordet avvisades](/sv/home-assistant/repairs/#wake-word-refused) under Reparationer i Home Assistant. Om en panel inte är ansluten kan det hända att inget reparationsärende visas.

<a id="replacing-a-shared-wake-word"></a>

### Ersätt ett delat väckningsord

I Panel Assistant 1.1:

1. Byt namn på `.json`-filen. Det räcker inte att bara byta namn på `.tflite`-filen.
2. Öppna **Alla paneler → Inställningar** och importera sedan båda filerna i de avancerade inställningarna på kortet **Röstassistent**.
3. Välj samma alternativ under **Startar** för det nya väckningsordet som för det gamla. Avmarkera sedan det gamla. Om båda har samma namn står det gamla ovanför det nya.
4. När det nya väckningsordet fungerar på dina paneler väljer du **Ta bort** för det gamla. Då tas det bort från alla paneler. Om det nya inte fungerar markerar du det gamla igen och gör om valet under **Startar**.

<a id="testing-and-tuning"></a>

## Testa och finjustera

1. I Panel Assistant 1.1 öppnar du **Alla paneler → Loggar** och filtrerar fram panelens **App**-logg. I version 1.0 öppnar du `http://<panel>:8888/logs`.
2. Visa meddelanden på nivån **Info** och säg sedan väckningsordet när röstassistenten lyssnar.
3. Leta efter en nästanträff, alltså en poäng under gränsvärdet. Ett exempel är `wake word my_wake_word heard at 0.86, short of its cutoff`.

**Poängen hamnar ofta precis under gränsen:** höj **Känslighet för väckningsord** på kortet **Röst**. Eller sänk `probability_cutoff` något i manifestet.

**Röstassistenten vaknar av misstag:** sänk **Känslighet för väckningsord** eller höj `probability_cutoff`. I Panel Assistant 1.1 kan du använda [väckningsklipp](/sv/manage/voice-assistant/#wake-clips) för att höra vad röstassistenten reagerade på.

**Inga nästanträffar visas:** kontrollera att mikrofonen fungerar och att väckningsordet är valt. Mycket låga poäng loggas inte.

**Igenkänningen fungerar fortfarande dåligt:** träna modellen igen med mer varierade ljudprov.

När du har ändrat manifestet eller modellen importerar du båda filerna igen. För ett delat väckningsord i version 1.1 följer du anvisningarna i [Ersätt ett delat väckningsord](#replacing-a-shared-wake-word).

<a id="training-a-model"></a>

## Träna en modell

Följ Kevin Ahrendts [träningsnotebook för microWakeWord](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb). Du anger din fras och notebooken skapar talade exempel, tränar modellen och exporterar en `.tflite`-fil. [Skriv sedan manifestet](#writing-the-manifest).

Enligt notebooken lämpar sig modeller som tränats med dess exempeldata för privat, icke-kommersiell användning.

<a id="writing-the-manifest"></a>

## Skriv manifestet

Anpassa det här exemplet, det medföljande manifestet för Hey Jarvis, till din modell:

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

| Fält                  | Värde                                                                                                                                                              |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `type`                | `micro`                                                                                                                                                            |
| `model`               | `.tflite`-filens namn utan sökväg                                                                                                                                  |
| `probability_cutoff`  | 0 till 1. Ett högre värde ger färre falska väckningar men fler missade. De medföljande modellerna använder `0.9` till `0.97`.                                      |
| `feature_step_size`   | Hela millisekunder, 1 till 30 i version 1.1. De medföljande modellerna använder 10.                                                                                |
| `sliding_window_size` | Antalet poäng som medelvärdet beräknas på, 1 till 1 000 i version 1.1. Ett mindre fönster ger snabbare reaktion. Ett större filtrerar bort kortvarigt brus bättre. |
| `wake_word`           | Valfritt. Namnet som visas i inställningarna. Som standard används ID:t.                                                                                           |
| `tensor_arena_size`   | Valfritt, högst 1 MiB                                                                                                                                              |

Även `author`, `website`, `trained_languages` och `version` är valfria. `minimum_esphome_version` är metadata för ESPHome. Utgå från de värden för poänggräns och fönsterstorlek som rekommenderas i modellens dokumentation eller vid träningskörningen i notebooken.
