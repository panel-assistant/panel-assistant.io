---
title: Connecter un panneau
description: Afficher votre tableau de bord sur le panneau et comprendre comment le matériel du panneau apparaît dans Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

<a id="choose-the-dashboard"></a>

## Choisir le tableau de bord

Pour changer le tableau de bord choisi lors de la configuration :

1. Dans Home Assistant, ouvrez **Paramètres → Appareils et services → Panel Assistant** et sélectionnez l’appareil correspondant au panneau.
2. Sélectionnez **Visiter**.
3. Ouvrez l’onglet **Configurer**.
4. Choisissez un autre tableau de bord sous **Tableau de bord d’accueil**.

Si le tableau de bord ne se charge pas, consultez la section [Démarrage et récupération](/fr/manage/built-in-renderer/#startup-and-recovery). S’il est lent, consultez la page [Performances](/fr/manage/performance/). Pour changer le compte Home Assistant utilisé par le panneau, consultez la page [Compte du panneau](/fr/manage/panel-security/).

<a id="use-the-panels-hardware"></a>

## Utiliser le matériel du panneau

L’écran, les LED, les boutons, les capteurs et les relais dont votre modèle est équipé apparaissent comme des entités de l’appareil correspondant au panneau. Vous pouvez les utiliser dans vos automatisations. Les [pages consacrées au matériel](/fr/hardware/) indiquent les équipements de chaque panneau.

<a id="open-the-status-page"></a>

## Ouvrir la page d’état

**Visiter** ouvre la page d’état dans la barre latérale de Panel Assistant. Vous y voyez ce que fait le panneau, son rapport de diagnostic et l’onglet **Configurer**.

Chaque panneau propose aussi cette page sur votre réseau local, par défaut à l’adresse `http://<panel>:8888/`. Remplacez `<panel>` par l’adresse du panneau indiquée dans la liste des appareils de votre routeur. Lorsque Home Assistant ne parvient pas à joindre le panneau, **Visiter** renvoie vers cette page locale.

La page est conçue pour un [réseau domestique de confiance](/fr/reference/security/). Traitez l’accès à cette page de la même manière que l’accès au panneau lui-même.
