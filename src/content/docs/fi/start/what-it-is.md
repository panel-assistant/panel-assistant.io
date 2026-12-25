---
title: Toimintaperiaate
description: Mitä Panel Assistant tuo paneeliin ja mikä jää Home Assistantiin.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Panel Assistant koostuu kahdesta osasta. Home Assistantissa toimii integraatio ja jokaisessa paneelissa sovellus. Integraatio asentaa sovelluksen puolestasi. Aloita seuraamalla [aloitusohjeita](/fi/start/getting-started/).

<a id="in-home-assistant-the-integration"></a>

## Integraatio Home Assistantissa

Jos käytössäsi on Home Assistant 2026.11 tai uudempi, asenna integraatio Marketplacesta. Versioissa 2026.8.3–2026.10 [käytä HACSia](/fi/home-assistant/custom-integration/).

Anna integraatiolle uuden paneelin verkko-osoite tai liitä paneeli kannettavaan tietokoneeseesi. Integraatio tarkistaa paneelin, asentaa sovelluksen, käynnistää sen ja luo sitten laitteen.

Jos sovellus on jo käynnissä paneelissa, integraatio lisää paneelin asentamatta sovellusta uudelleen.

Kukin paneeli näkyy laitteena, jolla on omat tila- ja diagnostiikkatiedot. Ylläpitäjät voivat myös avata paneelin oman verkkokäyttöliittymän Panel Assistantin sivupalkista.

<a id="on-the-panel-the-app"></a>

## Sovellus paneelissa

- **Näyttää nykyisen Home Assistant -kojelautasi.** Käyttöönotto saattaa tarjota mahdollisuuden suodattaa entiteettejä. Silloin sovellus pyytää vain kojelaudan käyttämät entiteetit. Edullisessa paneelissa juuri tämä ratkaisee pitkälti, toimiiko kojelauta sujuvasti vai takkuileeko se.
- **Ohjaa paneelin laitteistoa.** Mallisi näyttö, LED-valot, painikkeet, releet ja anturit näkyvät Home Assistantissa entiteetteinä. Jos jokin toiminto puuttuu, se jätetään pois tai merkitään poissa käytöstä olevaksi ja kerrotaan syy.
- **Hallitsee aloitusnäyttöä.** Sovellus korvaa valmistajan aloitusnäytön, jonka [asennuksen poisto](/fi/manage/removal-risks/#what-removal-does) yrittää palauttaa. Sovellus tuo painikkeettoman paneelin näytölle navigointitoiminnot ja tarjoaa tilasivun lähiverkossasi.
- **Palautuu itsestään**, kun jokin menee vikaan.

Joillakin malleilla on oma [laitteistoprofiili](/fi/reference/profiles/). Se on pelkkää tekstiä sisältävä tiedosto, jota voit muokata selaimessa.

Jos [yhteensopivalle paneelille](/fi/install/supported-panels/#what-a-panel-needs) ei ole omaa profiilia, se käynnistyy Generic-profiililla. Se kattaa kojelaudan, kirkkauden, äänen, navigoinnin ja Androidin vakioanturit, kuten valo- ja lähestymisanturit. LED-valot, painikkeet ja releet tarvitsevat mallikohtaisen profiilin, jonka voit [pyytää tai kirjoittaa itse](/fi/install/supported-panels/#every-other-android-panel).

Joillakin tämän sivuston sivuilla sovelluksesta käytetään nimeä ha-paneld. Kyseessä on sama sovellus, joten mitään ylimääräistä ei tarvitse asentaa.

<a id="where-the-pieces-live"></a>

## Mistä osat löytyvät

[Integraatio](https://github.com/panel-assistant/ha-integration) ja [sovellus](https://github.com/panel-assistant/android) ovat maksuttomia ja niiden lähdekoodi on avoin. Kumpikaan ei sisällä laitevalmistajien koodia.

<a id="what-it-is-not"></a>

## Käyttötarkoitus ja rajat

Panel Assistant on tarkoitettu verkkovirralla toimiville seinäpaneeleille, jotka on varattu tähän käyttöön. Se toimii myös tableteissa ja puhelimissa, mutta sitä ei ole suunniteltu niille. Panel Assistant näyttää nykyiset kojelautasi eikä luo uusia.

Panel Assistant ei ole vielä valmis, ja laitteistotuki vaihtelee malleittain. Tarkista oman mallisi tuki sivulta [Onko paneelini tuettu?](/fi/install/supported-panels/)
