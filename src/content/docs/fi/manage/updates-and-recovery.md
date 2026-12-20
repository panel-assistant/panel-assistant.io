---
title: Päivitykset ja palautus
description: Pidä paneelin sovellus ajan tasalla ja katso, mitä voit palauttaa, jos jokin menee vikaan.
---

## Paneelin päivittäminen

**Home Assistantista.** Jokaisella paneelilla on päivitysentiteetti. Kun uudempi versio julkaistaan, entiteetti tarjoaa sen asennettavaksi painikkeella. Panel Assistant asentaa päivityksen ja tarkistaa, että paneeli toimii sen jälkeen normaalisti. Päivitä paneeli tätä kautta. Kunkin version muutokset löydät [julkaisutiedoista](/fi/release-notes/).

Päivitys alkaa, kun sinä tai Panel Assistant pyydät sitä erikseen. Paneelisovellus ei asenna päivityksiä ajastetusti. Asenna paneelisovelluksen päivitykset Home Assistantista. Paneelin **Install**-välilehdellä ei enää ole erillistä sovellusversion valitsinta.

Home Assistantista aloitettu paneelisovelluksen päivitys voi tuetuissa paneeleissa asentaa myös varmennetun, yhteensopivan System WebView -komponentin. Jos selainmoottorin päivitys jää kesken, valitse päivitystä koskevasta Korjaukset-merkinnästä **Try again** (Yritä uudelleen). Toiminto tarkistaa, mitä on jo tehty, ennen kuin se pyytää uutta yritystä. Uutta yritystä ei ajasteta. Muissa paneeleissa tarvitaan edelleen Play Kauppaa, valmistajan laiteohjelmistoa tai [järjestelmän WebView'n päivitysohjeessa](/fi/hardware/guides/update-the-webview/) kuvattua manuaalista päivitystä.

Paneelisovelluksen versiosta 1.0.5 lähtien tuettu rootattu paneeli jättää verkko-ADB:n laiteohjelmiston määrittämään tilaan. Paneelin omistaja voi pitää sen pois käytöstä ottamalla paneelin omissa asetuksissa käyttöön **Keep ADB off** -asetuksen (Pidä ADB poissa käytöstä). Panel Assistant hallitsee paneelia kummassakin tapauksessa sovelluksen todennetun yhteyden kautta. Sovelluspäivitykset ja tuetut ylläpitotoimet käyttävät tätä yhteyttä ja paneelin asennusohjelmaa, jolla on korotetut käyttöoikeudet. Paikallinen palautuspalvelu voi avata verkko-ADB:n uudelleen, jos sovelluksen yhteyttä ei enää uusita tai palautus edellyttää sitä.

### ADB:tä tarvitsevat paneelit

Kun asennat päivityksen Home Assistantista, Panel Assistant käyttää automaattisesti ADB:tä paneeleissa, jotka eivät voi asentaa päivitystä itse. Jos paneeli hyväksyy yhteyden ilman näytöllä annettavaa vahvistusta, alkuperäinen suostumuksesi Panel Assistantin asennukseen kattaa myös ADB-avaimen luomisen ja tallentamisen tulevia päivityksiä varten. Jos hyväksyntä tarvitaan paneelin näytöllä, Home Assistant näyttää Korjaukset-osiossa paneelin nimellä merkinnän ja käynnistää valtuutuksen. Noudata korjauksen ohjeita ja hyväksy pyyntö kyseisessä paneelissa.

<a id="a-panel-that-cannot-be-updated"></a>

### Paneeli, jota ei voi päivittää

Osa paneeleista voidaan päivittää vain ADB:n kautta, koska ne eivät voi asentaa sovellusta itse. ADB on niille ainoa päivitystapa. Jos ADB lakkaa toimimasta, paneeli jatkaa normaalisti toimintaansa nykyisellä versiolla ilman erillistä ilmoitusta. Home Assistant näyttää silloin Korjaukset-osiossa merkinnän, jossa paneeli nimetään.

Tavallisin syy on paneelissa tehty muutos. Valmistajan laiteohjelmistopäivitys, tehdasasetusten palautus tai valmistajan toiminto alkuperäisen ohjelmiston palauttamiseksi voi poistaa Androidin kehittäjäasetukset ja samalla ADB:n käytöstä. Muutoksen hetkellä ei näy varoitusta, koska paneeli toimii omasta näkökulmastaan normaalisti.

Useimmissa paneeleissa päivitystapa palautuu, kun otat kehittäjäasetukset ja USB-virheenkorjauksen uudelleen käyttöön. Toimi kuten paneelia alun perin valmisteltaessa. Katso [paneelin valmistelu](/fi/install/prepare-a-panel/#1-developer-options-and-debugging-are-on). Asetusten sijainti vaihtelee paneeleittain. Jotkin valmistajat piilottavat ne Tietoja-näytössä tehtävän napautussarjan taakse.

<span lang="en">If the Repair stays, or the panel switches network debugging off by itself, such as a Meta Portal after a restart or a Shelly Wall Display after a reset, plug the panel into your computer by USB and start the USB installer from Home Assistant, as in [install over USB](/fi/install/install-over-usb/#it-starts-inside-home-assistant). Nothing has to be removed first: on a panel that already has the app the installer installs nothing. If the panel asks, tick **Always allow from this computer** and tap **Allow**; the installer then turns network debugging back on and says Panel Assistant can reach the panel again. Home Assistant offers the panel's update from there, and the update keeps its settings and history.</span>

Jos Home Assistant näyttää paneelille myös merkinnän **Allow updates on …** (Salli päivitykset paneelissa …), paneeli on tavoitettavissa, mutta se ei ole vielä hyväksynyt tätä Home Assistantia. Avaa kyseinen merkintä Korjaukset-osiosta tai valitse **Asetukset** → **Laitteet & palvelut** → **Panel Assistant**. Valitse paneelille **Määrittele** ja sitten **Allow updates** (Salli päivitykset). Kun paneeli pyytää lupaa, hyväksy pyyntö painamalla paneelissa **Allow** (Salli).

## Mitä päivitys suojaa

Panel Assistant tarkistaa paneelin ennen muutosten tekemistä. Ennen kuin paneelisovellus päivitetään Home Assistantista, Panel Assistant varmentaa paneelin asetusten varmuuskopion. Panel Assistant 1.0.3 säilyttää enintään viisi varmuuskopiota paneelia kohti. Panel Assistant 1.1 säilyttää varmuuskopioita niiden iän perusteella ja lisäksi enintään viisi uusinta ennen päivitystä otettua tilannekuvaa paneelia kohti.

Jos olet epävarma muutoksesta, tee ensin oma varmuuskopio. Avaa paneelin verkkokäyttöliittymästä **Asenna** (**Install**), valitse **Lataa varmuuskopio** (**Download backup**) ja säilytä ladattu tiedosto. Salalauseella luodaan salattu `.hpb`-tiedosto. Jos valitset nimenomaisesti salaamattoman varmuuskopion, saat `.zip`-tiedoston.

Panel Assistant 1.1:ssä paneelin **REST API** otetaan käyttöön, jos palautus jää kesken. Näin saat paneeliin edelleen yhteyden verkon kautta, kun tarkistat palautuksen tuloksen ja yrität uudelleen. Tämä koskee sekä epäonnistunutta palautusta että tilannetta, jossa vain osa varmuuskopiosta palautuu. Jos palautus keskeytyy, paneelisovellus ottaa asetuksen käyttöön seuraavan kerran käynnistyessään. Voit poistaa sen taas käytöstä paneelin asetussivulla kohdassa **Määritä** → **Järjestelmä** → **REST API**. Onnistunut palautus säilyttää REST API -asetuksen nykyisen arvon. Jos paneeli ei voi tallentaa muutosta, siitä ilmoitetaan palautuksen tuloksessa ja paneelisovellus yrittää uudelleen seuraavan kerran käynnistyessään.

## Palautus

Jos kojelauta ei lataudu päivityksen jälkeen, syynä on yleensä järjestelmän WebView tai itse kojelauta. Paneelilla on näitä tilanteita varten oma [käynnistys- ja palautustoimintonsa](/fi/manage/built-in-renderer/#startup-and-recovery). [Vianmääritysohjeessa](/fi/manage/troubleshooting/) käydään läpi yleisimmät syyt.

Jos painikkeettoman seinäpaneelin näyttö on musta, käynnistyssovellus jumittuu tai paneeli jää käynnistyssilmukkaan, aloita oppaasta [Jumittuneen paneelin palauttaminen](/fi/hardware/guides/rescue-a-stuck-panel/). Siinä käsitellään turvallisuustarkistukset, tiedot säilyttävä palautus ja paneelikohtaiset valmistajan palautusmenetelmät.

Sovelluksen alapuolisten järjestelmäosien palautus on eri asia. Panel Assistant ei muuta paneelin laiteohjelmistoa. Joissakin rootatuissa paneeleissa laiteohjelmiston osiot voi varmuuskopioida ja palauttaa käsin. Katso [laiteohjelmiston varmuuskopiointi ja palautus](/fi/hardware/guides/firmware-backup-and-restore/).

:::danger
Laiteohjelmiston palautus on kokeellinen, eikä sitä ole testattu käyttökelvottomaksi menneellä laitteella. Osioihin kohdistuvat toimet voivat tehdä paneelista käyttökelvottoman. Lue koko ohje ennen aloittamista.
:::
