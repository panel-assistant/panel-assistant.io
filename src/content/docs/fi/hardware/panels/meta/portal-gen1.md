---
title: Meta Portal (1. sukupolvi) ja Portal+ (1. sukupolvi)
description: Vuoden 2018 Facebook Portal ja Portal+ Android 9:llä, mallien erot ja ohjeet Panel Assistantin kokeiluun.
vendor: Meta
model: Portal (1. sukupolvi), Portal+ (1. sukupolvi)
soc: Qualcomm Snapdragon 835 (MSM8998)
android: '9'
screen: 10,1 tuumaa, 1280 × 800; Portal+ 15,6 tuumaa, 1920 × 1080
support: Ei testattu
root: Root-oikeuksia ei ole dokumentoitu; Meta on dokumentoinut ADB-kytkimen. Asennusta ei ole testattu
webview_ships_with: 'Ei tiedossa tämän mallin osalta'
webview_can_reach: 'Vain valmistajan versio: laiteohjelmisto hyväksyy vain Metan WebView’n. Tämä tieto on luettu laiteohjelmistosta, eikä sitä ole vielä tarkistettu laitteella. Metan tälle mallille tarjoamaa uusinta versiota ei ole selvitetty'
released: '2018'
sold_as_note: '10,1 tuuman 1280×800-näyttö vaaka-asennossa; kaksi laajakaistakaiutinta'
covers:
  - name: 'Portal+ (1st gen)'
    note: '15,6 tuuman 1920×1080-näyttö, joka kääntyy vaaka- ja pystyasentoon; kaksi diskanttikaiutinta ja 4 tuuman bassokaiutin'
evidence: [documented]
sidebar:
  label: Portal (1. sukupolvi)
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Ei testattu.** Kukaan ei ole vielä käyttänyt Panel Assistantia ensimmäisen sukupolven (2018) Portalilla tai Portal+:lla. Asennus ja laitteiston ohjaus on vielä testattava.

<a id="if-you-want-to-try-one"></a>

## Jos haluat kokeilla jompaakumpaa mallia

1. Tarkista ennen ostamista [julkaisuvuosi ja näyttö](/fi/hardware/panels/meta/#models-and-support). 10 tuuman mallissa (2. sukupolvi) on samankokoinen näyttö, mutta sen tunnus on **WD50JM** ja siinä on kolmiasentoinen yksityisyyskytkin.
2. Lue [Ennen ostamista](/fi/hardware/panels/meta/portal-10-gen2/#before-you-buy) -osiosta Meta-tilistä ja ADB:n toiminnasta uudelleenkäynnistyksen jälkeen sekä tutustu [tehdasasetusten palautusohjeisiin](/fi/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset). Ohjeet koskevat 10 tuuman mallia (2. sukupolvi), jonka laitteisto on erilainen. Tarkista siis jokainen kohta omalla laitteellasi.
3. Jotta voit asentaa sovelluksen tietokoneeltasi, ota käyttöön **Settings › Debug › ADB Enabled**. Meta on dokumentoinut asetuksen molemmille malleille. Noudata [ADB-ohjeita](/fi/hardware/panels/meta/portal-10-gen2/#enabling-adb), jotka on tarkistettu toisen sukupolven laitteella.
4. Kokeile [USB-asennusta](/fi/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). Sitä ei ole testattu näillä malleilla.
5. [Lähetä laitteistoraportti](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) ja liitä siihen paneelisovelluksen diagnostiikasta laitteen koodinimi ja Android-versio.

<a id="how-the-two-differ"></a>

## Mallien erot

|             | Portal (1. sukupolvi)                                                                        | Portal+ (1. sukupolvi)                                  |
| ----------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Näyttö      | 10,1 tuumaa, 1280×800, vaaka-asento                                                          | 15,6 tuumaa, 1920×1080, kääntyy vaaka- ja pystyasentoon |
| Kaiuttimet  | Kaksi laajakaistaelementtiä, 10 W                                                            | Kaksi diskanttikaiutinta ja 4 tuuman bassokaiutin       |
| Kamera      | 12 MP, 140° näkökenttä                                                                       | Sama                                                    |
| Mikrofonit  | Neljä                                                                                        | Samat                                                   |
| Yksityisyys | Painike, joka kytkee kameran ja mikrofonit irti, sekä paikalleen napsautettava linssinsuojus | Samat                                                   |
| Radiot      | Wi-Fi ja Bluetooth                                                                           | Samat                                                   |
| Suoritin    | Qualcomm Snapdragon 835 (MSM8998)                                                            | Sama                                                    |

Portal+:ssa on kiinteä jalusta, joten se sopii pöydälle tai hyllylle, ei seinälle.

<a id="what-to-expect"></a>

## Mitä voit odottaa

- **Android.** Molemmissa malleissa on Android 9, joka ylittää Panel Assistantin vähimmäisvaatimuksen 8.0.
- **Anturit.** Omistajien mukaan laitteissa on ympäristön valoa mittaava anturi mutta ei liikeanturia, joten älä odota laitteen heräävän liikkeestä.
- **Profiilit.** Panel Assistant 1.1:ssä kummallakin mallilla on oma profiili, jota ei ole vielä varmennettu laitteella. Omistajien mukaan molemmat mallit ilmoittavat nimekseen `aloha`, joten paneelisovellus tarkistaa myös laitteiston nimen:

| Androidin ilmoittamat tiedot                               | Profiili               |
| ---------------------------------------------------------- | ---------------------- |
| Laitteisto `ohana`                                         | Portal (1. sukupolvi)  |
| Laite ja laitteisto `aloha`                                | Portal+ (1. sukupolvi) |
| Ei kumpikaan edellisistä ensimmäisen sukupolven Portalissa | Meta Portal -mallisto  |

<a id="firmware"></a>

## Laiteohjelmisto

Mallikohtaiset koontiversiot ja lataukset:

- [Portal (1. sukupolvi)](/fi/hardware/firmware/builds/meta-portal-10-gen1/)
- [Portal+ (1. sukupolvi)](/fi/hardware/firmware/builds/meta-portal-plus-gen1/)

Yhteisön tutkimuksen mukaan CVE-2026-43499-haavoittuvuuden hyväksikäyttöä on testattu molemmilla malleilla laiteohjelmistoversiolla `1041515800015050`. Panel Assistant ei tarvitse eikä käytä tätä menetelmää, eikä se ole testannut sitä. Katso [koontiversiot, riskit ja lähde](/fi/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Lähteet

- [TechCrunch, lokakuu 2018](https://techcrunch.com/2018/10/08/facebook-portal/)
- [GearBrainin arvostelu](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)
- [Meta: Portalin käyttöönotto Android-sovelluksille](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)
