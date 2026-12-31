---
title: Meta Portal -mallisto
description: Mitkä Meta Portal -mallit toimivat Panel Assistantin kanssa, miten erotat ne toisistaan ja mitä on hyvä tietää ennen käytetyn laitteen ostamista.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
vendor: Meta
panelIndex: true
sidebar:
  label: Yleiskatsaus
  order: 0
---

Jos olet ostamassa Portalia, etsi mallia **Portal 10" (2. sukupolvi)**, jonka mallinumero on **WD50JM**. Se on ainoa testaamamme Portal. Meta-tilin on pysyttävä kirjautuneena. Lue ensin [Ennen ostamista](/fi/hardware/panels/meta/portal-10-gen2/#before-you-buy), sillä käyttöönotossa tarvittava virheenkorjausyhteys (ADB) ei oletusarvoisesti säily uudelleenkäynnistyksen jälkeen.

<a id="models-and-support"></a>

## Mallit ja tuki

| Malli                                                                     | Julkaisuvuosi | Näyttö                                 | Android | Laitteen koodinimi                | Panel Assistant -tuki                                                          |
| ------------------------------------------------------------------------- | ------------- | -------------------------------------- | ------- | --------------------------------- | ------------------------------------------------------------------------------ |
| **[Portal 10" (2. sukupolvi)](/fi/hardware/panels/meta/portal-10-gen2/)** | 2019          | 10,1 tuumaa, 1280×800                  | 10      | `omni` (mitattu)                  | **Alustava**. Yksi laite testattu                                              |
| [Portal Mini](/fi/hardware/panels/meta/portal-mini/)                      | 2019          | 8 tuumaa, 1280×800                     | 10      | `omni` (yhden omistajan raportti) | Testaamatta. Malliston yhteinen profiili                                       |
| [Portal+ (2. sukupolvi)](/fi/hardware/panels/meta/portal-plus-gen2/)      | 2021          | 14 tuumaa, 2160×1440                   | 10      | `cipher` (yhteisön raportti)      | Testaamatta. Malliston yhteinen profiili                                       |
| [Portal Go](/fi/hardware/panels/meta/portal-go/)                          | 2021          | 10,1 tuumaa, 1280×800, akkukäyttöinen  | 10      | `terry` (yhteisön raportti)       | Testaamatta                                                                    |
| [Portal (1. sukupolvi)](/fi/hardware/panels/meta/portal-gen1/)            | 2018          | 10,1 tuumaa, 1280×800                  | 9       | `aloha` (omistajien raportit)     | Testaamatta. Raporttien mukaan laitteessa on valoanturi, mutta ei liikeanturia |
| [Portal+ (1. sukupolvi)](/fi/hardware/panels/meta/portal-gen1/)           | 2018          | 15,6 tuumaa, 1920×1080, kääntyvä       | 9       | `aloha` (omistajien raportit)     | Testaamatta                                                                    |
| Portal TV                                                                 | 2019          | Ei omaa näyttöä, liitetään televisioon | 9       | `ripley` (omistajien raportit)    | **Ei tuettu**. Laitteessa ei ole omaa näyttöä eikä kosketusohjausta            |

Portal-profiilit vaativat paneelisovelluksen version 1.0 tai uudemman. Version 1.1 profiileja ei ole vielä varmennettu laitteella. Testaamattomien mallien tiedot ovat peräisin Metalta ja julkisista raporteista.

<a id="set-up-a-portal"></a>

## Portalin käyttöönotto

:::caution
**Pidä Meta-tili kirjautuneena äläkä poista Metan käyttöönottosovellusta käytöstä.** Kun poistimme tilin ja poistimme sovelluksen käytöstä, ADB-kytkin katosi testatusta Portalista. Se saatiin takaisin vain [palauttamalla tehdasasetukset laitteen painikkeilla](/fi/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset), mikä poistaa kaikki tiedot.
:::

Nämä ohjeet toimivat 10 tuuman mallissa (2. sukupolvi). Niiden toimivuutta muissa malleissa ei ole varmennettu. [Metan ohjeissa kerrotaan ADB-kytkimestä](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) kaikkien mallien osalta.

Vaiheessa 3 Panel Assistant yrittää poistaa Androidin pakettien varmennuksen käytöstä Portaleissa, jotka ilmoittavat koodinimekseen `omni` tai `aloha`. Versiosta 1.1.0-rc2 alkaen se tekee näin myös `cipher`- ja `terry`-malleissa. Aiemmissa versioissa nämä mallit saattavat hylätä sovelluspäivitykset. Kun varmennus on poistettu käytöstä, Android ohittaa Metan allekirjoitustarkistuksen sovellusten ja päivitysten asennuksessa.

**Poista tästä paneelista** yrittää palauttaa asetuksen verkko-ADB:n kautta, mutta sovelluksen poistaminen voi jatkua, vaikka palautus epäonnistuisi.

1. Kirjaudu käyttöönoton aikana Meta-tilille Facebookin kautta, sillä WhatsApp ei toiminut testissämme. Kieltäydy laiteohjelmiston latauksesta, jos mahdollista, sillä Meta ei ole julkaissut ohjeita aiempaan versioon palaamiseen.
2. Avaa **Asetukset › Virheenkorjaus** ja napauta [**ADB käytössä**](/fi/hardware/panels/meta/portal-10-gen2/#enabling-adb). Anna pyydettäessä PIN-koodi, jonka asetit Meta-tilille käyttöönoton aikana.
3. Asenna paneelisovellus Home Assistantista [USB-asennusohjelmalla](/fi/install/install-over-usb/).

<a id="how-to-tell-which-model-you-have"></a>

## Näin tunnistat mallisi

Etsi 10 tuuman mallin (2. sukupolvi) tarrasta mallinumero **WD50JM**. Myyjät kutsuvat usein kaikkien sukupolvien laitteita pelkästään nimellä ”Portal”. Vanhemmassa Portalissa (1. sukupolvi) on samankokoinen näyttö, mutta siitä puuttuu kolmiasentoinen yksityisyyssuojan liukukytkin.

Jos sinulla on jokin muu malli, vertaa näyttöä [yllä olevan taulukon](#models-and-support) tietoihin.

Asennuksen jälkeen näet paneelisovelluksen [diagnostiikasta](/fi/manage/troubleshooting/), minkä profiilin sovellus valitsi. Koodinimi on sulkeissa `Device=`-rivin lopussa. Omistajien mukaan molempien ensimmäisen sukupolven mallien koodinimi on `aloha`, joten sovellus tarkistaa myös laitteiston nimen.

| Androidin ilmoittamat tiedot                    | Profiili                                                                 |
| ----------------------------------------------- | ------------------------------------------------------------------------ |
| Malli **Portal** ja laite `omni`                | [Portal 10" (2. sukupolvi)](/fi/hardware/panels/meta/portal-10-gen2/)    |
| `terry`                                         | Portal Go, versiosta 1.1 alkaen                                          |
| Laitteisto `ohana`                              | Portal (1. sukupolvi), versiosta 1.1 alkaen                              |
| Sekä laite että laitteisto `aloha`              | Portal+ (1. sukupolvi), versiosta 1.1 alkaen                             |
| Muu `omni`, `aloha` tai `ohana` taikka `cipher` | Meta Portal -malliston yhteinen profiili                                 |
| Kaikki muut, myös `ripley`                      | [Yleisprofiili](/fi/install/supported-panels/#every-other-android-panel) |

Malliston yhteisellä profiililla näytön voi sammuttaa kokonaan. Paneelisovellus tarkistaa itse, onko laitteessa kamera, mikrofoni ja valoanturi.

Jos omistat testaamattoman mallin, [ilmoita](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) sen koodinimi ja profiili.

<a id="limits-to-expect"></a>

## Käytön rajoitukset

- **Root-oikeuksia ei tarvita.** Alkuperäisellä laiteohjelmistolla varustetuissa Portaleissa niitä ei ole. Jos Androidin asennuskehote jää näkyviin paneelisovelluksen [päivityksen](/fi/hardware/panels/meta/portal-10-gen2/#updates) aikana, napauta **Asenna**.
- **Etänäkymä:** Versiosta 1.1 alkaen voit katsella sisäänrakennettua kojelautaa ja napauttaa sen kohteita Home Assistantista, kun kojelauta on näkyvissä paneelissa. Muut näkymät vaativat root-oikeudet tai Android 11:n. Testatussa Portalissa ei ole kumpaakaan.
- **Vain Meta voi päivittää WebView’n** varmennetussa tehdaslaiteohjelmistossa. Testatussa Portalissa oli toimitettaessa Chromium **131**, ja marraskuussa 2026 Meta päivitti sen versioon **138**.
- **Chromium 138 ei enää saa Chromiumin tietoturvakorjauksia.** Tiedossamme ei ole yhtään sen aiheuttamaa kojelaudan toimintahäiriötä. Muiden mallien WebView-versioita ei ole varmennettu.
- [Meta lopetti Portalien myynnin vuonna 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). On odotettavissa, että yhä useampi Metan palvelu ja mahdollisesti myös kirjautuminen lakkaa toimimasta. Paneelisovellus ei ole riippuvainen näistä palveluista.
- **Vain Meta hallitsee tiliä**, ja ADB-kytkin edellyttää tilin käyttöä. Sama koskee käyttöönottoa tehdasasetusten palautuksen jälkeen.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 ja yhteisön käyttöönottomenetelmä

Panel Assistant ei tarvitse eikä käytä tätä menetelmää. Sen kokeileminen voi jumittaa laitteen tai käynnistää sen uudelleen.

[CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) on Linux-ytimen haavoittuvuus, jonka avulla haitallinen sovellus voi ottaa laitteen hallintaansa. Sen [vakavuusluokitus on korkea](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json), CVSS 3.1 **7.8**.

[Yhteisön selvityksessä](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) haavoittuvuutta hyödynnetään tilapäisten korotettujen käyttöoikeuksien saamiseen Portaleissa. Selvityksen tekijä [ilmoittaa testanneensa seuraavat koontiversiot](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models) 29. lokakuuta 2026 mennessä:

| Malli                                  | Laiteohjelmiston koontiversio |
| -------------------------------------- | ----------------------------- |
| Portal ja Portal+ (1. sukupolvi)       | `1041515800015050`            |
| Portal 10" (2. sukupolvi), Portal Mini | `3051355900018050`            |
| Portal+ (2. sukupolvi)                 | `4051355900018050`            |
| Portal Go                              | `5051355900018050`            |

Emme ole testanneet näitä koontiversioita. Menetelmä ei välttämättä toimi muissa koontiversioissa.

- **Projektin suosittelema `kiosk`-esiasetus korvaa Panel Assistantin.** Se asentaa toisen sovelluksen ja määrittää sen aloitusnäytöksi ja laitteen omistajaksi (Device Owner), poistaa Meta-tilit ja poistaa palveluja käytöstä.
- **Menetelmä ei korjaa haavoittuvuutta.** Selvityksessä ei ole löydetty varmennettua tapaa päivittää WebView’ta.

<a id="firmware"></a>

## Laiteohjelmisto

Koontiversiot, Metan latauslinkit ja Internet Archiven kopiot. Metan linkit voivat vanhentua.

- [Portal (1. sukupolvi)](/fi/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1. sukupolvi)](/fi/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2. sukupolvi)](/fi/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/fi/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2. sukupolvi)](/fi/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/fi/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/fi/hardware/firmware/builds/meta-portal-tv/).

<a id="also-sold-as"></a>

## Muita myyntinimiä

Facebook Portal, Portal Plus.
