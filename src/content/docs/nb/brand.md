---
title: Logo og ikon
description: Panel Assistants ordmerke og ikon i alle vanlige formater og størrelser.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Alle tjenester, sider og apper kan bruke disse filene. Du kan lenke til dem eller laste dem ned fra `https://panel-assistant.io/brand/`. Filbanene er faste.

![Panel Assistants ordmerke på hvit bakgrunn](/brand/wordmark-on-light-96.jpg)

![Panel Assistants ordmerke på mørk bakgrunn](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Filer

Legg til et filnavn etter `/brand/`, for eksempel `/brand/icon-square-256.png`.

Et ordmerke er ikonet med navnet ved siden av. `N` er bredden på et ikon eller høyden på enhetsrammen i et ordmerke. Bruk 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 eller 1024.

Den mørke bakgrunnen i JPEG-filene har fargen `#0F1113`.

| Ressurs                                          | Gjennomsiktig                                                                  | På hvit eller mørk bakgrunn                               |
| ------------------------------------------------ | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Tett beskåret ikon, 4:3                          | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Kvadratisk ikon med liten marg                   | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Profilikon med plass til sirkelformet beskjæring | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Ordmerke for mørk bakgrunn                       | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (på mørk bakgrunn)               |
| Ordmerke for lys bakgrunn                        | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (på hvit bakgrunn)              |

Et ordmerke er omtrent `6.67 N` bredt.

<a id="the-icon"></a>

## Ikonet

Du må ikke endre fargene på ikonet, tegne et omriss rundt det eller legge det på en egen fylt figur.

Enhetsrammen har fargen `#607D8B` med en tynn linje i `#CFD8DC`. Skjermen har fargen `#10284A` og viser huset.

<a id="setting-the-name-yourself"></a>

## Slik setter du navnet selv

De ferdige ordmerkefilene følger allerede disse reglene. Hvis du setter navnet selv, bruker du [Sora](https://fonts.google.com/specimen/Sora) med skriftvekt 500 og tegnavstand på −1,5 px ved 40 px. Plasser navnet til høyre for symbolet (enhetsrammen) med grunnlinjen langs husets nederste kant.

Behold disse proporsjonene når symbolet har høyden `H`:

- **Skriftstørrelse:** `0.71 H`. Store bokstaver blir da omtrent `0.53 H` høye.
- **Mellomrom mellom symbolet og navnet:** `0.18 H`.
- **Del av symbolet under grunnlinjen:** `0.233 H`. I CSS bruker du `vertical-align: -0.233 × H`.

<a id="pinning-a-version"></a>

## Knytt en kopi til en bestemt versjon

Filene bygges på nytt hver gang nettstedet bygges. For å knytte en kopi til en bestemt versjon må du notere commit-ID-en som står i [/build.json](https://panel-assistant.io/build.json) når du laster ned kopien. Du kan bygge de samme filene fra den aktuelle revisjonen i [kodelageret](https://github.com/panel-assistant/panel-assistant.io).

Originalfilene er `src/brand/icon.svg` og `src/brand/name.svg`.

<a id="licences"></a>

## Lisenser

Ikonet inneholder Home Assistant-symbolet, som fortsatt tilhører Home Assistant-prosjektet. Dette prosjektets [Apache 2.0-lisens](https://github.com/panel-assistant/panel-assistant.io/blob/main/LICENSE) omfatter ikke symbolet.

Sora er utgitt under SIL Open Font Licence 1.1. Ordmerkefilene inneholder navnet som vektoromriss, ikke selve skrifttypen.
