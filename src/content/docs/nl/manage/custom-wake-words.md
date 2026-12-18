---
title: Eigen activeringswoorden
description: Een eigen activeringswoord trainen met microWakeWord, op een paneel importeren, over meerdere panelen verspreiden en afstellen.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

De vier meegeleverde activeringswoorden zijn [microWakeWord](https://github.com/kahrendt/microWakeWord)-modellen. De [spraakassistent](/nl/manage/voice-assistant/) van een paneel kan ook compatibele, gekwantiseerde microWakeWord-streamingmodellen gebruiken. Deze pagina gaat over trainen, het manifest, het importeren van de bestanden en het testen.

## Een model trainen

microWakeWord is een afzonderlijk opensourceproject van Kevin Ahrendt met een Apache-2.0-licentie. Het [trainingsnotebook](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) doorloopt het hele proces en is de gezaghebbende referentie. In grote lijnen:

1. **Kies een zin en genereer synthetische voorbeelden.** Je stelt de doelzin in en het notebook gebruikt [piper-sample-generator](https://github.com/rhasspy/piper-sample-generator) om tot 1.000 uitgesproken voorbeelden met verschillende stemmen te synthetiseren.
2. **Breid de voorbeelden uit.** Het notebook voegt effecten aan de synthetische audio toe (equalisatie, vervorming, toonhoogteverschuiving, convolutie met ruimte-impulsresponsen en achtergrondgeluid en muziek uit voorbeelddatasets met audio), zodat het model niet alleen één schone opname leert herkennen.
3. **Train.** Het model traint een instelbaar aantal stappen en wordt daarna van een niet-streamend model omgezet naar de streamende vorm die het paneel werkelijk uitvoert. Volgens het notebook is trainen in Google Colab bruikbaar, maar merkbaar trager dan met een lokale GPU.
4. **Exporteer.** Het getrainde model wordt geëxporteerd als een gekwantiseerd, streamend TensorFlow Lite-bestand. Dit is het `.tflite`-bestand dat je importeert.

Is er al een kant-en-klaar model voor je zin, download dan het JSON-manifest en het bijbehorende model uit een bron die je vertrouwt. De [ESPHome-repository met activeringswoordmodellen](https://github.com/esphome/micro-wake-word-models) met Apache-2.0-licentie publiceert zulke paren onder `models/v2/`. Het paneel controleert nog steeds of zijn engine het model kan uitvoeren. Volgens het notebook zijn modellen die met zijn voorbeelddatasets zijn getraind geschikt voor persoonlijk, niet-commercieel gebruik.

## Het manifest schrijven

Elk activeringswoord heeft naast het `.tflite`-bestand een klein JSON-manifest nodig. Gebruik de microWakeWord-indeling versie 2 van ESPHome als uitgangspunt. Ook een manifest in die indeling moet binnen de limieten van het paneel blijven.

- `"type"`: altijd `"micro"`.
- `"model"`: de naam van het `.tflite`-bestand (zonder schuine strepen).
- `"micro"` bevat `probability_cutoff` (0 tot 1), `feature_step_size` (een positief geheel getal in milliseconden) en `sliding_window_size` (een positief geheel getal). In versie 1.1 beperken de paneel-app en integratie deze laatste twee waarden respectievelijk tot 1–30 ms en 1–1.000 scores. De meegeleverde modellen gebruiken een stap van 10 ms.

Optionele velden: `wake_word` (de zin die in de interface wordt getoond; standaard de id van het activeringswoord als het ontbreekt), `author`, `website`, `trained_languages`, `version` en `micro.tensor_arena_size` (tot 1 MiB). `minimum_esphome_version` in het voorbeeld is ESPHome-metadata.

Dit is het meegeleverde Hey Jarvis-manifest als voorbeeld van de structuur:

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

### `probability_cutoff` en `sliding_window_size` kiezen

Beide wegen onterechte tegen gemiste activeringen af. Geen van beide heeft één juiste waarde voor elk model:

- **`probability_cutoff`** is de betrouwbaarheidsdrempel die het model moet overschrijden om een detectie te melden. Verhoog je die, dan reageert het paneel minder vaak op iets wat alleen op de zin lijkt, maar mist het ook eerder een echte, zachtere of losser uitgesproken versie. Verlagen geeft de omgekeerde afweging. De meegeleverde modellen zitten rond `0.97`; het trainingsnotebook adviseert de drempel aan te passen op basis van de werkelijke prestaties van je model, in plaats van te veronderstellen dat één getal past.
- **`sliding_window_size`** bepaalt hoeveel opeenvolgende modelscores worden gemiddeld voordat het paneel beslist te reageren. Een kleiner venster reageert sneller maar is gevoeliger voor één ruispiek; een groter venster vlakt die af ten koste van een iets tragere reactie.

Begin met de waarden die de documentatie van je model of je notebookrun voorstelt, importeer het en stel het daarna af met het eigen logboek van bijna-treffers, zoals beschreven bij [Testen en afstellen](#testen-en-afstellen).

## Het model importeren

### Via de pagina Configureren van het paneel

Gebruik deze methode op een paneel met een microfoon waarvan je de activeringswoorden op het paneel beheert. Open **Configureren** en zoek op de kaart **Spraak** naar **Getraind activeringswoord importeren**. Klap de geavanceerde instellingen zo nodig open. Toont **Configureren** de tekst **Wijzigen in All panels**, importeer dan via **Alle panelen → Instellingen**. Selecteer het `.json`-manifest en het `.tflite`-bestand samen en klik op **Importeren**. In versie 1.0.7 van de paneel-app moet je op het paneel toestemming geven als je de import op afstand rechtstreeks op een paneel in de Hardened-modus opent. Het paneel valideert het model met zijn eigen engine. Mislukt de controle, dan blijft een eerder geïmporteerde kopie met dezelfde ID behouden. Het manifest mag maximaal 16 KiB groot zijn, het model 2 MiB.

Deze methode leidt de ID af van de naam van het `.tflite`-bestand. Het paneel maakt de bestandsnaam zonder extensie klein, vervangt reeksen tekens buiten a–z en 0–9 door underscores, verwijdert underscores aan het begin en einde en gebruikt maximaal 64 tekens. De ID moet met een letter beginnen. De ID van een meegeleverd activeringswoord hergebruiken kan niet. Een geslaagde import met dezelfde ID vervangt de eerder geïmporteerde kopie op dat paneel.

Na een lokale import kun je het activeringswoord kiezen. Vink het aan onder **Activeringswoorden** en kies de pipeline onder **Pipelines voor activeringswoorden**. Als Home Assistant de bijgewerkte spraakconfiguratie van het paneel ontvangt, verschijnt het model ook in de lijst met activeringswoorden van de Assist-entiteit van het paneel.

### Op meerdere panelen

**Met versie 1.1 van de integratie en compatibele paneel-apps.** Open in de Panel Assistant-zijbalk **Alle panelen → Instellingen** en zoek de kaart **Spraakassistent**. Klap de geavanceerde instellingen open. Kies onder **Activeringswoord toevoegen** de optie **Getraind model voor een activeringswoord importeren…**, klik op **Toevoegen** en selecteer het `.json`- en `.tflite`-bestand samen. Bij deze methode is de ID gebaseerd op de naam van het `.json`-bestand. Geef beide bestanden dezelfde naam vóór de extensie als je ook lokaal op een paneel importeert.

Panel Assistant controleert de upload en bewaart de gedeelde kopie in Home Assistant. Het stuurt het model bij verbinding naar compatibele panelen met een microfoon die de gedeelde spraakinstellingen volgen. Elk paneel controleert het model met zijn eigen engine. Panel Assistant selecteert het activeringswoord ook centraal als er nog plaats is. Controleer of het onder **Activeringswoorden** is geselecteerd en kies de pipeline op dezelfde kaart. Bewaart Panel Assistant al andere bestanden onder die ID, verwijder dan eerst het gedeelde activeringswoord of importeer een paar met een nieuwe ID.

**Met versie 1.0.7 van de paneel-app en de integratie.** Een import rechtstreeks op een paneel blijft op dat paneel. Selecteer in de Panel Assistant-zijbalk een paneel en kies **Configureren** om het model te delen. Zodra dat paneel het model heeft gevalideerd, bewaart Panel Assistant een gedeelde kopie en stuurt het die naar andere compatibele panelen met een microfoon. Een nieuwere import via de zijbalk kan een eerder gedeelde kopie met dezelfde ID vervangen. Selecteer het activeringswoord en de pipeline afzonderlijk op elk paneel om het te gebruiken.

Vindt Panel Assistant onder de gedeelde ID een ander model dat het niet herkent als een eerdere gedeelde kopie, dan laat het dat model staan en meldt het een [reparatie voor het behouden activeringswoord](/nl/home-assistant/repairs/#wake-word-kept). Weigert het paneel het model tijdens de installatie, zoek dan de [reparatie voor het geweigerde activeringswoord](/nl/home-assistant/repairs/#wake-word-refused) en lees de reden. Bij een ontbrekende verbinding of een niet-ondersteunde installatieopdracht kan het bij een waarschuwing blijven.

## Testen en afstellen

Kies **Bezoeken** op de apparaatpagina van het paneel in Home Assistant en open **Logs**. Kun je het paneel direct bereiken op de standaardpoort, gebruik dan `http://<panel>:8888/logs`. In Panel Assistant 1.1 kun je ook **Alle panelen → Logboeken** openen en filteren op het paneel en de bron **App**. Zorg dat het logboek **Info**-berichten toont. Spreek een geselecteerd activeringswoord uit terwijl de spraakassistent luistert. De app kan een bijna-treffer vastleggen, bijvoorbeeld `wake word my_wake_word heard at 0.86, short of its cutoff`, met de hoogste gemiddelde score van die poging. Blijven de scores net onder de drempel, probeer dan een iets lagere `probability_cutoff` in het manifest of verhoog **Activeringsgevoeligheid** op de kaart **Spraak** van het paneel. Zie je geen bijna-treffer, controleer dan de microfoon en de selectie van het activeringswoord. Scores onder de diagnosedrempel leveren geen regel voor een bijna-treffer op. Blijft de herkenning slecht, probeer dan gevarieerdere trainingsvoorbeelden. In Panel Assistant 1.1 bewaren [opnamen vóór activering](/nl/manage/voice-assistant/#opnamen-vóór-activering) het geluid vóór de activering. Zo kun je horen waarop het paneel reageerde en de opnamen als WAV-bestanden downloaden met het activeringswoord en de score.
