---
title: Egna väckningsord
description: Träna en microWakeWord-modell, importera den på en panel eller via Panel Assistant och finjustera den.
---

De fyra medföljande väckningsorden är [microWakeWord](https://github.com/kahrendt/microWakeWord)-modeller. Panelens [röstassistent](/sv/manage/voice-assistant/) kan även använda kompatibla kvantiserade microWakeWord-modeller som bearbetar ljudet löpande. Här beskrivs träningen, manifestet, hur du importerar filerna och hur du testar resultatet.

<a id="training-a-model"></a>

## Träna en modell

microWakeWord är ett separat projekt med öppen källkod av Kevin Ahrendt och licensieras under Apache-2.0. Projektets [träningsnotebook](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) går igenom hela processen och är den officiella referensen. I korthet:

1. **Välj en fras och skapa syntetiska ljudprov.** Du anger målfrasen och notebooken använder [piper-sample-generator](https://github.com/rhasspy/piper-sample-generator) för att skapa upp till 1 000 talade exempel med olika röster.
2. **Variera ljudproven.** Notebooken bearbetar ljudet med equalizer, distorsion, tonhöjdsändringar och faltning med rumsimpulssvar. Den blandar också in bakgrundsljud och musik från exempeldataset. På så vis lär sig modellen att känna igen mer än en enda ren inspelning.
3. **Träna modellen.** Modellen tränas i ett antal steg som du kan ställa in. Den omvandlas sedan från en modell som bearbetar färdiga ljudavsnitt till den strömmande form som panelen kör. Enligt notebooken fungerar träning i Google Colab, men det går märkbart långsammare än med en lokal GPU.
4. **Exportera.** Den tränade modellen exporteras som en kvantiserad TensorFlow Lite-fil för löpande bearbetning. Det är den här `.tflite`-filen du ska importera.

Om det redan finns en modell för din fras kan du hämta JSON-manifestet och motsvarande modell från en källa du litar på. [ESPHome:s modellarkiv för väckningsord](https://github.com/esphome/micro-wake-word-models) har licensen Apache-2.0 och publicerar filparen under `models/v2/`. Panelen kontrollerar ändå om dess motor kan köra modellen. Notebooken beskriver modeller tränade på exempeldataseten som lämpliga för privat, icke-kommersiell användning.

<a id="writing-the-manifest"></a>

## Skriv manifestet

Varje väckningsord behöver ett litet JSON-manifest tillsammans med sin `.tflite`-fil. Utgå från version 2 av ESPHome:s microWakeWord-format. Manifestet måste också hålla sig inom panelens gränser.

- `"type"` ska vara `"micro"`.
- `"model"` är filnamnet på `.tflite`-filen, utan sökväg.
- `"micro"` innehåller `probability_cutoff` (0 till 1), `feature_step_size` (ett positivt heltal i millisekunder) och `sliding_window_size` (ett positivt heltal). Version 1.1 av panelappen och integrationen begränsar de två sistnämnda värdena till 1–30 ms respektive 1–1 000 poäng. De medföljande modellerna använder ett analyssteg på 10 ms.

Valfria fält är bland annat `wake_word` (namnet som visas i gränssnittet, som standard väckningsordets ID), `author`, `website`, `trained_languages`, `version` och `micro.tensor_arena_size` (upp till 1 MiB). `minimum_esphome_version` i exemplet är metadata för ESPHome.

Det medföljande manifestet för Hey Jarvis visar hur formatet ser ut:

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

### Välj värden för `probability_cutoff` och `sliding_window_size`

Båda värdena påverkar avvägningen mellan falska och missade väckningar. Rätt värde beror på modellen:

- **`probability_cutoff`** är gränsen som modellens tillförlitlighetspoäng måste passera för att frasen ska räknas som igenkänd. Ett högre värde gör att panelen mer sällan vaknar av något som bara låter likt frasen. Samtidigt kan den lättare missa frasen när du säger den tystare eller mindre tydligt. Ett lägre värde ger motsatt effekt. De medföljande modellerna ligger runt `0.97`. Träningsnotebooken rekommenderar att du justerar gränsen utifrån hur den tränade modellen faktiskt fungerar.
- **`sliding_window_size`** anger hur många poäng i följd som räknas samman till ett medelvärde innan panelen reagerar. Ett mindre fönster reagerar snabbare, men påverkas lättare av en enstaka brustopp. Ett större fönster jämnar ut sådana toppar, men reagerar något långsammare.

Utgå från värdena i modellens dokumentation eller från träningskörningen. Importera modellen och finjustera den med hjälp av panelens logg över nästan igenkända väckningsord enligt [Testa och finjustera](#testing-and-tuning).

<a id="importing-the-model"></a>

## Importera modellen

<a id="from-the-panels-configure-page"></a>

### Från panelens konfigurationssida

Använd den här vägen om panelen har mikrofon och du hanterar väckningsorden på själva panelen. På sidan **Konfigurera** finns **Importera ett tränat väckningsord** på kortet **Röst**. Öppna de avancerade inställningarna om de är hopfällda. Om **Konfigurera** visar **Ändra i All panels (Alla paneler)** använder du i stället **Alla paneler → Inställningar** för att importera. Välj manifestet `.json` och filen `.tflite` tillsammans och tryck på **Importera**. I panelappens version 1.0.7 visas motsvarande kontroller på engelska, **<span lang="en">Configure</span>**, **<span lang="en">Voice</span>**, **<span lang="en">Import trained wake word</span>** och **<span lang="en">Import</span>**. Om du i den versionen öppnar panelens import direkt från en annan enhet i läget <span lang="en">Hardened</span> måste importen godkännas på själva panelen. Panelen validerar modellen med sin egen motor. Om valideringen misslyckas blir en tidigare importerad kopia med samma ID kvar. Manifestet får vara högst 16 KiB och modellen högst 2 MiB.

Här hämtas ID:t från filnamnet på `.tflite`-filen. Panelen använder filnamnet utan filändelse, gör bokstäverna gemena, ersätter varje följd av tecken utanför a–z och 0–9 med ett understreck, tar bort inledande och avslutande understreck och använder högst 64 tecken. ID:t måste börja med en bokstav. Ett medföljande ID får inte användas vid import. En lyckad import med samma ID ersätter den tidigare importerade kopian på panelen.

Efter en lokal import är väckningsordet valbart. Markera det under **Väckningsord** och välj röstflöde under **Röstflöden per väckningsord**. I version 1.0.7 heter de **<span lang="en">Wake words</span>** och **<span lang="en">Wake word pipelines</span>**. När Home Assistant får panelens uppdaterade röstinställningar visas modellen även bland väckningsorden i panelens Assist-entitet.

<a id="on-several-panels"></a>

### På flera paneler

**Med integrationen i version 1.1 och kompatibla panelappar.** Öppna **Alla paneler → Inställningar** i Panel Assistant-sidofältet och hitta kortet **Röstassistent**. Öppna de avancerade inställningarna. Under **Lägg till ett väckningsord** väljer du **Importera ett tränat väckningsord…** och trycker på **Lägg till**. Välj sedan `.json`- och `.tflite`-filerna tillsammans. Här hämtas ID:t från `.json`-filens namn. Ge filerna samma namn före filändelsen om du också importerar lokalt på panelen.

Panel Assistant kontrollerar uppladdningen och sparar den delade kopian i Home Assistant. Modellen skickas till kompatibla paneler med mikrofon som följer de gemensamma röstinställningarna när de ansluter. Varje panel kontrollerar modellen med sin egen motor. Panel Assistant väljer också väckningsordet centralt om det finns plats bland de valda orden. Kontrollera att det är markerat under **Väckningsord** och välj dess röstflöde på samma kort. Om Panel Assistant redan har andra filer med samma ID tar du först bort det delade väckningsordet eller importerar ett filpar med ett nytt ID.

**Med panelappen och integrationen i version 1.0.7.** En import direkt på en panel stannar på den panelen. Om du vill dela den väljer du en panel i Panel Assistant-sidofältet och öppnar **<span lang="en">Configure</span>** där. När panelen har validerat modellen sparar Panel Assistant en delad kopia och skickar den till andra kompatibla paneler med mikrofon. En nyare import via sidofältet med samma ID kan ersätta en tidigare delad kopia. Välj väckningsord och röstflöde separat på varje panel där du vill använda dem.

Om Panel Assistant hittar en annan modell med det delade ID:t och inte känner igen den som en tidigare delad kopia, lämnar den modellen på plats och visar reparationsärendet [<span lang="en">Wake word kept</span>](/sv/home-assistant/repairs/#wake-word-kept). Om panelen avvisar modellen vid installation, leta efter [<span lang="en">Wake word refused</span>](/sv/home-assistant/repairs/#wake-word-refused) och läs orsaken. Om anslutningen saknas eller installationskommandot inte stöds kan det hända att du bara får en varning.

<a id="testing-and-tuning"></a>

## Testa och finjustera

Välj **Besök** på panelens enhetssida i Home Assistant och öppna **Loggar**. Om panelen går att nå direkt på standardporten kan du använda `http://<panel>:8888/logs`. I Panel Assistant 1.1 kan du också öppna **Alla paneler → Loggar** och filtrera fram panelens **App**-logg. Kontrollera att loggen visar meddelanden på nivån **Info**. Säg ett valt väckningsord när röstassistenten lyssnar. Om ordet nästan kändes igen kan appen logga exempelvis `wake word my_wake_word heard at 0.86, short of its cutoff`. Värdet är försökets högsta medelpoäng. Om poängen ofta hamnar precis under gränsen kan du prova ett något lägre `probability_cutoff` i manifestet eller höja **Känslighet för väckningsord** på panelens kort **Röst**. I panelappens version 1.0.7 heter de här kontrollerna **<span lang="en">Logs</span>**, **<span lang="en">Wake sensitivity</span>** och **<span lang="en">Voice</span>**. Om inga nästan igenkända ord loggas, kontrollera att mikrofonen fungerar och att väckningsordet är valt. Poäng under diagnostikens gräns ger ingen sådan loggrad. Prova mer varierade träningsprov om igenkänningen fortfarande fungerar dåligt. I Panel Assistant 1.1 kan [ljudklipp före väckning](/sv/manage/voice-assistant/#ljudklipp-före-väckning) spara ljudet före en väckning, så att du kan höra vad panelen reagerade på och ladda ned klippen som WAV-filer med väckningsord och poäng.
