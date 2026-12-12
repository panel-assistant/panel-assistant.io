---
title: Logotypfiler
description: Panel Assistants ordmärke och ikon finns på fasta sökvägar i alla vanliga format och storlekar. Här beskrivs också hur de ska placeras tillsammans.
---

Panel Assistants ordmärke och ikon finns på `https://panel-assistant.io/brand/` som en fast uppsättning filer med förutsägbara sökvägar. Tjänster, sidor och appar kan på så sätt använda dem utan att rita egna. Appen och Home Assistant-integrationen hämtar sina ikoner och ordmärken från de här filerna.

![Panel Assistants ordmärke på vit bakgrund](/brand/wordmark-on-light-96.jpg)

![Panel Assistants ordmärke på mörk bakgrund](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Filer

Varje fils sökväg består av `/brand/` följt av något av filnamnen nedan. `N` är något av värdena 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 och 1024. Det anger bredden på en ikon eller höjden på symbolen i ett ordmärke. PNG- och WEBP-filer har genomskinlig bakgrund. JPEG stöder inte det och har därför vit eller mörk bakgrund (`#0F1113`).

| Grafik                                                                                         | Genomskinlig                                                                   | Med bakgrund                                              |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Tätt beskuren ikon: enhetsramen i format 4:3                                                   | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Kvadratisk ikon: ramen i en kvadrat med liten marginal                                         | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Profilbild: ramen med fri yta runtom inom kvadratens inskrivna cirkel, för cirkulär beskärning | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Ordmärke för mörk bakgrund: ljust namn                                                         | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (mörk bakgrund)                  |
| Ordmärke för ljus bakgrund: mörkt namn                                                         | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (vit bakgrund)                  |

Den tätt beskurna ikonen med bredden `N` har måtten `N` × `0.75 N`. Ordmärket är cirka `6.67 N` brett när symbolens höjd är `N`.

<a id="the-lock-up"></a>

## Placering av symbol och namn

Namnet sätts i [Sora](https://fonts.google.com/specimen/Sora), vikt 500, med tätt teckenavstånd (−1,5 px vid 40 px). Det placeras till höger om symbolen, med baslinjen i höjd med husets nederkant. När symbolen är `H` hög gäller följande:

- Namnet är `0.71 H` högt (40 vid 56).
- Avståndet mellan symbolen och namnet är `0.18 H` (10 vid 56).
- Symbolen sträcker sig `0.233 H` under baslinjen, vilket är den del av ramen som ligger under huset. I CSS får symbolen därför `vertical-align: -0.233 × H` bredvid namnet.

I ordmärkesfilerna är namnet redan placerat på det här sättet. Om du sätter namnet själv ska du behålla proportionerna och typsnittet. Undvik att justera förhållandet mellan symbolen och namnet på ögonmått.

<a id="the-icon"></a>

## Ikonen

Symbolen består av en enhetsram i `#607D8B`, en hårfin linje i `#CFD8DC` runt skärmen i `#10284A` och ett hus på skärmen. Använd symbolen som den är. Ändra inte färgerna, lägg inte till någon kontur och placera den inte på en egen fylld form. För en cirkulär profilbild använder du profilbildsfilerna, som har marginal för beskärningen.

<a id="taking-a-copy"></a>

## Spara en kopia

Varje gång webbplatsen byggs tas alla filer fram från originalen `src/brand/icon.svg` och `src/brand/name.svg` i webbplatsens kodförråd. Om du vill kunna återskapa en viss kopia sparar du uppgiften om vilket webbplatsbygge som levererade den. [/build.json](https://panel-assistant.io/build.json) anger committen, och du kan bygga samma filer från den committen i [kodförrådet](https://github.com/panel-assistant/panel-assistant.io).

Ikonen innehåller Home Assistants symbol, som tillhör Home Assistant-projektet och inte omfattas av det här projektets licens. Sora publiceras under SIL Open Font Licence 1.1. Namnet återges som konturer, så själva typsnittet distribueras inte här.
