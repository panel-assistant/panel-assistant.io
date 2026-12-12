---
title: Ajonaikaiset paneeliprofiilit
description: Miten profiili kuvaa Android-seinäpaneelin mallia ja miten profiili kirjoitetaan, testataan ja otetaan käyttöön.
sidebar:
  label: Yleiskatsaus
  order: 0
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Paneeliprofiili kuvaa Android-seinäpaneelimallin erityispiirteet: miten ha-paneld tunnistaa mallin, mitä sovellukseen käännettyjä laiteajureita se voi käyttää, mitä näytöstä ja antureista tiedetään ja miten eri laiteohjelmistoversiot poikkeavat toisistaan. Profiilit ovat ihmisen luettavia YAML-tiedostoja. Käynnissä olevassa ha-paneld-asennuksessa niitä voi tarkastaa, viedä, muokata, tuoda ja ottaa käyttöön tarvitsematta kääntää Android-sovellusta uudelleen.

Tämä sivu opastaa profiilin kirjoittamisessa. Dokumentin rakenne on kuvattu [muoto- ja yhteensopivuusviitteessä](/fi/reference/profiles/format/) (englanniksi). Katso [testaus ja vianmääritys](/fi/reference/profiles/testing/) (englanniksi) ennen laiteohjainten käyttöönottoa ja [jakamis- ja osallistumisohje](/fi/reference/profiles/sharing/) (englanniksi) ennen profiilin julkaisemista. Erillisessä [yhteisöprofiilien luettelossa](/fi/reference/profiles/community/) (englanniksi) olevat tiedostot tuodaan käsin. Sovelluksen mukana toimitettava tuki ei kata niitä.

