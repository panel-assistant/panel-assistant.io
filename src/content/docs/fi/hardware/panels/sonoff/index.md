---
title: Sonoff NSPanel Pro
description: Alkuperäisten Sonoff NSPanel Pro 86P- ja 120P-paneelien laitetiedot. Paneelit perustuvat Rockchip PX30 -alustaan, ja niissä on sisäinen Zigbee-radio.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Sonoff
panelIndex: true
sidebar:
  label: Yleiskatsaus
  order: 0
---

[Ota adb käyttöön](#gaining-adb-and-root-access) puhelimesi eWeLink-sovelluksessa ja [asenna sitten paneelisovellus](/fi/install/installing-ha-paneld/).

Tämä sivu käsittelee malleja **[86P](/fi/hardware/panels/sonoff/nspanel-pro-86p/)** ja **[120P](/fi/hardware/panels/sonoff/nspanel-pro-120p/)**, ei kahden releen **[NSPanel Pro Gen2 86](/fi/hardware/panels/sonoff/nspanel-pro-gen2-86/)** -mallia.

<a id="gaining-adb-and-root-access"></a>

## adb:n ja root-oikeuksien käyttöönotto

:::caution
**Yhdessä 120P:ssä virransyöttö USB-portin kautta käynnisti tehdaspäivityksen, joka poisti paneelin sovellukset ja asetukset.** Kokeile 120P:ssä ensin eWeLink-sovellusta. Käytä USB:tä vain, jos olet valmis määrittämään paneelin uudelleen.
:::

adb:n avulla tietokone tai Home Assistant voi asentaa sovelluksia paneeliin. **adb-salasanaa ei ole.** [Asenna adb tietokoneellesi](/fi/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) ennen kuin suoritat `adb`-komentoja.

<a id="1-turn-on-adb"></a>

### 1. Ota adb käyttöön

**Jos laiteohjelmistoversio on 1.3.2 tai uudempi tai et tiedä versiota:**

1. Liitä paneeli eWeLink-tiliisi.
2. Avaa paneelin _Laiteasetukset_ puhelimesi **eWeLink-sovelluksessa**, ei paneelissa.
3. Napauta kohtaa **Laitetunnus** kahdeksan kertaa tai kunnes _Kehittäjätila_ tulee näkyviin.
4. Ota adb käyttöön siellä.

Joissakin laiteohjelmistoversioissa tämä ottaa käyttöön myös verkko-adb:n, joten koteloa ei tarvitse avata.

Tarkista yhteys suorittamalla tietokoneella `adb connect <panel-ip>:5555`. Paneelin osoite näkyy reitittimen yhdistettyjen laitteiden luettelossa.

Jos yhteys muodostuu, ohita vaiheen 2 komennot. Muussa tapauksessa noudata vanhemman laiteohjelmiston USB-ohjeita. 120P:ssä nämä vaiheet voivat poistaa paneelin sovellukset ja asetukset.

**Vanhempi laiteohjelmisto:** käytä kotelon sisällä olevaa USB-porttia.

1. Katkaise verkkovirta sähkötaulun katkaisijasta. Pidä verkkovirta katkaistuna niin kauan kuin paneeli on liitetty tietokoneeseen.
2. Irrota 86P:n takaruuvit ja kosketusnäytön liitin. Portti on takakannen ja piirilevyn takana.
3. Liitä tietokone USB-kaapelilla. 120P:ssä tämä voi poistaa paneelin sovellukset ja asetukset.

Myös 120P:n portti on kotelon sisällä, mutta vaihe 2 koskee vain 86P:tä.

**Vain jos eWeLink-sovelluksessa ei ole kehittäjätilaa** (näin on ilmoitettu joissakin laiteohjelmistoversioissa versiosta 1.4 alkaen), pakota paneeli käynnistymään palautustilaan. **Tämä poistaa paneelin sovellukset ja asetukset.** Samalla palautuu palautusosion laiteohjelmisto, joka on usein paneelin alkuperäinen, vanhempi versio.

1. Lataa [Ultra Small Launcher](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) tietokoneellesi.
2. Katkaise verkkovirta sähkötaulun katkaisijasta, avaa kotelo ja liitä tietokone USB-kaapelilla. Pidä verkkovirta katkaistuna niin kauan kuin tietokone on liitettynä.
3. Katkaise ja kytke paneelin virta **viisi kertaa** Sonoffin käynnistysanimaation aikana. Älä koskaan käytä tähän sähkötaulun katkaisijaa kotelon ollessa auki.
4. Suorita palautustilaan käynnistymisen aikana `adb install ultra-small-launcher.apk`.
5. Aseta uudelleenkäynnistyksen jälkeen kyseinen käynnistyssovellus (aloitusnäytön sovellus) oletukseksi.
6. Siirry kohtaan _Asetukset, Järjestelmä, Tietoja tabletista, Koontiversion numero_ ja napauta koontiversion numeroa seitsemän kertaa. Ota sitten USB-virheenkorjaus käyttöön.

<a id="2-switch-to-network-adb"></a>

### 2. Siirry käyttämään verkko-adb:tä

Suorita nämä komennot tietokoneella, kun adb toimii USB:n kautta:

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # keep network adb on after a restart
```

Jos haluat asentaa oman sovelluksen, suorita `adb -s <panel-ip>:5555 install your-app.apk`.

<a id="3-root"></a>

### 3. Root-oikeudet

Root-oikeudet ovat valinnaisia. Paneelisovellus [asentuu ja toimii ilman niitä](/fi/hardware/guides/root-access/#what-root-is-for). Tässä paneelissa sovellus voi root-oikeuksilla sammuttaa taustavalon kokonaan.

Root-oikeudet säilyvät pysyvästi myös tehdasasetusten palautuksen jälkeen. eWeLinkiin rekisteröidyt paneelit, joissa on root-oikeudet, [menettävät myös osan pilvitoiminnoista pysyvästi](/fi/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

Root-oikeuksia varten paneelisovellus tarvitsee pysyvästi asennetun `su`-ohjelman, joka antaa sovelluksille root-oikeudet. Toimivaksi testattu koontiversio on **SuperSU `su` 2.76**:

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

Älä poista eWeLink-sovelluksia (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`) käytöstä ennen kuin sekä adb että `su` toimivat luotettavasti. Tarvitset myös toisen tavan siirtyä aloitusnäyttöön ja palata edelliseen näkymään. Voit käyttää esimerkiksi paneelisovelluksen navigointitoimintoja. Laiteohjelmistoversioissa 4.x sovelluksen `com.eWeLinkControlPanel` poistaminen käytöstä voi jättää Zigbee-yhdyskäytävän pois päältä, ellei [Zigbee-reititinkytkin](#zigbee-gateway) ole päällä.

Lähteet: blakadderin ohjeet [sovellusten manuaalisesta asennuksesta](https://blakadder.com/nspanel-pro-sideload/) ja [piilotetuista toiminnoista](https://blakadder.com/nspanel-pro-secrets/).

<a id="webview-update-this-first"></a>

## Päivitä ensin WebView

Järjestelmän WebView näyttää kojelautasi. Home Assistantista käynnistetty asennus ja paneelisovelluksen päivitys voivat asentaa yhteensopivaksi varmennetun WebView’n.

Jos päivitys jää kesken, valitse paneelin päivityksen korjaustoiminnosta **Yritä uudelleen**. [Manuaalinen vaihtoehto](/fi/hardware/guides/update-the-webview/#manual-fallback) on adb-päivitys.

Yhdessä laiteohjelmistoversiolla 3.5.1 toimitetussa 86P:ssä oli Chromium 107 (`107.0.5304.105`), joka on liian vanha nykyiselle Home Assistant -kojelaudalle. adb-päivityksen jälkeen samassa laitteessa toimii Chromium 138. Tarkista ensin asennettu versio.

<a id="variants-86p-and-120p"></a>

## Malliversiot 86P ja 120P

|                                   | 86P                                                          | 120P                                                                                |
| --------------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| Näyttö                            | **480×480**, neliö, noin 4 tuumaa, 160 dpi, vain pystysuunta | **750×1334**, pystysuunta, 240 dpi (ohitusarvo 250), myös vaakasuunta käytettävissä |
| Piiri                             | Rockchip **PX30**                                            | Rockchip **RK3326-S**, samaa tuoteperhettä                                          |
| `ro.product.version`              | `NSPanel86P_x.y.z` tai `s6_android_x.y.z`                    | `NSPanel120P_x.y.z`                                                                 |
| Täydet laiteohjelmiston levykuvat | Versioon **3.0.0** asti sekä **4.0.12**                      | Vain **4.0.12**                                                                     |

Molemmissa on:

- Android 8.1 (API 27), arm64-v8a, 2 Gt RAM-muistia ja noin 3,5 Gt tallennustilaa `/data`-osiossa
- Zigbee 3.0, Wi-Fi ja Bluetooth, mutta ei NFC:tä, infrapunaa, Ethernetiä eikä mobiiliverkkoa
- mikrofoni ja kaiutin, jotka toimivat [puheavustajan](/fi/manage/voice-assistant/) kanssa

Molemmat ilmoittavat mallikseen `px30_evb`. Erota mallit toisistaan näytön koon perusteella tai suorita `adb shell getprop ro.product.version`.

<a id="firmware-quirks-by-version"></a>

### Laiteohjelmistoversioiden erityispiirteet

Jos haluat pelata varman päälle, pysy kummassakin mallissa versiossa **4.0.12**. Kokeile uudempia versioita ensin yhdellä paneelilla. Laiteohjelmiston uudelleenkirjoitusta on testattu laitteella vain versioon **4.4.0** asti.

Taulukossa käytetään eWeLink-sovelluksen näyttämiä versionumeroita, ei `ro.product.version`-arvoja.

| Laiteohjelmisto     | Muutokset                                                                                                                                                                                                                           | Toimenpide                                                                                                                           |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| **1.4 ja uudemmat** | Kehittäjätilan ilmoitettiin poistuneen, mutta omistajien mukaan se toimii versioissa 1.7.0 ja 3.4.0. Se on edelleen mukana tutkituissa 4.x-versioissa.                                                                              | [Kokeile ensin eWeLink-sovellusta](#gaining-adb-and-root-access). Varamenetelmä **poistaa paneelin sovellukset ja asetukset**.       |
| **4.0.0**           | Sisältää F-Droid-sovelluskaupan.                                                                                                                                                                                                    | Tarkista, että sekä **APP**- että **OS**-versiona näkyy 4.0.0 tai uudempi.                                                           |
| **4.5.1 ja 4.5.2**  | Monet omistajat ovat ilmoittaneet molempien mallien käynnistyvän uudelleen noin 10–60 minuutin välein. Ongelmaa ei ole saatu täällä toistettua.                                                                                     | Käytä versiota 4.0.12 tai testaa uudempaa julkaisua yhdellä paneelilla.                                                              |
| **4.5.3**           | Matter-laitteiden automaattinen tunnistus. Päivittää 120P:n järjestelmän laiteohjelmiston, mutta 86P:ssä vain sovellukset.                                                                                                          | Juuri tähän versioon liittyvistä toistuvista uudelleenkäynnistyksistä ei ole näyttöä.                                                |
| **4.6.0**           | Paikallinen verkkoportaali osoitteessa `nspanelpro.local`. Se kattaa viennin Home Assistantiin MQTT Discoveryn kautta ja Matter-sillan. Molemmat [tulivat käyttöön versiossa 4.1.0](/fi/hardware/firmware/nspanel-pro/).            | 4.6.2 on pelkkä sovelluspäivitys.                                                                                                    |
| **4.7.0**           | BASIC-1GS-kytkimen ohjaus näytöltä. [Omistajat ovat ilmoittaneet](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) alilaitteiden yhteysongelmista, joita ei ole varmennettu.                                           | Uudelleenkäynnistys ratkaisi ongelman osalla omistajista, mutta ei kaikilla.                                                         |
| **4.8.0**           | Näytön kierto, lisää Zigbee-laitteita ja Smart Securityn ohjaus Home Assistantista. eWeLinkin henkilöstö [kuvaili automaattisen päivityksen asetusta](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240). | Vakaudesta ei ole tietoa. Tarkista automaattisen päivityksen asetus, sillä paneeli voi muuten päivittyä itsestään.                   |
| **4.9.x**           | `com.eWeLinkControlPanel` lisää BTHome Bluetooth -yhdyskäytävän.                                                                                                                                                                    | Jos paneelissa toimii Bluetooth-välityspalvelin, poista kyseinen sovellus käytöstä. Lue ensin, [milloin se on turvallista](#3-root). |

Julkaisutiedot löydät [Sonoffin muutoslokista](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) ja lataukset sekä laiteohjelmiston asennusohjeet [NSPanel Pron laiteohjelmistosivulta](/fi/hardware/firmware/nspanel-pro/). Lue ennen laiteohjelmiston vaihtamista [Laiteohjelmiston varmuuskopiointi ja palautus](/fi/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Älä käytä `rkdeveloptool`-työkalua tässä paneelissa.

Käytä täsmälleen omalle mallillesi tarkoitettua laiteohjelmistoa. Tuya S6E:n ja T6E:n laitteisto on erilainen, eikä yhteensopivuutta niiden kanssa ole varmennettu. Seaky varoittaa, että Sonoffin päivitys [voi estää toisen T6E-malliversion käynnistymisen](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643). Omistajien raportit: [S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852) ja [S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944).

<a id="zigbee-gateway"></a>

## Zigbee-yhdyskäytävä

Kun paneelisovellus on asennettu, paneeli voi toimia Zigbee-**reitittimenä** ja laajentaa nykyistä ZHA- tai Zigbee2MQTT-verkkoasi. Tämä edellyttää laiteohjelmistoversiota **2.2.0 tai uudempaa**, joka sisältää Sonoffin oman Zigbee-yhdyskäytäväohjelmiston. Ilman sitä alla mainittu kytkin ei tule näkyviin.

1. Salli verkkoon liittyminen ZHA:ssa tai Zigbee2MQTT:ssä.
2. Kytke `switch.<panel>_zigbee_router` päälle.
3. Valitse laiteohjelmistoversioissa 4.x lisäksi paneelisovelluksen Määritä-välilehdeltä **Pyydä liittymistä**. Pelkkä kytkimen käyttöönotto ei näissä versioissa käynnistä verkon hakua.

Paneeli näkyy tämän jälkeen reitittimenä ZHA:ssa tai Zigbee2MQTT:ssä. Jos se ei ole liittynyt verkkoon 15 minuutin kuluttua, yritä uudelleen tai käännä kytkin pois päältä. Toistuvat liittymisyritykset voivat kuormittaa suoritinta huomattavasti.

Laiteohjelmistoversioissa 3.x ja sitä vanhemmissa paneelisovellus voi kääntää kytkimen pois päältä, jos yhdyskäytävässä on häiriöitä. Anturi `sensor.<panel>_zigbee_gateway_health` näyttää yhdyskäytävän tilan. Jos 4.x-version rakennetta ei tunnisteta, tilana näkyy `unknown`.

Paneelisovellus tukee version 4.0.12 yhdyskäytävärakennetta. Uudempi 4.x-versio voi edellyttää sovelluksen päivittämistä. Yhteisölähteet: seakyn työkalujen ilmoitukset [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) ja [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255).

Tälle paneelille ei ole dokumentoitu Thread-reunareititintä.

**Suuri suoritinkuorma tehdaslaiteohjelmistossa 3.8.0:** yksi omistaja [vahvisti valmistajan Zigbee-valvontaprosessin vian](https://github.com/panel-assistant/android/issues/34) 120P:ssä. Vika voi kuormittaa yhden suoritinytimen kokonaan ja estää Zigbeen palautumisen. Uudelleenkäynnistys auttaa vain hetkeksi.

Yhteisön tarkistuksissa vikaa ei löytynyt versioista 4.0.12 eikä 4.6.0. Paneelisovellus voi varoittaa, jos se havaitsee tämän vian. Lue [Suorituskyvyn virittäminen](/fi/manage/performance/) ennen kuin yrität korjata vikaa.

**Jos siirryt NSPanelToolsista:** poista se ennen Panel Assistantin näyttö- ja anturitoimintojen käyttöönottoa. NSPanelToolsin hakemistoon `/vendor` asentama yhdyskäytävä säilyy, ja Panel Assistant voi käyttää sitä.

Jos haluat käyttää paneelissa sen sijaan täysimittaista Zigbee2MQTT- tai ZHA-koordinaattoria, katso [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee). Se korvaa valmistajan yhdyskäytävän.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Anturit: sovellus lukee valo- ja lähestymisanturia suoraan

Paneelisovellus lukee valo- ja lähestymisanturia ilman root-oikeuksia. Paneelissa on myös kiihtyvyysanturi, mutta ei lämpötila- eikä kosteusanturia.

Käytä lähestymisanturin ohjattua käyttöönottoa, sillä lukemat vaihtelevat laiteyksilön, mallin ja laiteohjelmiston mukaan. Korkea lukema lepotilassa on normaali.

- **Vanhempi laiteohjelmisto:** asteikolliset lukemat.
- **Versioon 4.0.12 asti (alkaen raportista riippuen noin versiosta 3.0.0–3.4):** yleensä vain lähellä tai kaukana. Yhdellä 86P:n omistajalla lukemat olivat edelleen asteikollisia versiossa 3.7.0.
- **4.0.12:** 86P:n lukemat ovat jälleen asteikollisia. 120P ilmoittaa edelleen vain, onko kohde lähellä vai kaukana.

Lähteet: seakyn työkalujen ilmoitukset [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) ja [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262).

## LED

Ohjattavaa RGB-LEDiä ei ole löytynyt.

<a id="performance-expectations"></a>

## Odotettavissa oleva suorituskyky

Täysin tuettujen paneelien joukossa tämä paneeli on [suorituskyvyltään perustasoa](/fi/hardware/#performance-comparison). Suuret kojelaudat, joissa on paljon kortteja, suuria kuvia tai pitkiä historiakaavioita, voivat nykiä ja latautua uudelleen. Aloita [suorituskyvyn viritysohjeessa](/fi/manage/performance/) kuvatusta kojelaudan automaattisesta entiteettisuodattimesta.

<a id="also-sold-as"></a>

## Muita myyntinimiä

NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro Gen1, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro-ver120.
