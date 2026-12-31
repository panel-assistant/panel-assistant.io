---
title: Aloitusopas
description: Saat Home Assistant -kojelaudan tyhjälle Android-seinäpaneelille muutamassa minuutissa. Home Assistant opastaa jokaisessa vaiheessa.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Tarvitset Home Assistantin version 2026.8.3 tai uudemman sekä ARM-seinäpaneelin, jossa on Android 8.0 tai uudempi ja mahdollisuus virheenkorjaukseen. Tarkista ensin mallisi tiedot [paneelioppaasta](/fi/install/supported-panels/).

<a id="1-install-the-integration"></a>

## 1. Asenna integraatio

- **2026.11 tai uudempi:** avaa **Asetukset** ja sitten **Markkinapaikka** ja asenna Panel Assistant. Käynnistä Home Assistant uudelleen, jos sitä pyydetään.
- **2026.8.3–2026.10:** [asenna integraatio HACSin kautta](/fi/home-assistant/custom-integration/) ja käynnistä sitten Home Assistant uudelleen.

<a id="2-switch-on-debugging"></a>

## 2. Ota virheenkorjaus käyttöön

1. Useimmissa paneeleissa voit avata **Asetukset**, valita **Tietoja** ja napauttaa kohtaa **Koontiversion numero** seitsemän kertaa.
2. Avaa **Asetuksista** **Kehittäjäasetukset**.
3. Ota USB-asennusta varten käyttöön **USB-virheenkorjaus**. Ota verkkoasennusta varten sen sijaan käyttöön **ADB verkossa TCP-portissa 5555**.
4. Jos sinulla on uusi Sonoff NSPanel Pro, avaa paneelin sisäänrakennettu eWeLink-sovellus vähintään kerran ennen asennusta.

Kaikissa paneeleissa ei ole asetusta ADB:n verkkokäyttöön. Tarkista mallisi [laitesivulta](/fi/hardware/), miten voit ottaa sen käyttöön muulla tavalla. Jos verkkoyhteyttä ei ole käytettävissä, käytä USB:tä vasta, kun olet varmistanut, että mallisi tukee USB-virheenkorjausta ja siinä on tiedonsiirtoon sopiva USB-portti. Katso [Valmistele paneeli](/fi/install/prepare-a-panel/).

<a id="3-add-the-panel"></a>

## 3. Lisää paneeli

Avaa Home Assistantissa **Asetukset**, **Laitteet ja palvelut** ja **Lisää integraatio**. Valitse **Panel Assistant**.

<a id="over-usb"></a>

### USB-yhteydellä

Uuden paneelin voi ottaa käyttöön ennen seinälle kiinnittämistä. Jos paneeli on kytketty kiinteästi sähköverkkoon, katkaise virta johdonsuojakatkaisimesta ennen kuin irrotat paneelin seinästä. Pidä virta katkaistuna niin kauan kuin paneeli on liitettynä tietokoneeseen.

