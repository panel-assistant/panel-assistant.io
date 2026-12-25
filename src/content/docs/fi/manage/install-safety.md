---
title: Asennuksen turvallisuus
description: Miten paneeli varmuuskopioidaan, mitä ennen päivitystä varmuuskopioidaan ja miten toimia, jos asennus jää kesken.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Varmuuskopiointi ennen sovelluspäivityksiä

Tee täydellinen varmuuskopio aina ennen sovelluksen poistamista tai sen tietojen tyhjentämistä. Tee täydellinen varmuuskopio myös ennen sovelluksen päivittämistä, sillä automaattinen varmuuskopiointi voi epäonnistua.

1. Valitse paneeli Home Assistantissa Panel Assistantin sivupalkista.
2. Avaa **Asenna**. Valitse kohdasta **Varmuuskopiointi ja palautus** vaihtoehto **Lataa varmuuskopio**.
3. Aseta salalause, niin saat salatun `.hpb`-tiedoston. Kadonnutta salalausetta ei voi palauttaa. Salaamaton varmuuskopio on `.zip`-tiedosto.
4. Tarkista, ettei ladattu tiedosto ole tyhjä, ja säilytä se turvallisessa paikassa. Molemmat tiedostomuodot voivat sisältää kirjautumistietoja.

Palauta varmuuskopio avaamalla ensin **Asenna** ja sitten **Palautus**. Tulos näkyy samassa kortissa.

Panel Assistant 1.1:ssä voit palauttaa automaattisen varmuuskopion myös sivupalkin kohdasta **Kaikki paneelit → Varmuuskopiot**.

Varmuuskopio sisältää asetukset, paneelin tallennetun tilan ja profiililuettelon. Se sisältää myös Home Assistant Companionin kirjautumistiedot, jos **Sisällytä Home Assistant Companionin kirjautumistiedot** on käytettävissä ja valittuna. Palautuksen jälkeen paneeli muodostaa entiteettiluettelonsa uudelleen ja alkaa taas kerätä historiatietoja läheisyydestä ja ympäristön olosuhteista.

Panel Assistant yrittää varmuuskopioida asetukset ennen jokaista Home Assistantista käynnistettyä sovelluspäivitystä. Jos varmuuskopiointi epäonnistuu:

- **Panel Assistant 1.0** keskeyttää päivityksen. Se säilyttää enintään viisi varmuuskopiota paneelia kohti.
- **Panel Assistant 1.1** keskeyttää päivityksen, jos paneeli pysyy varattuna. Useimmissa muissa tapauksissa se päivittää sovelluksen ilman uutta varmuuskopiota ja näyttää ilmoituksen **Päivitystä edeltävä varmuuskopiointi epäonnistui**. Se säilyttää varmuuskopioita niiden iän perusteella ja lisäksi enintään viisi uusinta ennen päivitystä otettua tilannekuvaa paneelia kohti.

<a id="if-an-install-stops-part-way"></a>

## Jos asennus jää kesken

Voit suorittaa asennuksen uudelleen, mutta tarkista ensin, näkyykö jokin ilmoitus.

- **Verkon kautta:** Jos Home Assistant näyttää ilmoituksen, [etsi se vianmääritysohjeesta](/fi/manage/troubleshooting/#a-network-install-stopped-partway) ja noudata sen ohjeita. Muussa tapauksessa lisää paneeli uudelleen samalla osoitteella. Home Assistant tarkistaa paneelin ennen kuin se muuttaa mitään.
- **USB:n kautta:** Noudata asennusohjelman mahdollisesti näyttämiä ohjeita. Jos suljit asennusohjelman, avaa se uudelleen Home Assistantista samassa selaimessa. Asennusohjelma tarkistaa kesken jääneen vaiheen ja jatkaa sitten asennusta.

<a id="if-the-panel-app-is-already-installed"></a>

## Jos paneelisovellus on jo asennettu

- **Verkon kautta:** Home Assistant yhdistää paneelin asentamatta mitään.
- **USB:n kautta:** Jos paneelissa on täsmälleen valitsemasi versio, asennusohjelma viimeistelee käyttöönoton. Jos versio on jokin muu, asennusohjelma yhdistää paneelin uudelleen [päivittämättä sovellusta](/fi/manage/updates-and-recovery/).

<a id="what-panel-assistant-leaves-alone"></a>

## Mihin Panel Assistant ei koske

Asennus asettaa sovelluksen paneelin aloitusnäytöksi ja muuttaa joitakin Androidin asetuksia. Lue ennen aloittamista, [mitä käyttöönotto muuttaa](/fi/install/installing-ha-paneld/#on-the-panel).

Panel Assistant ei koskaan roottaa paneelia eikä muuta sen laiteohjelmistoa. Joissakin rootatuissa paneeleissa voit [varmuuskopioida laiteohjelmiston itse](/fi/hardware/guides/firmware-backup-and-restore/).
