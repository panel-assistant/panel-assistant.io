---
title: Valmistajan paketit
description: Estä häiritsevää valmistajan sovellusta käynnistymästä automaattisesti ja piirtämästä kojelaudan päälle. Valitse paketit itse ja peru muutos tarvittaessa.
---

Laiteohjelmiston päivityksen jälkeen valmistajan sovellus voi käynnistyä itsestään ja näyttää kelluvan pienoisohjelman kojelaudan päällä. Esimerkiksi Sonoff NSPanel Pro 120:ssa eräs laiteohjelmiston päivitys sai paketin `com.eWeLinkControlPanel` käynnistymään automaattisesti ja lisäämään ohjauspienoisohjelman paneelin muun sisällön päälle. Paneelisovellus voi rajoittaa tällaisia paketteja, mutta ainoastaan itse valitsemiasi.

<a id="what-it-does"></a>

## Miten rajoitus toimii

Paneelisovellus suorittaa taustalla kolme korotettuja käyttöoikeuksia vaativaa toimintoa. Se soveltaa valintoja vasta, kun ensimmäinen käyttöönotto on valmis. Käynnistyessään sovellus ottaa tallennetut valinnat uudelleen käyttöön sallituissa paketeissa, jos root-oikeudet tai root-aputaustapalvelu ovat käytettävissä.

| Toiminto                      | Komento                                     | Vaikutus                                                                                                                    |
| ----------------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Pakota pysäytys               | `am force-stop <pkg>`                       | Pysäyttää sovelluksen ja poistaa sen näyttämät kelluvat pienoisohjelmat.                                                    |
| Estä automaattinen käynnistys | `pm disable-user --user 0 <pkg>`            | Estää sovellusta käynnistymästä, kun paneeli seuraavan kerran käynnistyy. Muutoksen voi perua komennolla `pm enable <pkg>`. |
| Estä piirtäminen päälle       | `appops set <pkg> SYSTEM_ALERT_WINDOW deny` | Poistaa sovelluksen oikeuden piirtää kelluvan ikkunan kojelaudan päälle.                                                    |

