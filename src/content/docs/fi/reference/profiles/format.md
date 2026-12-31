---
title: Profiilin muoto ja yhteensopivuus
description: Yleiskatsaus skeeman 2 paneeliprofiilien kenttiin, arvoihin ja rajoihin sekä paneelisovelluksen noudattamiin täsmäytys- ja yhteensopivuussääntöihin.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Ota pohjaksi [yhteisön tekemä suppea esimerkkiprofiili](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) ja muokkaa alla kuvattuja kenttiä. Tarkista sitten tiedosto paneelilla, jolla sitä käytetään:

- **Panel Assistant 1.1 ja paneelisovellus 1.1:** avaa **Kaikki paneelit** → **Profiilit**. Valitse paneeli kohdassa **Tarkistuspaneeli** ja valitse sitten **Tarkista**.
- **Paneelisovellus 1.0:** avaa paneelin **Profiili**-sivu ja valitse **Validoi YAML**.

Tarkista tiedosto sillä sovellusversiolla, joka aktivoi profiilin. Tämä sivu on yleiskatsaus. Kyseisen version skeema ja ajuriluettelo määrittävät kaikki kentät ja sallitut arvot. Katso tarkat vaiheet sivulta [Ajonaikaiset paneeliprofiilit](/fi/reference/profiles/).

