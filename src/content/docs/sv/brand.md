---
title: Logotypfiler
description: Panel Assistants ordmärke och ikon i alla vanliga format och storlekar.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Alla tjänster, sidor och appar kan använda de här filerna. Länka till dem eller ladda ner dem från `https://panel-assistant.io/brand/`. Filsökvägarna är fasta.

![Panel Assistants ordmärke på vit bakgrund](/brand/wordmark-on-light-96.jpg)

![Panel Assistants ordmärke på mörk bakgrund](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Filer

Lägg till ett filnamn efter `/brand/`, till exempel `/brand/icon-square-256.png`.

Ett ordmärke består av ikonen med namnet bredvid. `N` anger ikonens bredd eller enhetsramens höjd i ett ordmärke. Använd 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 eller 1024.

Den mörka bakgrunden i JPEG-filerna är `#0F1113`.

| Grafik                                         | Genomskinlig                                                                   | På vit eller mörk bakgrund                                |
| ---------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Tätt beskuren ikon, 4:3                        | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Kvadratisk ikon med liten marginal             | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Profilbild med utrymme för cirkulär beskärning | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Ordmärke för mörk bakgrund                     | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (mörk bakgrund)                  |
| Ordmärke för ljus bakgrund                     | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (vit bakgrund)                  |

Ett ordmärke är cirka `6.67 N` brett.

<a id="the-icon"></a>

## Ikonen

Ändra inte ikonens färger, lägg inte till någon kontur och placera den inte på en egen fylld form.

Enhetsramen är `#607D8B` med en tunn linje i `#CFD8DC`. Skärmen är `#10284A` och visar huset.

<a id="setting-the-name-yourself"></a>

## Sätta namnet själv

De färdiga ordmärkesfilerna följer redan de här reglerna. Om du sätter namnet själv använder du [Sora](https://fonts.google.com/specimen/Sora), vikt 500, med teckenavståndet −1,5 px vid 40 px. Placera namnet till höger om symbolen (enhetsramen), med baslinjen i höjd med husets nederkant.

Behåll följande proportioner när symbolen är `H` hög:

- **Teckenstorlek:** `0.71 H`. Versalerna blir då cirka `0.53 H` höga.
- **Avstånd mellan symbol och namn:** `0.18 H`.
- **Del av symbolen under baslinjen:** `0.233 H`. I CSS skriver du `vertical-align: -0.233 × H`.

<a id="pinning-a-version"></a>

## Låsa en version

Filerna skapas på nytt varje gång webbplatsen byggs. Om du vill låsa en kopia till en viss version antecknar du den commit som anges i [/build.json](https://panel-assistant.io/build.json) när du laddar ner kopian. Du kan bygga samma filer från den committen i [kodförrådet](https://github.com/panel-assistant/panel-assistant.io).

Originalfilerna är `src/brand/icon.svg` och `src/brand/name.svg`.

<a id="licences"></a>

## Licenser

Ikonen innehåller Home Assistants symbol, som fortfarande tillhör Home Assistant-projektet. Det här projektets [Apache 2.0-licens](https://github.com/panel-assistant/panel-assistant.io/blob/main/LICENSE) omfattar inte den symbolen.

Sora publiceras under SIL Open Font Licence 1.1. Ordmärkesfilerna innehåller namnet som konturer, inte själva typsnittet.
