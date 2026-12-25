---
title: Laiteohjelmisto
description: Selaa luetteloituja Sonoffin, Shellyn ja Meta Portalin laiteohjelmistoversioita mallin ja version mukaan. Mukana ovat kirjatut saatavuustiedot ja arkistolinkit.
sidebar:
  label: Yleiskatsaus
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

[Etsi laiteohjelmiston koontiversio mallin ja version mukaan](/fi/hardware/firmware/builds/). Jos valmistajan linkki ei toimi, käytä arkistoitua kopiota, jos sellainen on luettelossa. Lue [Laiteohjelmiston varmuuskopiointi ja palautus](/fi/hardware/guides/firmware-backup-and-restore/) ennen minkään paneelin laiteohjelmiston muuttamista.

:::danger[Shelly Wall Display – pysy laiteohjelmistoversiossa 2.8.5 tai sitä vanhemmassa]
**Älä vielä päivitä malleja X2i, XL, X1i, U1 tai D1 laiteohjelmistoversioon 2.8.6 tai 2.8.7.** Molemmissa versioissa Shellyn oma aloitusnäyttö korvaa valitsemasi aloitusnäytön aina, kun Shellyn aloitusnäyttö käynnistyy tai aloitussovellus vaihtuu. Kumpaakaan päivitystä ei voi perua Shellyn Asetukset-valikosta, sillä versiossa 2.8.6 poistettiin toiminto **Poista kaikki päivitykset**.

Alkuperäisessä Wall Display -mallissa ja X2:ssa (Gen 1, `WallDisplay`) ei ole tätä aloitusnäyttöongelmaa. Katso [Shellyn laiteohjelmistovaroitus](/fi/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="firmware-by-vendor"></a>

## Laiteohjelmistot valmistajittain

- **Sonoff NSPanel Pro:** [latausosoitteet, päivityspolku ja laiteohjelmiston asennusvaiheet](/fi/hardware/firmware/nspanel-pro/). 86P ja 120P ovat koontiversioluettelossa erikseen.
- **Shelly Wall Display:** [koontiversion valinta ja asennus](/fi/hardware/panels/shelly/#firmware-ota-mechanism). Koontiversioluettelosta näet, mitä päivitystiedostoja kukin dokumentoitu malli käyttää.
- **Meta Portal:** [mallikohtaiset koontiversiot](/fi/hardware/panels/meta/#firmware) ja valmistajan arkistoidut lataustiedostot.
- **Smatek S9E:** [kaksi analysoimaamme valmistajan versiota](/fi/hardware/panels/smatek/s9e/#firmware-versions). Alkuperäiset latauslinkit eivät enää toimi.

Jos paneeliasi ei vielä käsitellä ohjeissa, [lähetä meille kopio sen laiteohjelmistosta](/fi/hardware/firmware/submit/) ja auta lisäämään paneelin tuki.

Luettelossa ovat vain löydetyt koontiversiot, joten luettelosta puuttuva koontiversio voi silti olla olemassa. Koontiversion mukanaolo luettelossa ei tarkoita, että olisimme arvioineet sen.

<a id="firmware-updates-and-capabilities"></a>

## Laiteohjelmistopäivitykset ja ominaisuudet

Päivitys voi korjata tietoturva-aukon ja samalla estää Panel Assistantin toimintojen tarvitseman pääsyn. Tarkista ennen päivitystä tarkka mallisi ja koontiversiosi [paneelisi sivulta](/fi/hardware/#panels). Jos lykkäät päivitystä, myös sen tietoturvakorjaukset jäävät asentamatta. Punnitse niiden hyötyä suhteessa siihen, mitä käyttömahdollisuuksia menettäisit.

Suositus lykätä yhtä päivitystä ei tarkoita, että suosittelisimme palaamaan vanhempaan versioon tai säilyttämään kaikki vanhat laiteohjelmistoversiot.

Jos paneelin sivulla ei käsitellä koontiversiotasi, oleta, ettei tiedetä, mitä käyttömahdollisuuksia menetät tai onko tietoturva-aukko korjattu. [Pelkkä ytimen versionumero](/fi/hardware/guides/root-access/#potential-routes-on-other-firmware) ei kerro, onko tietoturva-aukko korjattu.
