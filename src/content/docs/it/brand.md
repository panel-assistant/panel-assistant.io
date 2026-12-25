---
title: Risorse del marchio
description: Il logotipo e l'icona di Panel Assistant in tutti i formati e le dimensioni comuni.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Qualsiasi servizio, pagina o app può usare questi file. Puoi creare link ai file o scaricarli da `https://panel-assistant.io/brand/`. I percorsi dei file sono fissi.

![Il logotipo di Panel Assistant su una superficie bianca](/brand/wordmark-on-light-96.jpg)

![Il logotipo di Panel Assistant su una superficie scura](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## File

Aggiungi un nome di file a `/brand/`, ad esempio `/brand/icon-square-256.png`.

Il logotipo è l'icona con il nome accanto. `N` è la larghezza di un'icona o l'altezza della cornice del dispositivo in un logotipo. Usa 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 o 1024.

Lo sfondo scuro dei JPEG è `#0F1113`.

| Risorsa                                               | Trasparente                                                                    | Su sfondo bianco o scuro                                  |
| ----------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Icona ritagliata a filo, 4:3                          | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Icona quadrata con un piccolo margine                 | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Icona per avatar con spazio per un ritaglio circolare | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Logotipo per sfondo scuro                             | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (su sfondo scuro)                |
| Logotipo per sfondo chiaro                            | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (su sfondo bianco)              |

Il logotipo è largo circa `6.67 N`.

<a id="the-icon"></a>

## L'icona

Non cambiare i colori dell'icona, non aggiungere un contorno e non inserirla in una forma con un proprio colore di riempimento.

La cornice del dispositivo è `#607D8B` con una linea sottile di colore `#CFD8DC`. Lo schermo è `#10284A` e mostra la casa.

<a id="setting-the-name-yourself"></a>

## Comporre il nome autonomamente

I file del logotipo già pronti rispettano queste regole. Per comporre il nome autonomamente, usa [Sora](https://fonts.google.com/specimen/Sora) con peso 500 e una spaziatura di -1,5 px tra i caratteri per un corpo di 40 px. Posiziona il nome a destra del simbolo (la cornice del dispositivo), con la linea di base sul bordo inferiore della casa.

Per un simbolo alto `H`, mantieni queste proporzioni:

- **Dimensione del carattere:** `0.71 H`. Le maiuscole saranno alte circa `0.53 H`.
- **Distanza tra il simbolo e il nome:** `0.18 H`.
- **Parte del simbolo sotto la linea di base:** `0.233 H`. In CSS, `vertical-align: -0.233 × H`.

<a id="pinning-a-version"></a>

## Fissare una versione

Ogni build del sito rigenera i file. Per fissare una copia a una versione precisa, annota il commit indicato da [/build.json](https://panel-assistant.io/build.json) al momento del download. Puoi generare gli stessi file da quel commit del [repository](https://github.com/panel-assistant/panel-assistant.io).

I file originali sono `src/brand/icon.svg` e `src/brand/name.svg`.

<a id="licences"></a>

## Licenze

L'icona include il simbolo di Home Assistant, che rimane di proprietà del progetto Home Assistant. La [licenza Apache 2.0](https://github.com/panel-assistant/panel-assistant.io/blob/main/LICENSE) di questo progetto non copre quel simbolo.

Sora è pubblicato con licenza SIL Open Font Licence 1.1. I file del logotipo contengono il nome convertito in tracciati, non il font.
