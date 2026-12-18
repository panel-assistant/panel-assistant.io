---
title: Meta Portal Go
description: Meta Portal Gon laitetiedot. Tutustu vuoden 2021 akkukäyttöiseen 10,1 tuuman Portaliin ja siihen, mitä Panel Assistantilta voi odottaa 10 tuuman Portalin (2. sukupolvi) mittausten perusteella.
vendor: Meta
model: Portal Go
soc: Ei julkaistu
android: '10'
screen: 10,1 tuumaa, 1280 × 800
support: Testaamaton
root: Ei root-oikeuksia. Metan ADB-kytkimen odotetaan riittävän.
webview_ships_with: 'Tämän mallin versiota ei ole selvitetty'
webview_can_reach: 'Ei selvitetty. Vain Metan oman WebView’n salliva tehdaslaiteohjelmiston rajoitus on varmennettu 10 tuuman Portalilla (2. sukupolvi). Tämän mallin rajoitusta ei ole varmennettu.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Testaamaton.** Panel Assistantia ei ole vielä käytetty yhdelläkään Portal Go -laitteella, eikä projekti ole nähnyt laitteen ilmoittamaa Android-koodinimeä. Panel Assistant 1.1:ssä Portal Go:lla on oma profiili, jonka paneelisovellus valitsee, kun laite ilmoittaa yhteisön selvityksissä mainitun koodinimen `terry`. Profiilia ei ole vielä varmennettu laitteella. Se pitää kameran ja mikrofonin poissa käytöstä, kunnes ne on tarkistettu kyseisellä mallilla. Koska profiili määrittää akun, paneeli tarjoaa Home Assistantille akun varaustason, lataustilan, lämpötilan ja kunnon anturit sekä binäärianturin **Ulkoinen virransyöttö kytketty**.
:::

Vuoden 2021 Portal Go on kannettava Portal. Sen näyttö on samankokoinen kuin 10 tuuman mallissa (2. sukupolvi), 10,1 tuumaa ja 1280×800. Siinä on 44 Wh:n akku ja lataustelakka. Seinäpaneelina se olisi yleensä telakassa. Tällöin akun kannalta on olennaista, että jatkuvasti päällä oleva paneeli pitää akun täyteen ladattuna. Metan ADB-dokumentaatio kattaa mallin, jonka USB-C-portti on kumisuojuksen takana.

|                  | Portal Go                                         | 10 tuuman Portal (2. sukupolvi), mitattu |
| ---------------- | ------------------------------------------------- | ---------------------------------------- |
| Näyttö           | 10,1 tuumaa, 1280×800                             | 10,1 tuumaa, 1280×800                    |
| Järjestelmäpiiri | Ei julkaistu                                      | Qualcomm QCS605                          |
| Kamera           | 12 MP, ultralaajakulma                            | 13 MP:n kenno                            |
| Ääni             | Neljä mikrofonia, kaksi kaiutinta ja bassokaiutin | Kaksi mikrofonia, yksi kaiutin           |
| Virta            | 44 Wh:n akku, lataustelakka                       | Verkkolaite                              |
| Android          | 10                                                | 10                                       |
| Julkaistu        | 2021                                              | 2019                                     |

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

Yhteisön selvityksen mukaan Portal Go (koodinimi `terry`, laiteohjelmisto `5051355900018050`, ydin `4.9.227-perf+`) on testattu CVE-2026-43499-haavoittuvuuden kohde. Katso mahdolliset hyödyt, rajoitukset ja lähde [malliston tietoturvaa ja käyttöönottoa koskevasta kohdasta](/fi/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant ei ole testannut tätä haavoittuvuuden hyödyntämistä riippumattomasti.

[Portal Go: laiteohjelmistoluettelo](/fi/hardware/firmware/builds/meta-portal-go/) sisältää luetteloidut koontiversiot, Metan alkuperäiset latausosoitteet ja Internet Archiven kopiot.

<a id="sources"></a>

## Lähteet

- [Tech Advisor, Portal Go](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) ja [Meta, Portal Gon tekniset tiedot](https://www.meta.com/gb/portal/products/portal-go/tech-specs/) kuvaavat näytön, kameran, äänen ja akun.
- [Meta for Developers, Portalin käyttöönotto Android-sovelluksia varten](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) kertoo Android-version, ADB-menettelyn ja USB-C-portin.
