---
title: Shelly Wall Display X2i
description: Ota Panel Assistant käyttöön Shelly Wall Display X2i:ssä ja tarkista, mikä toimii tässä 6,9 tuuman Android 11 -paneelissa.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 tuumaa, 1440 × 720
support: Täysi
root: 'Root-oikeuksia ei tarvita. Käyttöönotto vaatii USB-virheenkorjauksen, jonka avaaminen riippuu laiteohjelmistosta'
webview_ships_with: 'Chromium 131.0.6778.200 laiteohjelmistossa 2.5.4'
webview_can_reach: 'Chromium 131 — ennen laiteohjelmistoversiota 2.8.5 tehdyissä mittauksissa käytettävissä oli vain valmistajan toteutus. Uudempaa Shellyn allekirjoittamaa toteutusta ei ollut saatavilla. Versiossa 2.8.5 omistaja voi valita WebView-toteutuksen. Valittavia toteutuksia ei ole varmennettu tällä X2i:llä. Chromium 131 ei enää saa Chromium-projektin tietoturvakorjauksia'
released: '2025-12 (arvio)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

:::danger[Pysy laiteohjelmistoversiossa 2.8.5 tai sitä vanhemmassa]
**Älä vielä päivitä X2i:tä laiteohjelmistoversioon 2.8.6 tai uudempaan.** Versioissa 2.8.6 ja 2.8.7 Shellyn käynnistin eli sen oma aloitusnäyttösovellus korvaa Panel Assistantin aloitusnäyttönä. Näistä versioista ei voi palata aiempaan versioon asetuksista, eikä X2i hyväksy vanhemman version asennusta.