Tarvitset tietokoneen, jossa on Chrome, Edge tai muu Chromium-pohjainen selain, sekä tiedonsiirtoon sopivan USB-kaapelin. Sonoff NSPanel Pro 120P -mallissa USB-asennus voi poistaa paneelin sovellukset ja asetukset, joten [kokeile ensin verkkoasennusta](/fi/hardware/panels/sonoff/#gaining-adb-and-root-access).

Liitä paneeli Wi-Fi-verkkoon sen Asetukset-sovelluksessa ennen asennusta tai sen jälkeen. Katso ohjeet sivulta [Asenna USB-yhteydellä](/fi/install/install-over-usb/).

Valitse **Asenna USB-yhteydellä tällä tietokoneella** ja sitten **Avaa USB-asennusohjelma**. Pidä suositeltu versio valittuna ja paina **Jatka**.

<div class="pa-steps" role="region" aria-label="USB-asennus vaihe vaiheelta" tabindex="0">
<figure>
<figcaption><span>1</span> Valitse Asenna USB-yhteydellä</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Home Assistantin Ota paneeli käyttöön -vaihe tarjoaa vaihtoehdot Lisää verkossa oleva paneeli ja Asenna USB-yhteydellä tällä tietokoneella.">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Home Assistantin Ota paneeli käyttöön -vaihe tarjoaa vaihtoehdot Lisää verkossa oleva paneeli ja Asenna USB-yhteydellä tällä tietokoneella.">
</figure>
<figure>
<figcaption><span>2</span> Liitä paneeli, paina Etsi paneelini ja valitse paneeli selaimen luettelosta.</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="USB-asennusohjelma pyytää liittämään paneelin ja painamaan Etsi paneelini.">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="USB-asennusohjelma pyytää liittämään paneelin ja painamaan Etsi paneelini.">
</figure>
<figure>
<figcaption><span>3</span> Salli virheenkorjaus paneelissa pyydettäessä.</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="USB-asennusohjelma odottaa, että napautat paneelin näytöllä Salli.">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="USB-asennusohjelma odottaa, että napautat paneelin näytöllä Salli.">
</figure>
<figure>
<figcaption><span>4</span> Paina Asenna.</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="USB-asennusohjelma on valmis asentamaan. Siinä näkyy yksi painike, Asenna.">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="USB-asennusohjelma on valmis asentamaan. Siinä näkyy yksi painike, Asenna.">
</figure>
<figure>
<figcaption><span>5</span> Valmis</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="USB-asennusohjelma vahvistaa asennuksen valmistuneen ja avaa paneelin käyttöönoton.">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="USB-asennusohjelma vahvistaa asennuksen valmistuneen ja avaa paneelin käyttöönoton.">
</figure>
</div>

<a id="on-your-network"></a>

### Verkon kautta

Käytä tätä tapaa, jos paneeli on jo seinällä. Liitä paneeli verkkoosi sen Asetukset-sovelluksessa. Tarkista paneelin osoite samasta paikasta, jos se näkyy siellä, tai reitittimen yhdistettyjen laitteiden luettelosta.

<div class="pa-steps" role="region" aria-label="Verkossa olevan paneelin lisääminen vaihe vaiheelta" tabindex="0">
<figure>
<figcaption><span>1</span> Valitse Lisää verkossa oleva paneeli.</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="Home Assistantin Ota paneeli käyttöön -vaihe tarjoaa vaihtoehdot Lisää verkossa oleva paneeli ja Asenna USB-yhteydellä tällä tietokoneella.">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="Home Assistantin Ota paneeli käyttöön -vaihe tarjoaa vaihtoehdot Lisää verkossa oleva paneeli ja Asenna USB-yhteydellä tällä tietokoneella.">
</figure>
<figure>
<figcaption><span>2</span> Anna paneelin osoite.</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="Lisää paneeli -vaihe, jossa on annettu paneelin IP-osoite.">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="Lisää paneeli -vaihe, jossa on annettu paneelin IP-osoite.">
</figure>
<figure>
<figcaption><span>3</span> Valitse versio pyydettäessä.</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="Valitse versio -vaihe, jossa uusin versio on luettelon ensimmäisenä.">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="Valitse versio -vaihe, jossa uusin versio on luettelon ensimmäisenä.">
</figure>
<figure>
<figcaption><span>4</span> Salli virheenkorjaus paneelissa, jos paneeli pyytää lupaa.</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant odottaa, että valitset paneelissa Salli aina tältä tietokoneelta ja napautat Salli. Se jatkaa automaattisesti.">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant odottaa, että valitset paneelissa Salli aina tältä tietokoneelta ja napautat Salli. Se jatkaa automaattisesti.">
</figure>
</div>

Jos paneeli pyytää lupaa virheenkorjaukseen, valitse paneelissa **Salli aina tältä tietokoneelta** ja napauta **Salli**. Vahvista sitten asennus.

<a id="4-finish-the-setup-wizard"></a>

## 4. Viimeistele paneelin ohjattu käyttöönotto

Viimeistele käyttöönotto verkkoasennuksen jälkeen paneelissa tai avaa Home Assistantin tarjoama käyttöönottolinkki. Avaa linkki selaimessa, joka on samassa verkossa kuin paneeli. Jos Home Assistant pyytää tarkistamaan uudelleen, viimeistele käyttöönotto ja valitse sitten Home Assistantissa **Lähetä**.

Noudata USB-asennuksen jälkeen asennusohjelman ikkunassa näkyviä ohjeita.

Paneeli käyttää sitä Home Assistant -tiliä, jolla kirjaudut. Jos olet kirjautunut selaimessa omalle tilillesi, paneeli voi käyttää samaa tiliä. Jos haluat paneelin käyttävän omaa tiliään, kirjaudu sillä.

<div class="pa-steps pa-steps--panel" role="region" aria-label="Paneelin ohjattu käyttöönotto vaihe vaiheelta" tabindex="0">
<figure>
<figcaption><span>1</span> Nimeä paneeli.</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="662" alt="Nimeä paneeli -vaihe, jossa näkyvät kentät Paneelin tunniste ja Näyttönimi sekä esimerkkejä entiteettitunnuksista.">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="662" alt="Nimeä paneeli -vaihe, jossa näkyvät kentät Paneelin tunniste ja Näyttönimi sekä esimerkkejä entiteettitunnuksista.">
</figure>
<figure>
<figcaption><span>2</span> Kirjaudu Home Assistantiin.</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="Ohjattu käyttöönotto tarjoaa mahdollisuuden kirjautua tässä selaimessa tai paneelissa sillä Home Assistant -tilillä, jota paneelin on tarkoitus käyttää.">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="Ohjattu käyttöönotto tarjoaa mahdollisuuden kirjautua tässä selaimessa tai paneelissa sillä Home Assistant -tilillä, jota paneelin on tarkoitus käyttää.">
</figure>
<figure>
<figcaption><span>3</span> Valitse kojelauta ja alue.</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="Ohjattu käyttöönotto, jossa paneelille on valittu kojelauta ja Home Assistantin alue.">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="Ohjattu käyttöönotto, jossa paneelille on valittu kojelauta ja Home Assistantin alue.">
</figure>
<figure>
<figcaption><span>4</span> Ota entiteettisuodatus käyttöön pyydettäessä.</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="Ohjattu käyttöönotto suosittelee paneelille entiteettisuodatusta ja näyttää Home Assistantin entiteettien määrän.">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="Ohjattu käyttöönotto suosittelee paneelille entiteettisuodatusta ja näyttää Home Assistantin entiteettien määrän.">
</figure>
<figure>
<figcaption><span>5</span> Kaikki valmista</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="Ohjattu käyttöönotto vahvistaa, että paneeli on valmis, ja näyttää kojelaudan.">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="Ohjattu käyttöönotto vahvistaa, että paneeli on valmis, ja näyttää kojelaudan.">
</figure>
</div>

Jos ohjattu käyttöönotto varoittaa paneelin selainmoottorista, noudata [WebView-oppaan](/fi/hardware/guides/update-the-webview/) ohjeita. Voit viimeistellä ohjatun käyttöönoton, mutta Home Assistant odottaa, kunnes paneeli pystyy näyttämään kojelautasi.
