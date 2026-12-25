---
title: Aqara Panel Hub S1 Plus
description: Aqara Panel Hub S1 Plus on lukittu alkuperäisellä laiteohjelmistolla, eikä sitä tueta. Laitteistotietoja omistajille, jotka jo käyttävät paneelissa omaa Androidia.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Tutkimus
root: Ei alkuperäisessä laiteohjelmistossa; lukittu käynnistyslatain ja tuotantokäyttöön tarkoitettu user-koontiversio
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, laiteohjelmisto 4.5.80_0016.0017)'
webview_can_reach: 'Omistajan valmistelemassa Androidissa on päivitettävä uudempaan 32-bittiseen armeabi-v7a-WebView-versioon'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant ei tue tätä paneelia Aqaran alkuperäisellä laiteohjelmistolla. Jos et ole vielä ostanut paneelia, [valitse tuettu paneeli](/fi/install/supported-panels/).

Nämä tiedot on tarkoitettu omistajille, jotka jo käyttävät paneelissa omaa Androidia. Tiedot perustuvat laiteohjelmistoon `4.5.80_0016.0017`. Emme ole testanneet fyysistä paneelia. Sovelluksen mukana ei tule tälle paneelille omaa profiilia, joten paneelisovellus käyttäisi Generic-profiilia ilman releiden tai Zigbee-radion ohjausta.

<a id="stock-firmware"></a>

## Alkuperäinen laiteohjelmisto

Paneelissa on lukittu käynnistyslatain ja lukittu Android 10:n tuotantoversio. Asetussovellus `LumiSettings` ei tarjoa käyttäjälle kehittäjäasetuksia tai ADB-kytkintä, eikä asennus ADB:n kautta onnistu ilman root-oikeuksia. Emme tarjoa ohjeita lukituksen avaamiseen, laiteohjelmiston kirjoittamiseen tai korotettujen käyttöoikeuksien hankkimiseen.

<a id="models"></a>

## Mallit

| Tieto                                        | Arvo                                               |
| -------------------------------------------- | -------------------------------------------------- |
| Mallitunnus, kansainvälinen (EU, US, AU, KR) | `lumi.switch.agl003`                               |
| Mallitunnus, Kiina                           | `lumi.switch.acn034`                               |
| Tuotekoodi, Wi-Fi                            | `JYMKP01LM`                                        |
| Tuotekoodi, USB-Ethernet (`eth0`)            | `JYMKP02LM`                                        |
| Piirilevy                                    | `Allwinner/peony_evb2/peony-perf1`, alusta `peony` |

<a id="apps-webview-and-https"></a>

## Sovellukset, WebView ja HTTPS

