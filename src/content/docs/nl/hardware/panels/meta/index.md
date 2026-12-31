---
title: Meta Portal-serie
description: Welke Meta Portal-modellen met Panel Assistant werken, hoe je ze uit elkaar houdt en wat je moet weten voordat je een tweedehands Portal koopt.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
vendor: Meta
panelIndex: true
sidebar:
  label: Overzicht
  order: 0
---

Wil je een Portal kopen? Zoek dan naar de **Portal 10" (2e generatie)**, model **WD50JM**. Dit is de enige Portal die we hebben getest. Je moet aangemeld blijven met een Meta-account. Lees eerst [Vóór je aankoop](/nl/hardware/panels/meta/portal-10-gen2/#before-you-buy). De foutopsporingsverbinding (ADB) die je bij het instellen gebruikt, valt standaard weg bij een herstart.

<a id="models-and-support"></a>

## Modellen en ondersteuning

| Model                                                                     | Uitgebracht | Scherm                                   | Android | Apparaatcodenaam                     | Status met Panel Assistant                                                 |
| ------------------------------------------------------------------------- | ----------- | ---------------------------------------- | ------- | ------------------------------------ | -------------------------------------------------------------------------- |
| **[Portal 10" (2e generatie)](/nl/hardware/panels/meta/portal-10-gen2/)** | 2019        | 10,1 inch, 1280×800                      | 10      | `omni` (op het apparaat vastgesteld) | **Voorlopig**. Eén apparaat getest                                         |
| [Portal Mini](/nl/hardware/panels/meta/portal-mini/)                      | 2019        | 8 inch, 1280×800                         | 10      | `omni` (volgens één eigenaar)        | Niet getest. Profiel voor de serie                                         |
| [Portal+ (2e generatie)](/nl/hardware/panels/meta/portal-plus-gen2/)      | 2021        | 14 inch, 2160×1440                       | 10      | `cipher` (melding uit de community)  | Niet getest. Profiel voor de serie                                         |
| [Portal Go](/nl/hardware/panels/meta/portal-go/)                          | 2021        | 10,1 inch, 1280×800, met accu            | 10      | `terry` (melding uit de community)   | Niet getest                                                                |
| [Portal (1e generatie)](/nl/hardware/panels/meta/portal-gen1/)            | 2018        | 10,1 inch, 1280×800                      | 9       | `aloha` (volgens eigenaars)          | Niet getest. Naar verluidt met een lichtsensor maar zonder bewegingssensor |
| [Portal+ (1e generatie)](/nl/hardware/panels/meta/portal-gen1/)           | 2018        | 15,6 inch, 1920×1080, draaibaar          | 9       | `aloha` (volgens eigenaars)          | Niet getest                                                                |
| Portal TV                                                                 | 2019        | Geen, wordt aangesloten op een televisie | 9       | `ripley` (volgens eigenaars)         | **Niet ondersteund**. Geen eigen scherm of aanraakinvoer                   |

Voor de Portal-profielen heb je versie 1.0 of hoger van de paneel-app nodig. De werking van de profielen uit versie 1.1 is nog niet op een apparaat bevestigd. De gegevens over niet-geteste modellen komen van Meta en uit openbare meldingen.

<a id="set-up-a-portal"></a>

## Een Portal instellen

:::caution
**Blijf aangemeld met je Meta-account en schakel de installatie-app van Meta niet uit.** Toen we het account verwijderden en die app uitschakelden, verdween de ADB-schakelaar op de geteste Portal. Alleen met een [hardwarereset](/nl/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) kregen we de schakelaar terug. Daarmee wis je alles.
:::

Deze stappen werkten op de 10" (2e generatie). Of ze op andere modellen werken, is nog niet bevestigd. [Meta beschrijft de ADB-schakelaar](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) voor elk model.

In stap 3 probeert Panel Assistant de pakketcontrole van Android uit te schakelen op Portals die `omni` of `aloha` doorgeven. Vanaf 1.1.0-rc2 gebeurt dit ook op `cipher` en `terry`. Bij eerdere versies kunnen die modellen app-updates weigeren. Android slaat na het uitschakelen van de pakketcontrole Meta's handtekeningcontrole voor apps en updates over.

Met **Van dit paneel verwijderen** probeert Panel Assistant de instelling via netwerk-ADB te herstellen. Als dat mislukt, kan de verwijdering doorgaan.

1. Meld je tijdens het instellen via Facebook aan bij Meta, want WhatsApp werkte bij ons niet. Weiger de firmwaredownload als dat kan, want Meta beschrijft nergens hoe je terug kunt gaan naar de vorige versie.
2. Open **Instellingen › Foutopsporing** en tik op [**ADB ingeschakeld**](/nl/hardware/panels/meta/portal-10-gen2/#enabling-adb). Voer als daarom wordt gevraagd de pincode in die je tijdens het instellen voor je Meta-account hebt gekozen.
3. Installeer de paneel-app vanuit Home Assistant met het [USB-installatieprogramma](/nl/install/install-over-usb/).

<a id="how-to-tell-which-model-you-have"></a>

## Zo herken je jouw model

Bij de 10" (2e generatie) staat **WD50JM** op het etiket. Verkopers noemen elke generatie vaak gewoon ‘Portal’. De oudere Portal (1e generatie) heeft hetzelfde schermformaat, maar mist de privacyschuif met drie standen.

Vergelijk bij elk ander model het scherm met [de tabel hierboven](#models-and-support).

Na de installatie zie je in de [diagnosegegevens](/nl/manage/troubleshooting/) van de paneel-app welk profiel de app heeft gekozen. De codenaam staat tussen haakjes aan het einde van de regel `Device=`. Volgens eigenaars gebruiken beide modellen van de 1e generatie de codenaam `aloha`. Daarom controleert de app ook de hardwarenaam.

| Wat Android doorgeeft                               | Profiel                                                               |
| --------------------------------------------------- | --------------------------------------------------------------------- |
| Model **Portal** en apparaat `omni`                 | [Portal 10" (2e generatie)](/nl/hardware/panels/meta/portal-10-gen2/) |
| `terry`                                             | Portal Go, vanaf versie 1.1                                           |
| Hardware `ohana`                                    | Portal (1e generatie), vanaf versie 1.1                               |
| Apparaat en hardware `aloha`                        | Portal+ (1e generatie), vanaf versie 1.1                              |
| Elke andere `omni`, `aloha` of `ohana`, of `cipher` | Meta Portal-serie                                                     |
| Alle andere waarden, waaronder `ripley`             | [Generiek](/nl/install/supported-panels/#every-other-android-panel)   |

Met het profiel voor de serie kun je het scherm volledig uitschakelen. De paneel-app controleert zelf of er een camera, microfoon en lichtsensor aanwezig zijn.

Heb je een niet-getest model? [Geef dan de codenaam en het profiel door](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

<a id="limits-to-expect"></a>

## Beperkingen om rekening mee te houden

- **Je hebt geen root nodig.** Portals met de originele firmware hebben geen roottoegang. Blijft tijdens een [update](/nl/hardware/panels/meta/portal-10-gen2/#updates) van de paneel-app het installatievenster van Android in beeld, tik dan op **Installeren**.
- **Weergave op afstand**. Vanaf versie 1.1 kun je het ingebouwde dashboard vanuit Home Assistant bekijken en bedienen door erop te tikken zolang het in beeld is. Voor andere schermen heb je root of Android 11 nodig. De geteste Portal heeft geen van beide.
- **Alleen Meta kan de WebView bijwerken** op de geverifieerde originele firmware. De geteste Portal werd geleverd met Chromium **131**. In november 2026 werkte Meta die versie bij naar **138**.
- **Chromium 138 krijgt geen beveiligingsupdates van Chromium meer.** We kennen geen dashboardstoringen die hierdoor zijn veroorzaakt. De WebView-versies op andere modellen zijn niet geverifieerd.
- [Meta stopte in 2022 met de verkoop van Portals](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). Houd er rekening mee dat meer diensten van Meta zullen wegvallen en dat je je mogelijk niet meer kunt aanmelden. De paneel-app heeft die diensten niet nodig.
- **Alleen Meta heeft zeggenschap over het account**. Zowel de ADB-schakelaar als het instellen na een fabrieksreset zijn afhankelijk van dat account.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 en de installatiemethode van de community

Panel Assistant heeft deze methode niet nodig en gebruikt die ook niet. Bij een poging kan het apparaat vastlopen of opnieuw opstarten.

[CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) is een fout in de Linux-kernel waardoor een kwaadaardige app de controle over het apparaat kan overnemen. De kwetsbaarheid heeft de [ernstclassificatie ‘hoog’](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) en een CVSS 3.1-score van **7.8**.

[Onderzoek uit de community](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) gebruikt de kwetsbaarheid om tijdelijk verhoogde rechten op Portals te krijgen. De auteur [meldt de volgende builds te hebben getest](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models) (stand van 29 oktober 2026).

| Model                                  | Firmwarebuild      |
| -------------------------------------- | ------------------ |
| Portal en Portal+ (1e generatie)       | `1041515800015050` |
| Portal 10" (2e generatie), Portal Mini | `3051355900018050` |
| Portal+ (2e generatie)                 | `4051355900018050` |
| Portal Go                              | `5051355900018050` |

We hebben deze builds niet getest. Op andere builds werkt de methode mogelijk niet.

- **De aanbevolen voorinstelling `kiosk` vervangt Panel Assistant.** Die installeert een andere app als startscherm en Device Owner, verwijdert Meta-accounts en schakelt diensten uit.
- **De methode verhelpt de kwetsbaarheid niet.** Het onderzoek heeft geen manier opgeleverd om de WebView te upgraden.

## Firmware

Hier vind je builds, downloads van Meta en kopieën in het Internet Archive. De links van Meta kunnen verlopen.

- [Portal (1e generatie)](/nl/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1e generatie)](/nl/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2e generatie)](/nl/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/nl/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2e generatie)](/nl/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/nl/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/nl/hardware/firmware/builds/meta-portal-tv/).

<a id="also-sold-as"></a>

## Ook verkocht als

Facebook Portal, Portal Plus.
