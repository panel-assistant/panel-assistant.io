---
title: Laiteohjelmisto
description: Selaa luetteloituja Sonoffin, Shellyn ja Meta Portalin laiteohjelmistoversioita mallin ja version mukaan. Mukana ovat kirjatut saatavuustiedot ja arkistolinkit.
sidebar:
  label: Yleiskatsaus
  order: 0
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

Seinäpaneelien valmistajat julkaisevat laiteohjelmistoistaan hyvin vähän tietoa. Latausosoitteita ei luetella julkisesti, ne muuttuvat ilman ilmoitusta ja katoavat uuden version ilmestyessä, ja julkaisutiedot puuttuvat usein. Laiteohjelmistoluettelo kirjaa löydetyt tiedot, jotta tunnettu koontiversio voidaan yhä paikantaa, varmentaa ja arkistoiduissa tapauksissa palauttaa senkin jälkeen, kun valmistaja poistaa sen.

Jos haluat auttaa lisäämään tuen paneelille, jota ei vielä tueta, katso ohje [Lähetä laiteohjelmistovedos](/fi/hardware/firmware/submit/). Ohjeen avulla voit kerätä ADB:n kautta vedoksen pelkästään lukemalla paneelin tietoja. Voit sitten lähettää vedoksen, josta tunnistetietoja on peitetty.

<a id="what-the-index-records"></a>

## Mitä luetteloon kirjataan

Luettelo kirjaa jokaisen laiteohjelmisto-objektin mallin, version, latausosoitteen ja koon sekä saatavuustarkistukset ja Wayback-tallennukset silloin, kun ne on kirjattu. [Selaa kaikkia luetteloituja koontiversioita mallin ja version mukaan](/fi/hardware/firmware/builds/). [Lähdetiedostot](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) yhdistävät Sonoffin ja Shellyn luettelotiedot käsin tarkistettuihin Meta Portal -pakettien metatietoihin. Päivittäinen URL-seuranta tuottaa Sonoffin ja Shellyn saatavuushistorian.

:::note
Luettelossa ovat vain löydetyt koontiversiot. Puuttuva merkintä ei osoita, julkaisiko valmistaja kyseisen koontiversion.
:::

<a id="firmware-by-vendor"></a>

## Laiteohjelmistot valmistajittain

:::danger[Shelly Wall Display – pysy laiteohjelmistoversiossa 2.8.5 tai sitä vanhemmassa]
**Älä päivitä uudempia Shelly Wall Display -malleja (X2i, XL, X1i, U1 tai D1) laiteohjelmistoversioon 2.8.6 tai 2.8.7 ennen kuin yhteensopivuus on varmennettu.** WallDisplayV2-malleissa laiteohjelmistoversio 2.8.6 poistaa tarkistuksen, jolla tietyt mallit voitiin ohittaa, kun laitteen omistaja lukitsi aloitussovelluksen. Se myös lisää `ACTION_PREFERRED_ACTIVITY_CHANGED`-tapahtuman valvonnan. Aina kun Stargaten pääaktiviteetti suoritetaan tai HOME-sovellus vaihtuu, valvonta asettaa Shellyn Stargaten ehdoitta uudelleen pysyvästi ensisijaiseksi HOME-sovellukseksi (Gen 1 `WallDisplay` kääntää no-op-`DeviceAdminBridge`-tyngän ja jättää pois `ShellyDeviceAdminReceiver`- ja `PreferredActivityReceiver`-komponentit, joten se ei pakota tätä HOME-lukitusta). Laiteohjelmistoversio 2.8.6 poistaa myös toiminnon **Uninstall all updates**. Sama lukitus säilyy laiteohjelmistoversiossa 2.8.7. Katso [Shelly Wall Displayn laiteohjelmistovaroitus](/fi/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

- [Sonoff NSPanel Pro](/fi/hardware/firmware/nspanel-pro/): CoolKit-CDN:n osoiterakenne, osoitteen varmentaminen, päivityspolku ja laitteistolla vahvistettu asennusmenettely. Sen [86P- ja 120P-koontiversiot](/fi/hardware/firmware/builds/) luetellaan erikseen.
- Shelly Wall Display: OTA-haarat, päivitysrajapinnat ja tiedostomuoto on kuvattu [Shelly Wall Display -tuoteperheen sivulla](/fi/hardware/panels/shelly/#firmware-ota-mechanism). [Koontiversioluettelo](/fi/hardware/firmware/builds/) yhdistää yhteiset OTA-haarat kuhunkin dokumentoituun malliin.
- [Meta Portal](/fi/hardware/panels/meta/): [koontiversioluettelo](/fi/hardware/firmware/builds/) sisältää käsin tarkistetut pakettien metatiedot ja linkit arkistoituihin valmistajan latauksiin.
- Smatek S9E: kaksi analysoitua alkuperäistä laiteohjelmistokuvaa ja niiden erot ovat [Smatek S9E](/fi/hardware/panels/smatek/s9e/#firmware-versions) -sivulla.

Lue [Laiteohjelmiston varmuuskopiointi ja palautus](/fi/hardware/guides/firmware-backup-and-restore/) ennen minkään paneelin laiteohjelmiston muuttamista.

<a id="firmware-updates-and-capabilities"></a>

## Laiteohjelmistopäivitykset ja ominaisuudet

Panel Assistantin arviot uusista paneeliperheistä ja valmistajien laiteohjelmistojulkaisuista huomioivat sekä tietoturvakorjaukset että omistajalle hyödylliset käyttömahdollisuudet, mukaan lukien mahdolliset [CVE-2026-43499:n kautta avautuvat reitit](/fi/hardware/guides/root-access/#potential-routes-on-other-firmware). Luetteloitu lataus ei osoita, että koontiversio olisi arvioitu.

Kun päivityksen on vahvistettu sulkevan pääsyn, joka mahdollistaa hyödyllisiä Panel Assistant -toimintoja, mallin ohjeen tulisi nimetä täsmälliset toimivat ja muutoksen vaikutuksen alaiset koontiversiot, menetettävä ominaisuus, vanhemman koontiversion säilyttämisen tietoturvaseuraus ja käytettävissä oleva palautusreitti. Juuri tämän päivityksen lykkäämistä voidaan silloin suositella, jos ominaisuuden hyöty oikeuttaa tietoturvariskin kyseisessä kokoonpanossa. Tämä ei ole suositus säilyttää kaikkia haavoittuvia laiteohjelmistoja tai palauttaa paneelia vanhempaan versioon.

Tarkista oma tarkka mallisi ja koontiversiosi suhteessa näihin ohjeisiin ennen päätöstä. Alkuperäiseen Linuxiin tehty korjaus ei todista valmistajan toimittaneen sitä; muuttumaton ytimen versionumero ei todista sen puuttuvan. Ilman koontiversiokohtaisesti varmennettua näyttöä sekä ominaisuuksien säilymistä että haavoittuvuustilaa on pidettävä tuntemattomina.
