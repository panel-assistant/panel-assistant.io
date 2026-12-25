---
title: La course de vitesse
description: Deux panneaux muraux identiques, le même tableau de bord, les mêmes appuis au même instant. L’un utilise l’application Home Assistant Companion sur le moteur web du micrologiciel des panneaux. L’autre utilise Panel Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant a traité sept appuis en environ deux fois moins de temps que l’application Home Assistant Companion. Le test a été réalisé sur deux panneaux Sonoff NSPanel Pro 86. Pour mesurer les performances de votre propre panneau une fois que votre panneau utilise Panel Assistant, consultez [Performances](/fr/manage/performance/).

<a id="rendering"></a>

## Rendu

![Film A : les deux panneaux en compétition simultanée, le premier avec l’application Companion, le second avec Panel Assistant](/screenshots/drag-race-film-a.gif)

Les sept appuis se répartissent en trois changements de page, un retour à l’accueil et trois appuis sur une carte d’éclairage. Chaque film montre l’essai dont le temps est médian sur les trois essais.

|                                                      | Application Companion, moteur web du micrologiciel | Panel Assistant, son propre moteur web |
| ---------------------------------------------------- | -------------------------------------------------- | -------------------------------------- |
| Sept appuis, temps médian sur trois essais           | 11,7 s                                             | 6,4 s                                  |
| Sept appuis, panneaux intervertis                    | 14,3 s                                             | 6,1 s                                  |
| Utilisation du processeur par les processus de rendu | 1,3 à 1,5 cœur                                     | 0,4 à 0,6 cœur                         |
| Fréquence d’images du tableau de bord au repos       | 5 images par seconde                               | 59 images par seconde                  |
| Entités suivies par la page                          | 4 118                                              | 54                                     |

Le [filtre d’entités](/fr/manage/performance/) de Panel Assistant était activé. La page ne suivait donc que les entités qu’elle affichait. Le moteur web et le moteur de rendu du tableau de bord différaient également. Les temps mesurés comparent donc les configurations dans leur ensemble, et pas seulement les applications.

Les panneaux ont ensuite échangé leurs rôles pour le second film.

![Film B : les panneaux intervertis, le second sous l’application Companion et le premier sous Panel Assistant](/screenshots/drag-race-film-b.gif)

<a id="the-first-tap"></a>

## Le premier appui

Quand un panneau réagit lentement, vous pensez avoir raté votre cible et vous appuyez à nouveau. Les deux appuis sont alors pris en compte et la lumière s’allume puis s’éteint aussitôt. Avec Panel Assistant, l’écran a indiqué que la lumière était allumée 0,3 s après un seul appui à chacune des trois prises.

![Le double appui : le même appui sur la même lumière sur les deux panneaux, avec le réflexe d’appuyer à nouveau après une seconde sans réaction](/screenshots/drag-race-double-press.gif)

On appuie sur la même lumière sur les deux panneaux. Si rien n’a changé après une seconde, on appuie à nouveau, jusqu’à trois appuis au total.

| Délai avant que la lumière s’affiche comme allumée | Application Companion                                                                      | Panel Assistant      |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------ | -------------------- |
| Prise filmée                                       | 15,2 s après trois appuis                                                                  | 0,3 s après un appui |
| Autre prise                                        | 7 s après un appui                                                                         | 0,3 s après un appui |
| Autre prise                                        | Toujours pas indiquée comme allumée après trois appuis, page encore en cours de chargement | 0,3 s après un appui |

<a id="how-it-was-measured"></a>

## Méthode de mesure

- **Date :** 25 octobre 2026.
- **Panneaux :** deux Sonoff NSPanel Pro 86, chacun équipé d’un Rockchip PX30 à quatre cœurs et d’un écran de 480 par 480.
- **Home Assistant :** une instance en production avec environ 4 100 entités et quelque 20 changements d’état par seconde.
- **Tableau de bord :** deux copies identiques à l’exception de la lumière associée à une carte.
- **Application Companion :** version 2026.6.5 sur le moteur web du micrologiciel, Chromium 107.
- **Panel Assistant :** un moteur web compatible, Chromium 138.
- **Chronométrage :** de l’appui simultané sur les deux panneaux jusqu’à ce que l’écran cesse de changer.
- **Éléments exclus :** une carte musicale qui récupérait des paroles sur Internet et la page de la caméra en direct.
