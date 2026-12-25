---
title: Temps ajouté au démarrage
description: Le temps que Panel Assistant ajoute au démarrage de Home Assistant et comment le consulter sur votre système.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Lors des tests où tous les panneaux répondaient, Panel Assistant 1.1 a ajouté de 0,3 à 0,4 s au démarrage de Home Assistant. Un panneau bloqué peut retarder la configuration d’environ 2,6 s, ou de 11,7 s avec la version 1.0. Ajouter des panneaux change très peu la durée.

<a id="see-your-own-setup-time"></a>

## Consulter le temps de configuration sur votre système

Vous devez disposer de Panel Assistant 1.1. Ajoutez ce bloc à `configuration.yaml` :

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

Redémarrez Home Assistant. Ouvrez **Paramètres → Système → Journaux** et choisissez **Afficher les journaux bruts** dans le menu. La ligne contenant `Panel Assistant set up in` indique :

- le temps de configuration de Panel Assistant lui-même
- le nombre de panneaux
- le temps de configuration du panneau le plus lent
- le nombre de panneaux qui n’avaient pas répondu dans le délai prévu

<a id="what-it-costs"></a>

## Temps ajouté

| Panneaux | Tous les panneaux répondent | Les panneaux sont allumés, mais leur application n’est pas lancée | Les panneaux sont bloqués |
| -------- | --------------------------- | ----------------------------------------------------------------- | ------------------------- |
| 1        | 0,3 s                       | 0,1 s                                                             | 2,6 s                     |
| 10       | 0,3 s                       | 0,1 s                                                             | 2,6 s                     |
| 30       | 0,4 s                       | 0,2 s                                                             | 2,6 s                     |

Ces mesures ont été réalisées avec Panel Assistant 1.1 et des panneaux simulés. Chaque valeur correspond à la médiane de trois démarrages d’une installation neuve de Home Assistant.

Aucune mesure n’a été effectuée avec des panneaux éteints. Prévoyez jusqu’à 2,5 s d’attente, comme pour un panneau bloqué.

Sur une grande installation avec environ 200 intégrations et dix panneaux, Home Assistant a indiqué 8,3 s alors qu’un panneau redémarrait. Il s’agissait d’une version de développement de Panel Assistant 1.1 antérieure aux travaux de réduction du temps de configuration.

<a id="when-a-panel-does-not-answer"></a>

## Quand un panneau ne répond pas

Panel Assistant 1.1 attend au maximum 2,5 s la première réponse d’un panneau, puis poursuit la configuration sans ce panneau. Les entités du panneau sont mises à jour dès qu’il répond.
