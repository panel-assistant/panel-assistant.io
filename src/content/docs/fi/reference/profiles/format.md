---
title: Profiilin muoto ja yhteensopivuus
description: Selitteellinen yleiskatsaus skeeman 2 paneeliprofiileihin ja paneelisovelluksen noudattamiin validointi-, tunnistus- ja yhteensopivuussääntöihin.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Ajonaikaiset paneeliprofiilit ovat suljettuun, versioituun skeemaan perustuvia YAML-dokumentteja. Tällä sivulla kuvataan rakenne ja sen säännöt. Käynnissä oleva paneelisovellus tarjoaa koneellisesti luettavan skeemakuvauksen ja ajuriluettelon. Käytä julkaistussa paneelisovelluksessa 1.0 erillistä <span lang="en">**Profile**</span>-sivua. Yhteensopivassa Panel Assistantin 1.1-kehityskokoonpanossa avaa **Kaikki paneelit** → **Profiilit** ja valitse paneeli kohdassa **Tarkistuspaneeli**. Editori käyttää kohdepaneelin skeemaa, ja **Tarkista** tekee validoinnin siinä paneelissa.

<a id="document-model"></a>

## Dokumentin rakenne

Kunkin profiilin tiedot jakautuvat seuraaviin osiin:

| Osa                     | Tarkoitus                                                                                                                                     |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Skeema                  | Valitsee ha-paneldin ymmärtämän profiilidokumentin muodon.                                                                                    |
| Tunnistetiedot          | Pysyvä profiilitunnus ja profiilin sisällön oma versio.                                                                                       |
| Metatiedot              | Luettava nimi, tekijä, lähde, pelkkinä viitteinä näytettävät linkit, lisenssi, kypsyystaso, testattu laiteohjelmisto ja tunnetut rajoitukset. |
| Vaatimukset             | Vanhin yhteensopiva ha-paneld-ydin sekä dokumentin vaatimat käännetyt ajurit ja ominaisuudet.                                                 |
| Tunnistus               | Paneelin tunnistetietoja koskevat rajatut säännöt.                                                                                            |
| Ominaisuudet ja ajurit  | Laitetiedot, käännettyjen ajurien valinnat ja tyypitetyt parametrit.                                                                          |
| Nimetyt strategiat      | Ytimen valinnaiset säännöt pienelle joukolle tuettuja laiteohjelmisto- ja mallikohtaisia arvoja.                                              |
| Valmistelun tavoitetila | Ohjelmisto- ja näyttösuositukset, pakettien tavoitetila ja valitut ytimen reseptit. Ei myönnä käyttöoikeuksia.                                |

