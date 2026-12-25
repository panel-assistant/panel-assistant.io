---
title: adb-yhteyden ja root-oikeuksien hankkiminen
description: Miten saat adb-yhteyden ja root-oikeudet kuhunkin dokumentoituun seinäpaneeliin ja mihin paneelisovellus käyttää root-oikeuksia.
sidebar:
  label: adb-yhteys ja root-oikeudet
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Paneelisovellus asentuu ja toimii ilman root-oikeuksia. Ne antavat Androidin täyden hallinnan, jota tavallisilla sovelluksilla ei ole. Jos haluat käyttää [root-oikeuksia vaativia lisätoimintoja](#what-root-is-for), käy ensin läpi alla oleva tarkistuslista ja noudata sitten [oman paneelisi ohjeita](#routes-by-panel).

<a id="before-you-change-anything"></a>

## Ennen kuin muutat mitään

:::caution
Varmista, että adb-yhteys toimii luotettavasti, ennen kuin poistat käytöstä valmistajan aloitusnäytön (käynnistysohjelman), asetukset tai muun sovelluksen. Muuten saatat menettää pääsyn paneeliin.
:::

- **Hyväksy tietokoneesi adb-avain** mieluiten käyttämällä adb-yhteyttä verkon kautta.
- **Säilytä mahdollisuus siirtyä näkymästä toiseen.** Jos paneelissa ei ole painikkeita, käytä paneelisovelluksen navigointitoimintoja Takaisin ja Viimeisimmät.
- **Tee varmuuskopio ennen laiteohjelmiston muokkaamista.** Kun olet saanut root-oikeudet Tuya TPA10- tai Electron WF1589T -paneeliin, [varmuuskopioi sen laiteohjelmisto](/fi/hardware/guides/firmware-backup-and-restore/). Jos käytössäsi on NSPanel Pro, Smatek S9E tai Shelly, lue sen sijaan [paneelikohtaiset huomautukset](/fi/hardware/guides/firmware-backup-and-restore/#per-panel-notes).
- **Selvitä, miten voit palauttaa paneelin toimintakuntoon.** Jos paneeli jumittuu, noudata ohjetta [Jumittuneen paneelin pelastaminen](/fi/hardware/guides/rescue-a-stuck-panel/).
- **Ole paneelin luona, jos siinä on PIN-koodi.** Jotkin menetelmät vaativat komennon `adb disable-verity`, joka käynnistää paneelin uudelleen. Sovellukset eivät voi käynnistyä, ennen kuin joku syöttää PIN-koodin.
- **Tarkista [valmistajan päivitykset](/fi/hardware/firmware/#firmware-updates-and-capabilities) ennen niiden asentamista tai [keskeyttämistä](/fi/hardware/guides/firmware-backup-and-restore/#stop-unwanted-updates).** Ne voivat kumota käyttöoikeuksiin tehdyt muutokset, mutta myös korjata tietoturva-aukkoja.

<a id="routes-by-panel"></a>

## Paneelikohtaiset menetelmät

- **[Sonoff NSPanel Pro](/fi/hardware/panels/sonoff/#gaining-adb-and-root-access)**: adb ei vaadi salasanaa. `userdebug`-koontiversio sallii komennon `adb root`. Kehittäjätilaan pääsy riippuu eWeLink-laiteohjelmistosta.
- **[Tuya TPA10](/fi/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access)**: adb on suojattu salasanalla. Käytä testatussa koontiversiossa `2.6.8-beta.33` paneelin omaa diagnostiikkasovellusta USB-yhteyden kautta. Root-oikeudet (`su`) ovat jo käytettävissä. Omistajien mukaan versioissa `2.9.604` ja `3.0.605` ei ole `su`-komentoa.
- **[Electron WF1589T](/fi/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access)**: `userdebug`-koontiversio sallii komennon `adb root`. Sovellus ohjaa LED-valoa ilman root-oikeuksia.
- **[Electron WF2489T (ZHICAI SMT1019)](/fi/hardware/panels/electron/wf2489t/#root-access-by-firmware-build)**: Vähittäismyyntiin tarkoitetussa tuotantoversiossa ei ole root-oikeuksia. Toimittajan `userdebug`-koontiversiossa ne ovat käytettävissä.
- **[SMT156](/fi/hardware/panels/electron/smt156/)**: Raportoidussa asennuksessa ei ole sovellusten käytettävissä olevaa `su`-komentoa. Komentoa `adb root` USB-yhteyden kautta, valmistajan teknistä tilaa ja lukituksen pysyvää avaamista ei ole testattu.
- **[Smatek S9E](/fi/hardware/panels/smatek/s9e/)**: Joissakin laitteissa kehittäjätilan lukitus on avattu jo tehtaalla. Käyttäjien mukaan sovellukset voivat käyttää `su`-komentoa laiteohjelmistoversiossa 1.1.0, mutta käyttöoikeudet vaihtelevat laitteen ja laiteohjelmiston mukaan.
- **[Shelly Wall Display X2i](/fi/hardware/panels/shelly/wall-display-x2i/)**: Testatussa tehdasohjelmistossa 2.5.4 USB-virheenkorjauksen voi ottaa käyttöön Asetukset-sovelluksesta. Root-oikeuksia ei ole. Näytön sammuttaminen kokonaan ja releiden käyttö eivät vaadi niitä.
- **[Muut Shelly Wall Display -paneelit](/fi/hardware/panels/shelly/)**: Ei testattu. Jos saat adb-yhteyden muodostettua, `adb root` saattaa toimia vanhassa laiteohjelmistossa, jonka pohjaksi on tarkoitettu `userdebug`-koontiversio.

<a id="what-root-is-for"></a>

## Mihin root-oikeuksia tarvitaan

Kojelauta, vakioanturit, kirkkauden säätö ja tuetut navigointitoiminnot toimivat ilman root-oikeuksia. Paneelista riippuen root-oikeudet voivat mahdollistaa seuraavat lisätoiminnot:

- **LED-valon, painikkeiden taustavalon ja ympäristöanturien käyttö**, jos Android estää tavallisia sovelluksia käyttämästä niitä.
- **Taustavalon sammuttaminen kokonaan.** Ilman root-oikeuksia joidenkin paneelien kirkkauden voi vain säätää nollaan.
- **Paneelin käynnistäminen uudelleen sovelluksesta ja suorittimen kellotaajuuden säätöalgoritmin vaihtaminen.** Kumpikaan ei toimi ilman root-oikeuksia.
- **Lukitse Android kojelautaan** -asetus Määritykset-näkymässä.
- **Releiden ja GPIO-linjojen käyttö**, jos paneeli sallii sen vain root-oikeuksilla.

Ilman root-oikeuksia osa näistä säätimistä voi silti näkyä, vaikka ne eivät toimi.

<a id="potential-routes-on-other-firmware"></a>

## Mahdollisia menetelmiä muissa laiteohjelmistoissa

[CVE-2026-43499](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) on Linux-ytimen haavoittuvuus ja vasta mahdollinen tutkimuskohde. Panel Assistant ei käytä sitä.

Pelkkä ytimen versionumero ei osoita, että menetelmä toimii laiteohjelmistossasi. [Meta Portal -tutkimuksessa](/fi/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) luetellaan raportoidut koontiversiot ja rajoitukset. Haavoittuvuuden hyödyntämistä ei ole osoitettu toimivaksi Shelly-paneeleissa eikä valmistajien korjaamissa koontiversioissa.
