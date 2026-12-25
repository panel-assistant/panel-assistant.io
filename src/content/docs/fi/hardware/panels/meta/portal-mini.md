---
title: Meta Portal Mini
description: Ota Panel Assistant käyttöön testaamattomalla 8 tuuman Meta Portal Minillä ja tutustu laitteen tietoihin.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 tuumaa, 1280 × 800
support: Testaamaton
root: Ei root-oikeuksia. Metan ADB-kytkimen odotetaan riittävän.
webview_ships_with: 'Tämän mallin versiota ei ole selvitetty'
webview_can_reach: 'Ei selvitetty. Laiteohjelmisto hyväksyy vain Metan WebView’n, joten vain Meta voi nostaa sen versiota. Tämä tieto perustuu laiteohjelmistoon, eikä sitä ole vielä tarkistettu laitteella.'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Testaamaton.** Panel Assistantia ei ole vielä käytetty yhdelläkään Portal Minillä.

Noudata [10 tuuman Portalin (2. sukupolvi)](/fi/hardware/panels/meta/portal-10-gen2/) ohjeita. Niiden odotetaan toimivan myös tällä mallilla.

<a id="set-it-up"></a>

## Käyttöönotto

1. Lue [Ennen ostamista](/fi/hardware/panels/meta/portal-10-gen2/#before-you-buy). Sinun on pysyttävä kirjautuneena Facebook-tilillesi, tai et ehkä saa ADB:tä enää käyttöön.
2. [Ota ADB käyttöön](/fi/hardware/panels/meta/portal-10-gen2/#enabling-adb) (USB-virheenkorjaus). Oletuksena se poistuu käytöstä uudelleenkäynnistyksen yhteydessä.
3. [Asenna Panel Assistant](/fi/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). Portal Minillä **Zoomaus (%)** on aluksi 100, ei 85. Muuta arvoa vain, jos hallintapaneeli näyttää väärältä.
4. Voit halutessasi ottaa paneelisovelluksessa käyttöön asetuksen **Pidä USB-ADB käytössä**. Se voi palauttaa USB-virheenkorjauksen käyttöön uudelleenkäynnistyksen jälkeen, mutta ei verkkovirheenkorjausta.

Tavalliset [päivitykset](/fi/hardware/panels/meta/portal-10-gen2/#updates) eivät vaadi USB- eivätkä verkkovirheenkorjausta.

Tutustu sitten [toimiviin ominaisuuksiin](/fi/hardware/panels/meta/portal-10-gen2/#what-works), [nykyisiin rajoituksiin](/fi/hardware/panels/meta/portal-10-gen2/#current-limitations) ja [yksityisyyteen](/fi/hardware/panels/meta/portal-10-gen2/#privacy).

Käytä [tehdasasetusten palautusta](/fi/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) vain viimeisenä keinona. Se poistaa kaiken, myös paneelisovelluksen ja sen asetukset. Uudelleenkäyttöönotto vaatii kirjautumisen Metan palveluun.

Yhden omistajan mukaan Portal Mini ilmoittaa koodinimekseen `omni`, joten se saa [Meta Portal -malliston yhteisen profiilin](/fi/hardware/panels/meta/#how-to-tell-which-model-you-have). Jos sinulla on Portal Mini, [ilmoita laitteen koodinimi](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

<a id="hardware"></a>

## Laitetiedot

|                  | Portal Mini                                           |
| ---------------- | ----------------------------------------------------- |
| Näyttö           | 8 tuumaa, 1280×800                                    |
| Järjestelmäpiiri | Qualcomm QCS605                                       |
| RAM              | 3 Gt LPDDR4X                                          |
| Tallennustila    | 8 Gt                                                  |
| Android          | 10                                                    |
| Ääni             | Kaiutin, mikrofonien olemassaoloa ei ole vahvistettu  |
| Yhteydet         | Wi-Fi 5, Bluetooth 5.0 ja USB-C kaiutinritilän takana |
| Julkaistu        | 2019                                                  |

<a id="firmware"></a>

## Laiteohjelmisto

Koontiversiot löytyvät [Portal Minin laiteohjelmistoluettelosta](/fi/hardware/firmware/builds/meta-portal-mini-8/).

Yhteisön selvityksen mukaan [CVE-2026-43499-haavoittuvuuden](/fi/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) hyödyntämistä on testattu laiteohjelmistoversiolla `3051355900018050`. Panel Assistant ei tarvitse tätä hyödyntämismenetelmää eikä ole testannut sitä.

<a id="sources"></a>

## Lähteet

- [TechInsights, Facebook Portal Mini DT90GB:n purkuraportti](https://www.techinsights.com/products/ddt-2007-804) kertoo QCS605-suorittimesta.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal) kertoo näytöstä, muistista, tallennustilasta, Android-versiosta, yhteyksistä ja julkaisusta.
