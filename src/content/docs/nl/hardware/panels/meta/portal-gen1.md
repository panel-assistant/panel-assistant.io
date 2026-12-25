---
title: Meta Portal (1e generatie) en Portal+ (1e generatie)
description: De Facebook Portal en Portal+ uit 2018 met Android 9, de verschillen tussen beide modellen en hoe je Panel Assistant kunt uitproberen.
vendor: Meta
model: Portal (1e generatie), Portal+ (1e generatie)
soc: Qualcomm Snapdragon 835 (MSM8998)
android: '9'
screen: 10,1 inch, 1280 × 800; Portal+ 15,6 inch, 1920 × 1080
support: Niet getest
root: Geen root gedocumenteerd; Meta beschrijft een ADB-schakelaar en de installatie is niet getest
webview_ships_with: 'Niet vastgesteld voor dit model'
webview_can_reach: 'Alleen van de fabrikant: de firmware accepteert alleen Meta’s eigen WebView. Dit blijkt uit de firmware en is nog niet op een toestel gecontroleerd. Het is niet bekend welke WebView-versie Meta voor dit model als nieuwste aanbiedt'
released: '2018'
sold_as_note: '10,1 inch, 1280×800, liggend scherm, twee breedbandluidsprekers'
covers:
  - name: 'Portal+ (1st gen)'
    note: '15,6 inch, 1920×1080, draaibaar tussen liggende en staande stand, twee tweeters en een woofer van 4 inch'
evidence: [documented]
sidebar:
  label: Portal (1e generatie)
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Niet getest.** Niemand heeft Panel Assistant nog op een Portal of Portal+ van de eerste generatie (2018) laten draaien. Installatie en hardwarebediening moeten nog worden getest.

<a id="if-you-want-to-try-one"></a>

## Als je er een wilt uitproberen

1. Controleer vóór aankoop het [jaar van uitgave en het scherm](/nl/hardware/panels/meta/#models-and-support). De 10" (2e generatie) heeft hetzelfde schermformaat, maar een label met **WD50JM** en een privacyschuif met drie standen.
2. Lees [Vóór aankoop](/nl/hardware/panels/meta/portal-10-gen2/#before-you-buy) voor informatie over het Meta-account en ADB na een herstart. Lees ook de stappen om het toestel [terug te zetten naar de fabrieksinstellingen](/nl/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset). Deze informatie geldt voor de 10" (2e generatie), die andere hardware heeft. Controleer daarom elk punt op je eigen toestel.
3. Schakel **Instellingen › Foutopsporing › ADB ingeschakeld** in zodat je computer de app kan installeren. Meta beschrijft deze optie voor beide modellen. Volg de [stappen voor ADB](/nl/hardware/panels/meta/portal-10-gen2/#enabling-adb), die op een toestel van de tweede generatie zijn gecontroleerd.
4. Probeer de [installatie via USB](/nl/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). Die is op deze modellen nog niet getest.
5. [Stuur een hardwarerapport in](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) met de codenaam van het apparaat en de Android-versie uit de diagnose van de paneelapp.

<a id="how-the-two-differ"></a>

## Verschillen tussen de twee modellen

|              | Portal (1e generatie)                                                      | Portal+ (1e generatie)                                           |
| ------------ | -------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Scherm       | 10,1 inch, 1280×800, liggend                                               | 15,6 inch, 1920×1080, draaibaar tussen liggende en staande stand |
| Luidsprekers | Twee breedbandluidsprekers, 10 W                                           | Twee tweeters en een woofer van 4 inch                           |
| Camera       | 12 MP, beeldhoek van 140°                                                  | Hetzelfde                                                        |
| Microfoons   | Vier                                                                       | Hetzelfde                                                        |
| Privacy      | Een knop die de camera en microfoons loskoppelt, en een opklikbare lenskap | Hetzelfde                                                        |
| Radio’s      | Wifi en Bluetooth                                                          | Hetzelfde                                                        |
| Processor    | Qualcomm Snapdragon 835 (MSM8998)                                          | Hetzelfde                                                        |

De Portal+ heeft een vaste voet en is daardoor geschikt voor een bureau of plank, maar niet voor aan de muur.

<a id="what-to-expect"></a>

## Wat je kunt verwachten

- **Android.** Beide modellen draaien op Android 9, een hogere versie dan de minimaal vereiste Android 8.0 voor Panel Assistant.
- **Sensoren.** Eigenaars melden een omgevingslichtsensor, maar geen bewegingssensor. Verwacht dus niet dat het scherm bij beweging aangaat.
- **Profielen.** Panel Assistant 1.1 heeft voor elk model een eigen profiel. Beide profielen moeten nog op een toestel worden bevestigd. Volgens eigenaars melden beide modellen zich als `aloha`, dus controleert de paneelapp ook de hardwarenaam:

| Android meldt                                    | Profiel                |
| ------------------------------------------------ | ---------------------- |
| Hardware `ohana`                                 | Portal (1e generatie)  |
| Apparaat en hardware `aloha`                     | Portal+ (1e generatie) |
| Geen van beide op een Portal van de 1e generatie | Meta Portal-serie      |

## Firmware

Builds en downloads per model:

- [Portal (1e generatie)](/nl/hardware/firmware/builds/meta-portal-10-gen1/)
- [Portal+ (1e generatie)](/nl/hardware/firmware/builds/meta-portal-plus-gen1/)

Onderzoekers uit de community melden dat ze een exploit voor CVE-2026-43499 op beide modellen hebben getest met firmware `1041515800015050`. Panel Assistant heeft deze exploit niet nodig, gebruikt hem niet en heeft hem niet getest. Zie [de builds, risico’s en bron](/nl/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Bronnen

- [TechCrunch, oktober 2018](https://techcrunch.com/2018/10/08/facebook-portal/)
- [Review van GearBrain](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)
- [Meta: Portal instellen voor Android-apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)
