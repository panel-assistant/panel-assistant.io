---
title: Aloitusopas
description: Tyhjästä Android-seinäpaneelista Home Assistant -kojelaudaksi muutamassa minuutissa. Home Assistant opastaa jokaisessa vaiheessa.
---

Jos olet ottanut käyttöön seinäpaneelin tai kioskilaitteen aiemmin, muistat ehkä, miten se sujui. Sovelluksia piti asentaa sovelluskaupan ohi, sopivaa selainmoottoria etsiä ja asetuksia arvailla. Seuraavasta uudelleenkäynnistyksestä ei voinut olla varma. Panel Assistantin käyttöönotto voi yllättää iloisesti. Valmista voi tulla muutamassa minuutissa, eikä seinällä olevan paneelin takia tarvitse nousta tuolista. No, ehkä kerran ;-)

<span lang="en">The hard part of any panel is the first hour. Panel Assistant does that hour for you, from inside Home Assistant. If the panel is already on your network, give the integration its address and it does the rest. If it is still in the box, plug it into your laptop with a USB cable and install straight from your browser, before it ever goes on the wall. If the panel asks you to authorise debugging, accept the prompt on its screen, then watch the installation through.</span>

## 1. Asenna integraatio

Asenna Panel Assistant Home Assistantin **versiossa 2026.11 tai uudemmassa** valitsemalla **Asetukset** ja sitten **Markkinapaikka** (Marketplace). Vanhemmissa tuetuissa versioissa **2026.8.3–2026.10** tee asennus HACSissa ja käynnistä Home Assistant uudelleen. Markkinapaikka voi tarjota käyttöönottoa heti. Jos se pyytää käynnistämään Home Assistantin uudelleen, tee se ensin. Tämä on ainoa käsin tehtävä asennus. Oppaassa [Asenna integraatio](/fi/home-assistant/custom-integration/) käsitellään molemmat asennustavat ja päivitykset.

## 2. Ota virheenkorjaus käyttöön paneelissa

Avaa paneelin kehittäjäasetukset. Useimmissa paneeleissa avataan **Asetukset** (Settings) ja **Tietoja** (About) ja napautetaan **Koontiversio**-kohtaa (Build number) seitsemän kertaa. Ota sitten käyttöön **USB-virheenkorjaus** (USB debugging) kaapeliasennusta varten tai **ADB verkossa TCP-portissa 5555** verkkoasennusta varten. Kaikissa paneeleissa ei ole asetusta ADB:n verkkokäyttöön. [Laitesivuilla](/fi/hardware/) luetellaan tunnetut tavat ja kerrotaan, jos ensimmäistä yhteyden muodostamista ei ole varmistettu. Jos verkkoyhteys ei onnistu, käytä USB:tä, kun mallisi USB-virheenkorjaus ja tiedonsiirtoa tukeva USB-portti on varmistettu. Katso tarkemmat ohjeet sivulta [Valmistele paneeli](/fi/install/prepare-a-panel/).

## 3. Lisää paneeli

Avaa Home Assistantissa **Asetukset**, **Laitteet ja palvelut** (Devices and services) ja **Lisää integraatio** (Add integration). Valitse **Panel Assistant**. Valitse sitten paneelin yhteystapa.

### Paneeli on liitetty tietokoneeseen

Uuden paneelin voi ottaa käyttöön ennen seinälle kiinnittämistä. Liitä paneeli tietokoneeseen USB-kaapelilla ja tee asennus suoraan selaimessa. Tarvitset Chromen tai Edgen. Valitse **Asenna USB-yhteydellä tällä tietokoneella** (Install using USB on this computer) ja **Avaa USB-asennusohjelma** (Open the USB installer). Säilytä suositeltu versio ja paina **Jatka** (Continue). Asennusohjelma avautuu uuteen ikkunaan. Paneeli tarvitsee Wi-Fi-yhteyden käyttöönoton viimeistelyyn. Liitä paneeli verkkoon sen omasta Asetukset-sovelluksesta ennen asennusta tai sen jälkeen.

