---
title: Sonoff NSPanel Pro
description: Alkuperäisten Sonoff NSPanel Pro 86P- ja 120P -paneelien laitetiedot. Paneelit perustuvat Rockchip PX30 -alustaan, ja niissä on sisäinen Zigbee-radio.
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
vendor: Sonoff
panelIndex: true
sidebar:
  label: Yleiskatsaus
  order: 0
---

Alkuperäisestä NSPanel Pro -sarjasta on kaksi rakenteeltaan erilaista paneelia, **[86P](/fi/hardware/panels/sonoff/nspanel-pro-86p/)** ja **[120P](/fi/hardware/panels/sonoff/nspanel-pro-120p/)**. Mallien nimet viittaavat EU:n 86 ja 120 mm:n seinärasioihin. Molemmissa on sisäinen **Zigbee 3.0 -koordinaattori**. NFC:tä ja infrapunaa ei ole, ja suoritin on täysin tuettujen paneelien vähävirtaisin. Lähes kaikki tällä sivulla kuvatut asiat koskevat molempia malleja: root-oikeuksien käyttöönotto, WebView, LED, anturit ja Zigbee-yhdyskäytävä. Mallien omilta sivuilta löytyvät kyseisen mallin tekniset tiedot ja muutamat erot. Tiedot selvitettiin pääasiassa tutkimalla toimivaa **86P**-laitetta (Android 8.1, rootattu, toolboxin `su`). Erikseen merkityt tiedot tarkistettiin myös toimivalla 120P:llä.

**[NSPanel Pro Gen2 86](/fi/hardware/panels/sonoff/nspanel-pro-gen2-86/)** on saman alustan ja laiteohjelmistohaaran kahden releen malli (RK3326-**S**, kaksi relettä, EFR32**MG24**). Sen käyttöjärjestelmä on Android 11, kun alkuperäisessä mallissa se on 8.1. Paneelisovelluksen versiosta 1.0.5 alkaen mallilla on oma NSPanel Pro Gen2 -profiili, joka ohjaa molempia releitä. Kiitos fxsml:lle kahdesta laitteesta ilmoitetuista laitetiedoista.

<a id="also-sold-as"></a>

## Muita myyntinimiä

Sonoff NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro 86P, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, px30_evb, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro, nspanel-pro-ver120. [NSPanel Pro Gen2 86:lla](/fi/hardware/panels/sonoff/nspanel-pro-gen2-86/) on oma sivunsa. Tuya S6E- ja T6E -piirilevyt ovat eri laitteistoa.

