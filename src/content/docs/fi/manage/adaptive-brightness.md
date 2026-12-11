---
title: Mukautuva kirkkaus
description: Paneeli oppii huoneen valaistuksen ja säätää näytön kirkkautta ilman Home Assistant -automaatiota.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Mukautuva kirkkaus on paneelin valinnainen toiminto, joka oppii ympäristön valon tavallisen vuorokausirytmin ja säätää näyttöä ilman Home Assistant -automaatiota. Toiminto on oletuksena poissa käytöstä. Kirkkautta voi säätää käsin tai Home Assistantista riippumatta siitä, onko toiminto käytössä.

![Paneelin verkkokäyttöliittymän Määritä-välilehti. Näyttö-kortissa näkyvät ympäristön valon lähde, automaattinen kirkkaus, vähimmäistaso, herkkyys ja vuorokausikaavio opitusta valaistuksesta.](/screenshots/ui-configure-dark.png)

<a id="choose-the-light-source"></a>

## Valitse valon lähde

Avaa **Määritä** ja sitten **Näyttö**. Valitse **Ympäristön valon lähde**:

- Jätä kenttä tyhjäksi, jos haluat käyttää paneelin omaa valoanturia. Sekä aktiivisen laiteprofiilin että paneelin ajonaikaisen ominaisuustarkistuksen on osoitettava, että anturi on käytettävissä.
- Valitse yksi Home Assistantin valaistusvoimakkuusentiteetti, jos paneelissa ei ole sopivaa anturia tai muualla huoneessa oleva anturi kuvaa paremmin ihmisten näkemää valaistusta.

Paneeli tilaa vain valitun Home Assistant -entiteetin tiedot koko tilatietovirran sijaan. Jos kumpikaan lähde ei ole käytettävissä, paneelisovellus pitää mukautuvan säädön poissa käytöstä. Se ei päättele valaistusta kellonajan perusteella.

Jos lähteenä on Home Assistantin valaistusvoimakkuusentiteetti, paneeli voi käyttää oppimisen pohjana enintään seitsemän päivän valmista mittaushistoriaa. Automaattinen kirkkaus saa näin lähtötason ennen kuin uusia lukemia kertyy. Entiteetin tiedot on tallennettava ja Home Assistantin historiapalvelun on oltava käytettävissä. Jos käyttökelpoista historiaa ei saada, oppiminen alkaa uusista lukemista.

<a id="turn-it-on-and-tune-it"></a>

## Ota toiminto käyttöön ja säädä sitä

Ota **Automaattinen kirkkaus** käyttöön samassa Näyttö-kortissa. Säädin säilyttää paneelissa enintään seitsemän päivän valaistushistorian ja oppii kullekin vuorokaudenajalle tyypillisen valaistuksen. Lyhytkin tavallista kirkkaampi jakso, kuten huoneen valon sytyttäminen, voi nostaa ehdotettua kirkkautta perustason yläpuolelle.

**Vähimmäistaso** asettaa pienimmän kirkkauden, jota automatiikka ehdottaa, ja sovittaa opitun vaihteluvälin **Vähimmäistason** ja **Enimmäistason** väliin. Arvo voi olla 4–99 %. Neljä prosenttia vastaa taustavalon omaa vähimmäistasoa, jolla näyttö ei pimene kokonaan. Sitä pienemmät arvot liikuttaisivat säädintä muuttamatta näyttöä. Käsin kirkkauden voi asettaa tätä pienemmäksi.

**Enimmäistaso** rajoittaa automaattisen kirkkauden ylärajaa. Valitse 5–100 % ja valittua vähimmäistasoa suurempi arvo. Tämä asetus ei rajoita käsisäätöä.

**Herkkyys** määrää, kuinka voimakkaasti näytön kirkkaus reagoi poikkeamaan opitusta valaistuksesta sen jälkeen, kun säädin on todennut muutoksen aidoksi. Arvolla 0 % säädin käyttää vain opittua valaistusta ja sivuuttaa poikkeaman. Pienemmät arvot tasaavat säätöä. Oletusarvo 50 % jättää yhtä paljon säätövaraa kumpaankin suuntaan. Säädin reagoi hetkelliseen kirkastumiseen vasta, kun muutos on kestänyt riittävän kauan tai valo on lisääntynyt riittävän jyrkästi. Alkuvaiheessa näyttö seuraa tasoitettuja mittauslukemia Herkkyys-asetuksesta riippumatta. Asetus alkaa vaikuttaa, kun malli jatkaa oppimista.

Seitsemän päivän kaaviossa näkyvät havaittu vaihteluväli, opittu perustaso ja ehdotettu kirkkaus sekä ennen säätimen käyttöönottoa että sen ollessa käytössä. Vähimmäistason, Enimmäistason ja Herkkyyden tallentamattomat muutokset näkyvät esikatselussa muuttamatta tallennettua historiaa.

Historia liittyy valittuun lähteeseen sekä huoneen ja ajan yleisiin olosuhteisiin, jotka määräytyvät Home Assistantin sijainnin ja aikavyöhykkeen perusteella. Jos sijainti, aikavyöhyke tai lähde muuttuu olennaisesti, säädin aloittaa erillisen historian aiemmin opittujen arvojen käyttämisen sijaan.

<a id="manual-changes-and-recovery"></a>

## Käsisäätö ja palautus

Kirkkauden käsisäätö tallentaa tilapäisen kirkkaustoiveen neljäksi tunniksi, jotta automatiikka ei heti kumoa käyttäjän muutosta. Automaattisen säädön vaikutus on aluksi 20 %. Se palautuu täyteen vaikutukseen asteittain neljässä tunnissa. Valitse **Palauta automatiikka**, jos haluat ohittaa siirtymäajan.

Valitse **Tyhjennä opittu historia**, jos siirrät paneelia, vaihdat valon lähdettä tai viime viikon tiedot eivät enää vastaa huoneen valaistusta. Vahvistamisen jälkeen toiminto poistaa nykyisen lähteen ja olosuhteiden seitsemän päivän valaistushistorian ja aloittaa oppimisen uudelleen. Valittu lähde ja Automaattinen kirkkaus -asetus säilyvät.

Mukautuva kirkkaus käyttää Androidin tavallista näytön kirkkausasetusta ilman root-oikeuksia. Paneelin oman valoanturin lukeminen voi silti riippua laitteiston anturiyhteydestä. Anturin käytettävyyden ratkaisevat aktiivinen profiili ja ajonaikainen ominaisuustarkistus.

<a id="home-assistant-control"></a>

## Ohjaus Home Assistantista

Jos paneeli tarjoaa entiteetin `switch.<panel>_auto_brightness`, se kytkee saman säätimen päälle tai pois. Näytön kirkkautta ohjataan edelleen entiteetillä `light.<panel>_screen`. Home Assistantista tehty muutos tallentaa saman tilapäisen kirkkaustoiveen kuin suoraan paneelissa tehty muutos. Valitse Määritä-sivulla **Palauta automatiikka**, jos haluat palata heti opittuun tasoon.