Jos tarkistus epäonnistuu, siirry virheilmoituksessa mainittuun kenttäpolkuun ja riville. Katso [YAML-tiedoston tuonti ei onnistu](/fi/reference/profiles/testing/#the-yaml-will-not-import).

<a id="writing-rules"></a>

## Kirjoitussäännöt

- Kenttien nimet kirjoitetaan pienaakkosin muodossa `snake_case`. Arvoissa kirjainkoko merkitsee, ellei kentän kuvaus sano muuta.
- Paneelisovellukselle tuntemattomat kentät, toistuvat avaimet, aliakset ja rekursiiviset avaimet ovat virheitä.
- YAML-tunnisteilla ei voi luoda olioita. Säännöllisiä lausekkeita ei tueta.
- Pakollisen kentän arvo ei voi olla null. Jätä valinnainen kenttä pois, jos et tiedä sen arvoa.
- Tyhjät merkkijonot, luettelot ja avain-arvokartat, nolla ja `false` voivat merkitä eri asiaa kuin kentän jättäminen pois.

<a id="syntax-and-storage-quotas"></a>

### Syntaksi- ja tallennusrajat

| Kohde                                              | Raja                                                          |
| -------------------------------------------------- | ------------------------------------------------------------- |
| Yksi käsittelemätön YAML-versio                    | 128 KiB UTF-8-tavuja.                                         |
| YAML-asiakirjojen määrä                            | Täsmälleen yksi. Tyhjä syöte ei kelpaa.                       |
| YAML-aliakset                                      | Nolla.                                                        |
| Sisäkkäisyys                                       | Enintään 20 kokoelmatasoa.                                    |
| Jäsentimen työmäärä                                | Enintään 20 000 jäsennystapahtumaa.                           |
| Yksi avain-arvokartta tai luettelo                 | Enintään 512 alkiota. Joissakin kentissä raja on pienempi.    |
| Yksi merkkijono                                    | Enintään 16 384 merkkiä. Joissakin kentissä raja on pienempi. |
| Paneelille tuodut profiilit                        | Enintään 128 versiota.                                        |
| Yksi paneelille tuotu profiilitunnus               | Enintään 16 versiota.                                         |
| Paneelille tuotujen YAML-tiedostojen tallennustila | Yhteensä enintään 4 MiB.                                      |

Kolme viimeistä rajaa eivät koske Home Assistantin kirjastoa. Katso ohjeet tilan vapauttamiseen paneelilla kohdasta [Paikallinen profiililuettelo on täynnä](/fi/reference/profiles/testing/#the-local-profile-catalogue-is-full).

<a id="identity-and-versions"></a>

## Tunnistetiedot ja versiot

Valitse pysyvä `id`. Jos mallinimi voi olla sama kuin toisessa profiilissa, lisää etuliite, esimerkiksi `org.example.wallpanel-x1`.

Kasvata kentän `version` arvoa, kun profiili muuttuu. Pidä kentän `schema` arvona `2`. Jos jaat profiilin, käytä semanttista versiointia:

- patch: ei muutoksia täsmäytykseen tai toimintaan
- minor: lisättyjä toimintoja, uusi yhteensopiva laiteohjelmistovariantti tai turvallisempi suositus
- major: muutos täsmäytyksessä käytettäviin tunnistetietoihin, ajureihin tai oikeusvaatimuksiin tai muu siirtymätoimia vaativa muutos.

<a id="fields"></a>

## Kentät

”Pakollinen” tarkoittaa, että avaimen on oltava mukana. Jos kentän nimessä on `[]`, avaimen on oltava mukana jokaisessa alkiossa. Pelkkä ”Valinnainen” tarkoittaa, ettei oletusarvoa ole. Useimmissa valinnaisissa kentissä null vastaa avaimen jättämistä pois.

”Pelkkä teksti” tarkoittaa merkkijonoa, jossa on vähintään yksi muu kuin tyhjemerkki eikä lainkaan C0- tai DEL-ohjausmerkkejä.

Seuraavien valinnaisten kenttien arvo ei voi olla null:

- `metadata.maturity`
- ehdon `field` ja `op`
- paketin `desired_state` ja `importance`.

Kokonaislukujen on mahduttava etumerkilliseen 32-bittiseen kokonaislukuun. Muiden lukujen on oltava äärellisiä 32-bittisiä liukulukuja, jos kenttä edellyttää liukulukua.

<a id="root-fields"></a>

### Juurikentät

| Kenttä         | Pakollisuus              | Tyyppi ja validointi                                                                                                                                                                                                                                                      |
| -------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Pakollinen               | Kokonaisluku, täsmälleen `2`.                                                                                                                                                                                                                                             |
| `id`           | Pakollinen               | Merkkijono, 1–128 merkkiä. Sallittuja ovat pienet ASCII-kirjaimet ja numerot. Merkit `.` ja `-` sallitaan vain tunnuksen sisällä. `..` on kielletty.                                                                                                                      |
| `version`      | Pakollinen               | Täsmälleen kolme pisteellä erotettua osaa, kukin `0` tai 1–9 numeroa ilman etunollaa. Valinnaiset ennakkojulkaisun tunnisteet erotetaan pistein, ja ne koostuvat ASCII-kirjaimista, numeroista ja merkistä `-`. Koontiversion metatietoja sisältävää päätettä ei sallita. |
| `display_name` | Pakollinen               | Ei-tyhjä merkkijono, 1–100 merkkiä. Pelkät tyhjemerkit eivät riitä.                                                                                                                                                                                                       |
| `soc_class`    | Pakollinen               | Piiriperheen yleinen tunniste. Ei-tyhjä merkkijono, 1–100 merkkiä. Pelkät tyhjemerkit eivät riitä.                                                                                                                                                                        |
| `soc`          | Valinnainen              | Avain-arvokartta.                                                                                                                                                                                                                                                         |
| `metadata`     | Pakollinen               | Avain-arvokartta.                                                                                                                                                                                                                                                         |
| `requires`     | Pakollinen               | Avain-arvokartta.                                                                                                                                                                                                                                                         |
| `match`        | Pakollinen               | Avain-arvokartta.                                                                                                                                                                                                                                                         |
| `platform`     | Pakollinen               | Avain-arvokartta.                                                                                                                                                                                                                                                         |
| `hardware`     | Pakollinen               | Avain-arvokartta.                                                                                                                                                                                                                                                         |
| `sensors`      | Valinnainen, oletus `{}` | Avain-arvokartta.                                                                                                                                                                                                                                                         |
| `identity`     | Valinnainen, oletus `{}` | Avain-arvokartta.                                                                                                                                                                                                                                                         |
| `input`        | Valinnainen, oletus `{}` | Avain-arvokartta.                                                                                                                                                                                                                                                         |
| `cpu`          | Valinnainen, oletus `{}` | Avain-arvokartta.                                                                                                                                                                                                                                                         |
| `display`      | Valinnainen, oletus `{}` | Avain-arvokartta.                                                                                                                                                                                                                                                         |
| `provisioning` | Pakollinen               | Avain-arvokartta.                                                                                                                                                                                                                                                         |

<a id="metadata-and-requires"></a>

### `metadata` ja `requires`

| Kenttä                      | Pakollisuus                 | Tyyppi ja validointi                                                                                                                                                                                                                                                                                                                              |
| --------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Pakollinen                  | Ei-tyhjä merkkijono, 1–100 merkkiä. Pelkät tyhjemerkit eivät riitä.                                                                                                                                                                                                                                                                               |
| `metadata.source`           | Valinnainen                 | Absoluuttinen HTTPS-osoite, enintään 500 merkkiä. Palvelinnimi on pakollinen, eikä osoitteessa saa olla käyttäjätieto-osaa.                                                                                                                                                                                                                       |
| `metadata.links`            | Valinnainen, oletus `[]`    | Enintään kahdeksan linkkiä, jotka vain näytetään. Osoitteiden ja nimien on oltava yksilöllisiä, eikä linkki saa toistaa kentän `metadata.source` osoitetta.                                                                                                                                                                                       |
| `metadata.links[].label`    | Pakollinen                  | Merkkijono, 1–48 merkkiä, ei ohjausmerkkejä tai Unicode-muotoilumerkkejä. Pelkät tyhjemerkit eivät riitä.                                                                                                                                                                                                                                         |
| `metadata.links[].url`      | Pakollinen                  | Samat säännöt kuin kentässä `metadata.source`.                                                                                                                                                                                                                                                                                                    |
| `metadata.license`          | Pakollinen                  | Vähintään yksi 1–64 merkin SPDX-tyylinen tunniste muodossa `[A-Za-z0-9][A-Za-z0-9.+-]*`. Tunnisteiden välissä hyväksytään vain `AND` tai `OR`. Sulkeita, operaattoria `WITH` ja vapaata tekstiä ei hyväksytä.                                                                                                                                     |
| `metadata.maturity`         | Valinnainen, oletus `draft` | `draft`, `experimental` tai `verified`.                                                                                                                                                                                                                                                                                                           |
| `metadata.tested_firmware`  | Valinnainen, oletus `[]`    | Enintään 32 merkkijonoa, kukin enintään 120 merkkiä. Jokaisessa on oltava vähintään yksi muu kuin tyhjemerkki.                                                                                                                                                                                                                                    |
| `metadata.limitations`      | Valinnainen, oletus `[]`    | Enintään 32 merkkijonoa, kukin enintään 500 merkkiä. Jokaisessa on oltava vähintään yksi muu kuin tyhjemerkki.                                                                                                                                                                                                                                    |
| `requires.min_core_version` | Valinnainen                 | Pisteillä erotettu julkaisuversio, enintään 64 merkkiä. Siinä on 1–4 numero-osaa, kukin 1–6 numeroa, ja valinnainen ennakkojulkaisupääte, jonka pistein erotetut osat koostuvat ASCII-kirjaimista, numeroista tai merkistä `-`. Paneelisovelluksen version on oltava sama tai uudempi. Vertailussa huomioidaan myös ennakkojulkaisujen järjestys. |
| `requires.drivers`          | Pakollinen                  | Ytimen ajuritunnusten luettelo. Tuntematon tunnus on virhe. Käyttämätön ajuri aiheuttaa varoituksen. Katso [ajuritaulukko](#conditional-driver-requirements).                                                                                                                                                                                     |

Metatiedot eivät voi vaikuttaa täsmäytykseen, ajureihin, käyttöoikeuksiin tai toimintaan.

### `soc`

Lisää vain julkisen lähteen tai laitteistohavainnon tukemia tietoja.

| Kenttä                         | Pakollisuus                     | Tyyppi ja validointi                                                                                                             |
| ------------------------------ | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Pakollinen, jos `soc` on mukana | Pelkkää tekstiä, 1–100 merkkiä.                                                                                                  |
| `soc.introduced_year`          | Valinnainen                     | Kokonaisluku 1970–2100. Käytä järjestelmäpiirin julkistusvuotta paneelin julkaisuvuoden sijaan.                                  |
| `soc.cpu_cores`                | Valinnainen, oletus `[]`        | Enintään kahdeksan arkkitehtuuriryhmää ja 256 ydintä kaikkiaan. Tyhjä luettelo tarkoittaa, ettei suorittimen rakennetta tunneta. |
| `soc.cpu_cores[].architecture` | Pakollinen                      | Pelkkää tekstiä, 1–64 merkkiä. Arvon on oltava yksilöllinen kirjainkoosta riippumatta.                                           |
| `soc.cpu_cores[].count`        | Pakollinen                      | Kokonaisluku 1–128.                                                                                                              |

### `match`

Profiili täsmää, kun jokin luettelon `match.any` ryhmä täsmää. Ryhmän `all`-luettelon jokaisen ehdon (yhden kentän testin) on täytyttävä. Ehdon `values`-luettelosta riittää yksi täsmäävä arvo.

Kirjoita arvot pienaakkosin, sillä paneelisovellus muuntaa ensin paneelin koontitiedot pienaakkosiksi.

Paneelisovelluksen versiossa 1.0 Generic-profiilia käytettäessä [Luo laiteluonnos](/fi/reference/profiles/#starting-from-generic) tallentaa paneelin omat arvot. Avaa Panel Assistant 1.1:ssä **Kaikki paneelit** → **Profiilit** ja valitse paneeli kohdassa **Paneelityökalut**. Näet tuoteversion, mallin ja laitteen.

| Kenttä                     | Pakollisuus                  | Tyyppi ja validointi                                                                                                                                                                                                                                                                                                                       |
| -------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `match.priority`           | Pakollinen                   | Kokonaisluku 0–1000. Ratkaisee profiilien tasatilanteen ryhmäprioriteetin jälkeen.                                                                                                                                                                                                                                                         |
| `match.fallback`           | Pakollinen                   | Totuusarvo. `true` sallitaan vain mukana toimitetulle profiilille, jonka tunnus on `generic`.                                                                                                                                                                                                                                              |
| `match.any`                | Pakollinen                   | Luettelo, jossa on enintään 64 ryhmäoliota. Vain mukana toimitetun Generic-profiilin luettelo voi olla tyhjä.                                                                                                                                                                                                                              |
| `match.any[].priority`     | Pakollinen                   | Kokonaisluku 0–1000. Verrataan ennen profiilin prioriteettia.                                                                                                                                                                                                                                                                              |
| `match.any[].all`          | Pakollinen                   | Luettelo, jossa on 1–8 ehto-oliota.                                                                                                                                                                                                                                                                                                        |
| `match.any[].all[].field`  | Valinnainen, oletus `model`  | `model`, `device`, `product_version` tai `build_display`. Paneelisovellus 1.0.10 ja uudemmat hyväksyvät myös arvon `smatek_show_navigationbar`. Paneelisovellus 1.1 hyväksyy lisäksi arvot `lineage_device`, `system_device`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board` ja `product`. |
| `match.any[].all[].op`     | Valinnainen, oletus `equals` | `equals`, `starts_with` tai `contains`. Paneelisovellus 1.1 hyväksyy myös arvon `not_equals`. Versiossa 1.1 ryhmässä on oltava vähintään yksi ehto, joka ei käytä vertailua `not_equals`.                                                                                                                                                  |
| `match.any[].all[].values` | Pakollinen                   | Luettelo, jossa on 1–32 arvoa. Kukin arvo on pelkkää tekstiä pienaakkosin, enintään 100 merkkiä.                                                                                                                                                                                                                                           |

Anna täsmälliselle tuoteosumalle suurempi ryhmäprioriteetti kuin yleiselle varasäännölle. Pelkkä usean laitteen yhteinen nimi, kuten `px30`, `rk3326`, `rk3566` tai `rk3576`, ei riitä perusteeksi laitekohtaisille ohjaustoiminnoille.

<a id="platform-and-hardware"></a>

### `platform` ja `hardware`

Monet tämän osion valinnat, kuten näytön sammutus ja releet, vaativat myös merkinnän kenttään `requires.drivers`. Katso [ajuritaulukko](#conditional-driver-requirements).

| Kenttä                                   | Pakollisuus                    | Tyyppi ja validointi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ---------------------------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Pakollinen                     | `none`, `android` tai `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `platform.app_can_su`                    | Pakollinen                     | Totuusarvo. Arvon on oltava `false`, kun `su_form` on `none`. Myös `android`- tai `toolbox`-muodossa arvo voi olla `false`.                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `platform.has_recents`                   | Valinnainen, oletus `true`     | Totuusarvo.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `platform.has_native_navbar`             | Valinnainen                    | Totuusarvo, joka ohittaa paneelisovelluksen oman tarkistuksen. Jätä kenttä pois, jos haluat säilyttää tarkistuksen.                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `platform.launcher.vendor_home_packages` | Valinnainen, oletuksena tyhjä  | Luettelo, jossa on enintään 8 yksilöllistä Android-pakettinimeä. Luettele valmistajan aloitusnäyttösovellukset, jotka eivät ole sovellusvalikkoja. Navigointipalkin Sovelluskäynnistin-painike ohittaa ne ja avaa Paneelin sovelluskäynnistimen, jos muuta sopivaa sovellusta ei ole.                                                                                                                                                                                                                                                                    |
| `hardware.led`                           | Pakollinen                     | Avain-arvokartta.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `hardware.led.mechanism`                 | Pakollinen                     | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` tai `sysfs-daemon`. Versiosta 1.1.0-rc2 lähtien myös `sysfs`, jolloin LEDien polut määritetään kohdassa `hardware.led.sysfs`. Vain apupalvelun kautta käytettävät mekanismit hylätään, kun `platform.app_can_su` on `true`.                                                                                                                                                                                                                                                                  |
| `hardware.led.transfer`                  | Valinnainen, oletus `identity` | Vastekäyrä, kuten `identity`, `rk3576-four-bit`, `perceptual`, `gamma` tai mitatut `points`. Parametrit on lueteltu paneelin tarjoamassa skeemassa.                                                                                                                                                                                                                                                                                                                                                                                                      |
| `hardware.screen_off`                    | Pakollinen                     | Näytön sammutusajuri, kuten `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin`, `vendor-rpc` tai `accessibility-lock` (1.0.9 ja uudemmat). `vendor-rpc` vaatii myös kentän `platform.launcher.vendor_service`. Se on avain-arvokartta, joka sisältää valmistajan sovelluksen `activity`-arvon (esimerkiksi `com.example.app/.MainActivity`) ja paikallisen TCP-portin `port`. Käyttöoikeus- ja herätysvaatimukset vaihtelevat ajureittain. Tarkista paneelin tarjoama skeema ja testaa toiminta laitteessa. |
| `hardware.has_button_backlight`          | Valinnainen, oletus `false`    | Totuusarvo. `true` ottaa painikkeiden taustavalon käyttöön apupalvelun kautta.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `hardware.local_wake`                    | Valinnainen                    | Yksilölliset arvot `touch`, `proximity` (käden heilautus kalibroinnin jälkeen) ja `button` (fyysinen painike) kertovat, mikä herättää täysin pimeän paneelin. Jätä kenttä pois, jos herätystapoja ei tunneta. Tyhjä luettelo tai null tarkoittaa, että vain Home Assistant herättää paneelin.                                                                                                                                                                                                                                                            |
| `hardware.zigbee_gateway_dir`            | Valinnainen                    | Vain `/vendor/bin/siliconlabs_host`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `hardware.relay_base`                    | Valinnainen                    | Yksi poluista `/sys/class/relay`, `/sys/class/st_relay` tai `/sys/class/strelay`. Paneelisovellus 1.0.7 ja uudemmat hyväksyvät myös polun `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                                                                                  |
| `hardware.relay_base_fallbacks`          | Valinnainen, oletus `[]`       | Enintään kolme yksilöllistä polkua samasta joukosta. Kentän `relay_base` arvo ei saa toistua.                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `hardware.relay_polarity`                | Valinnainen, oletus `normal`   | Paneelisovellus 1.1 ja uudemmat. `normal` (1 tarkoittaa päällä) tai `inverted` (0 tarkoittaa päällä). Väärä arvo kääntää kaikkien releiden toiminnan päinvastaiseksi.                                                                                                                                                                                                                                                                                                                                                                                    |
| `hardware.button_led_gpio_base`          | Valinnainen                    | Kokonaisluku 0–4092. Neljän GPIO-linjan ryhmän ensimmäinen GPIO.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `hardware.camera`                        | Valinnainen                    | Totuusarvo. Jätä kenttä pois, jos haluat käyttää Androidin luettelemia kameroita. `true` ehdottaa kameraa, vaikka Android ei luettelisi yhtään. `false` piilottaa kameran. Kuvaus edellyttää aina näytöllä näkyvää ilmaisinta. Kun näyttö on sammutettu, myös LED-ilmaisimen on oltava päällä tai kuvaus pysähtyy.                                                                                                                                                                                                                                       |
| `hardware.microphone`                    | Valinnainen                    | `true` ilmoittaa todennetun mikrofonin. `false` piilottaa sen. Jätä kenttä pois, jos haluat käyttää Androidin luettelemaa mikrofonia tallennuksen toimivuuden tarkistuksen jälkeen.                                                                                                                                                                                                                                                                                                                                                                      |
| `hardware.camera_lens_offset_px`         | Valinnainen                    | Kokonaisluku. Etäisyys näytön aktiivisen alueen yläreunasta ylöspäin linssin keskipisteeseen näytön pikseleinä. Määrittää kameran käyttöilmaisimen sijainnin. Jos mittaa ei ole, jätä kenttä pois, niin ilmaisin käyttää oletusarvoa.                                                                                                                                                                                                                                                                                                                    |
| `hardware.touch_click_gain`              | Valinnainen, oletus `0.2`      | Luku väliltä 0.05–1.0. Skaalaa kosketusäänen voimakkuutta.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |

<a id="sensors-and-identity"></a>

### `sensors` ja `identity`

| Kenttä                          | Pakollisuus                        | Tyyppi ja validointi                                                                             |
| ------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| `sensors.proximity_technology`  | Valinnainen                        | Pelkkää tekstiä, 1–100 merkkiä. Ilmoittaa Androidin läheisyysanturin.                            |
| `sensors.proximity_gpio`        | Valinnainen                        | Kokonaisluku 0–4095. Vaatii root-oikeudet.                                                       |
| `sensors.light_technology`      | Valinnainen                        | Pelkkää tekstiä, 1–100 merkkiä. Ilmoittaa Androidin valoanturin.                                 |
| `sensors.vi530x`                | Valinnainen, oletus `false`        | Totuusarvo. Valon kulkuaikaa mittaava VI530x-etäisyysanturi. Edellyttää todennettua apupalvelua. |
| `sensors.cht8305`               | Valinnainen, oletus `false`        | Totuusarvo. CHT8305-yhteensopiva huoneilma-anturi. Edellyttää todennettua apupalvelua.           |
| `sensors.room_temp_offset_c`    | Valinnainen, oletus `0.0`          | Äärellinen luku väliltä −30–30 °C.                                                               |
| `identity.manufacturer`         | Valinnainen                        | Pelkkää tekstiä, 1–100 merkkiä. Jos arvo puuttuu, se tunnistetaan automaattisesti.               |
| `identity.model`                | Valinnainen                        | Pelkkää tekstiä, 1–100 merkkiä. Jos arvo puuttuu, se tunnistetaan automaattisesti.               |
| `identity.model_label_strategy` | Valinnainen, oletus `display-name` | `display-name` tai `nspanel-product-version`.                                                    |

`nspanel-product-version` lukee NSPanel-malliversion ja laiteohjelmiston tunnisteen paneelin tuoteversiosta.

Kentässä `sensors.proximity_calibration` voi antaa mitatut kalibroinnin oletusarvot niille käytössä oleville anturilähteille, joihin se soveltuu.

Neljä käytöstä poistettua avainta hyväksytään edelleen, mutta ne ohitetaan: `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` ja `proximity_graded_strategy`.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` ja `display`

| Kenttä                              | Pakollisuus                                    | Tyyppi ja validointi                                                                                                                                                                                                             |
| ----------------------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Valinnainen, oletus `[]`                       | Enintään 32 evdev-määritysoliota. Samaa paria `(sw, code)` ei hyväksytä kahdesti, vaikka laitesolmut eroaisivat. Määritykset, joiden `device_name`-arvot eroavat, voivat käyttää samaa paria.                                    |
| `input.evdev_buttons[].node`        | Pakollinen, ellei `device_name` ole määritetty | Merkkijono muodossa `/dev/input/eventN`, jossa `N` on 1–3 numeroa.                                                                                                                                                               |
| `input.evdev_buttons[].device_name` | Pakollinen, ellei `node` ole määritetty        | Androidin syöttölaitteen täsmällinen nimi, enintään 128 merkkiä. Näppäintapahtumat saadaan Androidin `AccessibilityService`-palvelun kautta ilman apupalvelua. Ei voi yhdistää määrityksiin `node`, `grab: true` tai `sw: true`. |
| `input.evdev_buttons[].code`        | Pakollinen                                     | Linuxin syöte- tai kytkinkoodi kokonaislukuna 1–767.                                                                                                                                                                             |
| `input.evdev_buttons[].grab`        | Pakollinen                                     | Totuusarvo. Arvo true pyytää yksinomaista `EVIOCGRAB`-varausta.                                                                                                                                                                  |
| `input.evdev_buttons[].event_type`  | Pakollinen                                     | Enintään 64 merkin merkkijono, joka vastaa lauseketta `KEYCODE_[A-Z0-9_]+`.                                                                                                                                                      |
| `input.evdev_buttons[].sw`          | Valinnainen, oletus `false`                    | Totuusarvo. Arvo false valitsee `EV_KEY`-tapahtumat ja true `EV_SW`-tapahtumat.                                                                                                                                                  |
| `input.evdev_buttons[].release`     | Valinnainen, oletus `false`                    | Totuusarvo. Kun arvo on true, myös näppäimen vapautus ilmoitetaan lisäämällä `event_type`-arvon perään `_RELEASED`.                                                                                                              |
| `cpu.governors`                     | Valinnainen                                    | Avain-arvokartta, jossa ainoat sallitut avaimet ovat `Performance`, `Efficiency` ja `Auto`. Kunkin arvon on oltava 1–32 merkin suoritinsäätimen nimi, joka vastaa lauseketta `[a-z][a-z0-9_-]*`.                                 |
| `display.physical_ppi`              | Valinnainen                                    | Kokonaisluku 50–1000.                                                                                                                                                                                                            |

### `provisioning`

| Kenttä                                        | Pakollisuus                                                 | Tyyppi ja validointi                                                                                                                                                                                               |
| --------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `provisioning.access.shizuku`                 | Poistettu käytöstä                                          | Hyväksytään ja ohitetaan.                                                                                                                                                                                          |
| `provisioning.software`                       | Valinnainen, oletus `{}`                                    | Avain-arvokartta.                                                                                                                                                                                                  |
| `provisioning.software.webview.artifact`      | Pakollinen, jos `provisioning.software.webview` on mukana   | Tunnus alla olevasta taulukosta.                                                                                                                                                                                   |
| `provisioning.software.companion.max_version` | Pakollinen, jos `provisioning.software.companion` on mukana | Sama syntaksi ja pituusraja kuin kentällä `requires.min_core_version`.                                                                                                                                             |
| `provisioning.display.density`                | Valinnainen                                                 | Kokonaisluku 80–640 dpi tai `nspanel-variant`.                                                                                                                                                                     |
| `provisioning.display.font_scale`             | Valinnainen                                                 | Äärellinen luku väliltä 0.5–1.5.                                                                                                                                                                                   |
| `provisioning.packages`                       | Valinnainen, oletus `[]`                                    | Luettelo, jossa on enintään 128 pakettioliota.                                                                                                                                                                     |
| `provisioning.packages[].package`             | Pakollinen                                                  | Yksilöllinen Android-paketin nimi, joka vastaa lauseketta `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                                               |
| `provisioning.packages[].desired_state`       | Valinnainen, oletus `disabled`                              | `disabled`. Ilmoittaa tavoitetilan. Se ei anna suostumusta muutoksen toteuttamiseen.                                                                                                                               |
| `provisioning.packages[].importance`          | Valinnainen, oletus `optional`                              | `recommended` tai `optional`. Tärkeys vaikuttaa vain esitystapaan. Muutoksia ei koskaan toteuteta oletuksena.                                                                                                      |
| `provisioning.packages[].tags`                | Valinnainen, oletus `[]`                                    | Enintään kahdeksan tunnistetta. Kukin on 1–24 merkkiä pitkä ja alkaa kirjaimella. Sallittuja ovat pienet ASCII-kirjaimet, numerot ja `-`.                                                                          |
| `provisioning.packages[].note`                | Valinnainen, oletuksena tyhjä merkkijono                    | Merkkijono, enintään 500 merkkiä.                                                                                                                                                                                  |
| `provisioning.recipes`                        | Valinnainen, oletus `[]`                                    | Luettelo, jossa on enintään 32 reseptiä.                                                                                                                                                                           |
| `provisioning.recipes[].id`                   | Pakollinen                                                  | Yksilöllinen rekisteröity tunnus. Skeema 2 tuntee tunnukset `nspanel-pro.watchdog-e2big-repair` ja `tpa10.vendor-stack-minimize`. Argumentteja, komentoja, URL-osoitteita tai työnkulkujen määritelmiä ei sallita. |

`nspanel-variant` valitsee paneelin tuoteversion perusteella dokumentoidun 86P- tai 120P-mallin pikselitiheyden.

Kenttä `provisioning.software.webview.artifact` hyväksyy seuraavat tunnukset:

| Artefaktin tunnus     | Koontiversio                                                                                              |
| --------------------- | --------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`. ARM-ABI:t `armeabi-v7a` ja `arm64-v8a`. Android 8–9.            |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`. ARM-ABI `armeabi-v7a`. Android 10 tai uudempi.                  |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`. ARM-ABI:t `armeabi-v7a` ja `arm64-v8a`. Android 10 tai uudempi. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`. ARM-ABI `armeabi-v7a`. Android 10 tai uudempi.                  |

Profiilin tuominen tai aktivointi ei käynnistä päivitystä. Katso [Päivitä WebView](/fi/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Ehdolliset ajurivaatimukset

Ajurit sisältyvät paneelisovellukseen. Luettele kentässä `requires.drivers` kaikki profiilin kenttien valitsemat ajurit. Useat ajurit toimivat ilman root-oikeuksia.

| Profiilin ehto                                                              | Vaadittu ajuri              |
| --------------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` ja `platform.app_can_su: true`                  | `access.android-su`         |
| `platform.su_form: toolbox` ja `platform.app_can_su: true`                  | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                        | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                      | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                               | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                      | `led.sysfs-daemon`          |
| `hardware.led.mechanism: sysfs` (1.1.0-rc2 ja uudemmat)                     | `led.sysfs`                 |
| `hardware.screen_off: brightness-zero`                                      | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                           | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                       | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                             | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                       | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                         | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                           | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.0.9 ja uudemmat)               | `screen.accessibility-lock` |
| `hardware.zigbee_gateway_dir` on määritetty                                 | `radio.siliconlabs-host`    |
| `hardware.relay_base` on määritetty tai `relay_base_fallbacks` ei ole tyhjä | `relay.sysfs`               |
| `hardware.button_led_gpio_base` on määritetty                               | `relay.gpio-button-led`     |
| `hardware.has_button_backlight: true`                                       | `input.button-backlight`    |
| `sensors.proximity_technology` tai `sensors.light_technology` on määritetty | `sensor.android`            |
| `sensors.proximity_gpio` on määritetty                                      | `sensor.gpio-proximity`     |
| `sensors.cht8305: true`                                                     | `sensor.cht8305-daemon`     |
| `sensors.vi530x: true`                                                      | `sensor.vi530x-daemon`      |
| `input.evdev_buttons[].node` on määritetty                                  | `input.evdev`               |
| `input.evdev_buttons[].device_name` on määritetty                           | `input.android-keys`        |
| `provisioning.software.webview` on määritetty                               | `update.webview`            |

<a id="capabilities-and-compiled-drivers"></a>

## Toiminnot ja sovellukseen käännetyt ajurit

Profiili ei voi sisältää:

- komentotulkin komentoja tai argumenttitaulukoita
- apupalvelun komentojen nimiä
- mielivaltaisia tiedostojärjestelmän luku- tai kirjoitusoperaatioita
- natiivikirjastoja, ioctl-numeroita tai tavumuotoista hyötykuormaa
- APK-tiedostojen URL-osoitteita, allekirjoittajien tiivisteitä tai uusia päivitysartefakteja
- suoritettavia lausekkeita, joilla on pääsy verkkoon, tiedostojärjestelmään, prosesseihin, reflektioon tai kelloon
- tunnistetietoja, Home Assistantin käyttöoikeustunnuksia tai MQTT-määrityksiä.

Toiminnon ilmoittaminen ei todista, että se toimii.

<a id="match-rules"></a>

## Täsmäytyssäännöt

Paneeli valitsee ensimmäisen soveltuvan vaihtoehdon:

1. valitsemasi kelvollinen profiili, joka on sidottu tiettyyn versioon
2. sovellukseen sisältyvä profiili, joka vastaa tuotetta täsmälleen
3. mukana toimitettu yhteensopivuuden varaprofiili
4. Generic.

Täsmäävistä mukana toimitetuista profiileista valitaan se, jonka täsmäävällä ryhmällä on suurin prioriteetti. Jäljelle jäävän tasatilanteen ratkaisee `match.priority`. Täydellisessä tasatilanteessa valitaan Generic.

Paneeli ei koskaan valitse tuotua profiilia automaattisesti sen prioriteetista riippumatta. Sinun on valittava profiili, ja sen sääntöjen on täsmättävä paneeliin.

Tallenna profiili paneelisovelluksessa 1.0 ja valitse sitten **Profiili**-sivulla **Aktivoi**. Jonkun on oltava paneelin luona. Katso [Paneelisovellus 1.0](/fi/reference/profiles/#panel-app-10).

Avaa Panel Assistant 1.1:ssä **Kaikki paneelit** → **Profiilit** ja valitse profiili yhdelle paneelille tai paneelityypille. Kun tallennat siellä jaetun profiilin muutoksen, sitä käyttävät paneelit päivittyvät automaattisesti.

<a id="compatibility-behaviour"></a>

## Toiminta yhteensopivuusongelmissa

Yhteensopimaton profiili ei estä paneelisovelluksen käynnistymistä.

- Skeeman 1 versiot voi luetella, viedä ja poistaa, mutta niitä ei voi aktivoida.
- Tuntematon vaadittu ajuri tai muunnos estää aktivoinnin.
- Paneeli tarkistaa paikalliset versiot uudelleen sovelluspäivityksen jälkeen.
- Jos valittu versio ei ole yhteensopiva, paneeli käyttää viimeisintä toimivaksi todettua versiota, täsmäävää mukana toimitettua profiilia tai Generic-profiilia.
- Jos aktivointi epäonnistuu, paneeli palauttaa viimeisimmän toimivaksi todetun version.
- Jos mikään paneelikohtainen profiili ei toimi, paneeli käyttää mukana toimitettua `generic.yaml`-tiedostoa.
- Jos tiedosto puuttuu tai on vioittunut, paikalliset hallintasivut pysyvät käytettävissä ilman laitteistotoimintoja.

<a id="compatibility-checklist-for-authors"></a>

## Yhteensopivuuden tarkistuslista tekijälle

Varmista ennen uuden version jakamista:

- Kaikki kentät ja vaaditut ajurit toimivat vanhimmassa paneelisovelluksen versiossa, jota tiedosto ilmoittaa tukevansa.
- Jokaiselle ilmoitetulle mallille ja laiteohjelmistoperheelle on testi, joka tarkistaa täsmällisen vastaavuuden.
- Tiedosto ei täsmää toiseen samaa järjestelmäpiiriä käyttävään tuotteeseen.
- Jokainen nimetty strategia, kuten `nspanel-variant`, on testattu juuri siirtymärajan alapuolella, rajalla ja heti sen yläpuolella.
- Jokaisella täsmällisellä osumaryhmällä on yleistä varasääntöään suurempi prioriteetti, ja mahdolliset ristiriidat muiden profiilien kanssa on testattu.
- Valinnaisen laitteiston tai käyttöoikeuden puuttuminen ei estä käynnistystä.
- Voit edelleen palauttaa edellisen version.
