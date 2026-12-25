---
title: Eigen activeringswoorden
description: Importeer een microWakeWord-model op je panelen, test het, stel het af of train je eigen model.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Je hebt twee bestanden nodig. Het ene is het manifest, een klein `.json`-bestand dat het model beschrijft. Het andere is het bijbehorende gekwantiseerde [microWakeWord](https://github.com/kahrendt/microWakeWord)-streamingmodel, een `.tflite`-bestand.

Download twee bij elkaar horende bestanden uit een bron die je vertrouwt, zoals `models/v2/` in de [ESPHome-repository met activeringswoordmodellen](https://github.com/esphome/micro-wake-word-models). Of [train je eigen model](#training-a-model).

<a id="importing-the-model"></a>

## Het model importeren

Open **Configureren** op een paneel met een microfoon. Staat op de kaart **Spraak** de tekst **Wijzigen in Alle panelen**, importeer het model dan voor alle panelen. Importeer het anders op één paneel.

<a id="on-all-panels-panel-assistant-11"></a>

### Op alle panelen (Panel Assistant 1.1)

1. Open in de Panel Assistant-zijbalk **Alle panelen → Instellingen**.
2. Klap de geavanceerde instellingen van de kaart **Spraakassistent** open. Kies onder **Activeringswoord toevoegen** de optie **Getraind activeringswoord importeren…** en druk op **Toevoegen**.
3. Selecteer het `.json`- en `.tflite`-bestand samen.
4. Controleer of het nieuwe woord onder **Activeringswoorden** is aangevinkt en kies op dezelfde kaart onder **Start** de bijbehorende [pipeline](/nl/manage/voice-assistant/#wake-words-and-pipelines).

Zodra compatibele panelen met een microfoon die de gedeelde spraakinstellingen volgen verbinding maken, stuurt Panel Assistant het model ernaartoe.

De ID van het activeringswoord is gebaseerd op de naam van het `.json`-bestand. Zijn er al andere bestanden met die ID, volg dan de stappen onder [Een gedeeld activeringswoord vervangen](#replacing-a-shared-wake-word).

<a id="on-one-panel"></a>

### Op één paneel

Als je via de Panel Assistant-zijbalk importeert, deel je het model ook met andere compatibele panelen met een microfoon. Daarbij kan een gedeeld model met dezelfde ID worden vervangen. Wil je alleen op dit paneel importeren, open het paneel dan rechtstreeks via `http://<panel>:8888`.

1. Open op het paneel de pagina **Configureren** en zoek **Getraind activeringswoord importeren** in de geavanceerde instellingen van de kaart **Spraak**.
2. Selecteer het `.json`- en `.tflite`-bestand samen en druk op **Importeren**. Heb je een paneel in de Hardened-modus rechtstreeks vanaf een ander apparaat geopend, geef dan op dat paneel toestemming voor de import.
3. Vink het activeringswoord aan onder **Activeringswoorden** en kies de bijbehorende pipeline onder **Pipelines voor activeringswoorden**. Doe dit in 1.0 op elk paneel dat het woord moet gebruiken.

Hier is de ID gebaseerd op de naam van het `.tflite`-bestand. De ID moet met een letter beginnen en mag niet overeenkomen met die van een meegeleverd activeringswoord. Als je dezelfde ID opnieuw importeert, vervangt de nieuwe kopie de vorige, tenzij het paneel het nieuwe model niet kan uitvoeren.

Het manifest mag maximaal 16 KiB groot zijn, het model maximaal 2 MiB.

<a id="if-a-panel-does-not-take-the-model"></a>

### Als een paneel het model niet accepteert

Zoek in Home Assistant onder Reparaties naar [Activeringswoord behouden](/nl/home-assistant/repairs/#wake-word-kept) of [Activeringswoord geweigerd](/nl/home-assistant/repairs/#wake-word-refused). Voor een paneel dat niet verbonden is, verschijnt mogelijk geen reparatie.

<a id="replacing-a-shared-wake-word"></a>

### Een gedeeld activeringswoord vervangen

In Panel Assistant 1.1:

1. Geef het `.json`-bestand een andere naam. Alleen het `.tflite`-bestand hernoemen is niet genoeg.
2. Open **Alle panelen → Instellingen** en importeer beide bestanden in de geavanceerde instellingen van de kaart **Spraakassistent**.
3. Kies voor het nieuwe woord onder **Start** dezelfde optie als voor het oude en vink het oude woord uit. Hebben beide woorden dezelfde naam, dan staat het oude boven het nieuwe.
4. Werkt het nieuwe woord op je panelen, kies dan **Verwijderen** bij het oude woord. Daarmee verwijder je het van alle panelen. Werkt het nieuwe woord niet, vink dan het oude weer aan en stel de optie onder **Start** opnieuw in.

<a id="testing-and-tuning"></a>

## Testen en afstellen

1. Open in Panel Assistant 1.1 **Alle panelen → Logboeken** en filter op het logboek **App** van het paneel. Open in 1.0 `http://<panel>:8888/logs`.
2. Laat **Info**-berichten zien en spreek het activeringswoord uit terwijl de spraakassistent luistert.
3. Zoek naar een bijna-treffer, een score onder de drempel. Een voorbeeld is `wake word my_wake_word heard at 0.86, short of its cutoff`.

**De scores blijven vaak net onder de drempel:** verhoog **Activeringsgevoeligheid** op de kaart **Spraak**. Of verlaag `probability_cutoff` in het manifest een beetje.

**De spraakassistent wordt onterecht geactiveerd:** verlaag **Activeringsgevoeligheid** of verhoog `probability_cutoff`. Gebruik in Panel Assistant 1.1 de [activeringsopnamen](/nl/manage/voice-assistant/#wake-clips) om te horen waarop de spraakassistent reageerde.

**Er verschijnt geen bijna-treffer:** controleer of de microfoon werkt en het activeringswoord is geselecteerd. Zeer lage scores komen niet in het logboek.

**De herkenning blijft slecht:** train het model opnieuw met gevarieerdere voorbeelden.

Importeer beide bestanden opnieuw nadat je het manifest of het model hebt gewijzigd. Volg voor een gedeeld activeringswoord in 1.1 de stappen onder [Een gedeeld activeringswoord vervangen](#replacing-a-shared-wake-word).

<a id="training-a-model"></a>

## Een model trainen

Volg het [microWakeWord-trainingsnotebook](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) van Kevin Ahrendt. Je kiest je activeringszin en het notebook maakt gesproken voorbeelden, traint het model en exporteert een `.tflite`-bestand. [Schrijf daarna het bijbehorende manifest](#writing-the-manifest).

Volgens het notebook zijn modellen die met de bijbehorende voorbeelddatasets zijn getraind, geschikt voor persoonlijk, niet-commercieel gebruik.

<a id="writing-the-manifest"></a>

## Het manifest schrijven

Pas dit voorbeeld, het meegeleverde Hey Jarvis-manifest, aan je model aan:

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

| Veld                  | Waarde                                                                                                                                                                             |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`                | `micro`                                                                                                                                                                            |
| `model`               | De naam van het `.tflite`-bestand, zonder pad naar de map                                                                                                                          |
| `probability_cutoff`  | 0 tot 1. Een hogere waarde geeft minder onterechte activeringen, maar ook meer gemiste activeringen. De meegeleverde modellen gebruiken `0.9` tot `0.97`.                          |
| `feature_step_size`   | Hele milliseconden, 1 tot 30 in versie 1.1. De meegeleverde modellen gebruiken 10.                                                                                                 |
| `sliding_window_size` | Het aantal scores waarover het gemiddelde wordt berekend, 1 tot 1.000 in versie 1.1. Een kleiner venster reageert sneller, een groter venster filtert kortstondige ruis beter weg. |
| `wake_word`           | Optioneel. De naam die in de instellingen verschijnt. Standaard is dit de ID.                                                                                                      |
| `tensor_arena_size`   | Optioneel, maximaal 1 MiB                                                                                                                                                          |

`author`, `website`, `trained_languages` en `version` zijn ook optioneel. `minimum_esphome_version` is ESPHome-metadata. Begin met de drempelwaarde en venstergrootte die in de documentatie van je model of in de uitvoer van je notebook worden aanbevolen.
