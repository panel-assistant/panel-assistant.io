---
title: Merkmateriaal
description: Het woordmerk en pictogram van Panel Assistant, beschikbaar op vaste paden in alle gangbare formaten en afmetingen, met de regel voor hun gezamenlijke plaatsing.
sourceCommit: fc5da1e65d428c762dfa5ce69e66941d67a8508e
---

Het woordmerk en pictogram van Panel Assistant worden vanuit `https://panel-assistant.io/brand/` aangeboden als een vaste set bestanden op voorspelbare paden, zodat elke dienst, pagina of app ze kan gebruiken zonder zelf varianten te tekenen. De app en de Home Assistant-integratie kopiëren hun eigen pictogrammen en woordmerken uit deze set.

![Het woordmerk van Panel Assistant op een witte ondergrond](/brand/wordmark-on-light-96.jpg)

![Het woordmerk van Panel Assistant op een donkere ondergrond](/brand/wordmark-on-dark-96.jpg)

## Bestanden

Elk bestand heeft als pad `/brand/` gevolgd door een van deze namen. `N` is een van de waarden 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 en 1024: de breedte van een pictogram, of de hoogte van het beeldmerk in een woordmerk. PNG- en WEBP-bestanden zijn transparant; een JPEG kan dat niet zijn en wordt daarom op wit of op een donkere ondergrond (`#0F1113`) getekend.

| Merkelement                                                                                                                     | Transparant                                                                    | Op een ondergrond                                         |
| ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Pictogram, strak bijgesneden: het apparaatkader, 4:3                                                                            | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Pictogram, vierkant: het kader in een vierkant met een kleine marge                                                             | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Pictogram voor een avatar met cirkelvormige uitsnede. Het kader en de vrije ring eromheen liggen binnen de ingeschreven cirkel. | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Woordmerk met lichte letters voor een donkere ondergrond                                                                        | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (op een donkere ondergrond)      |
| Woordmerk met donkere letters voor een lichte ondergrond                                                                        | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (op wit)                        |

Het strak bijgesneden pictogram met breedte `N` is `N` bij `0.75 N`. Het woordmerk met een beeldmerkhoogte van `N` is ongeveer `6.67 N` breed.

## De vaste combinatie

De naam is gezet in [Sora](https://fonts.google.com/specimen/Sora) met lettergewicht 500 en krappe letterspatiëring (-1.5 px bij 40 px), en staat rechts van het beeldmerk met de basislijn op de onderrand van het huis. Bij een beeldmerkhoogte van `H`:

- is de naam `0.71 H` hoog (40 naast 56);
- is de afstand tussen het beeldmerk en de naam `0.18 H` (10 bij 56);
- hangt het beeldmerk `0.233 H` onder de basislijn, wat overeenkomt met het deel van het kader onder het huis, dus krijgt het beeldmerk in CSS naast de naam `vertical-align: -0.233 × H`.

In de woordmerkbestanden is de naam al op deze manier gezet. Als je de naam zelf zet, behoud dan deze verhoudingen en het lettertype; pas de onderlinge balans niet op het oog aan.

## Het pictogram

Het beeldmerk is een apparaatkader in `#607D8B` met een haarlijn in `#CFD8DC` rond een scherm in `#10284A`, met daarop het huis. Gebruik het zoals het is: verander de kleuren niet, voeg geen contourlijn toe en plaats het niet op een eigen gevulde vorm. Gebruik voor een cirkelvormige avatar de avatarbestanden, die ruimte laten voor de uitsnede.

## Een kopie maken

Elk bestand wordt bij elke build van de site gegenereerd uit de masterbestanden in de websiterepository, `src/brand/icon.svg` en `src/brand/name.svg`. Om een kopie op een vaste versie vast te leggen, noteer je welke build van de site deze heeft geleverd: [/build.json](https://panel-assistant.io/build.json) vermeldt de commit, en dezelfde bestanden kunnen worden gegenereerd vanuit die commit van [de repository](https://github.com/panel-assistant/panel-assistant.io).

Het pictogram bevat het beeldmerk van Home Assistant, dat eigendom blijft van het Home Assistant-project en niet onder de licentie van dit project valt. Sora is uitgebracht onder de SIL Open Font Licence 1.1; de naam wordt als contouren aangeboden, dus het lettertype wordt hier nergens opnieuw verspreid.
