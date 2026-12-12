---
title: Logo og ikon
description: Panel Assistants ordmerke og ikon i faste filbaner og vanlige formater og størrelser, med regler for hvordan de settes sammen.
---

Panel Assistants ordmerke og ikon ligger som et fast sett med filer på forutsigbare adresser under `https://panel-assistant.io/brand/`. Dermed kan tjenester, sider og apper bruke dem uten å tegne sine egne. Appen og Home Assistant-integrasjonen henter sine egne ikoner og ordmerker fra dette settet.

![Panel Assistants ordmerke på hvit bakgrunn](/brand/wordmark-on-light-96.jpg)

![Panel Assistants ordmerke på mørk bakgrunn](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Filer

Hver adresse består av `/brand/` etterfulgt av ett av filnavnene nedenfor. `N` er én av verdiene 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 og 1024. Verdien angir bredden på ikonet eller høyden på symbolet i ordmerket. PNG- og WEBP-filer har gjennomsiktighet. JPEG har ikke gjennomsiktighet og tegnes derfor på hvit eller mørk bakgrunn (`#0F1113`).

| Ressurs                                                                                              | Gjennomsiktig                                                                  | På bakgrunn                                               |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Tett beskåret ikon med enhetsrammen i 4:3                                                            | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Kvadratisk ikon med rammen i et kvadrat med en liten marg                                            | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Profilikon med rammen innenfor den innskrevne sirkelen og klaring rundt, til sirkelformet beskjæring | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Ordmerke for mørk bakgrunn med lyst navn                                                             | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (på mørk bakgrunn)               |
| Ordmerke for lys bakgrunn med mørkt navn                                                             | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (på hvit bakgrunn)              |

Det tett beskårne ikonet med bredde `N` er `N` ganger `0.75 N`. Ordmerket med symbolhøyde `N` er omtrent `6.67 N` bredt.

<a id="the-lock-up"></a>

## Slik settes symbolet og navnet sammen

Navnet settes i [Sora](https://fonts.google.com/specimen/Sora) med skriftvekt 500 og tett tegnavstand (−1,5 px ved 40 px). Det plasseres til høyre for symbolet med grunnlinjen langs husets nederste kant. Ved symbolhøyde `H` gjelder følgende:

- Navnet er `0.71 H` høyt (40 ved 56).
- Mellomrommet mellom symbolet og navnet er `0.18 H` (10 ved 56).
- Symbolet går `0.233 H` under grunnlinjen. Det er den delen av rammen som ligger under huset, så i CSS settes symbolet til `vertical-align: -0.233 × H` ved siden av navnet.

I ordmerkefilene er navnet allerede satt på denne måten. Hvis du setter det selv, skal du beholde proporsjonene og skrifttypen. Unngå å justere forholdet mellom dem på øyemål.

<a id="the-icon"></a>

## Ikonet

Symbolet består av en enhetsramme i `#607D8B` med en tynn linje i `#CFD8DC` rundt en skjerm i `#10284A`, og et hus på skjermen. Bruk det som det er. Unngå å endre fargene, tegne omrisset eller legge det på en egen fylt flate. Bruk profilikonfilene i sirkelformede profilbilder, så det blir plass til beskjæringen.

<a id="taking-a-copy"></a>

## Ta vare på en kopi

Alle filene bygges fra originalene `src/brand/icon.svg` og `src/brand/name.svg` i nettstedets kodelager hver gang nettstedet bygges. For å knytte en kopi til en bestemt versjon, noter hvilket nettstedbygg som leverte den. [/build.json](https://panel-assistant.io/build.json) angir commit-ID-en, og de samme filene kan bygges fra den aktuelle revisjonen i [kodelageret](https://github.com/panel-assistant/panel-assistant.io).

Ikonet inneholder Home Assistant-symbolet. Det tilhører fortsatt Home Assistant-prosjektet og omfattes ikke av Panel Assistant-prosjektets lisens. Sora er utgitt under SIL Open Font Licence 1.1. Navnet leveres som vektoromriss, så selve skrifttypen distribueres ikke her.
