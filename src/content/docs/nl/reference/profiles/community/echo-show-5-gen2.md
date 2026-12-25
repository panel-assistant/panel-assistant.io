---
title: Echo Show 5 Gen 2 (ervaring van een eigenaar met LineageOS)
description: Wat één eigenaar meldde over een Echo Show 5 uit 2021 met LineageOS 18.1 en wat nog niet is geverifieerd.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Koop je een dashboard voor Home Assistant, kies dan een ander paneel uit de [paneelgids](/nl/install/supported-panels/). Controleer vóór aankoop het exacte model en de firmware. Voor wandpanelen heb je mogelijk ook een inbouwdoos, netspanningsbedrading en een installateur nodig.

Britse prijzen gecontroleerd op 22 november 2026:

- Gebruikte Echo Show 5 uit 2021: [£44.98](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681) inclusief bezorging, in goede staat.
- Nieuwe [Sonoff NSPanel Pro 86P](/nl/hardware/panels/sonoff/nspanel-pro-86p/), een compact wandpaneel voor enkele bedieningselementen: [£75](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/), inclusief standaardbezorging.
- Nieuwe [Shelly Wall Display X2i](/nl/hardware/panels/shelly/wall-display-x2i/), een groter wandpaneel: [£159.99](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/), met gratis standaardbezorging volgens de voorwaarden van de verkoper.

Heb je al een Echo Show 5 uit 2021 (tweede generatie, `cronos`), controleer dan welke software erop draait:

- **Fire OS (de eigen software van Amazon):** wordt niet ondersteund, dus gebruik het apparaat als Echo. Het project biedt geen ondersteuning voor het installeren van LineageOS, het onderhouden van community-ROM’s of het herstellen van het apparaat.
- **LineageOS 18.1 (een communityversie van Android 11):** je kunt een conceptprofiel uitproberen. Dat is een bestand met instellingen. Eén eigenaar meldde dat de paneelapp (ha-paneld) goed draaide. Het project heeft dat nog niet op een apparaat kunnen bevestigen.

<a id="try-the-draft-profile"></a>

## Het conceptprofiel uitproberen

1. Download het conceptprofiel voor `cronos` dat bij jouw versie van de paneelapp hoort:
   - **1.1.0-rc1 of nieuwer:** dit [bestand](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) is het conceptprofiel voor 1.1. Paneelapp 1.0 weigert het.
   - **1.0:** het oudere [conceptprofiel voor 1.0](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml) gebruikt ook `brightness-zero` om het scherm uit te schakelen. Het controleert niet op LineageOS en vereist dat apps roottoegang kunnen krijgen. Het profiel komt alleen overeen als Android het model meldt als `AMZN Echo Show 5 (2nd Generation)`, inclusief `AMZN`.
2. Volg de [stappen voor handmatige import](/nl/reference/profiles/community/#trying-a-community-profile-safely).
3. Controleer na het herstarten van de paneelapp het actieve profiel en de verbinding met Home Assistant. Test elke schermfunctie die je nodig hebt voordat je het paneel onbeheerd achterlaat.

<a id="what-is-unverified"></a>

## Wat nog niet is geverifieerd

De meldingen uit juli 2026 gaan over één exemplaar. De app draaide met het profiel Generic en een later, voorlopig ingebouwd profiel herkende het apparaat. Het volgende is nog niet geverifieerd:

- de verbinding met Home Assistant, het dashboard en de aanraakbediening
- dimmen, slaapstand en ontwaken
- omgevingslichtmetingen
- het huidige conceptprofiel
- andere Echo Show-modellen en de Kids-editie

De gemelde waarden voor de achtergrondverlichting tonen niet aan dat er een ondersteunde helderheidsdriver is of waar de veilige hardwaregrenzen liggen. Het gemelde exemplaar heeft een scherm van 5,5 inch en 1 GB RAM.

Lees het [eerste rapport](https://github.com/panel-assistant/android/issues/28), de [aanvullende diagnostiek](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919) en de [ruwe waarnemingen](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989) van de eigenaar.

<a id="profiles-in-panel-assistant-11"></a>

## Profielen in Panel Assistant 1.1

Voor de MT8163-familie zijn er drie profielen die je alleen via import kunt gebruiken. Download de laatste twee uit de [profielenmap](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) en volg dezelfde importstappen:

| Profiel                                       | Revisie | Modellen                                                                                                         | Opmerkingen                                                                                                       |
| --------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `community-cronos-lineageos18.yaml`           | `1.2.0` | `cronos`                                                                                                         | `setting_defaults.dashboard_zoom: 85` voor het scherm van 960×480                                                 |
| `community-amazon-echo-show-lineageos18.yaml` | `1.1.0` | Echo Show 5: `checkers` (eerste generatie), `cronos` (tweede generatie); Echo Show 8: `crown` (eerste generatie) | Solteam `JSA1214`-sensor                                                                                          |
| `community-amazon-echo-spot-lineageos18.yaml` | `1.0.0` | Echo Spot van de eerste generatie `rook`, rond scherm van 2,5 inch (480×480)                                     | TI `OPT3001`-sensor voor alleen omgevingslicht, `sensors.proximity: false`, geen service voor de camera-afdekking |

`rook` is niet de Echo Show 8 van de tweede generatie. Voor alle drie de profielen gelden dezelfde regels:

- **Herkenning:** zowel `ro.product.system.device` als de buildidentiteit van LineageOS moet overeenkomen (`ro.build.display.id` of `ro.lineage.device`). De standaardversie van Fire OS komt nooit overeen.
- **Bediening:** de profielen werken zonder roottoegang (de zogeheten zero-rootmodus) (`platform.su_form: none`, `platform.app_can_su: false`). De `AccessibilityService` van Android regelt tikken op afstand, het maken van schermafbeeldingen en de bediening van de navigatiebalk.
- **Scherm uitschakelen:** de standaardinstelling is `brightness-zero`. Het is niet getest of het scherm met `accessibility-lock` ontwaakt bij aanraking of dat je op een volumeknop moet drukken.
- **Camera-afdekking:** de app kan de stand van de fysieke privacyschakelaar op de Show 5/8 uitlezen, maar nooit wijzigen.
