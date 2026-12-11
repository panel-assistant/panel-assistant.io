---
title: Meta Portal Mini
description: Meta Portal Minin laitetiedot. Tutustu toisen sukupolven 8 tuuman Portaliin ja siihen, mitä Panel Assistantilta voi odottaa samalla Qualcomm QCS605 -alustalla mitatun 10 tuuman Portalin (2. sukupolvi) perusteella.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 tuumaa, 1280 × 800
support: Testaamaton
root: Ei root-oikeuksia. Metan ADB-kytkimen odotetaan riittävän.
webview_ships_with: 'Tämän mallin versiota ei ole selvitetty'
webview_can_reach: 'Ei selvitetty. Vain Metan oman WebView’n salliva tehdaslaiteohjelmiston rajoitus on varmennettu 10 tuuman Portalilla (2. sukupolvi). Tämän mallin rajoitusta ei ole varmennettu.'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Testaamaton.** Panel Assistantia ei ole vielä käytetty yhdelläkään Portal Minillä. Yhden omistajan mukaan laite ilmoittaa koodinimekseen `omni`, joka on sama Android-alusta kuin [10 tuuman Portalissa (2. sukupolvi)](/fi/hardware/panels/meta/portal-10-gen2/). Se saa tällöin Meta Portal -malliston yhteisen profiilin.
:::

Portal Mini on toisen sukupolven pienin Portal. Sen näyttö on 8 tuumaa. Julkaistussa purkuraportissa mainitaan sama Qualcomm **QCS605** -suoritin ja sama muistimäärä kuin mitatussa 10 tuuman mallissa (2. sukupolvi). Sen odotetaan toimivan näyttöä lukuun ottamatta saman mallin tavoin.

|                  | Portal Mini                                           | 10 tuuman Portal (2. sukupolvi), mitattu |
| ---------------- | ----------------------------------------------------- | ---------------------------------------- |
| Näyttö           | 8 tuumaa, 1280×800                                    | 10,1 tuumaa, 1280×800                    |
| Järjestelmäpiiri | Qualcomm QCS605 (TechInsightsin purkuraportti)        | Qualcomm QCS605                          |
| RAM              | 3 Gt LPDDR4X                                          | Noin 3 Gt                                |
| Tallennustila    | 8 Gt                                                  | 6,7 Gt sovelluksille ja tiedoille        |
| Android          | 10                                                    | 10                                       |
| Yhteydet         | Wi-Fi 5, Bluetooth 5.0 ja USB-C kaiutinritilän takana | Wi-Fi, Bluetooth LE ja USB-C             |
| Julkaistu        | 2019                                                  | 2019                                     |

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

Yhteisön selvityksen mukaan Portal Mini (koodinimi `omni`, laiteohjelmisto `3051355900018050`, ydin `4.9.227-perf+`) on testattu CVE-2026-43499-haavoittuvuuden kohde. Katso mahdolliset hyödyt, rajoitukset ja lähde [malliston tietoturvaa ja käyttöönottoa koskevasta kohdasta](/fi/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant ei ole testannut tätä haavoittuvuuden hyödyntämistä riippumattomasti.

[Portal Mini: laiteohjelmistoluettelo](/fi/hardware/firmware/builds/meta-portal-mini-8/) sisältää luetteloidut koontiversiot, Metan alkuperäiset latausosoitteet ja Internet Archiven kopiot.

<a id="sources"></a>

## Lähteet

- [TechInsights, Facebook Portal Mini DT90GB:n purkuraportti](https://www.techinsights.com/products/ddt-2007-804) kertoo QCS605-suorittimesta.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal) kertoo näytön, muistin, tallennustilan, Android-version, yhteydet ja julkaisun.
