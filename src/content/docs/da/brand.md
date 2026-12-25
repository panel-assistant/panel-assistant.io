---
title: Logoer og grafik
description: Panel Assistants ordmærke og ikon i alle gængse formater og størrelser.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Alle tjenester, sider og apps kan bruge disse filer. Link til dem, eller hent dem fra `https://panel-assistant.io/brand/`. Filstierne er faste.

![Panel Assistants ordmærke på hvid baggrund](/brand/wordmark-on-light-96.jpg)

![Panel Assistants ordmærke på mørk baggrund](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Filer

Tilføj et filnavn efter `/brand/`, for eksempel `/brand/icon-square-256.png`.

Et ordmærke er ikonet med navnet ved siden af. `N` er bredden på et ikon eller højden på enhedsrammen i et ordmærke. Brug 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 eller 1024.

Den mørke baggrund i JPEG-filerne er `#0F1113`.

| Grafik                                      | Gennemsigtig                                                                   | På hvid eller mørk baggrund                               |
| ------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Tæt beskåret ikon, 4:3                      | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Kvadratisk ikon med en lille margen         | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Profilikon med plads til cirkulær beskæring | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Ordmærke til mørk baggrund                  | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (på mørk baggrund)               |
| Ordmærke til lys baggrund                   | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (på hvid baggrund)              |

Et ordmærke er cirka `6.67 N` bredt.

<a id="the-icon"></a>

## Ikonet

Du må ikke ændre ikonets farver, tilføje en kontur eller placere ikonet på en ekstra udfyldt figur.

Enhedsrammen er `#607D8B` med en tynd kant i `#CFD8DC`. Skærmen er `#10284A` med huset på.

<a id="setting-the-name-yourself"></a>

## Hvis du selv sætter navnet

De færdige ordmærkefiler følger allerede disse regler. Hvis du selv sætter navnet, skal du bruge [Sora](https://fonts.google.com/specimen/Sora) i vægt 500 med en bogstavafstand på -1,5 px ved 40 px. Placer navnet til højre for symbolet (enhedsrammen) med grundlinjen ved husets nederste kant.

Brug disse proportioner, når symbolet har højden `H`:

- **Skriftstørrelse:** `0.71 H`. De store bogstaver er så cirka `0.53 H` høje.
- **Mellemrum mellem symbol og navn:** `0.18 H`.
- **Del af symbolet under grundlinjen:** `0.233 H`. I CSS: `vertical-align: -0.233 × H`.

<a id="pinning-a-version"></a>

## Fasthold en version

Filerne dannes på ny, hver gang webstedet bygges. Hvis du vil fastholde en bestemt version, skal du notere det commit, som [/build.json](https://panel-assistant.io/build.json) angiver, når du henter filerne. Du kan bygge de samme filer ud fra det commit i [repositoryet](https://github.com/panel-assistant/panel-assistant.io).

Originalerne er `src/brand/icon.svg` og `src/brand/name.svg`.

<a id="licences"></a>

## Licenser

Ikonet indeholder Home Assistants mærke, som fortsat tilhører Home Assistant-projektet. Dette projekts [Apache 2.0-licens](https://github.com/panel-assistant/panel-assistant.io/blob/main/LICENSE) omfatter ikke mærket.

Sora udgives under SIL Open Font Licence 1.1. Ordmærkefilerne indeholder navnet som vektorkonturer, ikke selve skrifttypen.