Sovelluksen mukana toimitettavat profiilit ovat ha-paneldin repositoriossa hakemistossa [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

![Paneelin version 1.0 Profile-sivulla näkyvät mukana toimitetun version YAML editorissa, tarkistusmerkinnät pakettien käytöstäpoistosuosituksille, root-reiteille ja WebView-asennuspakettien metatiedoille sekä niiden alla havaitut laitetiedot](/screenshots/ui-profile-dark.png)

<a id="what-a-profile-can-do"></a>

## Mitä profiililla voi tehdä

Profiili voi valita ha-paneldin tarjoamista ajureista ja muunnoksista sekä antaa niille määrätyn tyyppisiä parametreja. Se voi kuvata laitetietoja, tunnistussääntöjä, laiteohjelmistovariantteja, näyttösuosituksia, mahdollisia ominaisuuksia ja Android-käyttöoikeuksien tasoa, josta voi olla hyötyä paneelissa.

Profiililla ei voi lisätä suoritettavaa koodia, komentotulkin komentoja, apupalvelun komentoja, ytimen ioctl-kutsuja, natiivikirjastoja eikä uutta laiteprotokollaa. Jos paneeli tarvitsee toiminnon, jota profiilieditori tai muotoviite ei tunne, toiminto pitää ensin toteuttaa ja katselmoida ha-paneldissa. Näin vaihdettava YAML-tiedosto pysyy tarkastettavana eikä siitä voi tehdä mielivaltaista root-komentosarjaa.

Profiili ei myöskään myönnä oikeuksia. Korotettuja oikeuksia edellyttävä ajuri pysyy poissa käytöstä, ellei sen edellyttämä reitti toimi käytännössä. Katso [Käyttöoikeudet: Androidin vakiotoiminnot ja korotetut oikeudet](#authority-standard-android-and-privileged-routes).

<a id="quick-start-without-a-development-environment"></a>

## Pikaohje ilman kehitysympäristöä

Tarvitset profiileja tukevan ha-paneld-asennuksen ja verkkoselaimen. Android Studiota, Gradlea, Android SDK:ta tai repositorion paikallista kopiota ei tarvita.

**Julkaistu paneelisovellus 1.0:** käytä paneelin erillistä <span lang="en">**Profile**</span>-sivua. Alla mainitut paneelisovelluksen painikkeet ovat englanniksi.

1. Avaa paneelin laitesivu Home Assistantissa, valitse **Vieraile** ja avaa sitten <span lang="en">**Profile**</span>. Jos muodostat suoran yhteyden, käytä paneelin ilmoittamaa HTTP-porttia (oletusportilla `http://<panel-ip>:8888/profiles`).
2. Jos ha-paneld tunnistaa jo paneelin, vie tarkka käytössä oleva profiiliversio valitsemalla <span lang="en">**Export**</span>. Mukana toimitettuja profiileja ei voi muuttaa. <span lang="en">**Fork**</span> luo itsenäisen paikallisen kopion muokkausta varten.
3. Jos paneeli käyttää <span lang="en">**Generic**</span>-profiilia, valitse <span lang="en">**Generate device draft**</span>. Luonnos sisältää paneelin tunnistetiedot ja erikseen merkityt tuntemattomat tai keskeneräiset arvot. Se ei arvaa korotettuja oikeuksia tarvitsevaa laitteistoa eikä tee aktiivista laitteistotarkistusta.
4. Anna profiilille pysyvä pienikirjaiminen tunnus ja versio, täydennä alkuperä- ja yhteensopivuustiedot ja aloita tarkoilla tunnistussäännöillä. Katso [alla oleva esimerkki](#examples) ja [muotoviite](/fi/reference/profiles/format/) (englanniksi).
5. Esikatsele ehdokasta valitsemalla <span lang="en">**Import**</span> ja <span lang="en">**Validate YAML**</span>. Tarkista tunnistetiedot, ajuri- ja laitereitit, Home Assistant -entiteettien muutokset ja vaadittavat käyttöoikeudet.
6. Tallenna muuttumaton paikallinen versio valitsemalla <span lang="en">**Save revision**</span>. Versio ei vielä tule käyttöön.
7. Noudata [testauksen tarkistuslistaa](/fi/reference/profiles/testing/) (englanniksi). Varmista, että joku on paneelin luona, kun muutat näytön, syötteiden, ledien, releiden, pakettien tai muiden korotettuja oikeuksia edellyttävien toimintojen asetuksia. <span lang="en">**Activate**</span> edellyttää tarkan version vahvistamista ja käynnistää paneelisovelluksen uudelleen.
8. Varmista uudelleenkäynnistyksen jälkeen käytössä oleva versio, ominaisuudet ja Home Assistant -entiteetit. Testaa myös <span lang="en">**Rollback**</span>. Jos käyttöönotto epäonnistuu, paneeli voi palata viimeksi toimivaksi todettuun versioon.

**Panel Assistantin 1.1-kehitysversio ja yhteensopiva paneelisovellus:** avaa Home Assistantissa **Kaikki paneelit** → **Profiilit**. Yhteensopiva 1.1-paneelisovellus näyttää vanhemmille integraatioille ohjeen upotetulla sivulla.

1. Liitä YAML editoriin. Valitse kohdepaneeli kohdassa **Tarkistuspaneeli** ja valitse **Tarkista**. Käy läpi paneelin validointi ja vertailu ennen tallennusta. Tarkistus jättää sekä kirjaston että käynnissä olevan paneelin ennalleen.
2. Tallenna versio Home Assistantiin valitsemalla **Tallenna profiili**. Uusi itsenäinen profiili pitää määrittää paneelille ennen kuin paneeli käyttää sitä. Jaetun profiilin päivityksen tallennus voi päivittää sille määritetyt paneelit automaattisesti. Tämä koskee myös yhteydettömiä paneeleja, kun ne muodostavat yhteyden uudelleen.
3. Testaa itsenäistä profiilia painikkeella **Kokeile paneelissa [paneelin nimi]**, kun joku on fyysisesti paneelin luona. Kun sovellus palaa käyttöön, tarkista käytössä oleva versio ja ominaisuudet. Valitse paneeli kohdassa **Paneelin työkalut** ja avaa **Palautus** nähdäksesi käytettävissä olevat toiminnot. Keskitetty määritys tai oletuskäytäntö voi ohittaa tai estää palautustoiminnon.

Säilytä viety YAML siirrettävänä lähdetiedostona. Säilytä sen mukana alkuperätiedot ja laitteella tehtyjen testivaiheiden tulokset.

<a id="examples"></a>

## Esimerkkejä

[`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) käyttää julkista profiiliskeemaa. Se on opetusesimerkki, jonka kuvitteellisesta laitteistosta ei esitetä olemassaoloväitettä. Se on varovainen, Androidin vakiotoimintoihin perustuva lähtökohta, joka ei ota käyttöön valmistajakohtaista protokollaa, root- tai apupalvelureittiä, relettä, evdev-syötettä, päivityspakettia, pakettien tavoitetilaa eikä valmistelureseptiä.

Vaihda tunnus, alkuperätiedot, tarkat tunnistetiedot, testattu laiteohjelmisto ja rajoitukset ennen testaamista oikealla paneelilla. Tallenna testattava profiili passiiviseksi versioksi version 1.0 <span lang="en">**Profile**</span>-sivulla tai itsenäiseksi profiiliksi 1.1-kehitysversion **Profiilit**-editorissa. Pelkkä vastaavuus ei määritä yhteisöprofiilia paneelille.

Saat kokonaisia tuotantoesimerkkejä viemällä muuttumattoman, mukana toimitetun profiilin käynnissä olevasta paneelista tai lukemalla [mukana toimitettavat YAML-tiedostot](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles). Ne käyttävät samaa skeemaa, mutta voivat valita korotettuja oikeuksia vaativia sovellukseen käännettyjä ajureita ja ytimen määrittämiä asennuspaketteja. Älä kopioi näitä ilman laitteella kerättyä näyttöä.

<a id="the-profile-lifecycle"></a>

## Profiilin elinkaari

ha-paneld käsittelee profiilin sisältöä muuttumattomina versioina. Käynnissä olevan sovelluksen asetuksia ei muokata suoraan tällä tavoin. Alla kuvataan paneelin oma profiililuettelo ja käynnistystila, mukaan lukien julkaistun 1.0-version itsenäinen työnkulku.

- **Mukana toimitettu:** toimitetaan ha-paneldin mukana eikä sitä voi muuttaa. Sen voi viedä tai kopioida muokattavaksi.
- **Paikallinen versio, joka ei ole käytössä:** tuotu tai luotu tällä paneelilla, validoitu ja tallennettu. Käynnissä olevat ohjaimet eivät käytä sitä.
- **Odottaa käyttöönottoa:** tarkka versio on hyväksytty käyttöön ja palvelu käynnistyy uudelleen.
- **Käytössä:** versiosta rakennetaan tämänhetkiset anturit, laiteohjaimet, käyttöliittymän ominaisuusmalli ja Home Assistantin löydettävissä olevat toiminnot.
- **Viimeksi toimivaksi todettu:** aiempi toimiva valinta säilytetään palautusta ja manuaalista paluuta varten, kun uusi versio on käynnistynyt.
- **Automaattisesti palautettu:** ehdokkaan käyttöönotto epäonnistui ja tilalle vaihdettiin automaattisesti viimeksi toimivaksi todettu versio.

Tallennus sitoo muuttumattoman version täsmälleen validoinnin esikatselussa nähtyyn YAML-sisältöön. Käyttöönotto ja poisto tarkistavat myös profiililuettelon version. Jos toinen selain tai ylläpitäjä on muuttanut luetteloa, vanhentuneeseen tilaan perustuvat toiminnot hylätään. Päivitä näkymä ja vertaa uudelleen ennen kuin toimit muuttuneen tilan perusteella.

Käytöstä poissa olevan paikallisen version poistaminen ei muuta paneelin nykyistä toimintaa. Käytössä olevaa tai viimeksi toimivaksi todettua versiota ei saa poistaa ennen kuin käytettävissä on toinen toimiva palautusreitti.

<span lang="en">**Use automatic**</span> palauttaa tiettyyn versioon kiinnitetyn paneelin käyttämään mukana toimitettujen profiilien tunnistussääntöjä seuraavassa hallitussa uudelleenkäynnistyksessä. Tuodut versiot ja yhteisöversiot eivät koskaan osallistu automaattiseen valintaan. Ne voi ottaa käyttöön vain kiinnittämällä paneelin erikseen tarkkaan versioon.

<a id="starting-from-generic"></a>

## Aloittaminen Generic-profiilista

`Generic` on varovainen oletus tunnistamattomalle paneelille. Se tarkistaa Androidin tavalliset ominaisuudet ja tekee turvallisia ajonaikaisia tarkistuksia. Se ei oleta valmistajakohtaista laitteistoa, evdev-painikkeita, releitä, radioita, lämpötila- ja kosteusantureita, päivityspaketteja eikä pakettien hallintatoimintoja.

Siksi Generic on sopiva lähtökohta yhteisöprofiilille:

1. Kerää julkaistun 1.0-version <span lang="en">**Profile**</span>-sivulla valinnalla <span lang="en">**Generate device draft**</span> ha-paneldin käytettävissä olevat tarkat koontimallin, koontilaitteen ja tuoteversion tiedot sekä valitut passiiviset havainnot. Tarkista erillinen rajattu ja arkaluonteisista tiedoista siistitty passiivinen raportti ennen aineiston jakamista.
2. Poista arkaluonteiset tiedot ja tarkista aineisto ennen jakamista. Raportti on tehty tukikäyttöön, mutta kirjoittaja vastaa paneelien nimien, osoitteiden, Home Assistantin tietojen, tunnusten ja kojelautasisällön poistamisesta.
3. Lisää ensin tunniste ja alkuperätiedot. Käytä pysyvää pienikirjaimista tunnusta, jonka alussa on kirjoittajan tai organisaation nimi, esimerkiksi `org.example.wallpanel-x1`. Lisää alkuversio, kirjoittaja-, lähde- ja lisenssitiedot, kypsyystaso, testattujen laiteohjelmistojen versioalue ja tunnetut rajoitukset.
4. Lisää rajatut ja tarkat tunnistussäännöt. Valmistajan malli tai tuoteversion etuliite on yleensä turvallisempi kuin laaja SoC-alias, kuten `px30`, `rk3326`, `rk3566` tai `rk3576`, jota myös eri paneelit voivat käyttää.
5. Jätä tuntemattomat ominaisuusosiot pois tai merkitse ne nimenomaisesti tuntemattomiksi. Tiedostonimi, myyntilistaus tai laiteohjelmistoon käännetty ytimen ajuri ei todista, että laite on olemassa tai että Android-sovellus voi käyttää sitä.
6. Lisää yksi havaintoihin perustuva ominaisuus kerrallaan. Validoi, vertaile ja testaa se ennen seuraavaa.

Luonnos on tarkoituksella passiivinen ja vain luettavissa. Älä tee kokeilevista komentotulkin komennoista tai yksittäisistä root-kokeiluista profiilikenttiä. Jos uusi aktiivinen tarkistus tai ajuri on tarpeen, ehdota sitä rajattuna ha-paneld-toteutuksena, jolla on oma validointi ja testit.

<a id="matching-a-panel-safely"></a>

## Paneelin turvallinen tunnistaminen

Tunnistaminen on turvallisuuskysymys. Väärä tunnistus voi valita sopimattoman ajurin tai luvata ominaisuuksia, jotka kuuluvat toiselle samaa referenssipiirilevyä käyttävälle tuotteelle.

Suosi tarkkoja tuotetunnisteita tässä järjestyksessä:

1. Valmistajan malli tai laitekoodinimi, joka on tuotteelle yksilöllinen.
2. Tarkka tuoteversion muoto tai tiukasti ankkuroitu etuliite.
3. Riippumattomien koontitietojen yhdistelmä.
4. Laaja SoC- tai referenssialustan alias vain harkittuna yhteensopivuuden varatunnisteena.

Anna kullekin tarkalle sääntöryhmälle suurempi haaran prioriteetti kuin yleiselle varasäännölle. ha-paneld vertaa ensin täsmäävän ryhmän prioriteettia ja sitten profiilitason prioriteettia. Jos mukana toimitettujen profiilien tarkat osumat jäävät tasan, paneeli käyttää varmuuden vuoksi Generic-profiilia. Prioriteeteilla määritetään haarojen käsittelyjärjestys, mutta ne eivät korvaa rajattuja tunnistetietoja.

Tuodut versiot ja yhteisöprofiilit eivät koskaan osallistu paneelin omaan automaattiseen tunnistukseen, vaikka ne täsmäisivät tarkasti. Täsmäys auttaa ylläpitäjää arvioimaan tiedostoa. Itsenäisessä työnkulussa vain erillinen käyttöönotto kiinnittää tarkan paikallisen version ja tiivisteen. Hallittu paneeli käyttää sen sijaan sille määritettyä kirjastoprofiilia tai soveltuvaa jaettua oletusta.

Käytä sovelluksen ytimen määrittämää nimettyä strategiakenttää, jos saman laiteperheen sisäinen ero, kuten tuotemerkintä tai näyttötiheyden sääntö, on tuettu. Muodossa ei ole yleistä lausekekieltä eikä vapaata varianttien muokkausta. Läheisyysanturin asteikko, napaisuus sekä binäärinen tai asteikollinen toiminta eivät ole profiilistrategioita. Profiili voi sisältää mitatun kalibroinnin kentässä `sensors.proximity_calibration`, jos ajonaikaiset lähdetarkistukset sallivat sen käytön. Käytä erillisiä profiileja, jos nimetyt strategiat eivät kuvaa todellista eroa tiedonkeruussa, ajurissa, käyttöoikeusrajassa tai palautuksessa.

<a id="authority-standard-android-and-privileged-routes"></a>

## Käyttöoikeudet: Androidin vakiotoiminnot ja korotetut oikeudet

Profiili kuvaa mahdolliset mekanismit. Ajonaikaiset tarkistukset ratkaisevat, voiko paneeli käyttää niitä.

<a id="standard-android"></a>

### Androidin vakiotoiminnot

Aloita näistä. Kojelaudan näyttäminen, Panel Assistantin pariliitos, tavalliset Android-anturit, kirkkaus, ääni, navigointi ja paikallinen verkkokäyttöliittymä toimivat ilman root-käyttöoikeutta. Varmista uuden profiilin tunnistetiedot ja Androidin vakiotoimintojen toimivuus ennen korotettuja oikeuksia vaativan ajurin lisäämistä.

<a id="vendor-root-or-the-ha-paneld-helper"></a>

### Valmistajan root-reitti tai ha-paneldin apupalvelu

Sovellukseen käännetty ajuri voi edellyttää valmistajan toimivaa `su`-reittiä tai erikseen asennettua ha-paneldin root-apupalvelua. Vaatimuksen ilmoittaminen ei luo reittiä, asenna apupalvelua eikä laajenna sallittujen komentojen luetteloa. Apupalvelu hyväksyy vain siihen käännetyt, rajatut komennot ja todentaa vastapuolen. Profiili välittää näille komennoille validoidut parametrit eikä koskaan komentotekstiä.

Älä suosittele root-käyttöoikeuden avaamista ilman sitä toimitetulle laitteelle vain profiilin vuoksi. Kerro rehellisesti, mitkä ominaisuudet jäävät pois käytöstä. Katso laitteistopuolen tiedot sivulta [Root-käyttöoikeus](/fi/hardware/guides/root-access/) (englanniksi).

<a id="updating-an-installed-profile"></a>

## Asennetun profiilin päivittäminen

Profiilin sisältöversio ja dokumentin skeemaversio kuvaavat eri asioita. Nosta profiiliversiota, kun laitetiedot tai toiminta muuttuvat. Skeemaversio vaihtuu vain, kun ha-paneld muuttaa dokumentin kieltä.

Vertaa päivitystä käytössä olevaan versioon ja lue yhteensopivuusraportti ennen tallentamista. Tarkista jaetun profiilin muutos 1.1-kehitysversion editorissa ennen tallentamista, sillä profiilille määritetyt paneelit voivat siirtyä automaattisesti uuteen versioon. ha-paneld-päivitys validoi asennetut profiilit uudelleen ennen käyttöä. Tiedostoa ei voi ottaa käyttöön, jos se edellyttää uudempaa ydintä, käytettävissä olematonta ajuria tai tulevaa skeemaversiota, jota ei tueta.

Tunnistuksen, korotettuja oikeuksia vaativan ajurin, reitin, laiteohjelmistovariantin, paketin tavoitetilan, reseptivalinnan tai ytimen määrittämän päivityspaketin muutos on toiminnallisesti merkittävä, vaikka YAML-muutos olisi pieni. Toista olennaiset testivaiheet ja nosta profiiliversiota.

<a id="next-steps"></a>

## Seuraavat vaiheet

- [Profiilien muoto ja yhteensopivuus](/fi/reference/profiles/format/) (englanniksi)
- [Testaus ja vianmääritys](/fi/reference/profiles/testing/) (englanniksi)
- [Profiilien jakaminen ja osallistuminen](/fi/reference/profiles/sharing/) (englanniksi)
- [Laiteprofiilien arkkitehtuuri](/fi/reference/profiles/architecture/) (englanniksi)
- [Suojaus](/fi/reference/security/)
- [Paneelien laitteisto](/fi/hardware/)
