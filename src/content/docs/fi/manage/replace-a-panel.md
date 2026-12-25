---
title: Vaihda rikkoutunut paneeli
description: Vaihda rikkoutunut seinäpaneeli uuteen ja säilytä entiteettitunnukset, historia ja useimmat automaatiot.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Uusi paneeli voi käyttää vanhan paneelin entiteettitunnuksia. Näin koontinäytöt ja useimmat automaatiot toimivat edelleen ja historia säilyy.

:::caution
Tee vaiheet 1 ja 2 ennen kuin poistat vanhan paneelin. Panel Assistantin versiossa 1.0 paneelin poistaminen poistaa myös sen varmuuskopiot.
:::

Etkö ole varma, onko paneeli rikki? Kokeile ensin ohjetta [Jumiutuneen paneelin pelastaminen](/fi/hardware/guides/rescue-a-stuck-panel/).

<a id="1-write-down-its-details"></a>

## 1. Kirjaa paneelin tiedot muistiin

Avaa vanhan paneelin laitesivu Home Assistantissa ja kirjaa muistiin:

- paneelin nimi ja alue sekä käyttämäsi entiteettitunnukset, jotka löydät kunkin entiteetin omista asetuksista
- sivulla luetellut automaatiot, skriptit ja tilanteet
- entiteetit, jotka olet nimennyt uudelleen, piilottanut tai ottanut käyttöön, valona, lukkona tai tuulettimena näkyvät releet sekä avustajat

Poistitko paneelin jo? Etsi sen entiteettitunnukset avaamalla automaatiot, skriptit ja koontinäyttöjen kortit muokattaviksi. Merkitse muistiin ne, joissa näkyy tuntematon laite.

<a id="2-save-its-last-backup"></a>

## 2. Tallenna paneelin viimeisin varmuuskopio

Ohita tämä vaihe Panel Assistantin versiossa 1.1. Varmuuskopiot säilyvät 30 päivää paneelin poistamisen jälkeen.

Kopioi versiossa 1.0 kansio `panel_assistant/backups` Home Assistantin asetuskansiosta tietokoneellesi. Voit käyttää tähän tiedostonjakosovellusta, jonka löydät kohdasta **Asetukset**, **Sovellukset**. Pidä kopio yksityisenä, sillä se sisältää kirjautumistietoja.

Eikö varmuuskopiota ole? Voit valita asetukset uudelleen käsin.

<a id="3-delete-the-old-panel"></a>

## 3. Poista vanha paneeli

Siirry kohtaan **Asetukset**, **Laitteet ja palvelut**, **Panel Assistant**. Avaa vanhan paneelin kolmen pisteen valikko ja valitse **Poista**.

<a id="4-add-the-new-panel"></a>

## 4. Lisää uusi paneeli

Jos paneeli on kytketty suoraan sähköverkkoon, katkaise virta johdonsuojakatkaisijasta ennen paneelin vaihtamista. [Lisää sitten uusi paneeli](/fi/install/installing-ha-paneld/). Tee seuraavat valinnat ohjatussa käyttöönotossa:

- **Kutsumanimi:** käytä vanhoissa entiteettitunnuksissa olevaa nimeä. Tunnuksessa `sensor.hallway_wall_panel_temperature` alue on Hallway ja nimi Wall Panel.
- **Alue:** valitse vanha alue vain, jos se on vanhoissa tunnuksissa koko nimen edessä. Tunnuksessa `sensor.porch_panel_temperature` nimi on Porch Panel eikä aluetta ole. Muussa tapauksessa jätä alue tyhjäksi sekä tässä että Home Assistantin viimeisessä ikkunassa ja määritä se vaiheen 6 jälkeen.

<a id="5-check-the-entity-ids"></a>

## 5. Tarkista entiteettitunnukset

Jos tunnukset poikkeavat muistiinpanoistasi, avaa uuden paneelin laitesivu:

1. Jos alue puuttuu, määritä se, ellei vaiheessa 4 neuvottu jättämään sitä tyhjäksi.
2. Avaa kolmen pisteen valikko ja valitse **Luo entiteettitunnukset uudelleen**. Näet uudet tunnukset ennen kuin mitään muutetaan.
3. Jos näin saat takaisin enemmän vanhoja tunnuksia, valitse **Päivitä**. Muussa tapauksessa valitse **Peruuta**.
4. Muuta edelleen poikkeavat tunnukset kunkin entiteetin omissa asetuksissa.

<a id="6-restore-the-settings"></a>

## 6. Palauta asetukset

Ohita tämä vaihe, jos uusi paneeli on eri mallia ja valitsit vanhan paneelin laitteistoprofiilin käsin.

- **1.1:** avaa Panel Assistantin sivupalkista **Kaikki paneelit**, **Varmuuskopiot**. Valitse uuden paneelin kortista **Palauta toisesta paneelista**. Jos tämä vaihtoehto tai vanha paneeli puuttuu, valitse asetukset käsin.
- **1.0:** valitse Panel Assistantin sivupalkista uusi paneeli ja sitten **Asenna**. Valitse kohdasta **Varmuuskopiointi ja palautus** uusin tiedosto, jonka esikatselussa näkyy vanha paneeli, ja sitten **Palauta tämä paketti nyt**.

<a id="7-redo-the-rest"></a>

## 7. Tee loput määritykset uudelleen

Home Assistant poistaa vanhan paneelin mukana seuraavat tiedot ja määritykset:

- entiteeteille antamasi nimet, kuvakkeet ja tunnisteet sekä tiedon siitä, mitkä entiteetit piilotit tai otit käyttöön
- valintasi siitä, mitä Assist saa käyttää, joten tarkista, ettei mitään yksityistä ole taas Assistin käytettävissä
- valona, lukkona tai tuulettimena näkyvät releet ja jotkin avustajat

Myös automaatiot ja skriptit, jotka käyttävät paneelia laitteena, lakkaavat toimimasta, osa **ilman varoitusta**. Avaa jokainen niistä, valitse uusi paneeli ja tallenna.
