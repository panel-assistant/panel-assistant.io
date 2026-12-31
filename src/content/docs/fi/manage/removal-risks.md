---
title: Ennen ha-paneldin poistamista
description: Mitä tapahtuu, kun poistat ha-paneldin, millä paneeleilla ja laiteohjelmistoversioilla pääsy Androidin asetuksiin voi estyä ja mitä kannattaa tarkistaa ensin.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Onko paneeli lakannut toimimasta? Tähän poistotapaan tarvitaan toimiva paneeli. Katso [Rikkoutuneen paneelin vaihtaminen](/fi/manage/replace-a-panel/) ennen kuin poistat paneelin tietueen.

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Paneelisi:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

:::caution
Joissakin paneeleissa aloitusnäytöstä ei poistamisen jälkeen enää pääse Androidin asetuksiin eikä voi ottaa verkkovirheenkorjausta uudelleen käyttöön. Uudelleenasennus voi silloin vaatia palautusmenetelmän, kuten valmistajan tilin tai USB:llä liitetyn tietokoneen.
:::

1. Lue paneeliasi koskeva osio: [Sonoff NSPanel Pro](#sonoff-nspanel-pro), [Shelly Wall Display](#shelly-wall-display), [Tuya TPA10](#tuya-tpa10) tai [muut paneelit](#other-panels).
2. [Lataa varmuuskopio](/fi/manage/install-safety/#backed-up-before-app-updates). Kun poistat ha-paneldin asennuksen, myös sen asetukset poistuvat paneelista.
3. Avaa Home Assistantissa **Asetukset → Laitteet ja palvelut → Panel Assistant** ja valitse paneelin kohdalla **Määrittele**. Valitse **Poista tästä paneelista** (versiossa 0.9 **Poista ha-paneld tästä paneelista**).
4. Lue varoitus ja lähetä sitten lomake.

Kun poisto onnistuu, paneeli poistuu myös Home Assistantista. Jos haluat poistaa myös Panel Assistantin, katso [Integraation poistaminen](#removing-the-integration).

Älä käynnistä paneelia uudelleen poistamisen jälkeen, jos tarvitset vielä virheenkorjausta esimerkiksi uudelleenasennukseen. Paneelin laiteohjelmisto saattaa poistaa virheenkorjauksen käytöstä.

Paneelin laitesivulla on myös **Poista tästä paneelista** -painike. Mikään ei muutu ennen kuin [vahvistat korjauksen](/fi/home-assistant/repairs/#remove-panel-assistant-from-panel) kohdassa **Asetukset → Järjestelmä → Korjaukset**.

Versiossa 1.0.7 korjauksen nimi on **Poista Panel Assistant paneelista &lt;panel&gt;**. Version 1.1 esijulkaisussa sen nimi on **Vahvista Panel Assistantin poistaminen paneelista &lt;panel&gt;**.

Paneelin määritystietueen poistaminen Home Assistantista jättää ha-paneldin asennetuksi. Poista sovellus edellä kuvatulla tavalla ennen kuin poistat tietueen.

Jos olet jo poistanut tietueen, lisää paneeli uudelleen Home Assistantiin ja käytä sitten edellä kuvattua poistovaihtoehtoa.

<a id="find-your-firmware-version"></a>

## Selvitä laiteohjelmiston versio

Valitse Home Assistantissa paneelin laitesivulla **Vieraile**, avaa **Kojelauta** ja etsi kohta _Laiteohjelmisto_. Käytä Sonoffissa tämän kohdan numeroa, esimerkiksi 4.0.12, älä kohdan _Tuoteversio_ numeroa.

Shelly Wall Display -paneelissa _Laiteohjelmisto_ näyttää Shellyn versionumeron paneelisovelluksen versiosta 1.1.0-rc2 lähtien. Vanhemmissa versioissa se ei näytä Shellyn versionumeroa. Avaa X2i:ssä Shellyn omassa Asetukset-sovelluksessa **Asetukset → Yleiset → Tietoja laitteesta** ja katso kohta **Laiteohjelmiston versio**.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

eWeLinkin aloitusnäytöstä ei pääse Androidin asetuksiin. Toimintatapa riippuu [laiteohjelmiston versiosta](/fi/hardware/panels/sonoff/#firmware-quirks-by-version).

**Laiteohjelmisto 4.0.0 tai uudempi**

1. Avaa F-Droid paneelin valikosta ja asenna käynnistyssovellus eli sovellus, joka luettelee paneelin muut sovellukset.
2. Avaa käynnistyssovellus samasta valikosta ja tarkista, että saat sen kautta Androidin asetukset auki. Jos tämä ei onnistu, kokeile toista käynnistyssovellusta ennen ha-paneldin poistamista.

**Laiteohjelmistoa 4.0.0 vanhemmat versiot**

Paneelissa ei ole sovelluskauppaa eikä siitä pääse Androidin asetuksiin.

- **Paneeli on liitetty eWeLinkiin:** päivitä paneeli ennen poistoa eWeLinkissä versioon 4.0.0 tai uudempaan ja noudata sitten yllä olevia ohjeita. Jos poistit ha-paneldin päivittämättä paneelia, ota virheenkorjaus takaisin käyttöön puhelimen eWeLink-sovelluksessa. Napauta paneelin laiteasetuksissa kohtaa _Laitetunnus_, kunnes _Kehittäjätila_ tulee näkyviin, ja ota ADB siinä käyttöön.
- **Paneelia ei ole liitetty tai _Kehittäjätila_ ei tule lainkaan näkyviin:** ainoa vaihtoehto on käynnistää paneeli palautustilaan, kun tietokone on kytketty USB:llä. **Tämä poistaa paneelin sovellukset ja asetukset.** Samalla paneeliin palautuu palautusosion laiteohjelmisto, joka on usein vanhempi versio.

Paneelin liittäminen tiliin jälkikäteen ei välttämättä onnistu. Katso palautusohjeet kohdasta [adb- ja root-oikeuksien hankkiminen](/fi/hardware/panels/sonoff/#gaining-adb-and-root-access).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Shellyn aloitusnäytöstä ei pääse Androidin asetuksiin.

- **X2i:** aiemmissa laiteohjelmistoversioissa kehittäjäasetusten lukituksen sai avattua Shellyn asetussovelluksesta. Erään omistajan mukaan tämä ei enää onnistu versiossa 2.8.4. Katso [Kehittäjätilan avaaminen](/fi/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).
- **Muut Wall Display -mallit:** vastaavaa tapaa ei ole vahvistettu. Pidä poistoa peruuttamattomana, ellet tiedä, kuinka saat virheenkorjauksen takaisin käyttöön.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Kehittäjäasetukset voi avata paneelin asetussovelluksessa napauttamalla versionumeroa seitsemän kertaa. USB-virheenkorjaus toimii diagnostiikkasovelluksen kautta. Katso [adb- ja root-oikeuksien hankkiminen](/fi/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Jos verkkovirheenkorjaus on poistettu käytöstä, sen palauttaminen edellyttää USB-vaiheen toistamista.

</div>

<a id="other-panels"></a>

## Muut paneelit

<div class="removal-make" data-make="other">

Selvitä ennen ha-paneldin poistamista, kuinka saat virheenkorjauksen takaisin käyttöön. Jos tarvitset siihen Androidin asetuksia, varmista, että voit avata ne paneelin omasta aloitusnäytöstä tai toisesta käynnistyssovelluksesta.

</div>

<a id="opening-android-settings-from-ha-paneld"></a>

## Androidin asetusten avaaminen ha-paneldista

Kun ha-paneld on asennettuna, voit avata sen kautta Androidin asetukset, vaikka niihin ei pääsisi valmistajan aloitusnäytöstä. Tämä ei enää onnistu ha-paneldin poistamisen jälkeen.

1. Jos ha-paneldin navigointipalkki on piilossa, tuo se näkyviin pyyhkäisemällä alareunasta ylöspäin.
2. Jos palkkia tai **Käynnistyssovellus**-painiketta ei näy, avaa ha-paneldin omalla sivulla **Määrittele**. Valitse **Navigointipalkin tila** -asetukseksi **Aina käytössä**.
3. Napauta **Käynnistyssovellus**-painiketta, jossa on Android-robotti.
4. Napauta **Asetukset**. Jos jokin muu käynnistyssovellus avautui, etsi asetukset sieltä.

Jos valmistajan aloitusnäyttö avautuu, palauta **Määrittele**-sivulla **Käynnistyssovellus**-asetukseksi automaattinen valinta.

Jos kojelauta palaa näkyviin itsestään, avaa **Määrittele**-sivun lisäasetukset. Poista käytöstä **Lukitse Android kojelautaan** (ennen versiota 0.9.6 **Kioskilukitus**).

Shelly Wall Display -paneelissa tähän tarvitaan ha-paneld 0.9.9 tai uudempi. Toiminta on tarkistettu vain X2i:ssä.

Jos et pääse näin Androidin asetuksiin, älä poista ha-paneldin asennusta käsin.

<a id="what-removal-does"></a>

## Mitä poistaminen tekee

1. Panel Assistant yrittää palauttaa paneelin oman käynnistyssovelluksen ja ottaa uudelleen käyttöön valmistajan sovellukset, jotka se poisti käytöstä.
2. Jos aloitusnäyttö ei ole palannut toisen käynnistyssovelluksen hallintaan, Panel Assistant keskeyttää poiston ennen asennuksen poistamista. Osa valmistajan sovelluksista tai asetuksista on saattanut jo muuttua.
3. Panel Assistant yrittää palauttaa valmistajan asetukset ja näyttöasetukset, joita se muutti asennuksen yhteydessä. Jos asetuksia ei saada palautettua, Panel Assistant voi silti poistaa ha-paneldin.
4. Panel Assistant tarkistaa aloitusnäytön uudelleen ja poistaa sitten ha-paneldin asennuksen.

Versiosta 1.1.0-rc2 lähtien poisto kumoaa myös selainmoottorin päivityksen, jos se asennettiin paneelisovelluksen versiolla 1.1.0-rc2 tai uudemmalla. Muut päivitykset jäävät paneeliin. Paneelin oma laiteohjelmisto voi myöhemmin poistaa verkkovirheenkorjauksen käytöstä, myös uudelleenkäynnistyksen jälkeen.

Jos poisto keskeytyy, noudata virheilmoituksen ohjeita ennen uutta yritystä.

<a id="reinstalling-this-panel"></a>

## Asenna ha-paneld uudelleen tähän paneeliin

1. Ota virheenkorjaus takaisin käyttöön. Katso yllä oleva paneeliasi koskeva osio ja [Valmistele paneeli](/fi/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).
2. Noudata ohjetta [Lisää paneeli](/fi/install/installing-ha-paneld/).
3. [Palauta asetukset](/fi/manage/install-safety/#backed-up-before-app-updates) lataamastasi varmuuskopiosta.

Panel Assistant 1.0 poistaa varmuuskopionsa, kun paneeli poistetaan. Panel Assistant 1.1 säilyttää poistetun paneelin varmuuskopiot 30 päivän ajan.

Versiossa 1.1 ylläpitäjä voi palauttaa varmuuskopion, kun olet lisännyt paneelin uudelleen. Avaa Panel Assistantin sivupalkista **Kaikki paneelit**, **Varmuuskopiot**, **Palauta toisesta paneelista**.

<a id="removing-the-integration"></a>

## Integraation poistaminen

1. Poista ensin ha-paneld kaikista paneeleista. Integraation poistaminen ei poista sovellusta paneeleista.
2. Avaa Panel Assistant 1.1:n sivupalkista **Varmuuskopiot** ja poista varmuuskopiot, joita et halua säilyttää. Kun paneeleita ei enää ole, tämä valinta katoaa sivupalkista uudelleenkäynnistyksen jälkeen.
3. Avaa Home Assistantin versiossa 2026.11 tai uudemmassa Panel Assistant kohdasta **Asetukset**, **Markkinapaikka** ja valitse kolmen pisteen valikosta **Poista asennus**. Avaa vanhemmissa versioissa Panel Assistant HACSissa ja valitse samasta valikosta **Poista**.
4. Käynnistä Home Assistant uudelleen.

Osa asetustiedostoista ja säilyttämäsi varmuuskopiot jäävät Home Assistantin määrityskansioon. Voit poistaa **Panel Assistant** -käyttäjän, jonka versio 1.1 on saattanut luoda.

<script>
  // Panel Assistant links here with the panel's make, model and firmware
  // (make, model, fw). Each is optional; an unrecognised value is ignored.
  (() => {
    const query = new URLSearchParams(location.search);
    const clean = (value) =>
      value && /^[0-9A-Za-z][0-9A-Za-z ._+-]{0,79}$/.test(value) ? value : null;
    const make = clean(query.get('make'));
    const model = clean(query.get('model'));
    const fw = clean(query.get('fw'));
    const lower = (make || '').toLowerCase();
    const key = ['sonoff', 'shelly', 'tuya'].find((name) => lower.includes(name));
    if (!make && !fw) return;
    const box = document.getElementById('removal-this-panel');
    const name = [make, model].filter(Boolean).join(' ') || 'Tuntematon paneeli';
    document.getElementById('removal-this-panel-name').textContent =
      fw ? `${name}, laiteohjelmisto ${fw}` : name;
    let verdict = 'Katso alta paneeliasi koskeva osio.';
    if (key === 'sonoff' && fw && /^\d+(\.\d+)*$/.test(fw)) {
      const major = Number(fw.split('.')[0]);
      verdict =
        major >= 4
          ? 'Tämän laiteohjelmiston valikossa on F-Droid. Ennen kuin poistat ha-paneldin, asenna sieltä käynnistyssovellus ja tarkista, että sillä voi avata Androidin asetukset.'
          : 'Tällä laiteohjelmistoversiolla paneelista ei pääse Androidin asetuksiin. Virheenkorjauksen palauttamiseen tarvitaan puhelimen eWeLink-sovellus ja valmiiksi tiliin liitetty paneeli tai käynnistys palautustilaan tietokoneen avulla. Palautustilaan käynnistäminen tyhjentää paneelin. Jos paneeli on liitetty tiliin, päivitä se ensin versioon 4.0.0 tai uudempaan.';
    }
    document.getElementById('removal-this-panel-verdict').textContent = verdict;
    box.hidden = false;
    const section = document.querySelector(`.removal-make[data-make="${key || 'other'}"]`);
    if (section) section.classList.add('removal-make-match');
  })();
</script>

<style>
  .removal-this-panel {
    border: 2px solid var(--sl-color-accent);
    border-radius: 0.5rem;
    padding: 0.5rem 1rem;
  }
  .removal-make-match {
    border-inline-start: 4px solid var(--sl-color-accent);
    padding-inline-start: 1rem;
  }
</style>