Juurikenttiä ovat `schema`, `id`, `version`, `display_name`, `soc_class`, `soc`, `metadata`, `requires`, `match`, `platform`, `hardware`, `sensors`, `identity`, `input`, `cpu`, `display` ja `provisioning`. Kenttien nimet kirjoitetaan pienaakkosin muodossa `snake_case`. Arvoissa kirjainkoko merkitsee, ellei kentän kuvaus sano muuta. Katso [suppea yhteisöprofiiliesimerkki](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

Tarkat sallitut luetteloarvot sekä ajurien ja asennuspakettien tunnukset määrittävät käytössä olevan version tarjoama skeema ja ajuriluettelo. Validoi samalla julkaisulla, joka ottaa profiilin käyttöön.

<a id="closed-schema"></a>

## Suljettu skeema

Tuntemattomat kentät ovat virheitä. Näin kirjoitusvirhe ei poista turvallisuusominaisuutta huomaamatta tai jätä ominaisuutta määrittämättä. Skeemassa 2 ei ole vapaamuotoista laajennusaluetta. Kirjaa tekijä, HTTPS-lähde, SPDX-muotoinen lisenssi, kypsyystaso `draft`/`experimental`/`verified`, testattu laiteohjelmisto ja rajoitukset osioon `metadata`. Nämä arvot eivät määrää tunnistusta, ajureita, käyttöoikeuksia tai ajonaikaista toimintaa.

YAMLin toistuvat avaimet, aliakset ja rekursiiviset avaimet ovat virheitä. Tiedostossa saa olla täsmälleen yksi YAML-dokumentti. YAML-tunnisteilla ei voi luoda sovelluksen tai Javan olioita, eivätkä profiilit voi sisältää säännöllisiin lausekkeisiin perustuvia ehtoja. Lataaja hyväksyy enintään 20 sisäkkäistä tasoa, 20 000 jäsennystapahtumaa, 512 alkiota yhdessä avain-arvokartassa tai luettelossa sekä 16 384 merkkiä yhdessä merkkijonossa. Pidä dokumentti yksinkertaisena ja yksiselitteisenä, vaikka YAML-editori tukisi monimutkaisempaa syntaksia.

Yhden YAML-version enimmäiskoko on 128 KiB. Paneelin tuontiluettelo (erillään Home Assistantin kirjastosta) on rajattu yhteensä 128 versioon, 16 versioon yhtä profiilitunnusta kohden ja 4 MiB:iin YAMLia. Vie ja poista vanhentuneet passiiviset paikallisversiot ennen uusien tallentamista. Käytössä oleva, odottava ja viimeksi toimivaksi todettu versio pysyvät suojattuina. Rajat estävät jaettujen profiilien työnkulkua täyttämästä paneelin tallennustilaa tai pakottamasta käynnistystä jäsentämään rajoittamatonta luetteloa.

Pakollinen kenttä ei voi olla null. Valinnaisen kentän null tulkitaan nykyisessä lukijassa yleensä puuttuvaksi, mutta tuntematon kenttä kannattaa jättää pois, jotta tarkoitus käy selväksi. Tyhjät merkkijonot, luettelot ja avain-arvokartat, nolla ja false ovat varsinaisia arvoja. Niiden merkitys voi poiketa puuttuvasta kentästä tai dokumentoidusta oletusarvosta.

<a id="identity-and-versions"></a>

## Tunnistetiedot ja versiot

Käytä pysyvää, erottuvaa profiilitunnusta, jossa on 1–128 pientä ASCII-kirjainta tai numeroa. Pisteet ja yhdysmerkit ovat sallittuja vain tunnuksen sisällä. Peräkkäisiä pisteitä ei sallita. Käytä mieluiten tekijän tai organisaation etuliitettä, jos yleinen mallinimi voi olla sama kuin toisessa profiilissa, esimerkiksi `org.example.wallpanel-x1`. Älä lisää laiteohjelmiston numeroa tunnukseen, jos yksi profiili ja sen nimetyt strategiat voivat kattaa laiteperheen.

Profiilin kirjoittaja vaihtaa sisältöversiota, kun profiilin tiedot tai toiminta muuttuvat. Käytä jaettavassa profiilissa semanttista versiointia:

- patch: tarkennukset tai metatiedot, jotka eivät muuta tunnistusta tai ajonaikaista toimintaa
- minor: lisätyt ominaisuustiedot, uusi yhteensopiva laiteohjelmistovariantti tai turvallisempi suositus
- major: tunnistuksen, ajurivalinnan tai oikeusvaatimusten muutos tai muu muutos, joka edellyttää harkittua siirtymistä.

ha-paneld määrää skeemaversion. Älä kasvata sitä oman profiilisi versiointia varten.

<a id="annotated-schema-2-field-overview"></a>

## Skeeman 2 kentät ja niiden merkitys

”Pakollinen” tarkoittaa, että avaimen on oltava mukana ja ilmoitettua tyyppiä. Ilmaus ”Valinnainen, oletus …” tarkoittaa, että pois jätetty kenttä (tai valinnaisen kentän null) saa ilmoitetun arvon. Kentät `metadata.maturity`, ehdon `field` ja `op` sekä paketin `desired_state` ja `importance` voi jättää pois, mutta niiden arvo ei voi olla null. Tuntemattomat avaimet ovat virheitä kaikilla tasoilla. Kaikkien kokonaislukujen on ensin mahduttava etumerkilliseen 32-bittiseen kokonaislukuun. Tämän jälkeen tarkistetaan kentän tarkempi alue. Jos kentän tyyppi on luku, sen on pysyttävä äärellisenä muunnettaessa 32-bittiseksi liukuluvuksi.

<a id="root-fields"></a>

### Juurikentät

| Kenttä         | Pakollisuus                     | Tyyppi ja validointi                                                                                                                                                                                                                                                             |
| -------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `schema`       | Pakollinen                      | Kokonaisluku, täsmälleen `2`. Skeemaa 1 ei hyväksytä.                                                                                                                                                                                                                            |
| `id`           | Pakollinen                      | Merkkijono, 1–128 merkkiä. Pienet ASCII-kirjaimet ja numerot sekä `.` tai `-` vain tunnuksen sisällä. `..` on kielletty.                                                                                                                                                         |
| `version`      | Pakollinen                      | Profiilin sisältöversio. Täsmälleen kolme pisteellä erotettua osaa, kukin `0` tai 1–9 numeroa ilman etunollaa. Valinnaiset ennakkojulkaisun tunnisteet erotetaan pistein, ja ne koostuvat ASCII-kirjaimista, numeroista ja merkistä `-`. Koontimetatietojen päätettä ei sallita. |
| `display_name` | Pakollinen                      | Ei-tyhjä merkkijono, 1–100 merkkiä.                                                                                                                                                                                                                                              |
| `soc_class`    | Pakollinen                      | Ei-tyhjä merkkijono, 1–100 merkkiä.                                                                                                                                                                                                                                              |
| `soc`          | Valinnainen, oletuksena puuttuu | Rakenteiset, profiilin näytöllä perustellut järjestelmäpiirin tiedot. Katso kentät alta.                                                                                                                                                                                         |
| `metadata`     | Pakollinen                      | Avain-arvokartta. Katso kentät alta.                                                                                                                                                                                                                                             |
| `requires`     | Pakollinen                      | Avain-arvokartta. Katso kentät alta.                                                                                                                                                                                                                                             |
| `match`        | Pakollinen                      | Avain-arvokartta. Katso kentät alta.                                                                                                                                                                                                                                             |
| `platform`     | Pakollinen                      | Avain-arvokartta. Katso kentät alta.                                                                                                                                                                                                                                             |
| `hardware`     | Pakollinen                      | Avain-arvokartta. Katso kentät alta.                                                                                                                                                                                                                                             |
| `sensors`      | Valinnainen, oletus `{}`        | Avain-arvokartta. Katso kentät alta.                                                                                                                                                                                                                                             |
| `identity`     | Valinnainen, oletus `{}`        | Avain-arvokartta. Katso kentät alta.                                                                                                                                                                                                                                             |
| `input`        | Valinnainen, oletus `{}`        | Avain-arvokartta. Katso kentät alta.                                                                                                                                                                                                                                             |
| `cpu`          | Valinnainen, oletus `{}`        | Avain-arvokartta. Katso kentät alta.                                                                                                                                                                                                                                             |
| `display`      | Valinnainen, oletus `{}`        | Fyysisen näytön tietojen avain-arvokartta. Katso kentät alta.                                                                                                                                                                                                                    |
| `provisioning` | Pakollinen                      | Valmistelun tavoitetilan avain-arvokartta. Katso kentät alta.                                                                                                                                                                                                                    |

<a id="metadata-and-requires"></a>

### `metadata` ja `requires`

| Kenttä                      | Pakollisuus                     | Tyyppi ja validointi                                                                                                                                                                                                                                                                                                                |
| --------------------------- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata.author`           | Pakollinen                      | Ei-tyhjä merkkijono, 1–100 merkkiä.                                                                                                                                                                                                                                                                                                 |
| `metadata.source`           | Valinnainen, oletuksena puuttuu | Absoluuttinen HTTPS-osoite, enintään 500 merkkiä. Palvelinnimi on pakollinen, eikä osoitteessa saa olla käyttäjätieto-osaa.                                                                                                                                                                                                         |
| `metadata.links`            | Valinnainen, oletus `[]`        | Enintään kahdeksan ulkoista linkkiä, jotka vain näytetään. ha-paneld ei nouda tai esilataa niitä eikä käytä niitä laitteen valmisteluun. Osoitteiden ja nimien on oltava yksilöllisiä, eikä linkki saa toistaa kenttää `metadata.source`.                                                                                           |
| `metadata.links[].label`    | Pakollinen kullekin alkiolle    | Ei-tyhjä näyttönimi, 1–48 merkkiä, ei ohjausmerkkejä tai Unicode-muotoilumerkkejä. Profiilinäyttö esittää kohdepalvelimen nimen eristetyssä tekstijaksossa.                                                                                                                                                                         |
| `metadata.links[].url`      | Pakollinen kullekin alkiolle    | Absoluuttinen HTTPS-osoite. Sama 500 merkin raja ja samat palvelinnimeä ja käyttäjätieto-osaa koskevat säännöt kuin kentässä `metadata.source`.                                                                                                                                                                                     |
| `metadata.license`          | Pakollinen                      | SPDX-tyylinen merkkijono, jossa on vähintään yksi 1–64 merkin tunniste muodossa `[A-Za-z0-9][A-Za-z0-9.+-]*`. Tunnisteiden välissä hyväksytään vain `AND` tai `OR`. Sulkeita, operaattoria `WITH` ja vapaata tekstiä ei hyväksytä.                                                                                                  |
| `metadata.maturity`         | Valinnainen, oletus `draft`     | `draft`, `experimental` tai `verified`.                                                                                                                                                                                                                                                                                             |
| `metadata.tested_firmware`  | Valinnainen, oletus `[]`        | Enintään 32 vähintään yhden muun kuin tyhjemerkin sisältävää merkkijonoa, kukin enintään 120 merkkiä.                                                                                                                                                                                                                               |
| `metadata.limitations`      | Valinnainen, oletus `[]`        | Enintään 32 vähintään yhden muun kuin tyhjemerkin sisältävää merkkijonoa, kukin enintään 500 merkkiä.                                                                                                                                                                                                                               |
| `requires.min_core_version` | Valinnainen, oletuksena puuttuu | Pisteillä erotettu julkaisuversio, enintään 64 merkkiä. Siinä on 1–4 numero-osaa, kukin 1–6 numeroa, ja valinnainen ennakkojulkaisupääte, jonka pistein erotetut osat koostuvat ASCII-kirjaimista, numeroista tai merkistä `-`. Käynnissä olevan ytimen version on oltava sama tai uudempi, myös ennakkojulkaisujen järjestyksessä. |
| `requires.drivers`          | Pakollinen                      | Ytimen ajuritunnusten luettelo. Tuntematon tunnus on virhe. Määritetyn ominaisuuden vaatiman ajurin on oltava luettelossa. Muuten käyttämätön ajuri aiheuttaa varoituksen.                                                                                                                                                          |

### `soc`

`soc_class` on edelleen pakollinen yleinen perhetunnus. Valinnainen rakenteinen osio kuvaa tietoja, joita Android ei tavallisesti pysty tunnistamaan luotettavasti, esimerkiksi käyttääkö neliytiminen paneeli Cortex-A35- vai Cortex-A55-ytimiä. Paneelin tilasivu ja julkaistun 1.0-version <span lang="en">**Profile**</span>-sivu voivat näyttää nämä tiedot. Suppea julkinen `/diag`-raportti ei sisällä niitä. Lisää vain julkisen lähteen tai laitteistohavainnon tukemia tietoja. Jätä tuntematon kenttä pois arvaamisen sijaan.

| Kenttä                         | Pakollisuus                     | Tyyppi ja validointi                                                                                                                                                 |
| ------------------------------ | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `soc.model`                    | Pakollinen, jos `soc` on mukana | Ei-tyhjä mallinimi, 1–100 merkkiä, ei C0- tai DEL-ohjausmerkkejä.                                                                                                    |
| `soc.introduced_year`          | Valinnainen, oletuksena puuttuu | Kokonaisluku 1970–2100. Käytä järjestelmäpiirin julkistusvuotta paneelin julkaisuvuoden sijaan.                                                                      |
| `soc.cpu_cores`                | Valinnainen, oletus `[]`        | Enintään kahdeksan arkkitehtuuriryhmää ja 256 ydintä kaikkiaan. Tyhjä luettelo tarkoittaa, että malli tunnetaan mutta suoritintopologiasta ei ole riittävää näyttöä. |
| `soc.cpu_cores[].architecture` | Pakollinen kullekin alkiolle    | Ei-tyhjä ydinarkkitehtuuri, 1–64 merkkiä, ei ohjausmerkkejä. Arkkitehtuurien on oltava yksilöllisiä kirjainkoosta riippumatta.                                       |
| `soc.cpu_cores[].count`        | Pakollinen kullekin alkiolle    | Kokonaisluku 1–128.                                                                                                                                                  |

### `match`

`match.any` yhdistää ryhmät TAI-operaatiolla. Yhden ryhmän `all` yhdistää ehdot JA-operaatiolla, ja ehdon `values` yhdistää arvot TAI-operaatiolla. Kirjainkoko merkitsee vertailussa. ha-paneld on jo muuttanut vertailtavat koontitiedot pienaakkosiksi.

| Kenttä                     | Pakollisuus                  | Tyyppi ja validointi                                                                                                                                                                                                                                                    |
| -------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `match.priority`           | Pakollinen                   | Kokonaisluku 0–1000. Ratkaisee profiilien tasatilanteen ryhmäprioriteetin jälkeen.                                                                                                                                                                                      |
| `match.fallback`           | Pakollinen                   | Totuusarvo. `true` sallitaan vain mukana toimitetulle profiilille, jonka tunnus on `generic`. Tuodut ja yhteisöprofiilit eivät voi toimia varaprofiileina.                                                                                                              |
| `match.any`                | Pakollinen                   | Enintään 64 ryhmäoliota. Muu kuin varaprofiili vaatii vähintään yhden ryhmän. Mukana toimitetun Generic-profiilin luettelo voi olla tyhjä.                                                                                                                              |
| `match.any[].priority`     | Pakollinen                   | Kokonaisluku 0–1000. Haaran tarkkuus arvioidaan ennen profiilin prioriteettia.                                                                                                                                                                                          |
| `match.any[].all`          | Pakollinen                   | Luettelo, jossa on 1–8 ehtoa.                                                                                                                                                                                                                                           |
| `match.any[].all[].field`  | Valinnainen, oletus `model`  | `model`, `device`, `product_version` tai `build_display`. Paneelisovellus 1.1 hyväksyy myös: `lineage_device`, `system_device`, `smatek_show_navigationbar`, `oem_product_brand`, `px30_evb_variant`, `oem_product_name`, `build_type`, `hardware`, `board`, `product`. |
| `match.any[].all[].op`     | Valinnainen, oletus `equals` | `equals`, `starts_with` tai `contains`. Paneelisovellus 1.1 hyväksyy myös: `not_equals`. Versiossa 1.1 ryhmässä on oltava vähintään yksi ehto, joka ei käytä vertailua `not_equals`.                                                                                    |
| `match.any[].all[].values` | Pakollinen                   | 1–32 vähintään yhden muun kuin tyhjemerkin sisältävää pienaakkosin kirjoitettua merkkijonoa, kukin enintään 100 merkkiä. C0- ja DEL-ohjausmerkkejä ei sallita.                                                                                                          |

<a id="platform-and-hardware"></a>

### `platform` ja `hardware`

| Kenttä                                   | Pakollisuus                     | Tyyppi ja validointi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ---------------------------------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `platform.su_form`                       | Pakollinen                      | `none`, `android` tai `toolbox`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `platform.app_can_su`                    | Pakollinen                      | Totuusarvo. Arvon on oltava `false`, kun `su_form` on `none`. Myös `android`- tai `toolbox`-muodossa voi ilmoittaa arvon `false`, jos sovelluksen hiekkalaatikko estää pääsyn.                                                                                                                                                                                                                                                                                                                      |
| `platform.has_recents`                   | Valinnainen, oletus `true`      | Totuusarvo.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `platform.has_native_navbar`             | Valinnainen, oletuksena puuttuu | Jätä pois, jos navigointipalkin näkyvyys halutaan selvittää laiteohjelmistosta. Arvo `true` tai `false` ohittaa tämän tarkistuksen.                                                                                                                                                                                                                                                                                                                                                                 |
| `platform.launcher.vendor_home_packages` | Valinnainen, oletuksena tyhjä   | Luettelo, jossa on enintään 8 yksilöllistä Android-pakettinimeä. Nämä valmistajasovellukset, kuten valmistajan ohjaussovellus, rekisteröityvät Androidin aloitusnäytöksi, mutta niissä ei ole sovellusvalikkoa. Navigointipalkin **Sovelluskäynnistin** (<span lang="en">**Launcher**</span>) ohittaa ne. Jos muuta sopivaa sovellusta ei ole, painike avaa sovelluksen **Paneelin sovelluskäynnistin** (<span lang="en">**Panel launcher**</span>), jonka sovellusluettelossa ne näkyvät edelleen. |
| `hardware.led`                           | Pakollinen                      | Avain-arvokartta, joka sisältää alla olevat LED-kentät.                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `hardware.led.mechanism`                 | Pakollinen                      | `none`, `autodetect`, `rk3576-ioctl`, `rk3576-ioctl-daemon` tai `sysfs-daemon`. Vain apupalvelun kautta käytettävät mekanismit hylätään, kun `platform.app_can_su` on `true`.                                                                                                                                                                                                                                                                                                                       |
| `hardware.led.transfer`                  | Valinnainen, oletus `identity`  | Valitsee sovellukseen käännetyn vastekäyrän. Esimerkkejä ovat `identity`, `rk3576-four-bit`, `perceptual`, `gamma` ja mitatut `points`. Katso parametrit paneelin tarjoamasta skeemasta.                                                                                                                                                                                                                                                                                                            |
| `hardware.screen_off`                    | Pakollinen                      | Valitsee sovellukseen käännetyn näytön sammutusajurin, kuten `brightness-zero`, `su-blpower`, `daemon-blpower`, `keyevent`, `screen-timeout`, `device-admin` tai `vendor-rpc`. Käyttöoikeuksien ja paikallisen herätyksen vaatimukset riippuvat valitusta toteutuksesta. Katso paneelin tarjoama skeema ja varmista toiminta laitteessa.                                                                                                                                                            |
| `hardware.has_button_backlight`          | Valinnainen, oletus `false`     | Totuusarvo. Tosi valitsee painikkeiden taustavalon rajatun toiminnon apupalvelun kautta.                                                                                                                                                                                                                                                                                                                                                                                                            |
| `hardware.local_wake`                    | Valinnainen, oletuksena puuttuu | Yksilöllisiä arvoja joukosta `touch`, `proximity` ja `button`. Ne kertovat, miten täysin pimeän paneelin voi herättää paikallisesti. `touch` tarkoittaa mitä tahansa kosketusta, `proximity` käden heilautusta läheisyysanturin kalibroinnin jälkeen ja `button` laitteen fyysistä painiketta. Jätä kenttä pois, jos herätystapoja ei tunneta. Tyhjä luettelo tarkoittaa, että vain Home Assistant herättää paneelin. Home Assistant voi aina herättää paneelin, joten sitä ei merkitä luetteloon.  |
| `hardware.zigbee_gateway_dir`            | Valinnainen, oletuksena puuttuu | Sallittujen polkujen luettelon täsmällinen polku `/vendor/bin/siliconlabs_host`. Muita polkuja ei hyväksytä.                                                                                                                                                                                                                                                                                                                                                                                        |
| `hardware.relay_base`                    | Valinnainen, oletuksena puuttuu | Yksi täsmällinen sallittu polku: `/sys/class/relay`, `/sys/class/st_relay` tai `/sys/class/strelay`. Paneelisovellus 1.1 hyväksyy myös: `/sys/devices/platform/leds`.                                                                                                                                                                                                                                                                                                                               |
| `hardware.relay_base_fallbacks`          | Valinnainen, oletus `[]`        | Enintään kolme polkua samasta sallittujen relepolkujen luettelosta. Arvojen on oltava yksilöllisiä, eikä `relay_base` saa toistua.                                                                                                                                                                                                                                                                                                                                                                  |
| `hardware.button_led_gpio_base`          | Valinnainen, oletuksena puuttuu | Kokonaisluku 0–4092. Neljän GPIO-linjan ryhmän ensimmäinen GPIO.                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `hardware.camera`                        | Valinnainen, oletuksena puuttuu | Kolmitilainen totuusarvokenttä. Jos kenttä puuttuu, Androidin laiteluettelointia voi käyttää. `true` ilmoittaa kameran ehdokkaaksi, vaikka luettelointi ei löytäisi sitä. `false` estää kameran käytön. Kamerakuvan kaappaus edellyttää aina näytöllä toimivaa kameran käyttöilmaisinta. Näytön ollessa sammutettuna myös LED-ilmaisimen on toimittava kuvauksen aikana. Ilman sammutetun näytön ilmaisua kuvaus pysähtyy, kun näyttö sammuu.                                                       |
| `hardware.microphone`                    | Valinnainen, oletuksena puuttuu | `true` ilmoittaa todennetun mikrofonin. `false` estää sen käytön. Jos kenttä puuttuu, sovellus käyttää Androidin sisäisten mikrofonien luettelointia ja tarkistaa kaappauksen ennen kuuntelua. Kenttä ei riipu kameran olemassaolosta.                                                                                                                                                                                                                                                              |
| `hardware.camera_lens_offset_px`         | Valinnainen                     | Kokonaisluku. Etäisyys näytön aktiivisen alueen yläreunasta kameran linssin keskipisteeseen ylöspäin näytön pikseleinä. Mitta ohjaa kameran käyttöilmaisimen kaaren keskitystä linssin kohdalle. Se mitataan näytön kehyksestä ja vaihtelee piirilevyittäin. Jos mittaa ei ole, jätä kenttä pois, niin ilmaisin käyttää oletusarvoa.                                                                                                                                                                |
| `hardware.touch_click_gain`              | Valinnainen, oletus `0.2`       | Luku väliltä 0.05–1.0. Skaalaa kosketusäänen voimakkuutta piirilevyllä, jolla ääni on järjestelmän oletuksella liian voimakas tai hiljainen.                                                                                                                                                                                                                                                                                                                                                        |

<a id="sensors-and-identity"></a>

### `sensors` ja `identity`

| Kenttä                          | Pakollisuus                        | Tyyppi ja validointi                                                                                                                                                                                           |
| ------------------------------- | ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sensors.proximity_technology`  | Valinnainen, oletuksena puuttuu    | Ei-tyhjä 1–100 merkin merkkijono ilman C0- tai DEL-ohjausmerkkejä. Kenttä ilmoittaa Androidin läheisyysanturin käytön.                                                                                         |
| `sensors.proximity_gpio`        | Valinnainen, oletuksena puuttuu    | Kokonaisluku 0–4095 tuettua root-oikeuksin luettavaa kaksitilaista GPIO-reittiä varten.                                                                                                                        |
| `sensors.light_technology`      | Valinnainen, oletuksena puuttuu    | Ei-tyhjä 1–100 merkin merkkijono ilman C0- tai DEL-ohjausmerkkejä. Kenttä ilmoittaa Androidin ympäristövaloanturin käytön.                                                                                     |
| `sensors.vi530x`                | Valinnainen, oletus `false`        | Totuusarvo. Tuo käyttöön apupalvelun kautta toimivan VI530x-etäisyysanturin, joka mittaa valon kulkuaikaa. Se käynnistetään ioctl-kutsulla ja sitä luetaan säännöllisesti. Edellyttää todennettua apupalvelua. |
| `sensors.cht8305`               | Valinnainen, oletus `false`        | Totuusarvo. Ottaa käyttöön sovelluksen tukeman, täsmälleen CHT8305-yhteensopivan huoneilman mittausreitin todennetun apupalvelun kautta.                                                                       |
| `sensors.room_temp_offset_c`    | Valinnainen, oletus `0.0`          | Äärellinen luku väliltä −30–30 °C.                                                                                                                                                                             |
| `identity.manufacturer`         | Valinnainen, oletuksena puuttuu    | Ei-tyhjä 1–100 merkin merkkijono ilman C0- tai DEL-ohjausmerkkejä. Jos arvo puuttuu, se päätellään ajon aikana.                                                                                                |
| `identity.model`                | Valinnainen, oletuksena puuttuu    | Ei-tyhjä 1–100 merkin merkkijono ilman C0- tai DEL-ohjausmerkkejä. Jos arvo puuttuu, se päätellään ajon aikana.                                                                                                |
| `identity.model_label_strategy` | Valinnainen, oletus `display-name` | `display-name` tai `nspanel-product-version`.                                                                                                                                                                  |

Tallennettu skeeman 2 versio voi sisältää kentän `proximity_near_below`, `proximity_near_raw`, `proximity_far_raw` tai `proximity_graded_strategy`. Lataaja hyväksyy nämä käytöstä poistetut avaimet vain yhteensopivuussyistä. Ne ohitetaan ladattaessa ja jätetään pois, kun profiiliasiakirja sarjallistetaan. Muuttumattoman tallennetun version vienti säilyttää sen alkuperäiset tavut. Erillisessä kentässä `sensors.proximity_calibration` voi antaa mitatut kalibroinnin oletusarvot niille käytössä oleville anturilähteille, joihin se soveltuu. Sovellus tarkistaa anturilähteen ennen normalisoitujen arvojen ilmoittamista ja voi käyttää ohjatussa käyttöönotossa tallennettua kalibrointia.

<a id="input-cpu-and-display"></a>

### `input`, `cpu` ja `display`

| Kenttä                              | Pakollisuus                                    | Tyyppi ja validointi                                                                                                                                                                                                 |
| ----------------------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `input.evdev_buttons`               | Valinnainen, oletus `[]`                       | Enintään 32 evdev-määritysoliota. Samaa paria `(sw, code)` ei hyväksytä kahdesti, vaikka laitesolmut eroaisivat. Määritykset, joiden `device_name`-arvot eroavat, voivat käyttää samaa paria.                        |
| `input.evdev_buttons[].node`        | Pakollinen, ellei `device_name` ole määritetty | Merkkijono muodossa `/dev/input/eventN`, jossa `N` on 1–3 desimaalinumeroa. Muita laitepolkuja ei hyväksytä.                                                                                                         |
| `input.evdev_buttons[].device_name` | Pakollinen, ellei `node` ole määritetty        | Androidin syöttölaitteen täsmällinen nimi, enintään 128 merkkiä. Näppäimet luetaan Androidin `AccessibilityService`-palvelun kautta ilman apupalvelua. Ei voi yhdistää arvoihin `node`, `grab: true` tai `sw: true`. |
| `input.evdev_buttons[].code`        | Pakollinen kullekin alkiolle                   | Linuxin syöte- tai kytkinkoodin kokonaisluku 1–767.                                                                                                                                                                  |
| `input.evdev_buttons[].grab`        | Pakollinen kullekin alkiolle                   | Totuusarvo. Tosi pyytää yksinomaista `EVIOCGRAB`-varausta.                                                                                                                                                           |
| `input.evdev_buttons[].event_type`  | Pakollinen kullekin alkiolle                   | Enintään 64 merkin merkkijono, joka vastaa lauseketta `KEYCODE_[A-Z0-9_]+`.                                                                                                                                          |
| `input.evdev_buttons[].sw`          | Valinnainen, oletus `false`                    | Totuusarvo. Epätosi valitsee `EV_KEY`-tapahtumat, tosi `EV_SW`-tapahtumat.                                                                                                                                           |
| `input.evdev_buttons[].release`     | Valinnainen, oletus `false`                    | Totuusarvo. Tosi ilmoittaa myös näppäimen vapautuksen `event_type`-arvona, jonka perässä on `_RELEASED`.                                                                                                             |
| `cpu.governors`                     | Valinnainen, oletuksena puuttuu                | Avain-arvokartta, jossa ainoat sallitut avaimet ovat `Performance`, `Efficiency` ja `Auto`. Kunkin arvon on oltava 1–32 merkin suoritinsäätimen nimi, joka vastaa lauseketta `[a-z][a-z0-9_-]*`.                     |
| `display.physical_ppi`              | Valinnainen, oletuksena puuttuu                | Kokonaisluku 50–1000.                                                                                                                                                                                                |

### `provisioning`

| Kenttä                                        | Pakollisuus                                                 | Tyyppi ja validointi                                                                                                                                                                                                                       |
| --------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `provisioning.access.shizuku`                 | Käytöstä poistettu yhteensopivuuskenttä                     | Vanhat arvot hyväksytään ja ohitetaan. Ne eivät avaa käyttöoikeusreittiä sovelluksen ajon aikana.                                                                                                                                          |
| `provisioning.software`                       | Valinnainen, oletus `{}`                                    | Sovelluksen määrittämät ohjelmistokäytännöt sisältävä avain-arvokartta.                                                                                                                                                                    |
| `provisioning.software.webview.artifact`      | Valinnainen, oletuksena puuttuu                             | Sovelluksen määrittämä tunnus alla olevasta taulukosta. Profiili ei voi antaa URL-osoitetta, versiota tai allekirjoittajan tiivistettä.                                                                                                    |
| `provisioning.software.companion.max_version` | Pakollinen, jos `provisioning.software.companion` on mukana | Pisteillä erotettu julkaisuversio, jolla on sama syntaksi ja 64 merkin raja kuin kentällä `requires.min_core_version`.                                                                                                                     |
| `provisioning.display.density`                | Valinnainen, oletuksena puuttuu                             | Kokonaisluku 80–640 dpi tai nimetty strategia `nspanel-variant`.                                                                                                                                                                           |
| `provisioning.display.font_scale`             | Valinnainen, oletuksena puuttuu                             | Äärellinen luku väliltä 0.5–1.5.                                                                                                                                                                                                           |
| `provisioning.packages`                       | Valinnainen, oletus `[]`                                    | Luettelo, jossa on 0–128 pakettien tavoitetilaa määrittävää oliota.                                                                                                                                                                        |
| `provisioning.packages[].package`             | Pakollinen kullekin alkiolle                                | Yksilöllinen Android-paketin nimi, joka vastaa lauseketta `[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+`.                                                                                                                                       |
| `provisioning.packages[].desired_state`       | Valinnainen, oletus `disabled`                              | `disabled`. Kuvaa tavoitetilan. Toimenpiteen suorittaminen vaatii erillisen suostumuksen.                                                                                                                                                  |
| `provisioning.packages[].importance`          | Valinnainen, oletus `optional`                              | `recommended` tai `optional`. Tärkeys vaikuttaa vain esitystapaan. Muutoksia ei toteuteta oletuksena.                                                                                                                                      |
| `provisioning.packages[].tags`                | Valinnainen, oletus `[]`                                    | Enintään kahdeksan tunnistetta. Kukin on 1–24 merkin pituinen, alkaa pienellä ASCII-kirjaimella ja sisältää sen jälkeen vain pieniä kirjaimia, numeroita tai merkin `-`.                                                                   |
| `provisioning.packages[].note`                | Valinnainen, oletuksena tyhjä merkkijono                    | Merkkijono, enintään 500 merkkiä. Huomautuksilla voi täydentää selityksiä. Niissä ei määritellä toimenpiteitä.                                                                                                                             |
| `provisioning.recipes`                        | Valinnainen, oletus `[]`                                    | Enintään 32 valintaa sovelluksen määrittämistä toimenpiteistä.                                                                                                                                                                             |
| `provisioning.recipes[].id`                   | Pakollinen kullekin alkiolle                                | Yksilöllinen rekisteröity tunnus. Skeema 2 tuntee tunnukset `nspanel-pro.watchdog-e2big-repair` ja `tpa10.vendor-stack-minimize`. Toimenpiteisiin ei voi sisällyttää argumentteja, komentoja, URL-osoitteita tai työnkulkujen määritelmiä. |

Alla olevat WebView-tunnukset viittaavat seuraaviin sovelluksen määrittämiin koontiversioihin ja yhteensopivuustietoihin:

| Koontiversion tunnus  | Sovelluksen määrittämä koontiversio                                                                      |
| --------------------- | -------------------------------------------------------------------------------------------------------- |
| `lineageos-138-arm`   | LineageOS System WebView `138.0.7204.63`. ARM-ABIt `armeabi-v7a` ja `arm64-v8a`. Android 8–9.            |
| `lineageos-150-arm`   | LineageOS System WebView `150.0.7871.63`. ARM-ABI `armeabi-v7a`. Android 10 tai uudempi.                 |
| `lineageos-150-arm64` | LineageOS System WebView `150.0.7871.63`. ARM-ABIt `armeabi-v7a` ja `arm64-v8a`. Android 10 tai uudempi. |
| `lineageos-156-arm`   | LineageOS System WebView `156.0.8078.47`. ARM-ABI `armeabi-v7a`. Android 10 tai uudempi.                 |

WebView-koontiversion kenttä valitsee version, jonka latausosoite, tarkistussumma, paketti, versio ja allekirjoittaja on käännetty osaksi sovellusta. Home Assistantista käynnistetty paneelisovelluksen päivitys voi asentaa myös yhteensopivan WebView'n. Jos päivitys jää kesken, yritä uudelleen kyseisen päivityksen korjauksen kautta. Profiilin tuominen tai aktivointi ei käynnistä päivitystä. Katso [Päivitä WebView](/fi/hardware/guides/update-the-webview/).

<a id="conditional-driver-requirements"></a>

### Ehdolliset ajurivaatimukset

Täytettyjen kenttien valitsemat ajurit on lueteltava kentässä `requires.drivers`. Paneelin tarjoama ajuriluettelo kertoo kunkin ajurin käyttöoikeusvaatimukset. Useat Androidin ja valmistajapalvelujen toteutukset toimivat ilman root-oikeuksia.

| Profiilin ehto                                                              | Vaadittu ajuri              |
| --------------------------------------------------------------------------- | --------------------------- |
| `platform.su_form: android` ja `platform.app_can_su: true`                  | `access.android-su`         |
| `platform.su_form: toolbox` ja `platform.app_can_su: true`                  | `access.toolbox-su`         |
| `hardware.led.mechanism: autodetect`                                        | `led.autodetect`            |
| `hardware.led.mechanism: rk3576-ioctl`                                      | `led.rk3576-ioctl`          |
| `hardware.led.mechanism: rk3576-ioctl-daemon`                               | `led.rk3576-ioctl-daemon`   |
| `hardware.led.mechanism: sysfs-daemon`                                      | `led.sysfs-daemon`          |
| `hardware.screen_off: brightness-zero`                                      | `screen.brightness-zero`    |
| `hardware.screen_off: su-blpower`                                           | `screen.su-blpower`         |
| `hardware.screen_off: daemon-blpower`                                       | `screen.daemon-blpower`     |
| `hardware.screen_off: keyevent`                                             | `screen.keyevent`           |
| `hardware.screen_off: screen-timeout`                                       | `screen.screen-timeout`     |
| `hardware.screen_off: device-admin`                                         | `screen.device-admin`       |
| `hardware.screen_off: vendor-rpc`                                           | `screen.vendor-rpc`         |
| `hardware.screen_off: accessibility-lock` (1.1)                             | `screen.accessibility-lock` |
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

<a id="syntax-and-storage-quotas"></a>

### Syntaksi- ja tallennusrajat

| Kohde                                            | Raja                                                                 |
| ------------------------------------------------ | -------------------------------------------------------------------- |
| Yksi käsittelemätön YAML-versio                  | 128 KiB UTF-8-tavuja.                                                |
| YAML-asiakirjojen määrä                          | Täsmälleen yksi. Tyhjä syöte ei kelpaa.                              |
| YAML-aliakset                                    | Nolla.                                                               |
| Sisäkkäisyys                                     | Enintään 20 kokoelmatasoa.                                           |
| Jäsentimen työmäärä                              | Enintään 20 000 jäsennystapahtumaa.                                  |
| Yksi avain-arvokartta tai luettelo               | Enintään 512 alkiota ennen tarkempien kenttärajojen soveltamista.    |
| Yksi merkkijono                                  | Enintään 16 384 merkkiä ennen tarkempien kenttärajojen soveltamista. |
| Paneelin tuotujen profiiliversioiden luettelo    | Hyväksyy enintään 128 versiota.                                      |
| Yksi tuotu profiilitunnus paneelilla             | Hyväksyy enintään 16 versiota.                                       |
| Paneelin tuotujen YAML-tiedostojen tallennustila | Yhteensä enintään 4 MiB.                                             |

<a id="requirements"></a>

## Vaatimukset

Profiili ilmoittaa tarvitsemansa sovelluksen vähimmäistoiminnot ja siihen käännetyt ajurit. Jos vaatimus ei täyty, validointi hylkää profiilin. Puuttuva vaatimus ja epäonnistunut laitetarkistus ovat eri tilanteita. Ensimmäisessä ha-paneldin koontiversio ei tunne pyydettyä mekanismia. Jälkimmäisessä mekanismi on mukana sovelluksessa, mutta sitä ei saatu käyttöön tällä paneelilla.

Älä lisää vaatimuksia varmuuden vuoksi. Käyttämättömän, korotettuja oikeuksia vaativan ajurin lisääminen vaikeuttaa profiilin käyttöä ja tarkistamista lisäämättä toimintoja.

<a id="match-rules"></a>

## Täsmäytyssäännöt

Säännöt käyttävät vain ha-paneldin ilmoittamia muuttumattomia tietoja `match.any[].all[].field`. Luettelo `match.any` yhdistää ryhmät TAI-operaatiolla. Ryhmän luettelo `all` yhdistää ehdot JA-operaatiolla. Ehdot tukevat vertailuja `equals`, `not_equals` (1.1), `starts_with` ja `contains`, joiden odotusarvot ovat pienaakkosia. Säännöllisiä lausekkeita ei tueta.

Jokaisella ryhmällä on haaraprioriteetti `priority`, jonka arvo on 0–1000. Mukana toimitetuista profiileista valitaan se, jonka täsmäävällä ryhmällä on suurin prioriteetti. Jäljelle jäävän tasatilanteen ratkaisee profiilin `match.priority`. Täydellisessä tasatilanteessa valitaan varmuuden vuoksi Generic. Käytä suuria ryhmäprioriteetteja täsmällisille tuotetunnisteille ja pienempiä laajoille yhteensopivuussäännöille. Pelkkä osuma tunnukseen `px30`, `rk3326`, `rk3566`, `rk3576` tai muuhun usealla laitteella käytettyyn viitenimeen ei riitä perusteeksi laitekohtaisille ohjaimille.

Täsmäytys valitsee profiiliehdokkaan. Ajurit tarkistavat vielä toimintojen saatavuuden laitteessa. Kun tarkistus ja profiilin ilmoitus ovat ristiriidassa, sovellus käyttää varovaisempaa tulosta.

<a id="named-model-strategies"></a>

## Nimetyt mallistrategiat

Skeemassa ei ole yleistä lausekekieltä tai vapaamuotoisia ehdollisia muutoksia. Sovellus määrittelee suppeat nimetyt strategiat:

- `identity.model_label_strategy: nspanel-product-version` tulkitsee NSPanel-malliversion ja laiteohjelmiston tunnisteen.
- `provisioning.display.density: nspanel-variant` valitsee dokumentoidun 86P- tai 120P-mallin pikselitiheyden.
- Oletusarvo `display-name` ja kiinteät kokonaislukuarvot jättävät nämä muunnokset tekemättä.

`hardware.relay_base_fallbacks` sisältää rajatun joukon tunnettuja tuettuja releluokan nimimuutoksia. Kenttä ei suorita lausekkeita eikä hae mielivaltaisia polkuja.

Strategiat ovat skeemassa nimettyjä, sovellukseen käännettyjä rajattuja muunnoksia. Profiilista ei ladata skriptejä. Strategiat eivät voi tehdä I/O-operaatioita tai kutsua ajureita. Paneelin tarjoama skeema kuvaa tuetut strategiat ja niiden syötteet.

Luo erilliset profiilit, jos mikään nimetty strategia ei kata eroa tai jos tuotteet tarvitsevat eri ajurit, käyttöoikeustasot, palautusodotukset tai erikseen ylläpidetyn näytön toiminnasta.

<a id="capabilities-and-compiled-drivers"></a>

## Toiminnot ja sovellukseen käännetyt ajurit

Toimintomääritys sisältää laitteistotiedot ja tarvittaessa ajuritunnuksen tyypitettyine parametreineen. Ajuritunnukset viittaavat ha-paneldiin käännettyihin toteutuksiin. Ajuri validoi polut, arvoalueet, tapahtumakoodit, pakettinimet ja muut tietoturvan kannalta olennaiset syötteet. Korotettuja oikeuksia vaativat polut valitaan sovelluksen sallittujen polkujen luetteloista. Säilytetty `provisioning.software.webview.artifact`-metatieto viittaa URL-osoitteeseen, versioon, tiedoston tarkistussummaan ja allekirjoittajan tiivisteeseen, jotka on käännetty sovellukseen ja tarkastettu sen mukana. Profiili ei voi määritellä tätä luottamusperustaa uudelleen. Käyttäjän käynnistämä päivitys tarkistaa asennetun palveluntarjoajan ja sen yhteensopivuuden ennen koontiversion käyttöä. Profiili ei voi antaa muuta ladattavaa tiedostoa tai luottamusperustaa.

Profiili ei voi sisältää:

- komentotulkin komentoja tai argumenttitaulukoita
- apupalvelun komentojen nimiä
- mielivaltaisia tiedostojärjestelmän luku- tai kirjoitusoperaatioita
- natiivikirjastoja, ioctl-numeroita tai tavumuotoista hyötykuormaa
- APK-osoitteita, allekirjoittajien tiivisteitä tai uusia päivitystiedostoja
- suoritettavia lausekkeita, joilla on pääsy verkkoon, tiedostojärjestelmään, prosesseihin, reflektioon tai kelloon
- tunnistetietoja, Home Assistantin käyttöoikeustunnuksia tai MQTT-määrityksiä.

Ilmoitettu toiminto on vasta ehdokas, kunnes ajuri vahvistaa sen. Käyttöliittymässä ja diagnostiikassa on erotettava tilat **ilmoitettu**, **käytettävissä**, **ei käytettävissä** ja **käyttöoikeus puuttuu**. YAML-määritys ei todista toiminnon saatavuutta.

<a id="compatibility-behaviour"></a>

## Toiminta yhteensopivuusongelmissa

ha-paneld käsittelee yhteensopivuusvirheet ongelmina, jotka estävät profiilin aktivoinnin. Paneeli voi silti käynnistyä:

- Skeema `2` on ainoa hyväksytty asiakirjamuoto. Skeeman 1 tallennetut versiot voi edelleen luetella, viedä ja poistaa. Niitä ei voi aktivoida. Jos valittu versio ei ole yhteensopiva, sovellus käyttää viimeisintä toimivaksi todettua yhteensopivaa skeeman 2 versiota, täsmäävää mukana toimitettua profiilia tai mukana toimitettua `generic.yaml`-profiilia.
- Tuntematon vaadittu ajuri tai muunnos estää aktivoinnin.
- Asennetut paikalliset versiot validoidaan uudelleen sovelluspäivityksen jälkeen.
- Alkuperäinen YAML ja sen sisältötiiviste ovat tunnistettavissa validoinnin ja normalisoinnin jälkeenkin.
- Jos aktivointi epäonnistuu, sovellus palauttaa viimeisimmän toimivaksi todetun version.
- Jos mikään paneelikohtainen profiili ei toimi, ha-paneld käynnistyy mukana toimitetun `generic.yaml`-varaprofiilin varovaisin asetuksin. Jos se puuttuu tai on vioittunut, sovellus pitää paikallisen hallintanäkymän käytettävissä hätämäärityksellä, joka ei ilmoita paneelin laitteistotoimintoja.

Sisältötiivisteellä ja mahdollisella erikseen julkaistulla allekirjoituksella on eri tehtävät. Paneelin omassa aktivointitapahtumassa version tiiviste yksilöi täsmälleen tallennetun ja valitun YAML-asiakirjan. Ulkoinen allekirjoitus voi auttaa tunnistamaan julkaisijan. Profiilin lataaja ei tulkitse allekirjoitusta käyttöoikeudeksi. Kumpikaan ei anna root-oikeuksia tai lupaa ohittaa validointia ja vahvistusta.

<a id="matching-precedence"></a>

## Täsmäytyksen etusijajärjestys

Valintajärjestys estää yhteisötiedostojen aktivoitumisen itsestään tunnetuissa laitteissa:

1. Järjestelmänvalvojan nimenomainen, kelvollinen valinta, joka on sidottu täsmälliseen mukana toimitettuun tai paikalliseen versioon.
2. Mukana toimitetun profiilin automaattinen täsmällinen osuma.
3. Mukana toimitettujen yhteensopivuusprofiilien automaattiset varaosumat.
4. Generic.

Paikallisten ja yhteisöprofiilien täsmäytyssäännöt arvioidaan vain esikatselua ja vertailua varten. Ne eivät osallistu automaattiseen valintaan. Tiedoston tuonti tai tallennus ei siksi voi ohittaa mukana toimitettujen profiilien tunnistusta. Aktivointi vaatii aina nimenomaisen valinnan, joka on sidottu tiettyyn versioon.

<a id="compatibility-checklist-for-authors"></a>

## Yhteensopivuuden tarkistuslista tekijälle

Varmista ennen uuden version jakamista:

- Skeema `2` ja kaikki kentät läpäisevät validoinnin vanhimmassa tiedoston ilmoittamassa sovellusversiossa.
- Kaikki vaaditut ajurit ovat mukana kyseisessä versiossa.
- Täsmälliset tunnistetestit kattavat kaikki ilmoitetut mallit ja laiteohjelmistoperheet.
- Lähellä osumaa oleva testitapaus ei täsmää toiseen samaa järjestelmäpiiriä käyttävään tuotteeseen.
- Jokainen nimetyn strategian raja on tarvittaessa testattu juuri rajan alta, rajalla ja heti sen yläpuolella.
- Jokaisella täsmällisellä osumaryhmällä on yleistä varasääntöä suurempi haaraprioriteetti, ja profiilien välisille törmäyksille on testitapaukset.
- Profiili ei estä käynnistystä, vaikka valinnainen laitteisto tai käyttöoikeus puuttuu.
- Edellinen aktiivinen versio on edelleen käyttökelpoinen palautuskohde.
