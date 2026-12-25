---
title: Päivitykset ja palautus
description: Pidä paneelin sovellus ajan tasalla ja katso, mitä voit palauttaa, jos jokin menee vikaan.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="updating-a-panel"></a>

## Paneelin päivittäminen

1. [Tee ensin varmuuskopio](#make-a-backup), jotta sinulla on varmasti sellainen.
2. Avaa Home Assistantissa **Asetukset → Järjestelmä → Päivitykset** ja etsi paneelin päivitysentiteetti.
3. Jos se tarjoaa uudempaa versiota, asenna se. Panel Assistant tarkistaa, että paneeli toimii taas normaalisti.

Tuetuissa paneeleissa päivitys voi asentaa myös yhteensopivan System WebView -komponentin, joka näyttää kojelaudan. Jos sen asennus jää kesken, valitse paneelin päivitystä koskevasta [korjauksesta](/fi/home-assistant/repairs/) **Yritä uudelleen**. Jos käytät muuta paneelia, katso [järjestelmän WebView-komponentin päivitysohje](/fi/hardware/guides/update-the-webview/).

<a id="automatic-updates"></a>

### Automaattiset päivitykset

Panel Assistant 1.0 päivittää paneelin vain pyynnöstäsi. Avaa Panel Assistant 1.1:ssä **Kaikki paneelit → Asetukset** ja etsi kohdasta **Järjestelmä** asetus **Päivitä paneelit automaattisesti**.

- **Käytössä:** kun päivität Panel Assistantin, myös vastaava paneelisovelluksen versio asennetaan kaikkiin paneeleihin yksi kerrallaan. Sammutettu paneeli saa päivityksen, kun se käynnistyy uudelleen.
- **Pois käytöstä:** päivitykset alkavat vain pyynnöstäsi.

Uusissa asennuksissa asetus on oletuksena käytössä. Jos sinulla oli paneeleita jo ennen versiota 1.1, se on oletuksena pois käytöstä.

<a id="panels-that-need-adb"></a>

### ADB:tä tarvitsevat paneelit

Jotkin paneelit eivät voi asentaa sovelluspäivityksiä itse. Panel Assistant päivittää ne Androidin virheenkorjausyhteyden eli ADB:n kautta.

Jos paneeli vaatii hyväksynnän, Home Assistant näyttää Korjaukset-osiossa merkinnän, jossa paneeli nimetään. Noudata korjauksen ohjeita ja hyväksy pyyntö kyseisessä paneelissa.

Voit myöhemmin [perua hyväksynnän](/fi/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

<a id="a-panel-that-cannot-be-updated"></a>

### Paneeli, jota ei voi päivittää

Jos ADB lakkaa toimimasta sitä tarvitsevassa paneelissa, paneeli jatkaa toimintaansa nykyisellä versiolla. Kun Home Assistant havaitsee ongelman, se näyttää Korjaukset-osiossa merkinnän, jossa paneeli nimetään. Panel Assistant 1.1:ssä ongelma havaitaan yleensä päivityksen epäonnistuttua, jos paneeliin on yhteys.

Valmistajan laiteohjelmistopäivitys, tehdasasetusten palautus tai valmistajan toiminto, joka palauttaa alkuperäisen ohjelmiston, voi poistaa ADB:n käytöstä. Useimmissa paneeleissa päivitykset toimivat taas, kun otat kehittäjäasetukset ja USB-virheenkorjauksen uudelleen käyttöön. Katso [paneelin valmistelu](/fi/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Käytä USB-kaapelia, jos korjaus näkyy edelleen tai paneeli poistaa verkkovirheenkorjauksen itsestään käytöstä. Näin voi käydä esimerkiksi Meta Portalissa uudelleenkäynnistyksen jälkeen tai Shelly Wall Display -paneelissa asetusten palauttamisen jälkeen.

Sonoff NSPanel Pro 120P -paneelissa USB-yhteyden käyttö voi poistaa paneelin sovellukset ja asetukset, joten [kokeile ensin verkkoyhteyttä](/fi/hardware/panels/sonoff/nspanel-pro-120p/#turn-on-debugging).

1. Jos paneeli on kytketty kiinteästi sähköverkkoon, katkaise virta johdonsuojakatkaisijasta ennen kuin irrotat paneelin seinästä. Pidä virta katkaistuna niin kauan kuin paneeli on kytketty tietokoneeseen.
2. Liitä paneeli tietokoneeseen USB-kaapelilla.
3. Käynnistä USB-asennusohjelma Home Assistantista [USB-asennusohjeen](/fi/install/install-over-usb/#it-starts-inside-home-assistant) mukaisesti. Sovellusta ei tarvitse poistaa ensin.
4. Jos paneeli pyytää lupaa, valitse **Salli aina tältä tietokoneelta** ja napauta **Salli**. Odota, kunnes asennusohjelma ilmoittaa, että Panel Assistant saa taas yhteyden paneeliin.
5. Asenna paneelin päivitys Home Assistantista. Paneelin asetukset ja historia säilyvät.

Jos Home Assistant näyttää myös merkinnän **Salli päivitykset paneelissa …**, paneeli ei ole vielä hyväksynyt tätä Home Assistantia:

1. Avaa kyseinen korjaus. Voit myös valita **Asetukset**, **Laitteet & palvelut**, **Panel Assistant**, sitten paneelin kohdalla **Määrittele** ja lopuksi **Salli päivitykset**.
2. Kun paneeli pyytää lupaa, valitse **Salli aina tältä tietokoneelta** ja napauta **Salli**.

<a id="what-an-update-protects"></a>

## Mitä päivitys suojaa

Ennen kuin paneelisovellus päivitetään Home Assistantista, Panel Assistant yrittää varmuuskopioida paneelin asetukset ja tarkistaa varmuuskopion. Jos varmuuskopiointi epäonnistuu:

- **Panel Assistant 1.0** keskeyttää päivityksen.
- **Panel Assistant 1.1** keskeyttää päivityksen, jos paneeli pysyy varattuna. Useimmissa muissa tapauksissa se jatkaa päivitystä ilman uutta varmuuskopiota ja näyttää ilmoituksen **Päivitystä edeltävä varmuuskopiointi epäonnistui**.

Katso, [mitä varmuuskopiot sisältävät ja miten varmuuskopio palautetaan](/fi/manage/install-safety/#backed-up-before-app-updates).

<a id="make-a-backup"></a>

### Varmuuskopion tekeminen

Tee varmuuskopio ennen muutoksia, joista olet epävarma.

1. Valitse paneeli Panel Assistantin sivupalkista ja avaa **Asenna**.
2. Valitse kohdasta **Varmuuskopiointi ja palautus** toiminto **Lataa varmuuskopio**. Anna salalause salattua `.hpb`-tiedostoa varten tai valitse salaamaton `.zip`-tiedosto. Säilytä ladattu tiedosto.

Jos haluat käyttää varmuuskopiota toisessa paneelissa, katso [Rikkoutuneen paneelin vaihtaminen](/fi/manage/replace-a-panel/).

<a id="if-a-restore-does-not-complete"></a>

### Jos palautus jää kesken

Panel Assistant 1.1:ssä paneelin **REST API** -asetus otetaan käyttöön, jos palautus epäonnistuu, onnistuu vain osittain tai keskeytyy. Näin saat paneeliin edelleen yhteyden verkon kautta ja voit yrittää uudelleen.

Jos palautus keskeytyy, asetus otetaan käyttöön sovelluksen käynnistyessä seuraavan kerran. Jos paneeli ei voi tallentaa muutosta, siitä ilmoitetaan palautuksen tuloksessa. Sovellus yrittää tällöin uudelleen seuraavan kerran käynnistyessään.

Voit poistaa asetuksen käytöstä avaamalla **Määritä**-näkymän paneelissa tai paneelin omalla sivulla Panel Assistantin sivupalkin kautta. **REST API** löytyy **Järjestelmä**-osion lisäasetuksista. Et voi muuttaa asetusta sivulta, jonka olet avannut paneelin osoitteessa toisella laitteella.

<a id="recovery"></a>

## Palautus

- **Kojelauta ei lataudu päivityksen jälkeen:** katso [Vianmääritys](/fi/manage/troubleshooting/).
- **Painikkeettoman seinäpaneelin näyttö on musta, käynnistyssovellus jumittuu tai paneeli jää käynnistyssilmukkaan:** katso [Jumittuneen paneelin palauttaminen](/fi/hardware/guides/rescue-a-stuck-panel/).
- **Laiteohjelmisto:** Panel Assistant ei koskaan koske siihen. Joissakin rootatuissa paneeleissa voit [varmuuskopioida ja palauttaa laiteohjelmiston](/fi/hardware/guides/firmware-backup-and-restore/) käsin.

:::danger
Laiteohjelmiston palautus on kokeellinen, eikä sitä ole testattu käyttökelvottomaksi menneellä laitteella. Osioihin kohdistuvat toimet voivat tehdä paneelista käyttökelvottoman. Lue koko ohje ennen aloittamista.
:::