:::tip
Paneelissa on tehtaalla asennettu **`userdebug`-koontiversio ilman adb-salasanaa**, joten `adb root` toimii sellaisenaan. **LEDin toimintaa ei ole selvitetty**: ohjattavaa RGB-solmua ei ole löytynyt. Sovellus voi lukea valo- ja lähestymisanturia **suoraan**. Piirilevyn **EFR32 Zigbee -radiota** hallitaan paikallisen välittäjän kautta ilman laiteohjelmiston uudelleenkirjoitusta. Home Assistantista käynnistetty asennus ja paneelisovelluksen päivitys voivat asentaa varmennetun WebView’n. Katso [Päivitä ensin WebView](#webview-update-this-first).
:::

|                   |                                                                                                                                                                            |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC               | Rockchip **PX30 / rk3326**                                                                                                                                                 |
| Suoritin          | 4× **Cortex-A35**, enintään **1,512 GHz** (lepotilassa 408 MHz)                                                                                                            |
| Grafiikkasuoritin | **Mali-G31** (varmistettu laitteella)                                                                                                                                      |
| Näyttö            | **480×480, neliö** (1:1), noin 4 tuumaa, 160 dpi (mdpi, lähellä fyysistä noin 170 ppi:n tiheyttä), 60 Hz, **480×480 dp**:n näyttöalue                                      |
| RAM               | **2 Gt** (käytettävissä noin 1960 Mt)                                                                                                                                      |
| Tallennustila     | eMMC. `/data` noin 3,5 Gt.                                                                                                                                                 |
| Android           | 8.1 (API 27)                                                                                                                                                               |
| ABI               | arm64-v8a                                                                                                                                                                  |
| Radiot            | **Zigbee 3.0** (Silicon Labs EFR32 -koordinaattori UART-liitännässä `ttyS5`, katso jäljempänä), Wi-Fi ja Bluetooth. Ei NFC:tä, infrapunaa, Ethernetiä eikä mobiiliverkkoa. |

:::note
Cortex-A35 on energiatehokas ydin, jonka suorituskyky kellojaksoa kohti on selvästi pienempi kuin A55:n (TPA10) tai A72:n (WF1589T). NSPanel Prossa on 2 Gt RAM-muistia, ja se on **suorituskyvyltään perustasoa** täysin tuettujen paneelien joukossa. Katso [suorituskykyvertailu](/fi/hardware/#performance-comparison).
:::

:::tip
Jos haluat vaihtaa painikkeettoman paneelin laiteohjelmiston, lue ensin [Laiteohjelmiston varmuuskopiointi ja palautus](/fi/hardware/guides/firmware-backup-and-restore/). NSPanel Pro käyttää [seakyn mallikohtaisia työkaluja](/fi/hardware/guides/firmware-backup-and-restore/#per-panel-notes) `rkdeveloptool`-työkalun sijaan.
:::

<a id="variants-86p-and-120p"></a>

## Malliversiot 86P ja 120P

Yllä olevan taulukon tiedot ja suurin osa sivun havainnoista ovat peräisin **86P**-laitteesta. **120P** käyttää eri piirilevyä. Mallikohtaiset tekniset tiedot ja valokuvat ovat [86P:n](/fi/hardware/panels/sonoff/nspanel-pro-86p/) ja [120P:n](/fi/hardware/panels/sonoff/nspanel-pro-120p/) sivuilla.

|                                   | NSPanel Pro **86P**                                                                                                                                                                           | NSPanel Pro **120P**                                                                                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| SoC                               | Rockchip **PX30**                                                                                                                                                                             | Rockchip **RK3326-S** (samaa PX30/RK3326-perhettä, `ro.board.platform=rk3326`, laitepuu `rockchip,px30`)                                 |
| Näyttö                            | **480×480**, neliö, noin 160 dpi, vain pystysuunta                                                                                                                                            | **750×1334**, pystysuunta, **240 dpi** (ohitusarvo 250). Vaakasuunta käytettävissä. Noin 1 cm kapeampi ja pidempi kuin 86P.              |
| Koontitunnisteet                  | Molemmat ilmoittavat `ro.product.model/device/name = px30_evb`. Rockchipin piirilevyn nimi on yhteinen, joten se ei luotettavasti erota malleja.                                              | Sama kuin 86P:ssä                                                                                                                        |
| `ro.product.version`              | Muoto `NSPanel86P_x.y.z` tai `s6_android_x.y.z`                                                                                                                                               | `NSPanel120P_x.y.z` (OTA-kanava `nspanel-pro-ver120`, täysi ROM `SN_3326S_750X1334_…`)                                                   |
| OTA-päivitysmuoto                 | Täysi ROM versioon **4.0.12** asti. Uudemmat luetteloidut julkaisut ovat muutospäivityksiä tai pelkkiä sovelluspäivityksiä (katso [laiteohjelmistosivu](/fi/hardware/firmware/nspanel-pro/)). | Sama kuin 86P:ssä                                                                                                                        |
| Lähestymisanturin laiteohjelmisto | **4.0.12 palautti asteikolliset** lukemat                                                                                                                                                     | Pysyi **kaksitilaisena** 4.x-versioissa (ytimet poikkeavat mallin mukaan, katso [Anturit](#sensors-light-and-proximity-are-app-direct)). |

Molemmissa on EFR32 Zigbee -radio, Android 8.1 (AOSP) ja arm64-v8a-ABI. Alla kuvatut root-oikeudet ja palautus koskevat kumpaakin. Toimivalla 120P-laitteella (laiteohjelmisto `NSPanel120P_3.7.1`) varmennettiin `wm size` 750×1334, tiheys 240 ja `ro.board.platform=rk3326`.

:::note
<span lang="en">This page does not recommend a firmware version in prose;</span> ensisijainen lähde on automaattisesti muodostettu [laiteohjelmistoluettelo](/fi/hardware/firmware/). Laiteohjelmiston uudelleenkirjoitus on varmennettu laitteella versioon **4.4.0** asti. Tätä uudemmat luetteloidut julkaisut on tarkistettu vain CDN:stä, eikä niitä ole kirjoitettu laitteelle. Tilanteessa 2026-08-14 [Sonoffin julkinen muutosloki](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) kattoi julkaisut versioon **4.6.0** asti. Versiot 4.6.2 ja 4.8.0 löytyivät vain kokeilemalla CDN-osoitteita, ja versiota 4.7.0 käsiteltiin vain [eWeLinkin käyttäjäpalauteketjussa](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789). Ketju on keskustelu, ei julkaisuilmoitus. **4.5.3** on 120P:lle ROM-muutospäivitys ja 86P:lle pelkkä sovelluspäivitys. **4.6.2** on pelkkä sovelluspäivitys ilman ROM-muutospäivitystä kummallakaan kanavalla, joten päivitys ei aina onnistu yhdellä askeleella. Jos koontiversiota ei ole luettelossa, sitä ei löydetty osoitteita kokeilemalla. CDN:n sisältöä ei voi listata, joten puuttuva merkintä ei osoita, ettei koontiversiota olisi olemassa.

**Yhteisössä on raportoitu versioiden 4.5.1 ja 4.5.2 toistuvista uudelleenkäynnistyksistä** kummallakin mallilla noin 10–60 minuutin välein. Version 4.7.0 palauteketjussa on ilmoituksia alilaitteiden yhteysongelmista päivityksen jälkeen. Osalla ne poistuivat uudelleenkäynnistyksellä ja toisilla ne jatkuivat. Ongelmia ei ole toistettu eikä niiden yleisyyttä ole mitattu, joten kyse on varmentamattomista käyttäjäraporteista. Varmista uudemman julkaisun toiminta yhdellä paneelilla ennen laajempaa päivitystä. **4.0.12** on edelleen varovainen vaihtoehto, kun haluat pysyä tietyssä täydessä ROM-versiossa.
:::

<a id="firmware-quirks-by-version"></a>

### Laiteohjelmistoversioiden erityispiirteet

eWeLinkin laiteohjelmistoversioiden väliset erot vanhimmasta uusimpaan. `ro.product.version` on **sisäinen** tunniste (`NSPanel86P_x.y.z` tai `s6_android_x.y.z` 86P:ssä, `NSPanel120P_x.y.z` 120P:ssä). eWeLink-sovellus näyttää erillisen markkinointi- tai OTA-version (4.0.12, 4.5.x). Tunnistuksessa ja versioon sidotussa toiminnassa on luettava `ro.product.version`.

| Laiteohjelmisto                            | Erityispiirre tai toiminta                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Toimenpide                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Vanhempi (ennen versiota 1.3.2)**        | Sovelluksessa ei ole adb-kytkintä. Kehittäjäasetuksiin ei pääse käyttöliittymästä.                                                                                                                                                                                                                                                                                                                                                                                                                         | Ota adb käyttöön sisäisen **OTG-portin** kautta (avaa kotelo). Katso [adb:n ja root-oikeuksien käyttöönotto](#gaining-adb-and-root-access).                                                                                                                                                                                     |
| **1.3.2 <span lang="en">and later</span>** | adb:n käyttöönotto siirtyi eWeLink-sovellukseen.                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Avaa eWeLinkissä _Device Settings_ ja napauta **Device ID** kahdeksan kertaa. Siirry kehittäjätilaan ja ota adb käyttöön.                                                                                                                                                                                                       |
| **1.4 ja uudemmat**                        | Kehittäjätila **poistettiin** käyttöliittymästä.                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Ota adb käyttöön **katkaisemalla ja kytkemällä virta viisi kertaa** Sonoffin käynnistysanimaation aikana. Katso [adb:n ja root-oikeuksien käyttöönotto](#gaining-adb-and-root-access).                                                                                                                                          |
| **3.5.1 (86P, varmennettu)**               | Järjestelmän tehdas-WebView on **Chromium 107.0.5304.105**, joka on liian vanha nykyaikaiselle Home Assistant -kojelaudalle. Muissa laiteohjelmistoversioissa versio voi olla eri.                                                                                                                                                                                                                                                                                                                         | Käytä hallittua WebView-päivitystä tai manuaalista adb-vaihtoehtoa. Katso [Päivitä ensin WebView](#webview-update-this-first). Paneelisovelluksen tilailmoitus varoittaa myös Chromium 110:tä vanhemmasta WebView’sta.                                                                                                          |
| **3.7.1 (120P, laitteella tarkistettu)**   | Vertailukoontiversio                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | `wm size` 750×1334, tiheys 240, `ro.board.platform=rk3326`.                                                                                                                                                                                                                                                                     |
| **4.0.0** (jakelu alkoi 2025-09-19)        | Tehdaslaiteohjelmisto sisältää F-Droid-sovelluskaupan. Käyttöliittymä on selvästi nopeampi.                                                                                                                                                                                                                                                                                                                                                                                                                | Varmista, että **sekä APP- että OS-versio** ovat 4.0.0 tai uudempi.                                                                                                                                                                                                                                                             |
| **4.0.12**                                 | Asteikolliset lähestymislukemat palasivat **86P:hen**. **120P pysyi kaksitilaisena** (ytimet poikkeavat mallin mukaan).                                                                                                                                                                                                                                                                                                                                                                                    | Varovainen valinta vakaaksi versioksi. Raakalukeman muoto riippuu mallista ja laiteohjelmistosta. Ohjattu lähestymisanturin käyttöönotto kalibroi ja normalisoi kummankin muodon. Katso [Anturit](#sensors-light-and-proximity-are-app-direct).                                                                                 |
| **4.5.1 ja 4.5.2**                         | **Yhteisöltä runsaasti raportteja toistuvista uudelleenkäynnistyksistä** (noin 10–60 minuutin välein, molemmat mallit). 4.5.2 on version 4.5.1 päälle asennettava pelkkä sovelluspäivitys.                                                                                                                                                                                                                                                                                                                 | Uudemmat julkaisut ovat korvanneet nämä versiot. Pysy versiossa **4.0.12** <span lang="en">for maximum stability</span> tai testaa ensin uudempaa julkaisua yhdellä paneelilla.                                                                                                                                                 |
| **4.5.3**                                  | Matterin automaattinen löytäminen ja näytönhallinnan optimointeja. 120P:lle ROM-muutospäivitys, 86P:lle pelkkä sovelluspäivitys.                                                                                                                                                                                                                                                                                                                                                                           | Tähän versioon liittyvistä toistuvista uudelleenkäynnistyksistä ei ole näyttöä. Uudemmat julkaisut ovat korvanneet sen.                                                                                                                                                                                                         |
| **4.6.0** (kesäkuu 2026)                   | **Paikallinen verkkoportaali** (`nspanelpro.local`: lähiverkon määritys, vienti Home Assistantiin MQTT Discoveryn kautta, Matter-silta). CDN:stä löytyi muutospäivitykset versioista 4.0.12, 4.4.0 ja 4.5.1.                                                                                                                                                                                                                                                                                               | Kuvattu Sonoffin julkisessa muutoslokissa. **4.6.2** on luetteloitu pelkäksi sovelluspäivitykseksi ilman ROM-muutospäivitystä kummallakaan kanavalla. Versiota 4.6.1 ei ole löydetty.                                                                                                                                           |
| **4.7.0** (heinäkuu 2026)                  | Käsitelty eWeLinkin käyttäjäpalauteketjussa, **puuttuu Sonoffin julkisesta muutoslokista**. Koskee Gen1- ja Gen2-paneeleja. Käyttäjät raportoivat tuesta viidennen sukupolven Basic-releelle (BASIC-1GS). CDN:stä löytyi molemmille malleille muutospäivitykset versioista 4.0.12, 4.4.0, 4.5.1 ja 4.6.0 sekä vain 120P:lle versiosta 4.5.3.                                                                                                                                                               | Yhteisö on ilmoittanut varmentamattomista alilaitteiden yhteysongelmista. Osalla ne poistuivat uudelleenkäynnistyksellä ja toisilla ne jatkuivat. Varmista toiminta yhdellä paneelilla ennen laajempaa päivitystä.                                                                                                              |
| **4.8.0** (elokuu 2026)                    | **Julkaisuilmoitusta tai muutoslokia ei löytynyt.** Versio löytyi kokeilemalla CDN-osoitteita. eWeLinkin henkilöstön viesti 2026-07-16 [kehityssuunnitelmaketjussa](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) ajoitti sen elokuulle ja vahvisti yhden ominaisuuden: paneelin automaattisen päivityksen eWeLink-sovelluksesta. CDN:stä löytyi molemmille malleille muutospäivitykset versioista 4.0.12, 4.4.0, 4.5.1, 4.6.0 ja 4.7.0 sekä vain 120P:lle versiosta 4.5.3. | Muu sisältö on tuntematon. Palauteketjua ei ole löytynyt, joten vakaudesta ei ole raportteja suuntaan eikä toiseen. Vakautta ei ole arvioitu. **Jos automaattinen päivitys on oletuksena käytössä, paneeli voi päivittää laiteohjelmiston valvomatta.** Tarkista asetus, ennen kuin luotat paneelin pysyvän tietyssä versiossa. |
| **4.9.x** (`4.9.0` / `4.9.5` / `4.9.6`)    | `com.eWeLinkControlPanel` lisää sisäänrakennetun **BTHome BLE -yhdyskäytävän** (`BTHomeService` / `BTHomeBleHandler` käyttävät Androidin `BluetoothLeScanner`-rajapintaa ja välittävät tiedot osoitteen `127.0.0.1:1884` kautta) Matter-ohjaimen (`ChipDeviceController`) ja päivitetyn Termuxissa toimivan Zigbee2MQTT:n rinnalle (`ember`-sovitin, EmberZNet `8.0.2.0` / EZSP v14).                                                                                                                      | **Samanaikainen BLE-käyttö:** Jos paneelissa toimii Bluetooth-välityspalvelin tai muu BLE-skanneri, poista `com.eWeLinkControlPanel` käytöstä, jotta sen BTHome BLE -skanneri, Matter-ohjain ja Termuxin 60 sekunnin Zigbee-valvonta eivät kilpaile BLE-skannauspaikoista.                                                      |

:::note
Nämä erityispiirteet koskevat alkuperäisiä 86P- ja 120P-malleja. [NSPanel Pro Gen2 86:lla](/fi/hardware/panels/sonoff/nspanel-pro-gen2-86/) (RK3326-**S**, kaksi relettä, EFR32**MG24**) on oma sivu. Sonoff julkaisee Gen1:n ja Gen2:n samalla laiteohjelmistohaaralla (4.7.0 kattaa molemmat). Älä siis päättele, että Gen2:lla olisi oma haaransa tai että kaikki alkuperäisen mallin huomiot pätisivät siihen.
:::

Omistaja, joka epäili paneelissaan olevan **S6E**-piirilevy, ilmoitti nähneensä komentokehotteen `px30_evb` ja tuoteversion `s6_android_1.0.2` laiteohjelmiston levykuvan kirjoittamisen jälkeen. Arvot kuvaavat kirjoitettua levykuvaa. Seaky havaitsi SystemUI:n koodin, palvelukoodin ja SELinux-asetusten vastaavan toisiaan verratessaan **T6E**:tä versiolla 3.3.5 ja NSPanel Pro 86P:tä versiolla 3.7.0. ([S6E-raportti](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852), [tuoteversio](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [T6E-vertailu](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918))

Paneelinsa **S6**-malliksi tunnistanut omistaja kertoi kirjoittaneensa NSPanel Pro 3.0:n OTA-päivityksen ja nähneensä sen jälkeen samat Zigbee-radion laiteohjelmistotiedot. S6E:n ja T6E:n yhteensopivuutta ei ole varmennettu. Seaky varoittaa, että Sonoffin päivitys voi jäädä asentumatta tai estää eri T6E-version käynnistymisen. Käytä täsmälleen omalle mallillesi tarkoitettua laiteohjelmistoa. ([S6:n kirjoitusraportti](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944), [T6E:n laiteohjelmistokeskustelu](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

[**Smatek S9E**](/fi/hardware/panels/smatek/s9e/) ja [**Tuya TPA10**](/fi/hardware/panels/tuya/tpa10/) (RK3566, Cortex-A55, Android 11) ovat eri laitteistoja.

:::danger
Tunnistus ei voi perustua arvoon `ro.product.model`, sillä kumpikin malliversio ilmoittaa `px30_evb`. Erota 86P ja 120P toisistaan käyttämällä arvoa `ro.product.version`, näytön mittatietoja <span lang="en">or `ro.board.platform`</span>. Lähestymisanturin toiminta vaihtelee myös mallin ja laiteohjelmiston mukaan. Ohjattu käyttöönotto kalibroi nykyiset lukemat ja tallentaa tuloksen ilman laiteohjelmistokohtaisen luokittelun valitsemista.
:::

<a id="gaining-adb-and-root-access"></a>

## adb:n ja root-oikeuksien käyttöönotto

NSPanel Prossa **ei ole adb-salasanaa**, toisin kuin TPA10:ssä. Tehdasversio on testiavaimilla allekirjoitettu `userdebug`-koontiversio (`ro.debuggable=1`), joten `adb root` toimii ja `/system` voidaan liittää uudelleen. Hankalin vaihe on päästä kehittäjäasetuksiin, jotka eWeLink-laiteohjelmisto piilottaa eri versioissa eri tavoin. Tiedot on koottu blakadderin ohjeista ([manuaalinen asennus](https://blakadder.com/nspanel-pro-sideload/), [piilotetut toiminnot](https://blakadder.com/nspanel-pro-secrets/)).

**Ensimmäisen yhteyden muodostaminen (86P ja 120P).** Laiteohjelmisto ratkaisee, voiko verkko-ADB:n ottaa käyttöön TCP-portissa 5555 ilman tietokonetta. Kaikille versioille yhteistä kytkintä paneelissa ei ole osoitettu. Alla oleva eWeLinkin kehittäjätilan käyttötapa on dokumentoitu mainitulle laiteohjelmistoversiolle. Se ei vahvista TCP5555:n toimivuutta kaikissa uudemmissa koontiversioissa. Jos verkko-ADB ei ole käytettävissä, käytä laiteohjelmistollesi dokumentoitua USB-tapaa. Root-komennot eivät muodosta ensimmäistä yhteyttä.

**1. Ota adb käyttöön.** Menettely riippuu laiteohjelmistosta.

- **Vanhempi laiteohjelmisto:** avaa kotelo irrottamalla takaruuvit ja kosketusnäytön liitin. Liitä isäntälaite näkyviin tulevaan OTG-USB-porttiin. adb toimii suoraan USB:n kautta.
- **Laiteohjelmisto 1.3.2 <span lang="en">and later</span>:** avaa paneelin _Device Settings_ **eWeLink-sovelluksessa** ja napauta **Device ID** -kohtaa kahdeksan kertaa. Kehittäjätila ottaa adb:n takaisin käyttöön.
- **Laiteohjelmisto 1.4 ja uudemmat** (kehittäjätila poistettu): katkaise ja kytke paneelin virta **viisi kertaa** Sonoffin käynnistysanimaation aikana, jotta paneeli käynnistyy palautustilaan. Suorita silloin `adb install ultra-small-launcher.apk`. Aseta uudelleenkäynnistyksen jälkeen kyseinen käynnistyssovellus oletukseksi. Siirry kohtaan _Settings, System, About tablet, Build number_ ja napauta koontiversion numeroa seitsemän kertaa, jotta kehittäjäasetukset tulevat näkyviin. Ota sitten USB-virheenkorjaus käyttöön.

**2. Siirry käyttämään verkko-adb:tä**, jotta kotelon voi pitää suljettuna.

<div lang="en">

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # survive reboot (service prop resets)
```

</div>

**3. Ota root-oikeudet käyttöön.** Koska koontiversio on `userdebug`, `adb root` antaa heti adbd-komentotulkin root-oikeuksilla. Paneelisovellus kutsuu `su`-komentoa omasta eristetystä ympäristöstään, joten asenna pysyvä `su` hakemistoon `/system`. Toimivaksi testattu koontiversio on **SuperSU `su` 2.76** polussa `/system/xbin/su`.

<div lang="en">

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

</div>

:::danger
Poista eWeLink-sovellukset (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`) käytöstä vasta, **kun adb ja `su` toimivat varmasti ja sinulla on toinen tapa siirtyä aloitusnäyttöön ja palata edelliseen näkymään**. Paneelisovelluksen navigointitoiminnot riittävät tähän. eWeLinkin **Zigbee-yhdyskäytävä** toimii näistä sovelluksista riippumatta ja jää käyntiin. Hallitse sitä [Zigbee-reititinkytkimellä](#zigbee-gateway) poistamisen sijaan.
:::

<a id="webview-update-this-first"></a>

## Päivitä ensin WebView

Juuri laiteohjelmistoversioon `3.5.1` (koontiversio `164637`) kirjoitetussa 86P:ssä varmennettiin `com.android.webview` **107.0.5304.105** (Chromium 107). Se on liian vanha nykyisen Home Assistant -kojelaudan näyttämiseen. Muissa laiteohjelmistoissa ja malleissa versio voi olla eri. Tarkista asennettu WebView-toteutus ennen päivityspäätöstä. Arkistoidut OTA-muutospaketit eivät sisällä WebView-APK:ta, joten versio luettiin toimivasta laitteesta komennolla `dumpsys webviewupdate`. adb-päivityksen jälkeen samalla laitteella toimii Chromium **138**. Home Assistantista käynnistetty asennus ja paneelisovelluksen päivitys voivat asentaa varmennetun yhteensopivan WebView’n. Jos yritys jää kesken, jatka valitsemalla paneelin päivityksen korjaustoiminnosta **Yritä uudelleen (Try again)**. Manuaalinen vaihtoehto on adb-päivitys. Katso [Järjestelmän WebView’n päivittäminen](/fi/hardware/guides/update-the-webview/#manual-fallback).

## LED

Tutkittavassa laitteessa ei löytynyt `/sys/class/leds`-hakemistosta RGB-solmua eikä `/dev/ledjni`-laitetta. NSPanel Prossa **ei siis ole tunnistettu sovelluksesta tai sysfs:n kautta ohjattavaa RGB-LEDiä** (vertaa TPA10:n `avsux`-solmuun ja WF1589T:n `/dev/ledjni`-laitteeseen). Näytön kirkkaus ja taustavalo käyttävät Androidin tavallisia rajapintoja.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Anturit: sovellus lukee valoa ja lähestymistä suoraan

TPA10:ssä lämpötila- ja kosteusanturit edellyttävät root-oikeuksia. NSPanel Prossa Sensortekin yhdistelmäanturi näkyy tavallisen `SensorManager`-rajapinnan kautta: `android.sensor.light`, `android.sensor.proximity` ja `android.sensor.accelerometer`. Tavallinen sovellus voi lukea niitä ilman root-oikeuksia. Paneelisovellus lukee valo- ja lähestymistiedot suoraan. Laitteessa ei ole lämpötila- eikä kosteusanturia.

:::note
**Lähestymisanturin lukemat riippuvat sekä laiteohjelmistosta että mallista.** Sensortek STK3A5x -anturi sijaitsee ylemmän piirilevyn aukossa suojalasin takana. Lepotason lukema vaihtelee huomattavasti laitteittain (yhdessä noin 1000, toisessa noin 4000). Vain _suhteellisella_ muutoksella on merkitystä, joten korkea lepotaso on normaali. Noin laiteohjelmistoversioon **3.3** asti anturi ilmoittaa asteikollisen lukeman noin 50 ms:n välein. Noin versioissa **3.3–3.4** ytimen ajuri vaihtoi sen kaksitilaiseksi (0 tai 1). **4.0.12 palautti asteikolliset lukemat vain 86P:hen**, ja **120P pysyi kaksitilaisena**. Ohjattu lähestymisanturin käyttöönotto kalibroi kummankin signaalimuodon ja tallentaa tuloksen. Paneeli normalisoi käyttökelpoisen alueen eri paneelien välillä, joten profiileihin ei tallenneta laiteohjelmistokohtaisia kynnysarvoja eikä erillisiä luokittimia asteikollisille ja kaksitilaisille lukemille. (Lähteet: seakyn työkalujen ilmoitukset [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) ja [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262).)
:::

<a id="bound-ic-devices"></a>

### Kytketyt I²C-laitteet

| I²C-osoite          | Ajuri tai nimi               | Laite                                                                        |
| ------------------- | ---------------------------- | ---------------------------------------------------------------------------- |
| `0-0020`            | `rk809`                      | PMIC                                                                         |
| `1-001a` / `1-005a` | `CST226` / `CST226SE`        | Hynitronin kapasitiivinen kosketusohjain                                     |
| `2-003c`            | `tp`                         | Kosketuspaneeli                                                              |
| `2-0046`            | `ls_stk3a5x` ja `ps_stk3a5x` | Sensortek **STK3A5x** -yhdistelmäanturi ympäristön valolle ja lähestymiselle |
| `2-0047`            | `ls_stk3x3x` ja `ps_stk3x3x` | Sensortek **STK3x3x** -valo- ja lähestymisanturi (vaihtoehtoinen osa)        |

Kahden laitteen omistajan raportin mukaan [NSPanel Pro Gen2 86](/fi/hardware/panels/sonoff/nspanel-pro-gen2-86/) poikkeaa tästä. Valo- ja lähestymisanturin tunnisteet ovat `ls_stk3acx` ja `ps_stk3acx` osoitteessa `2-0048`, ja kosketusohjain on `chsc_cap_touch` osoitteessa `1-002e`.

<a id="zigbee-gateway"></a>

## Zigbee-yhdyskäytävä

NSPanel Prossa on sisäinen **Silicon Labs EFR32 Zigbee 3.0 -radio** UART-liitännässä `/dev/ttyS5`. Valmistajan isäntäohjelmisto (`/vendor/bin/siliconlabs_host/zgateway`) ohjaa radiota paikallisen MQTT-välittäjän kautta. eWeLink-sovellukset käyttävät samaa ohjelmistoa, minkä ansiosta paneeli toimii tehtaalta eWeLinkin Zigbee-keskittimenä.

Paneelisovellus hallitsee yhdyskäytävää suoraan. `switch.<panel>_zigbee_router` muuttaa paneelin olemassa olevaa verkkoa laajentavaksi Zigbee-**reitittimeksi** käynnistämällä yhdyskäytävän ja varmistamalla Repeater-roolin. Kytkimen kääntäminen pois päältä pysäyttää yhdyskäytävän ja vapauttaa radion. <span lang="en">It works over the local broker, with no credentials and no direct `ttyS5` handling.</span> Paneeli näkyy sen jälkeen tavallisena reitittimenä ZHA- tai Zigbee2MQTT-koordinaattorissa.

:::note
Roolin vaihto **ei kirjoita laiteohjelmistoa uudelleen**. Siihen ei liity `.gbl`-tiedostoa eikä käynnistyslatainta. <span lang="en">it only sets the EZSP node type.</span> Katso osiotasolla tehtävät laiteohjelmistotoimet ohjeesta [Laiteohjelmiston varmuuskopiointi ja palautus](/fi/hardware/guides/firmware-backup-and-restore/).
:::

:::note
**Thread-reunareititintä ei ole dokumentoitu eikä tunnistettu.** Valmistajan asentama ohjelmisto käyttää EFR32:ta Zigbee-verkkoprosessorina (NCP). EFR32MG21-piiri tukee useita protokollia, mutta se ei osoita, että paneelissa olisi Thread-laiteohjelmisto tai reunareititin. Sonoff dokumentoi Matter-sillan.

**Laiteohjelmistossa 4.x Zigbee-ohjelmisto uudistettiin.** Yhteisön selvityksessä löytyi haarautettu Zigbee2MQTT, muutettu paikallinen MQTT-salasana ja erilainen käynnistysjärjestys. [Sonoff kuvaa koordinaattorin ja reitittimen välillä vaihtamisen](https://sonoff.tech/blogs/news/nspanel-pro-v4-3-0-central-heating-redefining-whole-home-temperature-automation) nykyisessä laiteohjelmistossa. Paneelisovelluksen ohjaus paikallisen välittäjän kautta on toteutettu 3.x-versioille ja sitä vanhemmille, ja **se voi vaatia mukauttamista 4.x-versioissa**. (Yhteisölähteet: seakyn työkalujen ilmoitukset [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) ja [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255) sekä [roottoolin ilmoitus 3](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3).)
:::

:::caution
**Ilmoittaja vahvisti valmistajan vanhan Zigbee-valvontaprosessin vian NSPanel Pro 120:n tehdaslaiteohjelmistossa 3.8.0.** Jos laiteohjelmistossa on [ilmoituksessa kuvattu](https://github.com/panel-assistant/android/issues/34) rekursiivinen `LD_LIBRARY_PATH`-asetus, kaikki valvontaprosessin käynnistämät ulkoiset komennot voivat lopulta epäonnistua virheellä `E2BIG`. Ongelma voi kuormittaa yhden suoritinytimen kokonaan ja estää pysähtyneen `zgateway`-prosessin palauttamisen. Uudelleenkäynnistys poistaa ongelman vain hetkeksi. Katso näyttö ja turvallisen korjauksen ehdot ohjeesta [Suorituskyvyn virittäminen](/fi/manage/performance/). Ilmoittajan kiertotapaa ei ole varmennettu itsenäisesti. Yhteisön tarkistuksessa versioista 4.0.12 ja 4.6.0 ei löytynyt ongelmallista asetusta.
:::

<a id="requirements-firmware-220-or-later"></a>

### Vaatimus: laiteohjelmisto 2.2.0 tai uudempi

Isäntäohjelmisto on **valmistajan oma** eWeLinkin ja Sonoffin yhdyskäytävä, jonka versio vastaa paneelin laiteohjelmistoa (esimerkiksi `sonoff-v3.5.4`). Zigbee-**reititintila** tuli **NSPanel Pro -laiteohjelmistoon 2.2.0** vuonna 2023 (eWeLink-sovellus, _Device Settings, Pilot Features, Zigbee Mode_). Paikallinen isäntäohjelmisto sai toistintuen yhdyskäytäväpaketissa 1.1.9. Käytännössä toiminta riippuu siitä, onko yhdyskäytävä asennettu.

- **Yhdyskäytävä on asennettu** (laiteohjelmistoversio 2.2.0 tai uudempi tai manuaalinen asennus): paneelisovellus havaitsee sen ja julkaisee entiteetin `switch.<panel>_zigbee_router`. <span lang="en">Turn it on and the panel joins your coordinator as a router.</span>
- **Yhdyskäytävää ei ole** (hyvin vanha laiteohjelmisto, ei koskaan otettu käyttöön): kytkin **ei tule näkyviin**, sillä se edellyttää yhdyskäytävän käynnistyskomentosarjaa. Päivitä laiteohjelmisto vähintään versioon 2.2.0.

Paneelisovellus **ohjaa** yhdyskäytävää. Se ei jakele eikä asenna eWeLinkille kuuluvaa ohjelmatiedostoa. Reititinroolin vaihtoehtoina laiteohjelmistoversio 4.x tuo Matter-sillan ja mahdollisuuden viedä Zigbee-laitteita Home Assistantiin MQTT Discoveryn kautta.

<a id="gateway-health-and-automatic-containment"></a>

### Yhdyskäytävän tila ja automaattinen rajoitus

Kun paneeli tukee Zigbeetä, `sensor.<panel>_zigbee_gateway_health` ilmoittaa valmistajan ohjelmiston tilan reititinkytkimestä riippumatta. Määrittämätön tehdasyhdyskäytävä näkyy siten myös silloin, kun paneelisovelluksella ei ole lupaa pysäyttää sitä.

Kun reititinkytkin on nimenomaisesti otettu käyttöön, paneelisovellus antaa käynnistymiseen ja pariliitokseen 15 minuuttia. Sen jälkeen se tarkistaa minuutin välein kaksi häiriötilannetta: (verkko on nimenomaisesti virheellinen tai yhdyskäytävä ei ole liittynyt verkkoon) ja kuormitus ylittää 50 % yhdestä suoritinytimestä viidessä peräkkäisessä mittauksessa, tai yhdyskäytävän prosessitunnus vaihtuu vähintään kolmesti kymmenessä minuutissa. Jos verkkoon liittyneen reitittimen suoritinkuormitus pysyy korkeana, sovellus vain varoittaa ja reititin jää käyntiin. Tila ilmoitetaan varotoimena arvolla `unknown`, jos 4.x-version rakennetta ei tunneta tai laiteohjelmistokohtainen näyttö liittymisestä puuttuu.

Zigbee-reititinkytkimen käyttöönotto pyytää nimenomaisesti Repeater-tilaa, vaikka valmistajan yhdyskäytävä olisi jo käynnissä, <span lang="en">so turning it on while your ZHA or Zigbee2MQTT coordinator permits joining acts as a fresh join attempt without starting a second gateway supervisor.</span>

**Pyydä liittymistä** -toiminto näkyy Määritä-välilehdellä heti Zigbee-reititinkytkimen alla. Vain kytkimellä otetaan reititin käyttöön ja poistetaan se käytöstä. Salli liittyminen ZHA:ssa tai Zigbee2MQTT:ssa, pyydä sitten liittymistä ja vahvista, että liittyminen on sallittu. Toiminto pyytää Repeater-tilaa uudelleen, aloittaa uuden 15 minuutin siirtymäajan ja seuraa yhdyskäytävän tilaa. Se ei käynnistä paneelia uudelleen. Panel Assistant 1.1 pyytää lisäksi laiteohjelmistoversiossa 4.x yhdyskäytävää etsimään verkkoa. Reititinkytkin ei tee tätä, joten käytä 4.x-paneelin liittämiseen toimintoa **Pyydä liittymistä**. Painike ei ole käytettävissä, jos reititin on poissa käytöstä, liittynyt jo verkkoon tai jos aiemman pyynnön odotusaika on vielä kesken.

Siirtymäajan jälkeen käytössä oleva yhdyskäytävä, joka ei ole liittynyt verkkoon, aiheuttaa pysyvän varoituksen kojelaudalle ja Asenna-välilehdelle. Varoitus linkittää Määritä-välilehden toimintoon. Älä jätä yhdyskäytävää tähän tilaan, sillä toistuvat liittymisyritykset voivat kuormittaa suoritinta huomattavasti. Liitä paneeli reitittimeksi tai käännä Zigbee-reititinkytkin pois päältä.

Jos määritetty vanha yhdyskäytävä täyttää jonkin häiriöehdon, paneelisovellus asettaa reititinkytkimen pois päältä ja tallentaa tilan ja yrittää rajoittaa häiriötä kerran rajatulla toimenpiteellä. Valmistajan oman ohjelmiston rajoitus voi kohdistua vain Sonoffin valvontaprosessiin, `zgateway`-prosessiin ja sitä vastaavaan paikalliseen välittäjään. Jos prosessia ei voi pysäyttää, prosessin uudelleen käynnistävä mekanismi poistetaan mahdollisuuksien mukaan. Jäljelle jäävän yhdyskäytävätyön prioriteetiksi asetetaan nice 19, ja se siirretään Androidin taustaprosessien cpuset-ryhmään. Kun reititinkytkin otetaan myöhemmin käyttöön, sovellus aloittaa yhden uuden siirtymäajan ja yrityksen.

Tilatietoihin kuuluvat laiteohjelmisto- ja tuoteversio, yhdyskäytävän rakenne ja pakettiversio, verkkoon liittymisen tila ja rooli, yhdyskäytävän ja valvontaprosessin pyöristetty suoritinkuorma, viimeaikaisten uudelleenkäynnistysten määrä sekä rajoituksen tulos. Niissä ei koskaan ilmoiteta Zigbee-verkkoavainta, paikallisen välittäjän raakoja tunnistetietoja, radion MAC-osoitetta tai yhdyskäytävän raakaa `netinfo`-tietoa.

<a id="migrating-from-nspaneltools"></a>

### Siirtyminen NSPanelToolsista

Jos NSPanelTools asensi Sonoffin yhdyskäytävän vanhempaan paneeliin, hakemistossa `/vendor` oleva isäntäohjelmisto säilyy NSPanelToolsin poistamisen jälkeen. Poista NSPanelTools ennen Panel Assistantin näyttö- ja anturitoimintojen käyttöönottoa, jotta toiminnot eivät käynnisty kahdesti. Panel Assistant voi ohjata jo asennettua yhdyskäytävää. Kun Zigbee-reititinkytkin jätetään päälle, paneelisovellus käynnistää yhdyskäytävän käynnistyksen yhteydessä myös silloin, kun aiempi käynnistyskomento on poistettu.

<a id="ezsp-host-stack-internals"></a>

### EZSP-isäntäohjelmiston toiminta

Valmistajan vanhassa ohjelmistossa (3.x ja sitä vanhemmat) radio käyttää **EZSP NCP -laiteohjelmistoa** (EFR32MG21, EZSP v8). `zgateway` on EZSP-_isäntäohjelma_ hakemistossa `/vendor/bin/siliconlabs_host/`. Sen oma `guard_process.sh`-valvontaprosessi pitää sen käynnissä (tarkistus viiden sekunnin välein, käynnistyy laitteen mukana). Ohjaus kulkee **paikallisen mosquitto-välittäjän** kautta osoitteessa `127.0.0.1:1883`. Välittäjä sallii anonyymin käytön, sillä `password_file`-rivi on kommentoitu tiedostossa `mosquitto.conf`. Version 4.x ohjelmisto poikkeaa tästä yllä kuvatulla tavalla.

- Roolin tila: `zigbee/system/network-role/information` palauttaa `{"role":"Repeater"|"Coordinator"}`.
- Roolin vaihto: julkaise `{"role":"Repeater"}` aiheeseen `zigbee/system/network-role/switch`.

”Repeater” on reititintila, joka laajentaa olemassa olevaa verkkoa. Rooli säilyy verkkoprosessorin haihtumattomassa muistissa. Valmistajan `zgateway` säilyy eWeLink-_sovellusten_ poistamisen jälkeen, sillä se sijaitsee hakemistossa `/vendor` APK:n sijaan.

Jos haluat täyden, itsenäisen Zigbee2MQTT- tai ZHA-koordinaattorin _itse paneeliin_, katso [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee). Se korvaa isäntäohjelmiston ja käyttää enemmän resursseja kuin paneelisovelluksen menettely.

<a id="access-model-summary"></a>

## Yhteenveto käyttöoikeuksista

- **Valo, lähestyminen ja kiihtyvyys:** suoraan sovelluksesta (`SensorManager`).
- **Näytön kirkkaus, lepotila, navigointi ja puhesynteesi:** Androidin tavalliset rajapinnat (taustavalon täydelliseen sammutukseen `su`).
- **LED:** ohjattavaa LEDiä ei ole tunnistettu.
- **Zigbee:** EFR32-radiota hallitaan paneelin yhdyskäytävän paikallisen välittäjän kautta (`switch.<panel>_zigbee_router`).
- **Radiot:** Zigbee 3.0, Wi-Fi ja Bluetooth.

<a id="performance-expectations"></a>

## Odotettavissa oleva suorituskyky

NSPanel Pron **suorittimen teho ja RAM-muisti ovat rajallisia** monipuolisille kojelaudoille.

- Levossa suoritin toimii 408 MHz:n taajuudella ja käytössä on noin 500 Mt RAM-muistia. Raskas kojelauta kuormittaa molempia.
- **2 Gt RAM-muistia on keskeinen rajoite.** Kojelaudan WebView, Android ja taustasovellukset käyttävät samaa muistia. Suuret kojelaudat, joissa on monta korttia, suuria kuvia, pitkiä historiakaavioita tai raskaita mukautettuja kortteja, saavat WebView’n latautumaan uudelleen ja käyttöliittymän nykimään.
- A35-ytimillä sivusiirtymät ja animaatiot ovat näkyvästi hitaampia kuin A55- tai A72-paneeleilla.

Kun käytät sisäistä hahmonninta, aloita [suorituskyvyn viritysohjeessa](/fi/manage/performance/) kuvatusta kojelaudan automaattisesta entiteettisuodattimesta. Silloin paneeli ei käsittele tiloja, joita kojelauta ei näytä. Tunnista sitten Kojelauta-välilehden suorituskykykorteista edelleen raskaat näkymät, muistin riittävyysongelmat tai lämpötilarajat ennen kojelaudan keventämistä.
