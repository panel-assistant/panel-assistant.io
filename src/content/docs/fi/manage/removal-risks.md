---
title: Ennen ha-paneldin poistamista
description: Mitä tapahtuu, kun poistat ha-paneldin, mistä paneeleista ja laiteohjelmistoversioista pääsy Androidin asetuksiin voi kadota ja mitä kannattaa tarkistaa ensin.
---

<div id="removal-this-panel" class="removal-this-panel" hidden>
<p><strong>Paneelisi:</strong> <span id="removal-this-panel-name"></span></p>
<p id="removal-this-panel-verdict"></p>
</div>

Voit poistaa ha-paneldin avaamalla paneelin **Määrittele**-valikon Home Assistantissa. Valitse **Poista tästä paneelista** (**Remove from this panel**) ja lue varoitus ennen lomakkeen lähettämistä. Panel Assistant 0.9:ssä vaihtoehdon nimi on **Remove ha-paneld from this panel**. Joissakin paneeleissa poistamisen jälkeen ei enää pääse aloitusnäytöstä Androidin asetuksiin eikä saa verkkovirheenkorjausta takaisin käyttöön. Saatat tarvita valmistajan palautusmenetelmän ennen Panel Assistantin uudelleenasennusta, esimerkiksi kirjautumisen valmistajan tilille tai tietokoneen kytkemisen USB:llä.

Kun poisto onnistuu, paneeli poistuu myös Home Assistantista. Paneelin laitesivulla on myös **Poista tästä paneelista** (**Remove from this panel**) -painike. Painike luo odottavan poistopyynnön kohtaan **Asetukset → Järjestelmä → Korjaukset** ja jättää paneelin ennalleen. Panel Assistant 1.0.7:ssä korjauksen nimi on **Remove Panel Assistant from &lt;panel&gt;**. Version 1.1 esijulkaisussa sen nimi on **Vahvista Panel Assistantin poistaminen paneelista &lt;panel&gt;** (englanniksi **Confirm removal of Panel Assistant from &lt;panel&gt;**). Peruuta pyyntö valitsemalla korjauksen valikosta **Säilytä Panel Assistant** (**Keep Panel Assistant**). Jos haluat jatkaa, valitse **Poista Panel Assistant** (**Remove Panel Assistant**), lue varoitus ja valitse **Lähetä** (**Submit**). Jos korjaus pyytää antamaan Home Assistantille luvan paneelissa, noudata ohjeita ja vahvista poisto uudelleen, kun vahvistuslomake palaa näkyviin.

Paneelin määritystietueen poistaminen Home Assistantista jättää ha-paneldin asennetuksi. Poista sovellus edellä kuvatulla tavalla ennen kuin poistat tietueen.

Jos olet jo poistanut tietueen, lisää paneeli uudelleen Home Assistantiin ja käytä sitten edellä kuvattua poistovaihtoehtoa.

Lue paneeliasi koskeva osio ennen vahvistamista.

<a id="what-removal-does"></a>

## Mitä poistaminen tekee

1. Panel Assistant yrittää palauttaa aloitusnäytön paneelin omalle käynnistyssovellukselle ja ottaa uudelleen käyttöön valmistajan sovellukset, jotka se poisti käytöstä.
2. Ennen sovelluksen poistamista Panel Assistant tarkistaa, että aloitusnäyttö on toisen käynnistyssovelluksen hallinnassa. Jos palautus epäonnistuu, Panel Assistant pysähtyy ennen asennuksen poistamista. Osa valmistajan sovelluksista tai asetuksista on saattanut jo muuttua.
3. Panel Assistant yrittää palauttaa valmistajan asetukset ja näyttöasetukset, joita se muutti asennuksen yhteydessä. Jos asetuksia ei saada palautettua, Panel Assistant kirjaa varoituksen ja voi silti poistaa ha-paneldin. Välittömästi ennen asennuksen poistamista Panel Assistant tarkistaa uudelleen, että aloitusnäyttö on toisen käynnistyssovelluksen hallinnassa. Asennuksen poistaminen poistaa ha-paneldin asetukset paneelista.
4. Onnistunut poisto poistaa myös paneelin tietueen Home Assistantista.

Jos poisto keskeytyy, noudata virheilmoituksen ohjeita ennen uutta yritystä. Panel Assistant tarkistaa paneelin senhetkisen tilan seuraavalla yrityksellä.

<a id="reinstalling-this-panel"></a>

## Asenna Panel Assistant uudelleen paneeliin

