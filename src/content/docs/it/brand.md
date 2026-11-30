---
title: Risorse del marchio
description: Il logotipo e l'icona di Panel Assistant, raggiungibili tramite percorsi stabili in tutti i formati e le dimensioni comuni, con la regola per disporli insieme.
sourceCommit: fc5da1e65d428c762dfa5ce69e66941d67a8508e
---

Il logotipo e l'icona di Panel Assistant sono pubblicati su `https://panel-assistant.io/brand/` in una raccolta fissa di file, ciascuno raggiungibile tramite un percorso prevedibile. Qualsiasi servizio, pagina o app può così usarli senza disegnarne di propri. L'app e l'integrazione Home Assistant copiano le proprie icone e i propri logotipi da questo insieme.

![Il logotipo di Panel Assistant su una superficie bianca](/brand/wordmark-on-light-96.jpg)

![Il logotipo di Panel Assistant su una superficie scura](/brand/wordmark-on-dark-96.jpg)

## File

Il percorso di ogni file è `/brand/` seguito da uno di questi nomi. `N` è uno dei valori 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 e 1024: la larghezza di un'icona o l'altezza del simbolo in un logotipo. I file PNG e WEBP sono trasparenti; un JPEG non può esserlo, quindi viene disegnato su uno sfondo bianco o scuro (`#0F1113`).

| Risorsa                                                                                                                       | Trasparente                                                                    | Su una superficie                                         |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Icona, ritagliata a filo: la cornice del dispositivo, 4:3                                                                     | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Icona, quadrata: la cornice in un quadrato con un piccolo margine                                                             | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Icona, avatar: la cornice all'interno del cerchio inscritto con un anello di spazio libero intorno, per un ritaglio circolare | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Logotipo per una superficie scura: nome chiaro                                                                                | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (su sfondo scuro)                |
| Logotipo per una superficie chiara: nome scuro                                                                                | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (su sfondo bianco)              |

L'icona ritagliata a filo con larghezza `N` misura `N` per `0.75 N`. Il logotipo con altezza del simbolo `N` è largo circa `6.67 N`.

## La composizione

Il nome è composto in [Sora](https://fonts.google.com/specimen/Sora) con peso 500 e spaziatura ridotta tra i caratteri (-1.5 px a 40 px), ed è posto a destra del simbolo con la linea di base sul bordo inferiore della casa. Accanto a un simbolo alto `H`:

- il nome è alto `0.71 H` (40 accanto a 56);
- la distanza tra il simbolo e il nome è `0.18 H` (10 quando il simbolo è alto 56);
- il simbolo si estende per `0.233 H` sotto la linea di base, ossia la parte della cornice sotto la casa, quindi in CSS al simbolo si applica `vertical-align: -0.233 × H` accanto al nome.

Nei file del logotipo il nome è già composto in questo modo. Per comporre il nome autonomamente, mantieni queste proporzioni e il carattere tipografico; non riequilibrare i due elementi a occhio.

## L'icona

Il simbolo è una cornice di dispositivo in `#607D8B` con un filetto in `#CFD8DC` attorno a uno schermo in `#10284A`, su cui si trova la casa. Usalo così com'è: non cambiarne i colori, non aggiungere un contorno e non collocarlo su una forma piena dedicata. Per un avatar circolare usa i file avatar, che lasciano spazio per il ritaglio.

## Procurarsi una copia

Ogni file viene generato dai file originali nel repository del sito web, `src/brand/icon.svg` e `src/brand/name.svg`, a ogni build del sito. Per fissare una copia a una versione precisa, annota la build del sito che l'ha fornita: [/build.json](https://panel-assistant.io/build.json) indica il commit, e gli stessi file possono essere generati da quel commit del [repository](https://github.com/panel-assistant/panel-assistant.io).

L'icona include il simbolo di Home Assistant, che rimane di proprietà del progetto Home Assistant e non è coperto dalla licenza di questo progetto. Sora è pubblicato con licenza SIL Open Font Licence 1.1; il nome viene fornito come tracciati, quindi nulla qui ridistribuisce il font.
