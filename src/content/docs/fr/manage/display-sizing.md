---
title: Dimensionnement de l’affichage
description: Réglez la densité et la taille du texte pour que votre tableau de bord Home Assistant s’affiche à la même taille sur le panneau que dans le navigateur de votre ordinateur.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Si les cartes de votre panneau sont trop grandes, tronquées ou trop petites, modifiez la densité et la taille du texte.

1. Ouvrez le même tableau de bord dans le navigateur de votre ordinateur.
2. Dans Home Assistant, sélectionnez le panneau dans la barre latérale de Panel Assistant. Ouvrez **Installer**, puis **Dimensionnement de l’affichage**.
3. Modifiez la **Densité logique (dpi)** jusqu’à obtenir la même disposition. Une densité plus élevée agrandit tous les éléments, une densité plus faible les réduit.
4. Ajustez la **Taille du texte** pour qu’elle corresponde à celle du navigateur de votre ordinateur. Ce réglage modifie le texte du tableau de bord, tandis que la densité modifie toute la disposition.

Les modifications s’appliquent immédiatement et sont conservées après un redémarrage. **Réinitialiser** rétablit la densité de base définie en usine pour Android et ramène la taille du texte à 1.0.

<a id="if-display-sizing-is-locked"></a>

## Si le dimensionnement de l’affichage est verrouillé

L’application ne peut pas modifier ces réglages sur ce panneau pour le moment. Si le panneau utilise le [moteur de rendu intégré](/fr/manage/built-in-renderer/), modifiez plutôt le **Zoom (%)** dans l’onglet **Configurer**.

Le dimensionnement de l’affichage nécessite généralement l’accès root fourni par le fabricant (`su`) ou l’[assistant root](https://github.com/panel-assistant/android/blob/main/helper/README.md). Même sans l’un ni l’autre, il peut fonctionner si le micrologiciel du panneau le permet.

<a id="recommended-values"></a>

## Valeurs recommandées

Certains modèles pris en charge ont une densité recommandée et, pour la plupart d’entre eux, une taille de texte recommandée. Si un panneau sans `su` ni assistant root indique ces valeurs, Panel Assistant tente de les appliquer lors de la configuration via ADB. Il tente de rétablir les valeurs précédentes lorsqu’il [supprime l’application](/fr/manage/removal-risks/).