<div class="pa-steps" role="region" aria-label="USB-asennus vaihe vaiheelta" tabindex="0">
<figure>
<figcaption><span>1</span> Valitse Asenna USB-yhteydellä (Install using USB)</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Home Assistantin Ota paneeli käyttöön -vaihe (Set up a panel) tarjoaa vaihtoehdot Lisää verkossa oleva paneeli (Add a panel on your network) ja Asenna USB-yhteydellä tällä tietokoneella (Install using USB on this computer).">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Home Assistantin Ota paneeli käyttöön -vaihe (Set up a panel) tarjoaa vaihtoehdot Lisää verkossa oleva paneeli (Add a panel on your network) ja Asenna USB-yhteydellä tällä tietokoneella (Install using USB on this computer).">
</figure>
<figure>
<figcaption><span>2</span> Liitä paneeli, paina Etsi paneelini (Find my panel) ja valitse paneeli selaimen luettelosta.</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="USB-asennusohjelma pyytää liittämään paneelin ja painamaan Etsi paneelini (Find my panel).">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="USB-asennusohjelma pyytää liittämään paneelin ja painamaan Etsi paneelini (Find my panel).">
</figure>
<figure>
<figcaption><span>3</span> Salli virheenkorjaus paneelissa pyydettäessä.</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="USB-asennusohjelma odottaa, että napautat paneelin näytöllä Salli (Allow).">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="USB-asennusohjelma odottaa, että napautat paneelin näytöllä Salli (Allow).">
</figure>
<figure>
<figcaption><span>4</span> Paina Asenna (Install).</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="USB-asennusohjelma on valmis asentamaan. Siinä näkyy yksi painike, Asenna (Install).">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="USB-asennusohjelma on valmis asentamaan. Siinä näkyy yksi painike, Asenna (Install).">
</figure>
<figure>
<figcaption><span>5</span> Seuraa asennuksen etenemistä.</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-progress-dark.png" width="520" height="309" alt="USB-asennusohjelman edistymispalkki sovelluksen asentuessa.">
<img class="dark:sl-hidden" src="/screenshots/usb-progress-light.png" width="520" height="309" alt="USB-asennusohjelman edistymispalkki sovelluksen asentuessa.">
</figure>
<figure>
<figcaption><span>6</span> Valmis</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="USB-asennusohjelma vahvistaa asennuksen valmistuneen ja avaa paneelin käyttöönoton.">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="USB-asennusohjelma vahvistaa asennuksen valmistuneen ja avaa paneelin käyttöönoton.">
</figure>
</div>

### Paneeli on verkossa

<span lang="en">If the panel is already on the wall, all Home Assistant needs is its address.</span>

<div class="pa-steps" role="region" aria-label="Verkossa olevan paneelin lisääminen vaihe vaiheelta" tabindex="0">
<figure>
<figcaption><span>1</span> Valitse Lisää verkossa oleva paneeli (Add a panel on your network).</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Home Assistantin Ota paneeli käyttöön -vaihe (Set up a panel) tarjoaa vaihtoehdot Lisää verkossa oleva paneeli (Add a panel on your network) ja Asenna USB-yhteydellä tällä tietokoneella (Install using USB on this computer).">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Home Assistantin Ota paneeli käyttöön -vaihe (Set up a panel) tarjoaa vaihtoehdot Lisää verkossa oleva paneeli (Add a panel on your network) ja Asenna USB-yhteydellä tällä tietokoneella (Install using USB on this computer).">
</figure>
<figure>
<figcaption><span>2</span> Anna paneelin osoite.</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="Lisää paneeli -vaihe (Add a panel), jossa on annettu paneelin IP-osoite.">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="Lisää paneeli -vaihe (Add a panel), jossa on annettu paneelin IP-osoite.">
</figure>
<figure>
<figcaption><span>3</span> Valitse versio, jos vaihtoehtoja on useita.</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="Valitse versio -vaihe (Choose a version), jossa suositeltu julkaisu on luettelon ensimmäisenä.">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="Valitse versio -vaihe (Choose a version), jossa suositeltu julkaisu on luettelon ensimmäisenä.">
</figure>
<figure>
<figcaption><span>4</span> Salli virheenkorjaus paneelissa, jos paneeli pyytää lupaa.</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant odottaa, että valitset paneelissa Salli aina tältä tietokoneelta (Always allow from this computer) ja napautat Salli (Allow). Se jatkaa automaattisesti.">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant odottaa, että valitset paneelissa Salli aina tältä tietokoneelta (Always allow from this computer) ja napautat Salli (Allow). Se jatkaa automaattisesti.">
</figure>
</div>

Jos paneeli pyytää lupaa virheenkorjaukseen, valitse paneelissa **Salli aina tältä tietokoneelta** (Always allow from this computer) ja napauta **Salli** (Allow). Home Assistant jatkaa automaattisesti. Vahvista sitten asennus.

Kumpikin asennusohjelma tarkistaa, mitä paneelissa jo on. Uudessa asennuksessa asennusohjelma asentaa valitun julkaisun, käynnistää sovelluksen ja tarkistaa, että se vastaa. Verkkoasennusohjelma voi yhdistää paneelin, jossa sovellus on jo käynnissä, asentamatta sitä uudelleen. Kun sovellus tunnistaa mallin, se voi ladata sille sopivan laitteistoprofiilin. Katso [Lisää paneeli](/fi/install/installing-ha-paneld/).

## 4. Viimeistele paneelin ohjattu käyttöönotto

Jos paneeli pitää vielä ottaa käyttöön, viimeistele käyttöönotto paneelin näytöllä tai avaa paneelin käyttöönottosivu selaimessa, joka on samassa verkossa kuin paneeli. Verkkoasennuksen jälkeen Home Assistant tarjoaa käyttöönottolinkin ja jatkaa yleensä, kun paneeli ilmoittaa käyttöönoton valmistuneen. Jos Home Assistant pyytää tarkistamaan uudelleen, valitse siinä **Lähetä (Submit)** käyttöönoton valmistuttua. Noudata USB-asennuksen jälkeen asennusohjelman ikkunan käyttöönotto-ohjeita.

