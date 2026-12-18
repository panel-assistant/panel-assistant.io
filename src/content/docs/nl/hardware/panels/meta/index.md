---
title: Meta Portal-serie
description: Welke Meta Portal-modellen met Panel Assistant werken, wat erop werkt, hoe de paneel-app ze herkent en wat je moet weten voordat je een tweedehands of ongeopende Portal koopt als wandpaneel voor Home Assistant.
sourceCommit: 08db8a47ec8dc9404eb3d23533cd5779916c3d63
vendor: Meta
panelIndex: true
sidebar:
  label: Overzicht
  order: 0
---

Bij de opgenomen buildnummers voor de Portal zijn geen firmwareversienotities van Meta gevonden. De firmwarecatalogus bevat pakketmetadata en gearchiveerde downloads. Uit de productaankondigingen van Meta blijkt niet wat er in een bepaalde build is veranderd.

:::note
**Eén model is op het apparaat zelf onderzocht: de [Portal 10" (2e generatie)](/nl/hardware/panels/meta/portal-10-gen2/).** Op die pagina staat wat we hebben gemeten, wat wel en niet werkt en welke stappen bij de installatie belangrijk zijn. De paneel-app ondersteunt Portal-apparaten met beide Portal-profielen vanaf versie 1.0. Oudere versies gebruiken op een Portal het generieke profiel. Panel Assistant 1.1 voegt eigen profielen toe voor de Portal (1e generatie), de Portal+ (1e generatie) en de Portal Go. Alle informatie over de andere modellen op deze pagina komt uit de ontwikkelaarsdocumentatie van Meta en openbare ervaringen van eigenaars. Die informatie is nog niet op een toestel gecontroleerd.
:::

Meta (voorheen Facebook) verkocht de Portal vanaf 2018 als smartdisplay om mee te videobellen. In 2022 stopte het bedrijf met de verkoop van consumentenmodellen ([MobileSyrup, juni 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)). Onder de eigen interface van Meta draait op elke Portal Android. In zijn ontwikkelaarsdocumentatie beschrijft Meta voor elk model de schakelaar **ADB Enabled** onder **Settings › Debug** ([Meta, Portal instellen voor Android-apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)). Dankzij die schakelaar kan Panel Assistant zijn paneel-app installeren. Daarmee is de Portal een van de weinige goedkope, goed verkrijgbare smartdisplays die je zonder root als Home Assistant-paneel kunt gebruiken.

Een tweedehands Portal is vaak voor weinig geld te koop. Je krijgt een degelijk 10-inch scherm, een camera, microfoons, een luidspreker en een privacyschuif. Er gelden wel voorwaarden die je bij een speciaal ontworpen wandpaneel niet hebt. Je Meta-account moet aangemeld blijven en de foutopsporingsverbinding valt weg bij een herstart. Lees vóór je aankoop de [pagina over de Portal 10" (2e generatie)](/nl/hardware/panels/meta/portal-10-gen2/#vóór-je-aankoop).

<a id="also-sold-as"></a>

## Ook verkocht als

Facebook Portal, Meta Portal, Portal (2nd gen), Portal 10", Portal Mini, Portal+, Portal Plus, Portal Go, model WD50JM (de 10" van de 2e generatie), apparaatcodenamen `omni`, `aloha`, `ohana`, `cipher` en `terry`, en Meta's pakketvoorvoegsel `com.facebook.aloha`.

<a id="models-and-support"></a>

## Modellen en ondersteuning

| Model                                                                | Uitgebracht | Scherm                                   | Android | Apparaatcodenaam                     | Status met Panel Assistant                                                                                                                                                                       |
| -------------------------------------------------------------------- | ----------- | ---------------------------------------- | ------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Portal (2e generatie)**                                            | 2019        | 10,1 inch, 1280×800, liggend             | 10      | `omni` (op het apparaat vastgesteld) | **[Voorlopig](/nl/hardware/panels/meta/portal-10-gen2/)**. Eén apparaat getest, met een eigen hardwareprofiel                                                                                    |
| [Portal Mini](/nl/hardware/panels/meta/portal-mini/)                 | 2019        | 8 inch, 1280×800                         | 10      | `omni` (volgens één eigenaar)        | Profiel voor de serie, niet getest                                                                                                                                                               |
| [Portal+ (2e generatie)](/nl/hardware/panels/meta/portal-plus-gen2/) | 2021        | 14 inch, 2160×1440                       | 10      | `cipher` (melding uit de community)  | Niet getest. Profiel voor de serie                                                                                                                                                               |
| [Portal Go](/nl/hardware/panels/meta/portal-go/)                     | 2021        | 10,1 inch, 1280×800, met accu            | 10      | `terry` (melding uit de community)   | Niet getest. Eigen profiel in Panel Assistant 1.1, nog niet op een toestel bevestigd                                                                                                             |
| [Portal (1e generatie)](/nl/hardware/panels/meta/portal-gen1/)       | 2018        | 10,1 inch, 1280×800                      | 9       | `aloha` (volgens eigenaars)          | Niet getest. Eigen profiel in Panel Assistant 1.1, nog niet op een toestel bevestigd. Ouder platform met minder sensoren, naar verluidt met een omgevingslichtsensor maar zonder bewegingssensor |
| [Portal+ (1e generatie)](/nl/hardware/panels/meta/portal-gen1/)      | 2018        | 15,6 inch, 1920×1080, draaibaar          | 9       | `aloha` (volgens eigenaars)          | Niet getest. Eigen profiel in Panel Assistant 1.1, nog niet op een toestel bevestigd                                                                                                             |
| Portal TV                                                            | 2019        | Geen, wordt aangesloten op een televisie | 9       | `ripley` (volgens eigenaars)         | **Niet ondersteund**, want het apparaat heeft geen eigen scherm en ondersteunt zelf geen aanraakinvoer                                                                                           |

De Android-versies komen uit de ontwikkelaarsdocumentatie van Meta. Die noemt Android 10 voor de modellen van de 2e generatie, de Mini en de Go, en Android 9 voor de modellen van de 1e generatie. Beide versies liggen boven de minimumvereiste van Panel Assistant, Android 8.0.

<a id="how-to-tell-which-model-you-have"></a>

## Zo herken je jouw model

Bij de **Portal 10" (2e generatie)** staat modelnummer **WD50JM** op het etiket. Let op dat nummer in tweedehandsadvertenties. Verkopers noemen elke generatie vaak gewoon ‘Portal’, terwijl de 1e generatie een ander, ouder platform gebruikt.

Bij automatische profielselectie gebruikt de paneel-app de apparaatgegevens die Android doorgeeft. De naam die Meta op de doos zet speelt daarbij geen rol.

- Geeft een Portal het model **Portal** en de apparaatcodenaam **`omni`** door, dan herkent de app het apparaat als de Portal 10" (2e generatie) en laadt het [eigen profiel](/nl/hardware/panels/meta/portal-10-gen2/). Dat schakelt de camera, de microfoons en de lichtsensor in zoals bij het onderzoek is vastgesteld.
- In Panel Assistant 1.1 krijgt een Portal die **`terry`** doorgeeft het eigen profiel van de Portal Go. Een Portal van de eerste generatie met hardwarecode **`ohana`** krijgt het profiel van de Portal (1e generatie). Geeft die **`aloha`** door voor zowel apparaat als hardware, dan krijgt die het profiel van de Portal+ (1e generatie). Deze drie profielen zijn nog niet op een toestel bevestigd.
- Elke andere Portal die **`omni`** (het Android 10-platform dat volgens meldingen ook in de Mini zit), **`aloha`** of **`ohana`** (het Android 9-platform van de Portal en Portal+ van de 1e generatie) of **`cipher`** (gemeld voor de Portal+ van de 2e generatie) doorgeeft, krijgt het **profiel voor de Meta Portal-serie**. Daarmee kan het paneel het scherm nog steeds echt uitschakelen en blijft de ondersteuning voor de launcher van Meta beschikbaar. Het paneel controleert zelf of het een camera en microfoon kan gebruiken. Het profiel geeft geen lichtsensor of schermdichtheid op, omdat dit op deze modellen nog niet is gemeten.
- Een Portal die iets anders doorgeeft, waaronder de Portal TV met `ripley`, draait met het [generieke profiel](/nl/install/supported-panels/#elk-ander-android-paneel).

In de diagnosegegevens van de paneel-app zie je welk profiel die heeft gekozen. Heb je een Portal Mini, Portal+ of Portal Go? Dan kun je de apparaatcodenaam en het gekozen profiel [doorgeven](https://github.com/panel-assistant/android/issues). Daarmee help je de vermelding van dat model in de [panelenlijst](/nl/install/supported-panels/) te verifiëren.

<a id="what-applies-to-the-whole-family"></a>

## Wat voor de hele serie geldt

De volgende punten komen uit de documentatie van Meta of hebben te maken met de software die deze modellen delen. Ze zijn bevestigd op de Portal 10" (2e generatie). We verwachten dat ze ook gelden voor de andere modellen, waar ze nog niet zijn bevestigd.

- **ADB staat in de instellingen van Meta.** Je gebruikt hiervoor de Android-ontwikkelaarsopties niet. Je vindt de schakelaar onder **Settings › Debug › ADB Enabled**. Volgens Meta voer je je pincode in als daarom wordt gevraagd. Op het geteste apparaat was dit de pincode die tijdens het instellen voor het Meta-account was aangemaakt.
- **Tijdens het instellen moet je je aanmelden bij Meta.** Pas daarna kun je bij de instellingen. Meta biedt aanmelden via Facebook of WhatsApp aan. Bij ons werkte alleen Facebook. Laat dat account aangemeld zolang je de Portal als paneel gebruikt. Op de [pagina over de Portal 10" (2e generatie)](/nl/hardware/panels/meta/portal-10-gen2/#vóór-je-aankoop) lees je waarom.
- **De originele firmware biedt geen roottoegang.** Portals uit de winkel draaien een vergrendelde productiebuild zonder `su`. Er is geen bekende manier om de bootloader te ontgrendelen. Onderzoek uit de community meldt dat tijdelijke aanpassingen met verhoogde rechten mogelijk zijn op bepaalde builds. Zie [CVE-2026-43499](#cve-2026-43499-and-community-provisioning). Panel Assistant heeft op een Portal geen root nodig. Zelfupdates die root vereisen en bediening op afstand via schermafbeeldingen zijn niet beschikbaar. De geteste Portal draait Android 10. Schermafbeeldingen maken met de toegankelijkheidsfunctie zonder root vereist Android 11.
- **Tijdens het instellen probeert Panel Assistant de pakketcontrole uit te schakelen op Portals die `omni` of `aloha` doorgeven.** Als die controle uitstaat, slaat het Android-installatieprogramma Meta's handtekeningcontrole voor apps en updates over, ook bij updates voor de paneel-app. Tijdens het instellen legt Panel Assistant vast welke instelling bij verwijdering moet worden teruggezet. Staat de pakketcontrole bij de eerste registratie al uit, dan legt Panel Assistant de fabrieksinstelling vast, waarin de controle aanstaat. Via **Van dit paneel verwijderen** probeert Panel Assistant de vastgelegde instelling via netwerk-ADB te herstellen. Mislukt het herstel, dan kan de app nog steeds worden verwijderd.
- **Meta’s eigen WebView.** De geverifieerde originele firmware accepteert alleen Meta’s WebView-provider. Daardoor kan uitsluitend Meta de WebView bijwerken. De geteste Portal 10" (2e generatie) werd geleverd met Chromium **131**. In november 2026 installeerde Meta’s eigen updater WebView 16.0.1 met Chromium **138**. Chromium 138 krijgt geen beveiligingsupdates van Chromium meer. Tot nu toe is geen storing in het dashboard hieraan toegeschreven. Het hieronder beschreven onderzoek uit de community heeft geen geverifieerde manier opgeleverd om WebView bij te werken. Welke versies en grenzen op andere Portal-modellen gelden, is nog niet vastgesteld.
- **Meta bouwt Portal af.** Meta stopte in 2022 met de verkoop van Portals en heeft sindsdien functies geschrapt. Houd er rekening mee dat na verloop van tijd meer diensten van Meta wegvallen, mogelijk ook manieren om je aan te melden. De paneel-app heeft die diensten niet nodig. Alleen Meta heeft zeggenschap over het Meta-account en de ADB-schakelaar die ervan afhangt.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 en onderzoek uit de community

**Stand van zaken op 29 oktober 2026.** [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) werd op 21 mei 2026 gepubliceerd. Door een fout in de rtmutex/futex-vergrendeling van de Linux-kernel kan code die al lokaal draait hogere rechten krijgen. De [officiële CVE-vermelding](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) geeft de kwetsbaarheid de ernst ‘hoog’ met een CVSS 3.1-score van **7.8**. Onbetrouwbare lokale code, zoals een kwaadaardige app, kan zo de controle over het apparaat overnemen. Eigenaars kunnen er ook instellingen mee wijzigen waar ze anders niet bij kunnen.

Onderzoekers uit de community melden dat tijdelijk verhoogde rechten mogelijk zijn op bepaalde Portal-firmwarebuilds. Panel Assistant heeft die meldingen niet onafhankelijk bevestigd. De resultaten gelden alleen voor de genoemde builds. Het onderzoeksproject vermeldt ook de Portal TV. Panel Assistant ondersteunt dat model niet.

Panel Assistant gebruikt nog steeds de [USB-installatie op de originele firmware](/nl/hardware/panels/meta/portal-10-gen2/#panel-assistant-installeren) en biedt geen integratie met de exploit. Het apparaat kan vastlopen of herstarten bij pogingen om de kwetsbaarheid te benutten. Blijvende wijzigingen in de configuratie dichten het beveiligingslek niet. Voor de metingen op de originele firmware en de ondersteuningsstatus van de modellen gelden de gegevens op deze pagina's.

Meer informatie over het onderzoek uit de community staat in de [Engelstalige versie van dit onderdeel](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

## Firmware

In deze catalogi staan de opgenomen builds, de oorspronkelijke downloadlinks van Meta en kopieën in het Internet Archive. De oorspronkelijke URL's zijn ondertekende CDN-links en kunnen verlopen.

- [Portal (1e generatie)](/nl/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1e generatie)](/nl/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2e generatie)](/nl/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/nl/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2e generatie)](/nl/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/nl/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/nl/hardware/firmware/builds/meta-portal-tv/), door Panel Assistant niet ondersteund als paneel.

<a id="sources"></a>

## Bronnen

- De procedure voor **Settings › Debug › ADB Enabled**, de lijst met ondersteunde modellen en de Android-versie per model staan in [Meta for Developers: Portal instellen voor Android-apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/).
- Over het stopzetten van Meta's Portal-modellen voor consumenten berichtte [MobileSyrup in juni 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/).
