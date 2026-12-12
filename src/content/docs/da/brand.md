---
title: Logoer og grafik
description: Panel Assistants ordmærke og ikon på faste adresser i almindelige formater og størrelser, med regler for hvordan de sættes sammen.
---

Panel Assistants ordmærke og ikon ligger på `https://panel-assistant.io/brand/` som et fast sæt filer på forudsigelige adresser. Alle tjenester, sider og apps kan bruge dem direkte. Appen og Home Assistant-integrationen kopierer deres egne ikoner og ordmærker fra dette sæt.

![Panel Assistants ordmærke på hvid baggrund](/brand/wordmark-on-light-96.jpg)

![Panel Assistants ordmærke på mørk baggrund](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Filer

Hver fil ligger under `/brand/` efterfulgt af et af filnavnene nedenfor. `N` er en af størrelserne 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 og 1024. Tallet angiver bredden på et ikon eller højden på symbolet i et ordmærke. PNG- og WEBP-filerne har gennemsigtig baggrund. JPEG kan ikke have gennemsigtig baggrund, så grafikken er lagt på hvid eller mørk (`#0F1113`) baggrund.

| Grafik                                                                            | Gennemsigtig                                                                   | På en baggrund                                            |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Tæt beskåret ikon, enhedsrammen i formatet 4:3                                    | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Kvadratisk ikon, rammen i et kvadrat med en lille margen                          | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Profilikon, rammen i den indskrevne cirkel med en fri ring til cirkulær beskæring | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Ordmærke til mørk baggrund med lyst navn                                          | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (på mørk baggrund)               |
| Ordmærke til lys baggrund med mørkt navn                                          | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (på hvid baggrund)              |

Det tæt beskårne ikon med bredden `N` måler `N` gange `0.75 N`. Når symbolet i ordmærket har højden `N`, er ordmærket cirka `6.67 N` bredt.

<a id="the-lock-up"></a>

## Placering af navn og symbol

Navnet er sat med [Sora](https://fonts.google.com/specimen/Sora) i vægt 500 med tæt bogstavafstand (-1,5 px ved 40 px). Det står til højre for symbolet med grundlinjen ved husets nederste kant. Når symbolet har højden `H`, gælder følgende:

- Navnet er `0.71 H` højt (40 ved siden af 56).
- Mellemrummet mellem symbolet og navnet er `0.18 H` (10 ved 56).
- Symbolet går `0.233 H` ned under grundlinjen. Det svarer til den del af rammen, der ligger under huset. I CSS får symbolet derfor `vertical-align: -0.233 × H` ved siden af navnet.

Navnet er allerede sat på denne måde i ordmærkefilerne. Hvis du selv sætter navnet, skal du holde fast i proportionerne og skrifttypen frem for at justere dem på øjemål.

<a id="the-icon"></a>

## Ikonet

Symbolet består af en enhedsramme i `#607D8B` med en tynd kant i `#CFD8DC` omkring en skærm i `#10284A` med huset på. Brug det, som det er, uden at ændre farverne, tilføje en kontur eller anbringe det på en ekstra udfyldt figur. Brug profilikonfilerne til et rundt profilbillede. De har plads til beskæringen.

<a id="taking-a-copy"></a>

## Gem en kopi

Hver gang webstedet bygges, dannes alle filer ud fra originalerne `src/brand/icon.svg` og `src/brand/name.svg` i webstedets repository. Notér, hvilket build af webstedet filerne kommer fra, hvis du vil fastholde en bestemt kopi. [/build.json](https://panel-assistant.io/build.json) angiver det relevante commit. Du kan bygge de samme filer ud fra det commit i [repositoryet](https://github.com/panel-assistant/panel-assistant.io).

Ikonet indeholder Home Assistants mærke, som fortsat tilhører Home Assistant-projektet og ikke er omfattet af dette projekts licens. Sora udgives under SIL Open Font Licence 1.1. Navnet leveres som vektorkonturer, så selve skrifttypen distribueres ikke her.
