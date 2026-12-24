---
title: Valmistele paneeli
description: Mitä paneeli tarvitsee, jotta Panel Assistant voidaan asentaa, ja miten WebView-päivitys vaikuttaa ensimmäisen kojelaudan näkymään.
---

Yhden asian on oltava kunnossa ennen paneelin lisäämistä. Toinen ratkaisee, näkyykö ensimmäinen kojelauta oikein. Toimi paneelisi mallin ja laiteohjelmiston mukaan.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Ota kehittäjäasetukset ja virheenkorjaus käyttöön

Asennusohjelma käyttää Androidin virheenkorjausliitäntää, jonka valmistaja voi poistaa käytöstä tai jonka käyttöä se voi rajoittaa. Ota virheenkorjaus käyttöön paneelin omissa asetuksissa. Tietokoneelle ei tarvitse asentaa mitään. Useimmissa paneeleissa voit avata **Asetukset (Settings)** ja sitten **Tietoja (About)** ja napauttaa kohtaa **Koontiversion numero (Build number)** seitsemän kertaa, kunnes paneeli ilmoittaa kehittäjätilan olevan käytössä. Asetuksiin ilmestyy sen jälkeen kohta **Kehittäjäasetukset (Developer options)**. Jotkin valmistajat piilottavat asetuksen tai käyttävät sille toista nimeä. [Laitesivuilla](/fi/hardware/) kerrotaan tunnetut vaiheet ja merkitään ohjeet, joita ei ole vahvistettu. Ota kehittäjäasetuksista käyttöön **USB-virheenkorjaus** [USB-asennusta](/fi/install/install-over-usb/) varten tai **verkko-ADB TCP-portissa 5555** verkkoasennusta varten. Kaikissa paneeleissa ei ole verkko-ADB:n kytkintä. Tarkista mallisi laitesivulta, onko kytkintä. Jos sitä ei ole, käytä USB-asennusta, kun USB-virheenkorjaus on käytettävissä. Jos USB-yhteyttäkään ei ole vahvistettu, pyydä toimittajalta ohjeet paneelisi mallille ja laiteohjelmistolle ennen asennustavan valintaa. Root-oikeudet ovat eri asia, eikä Panel Assistant tarvitse niitä asennukseen. Androidin pariliitosta vaativa langaton virheenkorjaus (Wireless debugging) on eri yhteystapa, jota tämä asennusohjelma ei tue.

Jos paneeli pyytää sallimaan yhteyden, jonkun on hyväksyttävä pyyntö paneelin omalla näytöllä. Sitä ei voi hyväksyä etänä. Valitse **Salli aina tältä tietokoneelta** ja napauta sitten **Salli**. Näin Home Assistant voi asentaa paneelin sovelluksen ja päivittää sen.

Paneeli muistaa luvan, kunnes peruutat sen, vaikka poistaisit sovelluksen. Uudemmat Android-versiot voivat myös poistaa luvan, jos sitä ei käytetä seitsemään päivään. Useimmissa paneeleissa voit peruuttaa luvan avaamalla **Kehittäjäasetukset (Developer options)** ja valitsemalla **Peruuta USB-virheenkorjauksen valtuutukset**. Tämä peruuttaa kaikkien paneelin hyväksymien tietokoneiden luvat. Jos Home Assistant tarvitsee luvan uudelleen, se pyytää sitä sinulta.

Paneeli ei tarvitse kiinteää osoitetta. Panel Assistant seuraa paneelia myös osoitteen vaihtuessa.

## 2. Päivitä järjestelmän WebView ajan tasalle

Kojelaudan piirtää paneelin järjestelmän WebView, jota kutsutaan myös selainmoottoriksi. Jos WebView on vanha, kojelauta voi jäädä tyhjäksi tai näkyä vain osittain.

Sekä verkko- että USB-asennusohjelma voi pyytää tuetuille paneeleille varmennetun ja yhteensopivan selainmoottoripäivityksen. Jos päivitys ei valmistu, käyttöönotto ja pariliitos ovat edelleen käytettävissä. Voit jatkaa kesken jäänyttä yritystä Home Assistantin paneelikohtaisesta päivityksen korjaustoiminnosta valitsemalla **Yritä uudelleen (Try again)**. Toiminto tarkistaa, mitä on jo tehty, ennen kuin se pyytää uutta yritystä. Epäonnistuneita päivityksiä ei yritetä uudelleen ajastetusti.

Ohjattu käyttöönotto varoittaa, jos sisäinen selainmoottori on liian vanha. Voit viimeistellä käyttöönoton ja pariliitoksen, mutta kojelauta ei ehkä silti näy. Jos päivitys ei onnistu paneelissa, noudata ohjetta [Järjestelmän WebView’n päivittäminen](/fi/hardware/guides/update-the-webview/).

## Ennen peruuttamattomia muutoksia

Panel Assistant ei kirjoita laiteohjelmistoa uudelleen eikä hanki root-oikeuksia. Jotkin paneelit voi rootata tai niiden laiteohjelmiston voi kirjoittaa uudelleen käsin. Osa näistä muutoksista on palautettavissa, osa ei. Jos aiot tehdä näin, lue ensin ohje [Laiteohjelmiston varmuuskopiointi ja palautus](/fi/hardware/guides/firmware-backup-and-restore/). Ohjeessa [Päivitykset ja palautus](/fi/manage/updates-and-recovery/) kerrotaan, mitä voi varmuuskopioida ja mitä ei.
