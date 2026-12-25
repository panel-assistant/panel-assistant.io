---
title: Omat herätesanat
description: Tuo microWakeWord-malli paneeleihin, testaa ja hienosäädä sitä tai kouluta oma malli.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Tarvitset kaksi tiedostoa. Toinen on manifesti eli pieni `.json`-tiedosto, joka kuvaa mallin. Toinen on `.tflite`-tiedosto, joka sisältää manifestia vastaavan kvantisoidun, ääntä jatkuvasti käsittelevän [microWakeWord](https://github.com/kahrendt/microWakeWord)-mallin.

Lataa yhteensopiva tiedostopari luotettavasta lähteestä, kuten [ESPHome-herätesanamallien arkiston](https://github.com/esphome/micro-wake-word-models) hakemistosta `models/v2/`. Voit myös [kouluttaa oman mallin](#training-a-model).

<a id="importing-the-model"></a>

## Mallin tuominen

Avaa **Määritä** paneelissa, jossa on mikrofoni. Jos **Puhe**-kortissa näkyy **Muuta kohdassa Kaikki paneelit**, tuo malli kaikkiin paneeleihin. Muussa tapauksessa tuo se yhteen paneeliin.

<a id="on-all-panels-panel-assistant-11"></a>

### Kaikkiin paneeleihin (Panel Assistant 1.1)

1. Avaa Panel Assistantin sivupalkista **Kaikki paneelit → Asetukset**.
2. Laajenna **Puheavustaja**-kortin lisäasetukset. Valitse kohdassa **Lisää herätesana** vaihtoehto **Tuo koulutettu herätesana…** ja paina **Lisää**.
3. Valitse `.json`- ja `.tflite`-tiedostot yhdessä.
4. Tarkista, että uusi sana on valittuna kohdassa **Herätesanat**, ja valitse sen [putki](/fi/manage/voice-assistant/#wake-words-and-pipelines) saman kortin kohdassa **Käynnistää**.

Panel Assistant lähettää mallin yhteensopiviin mikrofonillisiin paneeleihin niiden muodostaessa yhteyden, jos paneelit käyttävät yhteisiä puheasetuksia.

Herätesanan tunnus johdetaan `.json`-tiedoston nimestä. Jos samalla tunnuksella on jo eri tiedostot, noudata kohdan [Jaetun herätesanan korvaaminen](#replacing-a-shared-wake-word) ohjeita.

<a id="on-one-panel"></a>

### Yhteen paneeliin

Kun tuot mallin Panel Assistantin sivupalkin kautta, malli jaetaan myös muihin yhteensopiviin mikrofonillisiin paneeleihin. Tuonti voi korvata jaetun mallin, jolla on sama tunnus. Jos haluat tuoda mallin vain tähän paneeliin, avaa paneeli suoraan osoitteessa `http://<panel>:8888`.

1. Etsi paneelin **Määritä**-sivulla **Puhe**-kortin lisäasetuksista **Tuo koulutettu herätesana**.
2. Valitse `.json`- ja `.tflite`-tiedostot yhdessä ja paina **Tuo**. Jos avasit Hardened-tilassa olevan paneelin suoraan toiselta laitteelta, hyväksy tuonti kyseisessä paneelissa.
3. Merkitse herätesana kohdassa **Herätesanat** ja valitse sen putki kohdassa **Herätesanojen putket**. Tee tämä versiossa 1.0 jokaisessa paneelissa, jossa haluat käyttää herätesanaa.

Tässä tuontitavassa tunnus johdetaan `.tflite`-tiedoston nimestä. Tunnuksen on alettava kirjaimella, eikä se saa olla sama kuin mukana toimitetun herätesanan tunnus. Kun tuot mallin uudelleen samalla tunnuksella, se korvaa aiemman kopion, paitsi jos paneeli ei pysty suorittamaan uutta mallia.

Manifesti saa olla enintään 16 KiB ja malli enintään 2 MiB.

<a id="if-a-panel-does-not-take-the-model"></a>

### Jos paneeli ei hyväksy mallia

Etsi Home Assistantin korjauksista ilmoitus [Herätesana säilytettiin](/fi/home-assistant/repairs/#wake-word-kept) tai [Herätesana hylättiin](/fi/home-assistant/repairs/#wake-word-refused). Jos paneeliin ei ole yhteyttä, korjausilmoitusta ei välttämättä näy.

<a id="replacing-a-shared-wake-word"></a>

### Jaetun herätesanan korvaaminen

Panel Assistant 1.1:ssä:

1. Nimeä `.json`-tiedosto uudelleen. Pelkän `.tflite`-tiedoston nimeäminen uudelleen ei riitä.
2. Avaa **Kaikki paneelit → Asetukset** ja tuo molemmat tiedostot **Puheavustaja**-kortin lisäasetuksissa.
3. Tee uudelle herätesanalle kohdassa **Käynnistää** sama valinta kuin vanhalle ja poista sitten vanhan herätesanan valinta. Jos molemmilla on sama nimi, vanha on uuden yläpuolella.
4. Kun uusi herätesana toimii paneeleissasi, valitse vanhan kohdalla **Poista**. Se poistaa vanhan herätesanan kaikista paneeleista. Jos uusi ei toimi, valitse vanha uudelleen ja määritä sen **Käynnistää**-asetus uudelleen.

<a id="testing-and-tuning"></a>

## Testaus ja hienosäätö

1. Avaa Panel Assistant 1.1:ssä **Kaikki paneelit → Lokit** ja suodata näkyviin paneelin **Sovellus**-loki. Avaa versiossa 1.0 `http://<panel>:8888/logs`.
2. Näytä **Tiedot**-tason viestit ja sano sitten herätesana, kun puheavustaja kuuntelee.
3. Etsi lähes onnistunut tunnistus eli pistemäärä, joka jäi alle tunnistusrajan. Esimerkki on `wake word my_wake_word heard at 0.86, short of its cutoff`.

**Pisteet jäävät usein hieman alle rajan:** nosta **Herätesanan herkkyys** -asetusta **Puhe**-kortissa. Voit myös pienentää manifestin `probability_cutoff`-arvoa hieman.

**Paneeli herää turhaan:** pienennä **Herätesanan herkkyys** -asetusta tai suurenna `probability_cutoff`-arvoa. Panel Assistant 1.1:ssä voit kuunnella [herätysäänitteistä](/fi/manage/voice-assistant/#wake-clips), mikä herätti paneelin.

**Lähes onnistuneita tunnistuksia ei näy:** tarkista, että mikrofoni toimii ja herätesana on valittu. Hyvin pieniä pistemääriä ei kirjata lokiin.

**Tunnistus toimii edelleen huonosti:** kouluta malli uudelleen monipuolisemmilla näytteillä.

Kun olet muuttanut manifestia tai mallia, tuo molemmat tiedostot uudelleen. Jos kyseessä on jaettu herätesana versiossa 1.1, noudata kohdan [Jaetun herätesanan korvaaminen](#replacing-a-shared-wake-word) ohjeita.

<a id="training-a-model"></a>

## Mallin koulutus

Noudata Kevin Ahrendtin [microWakeWord-koulutusmuistikirjan](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) ohjeita. Määritä haluamasi ilmaus. Muistikirja tuottaa puhenäytteet, kouluttaa mallin ja vie sen `.tflite`-tiedostoon. [Kirjoita sitten mallin manifesti](#writing-the-manifest).

Muistikirjan mukaan sen esimerkkiaineistoilla koulutetut mallit soveltuvat henkilökohtaiseen, ei-kaupalliseen käyttöön.

<a id="writing-the-manifest"></a>

## Manifestin kirjoittaminen

Muokkaa tätä esimerkkiä eli mukana toimitetun Hey Jarvis -mallin manifestia omaan malliisi sopivaksi:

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

| Kenttä                | Arvo                                                                                                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`                | `micro`                                                                                                                                                 |
| `model`               | `.tflite`-tiedoston nimi ilman hakemistopolkua                                                                                                          |
| `probability_cutoff`  | 0–1. Suurempi arvo vähentää turhia herätyksiä, mutta useampi herätesana jää tunnistamatta. Mukana toimitetuissa malleissa arvo on `0.9`–`0.97`.         |
| `feature_step_size`   | Kokonaisina millisekunteina, versiossa 1.1 välillä 1–30. Mukana toimitetuissa malleissa arvo on 10.                                                     |
| `sliding_window_size` | Keskiarvoon laskettavien pistemäärien määrä, versiossa 1.1 1–1 000. Pienempi arvo nopeuttaa reagointia, suurempi suodattaa paremmin lyhyet häiriöäänet. |
| `wake_word`           | Valinnainen. Asetuksissa näkyvä nimi, oletuksena tunnus.                                                                                                |
| `tensor_arena_size`   | Valinnainen, enintään 1 MiB                                                                                                                             |

Myös `author`, `website`, `trained_languages` ja `version` ovat valinnaisia. `minimum_esphome_version` on ESPHomen metatietoa. Aloita mallin ohjeissa tai muistikirjan koulutusajossa ehdotetuista tunnistusrajan ja ikkunan koon arvoista.
