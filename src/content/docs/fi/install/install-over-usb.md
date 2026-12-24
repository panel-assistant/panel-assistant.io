---
title: Asenna USB:n kautta
description: Ota uusi paneeli käyttöön selaimessa USB-kaapelilla ennen seinälle asennusta.
---

USB-asennus on tarkoitettu vielä paketissa olevalle paneelille tai paneelille, jonka valmistajan ohjelmisto hankaloittaa verkkoyhteyttä. Kytke paneeli käyttämääsi tietokoneeseen. Selain asentaa paneelisovelluksen suoraan kaapelin kautta. Paneeli ei tarvitse verkko-ADB:tä. Selaimen on pysyttävä yhteydessä Home Assistantiin, joka toimittaa varmennetun julkaisun. Useimmat tarvitsevat USB-asennusta vain kerran ennen paneelin kiinnittämistä paikalleen.

<a id="it-starts-inside-home-assistant"></a>

## Aloita Home Assistantista

Järjestelmänvalvoja käynnistää USB-asennusohjelman Home Assistantista. Avaa **Asetukset**, **Laitteet ja palvelut** ja **Lisää integraatio**. Valitse **Panel Assistant** ja sitten **Asenna tämän tietokoneen USB-yhteydellä (Install using USB on this computer)**. Sama valinta avautuu sivupalkin Panel Assistant -sivun linkistä **Lisää paneeli (Add panel)**. Home Assistant tarkistaa julkaisun ja välittää sen asennusohjelmalle, joka avautuu omassa suojatussa ikkunassaan. Siksi tällä sivustolla ei ole asennuspainiketta. Asennussivu hyväksyy julkaisun vain omalta Home Assistantiltasi, joten paneeliin asennetaan vain sen varmentama julkaisu.

## Mitä tarvitset

- Asennetun [integraation](/fi/home-assistant/custom-integration/) ja järjestelmänvalvojan tilin.
- Chromium-pohjaisen selaimen, kuten Chromen tai Edgen. Firefox ja Safari eivät pysty käyttämään USB-laitteita.
- Tiedonsiirtoon sopivan USB-kaapelin paneelista tietokoneeseen, jossa selain on auki. Älä kytke kaapelia Home Assistant -palvelimeen.
- Pääsyn paneelin USB-porttiin. Seinäpaneelissa portti voi olla takana tai kotelon sisällä. Tarkista ensin mallisi [laitteistosivu](/fi/hardware/). Jos sivulla ei kerrota portin sijaintia, kysy myyjältä. Jos paneeli on kytketty kiinteästi sähköverkkoon, katkaise virta johdonsuojakatkaisijasta ennen kuin irrotat paneelin seinästä. Pidä katkaisija pois päältä niin kauan kuin paneeli on kytketty tietokoneeseen.
- USB-virheenkorjauksen on oltava käytössä paneelin kehittäjäasetuksissa. Jos paneeli pyytää yhteyden hyväksymistä, jonkun on hyväksyttävä pyyntö paneelin luona. Kaikki paneelit eivät kysy lupaa. [Laitesivuilla](/fi/hardware/) kerrotaan tunnetut virheenkorjausohjeet ja merkitään mallit, joiden USB-yhteyttä ei ole vielä vahvistettu käyttöönotossa.

## Asennuksen vaiheet

1. Valitse **Avaa USB-asennusohjelma (Open the USB installer)**. Pidä avautuvalla sivulla suositeltu versio valittuna ja paina **Jatka (Continue)**. Home Assistant tarjoaa uusimmat yhteensopivat versiot, jotka se pystyy varmentamaan. Testiversiot on merkitty erikseen, ja ne näkyvät, jos käytössä oleva integraatio sallii ne.
2. Asennusohjelma avautuu uuteen ikkunaan ja varmentaa julkaisun. Paina **Etsi paneelini (Find my panel)** ja valitse paneeli selaimen luettelosta.
3. Jos paneeli pyytää lupaa USB-virheenkorjaukseen, valitse **Salli aina tältä tietokoneelta (Always allow from this computer)** ja hyväksy pyyntö paneelin näytöllä. Kaikki paneelit eivät kysy lupaa, jolloin asennusohjelma jatkaa suoraan.
4. Vahvista uusi asennus ennen sovelluksen kopiointia tai asennusta. Jos täsmälleen valittu koontiversio on jo asennettu, Jatka (Continue) viimeistelee sen käyttöönoton. Jos sovelluksen toinen koontiversio on jo asennettu, asennusohjelma yhdistää sen uudelleen Panel Assistantiin ottamalla tarvittaessa verkko-ADB:n käyttöön. Se ei asenna päivitystä.
5. Pidä kaapeli kytkettynä ja asennusohjelman ikkuna auki, kunnes asennusohjelma ilmoittaa, että asennus on valmis. Jos paneeli ei ole vielä Wi-Fi-verkossa, asennusohjelma avaa paneelin Wi-Fi-asetukset USB-yhteyden kautta ja odottaa, kun yhdistät sen siellä, ja jatkaa sitten käyttöönottoon samassa välilehdessä heti kun paneeli saa osoitteen verkostasi. Voit myös ohittaa tämän vaiheen ja yhdistää Wi-Fi-verkkoon myöhemmin paneelin näytöltä. Kun tietokone on samassa verkossa, asennusohjelma avaa paneelin ohjatun käyttöönoton automaattisesti; jos se pyytää viimeistelemään käyttöönoton paneelin näytöllä tai ilmoittaa, että paneeli on kirjautunut toiseen Home Assistant -järjestelmään, noudata sen näyttämiä ohjeita.

Jos paneelia ei näy selaimen luettelossa, tarkista, että USB-virheenkorjaus on käytössä, ja kokeile sitten toista kaapelia. Jotkin kaapelit syöttävät paneeliin virtaa mutta eivät siirrä tietoja. Windowsissa myös puuttuva USB-ohjain voi estää paneelia näkymästä luettelossa. Mac- ja Linux-tietokoneissa ei yleensä tarvita erillistä ohjainta.

Jos kaapeli irtoaa kesken asennuksen, kytke se takaisin ja odota paneelin käynnistymistä. Jos virheilmoitus pyytää yrittämään uudelleen, paina **Yritä uudelleen (Try again)** ja sitten **Etsi paneelini (Find my panel)**. Jos asennusohjelman ikkuna on suljettu, avaa se uudelleen Home Assistantista samassa selaimessa ja valitse sama versio. USB-asennusohjelma voi jatkaa saman paneelin ja julkaisun tallennetusta etenemiskohdasta, jos tarkistukset onnistuvat. Jos asennusohjelma pysähtyy, noudata näytön ohjeita.

## Asennuksen jälkeen

Sovellus on nyt käynnissä paneelissa. Jos ohitit Wi-Fi-verkkoon liittymisen asennuksen aikana, liitä paneeli verkkoosi valitsemalla paneelin näytöltä **Verkkoasetukset** (tai paneelin oman Asetukset-sovelluksen kautta). Verkkoa tarvitaan sekä ohjattuun käyttöönottoon että yhteyteen Home Assistantiin. Jos paneeli ei näy Home Assistantissa käyttöönoton valmistuttua, avaa **Asetukset**, **Laitteet ja palvelut** ja **Lisää integraatio**. Valitse **Panel Assistant** ja sitten **Lisää verkossa oleva paneeli (Add a panel on your network)** ja anna paneelin osoite. USB-asennusohjelma ei päivitä paneelia, johon sovellus on jo asennettu. Katso silloin [Päivitykset ja palautus](/fi/manage/updates-and-recovery/).
