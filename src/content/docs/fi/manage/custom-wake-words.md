---
title: Omat herätesanat
description: Näin koulutat microWakeWord-mallin, tuot sen paneeliin tai Panel Assistantiin ja hienosäädät sitä.
---

Neljä mukana toimitettua herätesanaa ovat [microWakeWord](https://github.com/kahrendt/microWakeWord)-malleja. Paneelin [puheavustaja](/fi/manage/voice-assistant/) voi käyttää myös yhteensopivia kvantisoituja microWakeWord-malleja, jotka käsittelevät ääntä jatkuvasti. Tässä ohjeessa käydään läpi mallin koulutus, manifesti, tiedostojen tuonti ja tuloksen testaus.

<a id="training-a-model"></a>

## Mallin koulutus

microWakeWord on Kevin Ahrendtin erillinen avoimen lähdekoodin projekti, jolla on Apache-2.0-lisenssi. Projektin [koulutusmuistikirja](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) käy läpi koko prosessin ja toimii virallisena ohjeena. Lyhyesti:

1. **Valitse ilmaus ja luo synteettisiä ääninäytteitä.** Määritä tavoiteilmaus. Muistikirja tuottaa [piper-sample-generator](https://github.com/rhasspy/piper-sample-generator)-työkalulla enintään 1 000 eri äänillä lausuttua näytettä.
2. **Muuntele näytteitä.** Muistikirja muokkaa synteettistä ääntä taajuuskorjauksella, säröllä, sävelkorkeuden muutoksilla ja huoneen impulssivasteeseen perustuvalla konvoluutiolla. Se sekoittaa mukaan myös taustamelua ja musiikkia esimerkkiaineistoista. Näin malli oppii tunnistamaan ilmauksen muustakin kuin yhdestä puhtaasta tallenteesta.
3. **Kouluta malli.** Mallia koulutetaan valittava määrä askelia, minkä jälkeen se muunnetaan erillisiä näytteitä käsittelevästä mallista paneelin käyttämään, ääntä jatkuvasti käsittelevään muotoon. Muistikirjan mukaan koulutus onnistuu Google Colabissa, mutta on selvästi hitaampaa kuin paikallisella grafiikkasuorittimella.
4. **Vie malli tiedostoon.** Koulutettu malli viedään kvantisoituna, jatkuvaan käsittelyyn sopivana TensorFlow Lite -tiedostona. Tuo tämä `.tflite`-tiedosto paneeliin.

Jos ilmaukselle on jo valmis malli, lataa sen JSON-manifesti ja vastaava mallitiedosto luotettavasta lähteestä. Apache-2.0-lisensoitu [ESPHome-herätesanamallien arkisto](https://github.com/esphome/micro-wake-word-models) julkaisee tiedostoparit hakemistossa `models/v2/`. Paneeli tarkistaa silti, voiko sen tunnistusmoottori suorittaa mallin. Muistikirjan mukaan sen esimerkkiaineistoilla koulutetut mallit soveltuvat henkilökohtaiseen, ei-kaupalliseen käyttöön.

<a id="writing-the-manifest"></a>

## Manifestin kirjoittaminen

Jokaiselle herätesanalle tarvitaan pieni JSON-manifesti `.tflite`-tiedoston rinnalle. Ota pohjaksi ESPHomen microWakeWord-muodon versio 2. Muodon mukaisen manifestin on myös täytettävä paneelin rajoitukset.

- Kentän `"type"` arvo on `"micro"`.
- `"model"` sisältää `.tflite`-tiedoston nimen ilman hakemistopolkua.
- `"micro"` sisältää kentät `probability_cutoff` (0–1), `feature_step_size` (positiivinen kokonaisluku millisekunteina) ja `sliding_window_size` (positiivinen kokonaisluku). Paneelisovelluksen ja integraation versiossa 1.1 kahden viimeisen kentän rajat ovat 1–30 ms ja 1–1 000 pistettä. Mukana toimitetut mallit käyttävät 10 ms:n analyysiväliä.

Valinnaisia kenttiä ovat esimerkiksi `wake_word` (käyttöliittymässä näkyvä nimi, oletuksena herätesanan tunnus), `author`, `website`, `trained_languages`, `version` ja `micro.tensor_arena_size` (enintään 1 MiB). Esimerkin `minimum_esphome_version` on ESPHomen metatietoa.

Mukana toimitetun Hey Jarvis -mallin manifesti näyttää, millainen rakenne on:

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

### Arvojen `probability_cutoff` ja `sliding_window_size` valinta

Molemmat asetukset vaikuttavat siihen, kuinka usein paneeli herää turhaan tai ei herää oikeasta ilmauksesta. Sopivat arvot riippuvat mallista:

- **`probability_cutoff`** on tunnistuksen luottamusraja, joka mallin pistemäärän on ylitettävä. Suurempi arvo vähentää heräämistä samankaltaisista äänistä, mutta paneeli voi silloin helpommin olla tunnistamatta oikeaa ilmausta, jos sanot sen hiljaa tai vapaammin. Pienemmällä arvolla vaikutus on päinvastainen. Mukana toimitetuissa malleissa arvo on noin `0.97`. Koulutusmuistikirja neuvoo säätämään rajaa koulutetun mallin todellisen toiminnan perusteella.
- **`sliding_window_size`** määrää, kuinka monen peräkkäisen pistemäärän keskiarvo lasketaan ennen herätystä. Pienempi ikkuna reagoi nopeammin, mutta on herkempi yksittäiselle kohinapiikille. Suurempi ikkuna tasoittaa vaihtelua, mutta herätys viivästyy hieman.

Aloita mallin ohjeissa tai koulutusajossa ehdotetuista arvoista. Tuo malli ja hienosäädä se paneelin lähes tunnistettuja ilmauksia koskevan lokin avulla kohdan [Testaus ja hienosäätö](#testing-and-tuning) mukaan.

<a id="importing-the-model"></a>

## Mallin tuominen

<a id="from-the-panels-configure-page"></a>

### Paneelin määrityssivulta

Käytä tätä tapaa, jos paneelissa on mikrofoni ja hallitset herätesanoja paneelissa. Avaa **Määritä** ja etsi **Puhe**-kortista **Tuo koulutettu herätesana**. Laajenna lisäasetukset, jos ne on suljettu. Jos **Määritä** näyttää tekstin **Muuta: Kaikki paneelit (All panels)**, tuo malli sen sijaan kohdassa **Kaikki paneelit → Asetukset**. Valitse `.json`-manifesti ja `.tflite`-tiedosto yhdessä ja paina **Tuo**. Paneelisovelluksen versiossa 1.0.7 vastaavat valinnat näkyvät englanniksi: **<span lang="en">Configure</span>**, **<span lang="en">Voice</span>**, **<span lang="en">Import trained wake word</span>** ja **<span lang="en">Import</span>**. Jos avaat tässä versiossa tuonnin toiselta laitteelta suoraan paneeliin <span lang="en">Hardened</span>-tilassa, tuonti on hyväksyttävä paneelissa. Paneeli tarkistaa mallin omalla tunnistusmoottorillaan. Jos tarkistus epäonnistuu, aiempi tuotu malli, jolla on sama tunnus, jää käyttöön. Manifesti saa olla enintään 16 KiB ja malli enintään 2 MiB.

Tässä tuontitavassa tunnus johdetaan `.tflite`-tiedoston nimestä. Paneeli käyttää nimeä ilman tiedostopäätettä, muuntaa kirjaimet pieniksi, korvaa jokaisen a–z- ja 0–9-merkkialueiden ulkopuolisten merkkien jonon yhdellä alaviivalla, poistaa alun ja lopun alaviivat ja käyttää enintään 64 merkkiä. Tunnuksen on alettava kirjaimella. Tuonnissa ei voi käyttää mukana toimitetun mallin tunnusta. Onnistunut tuonti samalla tunnuksella korvaa paneeliin aiemmin tuodun mallin.

Paikallisesti tuodun herätesanan voi valita käyttöön. Merkitse se kohdassa **Herätesanat** ja valitse sen putki kohdassa **Herätesanojen putket**. Paneelisovelluksen versiossa 1.0.7 kentät ovat **<span lang="en">Wake words</span>** ja **<span lang="en">Wake word pipelines</span>**. Kun Home Assistant saa paneelin päivitetyt puheasetukset, malli näkyy myös paneelin Assist-entiteetin herätesanavalitsimessa.

<a id="on-several-panels"></a>

### Usealle paneelille

**Integraation versiossa 1.1 ja yhteensopivissa paneelisovelluksissa.** Avaa Panel Assistantin sivupalkista **Kaikki paneelit → Asetukset** ja etsi **Puheavustaja**-kortti. Laajenna lisäasetukset. Valitse kohdassa **Lisää herätyssana** vaihtoehto **Tuo koulutettu herätyssana…** ja paina **Lisää**. Valitse sitten `.json`- ja `.tflite`-tiedostot yhdessä. Tässä tuontitavassa tunnus johdetaan `.json`-tiedoston nimestä. Anna tiedostoille sama nimi ennen tiedostopäätettä, jos tuot mallin myös paikallisesti paneelissa.

Panel Assistant tarkistaa lähetetyt tiedostot ja tallentaa jaetun kopion Home Assistantiin. Se lähettää mallin yhteensopiviin mikrofonillisiin paneeleihin niiden muodostaessa yhteyden, jos paneelit käyttävät yhteisiä puheasetuksia. Kukin paneeli tarkistaa mallin omalla tunnistusmoottorillaan. Panel Assistant valitsee herätesanan myös keskitetysti, jos valittujen sanojen joukossa on tilaa. Tarkista, että sana on valittuna kohdassa **Herätyssanat**, ja valitse sen Assist-prosessi samasta kortista. Jos samalla tunnuksella on Panel Assistantissa jo eri tiedostot, poista ensin jaettu herätesana tai tuo tiedostopari uudella tunnuksella.

**Paneelisovelluksen ja integraation versiossa 1.0.7.** Suoraan paneeliin tuotu malli jää kyseiseen paneeliin. Jos haluat jakaa mallin, valitse paneeli Panel Assistantin sivupalkista ja avaa siellä **<span lang="en">Configure</span>**. Kun paneeli on tarkistanut mallin, Panel Assistant tallentaa jaetun kopion ja lähettää sen muihin yhteensopiviin mikrofonillisiin paneeleihin. Uudempi tuonti sivupalkin kautta samalla tunnuksella voi korvata aiemman jaetun kopion. Valitse herätesana ja sen Assist-prosessi erikseen kussakin paneelissa, jossa haluat käyttää niitä.

Jos Panel Assistant löytää jaetulla tunnuksella eri mallin eikä tunnista sitä aiemmaksi jaetuksi kopioksi, se jättää mallin paikalleen ja näyttää korjausilmoituksen [<span lang="en">Wake word kept</span>](/fi/home-assistant/repairs/#wake-word-kept). Jos paneeli hylkää mallin asennuksessa, etsi ilmoitus [<span lang="en">Wake word refused</span>](/fi/home-assistant/repairs/#wake-word-refused) ja lue syy. Yhteyden puuttumisesta tai asennuskomennosta, jota paneeli ei tue, voi tulla pelkkä varoitus.

<a id="testing-and-tuning"></a>

## Testaus ja hienosäätö

Valitse **Vieraile** paneelin Home Assistant -laitesivulta ja avaa **Lokit**. Jos paneeli on tavoitettavissa suoraan oletusportissa, käytä osoitetta `http://<panel>:8888/logs`. Panel Assistant 1.1:ssä voit myös avata **Kaikki paneelit → Lokit** ja suodattaa näkyviin paneelin **Sovellus**-lokin. Varmista, että lokissa näkyvät tason **Tiedot** viestit. Sano valittu herätesana, kun puheavustaja kuuntelee. Sovellus voi kirjata lähes onnistuneen tunnistuksen, esimerkiksi `wake word my_wake_word heard at 0.86, short of its cutoff`. Merkintä näyttää yrityksen suurimman keskimääräisen pistemäärän. Jos pisteet jäävät toistuvasti hieman alle rajan, kokeile manifestissa hieman pienempää arvoa `probability_cutoff` tai nosta **Herätesanan herkkyys** -asetusta paneelin **Puhe**-kortissa. Versiossa 1.0.7 vastaavat valinnat ovat **<span lang="en">Logs</span>**, **<span lang="en">Wake sensitivity</span>** ja **<span lang="en">Voice</span>**. Jos lähes tunnistetuista ilmauksista ei näy merkintöjä, tarkista, että mikrofoni toimii ja herätesana on valittu. Diagnostiikan rajan alittavista pisteistä ei synny tällaista merkintää. Jos tunnistus toimii edelleen huonosti, kokeile monipuolisempia koulutusnäytteitä. Panel Assistant 1.1:ssä [herätysäänitteillä](/fi/manage/voice-assistant/#herätysäänitteet) voit kuunnella, mikä herätti paneelin, ja ladata herätystä edeltävät äänitteet WAV-tiedostoina herätesanoineen ja pistemäärineen.