- **Sovellukset:** Vain 32-bittiset `armeabi-v7a`-koontiversiot toimivat. `arm64-v8a`-koontiversiot eivät toimi.
- **WebView:** Alkuperäinen Chromium `74.0.3729.186` on liian vanha nykyisille Home Assistant -kojelaudoille. Korvaa se [tämän paneelin rivillä](/fi/hardware/guides/update-the-webview/#stock-versions-and-known-working-replacements) mainitulla uudella `armeabi-v7a`-koontiversiolla. Emme ole varmistaneet sen toimivuutta tällä paneelilla. Myös Panel Assistantin sisäänrakennettu renderöijä tarvitsee sen.
- **HTTPS:** Alkuperäinen varmennevarasto sisältää `ISRG Root X1` -varmenteen, mutta `ISRG Root X2` puuttuu. Jos käytät Let's Encryptiä, varmenneketjun on päätyttävä `ISRG Root X1` -juurivarmenteeseen suoraan tai ristiinallekirjoituksen kautta. [Korjaa varmennevirhe](/fi/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="replacing-the-aqara-apps"></a>

## Aqaran sovellusten korvaaminen

Jokaisen käynnistyksen yhteydessä `com.lumi.systemmanager` käynnistää läheisyysanturin komennolla `setprop sys.gateway.config 3`. Poista sovellus käytöstä vain, jos jokin muu suorittaa komennon käynnistyksen yhteydessä. Muuten anturi ei käynnisty koskaan.

Säilytä `com.lumi.settings`, sillä Androidin tavallinen Asetukset-sovellus puuttuu.

Laiteohjelmiston staattisen analyysin perusteella seuraavat sovellukset voisi poistaa käytöstä. Yhdenkään käytöstä poistamista ei ole testattu fyysisellä paneelilla. `com.lumi.ota` on päivityssovellus.

- **Aqara:** `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`
- **Lumi:** `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.lumi.factory`
- **Muut:** `com.goodix.rawdata`, `com.android.gallery3d`

<a id="relays-and-power-metering"></a>

## Releet ja tehon mittaus

Pysäytä ensin valmistajan `ha_*`-taustapalvelut (`sys.svc.gateway=100`), jotka kilpailevat samasta sarjaportista. Irrotettava seinäalusta ohjaa releitä portin `/dev/ttyS3` kautta asetuksilla `115200 8N1`. Suoraa GPIO-ohjausta tai sysfs-solmuja ei ole.

Komento: `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]`

| Resurssitunnus               | Toiminto                                                                              |
| ---------------------------- | ------------------------------------------------------------------------------------- |
| `4.1.85`, `4.2.85`, `4.3.85` | Releet 1–3                                                                            |
| `0.12.85`                    | Kuorman teho (W)                                                                      |
| `0.13.85`                    | Kokonaisenergia                                                                       |
| `8.0.2014`                   | Suojaustila: `0` normaali, `1` ylikuumeneminen (`85 °C`), `2` ylikuormitus (`2200 W`) |
| `8.0.2022`                   | Seinäalustan laiteohjelmiston versio                                                  |

<a id="zigbee-and-thread-radio"></a>

## Zigbee- ja Thread-radio

Pysäytä valmistajan `zigbee_*`-taustapalvelut (`sys.zigbee.ota=21`) ennen kuin käytät radiota suoraan. Radio on Silicon Labs EFR32MG Multi-PAN -radioapuprosessori (RCP).

| Liitäntä  | Arvo                                                      |
| --------- | --------------------------------------------------------- |
| SPI       | `/dev/spidev2.0`, käytössä `4 MHz`, päivityksissä `2 MHz` |
| Keskeytys | `PH19` / `gpio243`                                        |
| Herätys   | `PB8` / `gpio40`                                          |
| Nollaus   | `PB7` / `gpio39`                                          |

<a id="sensors-sound-and-screen"></a>

## Anturit, ääni ja näyttö

- **Läheisyys:** `VI5300`, Androidin `TYPE_PROXIMITY`, **käänteinen binääriarvo** (`1.0` = lähellä, `0.0` = kaukana). Uudelleenkäynnistyksen jälkeen anturi pysyy toimettomana, kunnes `/system/bin/vi5300 -s` suoritetaan (`setprop sys.gateway.config 3`).
- **Etäisyys millimetreinä:** `/dev/vi5300`. `ioctl` `0x8010700c` lukee 16 tavun etäisyystietorakenteen ja `0x4004700f` asettaa laukaisukynnyksen.
- **Ympäristön valo:** `MK6212`, `TYPE_LIGHT`.
- **Ääni:** Kaiutin ja 4-kanavainen digitaalinen mikrofoniryhmä (`AudioRecord`, mikrofonin säätimet `0`–`3` ALSA-kortilla `1`).
- **Näyttö:** Pystytilassa `720x1440` tai vaakatilassa `1440x720`, tiheys `240`.
- **Taustavalo:** `Settings.System.screen_brightness`, `0`–`255`. Vain käyttäjällä `system` on pääsy tiedostoon `/sys/class/leds/lcd-backlight/brightness`.
- **Suorittimen lämpötila:** `/sys/class/thermal/thermal_zone0/temp`, celsiusasteen tuhannesosina.
- **Paneelista puuttuvat:** kamera, kiihtyvyysanturi, gyroskooppi, magnetometri sekä lämpötila- ja kosteusanturit.
