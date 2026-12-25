---
title: Détection de proximité adaptative et réveil par geste de la main
description: Configurez le capteur de proximité du panneau, réveillez l’écran d’un geste de la main et choisissez quand il se met en veille.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Pour réveiller l’écran d’un geste de la main, ouvrez **Configurer** dans l’[interface web du panneau](/fr/home-assistant/custom-integration/). Ouvrez **Comportement** et activez **Réveil par geste de la main**. Cette option est désactivée par défaut.

Cette fonction nécessite un capteur de proximité en état de marche que le panneau a appris à interpréter. Si l’interface web n’indique pas que le capteur est prêt, lancez la configuration guidée.

Certains panneaux se réveillent dès que vous approchez la main. D’autres nécessitent deux gestes de la main. Le profil du capteur ou la configuration guidée détermine le geste à effectuer.

<a id="guided-setup"></a>

## Configuration guidée

1. Ouvrez **Configurer**, puis **Présence et réveil**.
2. Si l’option est proposée, choisissez **Configurer la proximité sur le panneau**.
3. Suivez les instructions affichées sur l’écran du panneau lui-même.
4. Vérifiez le résultat et enregistrez-le sur le panneau.

![La configuration guidée de proximité du panneau, à l’étape 3 sur 7, vous demandant de marcher vers le panneau comme vous le feriez normalement pendant le compte à rebours](/screenshots/proximity-setup-screen-480.gif)

La configuration est facultative lorsque **Présence** est sur **Automatique** et que le capteur indique une distance. Un capteur qui indique seulement si vous êtes près ou loin nécessite une configuration, sauf si son profil fournit des valeurs par défaut.

**Rétablir les valeurs par défaut du profil** remplace votre étalonnage enregistré par les valeurs par défaut du profil de capteur, lorsqu’elles sont disponibles.

<a id="screen-sleep"></a>

## Mise en veille de l’écran

Dans **Configurer**, repérez la carte **Mise en veille automatique**. Lorsque la **Mise en veille automatique** est activée, le panneau éteint son écran quand personne n’est à proximité. Le réglage **Présence** détermine la méthode de détection :

- **Automatique** apprend à interpréter un capteur de distance à partir de vos appuis sur l’écran. Pour les autres capteurs, le panneau utilise les valeurs par défaut du profil ou la configuration guidée.
- **Appareil Home Assistant** utilise les appareils de détection de présence de la zone du panneau.
- **Manuel** utilise les mesures de la configuration guidée.
- **Hybride** part de ces mesures et continue d’apprendre.

Lorsqu’il utilise un capteur de présence, le panneau attend au moins 10 minutes après la dernière détection de présence ou le dernier appui sur l’écran. Il peut apprendre à attendre plus longtemps, jusqu’à une heure.

Si Présence est sur **Désactivé**, ou si **Appareil Home Assistant** ne dispose d’aucun appareil utilisable, l’écran s’éteint une fois le **Délai d’inactivité tactile** écoulé. Par défaut, ce délai est de 30 secondes sans appui sur l’écran.

<a id="room-lights"></a>

### Lumières de la pièce

L’option **Les lumières de la pièce comptent comme une présence** nécessite Panel Assistant 1.1 et la version 1.1 de l’application du panneau. Elle est désactivée par défaut. Elle fonctionne dans tous les modes de Présence, uniquement lorsque la Mise en veille automatique est activée.

Elle prend en compte les lumières de la zone du panneau ou celles que vous choisissez. L’allumage de l’une de ces lumières réveille l’écran. Une lumière qui reste allumée compte comme une présence.

Lorsque toutes ces lumières sont éteintes et qu’aucune présence n’est détectée, l’écran s’éteint une fois le délai indiqué ci-dessus écoulé.

<a id="home-assistant-entities"></a>

## Entités Home Assistant

Un panneau équipé d’un capteur de proximité en état de marche qu’il a appris à interpréter ajoute les entités suivantes :

- `binary_sensor.<panel>_proximity` : près ou loin.
- `sensor.<panel>_proximity_level` : de 0 (loin) à 100 (près). Un capteur qui indique seulement si vous êtes près ou loin ne fournit que 0 ou 100.

Tant que le panneau est connecté, les deux entités affichent **Inconnu** si les données sont insuffisantes ou si le capteur ne fonctionne pas correctement.

Panel Assistant 1.1 ajoute également une entité numérique Délai d’inactivité tactile, désactivée à sa création.
