---
title: Toimintaperiaate
description: Mitä Panel Assistant tuo paneeliin, mikä jää Home Assistantiin ja miksi koko ohjelmisto voi olla avointa lähdekoodia.
---

Panel Assistant koostuu kahdesta osasta. Näet ja käytät ensimmäistä Home Assistantissa. Toinen toimii jokaisessa paneelissa ja saa paneelin reagoimaan nopeasti.

<a id="in-home-assistant-the-integration"></a>

## Integraatio Home Assistantissa

Integraatio asennetaan Markkinapaikalta (Marketplace). Paneelit lisätään integraatioon, ja kukin paneeli näkyy laitteena, jolla on omat tila- ja diagnostiikkatiedot. Ylläpitäjä voi valita paneelin sivupalkin Panel Assistant -kohdasta ja käyttää paneelin omaa verkkokäyttöliittymää Home Assistantissa.

Integraatio toimii myös asennusohjelmana. Anna uuden paneelin osoite tai liitä paneeli kannettavaan tietokoneeseen. Asennusohjelma tarkistaa, mitä paneelissa jo on, asentaa paneelisovelluksen, käynnistää sen ja luo laitteen vasta sen jälkeen. <span lang="en">If a panel is already running the app, it adopts it instead.</span>

<a id="on-the-panel-the-app"></a>

## Sovellus paneelissa

Seinäpaneeli on pieni Android-tietokone. Useimmat paneelit tuntuvat hitailta niiden mukana tulleen ohjelmiston takia. Panel Assistant korvaa olennaisen osan siitä omalla sovelluksellaan, jolla on kolme tehtävää.

- **Näyttää kojelautasi.** Sovellus lataa itse nykyisen Home Assistant -kojelautasi. Kun entiteettisuodatus on käytössä, sovellus oppii, mitä entiteettejä kojelauta käyttää, ja pyytää Home Assistantilta vain ne. Edullisessa paneelissa juuri tämä ratkaisee pitkälti, toimiiko kojelauta sujuvasti vai takkuileeko se.
- **Ohjaa paneelin laitteistoa.** Sovellus ohjaa suoraan näyttöä, näytön kirkkautta ja lepotilaa, LED-valoja, painikkeita, releitä, lähestymis- ja valoantureita sekä mallin muuta laitteistoa. Nämä toiminnot näkyvät entiteetteinä paneelin omalla laitteella Home Assistantissa. Jokaisen mallin kuvaus on pelkkää tekstiä sisältävä laitteistoprofiili, jota voit lukea, muokata ja validoida paneelissa selaimella ilman kehittäjätyökaluja. Jos projekti ei vielä tunne yhteensopivaa ARM-pohjaista Android-paneelia, se käynnistyy varovaisella Generic-profiililla. Se tarjoaa Android-laitteen yleiset kojelauta-, anturi-, kirkkaus-, ääni- ja navigointitoiminnot. Muut toiminnot tulevat käyttöön, kun profiilia täydennetään. Paneeli tarkistaa käytön aikana jokaisen profiilissa määritellyn toiminnon ennen sen käyttämistä. Jos jokin toiminto puuttuu, se näkyy lukittuna ja syy kerrotaan. Jos paneeli ei käynnisty profiililla, se palaa viimeksi toimineeseen profiiliin.
- **Toimii kuin kodinkone.** Sovellus korvaa valmistajan käynnistyssovelluksen, tuo napittoman paneelin näytölle navigointitoiminnot ja tarjoaa lähiverkossasi oman tilasivun ja <span lang="en">recovers on its own when something goes wrong, so a panel can be fitted once and left alone.</span>

Sovelluksen nimi on ha-paneld. Nimi juontaa juurensa siihen, että sovellus oli aluksi muiden kojelautaohjelmistojen taustalla toimiva apuohjelma. Sittemmin siitä on kasvanut koko paneelissa toimiva osa tuotteesta. Nimi tulee vastaan viiteohjeissa ja paneelin omalla tilasivulla. Se on hyvä tunnistaa, mutta sinun ei tarvitse kirjoittaa tai edes ajatella sitä, kun käytät Panel Assistantia.

<a id="why-it-can-be-open-source"></a>

## Miksi lähdekoodi voi olla avointa

Useimmat paneelivalmistajat toteuttavat laitteistotuen suljetuilla kirjastoilla, jotka on tarkoitettu vain niiden omien sovellusten käyttöön. ha-paneld ei käytä näitä kirjastoja. Se ohjaa paneelin laitteistoa suoraan mallikohtaisten profiiliensa avulla. Profiilit ovat vaatineet paljon työtä ja mahdollistavat koko projektin laitteistotuen. Koska ohjelmistossa ei ole valmistajien koodia, koko ohjelmisto voidaan tarjota maksutta avoimena lähdekoodina sallivilla lisensseillä ja paneelin merkistä riippumatta.

Samasta syystä projekti tarvitsee eniten apua juuri laitteistotuessa. Jokainen paneelista saatu raportti auttaa parantamaan seuraavaa profiilia riippumatta siitä, toimiko paneeli vai ei. Nykyisen tukitilanteen näet sivulta [Valitse paneeli](/fi/install/supported-panels/).

<a id="where-the-pieces-live"></a>

## Mistä osat löytyvät

| Osa                 | Tehtävä                                                                                                              | Sijainti                                                                            |
| ------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Panel Assistant     | Home Assistant -integraatio, johon kuuluvat asennusohjelma, laitteet <span lang="en">and the all-panels page.</span> | [panel-assistant/ha-integration](https://github.com/panel-assistant/ha-integration) |
| ha-paneld           | Paneelisovellus, joka hoitaa kojelaudan, laitteiston ohjauksen, käynnistyssovelluksen ja tilasivun.                  | [panel-assistant/android](https://github.com/panel-assistant/android)               |
| Laitteistoprofiilit | Mallikohtaiset kuvaukset kertovat sovellukselle, mitä paneelissa on ja miten laitteistoa ohjataan.                   | [Laitteiston viitetiedot](/fi/hardware/)                                            |
| Viiteohjeet         | Tarkat tiedot rajapinnasta, laitteistoprofiileista ja tietoturvamallista.                                            | [Viitetiedot](/fi/reference/api/)                                                   |

<a id="what-it-is-not"></a>

## Käyttötarkoitus ja rajat

Panel Assistant on tehty siihen käyttöön varatuille seinäpaneeleille. Se toimii myös tableteissa ja puhelimissa, mutta akkulaitekin tarvitsee virtajohdon. Lähtökohtana on verkkovirralla toimiva paneeli, joka otetaan käyttöön kerran ja toimii sen jälkeen ilman jatkuvaa huolenpitoa. Panel Assistant näyttää nykyiset kojelautasi eikä tarjoa työkalua niiden rakentamiseen. Kehitys jatkuu. Tavoitteena on tukea kaikenlaisia laitteistoja ja hallita jokaista paneelia ilman käsin tehtävää työtä.
