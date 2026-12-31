---
title: Paneelin ohjaus ja Home Assistant -viite
description: Paneelin automaatioon käytettävät Home Assistant -entiteetit ja -palvelut, paneelin omat sivut ja käytöstä poistuva REST API.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Automatisoi paneeli ja seuraa sen tilaa Home Assistantin entiteeteillä ja palveluilla. [REST API on poistumassa käytöstä](#the-rest-api-is-deprecated).

<a id="automating-a-panel-from-home-assistant"></a>

## Paneelin automatisointi Home Assistantilla

- **Toista ääntä tai tee kuulutus.** Kutsu Mediasoitin-entiteetillä toimintoa `media_player.play_media` ja anna URL-osoite tai medialähde. Aseta `announce: true`, kun haluat kuuluttaa käynnissä olevan toiston päälle.
- **Ohjaa toistoa.** Käytä toimintoja `media_player.media_pause`, `media_player.media_play`, `media_player.media_stop` ja `media_player.volume_mute`.
- **Säädä äänenvoimakkuutta.** Käytä kaiuttimella varustetussa paneelissa toimintoa `media_player.volume_set`. Jos paneelissa ei ole kaiutinta, kutsu Äänenvoimakkuus-numeroentiteetillä toimintoa `number.set_value`.
- **Ohjaa näyttöä ja kojelautaa.** Käytä valoentiteettiä Näyttö, tekstientiteettejä Siirry ja Kotikojelauta sekä painiketta Lataa kojelauta uudelleen. Avaa kojelauta kutsumalla Siirry-entiteetillä toimintoa `text.set_value` ja antamalla kojelaudan polku, esimerkiksi `/lovelace/cameras`.
- **Seuraa paneelia.** Seuraa Tila-anturia ja [diagnostiikka-antureita](#diagnostic-sensors) sen sijaan, että kyselisit paneelin tilaa komentosarjalla.

```yaml
action: media_player.play_media
target:
  entity_id: media_player.wall_panel_media_player
data:
  media_content_type: music
  media_content_id: https://example.com/doorbell.mp3
  announce: true
```

Jos haluat toistaa ääntä useassa paneelissa, luettele kaikki Mediasoitin-entiteetit kohdassa `entity_id`.

Äänilähteen HTTPS-osoite tarvitsee varmenteen, joka vastaa osoitetta ja johon paneelin Android luottaa. Itse allekirjoitettu varmenne hylätään, ellei sen myöntäjän (CA) varmennetta ole asennettu paneeliin. Tavallinen HTTP toimii oman verkon luotetuilla lähteillä.

Kun käytössä ovat Panel Assistant 1.1 ja paneelisovellus 1.1, paneeli luottaa myös oman Home Assistantisi varmenteeseen.

<a id="home-assistant-entities"></a>

## Home Assistant -entiteetit

Paneelilla ei ole entiteettejä laitteistolle, joka laiteprofiilin mukaan puuttuu paneelista.

Useimmat asetusentiteetit ovat luonnin jälkeen oletuksena poissa käytöstä. Ota haluamasi entiteetit käyttöön Home Assistantissa paneelin laitesivulla. Paneelin Määritä-sivulla voit jakaa tai piilottaa monien anturien lukemat.

Alla olevat tunnukset ovat englanninkielisen Home Assistantin tunnuksia, ja `<panel>` on paneelin nimi Home Assistantissa. Jos paneeli kuuluu alueeseen, alueen nimi tulee ensin. Aiemmin lisätyt entiteetit säilyttävät tunnuksensa, joten tarkista tunnus ennen käyttöä.

| Entiteetti                                                         | Toiminta                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `light.<panel>_screen`                                             | Näytön käynnistys, sammutus ja kirkkaudensäätö (`0`–`255`) Home Assistantin JSON-valoskeemalla. Profiilin mukaan sammutus katkaisee taustavalon, siirtää Androidin lepotilaan (kuten Meta Portalissa) tai himmentää näytön. PIN-koodilla, kuviolla tai salasanalla suojatun paneelin lukitus on ehkä avattava lepotilasta heräämisen jälkeen. `keyevent`-reittiä käyttävä profiili himmentää tällaisen paneelin näytön lepotilaan siirtymisen sijaan. |
| `light.<panel>_led`                                                | Paneelin RGB-ledi tai ledi, josta voi säätää vain kirkkautta. Joissakin paneeleissa on myös tehosteita.                                                                                                                                                                                                                                                                                                                                               |
| `light.<panel>_button_backlight`                                   | Painikkeiden taustavalo ja sen kirkkaudensäätö, jos profiili määrittää taustavalon.                                                                                                                                                                                                                                                                                                                                                                   |
| `light.<panel>_button_led_1`–`button_led_4`                        | Painikkeiden ledit, jos profiili määrittää ne.                                                                                                                                                                                                                                                                                                                                                                                                        |
| `switch.<panel>_relay_1`–`relay_4`                                 | Releet, jos profiili määrittää ne.                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `text.<panel>_navigate`                                            | Lähettää kojelaudan polun käytössä olevalle renderöintimoottorille. Se voi olla sisäinen renderöintimoottori tai erillinen kojelautasovellus, joka saa polun syvälinkkinä.                                                                                                                                                                                                                                                                            |
| `text.<panel>_home_dashboard`                                      | Polku, jota kojelaudalle palaavat toiminnot käyttävät.                                                                                                                                                                                                                                                                                                                                                                                                |
| `number.<panel>_volume`                                            | Kuulutusten äänenvoimakkuus Androidin musiikkiäänivirrassa `0`–`100` prosenttia. Käytettävissä vain paneelissa, jossa ei ole kaiutinta.                                                                                                                                                                                                                                                                                                               |
| `event.<panel>_button`                                             | Fyysisten painikkeiden tapahtumat, jos tapahtumien sieppaus Androidin esteettömyyspalvelulla on käytössä tai profiili määrittää varmennetun painikereitin.                                                                                                                                                                                                                                                                                            |
| `sensor.<panel>_illuminance`                                       | Ympäristön valaistus lukseina Androidin vakiovaloanturista.                                                                                                                                                                                                                                                                                                                                                                                           |
| `sensor.<panel>_temperature` / `sensor.<panel>_humidity`           | Lämpötila- ja kosteuslukemat Androidin tarjoamasta anturista.                                                                                                                                                                                                                                                                                                                                                                                         |
| `sensor.<panel>_room_temperature` / `sensor.<panel>_room_humidity` | Korvaavat edellä mainitut kaksi entiteettiä, jos profiili määrittää sisäänrakennetun lämpötila- ja kosteusanturin.                                                                                                                                                                                                                                                                                                                                    |
| `binary_sensor.<panel>_proximity`                                  | Kalibroitu läsnäolotila (lähellä tai kaukana). Tila on tuntematon, kunnes paneelin kalibrointiin voi luottaa.                                                                                                                                                                                                                                                                                                                                         |
| `sensor.<panel>_proximity_level`                                   | Läheisyys kalibroidusta kaukoarvosta `0` kalibroituun lähiarvoon `100`.                                                                                                                                                                                                                                                                                                                                                                               |
| `sensor.<panel>_zigbee_gateway_health`                             | Zigbee-yhteensopivissa paneeleissa yhdyskäytävän kunto ja diagnostiikka-attribuutit, joista on poistettu arkaluonteiset tiedot.                                                                                                                                                                                                                                                                                                                       |
| `sensor.<panel>_storage_health`                                    | Tallennustilan ja SQLite-tietokannan kunto. Attribuutit kertovat vapaan tilan, tietokannan kasvun ja eheyden.                                                                                                                                                                                                                                                                                                                                         |
| `camera.<panel>_camera`                                            | Suora kuva ja pysäytyskuvat RTSP:n kautta. Oletuksena pois käytöstä. Käyttöönotto Home Assistantista edellyttää hyväksyntää paneelissa. Käytöstä poistaminen ei vaadi hyväksyntää. Lisäksi tarvitaan Androidin kameran käyttöoikeus ja toimiva kameran käytön ilmaisin.                                                                                                                                                                               |
| `button.<panel>_reload_dashboard`                                  | Lataa sisäisen renderöintimoottorin uudelleen tai käynnistää valitun kojelautasovelluksen uudelleen.                                                                                                                                                                                                                                                                                                                                                  |
| `button.<panel>_reboot`                                            | Käynnistää paneelin uudelleen, jos sovelluksella on siihen korotettuja oikeuksia käyttävä reitti. Sovellus estää uudelleenkäynnistyksen PIN-koodilla, kuviolla tai salasanalla suojatussa paneelissa, koska se voisi käynnistyä uudelleen vasta, kun joku avaisi lukituksen.                                                                                                                                                                          |
| `media_player.<panel>_media_player`                                | Paneelin kaiutin. Toistaa ääntä, kuuluttaa, keskeyttää, jatkaa tai pysäyttää toiston, säätää äänenvoimakkuutta tai mykistää äänen.                                                                                                                                                                                                                                                                                                                    |
| `sensor.<panel>_status`                                            | Paneelin tila, jonka arvot luetellaan alla. Attribuutit ovat `reachable`, `connected`, `build`, `config_hash` ja `home_assistant_state`.                                                                                                                                                                                                                                                                                                              |
| `assist_satellite.<panel>`                                         | Mikrofonilla varustetun paneelin [puheavustaja](/fi/manage/voice-assistant/). Entiteetti on pois käytöstä, kun puheavustaja on pois päältä. Jos otat entiteetin käyttöön paneelin ollessa yhteydessä, puheavustaja käynnistyy. Jos poistat entiteetin itse käytöstä, se pysyy pois käytöstä, kunnes otat sen uudelleen käyttöön.                                                                                                                      |

<a id="status-values"></a>

### Tilan arvot

- `online`
- `connected`: istunto on auki, mutta paneelin tallennettu osoite ei vastaa.
- `restarting_update`, `restarting_settings`, `restarting_recovery`, `restarting_reboot`
- `another_home_assistant`: paneeli on kirjautunut toiseen Home Assistantiin.
- `cannot_reach_home_assistant`
- `not_signed_in`
- `certificate_untrusted`: Panel Assistant 1.1:stä alkaen ilmaisee, ettei paneeli luota Home Assistantin varmenteeseen.

<a id="diagnostic-sensors"></a>

### Diagnostiikka-anturit

Nämä anturit ovat luonnin jälkeen oletuksena poissa käytöstä. Ota haluamasi anturi käyttöön Home Assistantissa paneelin laitesivulla. Jaa sitten anturin lukemat valitsemalla sen vieressä oleva kuvake paneelin Määritä-sivulla.

Antureihin kuuluvat seuraavat:

- Viimeisin käynnistysaika
- Suorittimen käyttöaste, muistin käyttö ja järjestelmäpiirin lämpötila
- IP-osoite, Wi-Fi-verkko, Wi-Fi-signaalin voimakkuus ja Wi-Fi-katkokset (24 h)

Panel Assistant 1.1 ja paneelisovelluksen versio 1.1 lisäävät vielä kaksi. Niiden kuvakkeet näkyvät Määritä-sivun kohdassa **Vianmääritys**, kun lisäasetukset ovat näkyvissä.

- **Sovelluksen käynnistysaika** muuttuu aina, kun paneelisovellus käynnistyy. Jos **Viimeisin käynnistysaika** pysyy samana, Android oli käynnissä koko ajan.
- **Sovelluksen viimeisin lopetussyy** edellyttää Android 11:tä tai uudempaa. Mahdollisia arvoja ovat **Kaatuminen**, **Muisti vähissä** ja **Ei vastaa** sekä Android 14:ssä ja uudemmissa **Sovelluksen päivitys**. **Tuntematon** tarkoittaa, että tieto puuttuu, on epäselvä tai ei vastaa mitään tunnettua syytä.

<a id="added-in-panel-assistant-11"></a>

### Panel Assistant 1.1:ssä lisätyt entiteetit

Nämä edellyttävät myös paneelisovelluksen versiota 1.1.

| Entiteetti                                                             | Toiminta                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mikrofonin mykistys**                                                | Oletuksena julkaistava kytkin mikrofonilla varustetussa paneelissa. Katso [Puheavustaja](/fi/manage/voice-assistant/#settings).                                                                                                                                                                                                                                                                                                                                             |
| **Huoneen melutaso**                                                   | Oletuksena julkaistava anturi. Ilmoittaa lukeman vain, kun **Huoneen melutason anturi** on päällä.                                                                                                                                                                                                                                                                                                                                                                          |
| **Huoneen melutason anturi**, **Mukautuva puheen äänenvoimakkuus**     | Kytkimet, jotka ovat luonnin jälkeen oletuksena poissa käytöstä.                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Mukautuva äänenvoimakkuus hiljaisessa huoneessa**                    | Numeroentiteetti, joka on luonnin jälkeen oletuksena poissa käytöstä.                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Akun varaustaso**, **Akun tila**, **Akun lämpötila**, **Akun kunto** | Anturit vain paneeleissa, joissa on oikea akku.                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Ulkoinen virransyöttö kytketty**                                     | Binäärianturi vain paneeleissa, joissa on oikea akku.                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Paneelin vapaa tallennustila**                                       | Diagnostiikka-anturi, joka ilmoittaa tietojen tallennukseen käytettävissä olevan vapaan tilan. Attribuutit kertovat, mikä tilaa käyttää.                                                                                                                                                                                                                                                                                                                                    |
| **Tallennustilaan kirjoitettu päivässä**                               | Diagnostiikka-anturi näyttää mebitavuina (MiB), kuinka paljon tietoa paneeli on kirjoittanut tallennustilaansa viimeisen vuorokauden aikana. Anturi tulee näkyviin vuorokauden kuluttua vain paneeleissa, jotka pystyvät ilmoittamaan tämän tiedon. Katso [Paneelin tallennustilaan kirjoitettu tietomäärä](/fi/home-assistant/repairs/#panel-storage-writes).                                                                                                              |
| **Tunnista**                                                           | Painike, joka näyttää paneelin nimen hetken koko näytössä ja vilkuttaa paneelin merkkivaloa. Kosketus lopettaa tunnistuksen.                                                                                                                                                                                                                                                                                                                                                |
| **Ele**                                                                | Tapahtumaentiteetti eleille, joiden toiminto suoritetaan Home Assistantissa. Katso [sisäinen renderöintimoottori](/fi/manage/built-in-renderer/).                                                                                                                                                                                                                                                                                                                           |
| **Bluetooth-välityspalvelin**                                          | Kytkin, joka on luonnin jälkeen oletuksena poissa käytöstä ja pois päältä. Se on myös Määritä-sivulla. Välittää paneelin vastaanottamat Bluetooth-mainospaketit Home Assistantin Bluetooth-integraatiolle. Versiosta 1.1.0-rc2 lähtien Home Assistant voi myös muodostaa yhteyden paneelin lähellä oleviin laitteisiin lukuun ottamatta laitteita, joiden kanssa on ensin muodostettava laitepari. Skanneri poistuu, kun kytket toiminnon pois päältä tai poistat paneelin. |
| **Piilota Androidin järjestelmäpalkit**                                | Asetuskytkin, joka on luonnin jälkeen oletuksena poissa käytöstä.                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Kosketustauon viive**                                                | Sekunteina annettava numeroasetus, joka on luonnin jälkeen oletuksena poissa käytöstä.                                                                                                                                                                                                                                                                                                                                                                                      |
| **Kuvakaappaus**, **Nykyinen sivu**                                    | Versiosta 1.1.0-rc2 lähtien kamera, joka näyttää kuvan paneelin näytöstä, ja anturi, joka kertoo avoinna olevan kojelautasivun. Kumpikin on luotaessa pois käytöstä. Kaikki, jotka näkevät Kuvakaappauksen, näkevät paneelin näytön.                                                                                                                                                                                                                                        |
| **Kojelaudan zoomaus**, **Automaattisen kirkkauden yläraja**           | Versiosta 1.1.0-rc2 lähtien prosentteina annettavia lukuarvoasetuksia, jotka ovat luotaessa pois käytöstä. Kirkkausasetus edellyttää valoanturia, jonka lukemia automaattinen kirkkaudensäätö seuraa.                                                                                                                                                                                                                                                                       |
| **Käynnistä hallintapaneelisovellus uudelleen**                        | Versiosta 1.1.0-rc2 lähtien painike, joka on luotaessa pois käytöstä. Katso [käytön edellytykset](/fi/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app).                                                                                                                                                                                                                                                                                          |

<a id="the-panels-own-pages-and-endpoints"></a>

## Paneelin omat sivut ja päätepisteet

Avaa paneeli sivupalkissa valitsemalla Home Assistantissa paneelin laitesivulta **Vieraile**. Jos Home Assistant ei tavoita paneelia, **Vieraile** vie paneelin omaan osoitteeseen.

Voit myös kirjoittaa paneelin osoitteen selaimeen, esimerkiksi `http://<panel>:8888/`. Oletusportti on `8888`.

| Polku                         | Käyttötarkoitus                                                                                                                                                                                                                                                                |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/`                           | Tila, ominaisuudet, diagnostiikka ja kojelaudan esikatselu. Laitteen `configuration_url` osoittaa tänne vain, kun Home Assistant ei tavoita paneelia.                                                                                                                          |
| `/setup`                      | Ensimmäisen käyttökerran ja nollauksen vaiheet kattavat tunnistetiedot, yhteyden, renderöintimoottorin, kotikojelaudan ja entiteettisuodattimen.                                                                                                                               |
| `/configure`                  | Renderöintimoottorin ja paneelin toiminta-asetukset.                                                                                                                                                                                                                           |
| `/profiles`                   | Paneelisovelluksessa 1.0 laiteprofiilin valinta, tarkastus ja YAMLin kirjoittaminen. Paneelisovelluksessa 1.1 sivulle asti pääsevä suora pyyntö palauttaa tilakoodin `404`. Jos käytät Panel Assistant 1.1:tä, valitse Home Assistantissa **Kaikki paneelit** → **Profiilit**. |
| `/entities`                   | Sisäisen renderöintimoottorin entiteettien oppiminen, säännöt ja poikkeukset. Palauttaa tilakoodin `410`, kun Panel Assistant 1.1 hallitsee suodatinta. Valitse silloin Home Assistantissa **Kaikki paneelit** → **Entiteettisuodatin**.                                       |
| `/install`                    | Ohjelmisto-, varmuuskopiointi-, palautus- ja ylläpitotoiminnot.                                                                                                                                                                                                                |
| `/logs`                       | Paneelisovelluksessa 1.0 reaaliaikaiset sovelluslokit, joista on poistettu arkaluonteiset tiedot. Jos käytät Panel Assistant 1.1:tä, valitse Home Assistantissa **Kaikki paneelit** → **Lokit**.                                                                               |
| `/health` ja `/api/v1/health` | Yksirivinen [kuntoraportti](#the-health-line).                                                                                                                                                                                                                                 |
| `/diag` ja `/api/v1/diag`     | Tekstimuotoinen diagnostiikkaraportti. Tarkista sisältö ennen jakamista.                                                                                                                                                                                                       |
| `/ui`                         | Paneelin omien sivujen käyttämä verkkosoketti. Se ei ole komentosarjarajapinta, ja se voi muuttua julkaisujen välillä.                                                                                                                                                         |

Pidä paneelin HTTP-palvelu luotetussa verkossa, äläkä avaa sitä suoraan internetiin. Katso [suojausviite](/fi/reference/security/).

Avaa Määritä-sivun kirjautumislinkki selaimen yksityisessä ikkunassa, niin sinun ei tarvitse kirjoittaa Home Assistantin tunnuksia paneelilla. Kirjautumisen on palattava samaan paneelin osoitteeseen kymmenen minuutin kuluessa.

<a id="the-health-line"></a>

### Kuntorivi

| Kenttä                               | Merkitys                                                                                                                                                                                                                                                   |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ha=<state>`                         | `normal`, `shutting_down`, `starting`, `back_online` tai `connection_lost`. `connection_lost` tarkoittaa, että yhteys katkesi ilman sammutusilmoitusta.                                                                                                    |
| `ha_reason=<reason>`                 | Lähetetään aina kentän `ha` mukana. Arvo on `restart`, `host_reboot`, `core_update` tai `unknown`.                                                                                                                                                         |
| `ha_net=<verdict>`                   | Home Assistant -yhteyden mitattu tila on hyvä, varoitus tai vakava. Sovelluksen käynnistymistä seuraavien kolmen minuutin aikana ilmoitetaan vain `ha_net=settling`.                                                                                       |
| `ha_resp=<healthy\|warning\|severe>` | Home Assistantin vastausnopeus. Varoitus tarkoittaa, että vastausaika ylitti 250 ms yli 5 %:ssa vastauksista ja vähintään kahdessa vastauksessa. Vakavan tilan sääntö on sama, mutta raja on 1 000 ms. Tämä kenttä ei koskaan aiheuta paneelin varoitusta. |
| `ha_net_p95=<ms>`                    | WebSocket-mittausten edestakaisen viiveen 95. prosenttipiste tai `-1`, jos yhteenkään mittauspyyntöön ei saatu vastausta.                                                                                                                                  |
| `ha_net_n=<count>`                   | Mittauspyyntöjen määrä mittausikkunassa.                                                                                                                                                                                                                   |
| `ha_net_miss=<count>`                | Vastauksetta jääneiden mittauspyyntöjen määrä.                                                                                                                                                                                                             |
| `ha_net_age=<ms>`                    | Viimeisimmästä mittauspyyntöön saadusta vastauksesta kulunut aika tai `-1`, jos vastauksia ei ole saatu.                                                                                                                                                   |

Kentät `ha_net` ja `ha_resp` näkyvät, kun paneeli on kirjautunut Home Assistantiin. Ne pysyvät näkyvissä yhteyttä muodostettaessa uudelleen. Kentät puuttuvat, kun mikään paneelin toiminto ei tarvitse yhteyttä tai paneeli on lopettanut yhteyden yrittämisen.

`ha_net` käyttää kuutta viimeisintä ICMP-kaikupyyntöjen (ping) ryhmää ja ottaa huomioon viiveen ja pakettihävikin. Jos ping ei ole tuettu tai yhteenkään pyyntöön ei ole saatu vastausta, arvio perustuu viiden minuutin WebSocket-mittauksiin:

- **Varoitus:** vaille vastausta jää yli 5 % pyynnöistä ja vähintään kaksi pyyntöä.
- **Vakava tila:** kaksi peräkkäistä pyyntöä jää vaille vastausta.

Home Assistantista johtuvia virheitä, kuten uudelleenkäynnistyksen tai palvelimen kuormituksen aiheuttamia virheitä, ei lasketa hävikiksi.

<a id="network-lines-in-the-diagnostics-report"></a>

### Diagnostiikkaraportin verkkotietorivit

| Rivi                                           | Merkitys                                                                                                                                                                                                                         |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `[ha-network]`                                 | Kenttien `ha_net` ja `ha_resp` arviot ilman Home Assistantin osoitetta, verkon nimeä tai yksittäisiä mittaustuloksia.                                                                                                            |
| `[ha-path-probe]`                              | Ping-mittauksen tulos. `state=unsupported` tarkoittaa, ettei Android salli sovelluksen lähettää ping-pyyntöjä. `state=unproven` tarkoittaa, ettei yhteenkään ping-pyyntöön ole vielä saatu vastausta. Tätä ei lasketa hävikiksi. |
| `family=ipv4`, `family=ipv6` tai `family=none` | Osa riviä `[ha-path-probe]`. Ilmaisee Home Assistant -yhteyden osoiteperheen. `none` tarkoittaa, että osoiteperhe on tuntematon.                                                                                                 |

<a id="the-rest-api-is-deprecated"></a>

## REST API on poistumassa käytöstä

Polun `/api/v1` REST API on poistumassa käytöstä. Jos komentosarja kutsuu paneelia näissä osoitteissa, käytä niiden sijaan paneelin [Home Assistant -entiteettejä ja -palveluita](#automating-a-panel-from-home-assistant).

| Vastaus | JSON-kenttä `error` | Milloin                              |
| ------- | ------------------- | ------------------------------------ |
| `410`   | `gone`              | Polku on poistettu käytöstä.         |
| `403`   | `rest_api_off`      | **REST API** -asetus on pois päältä. |

Paneelisovelluksessa 1.1 **REST API** on oletuksena pois käytöstä, kun Panel Assistant 1.1 hallitsee paneelia. Kuntotiedot ja diagnostiikka pysyvät käytettävissä omien tarkistustensa mukaisesti. Sama koskee paneelin omia pyyntöjä ja Panel Assistantille sallittuja lukupyyntöjä.

Kun **REST API** on pois käytöstä, paneelin sisäisiä sivuja voi toiselta laitteelta vain lukea. Tee muutokset paneelissa tai Panel Assistantin sivupalkissa.

Jos varmuuskopion palautus jää kesken, **REST API** otetaan käyttöön. Loppuun suoritettu palautus säilyttää asetuksen ennallaan. Katso [Jos palautus jää kesken](/fi/manage/updates-and-recovery/#if-a-restore-does-not-complete).

<a id="pairing-and-discovery"></a>

## Pariliitos ja laitteiden löytäminen

Paneeli ilmoittaa verkossasi palvelun `_ha-paneld._tcp.local.` sekä versionsa, ominaisuutensa, reittinsä ja näyttönimensä. Diagnostiikka varoittaa, jos ilmoitus katoaa ja uudet yritykset epäonnistuvat.
