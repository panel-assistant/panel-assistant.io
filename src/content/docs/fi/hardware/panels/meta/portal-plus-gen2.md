---
title: Meta Portal+ (2. sukupolvi)
description: Meta Portal+:n (2. sukupolvi) laitetiedot. Tutustu vuoden 2021 14 tuuman Portaliin ja siihen, mitä Panel Assistantilta voi odottaa 10 tuuman Portalin (2. sukupolvi) mittausten perusteella.
vendor: Meta
model: Portal+ (2. sukupolvi)
soc: Ei julkaistu
android: '10'
screen: 14 tuumaa, 2160 × 1440
support: Testaamaton
root: Ei root-oikeuksia. Metan ADB-kytkimen odotetaan riittävän.
webview_ships_with: 'Tämän mallin versiota ei ole selvitetty'
webview_can_reach: 'Ei selvitetty. Vain Metan oman WebView’n salliva tehdaslaiteohjelmiston rajoitus on varmennettu 10 tuuman Portalilla (2. sukupolvi). Tämän mallin rajoitusta ei ole varmennettu.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2. sukupolvi)
  order: 3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Testaamaton.** Panel Assistantia ei ole vielä käytetty yhdelläkään Portal+ (2. sukupolvi) -laitteella, eikä projekti ole nähnyt laitteen ilmoittamaa Android-koodinimeä. Paneelisovellus valitsee Meta Portal -malliston yhteisen profiilin, jos laite ilmoittaa yhteisön selvityksissä mainitun koodinimen `cipher` tai koodinimen `omni`. Muuten se käyttää Generic-profiilia.
:::

Portal+ (2. sukupolvi) on vuoden 2021 suurinäyttöinen Portal. Sen 14 tuuman vaakasuuntainen näyttö istuu kallistettavassa jalustassa. Malli korvasi kääntyvällä 15,6 tuuman näytöllä varustetun [Portal+:n (1. sukupolvi)](/fi/hardware/panels/meta/portal-gen1/). Meta ei ole julkaissut tietoa suorittimesta. Laitteessa toimii sama Android 10:een pohjautuva Portal-ohjelmisto kuin 10 tuuman mallissa (2. sukupolvi). Paneelikäytössä olennaiset erot ovat suurempi, tarkempi näyttö ja kamera.

|                  | Portal+ (2. sukupolvi)                                       | 10 tuuman Portal (2. sukupolvi), mitattu |
| ---------------- | ------------------------------------------------------------ | ---------------------------------------- |
| Näyttö           | 14 tuumaa, 2160×1440, vaakasuuntainen, kallistettava jalusta | 10,1 tuumaa, 1280×800                    |
| Järjestelmäpiiri | Ei julkaistu                                                 | Qualcomm QCS605                          |
| Kamera           | 12 MP, 131°:n kuvakulma                                      | 13 MP:n kenno                            |
| Yksityisyys      | Kameran ja mikrofonin sammutuspainike, sisäinen kamerasuojus | Kolmiasentoinen liukukytkin              |
| Verkko           | Kaksitaajuuksinen Wi-Fi, Bluetooth 5.1                       | Wi-Fi, Bluetooth LE                      |
| Android          | 10                                                           | 10                                       |
| Julkaistu        | 2021                                                         | 2019                                     |

<a id="setup-and-use"></a>

## Käyttöönotto ja käyttö

<span lang="en">Everything below was measured on the [Portal 10" (2nd gen)](/fi/hardware/panels/meta/portal-10-gen2/) and is expected to apply here, because this model runs the same Meta software on the same Android 10 platform.</span> Näitä asioita ei ole tarkistettu tällä mallilla. Katso linkitetyn sivun kohdat:

- [Ennen ostamista](/fi/hardware/panels/meta/portal-10-gen2/#before-you-buy) kertoo Meta-tilistä, jolla pitää pysyä kirjautuneena, sekä ADB:stä, jonka käyttö ei jatku uudelleenkäynnistyksen jälkeen.
- [ADB:n käyttöönotto](/fi/hardware/panels/meta/portal-10-gen2/#enabling-adb) ja [Panel Assistantin asennus](/fi/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
- [Toimivat ominaisuudet](/fi/hardware/panels/meta/portal-10-gen2/#what-works) ja [nykyiset rajoitukset](/fi/hardware/panels/meta/portal-10-gen2/#current-limitations).
- [Päivitykset](/fi/hardware/panels/meta/portal-10-gen2/#updates), [yksityisyys](/fi/hardware/panels/meta/portal-10-gen2/#privacy) ja [tehdasasetusten palautus](/fi/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

Paneelisovellus valitsee ensimmäisellä käynnistyskerralla profiilin Portalin ilmoittamien tietojen perusteella. Katso [miten paneelisovellus tunnistaa Portalin](/fi/hardware/panels/meta/#how-to-tell-which-model-you-have). Tämän mallin ilmoittama laitekoodinimi on hyödyllisin tieto, jonka omistaja voi [lähettää](https://github.com/panel-assistant/android/issues).

<a id="firmware"></a>

## Laiteohjelmisto

Yhteisön selvityksen mukaan Portal+ (2. sukupolvi) (koodinimi `cipher`, laiteohjelmisto `4051355900018050`, ydin `4.9.227-perf+`) on testattu CVE-2026-43499-haavoittuvuuden kohde. Katso mahdolliset hyödyt, rajoitukset ja lähde [malliston tietoturvaa ja käyttöönottoa koskevasta kohdasta](/fi/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant ei ole testannut tätä haavoittuvuuden hyödyntämistä riippumattomasti.

[Portal+ (2. sukupolvi): laiteohjelmistoluettelo](/fi/hardware/firmware/builds/meta-portal-plus-gen2/) sisältää luetteloidut koontiversiot, Metan alkuperäiset latausosoitteet ja Internet Archiven kopiot.

<a id="sources"></a>

## Lähteet

- [Reviewedin käyttökokemus](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) ja [Stuffin arvio](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics) kuvaavat näytön, kameran, yksityisyyssäädöt ja radiot.
- [Meta for Developers, Portalin käyttöönotto Android-sovelluksia varten](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) kertoo Android-version ja ADB-menettelyn.
