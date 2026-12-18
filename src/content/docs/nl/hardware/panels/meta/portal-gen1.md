---
title: Meta Portal (1e generatie) en Portal+ (1e generatie)
description: Hardwaregegevens van de Facebook Portal en Portal+ uit 2018, de eerste Portals op Meta's Android 9-platform. De verschillen tussen de twee modellen en wat bekend is over het gebruik van Panel Assistant.
vendor: Meta
model: Portal (1e generatie), Portal+ (1e generatie)
soc: Niet gepubliceerd
android: '9'
screen: 10,1 inch, 1280 × 800; Portal+ 15,6 inch, 1920 × 1080
support: Niet getest
root: Geen root gedocumenteerd; Meta documenteert een ADB-schakelaar en installatie is niet getest
webview_ships_with: 'Niet vastgesteld voor dit model'
webview_can_reach: 'Niet vastgesteld voor dit model. De beperking tot Meta’s eigen WebView op de originele firmware is bevestigd op de Portal 10" (2e generatie).'
released: '2018'
sold_as_note: '10,1 inch, 1280×800, liggend scherm, twee breedbandluidsprekers'
covers:
  - name: 'Portal+ (1e generatie)'
    note: '15,6 inch, 1920×1080, draaibaar tussen liggende en staande stand, twee tweeters en een woofer van 4 inch'
evidence: [documented]
sidebar:
  label: Portal (1e generatie)
  order: 5
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::note
**Niet getest.** Panel Assistant heeft nog op geen enkele Portal van de eerste generatie gedraaid. Volgens eigenaars melden beide modellen zich als `aloha`, Meta’s Android 9-platform. In Panel Assistant 1.1 heeft elk model een eigen profiel, dat nog niet op een toestel is bevestigd. De paneel-app kiest het profiel voor de Portal (1e generatie) als Android hardwarecode `ohana` doorgeeft. Geeft Android `aloha` door voor zowel apparaat als hardware, dan kiest de app het profiel voor de Portal+ (1e generatie). Een Portal van de eerste generatie die met geen van beide overeenkomt, krijgt het profiel voor de Meta Portal-serie. Installatie en hardwarebediening moeten op deze modellen nog worden getest. De [Portal 10" (2e generatie)](/nl/hardware/panels/meta/portal-10-gen2/) gebruikt een ander platform.
:::

Facebook kondigde de Portal en Portal+ in oktober 2018 samen aan als zijn eerste slimme schermen voor videobellen. Ze kwamen in november in de Verenigde Staten te koop voor respectievelijk 199 en 349 Amerikaanse dollar. Ze hebben dezelfde camera, microfoons en privacybediening en draaien dezelfde op Android gebaseerde software van Meta. De verschillen zitten in het scherm en het geluid. Verkopers noemen alle generaties vaak gewoon ‘Portal’. Controleer daarom het uitgavejaar en het scherm voordat je er een koopt.

<a id="how-the-two-differ"></a>

## Verschillen tussen de twee modellen

|                  | Portal (1e generatie)                                                      | Portal+ (1e generatie)                                                   |
| ---------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Scherm           | 10,1 inch, 1280×800, liggend                                               | 15,6 inch, 1920×1080 (1080p), draaibaar tussen liggende en staande stand |
| Luidsprekers     | Twee breedbandluidsprekers, 10 W                                           | Twee tweeters en een woofer van 4 inch                                   |
| Camera           | 12 MP, beeldhoek van 140°, automatische kadrering en zoom                  | Zelfde                                                                   |
| Microfoons       | Vier                                                                       | Zelfde                                                                   |
| Privacy          | Een knop die de camera en microfoons loskoppelt, en een opklikbare lenskap | Zelfde                                                                   |
| Radio’s          | Wifi en Bluetooth                                                          | Zelfde                                                                   |
| Android          | 9                                                                          | 9                                                                        |
| Processor        | Niet gepubliceerd                                                          | Niet gepubliceerd                                                        |
| Introductieprijs | 199 Amerikaanse dollar                                                     | 349 Amerikaanse dollar                                                   |

<a id="what-this-means-for-a-panel"></a>

## Wat dit betekent voor gebruik als paneel

- **ADB.** Meta noemt de modellen van de eerste generatie in zijn ontwikkelaarsdocumentatie naast de latere modellen bij de schakelaar <span lang="en">**Settings › Debug › ADB Enabled**</span>. De schakelaar is voor deze modellen gedocumenteerd; installatie van de paneelapp erop is nog niet getest. Zie [ADB inschakelen](/nl/hardware/panels/meta/portal-10-gen2/#adb-inschakelen) voor de stappen zoals die op een toestel van de tweede generatie zijn vastgesteld.
- **Android 9** ligt boven Android 8.0, de minimumversie voor Panel Assistant.
- **Sensoren.** Eigenaars melden een omgevingslichtsensor en geen bewegingssensor. Het scherm gaat daarom naar verwachting niet aan bij beweging, zoals Meta's software op de tweede generatie wel doet.
- **De standaard van de Portal+.** Het scherm van de Portal+ draait op een vaste voet en is daardoor bedoeld voor plaatsing op een bureau of plank in plaats van aan de muur.
- **Het Meta-account, ADB na een herstart en het terugzetten naar de fabrieksinstellingen.** De waarnemingen onder [Vóór aankoop](/nl/hardware/panels/meta/portal-10-gen2/#vóór-je-aankoop) zijn afkomstig van de Portal 10" (2e generatie). Controleer dit gedrag afzonderlijk op een toestel van de eerste generatie.

Als je een van deze apparaten hebt, zijn de apparaatcodenaam en Android-versie uit de diagnose van de paneelapp de nuttigste gegevens om [door te geven](https://github.com/panel-assistant/android/issues).

<a id="firmware"></a>

## Firmware en builds

Onderzoek uit de community meldt dat beide modellen van de eerste generatie met `aloha`, firmware `1041515800015050` en kernel `4.4.153+` als doelwit voor CVE-2026-43499 zijn getest. Zie de [opmerking over beveiliging en provisioning voor de familie](/nl/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) voor mogelijke voordelen, beperkingen en de bron. Panel Assistant heeft deze exploit niet onafhankelijk getest.

Elk model heeft een firmwarecatalogus met geïndexeerde builds, de oorspronkelijke download-URL’s van Meta en kopieën in het Internet Archive.

- [Firmware voor de Portal (1e generatie)](/nl/hardware/firmware/builds/meta-portal-10-gen1/).
- [Firmware voor de Portal+ (1e generatie)](/nl/hardware/firmware/builds/meta-portal-plus-gen1/).

<a id="sources"></a>

## Bronnen

- [TechCrunch, oktober 2018](https://techcrunch.com/2018/10/08/facebook-portal/). Introductie, prijzen, camera, microfoons, het draaibare scherm en de woofer van de Portal+, de privacyknop en lenskap, en Android als basis.
- [Review van GearBrain](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html). Schermformaten en resoluties, camera, luidsprekers en Bluetooth.
- [Meta for Developers – Portal instellen voor Android-apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/). De ADB-procedure en Android-versie van elk model.