Kaikki kolme toimintoa vaativat korotetut käyttöoikeudet. Toiminto tarvitsee siis **root-oikeudet tai [root-aputaustapalvelun](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Esimerkiksi [Tuya TPA10](/fi/hardware/panels/tuya/tpa10/) -paneelissa sovellus ei pääse käyttämään root-oikeuksia suoraan, joten toimiva aputaustapalvelu suorittaa komennot `STOP`, `DISABLE` ja `OVERLAY`.

<a id="using-it"></a>

## Valmistajan pakettien hallinta

Hallitse valmistajan paketteja paneelin oman verkkokäyttöliittymän **Asenna**-välilehdellä. Sitä voi tarvita, kun otat paneelin käyttöön tai päivität laiteohjelmiston.

Avaa paneelin osoite suoraan, esimerkiksi `http://<panel-ip>:8888/install` oletusportilla. Paneelin Home Assistant -laitesivun **Vieraile**-painike voi avata paneelin verkkokäyttöliittymän tai sen sivun Panel Assistantin sivupalkissa. Avaa paneelin verkkokäyttöliittymässä **Asenna** ja etsi **Valmistajan paketit** -kortti. Paneelisovelluksen versiossa 1.0.7 niiden nimet ovat **<span lang="en">Install</span>** ja **<span lang="en">Vendor packages</span>**.

Avaa hallittavissa olevien sovellusten luettelo painamalla **Etsi paketti…**. Versiossa 1.0.7 painikkeen teksti on **<span lang="en">Find a package…</span>**. Sovellukset on ryhmitelty valinnan helpottamiseksi:

- **Suositukset tälle paneelille**: laiteprofiilissa merkityt laiteohjelmiston sovellukset. NSPanel Pro -profiili sisältää paketin `com.eWeLinkControlPanel`, joka näkyy, jos se on asennettu ja sitä saa rajoittaa. Kullakin rivillä on **tunnisteita**, kuten `vendor` (**valmistajan**) paneelin valmistajan sovelluksille, `chipset` piirivalmistajan tehdas- ja testisovelluksille, `overlay` (**voi näkyä päällä**) tai `boot`. Profiilin lyhyt **huomautus** kertoo, miksi paketti näkyy luettelossa.
- **Muut sovellukset**: paneelin sovellukset, jotka eivät kuulu Androidin ydinosiin. Jos paneelilla ei ole tunnettua profiilia, etsi täältä valmistajan lisäsovelluksia, joilla on kuvake käynnistimessä tai lupa piirtää muun sisällön päälle. Jos pakettia ei näy, voit syöttää sen nimen suoraan.
- **Suurin CPU-käyttö**: tällä hetkellä eniten suoritinaikaa käyttävät paketit. Suojatut paketit näkyvät vertailun vuoksi ilman toimintopainiketta. Rajoita vain paketteja, jotka tunnistat.

Valitse **Rajoita** paketille, jota voi rajoittaa, tai kirjoita paketin nimi, jos tiedät sen. Jos **Rajoita kaikkia suositeltuja** näkyy, se valitsee paneeliin asennetut suositellut paketit, joita saa rajoittaa. Valinta tallentuu heti. Kortissa näkyvät valitut paketit, ja jokaisella on **Ota uudelleen käyttöön** -painike. Pakettivalitsimessa on sama toiminto myös sallituille paketeille, jotka on jo poistettu käytöstä.

Uudessa asennuksessa ei ole valittu yhtään pakettia. Ilman root-oikeuksia tai aputaustapalvelua kortti näkyy lukittuna ja kertoo, mikä käyttöoikeus puuttuu. Jos paneelisovelluksen versiossa 1.0.7 on käytössä <span lang="en">Hardened</span>-tila ja avaat paneelin verkko-osoitteen toiselta laitteelta, hyväksy **<span lang="en">Tame</span>**, **<span lang="en">Tame all recommended</span>** tai **<span lang="en">Re-enable</span>** itse paneelissa.

<a id="safety"></a>

## Turvallisuus

- **Muutoksen voi perua.** Valitse **Ota uudelleen käyttöön**. Rajoitus jättää paketin asennetuksi ja sovelluksen tiedot tallelle. Sovelluksen tai laiteohjelmiston päivitys voi muuttaa käytettävissä olevia paketteja. Jos paneelisovelluksen asetukset säilyvät, myös valintasi säilyvät.
- **Kriittisiä paketteja ei saa rajoittaa.** Sovellus suojaa järjestelmän käyttöliittymän, Asetukset, puhelintoiminnot, Androidin sovelluskehyksen ja Panel Assistantin. Myös root-aputaustapalvelu kieltäytyy pysäyttämästä tai poistamasta näitä paketteja käytöstä.
- **Palautus yrittää palauttaa tallennetun käyttöoikeuden.** Kun otat uudelleen käyttöön paneelisovelluksen rajoittaman paketin, sovellus yrittää palauttaa oikeuden piirtää muun sisällön päälle sen tiedon perusteella, jonka se tallensi ennen rajoittamista. Jos palautus epäonnistuu, se säilyttää tiedon uutta yritystä varten. Jos paketti poistettiin käytöstä paneelisovelluksen ulkopuolella eikä kyseistä käyttöoikeutta ole tallennettu, **Ota uudelleen käyttöön** yrittää vain ottaa paketin käyttöön.

:::caution
Valitset käytöstä poistettavia paketteja. Valitse vain tunnistamaasi valmistajan ohjelmistoa. Jos poistat käytöstä käyttämäsi valmistajan sovelluskäynnistimen, paneelia voi olla vaikea käyttää sen omalta näytöltä. Jos pääset edelleen paneelin verkkokäyttöliittymään, valitse **Valmistajan paketit** -kortista **Ota uudelleen käyttöön**. Jos olet epävarma, jätä paketti ennalleen.
:::
