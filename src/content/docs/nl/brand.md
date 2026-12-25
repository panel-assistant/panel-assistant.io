---
title: Merkmateriaal
description: Het woordmerk en pictogram van Panel Assistant in alle gangbare formaten en afmetingen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Elke dienst, pagina of app kan deze bestanden gebruiken. Link ernaar of download ze via `https://panel-assistant.io/brand/`. De bestandspaden liggen vast.

![Het woordmerk van Panel Assistant op een witte ondergrond](/brand/wordmark-on-light-96.jpg)

![Het woordmerk van Panel Assistant op een donkere ondergrond](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Bestanden

Voeg een bestandsnaam toe aan `/brand/`, bijvoorbeeld `/brand/icon-square-256.png`.

Een woordmerk is het pictogram met de naam ernaast. `N` is de breedte van een pictogram of de hoogte van het apparaatkader in een woordmerk. Gebruik 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 of 1024.

De donkere achtergrond van de JPEG-bestanden is `#0F1113`.

| Merkelement                                                | Transparant                                                                    | Op een witte of donkere ondergrond                        |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Strak bijgesneden pictogram, 4:3                           | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Vierkant pictogram met een kleine marge                    | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Avatarpictogram met ruimte voor een cirkelvormige uitsnede | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Woordmerk voor een donkere ondergrond                      | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (op een donkere ondergrond)      |
| Woordmerk voor een lichte ondergrond                       | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (op wit)                        |

Een woordmerk is ongeveer `6.67 N` breed.

<a id="the-icon"></a>

## Het pictogram

Verander de kleuren van het pictogram niet, voeg geen contourlijn toe en plaats het niet op een eigen gevulde vorm.

Het apparaatkader is `#607D8B` met een dunne lijn in `#CFD8DC`. Het scherm is `#10284A`, met daarop het huis.

<a id="setting-the-name-yourself"></a>

## Zelf de naam zetten

De kant-en-klare woordmerkbestanden volgen deze regels al. Als je de naam zelf zet, gebruik dan [Sora](https://fonts.google.com/specimen/Sora) met lettergewicht 500 en een letterspatiëring van -1.5 px bij 40 px. Plaats de naam rechts van het beeldmerk (het apparaatkader), met de basislijn op de onderrand van het huis.

Houd bij een beeldmerk met hoogte `H` deze verhoudingen aan:

- **Lettergrootte:** `0.71 H`. Hoofdletters zijn dan ongeveer `0.53 H` hoog.
- **Afstand tussen beeldmerk en naam:** `0.18 H`.
- **Deel van het beeldmerk onder de basislijn:** `0.233 H`. In CSS: `vertical-align: -0.233 × H`.

<a id="pinning-a-version"></a>

## Een versie vastleggen

Bij elke build van de site worden de bestanden opnieuw gegenereerd. Om de versie van je kopie vast te leggen, noteer je bij het downloaden de commit die [/build.json](https://panel-assistant.io/build.json) vermeldt. Je kunt dezelfde bestanden genereren vanuit die commit van [de repository](https://github.com/panel-assistant/panel-assistant.io).

De masterbestanden zijn `src/brand/icon.svg` en `src/brand/name.svg`.

<a id="licences"></a>

## Licenties

Het pictogram bevat het beeldmerk van Home Assistant, dat eigendom blijft van het Home Assistant-project. Het beeldmerk valt niet onder de [Apache 2.0-licentie](https://github.com/panel-assistant/panel-assistant.io/blob/main/LICENSE) van dit project.

Sora is uitgebracht onder de SIL Open Font Licence 1.1. De woordmerkbestanden bevatten de naam als contouren, niet het lettertype.
