---
title: Asennuksen turvallisuus
description: Mitä Panel Assistant tarkistaa ennen paneelin muuttamista, miksi keskeytyneen asennuksen voi suorittaa uudelleen ja mitä ennen päivitystä varmuuskopioidaan.
---

Panel Assistant asentaa ja päivittää paneeleja Home Assistantista. Asennus tuottaa saman tuloksen, suoritetaanko se kerran vai uudelleen keskeytyksen jälkeen. Tällä sivulla kerrotaan, mitä tarkistetaan ja mitä säilytetään.

<a id="checked-before-anything-changes"></a>

## Tarkistukset ennen muutoksia

Molemmat asennustavat tarkistavat paneelin ennen sen muuttamista. Verkkoasennus tarkistaa, mitä paneelissa jo on, ja pyytää sinua vahvistamaan asennuksen. Jos paneelisovellus on jo käytössä paneelissa, paneeli otetaan käyttöön asentamatta sovellusta uudelleen. USB-asennus ei korvaa toista olemassa olevaa asennusta. Jos täsmälleen valittu koontiversio on jo asennettu, asennusohjelma viimeistelee sen käyttöönoton. Jos asennettuna on jokin toinen koontiversio, se yhdistetään uudelleen Panel Assistantiin asentamatta päivitystä.

Julkaisu tulee omasta Home Assistantistasi. Home Assistant varmentaa sen ennen luovuttamista asennusohjelmalle, joten paneeliin päätyy vain Home Assistantin varmentama julkaisu. [Asennus USB:n kautta](/fi/install/install-over-usb/) ja [Paneelin lisääminen](/fi/install/installing-ha-paneld/) kuvaavat asennustavat.

<a id="safe-to-run-again"></a>

## Keskeytyneen asennuksen voi suorittaa uudelleen

Kesken jääneen asennuksen voi suorittaa uudelleen. USB-asennusohjelma tallentaa edistymisensä selaimeesi, tarkistaa ensin vaiheen, jossa se keskeytyi, ja jatkaa siitä. Verkkoasennuksessa voit lisätä paneelin uudelleen samalla osoitteella. Home Assistant tarkistaa silloin paneelin uudelleen ennen muutoksia. Jos paneelisovellus on jo asennettu, Home Assistant yhdistää sen asentamatta mitään.

Jos Home Assistant ei pysty selvittämään, miten pitkälle asennus eteni, se pysähtyy ja kertoo siitä ilmoituksessa. [Vianmääritysohjeessa](/fi/manage/troubleshooting/#a-network-install-stopped-partway) selitetään ilmoitukset ja kerrotaan, miten voit jatkaa.

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Varmuuskopiointi ennen sovelluspäivityksiä

Ennen kuin paneelisovellus päivitetään Home Assistantista, Panel Assistant varmentaa paneelin asetusten varmuuskopion. Panel Assistant 1.0.3 säilyttää enintään viisi varmuuskopiota paneelia kohti. Panel Assistant 1.1 säilyttää varmuuskopioita niiden iän perusteella ja lisäksi enintään viisi uusinta ennen päivitystä otettua tilannekuvaa paneelia kohti. Sovelluksen päivityksen jälkeen Panel Assistant tarkistaa, että paneeli toimii taas normaalisti.

Tee täydellinen varmuuskopio aina ennen sovelluksen poistamista tai sen tietojen tyhjentämistä sekä ennen muutosta, josta olet epävarma. Avaa paneelin verkkokäyttöliittymästä **Asenna** (**Install**), valitse **Lataa varmuuskopio** (**Download backup**) ja tarkista, ettei ladattu tiedosto ole tyhjä. Salalauseella luodaan salattu `.hpb`-tiedosto. Jos valitset nimenomaisesti salaamattoman varmuuskopion, saat `.zip`-tiedoston. Varmuuskopio sisältää asetukset, paneelin pysyvän tilan ja profiililuettelon. Jos **Home Assistant Companion -tunnukset** (**Include Home Assistant Companion login**) on käytettävissä ja valittuna, varmuuskopio sisältää myös kyseisen kirjautumisen tiedot. Molemmat tiedostomuodot voivat sisältää kirjautumistietoja, joten säilytä varmuuskopio turvallisessa paikassa. Entiteettiluettelo sekä läheisyys- ja ympäristön valohistoria opitaan uudelleen. Palauta varmuuskopio samalta sivulta kohdasta **Asenna** (**Install**), **Palautus** (**Restore**).

<a id="what-panel-assistant-leaves-alone"></a>

## Mihin Panel Assistant ei koske

Panel Assistant ei kirjoita paneelin laiteohjelmistoa uudelleen, hanki paneelille root-oikeuksia eikä koskaan muuta sen laiteohjelmistoa. Joidenkin rootattujen paneelien laiteohjelmiston varmuuskopiointi ja palauttaminen tehdään erikseen käsin. Katso [laiteohjelmiston varmuuskopiointi ja palautus](/fi/hardware/guides/firmware-backup-and-restore/). [Päivitykset ja palautus](/fi/manage/updates-and-recovery/) kertoo, mitä voi palauttaa, jos jokin menee vikaan.
