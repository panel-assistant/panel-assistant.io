---
title: Meta Portal Go
description: Mitä Panel Assistantilta voi odottaa vuoden 2021 akkukäyttöisessä 10,1 tuuman Meta Portal Gossa? Ei vielä testattu.
vendor: Meta
model: Portal Go
soc: Ei julkaistu
android: '10'
screen: 10,1 tuumaa, 1280 × 800
support: Testaamaton
root: Ei root-oikeuksia. Metan ADB-kytkimen odotetaan riittävän.
webview_ships_with: 'Tämän mallin versiota ei ole selvitetty'
webview_can_reach: 'Ei selvitetty. Laiteohjelmisto hyväksyy vain Metan oman WebView’n, joten vain Meta voi päivittää sen uudempaan versioon. Tämä käy ilmi laiteohjelmistosta, mutta sitä ei ole vielä tarkistettu laitteella.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Testaamaton:** Panel Assistantia ei ole vielä käytetty yhdelläkään Portal Go -laitteella. Alla olevat linkit vievät testaamamme [10 tuuman Portalin (2. sukupolvi)](/fi/hardware/panels/meta/portal-10-gen2/) ohjeisiin. Useimpien ohjeiden pitäisi päteä myös tähän malliin, sillä molemmissa on sama Metan ohjelmisto ja Android 10.

Portal Gossa kaksi asiaa saattaa toimia eri tavalla:

- **Versiota 1.1.0-rc2 aiemmissa versioissa laite saattaa hylätä sovelluspäivitykset.** Aiemmat versiot eivät poista käytöstä Metan sovellustarkistusta, näytönsäästäjää eivätkä ylöspyyhkäisypalkkia laitteilla, joiden koodinimi on `terry`. Yhteisön selvitysten mukaan se on tämän mallin koodinimi.
- **Tehdasasetusten palautus ei välttämättä onnistu.** Palautus aloitetaan irrottamalla virtajohto, ja tässä mallissa on akku. Palautus poistaa kaikki tiedot, ja uusi käyttöönotto vaatii kirjautumisen Meta-tilille.

<a id="setup"></a>

## Käyttöönotto

1. Lue [Ennen ostamista](/fi/hardware/panels/meta/portal-10-gen2/#before-you-buy). Meta-tilillä on pysyttävä kirjautuneena, tai et ehkä saa ADB:tä enää käyttöön.
2. [Ota ADB käyttöön](/fi/hardware/panels/meta/portal-10-gen2/#enabling-adb), jotta voit asentaa sovelluksen tietokoneelta USB-C-datakaapelilla. USB-C-portti on kumisuojuksen takana.
3. [Asenna Panel Assistant](/fi/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Valinnainen: valitse paneelin **Määritä**-sivun **Järjestelmä**-osion lisäasetuksista **Pidä USB-ADB käytössä**. Uudelleenkäynnistyksen jälkeen toiminto voi ottaa USB-virheenkorjauksen taas käyttöön, mutta ei verkkovirheenkorjausta.

Katso myös [toimivat ominaisuudet](/fi/hardware/panels/meta/portal-10-gen2/#what-works), [nykyiset rajoitukset](/fi/hardware/panels/meta/portal-10-gen2/#current-limitations), [päivitykset](/fi/hardware/panels/meta/portal-10-gen2/#updates), [yksityisyys](/fi/hardware/panels/meta/portal-10-gen2/#privacy) ja [tehdasasetusten palautus](/fi/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

<a id="camera-voice-and-battery"></a>

## Kamera, puhe ja akku

Mitään näistä ei ole tarkistettu Portal Golla.

- **Kamera ja puheavustaja:** molemmat ovat aluksi poissa käytöstä. Voit ottaa ne käyttöön **Määritä**-sivulla, jos Android ilmoittaa, että laitteessa on kamera ja mikrofoni.
- **Akku:** Home Assistantiin pitäisi tulla akun varaustason, tilan, lämpötilan ja kunnon anturit sekä binäärianturi **Ulkoinen virransyöttö kytketty**. Tämä edellyttää Panel Assistantin versiota 1.1 ja paneelia, joka ilmoittaa koodinimekseen `terry`.

Jos omistat Portal Gon, [lähetä meille](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) [laitteen ilmoittama koodinimi](/fi/hardware/panels/meta/#how-to-tell-which-model-you-have).

<a id="hardware"></a>

## Laitteisto

|                  | Portal Go                                         |
| ---------------- | ------------------------------------------------- |
| Näyttö           | 10,1 tuumaa, 1280×800                             |
| Järjestelmäpiiri | Ei julkaistu                                      |
| Kamera           | 12 MP, ultralaajakulma                            |
| Ääni             | Neljä mikrofonia, kaksi kaiutinta ja bassokaiutin |
| Virta            | 44 Wh:n akku, lataustelakka                       |
| Android          | 10                                                |
| Julkaistu        | 2021                                              |

<a id="firmware"></a>

## Laiteohjelmisto

[Portal Gon koontiversiot ja lataukset](/fi/hardware/firmware/builds/meta-portal-go/).

Yhteisön selvitysten mukaan CVE-2026-43499-haavoittuvuutta on testattu laitteella, jonka koodinimi on `terry`, laiteohjelmisto `5051355900018050` ja ydin `4.9.227-perf+`. Panel Assistant ei tarvitse eikä käytä tätä haavoittuvuutta, eikä sen hyödyntämistä ole testattu Panel Assistant -projektissa. Katso [tietoturvahuomautus](/fi/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Lähteet

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) ja [Metan tekniset tiedot](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): näyttö, kamera, ääni ja akku.
- [Meta for Developers](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android-versio, ADB ja USB-C-portti.
