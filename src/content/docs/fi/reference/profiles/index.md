---
title: Ajonaikaiset paneeliprofiilit
description: Kirjoita profiili Android-seinäpaneelimallille, testaa se ja ota se käyttöön.
sidebar:
  label: Yleiskatsaus
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Profiili on YAML-tekstitiedosto. Se kertoo ha-paneld-paneelisovellukselle, miten paneelimalli tunnistetaan ja mitä sovelluksen sisäisiä ajureita saa käyttää.

- **Panel Assistant 1.1 ja paneelisovellus 1.1:** [käytä Home Assistantin Profiilit-editoria](#panel-assistant-11).
- **Paneelisovellus 1.0:** [käytä paneelin Profiili-sivua](#panel-app-10).

Tarkista paneelisovelluksen versio avaamalla `http://<panel-ip>:8888/diag` ja lukemalla `ha-paneld`-rivi.

Lue ensin [testauksen tarkistuslista](/fi/reference/profiles/testing/). Jokaisen laitteisto- tai pakettitestin aikana jonkun on oltava paneelin luona.

## Panel Assistant 1.1

1. Avaa Home Assistantissa **Kaikki paneelit** → **Profiilit**.
2. Aloita profiilin luominen. Älä liitä tekstiä sivun avautuessa näkyvän profiilin päälle, sillä se voi olla käytössä.
   - **Uusi profiili:** valitse **Uusi profiili** ja korvaa pohjateksti omalla YAML-sisällölläsi tai [esimerkillä](#examples).
   - **Olemassa olevan profiilin muuttaminen:** avaa profiili, valitse **Muokkaa kopiota** ja tee muutokset kopioon. Etsi muutettava asetus [profiilimuodon kuvauksesta](/fi/reference/profiles/format/#fields).
3. Valitse paneeli kohdassa **Tarkistuspaneeli** ja valitse sitten **Tarkista**. Käy läpi validoinnin ja vertailun tulokset. Mikään ei vielä muutu.
4. Jaetun profiilin muutoksen tallentaminen voi päivittää kaikki paneelit, joille profiili on määritetty. Tämä koskee myös yhteydettömiä paneeleja, kun ne muodostavat yhteyden uudelleen.

   Tallenna profiili Home Assistantiin valitsemalla **Tallenna profiili**. Uusi tai kopioitu profiili on määritettävä paneelille ennen kuin paneeli käyttää sitä.

5. Kun joku on paneelin luona, testaa uutta tai kopioitua profiilia painikkeella **Kokeile paneelissa**, jossa näkyy paneelin nimi.
6. Kun sovellus palaa käyttöön, tarkista käytössä oleva versio ja ominaisuudet.

Jos haluat palata aiempaan asetukseen, etsi paneeli kohdasta **Omat paneelit** ja valitse **Automaattinen** tai paneelin aiemmin käyttämä profiili. Kohdan **Palautus** toiminto **Palaa viimeksi toimivaksi todettuun profiiliin** pysyy poissa käytöstä niin kauan kuin paneelille on määritetty valitsemasi profiili.

<a id="panel-app-10"></a>

## Paneelisovellus 1.0

1. Avaa paneelin laitesivu Home Assistantissa, valitse **Vieraile** ja avaa sitten **Profiili**. Voit myös käyttää paneelin ilmoittamaa HTTP-porttia. Oletusosoite on `http://<panel-ip>:8888/profiles`.
2. Jos ha-paneld tunnistaa paneelin, säilytä käytössä oleva profiili valitsemalla **Vie** ja luo sitten muokattava kopio valitsemalla **Haarauta**. Jos paneeli käyttää **Generic**-profiilia, noudata ohjetta [Aloittaminen Generic-profiilista](#starting-from-generic).
3. Lisää [profiilimuodon kuvauksen](/fi/reference/profiles/format/) avulla pysyvä pienikirjaiminen tunnus, versio sekä alkuperä- ja yhteensopivuustiedot. Aloita tarkoilla [tunnistussäännöillä](#matching).
4. Esikatsele profiilia valitsemalla **Tuo** ja **Validoi YAML**. Käy läpi validoinnissa havaitut ongelmat, riskimerkinnät ja erot käytössä olevaan profiiliin, myös tunnistussäännöt, ajurit ja laitepolut.
5. Valitse **Tallenna versio**. Tallennettu versio ei vielä tule käyttöön, eikä sitä voi muokata.
6. Kun joku on paneelin luona, valitse **Ota käyttöön** ja vahvista tarkka versio. Paneelisovellus käynnistyy uudelleen.
7. Tarkista käytössä oleva versio, ominaisuudet ja Home Assistant -entiteetit. Testaa sitten **Palautus**. Jos käyttöönotto epäonnistuu, paneeli voi palata viimeksi toimivaksi todettuun versioon.

<a id="starting-from-generic"></a>

## Aloittaminen Generic-profiilista

`Generic` on varaprofiili paneelille, jota ha-paneld ei tunnista. Se käyttää Androidin vakiotarkistuksia ja tutkii laitetta turvallisin menetelmin. Se ei oleta, että paneelissa on valmistajakohtaista laitteistoa, kuten releitä, painikkeita tai radioita.

1. Valitse version 1.0 **Profiili**-sivulla **Luo laiteluonnos**. Toiminto tallentaa paneelin sormenjäljen ja merkitsee tuntemattomat arvot.
2. Luonnos avautuu vain luettavaksi. Valitse **Kopioi luonnos muokattavaksi**.
3. Lisää tunnus, jossa on tekijän tai organisaation etuliite, esimerkiksi `org.example.wallpanel-x1`. Lisää versio, tekijä, lähde, lisenssi, kypsyystaso, testattujen laiteohjelmistojen versioalue ja tunnetut rajoitukset.
4. Määritä [tunnistussääntö](/fi/reference/profiles/format/#match-rules) valmistajan tarkan mallin tai tuoteversion perusteella. Vältä piirien nimiä, kuten `px30`, `rk3326`, `rk3566` tai `rk3576`, sillä samaa piiriä voi olla täysin erilaisissa paneeleissa.
5. Jätä tuntematon laitteisto pois tai merkitse se tuntemattomaksi. Tiedostonimi, verkkokaupan tuotetiedot tai ytimen ajuri eivät todista, että laitteisto on olemassa.
6. Lisää yksi ominaisuus kerrallaan ja liitä mukaan [testivaiheissa](/fi/reference/profiles/testing/#staged-test-sequence) kerätty näyttö. Käy jokaisen ominaisuuden kohdalla läpi ohjeen [Paneelisovellus 1.0](#panel-app-10) vaiheet 4–7 ennen seuraavan lisäämistä.

Ennen kuin jaat luonnoksen tai raportin, poista paneelien nimet, osoitteet, Home Assistantin tiedot, kirjautumistiedot ja kojelautojen sisältö. Katso [tietosuoja ja arkaluonteisten tietojen poistaminen](/fi/reference/profiles/sharing/#privacy-and-redaction).

<a id="examples"></a>

## Esimerkkejä

- [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) on kuvitteellisen paneelin profiilipohja. Vaihda tunnus, alkuperätiedot, paneelin sormenjälki, testattu laiteohjelmisto ja rajoitukset ennen profiilin tarkistamista.
- [Mukana toimitettavat profiilit](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) ovat kokonaisia esimerkkejä. Älä kopioi niiden korotettuja oikeuksia vaativia ajureita tai päivitystiedostoja ilman laitteella kerättyä näyttöä.
- [Yhteisöprofiilit](/fi/reference/profiles/community/) ovat tiedostoja, jotka tuot itse. Sivulla kerrotaan, mitä pitää tarkistaa ennen profiilin käyttöä.

<a id="what-a-profile-can-do"></a>

## Mitä profiililla voi tehdä

Profiilissa voi määrittää tunnistussäännöt, laitetiedot, laiteohjelmistovariantit, näyttösuositukset ja ha-paneldissa jo olevien ajurien parametrit.

Profiililla ei voi lisätä suoritettavaa koodia, komentotulkin komentoja, apupalvelun komentoja, ytimen ioctl-kutsuja, natiivikirjastoja eikä uutta laiteprotokollaa.

Profiili ei myönnä root-käyttöoikeutta eikä asenna root-apupalvelua. Korotettuja oikeuksia edellyttävä ajuri ei ole käytettävissä, ellei sen tarvitsema pääsy laitteistoon toimi käynnissä olevassa paneelissa.

Älä avaa paneelin root-käyttöoikeutta vain profiilin vaatimusten täyttämiseksi. Kojelaudat, pariliitos ja Androidin tavalliset ohjaustoiminnot toimivat ilman [root-käyttöoikeutta](/fi/hardware/guides/root-access/).

<a id="matching"></a>

## Tunnistaminen

Väärä tunnistus voi johtaa sopimattoman ajurin valintaan. Käytä mahdollisimman tarkkaa sääntöä seuraavassa järjestyksessä:

1. Vain kyseiselle tuotteelle ominainen valmistajan mallinimi tai koodinimi.
2. Tarkka tuoteversion muoto tai tiukasti ankkuroitu etuliite.
3. Riippumattomien koontitietokenttien yhdistelmä.
4. Yleisluonteinen piirin tai referenssialustan nimi vain harkittuna varavaihtoehtona.

Anna kullekin tarkalle sääntöryhmälle suurempi prioriteetti kuin sen yleiselle varasäännölle. Ensin verrataan ryhmän prioriteettia ja sitten profiilin prioriteettia. Jos mukana toimitetut profiilit jäävät tasoihin, paneeli käyttää Generic-profiilia.

Paneeli ei koskaan valitse tuotua profiilia tai yhteisöprofiilia automaattisesti. Ota profiili itse käyttöön itsenäisessä paneelissa. Hallittu paneeli käyttää sille määritettyä profiilia tai sitä koskevaa jaettua oletusprofiilia.

<a id="profile-states-on-the-panel"></a>

## Profiilin tilat paneelissa

| Tila                                         | Merkitys                                                                                                         |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Mukana toimitettu**                        | Toimitetaan ha-paneldin mukana, ja sitä voi vain lukea. Voit viedä profiilin tai luoda siitä muokattavan kopion. |
| **Paikallinen versio, joka ei ole käytössä** | Tallennettu tähän paneeliin, mutta ei käytössä.                                                                  |
| **Odottaa käyttöönottoa**                    | Hyväksytty käyttöönotettavaksi palvelun käynnistyessä uudelleen.                                                 |
| **Käytössä**                                 | Paneeli käyttää tätä versiota.                                                                                   |
| **Viimeksi toimivaksi todettu**              | Aiempi toimivaksi todettu valinta säilytetään palautusta ja manuaalista paluuta varten.                          |
| **Automaattisesti palautettu**               | Käyttöönotto epäonnistui, ja tilalle vaihdettiin viimeksi toimivaksi todettu versio.                             |

**Käytä automaattista valintaa** palauttaa tiettyyn profiiliin kiinnitetyn paneelin käyttämään mukana toimitettujen profiilien tunnistussääntöjä seuraavassa hallitussa uudelleenkäynnistyksessä.

Älä poista käytössä olevaa tai viimeksi toimivaksi todettua versiota ennen kuin käytettävissä on toinen toimiva palautustapa.

<a id="updating-an-installed-profile"></a>

## Asennetun profiilin päivittäminen

1. Nosta profiilin versionumeroa, kun laitetiedot tai toiminta muuttuvat.
2. Vertaa päivitystä käytössä olevaan versioon ja lue yhteensopivuusraportti ennen tallentamista. Panel Assistant 1.1:ssä jaetun profiilin tallentaminen voi päivittää automaattisesti paneelit, joille profiili on määritetty.
3. Toista olennaiset [testivaiheet](/fi/reference/profiles/testing/#staged-test-sequence), jos jokin seuraavista muuttuu vähänkin:
   - tunnistus, korotettuja oikeuksia vaativat ajurit tai polut
   - laiteohjelmistovariantit, paketit, reseptit tai päivitystiedostot.

ha-paneld tarkistaa asennetut profiilit uudelleen sovelluspäivityksen jälkeen. Profiilia ei voi ottaa käyttöön, jos se edellyttää uudempaa sovellusta, ajuria, joka ei ole käytettävissä, tai skeemaa, jota ei tueta.
