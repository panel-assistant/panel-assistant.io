---
title: Luminosité adaptative
description: Laissez le panneau apprendre les conditions d’éclairage de la pièce et régler lui-même la luminosité de son écran, sans automatisation dans Home Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

La luminosité adaptative apprend à reconnaître les conditions d'éclairage habituelles autour du panneau et ajuste la luminosité de l'écran en conséquence. Elle est désactivée par défaut.

<a id="turn-it-on"></a>

## Activer la luminosité adaptative

1. Sélectionnez **Visiter** sur la page du panneau dans Home Assistant, puis ouvrez **Configurer**.
2. Repérez la carte **Affichage**. Si **Source de lumière ambiante** n'y figure pas, choisissez **Avancé** en haut de la page.
3. Laissez **Source de lumière ambiante** vide pour utiliser le capteur de luminosité du panneau. Si ce capteur est absent ou inadapté, ou si un autre est mieux placé, sélectionnez l'entité d'éclairement d'un autre capteur dans Home Assistant.
4. Activez **Luminosité auto**.

Sans source de lumière fonctionnelle, la luminosité adaptative est indisponible. Le réglage de la luminosité de l'écran ne nécessite pas d'accès root, mais la lecture du capteur de luminosité du panneau peut dépendre du modèle.

![L'onglet Configurer de l'interface web du panneau, avec la carte Affichage présentant la Source de lumière ambiante, la Luminosité auto, le Niveau minimal, le Niveau maximal, la Sensibilité et le graphique d'apprentissage quotidien de la lumière ambiante](/screenshots/ui-configure-dark.png)

Le panneau apprend la luminosité habituelle à chaque moment de la journée à partir de sept jours de mesures au maximum. Avec une entité Home Assistant, il peut commencer l'apprentissage en utilisant jusqu'à sept jours d'historique de cette entité.

<a id="tune-it"></a>

## Ajuster les réglages

Ces réglages avancés apparaissent une fois **Luminosité auto** activée. S'ils n'apparaissent pas, choisissez **Avancé** en haut de la page.

- **Niveau minimal** définit le niveau le plus bas que la régulation automatique choisira, de 4 % à 99 %. Augmentez-le si l'écran devient trop sombre.
- **Niveau maximal** plafonne la luminosité automatique, de 5 % à 100 %, au-dessus du minimum sélectionné. Abaissez-le si l'écran devient trop lumineux.
- **Sensibilité**, réglée à 50 % par défaut, détermine dans quelle mesure l'écran réagit à un écart durable ou brusque par rapport à la luminosité habituelle. Réduisez-la si la luminosité de l'écran change brusquement à l'allumage d'une lampe. À 0 %, l'écran suit uniquement le profil appris.

Aucun de ces deux niveaux ne limite la luminosité manuelle. Pendant la phase initiale de stabilisation, l'écran suit la lumière mesurée quelle que soit la **Sensibilité**.

Le graphique sur sept jours montre la plage observée, le niveau de référence appris et le niveau proposé.

<a id="change-brightness-by-hand"></a>

## Régler la luminosité manuellement

Après un réglage manuel, la régulation automatique a d'abord peu d'effet, puis reprend progressivement le contrôle en quatre heures. Sélectionnez **Reprendre le mode entièrement automatique** dans **Configurer** pour rétablir immédiatement la régulation automatique complète.

<a id="start-learning-again"></a>

## Relancer l'apprentissage

Après avoir déplacé le panneau, sélectionnez **Réinitialiser l'historique d'apprentissage**, à côté de **Reprendre le mode entièrement automatique**. Faites de même lorsque la semaine écoulée ne reflète plus les conditions de luminosité de la pièce.

Après confirmation, cette action supprime les sept jours d'historique de luminosité pour la source de lumière, la localisation et le fuseau horaire actuels. La source de lumière et le réglage **Luminosité auto** restent inchangés.

Un changement de source de lumière démarre un historique distinct. Il en va de même pour un changement important de localisation ou de fuseau horaire dans Home Assistant.

<a id="use-it-from-home-assistant"></a>

## Utiliser la luminosité adaptative depuis Home Assistant

Si votre panneau en dispose, `switch.<panel>_auto_brightness` permet d'activer et de désactiver la luminosité adaptative. Toute modification de `light.<panel>_screen` est considérée comme un réglage manuel.