Palauta ensin pääsy virheenkorjaukseen noudattamalla alla olevaa paneelisi osiota ja ohjetta [Valmistele paneeli](/fi/install/prepare-a-panel/#1-developer-options-and-debugging-are-on). Asenna sitten Panel Assistant uudelleen ohjeen [Lisää paneeli](/fi/install/installing-ha-paneld/) mukaan. Poistaminen hävittää sovelluksen asetukset. Uudelleenasennus ei palauta niitä.

<a id="why-a-panel-can-get-stuck"></a>

## Miksi paneeli voi jäädä tilaan, josta ei pääse takaisin

Jos verkko-ADB:n säilytys on käytössä ja paneeli tukee sitä, ha-paneld voi palauttaa verkko-ADB:n uudelleenkäynnistyksen jälkeen. Kun sovellus poistetaan, tämä tuki katoaa ja valmistajan laiteohjelmisto voi poistaa virheenkorjauksen käytöstä, myös uudelleenkäynnistyksen jälkeen.

Jos verkkovirheenkorjaus poistuu käytöstä, sen palautustapa riippuu paneelista ja laiteohjelmistosta. Androidin asetusten avaaminen voi olla osa menettelyä. Jotkin paneelit tarvitsevat valmistajan sovelluksen tai USB-yhteyden.

## Sonoff NSPanel Pro

<div class="removal-make" data-make="sonoff">

eWeLinkin aloitusnäytöstä ei pääse Androidin asetuksiin. Laiteohjelmiston versio ratkaisee, kuinka hankalaa virheenkorjauksen palauttaminen on.

- **Laiteohjelmisto 4.0.0 tai uudempi.** Sonoff lisäsi F-Droidin paneelin valikkoon. Sen kautta asennetut sovellukset voi avata samasta valikosta. Asenna F-Droidista käynnistyssovellus ennen ha-paneldin poistamista. Se näyttää Androidin asetukset paneelin sovellusluettelossa, joten saat virheenkorjauksen myöhemmin takaisin käyttöön.
- **Laiteohjelmistoa 4.0.0 vanhemmat versiot.** Paneelissa ei ole sovelluskauppaa eikä siitä pääse Androidin asetuksiin. Jos paneeli on jo liitetty eWeLink-tiliin, voit ottaa virheenkorjauksen takaisin käyttöön puhelimen eWeLink-sovelluksessa. Napauta paneelin laiteasetuksissa kohtaa _Device ID_, kunnes _Developer mode_ tulee näkyviin, ja ota ADB siinä käyttöön. Paneelin liittäminen tiliin jälkikäteen ei välttämättä onnistu. Yhdessä paneelissa pariliitoskoodi jäi harmaaksi odotustilaan. Jos paneelia ei ole liitetty tiliin, jäljelle jää käynnistys palautustilaan tietokoneen ollessa kytkettynä USB:llä. Katso [ADB- ja root-oikeuksien hankkiminen](/fi/hardware/panels/sonoff/#gaining-adb-and-root-access). Jos paneeli on liitetty eWeLinkiin, päivitä se siellä versioon 4.0.0 tai uudempaan ennen ha-paneldin poistamista.

Vertaa eWeLink-sovelluksen ja Panel Assistantin näyttämää laiteohjelmistoversiota, esimerkiksi 4.0.12. Sisäistä `ro.product.version`-arvoa ei käytetä vertailussa. Katso [Laiteohjelmistoversioiden erityispiirteet](/fi/hardware/panels/sonoff/#firmware-quirks-by-version).

</div>

## Shelly Wall Display

<div class="removal-make" data-make="shelly">

Shellyn aloitusnäytöstä ei pääse Androidin asetuksiin. X2i:ssä kehittäjäasetukset voi avata lukituksesta Shellyn asetussovelluksesta. Katso [Kehittäjätilan avaaminen](/fi/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Muissa Wall Display -malleissa vastaavaa tapaa ei ole vahvistettu. Suhtaudu poistoon peruuttamattomana, ellet tiedä, kuinka saat virheenkorjauksen takaisin käyttöön.

</div>

## Tuya TPA10

<div class="removal-make" data-make="tuya">

Kehittäjäasetukset voi avata paneelin asetussovelluksessa napauttamalla versionumeroa seitsemän kertaa. USB-virheenkorjaus toimii diagnostiikkasovelluksen kautta. Katso [ADB- ja root-oikeuksien hankkiminen](/fi/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Jos verkkovirheenkorjaus on poistettu käytöstä, se edellyttää USB-vaiheen toistamista.

</div>

<a id="other-panels"></a>

## Muut paneelit

<div class="removal-make" data-make="other">

Selvitä ennen ha-paneldin poistamista, kuinka virheenkorjaus otetaan uudelleen käyttöön paneelissasi ja sen laiteohjelmistossa. Jos menetelmään kuuluvat Androidin asetukset, varmista, että voit edelleen avata ne paneelin omasta aloitusnäytöstä tai toisesta käynnistyssovelluksesta.

</div>

<a id="check-before-you-remove"></a>

## Tarkista ennen poistamista

- **Selvitä laiteohjelmiston versio.** Panel Assistant näyttää sen sivun yläosassa, kun se linkittää tähän sivuun. Valitse Home Assistantissa paneelin laitesivulla **Vieraile** (**Visit**), niin ha-paneldin oma sivu avautuu. Oletusportilla osoite on esimerkiksi `http://<panel>:8888`. Versio lukee kohdassa _Laiteohjelmisto_ (_Firmware_).
- **Selvitä, miten palautat virheenkorjauksen** paneelissasi ja sen laiteohjelmistossa yllä olevien ohjeiden avulla.
- **Säilytä käynnistyssovellus, joka avaa Androidin asetukset**, jos valmistajan aloitusnäytöstä ei pääse niihin.
- **Älä käynnistä paneelia uudelleen** ha-paneldin poistamisen ja niiden toimien välissä, joihin vielä tarvitset virheenkorjausta.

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
          ? 'Tämän laiteohjelmiston valikossa on F-Droid. Asenna sieltä käynnistyssovellus ennen ha-paneldin poistamista.'
          : 'Tästä laiteohjelmistosta ei pääse paneelin kautta Androidin asetuksiin. Virheenkorjauksen palauttamiseen tarvitaan puhelimen eWeLink-sovellus ja valmiiksi tiliin liitetty paneeli tai käynnistys palautustilaan tietokoneen avulla. Jos paneeli on liitetty tiliin, päivitä se ensin versioon 4.0.0 tai uudempaan.';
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
