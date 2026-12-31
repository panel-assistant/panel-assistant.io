---
title: Valmistele paneeli
description: Ota virheenkorjaus käyttöön ennen paneelin lisäämistä ja tarkista, että paneelin WebView pystyy näyttämään kojelaudan.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Tarkista ensin paneelisi [laitesivu](/fi/hardware/). Vaiheet riippuvat mallista ja laiteohjelmistosta.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Kehittäjäasetukset ja virheenkorjaus ovat käytössä

1. Avaa useimmissa paneeleissa **Asetukset** ja sitten **Tietoja**. Napauta kohtaa **Koontiversion numero** seitsemän kertaa, kunnes paneeli ilmoittaa, että olet kehittäjä.
2. Avaa asetuksista **Kehittäjäasetukset**.
3. Jos asennat kaapelilla ([USB-asennus](/fi/install/install-over-usb/)), ota käyttöön **USB-virheenkorjaus**. Jos asennat verkon kautta, ota käyttöön **verkko-ADB TCP-portissa 5555**.
4. Jos paneelin oma näyttö pyytää sallimaan yhteyden, valitse **Salli aina tältä tietokoneelta** ja napauta sitten **Salli**. Näin Home Assistant voi asentaa paneelin sovelluksen ja päivittää sen.

Jotkin valmistajat piilottavat nämä asetukset tai käyttävät niille muita nimiä. Joissakin Sonoff NSPanel Pro -laiteohjelmistoversioissa tarvitset ensin [eWeLink-puhelinsovelluksen tai tietokoneen, jossa on adb](/fi/hardware/panels/sonoff/#gaining-adb-and-root-access).

Mallisi laitesivulta näet, onko paneelissa verkko-ADB:n kytkin. Jos verkkoyhteys ei ole käytettävissä, käytä USB-asennusta. Jos sivun mukaan USB-yhteyttäkään ei ole vahvistettu, pyydä toimittajalta ohjeet ennen asennusta.

Sonoff NSPanel Pro 120P -paneelissa USB-asennus voi poistaa paneelin sovellukset ja asetukset, joten [kokeile ensin verkkoasennusta](/fi/hardware/panels/sonoff/#gaining-adb-and-root-access).

Androidin pariliitosta vaativa langaton virheenkorjaus on eri yhteystapa, jota tämä asennusohjelma ei tue.

Et tarvitse asennukseen root-oikeuksia etkä kiinteää osoitetta. Panel Assistant seuraa paneelia myös osoitteen vaihtuessa.

<a id="withdraw-the-approval"></a>

### Peruuta lupa

Paneeli muistaa luvan, vaikka poistaisit sovelluksen. Uudemmat Android-versiot voivat poistaa luvan, jos sitä ei käytetä seitsemään päivään. Jos Home Assistant tarvitsee luvan uudelleen, se pyytää sitä sinulta.

Useimmissa paneeleissa voit peruuttaa luvan avaamalla **Kehittäjäasetukset** ja valitsemalla **Peruuta USB-virheenkorjauksen valtuutukset**. Tämä peruuttaa kaikkien tietokoneiden luvat.

<a id="2-the-system-webview-is-current"></a>

## 2. Järjestelmän WebView on ajan tasalla

Järjestelmän WebView piirtää kojelaudan. Jos WebView on vanha, kojelauta voi jäädä tyhjäksi tai näkyä vain osittain. Ohjattu käyttöönotto varoittaa, jos WebView on liian vanha.

Sekä verkko- että USB-asennusohjelma voivat pyytää tuetuille paneeleille päivitystä, jonka yhteensopivuus on varmistettu. Jos päivitys jää kesken, voit viimeistellä paneelin ohjatun käyttöönoton. Home Assistant odottaa sitten, kunnes paneeli pystyy näyttämään kojelautasi. Voit yrittää uudelleen avaamalla Home Assistantissa kohdasta **Asetukset**, **Järjestelmä**, **Korjaukset** paneelin päivityksen korjaustoiminnon ja valitsemalla **Yritä uudelleen**.

Jos päivityksen asennus ei onnistu, noudata ohjetta [Järjestelmän WebView’n päivittäminen](/fi/hardware/guides/update-the-webview/).

<a id="before-you-root-or-reflash-a-panel"></a>

## Ennen kuin roottaat paneelin tai kirjoitat sen laiteohjelmiston uudelleen

Panel Assistant ei roottaa paneeleita eikä kirjoita niiden laiteohjelmistoa uudelleen. Jos teet tämän käsin, joitakin muutoksia ei voi perua. Lue ensin ohjeet [laiteohjelmiston varmuuskopioinnista ja palautuksesta](/fi/hardware/guides/firmware-backup-and-restore/) ja [siitä, mitä voi varmuuskopioida](/fi/manage/updates-and-recovery/).
