---
title: Meta Portal+ (2. sukupolvi)
description: Meta Portal+:n (2. sukupolvi) laitetiedot ja käyttöönotto-ohjeiden linkit. Tätä vuoden 2021 14 tuuman Portalia ei ole testattu Panel Assistantin kanssa.
vendor: Meta
model: Portal+ (2. sukupolvi)
soc: Ei julkaistu
android: '10'
screen: 14 tuumaa, 2160 × 1440
support: Testaamaton
root: Ei root-oikeuksia. Metan ADB-kytkimen odotetaan riittävän.
webview_ships_with: 'Tämän mallin versiota ei ole selvitetty'
webview_can_reach: 'Ei selvitetty. Laiteohjelmisto hyväksyy vain Metan oman WebView’n, joten vain Meta voi päivittää sen uudempaan versioon. Tämä tieto on peräisin laiteohjelmistosta, eikä sitä ole vielä tarkistettu laitteella.'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2. sukupolvi)
  order: 3
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Ei testattu Panel Assistantin kanssa.**

Noudata testatun [10 tuuman Portalin (2. sukupolvi)](/fi/hardware/panels/meta/portal-10-gen2/) ohjeita. Niiden odotetaan sopivan myös tähän malliin, koska molemmissa on sama Metan ohjelmisto ja Android 10.

<a id="setup-and-use"></a>

## Käyttöönotto ja käyttö

1. Lue [Ennen ostamista](/fi/hardware/panels/meta/portal-10-gen2/#before-you-buy). Meta-tilillä on pysyttävä kirjautuneena, ja oletuksena ADB poistuu käytöstä uudelleenkäynnistyksessä.
2. [Ota ADB käyttöön](/fi/hardware/panels/meta/portal-10-gen2/#enabling-adb).
3. [Asenna Panel Assistant](/fi/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Valinnainen vaihe Meta Portal -malliston profiililla: ota **Pidä USB-ADB käytössä** käyttöön **Määritä**-sivun **Järjestelmä**-lisäasetuksissa. Asetus voi ottaa USB-virheenkorjauksen uudelleen käyttöön uudelleenkäynnistyksen jälkeen, mutta ei verkkovirheenkorjausta.
5. [Lähetä Portalin ilmoittama laitteen koodinimi](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md). Emme ole itse vielä nähneet tämän mallin ilmoittamaa koodinimeä.

Sovellus [valitsee profiilinsa](/fi/hardware/panels/meta/#how-to-tell-which-model-you-have) automaattisesti. Jos Portal+ ilmoittaa koodinimen `cipher` tai `omni`, sovellus käyttää Meta Portal -malliston yhteistä profiilia. Muuten se käyttää yleisprofiilia.

Yhteisön selvitysten mukaan tämän mallin koodinimi on `cipher`. Versiota 1.1.0-rc2 aiemmissa versioissa Panel Assistant ei poista Metan sovellustarkistusta käytöstä `cipher`-laitteilla, joten sovelluspäivitykset saatetaan hylätä.

Viimeisenä keinona voi kokeilla 10 tuuman mallin [tehdasasetusten palautusta](/fi/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset), jonka odotetaan toimivan myös tässä mallissa. Se poistaa kaiken, ja laitteen ottaminen uudelleen käyttöön vaatii kirjautumisen Meta-tilille.

<a id="hardware"></a>

## Laitteisto

|                  | Portal+ (2. sukupolvi)                                                 |
| ---------------- | ---------------------------------------------------------------------- |
| Näyttö           | 14 tuumaa, 2160×1440, vaakasuuntainen, kallistettava jalusta           |
| Järjestelmäpiiri | Ei julkaistu                                                           |
| Kamera           | 12 MP, 131°:n kuvakulma                                                |
| Ääni             | Neljä mikrofonia, kaksi kaiutinta ja bassokaiutin                      |
| Yksityisyys      | Kameran ja mikrofonin sammutuspainike, sisäänrakennettu kameran suojus |
| Verkko           | Kaksitaajuuksinen Wi-Fi, Bluetooth 5.1                                 |

Katso vertailun vuoksi [10 tuuman mallin tekniset tiedot](/fi/hardware/panels/meta/portal-10-gen2/#specifications). Kääntyvällä 15,6 tuuman näytöllä varustettu malli on [Portal+ (1. sukupolvi)](/fi/hardware/panels/meta/portal-gen1/).

<a id="firmware"></a>

## Laiteohjelmisto

[Laiteohjelmistoluettelosta](/fi/hardware/firmware/builds/meta-portal-plus-gen2/) löydät koontiversiot ja latauslinkit.

Yhteisön selvitysten mukaan CVE-2026-43499-haavoittuvuutta on testattu laiteohjelmistolla `4051355900018050`, jonka ydin on `4.9.227-perf+`. Panel Assistant ei tarvitse haavoittuvuuden hyödyntämistä, emmekä ole testanneet sitä. Katso [rajoitukset ja lähde](/fi/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Lähteet

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) ja [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics): näyttö, kamera, yksityisyysasetukset ja langattomat yhteydet.
- [Meta for Developers: Portalin käyttöönotto Android-sovelluksia varten](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): Android-versio ja ADB:n käyttöönotto.