Katso [laiteohjelmistovaroitus](/fi/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Panel Assistantin asentaminen

1. [Avaa kehittäjätila](#unlocking-developer-mode) ja ota USB-virheenkorjaus käyttöön. Kun paneeli on pöydällä, se voi saada virran vaiheen 2 USB-kaapelista, joten verkkovirtaa ei tarvita.
2. Liitä paneeli tietokoneeseen tiedonsiirtoa tukevalla **USB-A–USB-C**-kaapelilla. USB-C–USB-C-kaapeli ei toimi.
3. Käynnistä [USB-asennusohjelma](/fi/install/install-over-usb/) Home Assistantista. Jos paneeli pyytää hyväksymään tietokoneen avaimen, hyväksy se.
4. Liitä paneeli Wi-Fi-verkkoon, kun asennusohjelma avaa paneelin Wi-Fi-asetukset. Jos asetukset eivät avaudu tai ohitat tämän vaiheen, valitse myöhemmin paneelissa **Verkkoasetukset**.
5. Jos paneeli pyytää valitsemaan aloitussovelluksen, noudata näytön ohjetta.
6. Tee käyttöönoton aikana pyydetyt kädenliikkeet. Niiden avulla paneeli oppii tunnistamaan, kun joku on lähellä.

Jos asennusohjelma ei löydä paneelia, [kokeile toista kaapelia](/fi/hardware/panels/shelly/#connecting-a-panel-to-a-computer).

Versiosta 1.0 alkaen Panel Assistant määrittää näytön ja tekstin koon. Se poistaa käytöstä myös pienen Shelly-ohjaimen, joka näkyy kaikkien sovellusten päällä.

Avaa Shellyn oma sovellus tuomalla navigointipalkki näkyviin ja pitämällä **Määritä**-sivun **Käynnistyssovellus**-asetuksen automaattisena. Avaa sitten **Käynnistin** ja valitse Shellyn sovellus, jos se näkyy luettelossa.

<a id="unlocking-developer-mode"></a>

## Kehittäjätilan avaaminen

Tämä piilotettu avaustapa toimi aiemmissa laiteohjelmistoversioissa, myös versiossa 2.5.4. [Erään omistajan mukaan se ei enää toimi versiossa 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125).

1. Avaa **Asetukset → Yleiset → Tietoja laitteesta**.
2. Napauta näiden kahden rivin oikeassa reunassa olevia **arvoja** alla olevassa järjestyksessä. Napauta tasaiseen tahtiin, sillä näyttö palaa aloitusnäkymään, jos et napauta sitä muutamaan sekuntiin.

   > **Laiteohjelmistoversio:**, **Laitteistoversio:**, **Laiteohjelmistoversio:**, **Laiteohjelmistoversio:**, **Laitteistoversio:**, **Laiteohjelmistoversio:**, **Laitteistoversio:**, **Laitteistoversio:**

   ![X2i:n Tietoja laitteesta -näkymä. Laitteistotietokortissa näkyvät sarjanumero, laitetunniste, numeerinen laitetunniste ja laitteistoversio. Kolme ensimmäistä arvoa on peitetty kuvassa. Alla olevassa ohjelmistotietokortissa näkyvät laiteohjelmistoversio, laiteohjelmiston päivämäärä, WebView ja WebView-versio. Ylemmän kortin Laitteistoversio-rivillä ja alemman kortin Laiteohjelmistoversio-rivillä oikealla oleva arvo on rajattu yhtenäisellä viivalla ja vasemmalla oleva nimi katkoviivalla. Korttien alla ovat kaatumisraporttien kytkin ja Tarkista päivitykset -painike.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

3. Jos mitään ei avaudu, napauta samassa järjestyksessä rivien kahta **nimeä**, jotka on rajattu katkoviivalla.
4. Ota USB-virheenkorjaus käyttöön asetuksiin ilmestyneessä kohdassa **Kehittäjäasetukset**.

Jos kehittäjätila ei avaudu, pyydä Shellyltä ohjeet juuri oman mallisi ja laiteohjelmistoversiosi kehittäjätilan avaamiseen. Emme tiedä tapaa ottaa verkko-ADB:tä käyttöön ilman tietokonetta, joten ensimmäiseen asennukseen tarvitaan USB-yhteys.

<a id="screen-off-and-waking"></a>

## Näytön sammutus ja herätys

Panel Assistantin versiosta 1.0 alkaen paneelisovellus voi sammuttaa taustavalon kokonaan ilman root-oikeuksia. Voit herättää näytön seuraavilla tavoilla:

- **Kosketus:** kosketa näyttöä kerran.
- **Lähestyminen:** heilauta kättä tai kävele paneelin luo. Tämä edellyttää, että olet tehnyt käyttöönoton aikana pyydetyt kädenliikkeet.
- **Home Assistant:** kytke näyttö päälle itse tai automaatiolla.

Versiosta 1.1.0-rc2 alkaen paneeli käyttää sen sijaan Androidin näytön aikakatkaisua tai näytön lukitusta, jos Shellyn salasanasuojaus on käytössä. Jos kumpikaan ei toimi, paneeli voi vain himmentää näyttöä.

Kun Shellyn salasana oli asetettu, simuloitu napautus ei herättänyt paneeliamme. Emme ole testanneet oikeaa kosketusta. Home Assistant kytki näytön takaisin päälle, kun olimme poistaneet salasanan.

<a id="relays"></a>

## Releet

Paneelisovelluksen versiosta 1.0.1 alkaen Panel Assistant voi ohjata virransyöttöalustan releitä ilman root-oikeuksia. Releiden ohjaus toimi testaamassamme X2i:ssä. Ohjaimet näkyvät Home Assistantissa, kun paneelin profiili ja laiteohjelmisto tukevat niitä.

- **Releet eivät toimi paneelin käyttäessä USB-virtaa.** Ne tarvitsevat verkkovirtaa virransyöttöalustan kautta.
- Shellyn laiteohjelmistopäivitys voi estää releiden ohjauksen.
- Versiosta 1.1.0-rc2 alkaen SW-liittimeen kytketty painokytkin kytkee releen 1 päälle tai pois myös ilman Home Assistantia. Jos Shellyn laiteohjelmiston versio on 2.8.6 tai uudempi, painokytkin toimii vain näytön ollessa päällä. Tätä toimintoa ei voi poistaa käytöstä.

<a id="what-this-panel-does-not-have"></a>

## Mitä tästä paneelista puuttuu

- **Viimeisimmät:** laiteohjelmistossa ei ole sovelluksenvaihtajaa.
- **Laitteisto:** ei kameraa, lämpötila- tai kosteusanturia eikä fyysisiä painikkeita.
- **Root-oikeudet:** alkuperäisessä laiteohjelmistossa ei ole tuettua tapaa saada niitä. Uudelleenkäynnistys paneelisovelluksesta vaatii root-oikeudet.

Kuvakaappaukset ja etänapautukset voivat toimia esteettömyyspalvelun kautta ilman root-oikeuksia. Etänapautukset riippuvat myös suojausasetuksistasi.

Yhteisön kehittämä menetelmä root-oikeuksien saamiseksi muuttaa käynnistysosiota, eikä meillä ole varmennettua levykuvaa sen palauttamiseen. Älä koskaan kirjoita toisen laitteen `security`- tai `trust`-osiota omaan laitteeseesi. Lue [Shellyä koskevat laiteohjelmiston varmuuskopiointiohjeet](/fi/hardware/guides/firmware-backup-and-restore/#per-panel-notes) ennen minkään osion kopiointia.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Laiteohjelmisto ja toimitusversion merkitys

Tulokset ovat yhdestä X2i:stä, jonka laiteohjelmistoversio oli toimitettaessa 2.5.4.

| Laiteohjelmisto         | Havainnot tästä paneelista                                                                                                                                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 2.5.4                   | Ei laitteen omistajaa eikä laitteen järjestelmänvalvojaa                                                                                                                                                     |
| 2.7.4                   | Shellyn käynnistin saa Androidin ”laitteen omistajan” roolin, eikä sitä voi enää poistaa käytöstä. Se ei rajoittanut muita sovelluksia. Panel Assistant pysyi aloitusnäyttönä ja jatkoi toimintaansa         |
| 2.8.2                   | Sovelluksen päivitys Home Assistantin kautta säilytti asetukset ja aloitusnäytön                                                                                                                             |
| 2.8.3                   | Uusi asennus verkon kautta onnistui. Sovelluksen päivityksiä Home Assistantin kautta ei testattu tällä versiolla                                                                                             |
| 2.8.2 ja 2.8.3          | Asetusten palautus, kirkkauden säilyminen uudelleenkäynnistyksen jälkeen ja näytön sammutus (ilman Shellyn salasanaa) toimivat. Palautus ohittaa käynnistysäänen mykistysasetuksen ja verkko-ADB:n asetukset |
| 2.8.4 ja 2.8.5          | Testattu osittain. Katso [tuoteperheen sivu](/fi/hardware/panels/shelly/#current-firmware-and-compatibility)                                                                                                 |
| 2.8.5-tietoturvapaketti | Tämän erikseen ladattavan paketin asennuksen jälkeen paneeli pyysi hyväksymään tietokoneen avaimen näytöllä. Tavallinen 2.8.5-päivitys ei aiheuttanut tätä pyyntöä                                           |

Versioissa 2.8.2 ja 2.8.3 emme ole testanneet näytön herättämistä sormella koskettamalla emmekä mitanneet läheisyys- ja valoanturien toimintaa.

Laiteohjelmistoversioissa 2.8.0–2.8.5 on toiminto **Poista kaikki päivitykset**, joka palauttaa Shellyn sovelluksen toimitusversioon. **Jos paneelisi laiteohjelmistoversio oli toimitettaessa vanhempi kuin 2.6.2, toiminto palauttaa myös paneelin tehdasasetukset.** Emme ole varmistaneet, säilyykö Panel Assistant palautuksessa.

Ota ensin erilliset varmuuskopiot Panel Assistantin ja Shellyn asetuksista. Kumpikaan ei ole täydellinen Android-varmuuskopio. Lue sitten [palautusohjeet](/fi/hardware/panels/shelly/#returning-to-the-shipped-version).

<a id="specifications"></a>

## Tekniset tiedot

Laiteohjelmiston koodinimi on **Jenna**, ja se kuuluu **WallDisplayV2**-päivityshaaraan. Paneelissa voi käyttää Shellyn sisäänrakennettua AppStorea.

|                  |                                                                                                                                                                                                                                                                                                                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Järjestelmäpiiri | Shellyn tietojen mukaan RK3326-S. Piiri ilmoittaa kuuluvansa RK3326-perheeseen. Neljä Cortex-A35-ydintä                                                                                                                                                                                                                                                                             |
| Näyttö           | **1440×720**, 6,9 tuumaa, 240 dpi                                                                                                                                                                                                                                                                                                                                                   |
| Android          | 11 (API 30), arm64-v8a, `user`-koonti                                                                                                                                                                                                                                                                                                                                               |
| WebView          | Toimitusversiossa 2.5.4 Chromium **131.0.6778.200**, joka ylittää Panel Assistantin vähimmäisversion. Ennen versiota 2.8.5 käytettävissä oli vain valmistajan toteutus. Laiteohjelmistoversio 2.8.5 lisäsi mahdollisuuden valita WebView-toteutus. Valittavaa WebView-toteutusta ei ole varmennettu tällä X2i:llä. Chromium 131 ei enää saa Chromium-projektin tietoturvakorjauksia |
| Anturit          | Läheisyysanturi ja ympäristön valoanturi (Sensortek STK3A5x). Kumpikaan ei vaadi käyttöoikeutta                                                                                                                                                                                                                                                                                     |
| Mikrofoni        | Sisäänrakennettu. Mikrofoni poimii puheen paneelin läheltä, mutta huoneen toiselta puolelta vain heikosti                                                                                                                                                                                                                                                                           |
| Kaiutin          | Sisäänrakennettu                                                                                                                                                                                                                                                                                                                                                                    |
| Rele             | Vaihdettava alusta, vakiona 1 lähtö, lisävarusteena 2 lähdön alusta                                                                                                                                                                                                                                                                                                                 |
| Julkaistu        | Euroopassa noin 22. joulukuuta 2025 (arvio, [Notebookcheck](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                                                                                                                                               |

Lähde: [Shelly Wall Display X2i -tietopankki](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
