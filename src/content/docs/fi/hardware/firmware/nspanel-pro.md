---
title: Sonoff NSPanel Pron laiteohjelmisto ja sen asentaminen
description: Näin valitset Sonoff NSPanel Prolle sopivan laiteohjelmiston Home Assistant -paneelia varten ja asennat sen.
sidebar:
  label: NSPanel Pro
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Käytä vain omalle mallillesi tarkoitettuja [laiteohjelmistotiedostoja](/fi/hardware/firmware/builds/). **86P**-mallissa on neliönmuotoinen 480×480-näyttö ja **120P**-mallissa korkea 750×1334-näyttö.

Neliönmuotoinen, kahdella releellä varustettu [Gen2 86](/fi/hardware/panels/sonoff/nspanel-pro-gen2-86/) on eri malli, jota tämä ohje ei koske. [Tarkista mallien erot](/fi/hardware/panels/sonoff/#variants-86p-and-120p) ennen lataamista.

<a id="choosing-a-build-for-a-home-assistant-panel"></a>

## Version valinta Home Assistant -paneeliin

- **3.x-sarjan loppupään versiot** sopivat paneeliin, jolla näytetään vain koontinäyttöä. Niissä Web Shortcut säilyy. Nykyaikainen koontinäyttö saattaa vaatia [WebView’n päivityksen](/fi/hardware/panels/sonoff/#webview-update-this-first).
- **4.0.12** on varovainen valinta, jos asennat sovelluksia suoraan paneeliin. Jos haluat pysyä tässä versiossa, valitse paneelissa **Asetukset → Tietoja → Estä laiteohjelmistopäivitykset**.
- **Uudemmat versiot** tuovat lisää valmistajan ominaisuuksia. Tarkista [ilmoitetut ongelmat](#what-changes-by-version) ja kokeile versiota ensin yhdellä paneelilla, jonka voit palauttaa käyttökuntoon. Versiota 4.4.0 uudempia versioita ei ole täällä asennettu.

<a id="flashing-a-panel-hardware-verified-through-440"></a>

## Laiteohjelmiston asentaminen paneeliin (testattu laitteella versioon 4.4.0 asti)

Asennus onnistuu verkon kautta. Sovellukset, asetukset, ADB ja päivitetty WebView säilyvät. Näin 120P päivitettiin versiosta 3.7.1 ensin versioon 4.0.12 ja sitten versioon 4.4.0.

Tarvitset tietokoneen, johon on asennettu `adb`, sekä [paneelin, johon sinulla on pääkäyttäjän oikeudet](/fi/hardware/panels/sonoff/#gaining-adb-and-root-access). Ennen komentojen suorittamista aseta `DEV=<panel-ip>:5555` käyttäen paneelisi osoitetta.

<a id="pick-your-files"></a>

### Valitse tiedostot

Täysi ROM sisältää koko laiteohjelmiston. Erotuspäivitys päivittää tietyn version toiseen tiettyyn versioon.

- **Versiosta 3.x tai varhaisesta 4.0.x-versiosta:** asenna ensin version 4.0.12 täysi ROM. Jos haluat uudemman version, asenna sitten erotuspäivitys versiosta 4.0.12 haluamaasi versioon.
- **Toiseen 3.x-versioon:** käytä erotuspäivityksiä. Versiota 3.0.0 uudemmille 3.x-versioille ei löytynyt täyttä ROMia.
- **Versiosta 4.0.12 tai uudemmasta:** etsi [versiohakemistosta](/fi/hardware/firmware/builds/) erotuspäivitys asennetusta versiosta haluamaasi versioon.
- **Pelkät sovelluspäivitykset** eivät sisällä ROMin erotuspäivitystä. Tällaisia ovat esimerkiksi 4.5.3 mallille 86P ja 4.6.2 molemmille malleille.

<a id="flash"></a>

### Asenna laiteohjelmisto

:::danger
Älä koskaan käytä toiselle mallille tarkoitettua laiteohjelmistoa. Älä koskaan palaa versiosta 3.5.0 tai uudemmasta versiota 3.0.0 vanhempaan versioon ([yhteisön ylläpitäjän seakyn varoitus](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)). Tee varmuuskopio ennen asennusta.
:::

1. **Tarkista paneeli.** Suorita seuraavat komennot käyttäen komentoa `adb -s $DEV shell`:

   - Komennon `getprop ro.product.version` tulos alkaa 120P-mallissa merkkijonolla `NSPanel120P`. 86P-mallissa se alkaa merkkijonolla `NSPanel86P` tai `s6_android`. Sen jäljessä oleva numero ei ole laiteohjelmiston versio.
   - `getprop ro.build.display.id` näyttää laiteohjelmiston version.
   - Komennon `getprop ro.crypto.state` on palautettava `unsupported`.
   - `su` toimii.

2. **Varmuuskopioi kaikki osiot paitsi `userdata`.** Muista myös `STSN`, `keypart` ja `smatek`, jotka sisältävät paneelin tunnistetiedot.

   - Suorita paneelissa pääkäyttäjänä `dd if=/dev/block/by-name/<p> of=/sdcard/_bk.img`. Korvaa `<p>` osion nimellä. Kopioi sitten tiedosto komennolla `adb pull`.
   - Tarkista, että tiedoston koko vastaa komennon `blockdev --getsize64` ilmoittamaa kokoa.
   - Älä siirrä osiota suoraan komennon `adb exec-out` tai `adb shell ... dd` kautta. Se vioittaa varmuuskopion huomaamatta.

3. **Kopioi laiteohjelmiston ZIP-tiedosto paneeliin.** Keskeytä, jos tarkistussumma eroaa tietokoneella olevan tiedoston tarkistussummasta.

   ```bash
   adb -s $DEV shell su -c 'rm -f /data/local/tmp/update.zip /cache/recovery/block.map /cache/recovery/command'
   adb -s $DEV push <firmware.zip> /data/local/tmp/update.zip
   adb -s $DEV shell su -c 'sha256sum /data/local/tmp/update.zip'   # must match the host file
   ```

4. **Asenna päivitys:** tarkista ennen jatkamista, että komennon `head` tulos vastaa sen kommenttia.

   ```bash
   adb -s $DEV shell su -c 'uncrypt /data/local/tmp/update.zip /cache/recovery/block.map'
   adb -s $DEV shell su -c 'head -2 /cache/recovery/block.map'   # line1=/dev/block/by-name/userdata, line2=<size> 4096
   printf -- '--update_package=@/cache/recovery/block.map\n--locale=en_US\n' > rcmd
   adb -s $DEV push rcmd /sdcard/rcmd
   adb -s $DEV shell "su -c 'cp /sdcard/rcmd /cache/recovery/command && chmod 644 /cache/recovery/command && rm -f /sdcard/rcmd'"
   adb -s $DEV shell "su -c 'sync; reboot recovery'"
   ```

   Paneeli käynnistyy uudelleen ja näyttää asennuksen etenemisen. Täyden ROMin asennus kestää noin 5 minuuttia ja erotuspäivityksen noin 13 minuuttia. Paneeli käynnistyy sitten itsestään uudelleen.

5. **Muodosta yhteys uudelleen ja tarkista versio** komennolla `getprop ro.build.display.id`.

6. **Asenna tarvittaessa erotuspäivitys** toistamalla vaiheet 3–5. Version 4.4.0 jälkeiset erotuspäivitykset ovat kokeellisia.

<a id="what-changes-by-version"></a>

## Versiokohtaiset muutokset

”Ilmoitettu” tarkoittaa, että paneelien omistajat ovat ilmoittaneet asiasta. Monia ilmoitettuja ilmiöitä ei ole täällä toistettu. Viiva tarkoittaa, ettei mallia ole mainittu. Käytä eWeLinkissä näkyvää versionumeroa.

[Sonoffin muutosloki](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) kertoo valmistajan ominaisuuksista.

| Laiteohjelmisto                                                                                                             | Malli     | Mitä saatat huomata                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5.6 ja uudemmat 1.x-versiot                                                                                               | 86P       | Ilmoitettu: alkuperäisessä komentotulkissa on [vähemmän komentoja](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-1518628048). Tarkista oman paneelisi komennot ennen kuin luotat komentosarjoihin tai varmuuskopiointiohjeisiin. ([Huomioita BusyBoxista](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel))                                                           |
| 1.10.0 ja uudemmat                                                                                                          | 86P       | Ilmoitettu: [yksi kosketus herättää näytön](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel). Sovellukset [eivät vastaanota kosketuseleitä](https://github.com/seaky/nspanel_pro_tools_apk/issues/91#issuecomment-2143552470), kun näyttö on sammutettu.                                                                                                                                        |
| Noin 3.0.0–3.4 (ilmoitukset vaihtelevat)                                                                                    | 86P       | Ilmoitettu: versiossa 1.11.0 havaittujen useiden etäisyystasojen sijaan läheisyysanturi erottaa [vain kaksi tilaa: lähellä ja kaukana](https://github.com/seaky/nspanel_pro_tools_apk/issues/171#issuecomment-2592840352).                                                                                                                                                                                                                            |
| 3.5–3.7                                                                                                                     | –         | Ilmoitettu: yksi [epäonnistunut päivitys](https://github.com/seaky/nspanel_pro_roottool_apk/issues/11) päätyi palautusvalikkoon, joka pyysi käyttämään äänenvoimakkuus- ja virtapainikkeita.                                                                                                                                                                                                                                                          |
| [4.0.0](https://sonoff.tech/en-us/blogs/news/nspanel-pro-v4-0-0-update-now-supports-f-droid-and-home-assistant-app-install) | –         | Mahdollistaa sovellusten suoran asennuksen, tukee F-Droidia ja sisältää Termuxin. Web Shortcut poistuu vaiheittain käytöstä, joten koontinäyttöä varten on asennettava sovellus.                                                                                                                                                                                                                                                                      |
| Varhaiset 4.x-versiot                                                                                                       | –         | Ilmoitettu: kun käytössä oli toinen aloitusnäyttösovellus, [Zigbee-yhdyskäytävä pysyi offline-tilassa](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3693102958), kunnes alkuperäinen sovellus käynnistettiin tai [valmistajan käynnistyskomentosarja](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3510612164) suoritettiin pääkäyttäjänä. Panel Assistant käyttää tätä komentosarjaa.            |
| [4.0.7](https://forum.ewelink.cc/t/nspanel-pro-v4-0-7-optimized-version-released/205842)                                    | –         | Ilmoitettu: satunnaisia uudelleenkäynnistyksiä, ongelmia virran kytkemisessä, näytönsäästäjän toimimattomuutta Home Assistant Companion -sovelluksen ollessa käynnissä, [kelluva painike](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3899818924), jota ei voi piilottaa, sekä [muiden näkymien päälle avautuva kosketustesti](https://github.com/seaky/nspanel_pro_roottool_apk/issues/16), joka poistuu testien jälkeen. |
| 4.0.12                                                                                                                      | 86P, 120P | 86P-mallin läheisyysanturi ilmoittaa jälleen [useita etäisyystasoja](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4114068984). Ilmoitettu: 120P erottaa edelleen [vain kaksi tilaa: lähellä ja kaukana](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4126078182).                                                                                                                                 |
| [4.1.0](https://forum.ewelink.cc/t/nspanel-pro-v4-1-0-release-new-features-enhancements/206443)                             | –         | Lisää Matter Bridgen ja jakaa Zigbee-laitteet Home Assistantin kanssa MQTT:n kautta. Ilmoitettu: MQTT-välittäjän uudelleenkäynnistyksen jälkeen entiteettien arvot näkyvät tyhjinä seuraavaan muutokseen asti.                                                                                                                                                                                                                                        |
| [4.2.0](https://forum.ewelink.cc/t/nspanel-pro-v4-2-0-officially-released-new-features-enhancements/206900)                 | –         | Lisää sovellusten vaihtajan, aloitusnäyttösovelluksen valinnan ja automaattisen käynnistyksen. Ilmoitettu: jumiutumisia, uudelleenkäynnistyksiä ja Zigbee-verkon aiempaa hitaampaa uudelleenmuodostusta.                                                                                                                                                                                                                                              |
| [4.3.0](https://forum.ewelink.cc/t/nspanel-pro-v4-3-0-officially-released-new-features-enhancements/207281)                 | –         | Lisää näytön, kaiuttimen ja valaistusvoimakkuuden entiteetit MQTT:n kautta. Ilmoitettu: napautukset toimivat kömpelösti ja asetusten muutokset nollaavat lämmitysaikataulut.                                                                                                                                                                                                                                                                          |
| [4.4.0](https://forum.ewelink.cc/t/nspanel-pro-v4-4-0-officially-released-new-features-enhancements/207640)                 | –         | Lisää herätyksen lähestyttäessä sekä äänen tallennuksen mikrofonilla ja toiston kaiuttimella MQTT:n kautta. 120P erottaa edelleen vain kaksi tilaa: lähellä ja kaukana. Ilmoitettu: lämmitys ei sammu tavoitelämpötilassa ja läheisyystunnistus aiheuttaa tikitystä. Kosketusäänien tai läheisyystunnistuksen poistaminen käytöstä saattaa lopettaa tikityksen.                                                                                       |
| 4.5.1 ja 4.5.2                                                                                                              | 86P, 120P | Ilmoitettu: paneeli käynnistyy jatkuvasti uudelleen noin 10–60 minuutin välein.                                                                                                                                                                                                                                                                                                                                                                       |
| 4.6.0                                                                                                                       | –         | Lisää paikallisen verkkoportaalin.                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 4.7.0                                                                                                                       | –         | Ilmoitettu: [alilaitteiden yhteys katkeaa](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) päivityksen jälkeen. Uudelleenkäynnistys palautti yhteyden osaan laitteista, mutta ei kaikkiin.                                                                                                                                                                                                                                              |
| 4.8.0                                                                                                                       | –         | Palautetta ei löytynyt. Vakaudesta ei ole tietoa.                                                                                                                                                                                                                                                                                                                                                                                                     |

Jos läheisyystunnistus muuttuu päivityksen jälkeen, määritä se uudelleen Panel Assistantin ohjatulla toiminnolla.

[Yksi omistaja](https://github.com/seaky/nspanel_pro_tools_apk/discussions/170) sai kaksi USB-Ethernet-sovitinta toimimaan 120P-mallissa. Laiteohjelmiston versiota ei mainittu. Ugreen-sovitin ei toiminut hänen 86P-mallissaan versioilla 2.2 ja 3.5.

<a id="cdn-url-scheme"></a>

## CDN-osoitteiden rakenne

Tarvitset näitä tietoja vain, jos haluat tarkistaa latausosoitteen itse.

```text
Full ROM:  https://global-otadl2bsy.coolkit.cc/<channel>/rom/<INDEX>/<full-rom>
Diff:      https://global-otadl2bsy.coolkit.cc/<channel>/rom-diff/<INDEX>/<diff>
```

| Malli    | SoC      | `<channel>`          | Erotuspäivityksen tiedostonimi  |
| -------- | -------- | -------------------- | ------------------------------- |
| **86P**  | PX30     | `nspanel-pro`        | `CK_<from>_<to>-diff.zip`       |
| **120P** | rk3326-S | `nspanel-pro-ver120` | `CK_<from>_<to>V<apk>-diff.zip` |

`<INDEX>` on kunkin koontiversion oma sarjanumero, jota ei voi päätellä versionumerosta. Kaikilla samaan kohdeversioon johtavilla erotuspäivityksillä on sama indeksi.

Tarkista osoite:

```bash
curl -sS -o /dev/null -D - -r 0-0 -L "<url>"  # 206 + Content-Range total = exists
curl -sS -r 0-3 -L "<url>" | od -An -tx1      # 50 4b 03 04 = real ZIP
```

Jos saat vastauksen **403**, versio saattaa silti löytyä toisesta osoitteesta.
