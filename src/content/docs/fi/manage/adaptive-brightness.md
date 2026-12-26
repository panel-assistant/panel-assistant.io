---
title: Mukautuva kirkkaus
description: Paneeli oppii huoneen valaistuksen ja säätää näytön kirkkautta ilman Home Assistant -automaatiota.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Mukautuva kirkkaus oppii paneelin ympäristön tavanomaisen valaistuksen ja säätää näytön kirkkautta sen mukaan. Toiminto on oletuksena poissa käytöstä.

<a id="turn-it-on"></a>

## Ota toiminto käyttöön

1. Valitse Home Assistantissa paneelin laitesivulla **Vieraile** ja avaa sitten **Määritä**.
2. Etsi **Näyttö**-kortti. Jos **Ympäristön valon lähde** ei näy siinä, valitse sivun yläreunasta **Lisäasetukset**.
3. Jätä **Ympäristön valon lähde** tyhjäksi, jos haluat käyttää paneelin omaa valoanturia. Jos anturi puuttuu tai ei sovellu käyttöön tai jos toinen anturi on paremmassa paikassa, valitse Home Assistantista toisen anturin valaistusvoimakkuutta mittaava entiteetti.
4. Ota **Automaattinen kirkkaus** käyttöön.

Ilman toimivaa valon lähdettä mukautuva kirkkaus ei ole käytettävissä. Näytön kirkkauden muuttaminen ei vaadi root-oikeuksia, mutta paneelin mallista voi riippua, voiko sen omaa valoanturia lukea.

![Paneelin verkkokäyttöliittymän Määritä-välilehti. Näyttö-kortissa näkyvät ympäristön valon lähde, automaattinen kirkkaus, vähimmäistaso, enimmäistaso, herkkyys ja vuorokausikaavio opitusta valaistuksesta.](/screenshots/ui-configure-dark.png)

Paneeli oppii kullekin vuorokaudenajalle tyypillisen valaistuksen enintään seitsemän päivän mittauksista. Jos lähteenä on Home Assistantin entiteetti, paneeli voi käyttää oppimisen pohjana enintään seitsemän päivän ajalta tallennettua entiteetin mittaushistoriaa.

<a id="tune-it"></a>

## Hienosäädä kirkkautta

Nämä lisäasetukset tulevat näkyviin, kun **Automaattinen kirkkaus** on käytössä. Jos ne eivät näy, valitse sivun yläreunasta **Lisäasetukset**.

- **Vähimmäistaso** määrittää pienimmän kirkkauden, jonka automatiikka voi valita. Arvo voi olla 4–99 %. Nosta sitä, jos näyttö himmenee liikaa.
- **Enimmäistaso** määrittää automaattisen kirkkauden ylärajan. Valitse väliltä 5–100 % arvo, joka on valittua vähimmäistasoa suurempi. Laske sitä, jos näyttö kirkastuu liikaa.
- **Herkkyys** määrittää, kuinka voimakkaasti näytön kirkkaus reagoi pitkäkestoiseen tai jyrkkään poikkeamaan tavanomaisesta valaistuksesta. Oletusarvo on 50 %. Pienennä arvoa, jos näytön kirkkaus muuttuu äkisti, kun sytytät lampun. Arvolla 0 % näyttö seuraa vain opittua valaistusrytmiä.

Kumpikaan taso ei rajoita kirkkauden käsisäätöä. Alkuvaiheessa näyttö seuraa mitattua valaistusta **Herkkyys**-asetuksesta riippumatta.

Seitsemän päivän kaaviossa näkyvät havaittu vaihteluväli, opittu perustaso ja ehdotettu kirkkaus.

<a id="change-brightness-by-hand"></a>

## Säädä kirkkautta käsin

Käsisäädön jälkeen automatiikan vaikutus on aluksi vähäinen ja palautuu täyteen tehoon asteittain neljässä tunnissa. Jos haluat palauttaa automatiikan heti kokonaan käyttöön, valitse **Määritä**-välilehdellä **Palauta täysi automatiikka**.

<a id="start-learning-again"></a>

## Aloita oppiminen uudelleen

Kun olet siirtänyt paneelia, valitse **Palauta täysi automatiikka** -painikkeen vierestä **Tyhjennä opittu historia**. Tee samoin, jos viimeisten seitsemän päivän tiedot eivät enää vastaa huoneen valaistusta.

Kun vahvistat valinnan, paneeli poistaa nykyiseen valon lähteeseen, sijaintiin ja aikavyöhykkeeseen liittyvän seitsemän päivän valaistushistorian. Valittu valon lähde ja **Automaattinen kirkkaus** -asetus säilyvät ennallaan.

Kun vaihdat valon lähdettä, paneeli alkaa kerätä erillistä historiaa. Samoin käy, jos sijainti tai aikavyöhyke muuttuu olennaisesti Home Assistantissa.

<a id="use-it-from-home-assistant"></a>

## Ohjaus Home Assistantista

Jos paneeli tarjoaa entiteetin `switch.<panel>_auto_brightness`, voit kytkeä sillä mukautuvan kirkkauden päälle ja pois. Entiteetin `light.<panel>_screen` arvon muuttaminen tulkitaan käsisäädöksi.