Ohjattu käyttöönotto pyytää paneelin nimeä, ohjaa paneelin kirjautumisen Home Assistantiin ja kysyy, mikä kojelauta näytetään ja missä huoneessa paneeli sijaitsee. Paneeli käyttää sitä Home Assistant -tiliä, jolla kirjaudut. Jos selaimesi on jo kirjautunut tilillesi, paneeli voi käyttää sitä. Jos haluat paneelin käyttävän omaa tiliään, kirjaudu sillä. Kun entiteettisuodatus on käytössä, paneeli lataa vain valitun kojelaudan käyttämät entiteetit. Se pitää paneelin nopeana. Katso [Yhdistä paneeli](/fi/home-assistant/connect-a-panel/).

Käyttöönotto voi valmistua, vaikka paneelin selainmoottori olisi liian vanha näyttämään ajantasaista Home Assistant -kojelautaa sisäisellä hahmontimella. Ohjattu käyttöönotto varoittaa, jos asia vaatii huomiota. Noudata [WebView-opasta](/fi/hardware/guides/update-the-webview/) ennen kuin luotat kojelaudan toimintaan. Pelkkä käyttöönoton valmistuminen ei vahvista, että kojelauta latautuu.

<div class="pa-steps pa-steps--panel" role="region" aria-label="Paneelin ohjattu käyttöönotto vaihe vaiheelta" tabindex="0">
<figure>
<figcaption><span>1</span> Nimeä paneeli.</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="702" alt="Vaihe Nimeä paneeli (Name this panel), jossa näkyvät Paneelin tunniste (Panel ID) ja Näyttönimi (Friendly Name) -kentät sekä esimerkkejä entiteettitunnuksista">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="702" alt="Vaihe Nimeä paneeli (Name this panel), jossa näkyvät Paneelin tunniste (Panel ID) ja Näyttönimi (Friendly Name) -kentät sekä esimerkkejä entiteettitunnuksista">
</figure>
<figure>
<figcaption><span>2</span> Kirjaudu Home Assistant -palveluun.</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="Ohjattu käyttöönotto tarjoaa kirjautumisen tässä selaimessa tai paneelissa sillä Home Assistant -tilillä, jolla paneelin kuuluu yhdistyä.">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="Ohjattu käyttöönotto tarjoaa kirjautumisen tässä selaimessa tai paneelissa sillä Home Assistant -tilillä, jolla paneelin kuuluu yhdistyä.">
</figure>
<figure>
<figcaption><span>3</span> Valitse kojelauta ja huone.</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="Ohjattu käyttöönotto, jossa paneelille on valittu kojelauta ja Home Assistant -huone.">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="Ohjattu käyttöönotto, jossa paneelille on valittu kojelauta ja Home Assistant -huone.">
</figure>
<figure>
<figcaption><span>4</span> Ota entiteettisuodatus käyttöön, jos sitä ehdotetaan.</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="Ohjattu käyttöönotto suosittelee paneelille entiteettisuodatusta ja näyttää Home Assistantin entiteettien määrän.">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="Ohjattu käyttöönotto suosittelee paneelille entiteettisuodatusta ja näyttää Home Assistantin entiteettien määrän.">
</figure>
<figure>
<figcaption><span>5</span> Melkein valmista</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-almost-there-dark.png" width="524" height="339" alt="Ohjattu käyttöönotto odottaa, kun paneeli luo suodatetun entiteettijoukon ja lataa kojelaudan.">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-almost-there-light.png" width="524" height="339" alt="Ohjattu käyttöönotto odottaa, kun paneeli luo suodatetun entiteettijoukon ja lataa kojelaudan.">
</figure>
<figure>
<figcaption><span>6</span> Kaikki valmista</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="Ohjattu käyttöönotto vahvistaa, että paneeli on valmis ja näyttää kojelaudan.">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="Ohjattu käyttöönotto vahvistaa, että paneeli on valmis ja näyttää kojelaudan.">
</figure>
</div>

## Mitä tarvitset

- Home Assistant 2026.8.3 tai uudempi. Käytä sisäistä Markkinapaikkaa (Marketplace) versiossa 2026.11 tai uudemmassa ja HACSia vanhemmissa tuetuissa versioissa.
- ARM-seinäpaneeli, jossa on Android 8.0 tai uudempi ja mahdollisuus virheenkorjaukseen. [Paneeliopas](/fi/install/supported-panels/) kertoo laiteohjelmiston vaatimukset ja saatavilla olevat todisteet kullekin mallille.
- USB-asennukseen Chromium-pohjainen selain, kuten Chrome tai Edge.

## Tarkemmat ohjeet

**Ylläpito**-osion sivuilla kerrotaan tarkemmin paneelisovelluksen ominaisuuksista. Viitetiedoissa käsitellään [APIa](/fi/reference/api/), [laitteistoprofiileja](/fi/reference/profiles/) ja [turvallisuusmallia](/fi/reference/security/). [Laitesivut](/fi/hardware/) kattavat kaikki tuetut paneelit.
