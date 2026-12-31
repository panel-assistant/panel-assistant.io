---
title: Asenna USB:n kautta
description: Asenna paneelisovellus selaimesta USB-kaapelilla ennen paneelin kiinnittämistä seinälle.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Asenna paneelisovellus selaimesta USB-kaapelilla. Paneelissa ei tarvitse ottaa käyttöön verkkovirheenkorjausta (ADB).

Jos paneeli on kytketty kiinteästi sähköverkkoon, katkaise virta johdonsuojakatkaisijasta ennen kuin irrotat paneelin seinästä. Pidä katkaisija pois päältä niin kauan kuin paneeli on kytketty tietokoneeseen.

Sonoff NSPanel Pro 120P -mallissa USB-yhteys voi poistaa paneelin sovellukset ja asetukset, joten [kokeile ensin verkkoyhteyttä](/fi/hardware/panels/sonoff/#gaining-adb-and-root-access).

<a id="what-you-need"></a>

## Mitä tarvitset

- [Panel Assistant -integraation](/fi/home-assistant/custom-integration/) ja Home Assistantin järjestelmänvalvojan tilin.
- Chromen, Edgen tai muun Chromium-pohjaisen selaimen. Firefox ja Safari eivät toimi.
- Tiedonsiirtoon sopivan USB-kaapelin. Jotkin kaapelit syöttävät vain virtaa.
- Paneelin kehittäjäasetuksissa [**USB-virheenkorjauksen** on oltava käytössä](/fi/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).
- Pääsyn USB-porttiin, joka voi olla kotelon sisällä. Tarkista mallisi [laitteistosivu](/fi/hardware/) tai kysy myyjältä. Jos sivulla kerrotaan, ettei USB-yhteyttä ole vahvistettu, pyydä toimittajalta ohjeet ennen asennusta.

<a id="it-starts-inside-home-assistant"></a>

## Aloita Home Assistantista

1. Jos paneeli on kytketty kiinteästi sähköverkkoon, tarkista, että johdonsuojakatkaisija on pois päältä. Kytke paneeli tietokoneeseen, jossa käytät selainta, älä Home Assistant -palvelimeen.
2. Avaa Home Assistantissa **Asetukset**, **Laitteet ja palvelut** ja **Lisää integraatio**. Valitse **Panel Assistant**.
3. Valitse **Asenna tämän tietokoneen USB-yhteydellä** ja sitten **Avaa USB-asennusohjelma**.
4. Pidä suositeltu versio valittuna ja paina **Jatka**.
5. Uusi ikkuna avautuu. Pidä ikkuna auki, kaapeli kytkettynä ja yhteys Home Assistantiin toiminnassa, kunnes asennusohjelma ilmoittaa, että asennus on valmis.
6. Paina **Etsi paneelini** ja valitse paneeli luettelosta.
7. Jos paneeli pyytää lupaa USB-virheenkorjaukseen, valitse **Salli aina tältä tietokoneelta** ja hyväksy pyyntö.
8. Vahvista asennus pyydettäessä.
9. Jos paneeli ei ole Wi-Fi-verkossa, valitse verkkosi asennusohjelmassa. Jos asennusohjelma avaa sen sijaan paneelin Wi-Fi-asetukset, liity verkkoon siellä. Voit ohittaa tämän vaiheen ja liittyä verkkoon myöhemmin, mutta käyttöönotto edellyttää Wi-Fi-yhteyttä.

Kun tietokone ja paneeli ovat samassa verkossa, asennusohjelma avaa paneelin ohjatun käyttöönoton automaattisesti. Jos asennusohjelma pysähtyy tai ilmoittaa, että paneeli on kirjautunut toiseen Home Assistant -järjestelmään, noudata sen ohjeita. Viimeistele käyttöönotto paneelin näytöllä, jos asennusohjelma pyytää sitä.

<a id="if-something-goes-wrong"></a>

## Jos jokin menee pieleen

- **Paneelia ei näy luettelossa:** tarkista, että USB-virheenkorjaus on käytössä, ja kokeile sitten toista kaapelia. Paina uudelleen **Etsi paneelini**.
  - Windowsissa myös puuttuva USB-ohjain voi estää paneelia näkymästä luettelossa. Mac- ja Linux-tietokoneissa ei yleensä tarvita erillistä ohjainta.
- **Kaapeli irtosi:** kytke se takaisin ja odota paneelin käynnistymistä. Jos sinua pyydetään yrittämään uudelleen, paina **Yritä uudelleen** ja sitten **Etsi paneelini**.
- **Asennusohjelman ikkuna sulkeutui:** avaa se uudelleen Home Assistantista samassa selaimessa ja valitse sama versio. Jos tarkistukset onnistuvat, asennusohjelma jatkaa tallennetusta kohdasta.

<a id="afterwards"></a>

## Asennuksen jälkeen

Jos ohitit Wi-Fi-verkkoon liittymisen, avaa paneelin näytöltä **Verkkoasetukset** tai paneelin oma Asetukset-sovellus. Liitä paneeli siellä verkkoosi.

Jos paneeli ei näy Home Assistantissa käyttöönoton jälkeen, valitse uudelleen **Lisää integraatio** ja **Panel Assistant**. Valitse sitten **Lisää verkossa oleva paneeli** ja anna [paneelin osoite](/fi/install/installing-ha-paneld/#over-the-network).

USB-asennusohjelman voi suorittaa uudelleen paneelissa, johon sovellus on jo asennettu, mutta se ei päivitä sovellusta. Katso päivitysohjeet sivulta [Päivitykset ja palautus](/fi/manage/updates-and-recovery/).
