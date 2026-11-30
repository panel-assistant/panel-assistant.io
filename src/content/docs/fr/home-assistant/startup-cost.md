---
title: Temps ajouté au démarrage
description: Le temps que Panel Assistant ajoute au démarrage de Home Assistant, les moyens de le réduire et la méthode utilisée pour le mesurer.
sourceCommit: ec50b43619228092bc96b7b7df20595761b2a78c
---

Home Assistant attend que toutes les intégrations aient terminé leur configuration avant de signaler que le démarrage est terminé. Les mesures présentées ici indiquent quelle part de cette attente revient à Panel Assistant 1.1 et comment elle est réduite.

## Temps ajouté

| Panneaux | Tous les panneaux répondent | Panneaux éteints | Panneaux qui acceptent une connexion et ne répondent jamais |
| -------- | --------------------------- | ---------------- | ----------------------------------------------------------- |
| 1        | 0.3 s                       | 0.1 s            | 2.6 s (11.7 s dans 1.0)                                     |
| 10       | 0.3 s                       | 0.1 s            | 2.6 s (11.7 s dans 1.0)                                     |
| 30       | 0.4 s                       | 0.2 s            | 2.6 s (11.7 s dans 1.0)                                     |

Chaque valeur correspond au temps total de configuration de Panel Assistant indiqué par Home Assistant, soit la médiane de trois démarrages d’une installation neuve. Environ 0,14 s correspondent aux opérations communes, effectuées une seule fois quel que soit le nombre de panneaux. Le reste dépend du panneau le plus lent, car les panneaux sont configurés en parallèle. Quand les panneaux répondent, la quasi-totalité du temps restant correspond au délai de réponse du panneau lui-même. Ajouter des panneaux change donc très peu la durée. Avec 30 panneaux, la configuration a pris 0,06 s de plus qu’avec un seul.

Lors des mêmes mesures, aucune opération propre à Panel Assistant n’a bloqué la boucle d’événements de Home Assistant pendant plus de 0,03 s d’affilée lors de la configuration. Les autres intégrations qui démarrent en même temps ne sont donc pas obligées d’attendre.

Sur une grande installation Home Assistant en production, avec environ 200 intégrations et dix panneaux, Home Assistant a indiqué 8,3 s pour une version de développement de Panel Assistant 1.1 antérieure à ces changements. Lors de ce démarrage, l’un des panneaux était lui-même en train de redémarrer. Sur 29 redémarrages en une semaine, Panel Assistant a dépassé une fois le seuil d’avertissement de Home Assistant, fixé à 10 secondes.

## Comment l’attente est réduite

- **Les panneaux sont interrogés en parallèle.** Les premières lectures de l’état de fonctionnement et de l’état des mises à jour de chaque panneau se font en même temps que celles des autres panneaux. Les deux lectures d’un même panneau se font aussi en parallèle.
- **Un panneau qui ne répond pas ne peut pas bloquer le démarrage.** La configuration attend au maximum 2,5 s la première réponse d’un panneau. C’est environ deux fois le délai de première réponse le plus long mesuré entre un hôte Home Assistant et un panneau réel. Avec la version 1.0, un panneau qui acceptait la connexion et ne répondait jamais retardait le démarrage de Home Assistant de 11,7 s. La lecture se poursuit en arrière-plan et les entités du panneau sont mises à jour dès qu’il répond.
- **Un panneau connecté n’est jamais affiché comme indisponible.** Un panneau qui se connecte à Home Assistant alors que sa première lecture est toujours en attente s’affiche immédiatement comme connecté.
- **La recherche de nouvelles versions ne retarde pas le démarrage.** Elle s’effectue en arrière-plan, en dehors de la configuration.
- **Un test vérifie que ce comportement est conservé.** La suite de tests de Panel Assistant configure 30 panneaux. Le test échoue si un panneau qui ne répond jamais bloque la configuration ou si la configuration atteint le seuil d’avertissement de Home Assistant de 10 secondes pour une configuration lente. Ce seuil est vérifié aussi bien avec des panneaux qui répondent qu’avec des panneaux qui ne répondent jamais.

À chaque démarrage de Home Assistant, Panel Assistant écrit une ligne de niveau info dans le journal, avec son propre temps de configuration, le nombre de panneaux, le panneau le plus lent et le nombre de panneaux qui n’avaient pas répondu dans le délai prévu. Home Assistant masque par défaut les lignes de ce niveau. Pour afficher cette ligne, ajoutez ce bloc à `configuration.yaml`.

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

## Méthode de mesure

- **Production, en lecture seule.** Les mesures s’appuient sur les temps de configuration fournis par Home Assistant via son API WebSocket (`integration/setup_info`) et sur le journal de Core pour 29 redémarrages au cours d’une semaine. Le temps de réponse de l’API locale de chaque panneau a été mesuré trois fois depuis l’hôte Home Assistant.
- **Développement.** Une nouvelle installation de Home Assistant, dans la même version que celle utilisée par la suite de tests, a démarré trois fois pour chacun des nombres d’entrées Panel Assistant (1, 10 et 30), avec des panneaux simulés sur la même machine. Les panneaux simulés répondaient après le délai mesuré depuis l’hôte de production, refusaient la connexion (panneau éteint) ou l’acceptaient sans jamais répondre (panneau bloqué). Une petite intégration auxiliaire a enregistré les étapes de configuration de Panel Assistant, les retards de la boucle d’événements et chaque requête reçue par les panneaux simulés. Une exécution en mode débogage a signalé chaque fonction de rappel de la boucle d’événements qui a pris plus de 0,02 s.
- **Imports.** Le chargement du code de Panel Assistant prend environ 0,45 s, principalement pour la bibliothèque de diffusion audio utilisée par ses fonctions vocales. Home Assistant charge le code sur un thread de travail, en dehors de la boucle d’événements. Ce chargement s’effectue toujours pendant la configuration. Home Assistant accepte les connexions des panneaux avant la fin du démarrage. Un panneau qui se connecte avant que le serveur vocal soit disponible ne bénéficie pas de la diffusion audio pour cette connexion.
