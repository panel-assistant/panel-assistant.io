---
title: Näytön mitoitus
description: Sovita Home Assistant -kojelaudan koko paneelissa vastaamaan tietokoneen selaimen näkymää säätämällä tiheyttä ja tekstikokoa.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Jos paneelin kortit ovat liian suuria, leikkautuvat reunoilta tai ovat liian pieniä, säädä tiheyttä ja tekstikokoa.

1. Avaa sama kojelauta tietokoneen selaimessa.
2. Valitse paneeli Home Assistantissa Panel Assistantin sivupalkista. Avaa ensin **Asenna** ja sitten **Näytön mitoitus**.
3. Säädä asetusta **Looginen tiheys (dpi)**, kunnes asettelu vastaa tietokoneen näkymää. Suurempi tiheys suurentaa kaikkea ja pienempi pienentää.
4. Säädä asetusta **Tekstikoko**, kunnes teksti on samankokoista kuin tietokoneella. Tämä säädin muuttaa kojelaudan tekstin kokoa, kun taas tiheys muuttaa koko asettelua.

Muutokset tulevat voimaan heti ja säilyvät uudelleenkäynnistyksessä. **Palauta** palauttaa tiheyden Androidin tehdasasetusten mukaiseen perusarvoon ja tekstikoon arvoon 1.0.

<a id="if-display-sizing-is-locked"></a>

## Jos näytön mitoitus on lukittu

Sovellus ei tällä hetkellä voi muuttaa näitä asetuksia tässä paneelissa. Jos paneeli käyttää [sisäänrakennettua renderöintimoottoria](/fi/manage/built-in-renderer/), säädä sen sijaan **Määritä**-välilehden asetusta **Zoomaus (%)**.

Näytön mitoitus vaatii yleensä valmistajan tarjoamat pääkäyttäjän oikeudet (`su`) tai [root-apuohjelman](https://github.com/panel-assistant/android/blob/main/helper/README.md). Se voi toimia myös ilman kumpaakaan, jos paneelin laiteohjelmisto sallii sen.

<a id="recommended-values"></a>

## Suositellut arvot

Joillekin tuetuille malleille on määritetty suositeltu tiheys ja useimmille näistä myös suositeltu tekstikoko. Jos paneelissa ei ole `su`-komentoa eikä root-apuohjelmaa ja paneeli ilmoittaa suositellut arvot, Panel Assistant yrittää ottaa ne käyttöön ADB-käyttöönoton aikana. Se yrittää palauttaa aiemmat arvot, kun se [poistaa sovelluksen](/fi/manage/removal-risks/).
