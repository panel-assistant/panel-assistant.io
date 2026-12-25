---
title: Comment ça fonctionne
description: Ce que Panel Assistant apporte à un panneau et ce qui reste dans Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Panel Assistant comporte deux parties : une intégration dans Home Assistant et une application sur chaque panneau. L’intégration installe l’application pour vous. Pour commencer, suivez le guide [Premiers pas](/fr/start/getting-started/).

<a id="in-home-assistant-the-integration"></a>

## Dans Home Assistant : l’intégration

Avec Home Assistant 2026.11 ou une version plus récente, installez l’intégration depuis Marketplace. Pour les versions 2026.8.3 à 2026.10, [utilisez HACS](/fr/home-assistant/custom-integration/).

Indiquez-lui l’adresse réseau d’un nouveau panneau ou branchez le panneau à votre ordinateur portable. L’intégration vérifie le panneau, installe l’application, la lance, puis crée l’appareil.

Si un panneau exécute déjà l’application, l’intégration l’ajoute sans réinstaller l’application.

Chaque panneau apparaît comme un appareil avec son propre état et ses diagnostics. Les administrateurs peuvent aussi ouvrir l’interface web de chaque panneau depuis la barre latérale de Panel Assistant.

<a id="on-the-panel-the-app"></a>

## Sur le panneau : l’application

- **Affiche votre tableau de bord Home Assistant existant.** Avec le filtrage des entités, qui peut vous être proposé lors de la configuration, l’application ne demande que les entités utilisées par le tableau de bord. Sur un panneau bon marché, c’est ce qui fait l’essentiel de la différence entre une interface lente et une interface réactive.
- **Pilote le matériel du panneau.** L’écran, les LED, les boutons, les relais et les capteurs dont dispose votre modèle apparaissent dans Home Assistant comme des entités. Une fonction absente est omise ou signalée comme indisponible avec une explication.
- **Gère l’écran d’accueil.** L’application remplace l’écran d’accueil du fabricant, que la [désinstallation](/fr/manage/removal-risks/#what-removal-does) tente de rétablir. Elle ajoute des commandes de navigation à l’écran sur les panneaux sans boutons et met une page d’état à disposition sur votre réseau.
- **Se rétablit toute seule** en cas de problème.

Certains modèles ont leur propre [profil matériel](/fr/reference/profiles/), un fichier texte brut que vous pouvez modifier dans votre navigateur.

Un [panneau compatible](/fr/install/supported-panels/#what-a-panel-needs) sans profil dédié démarre avec le profil Generic. Celui-ci prend en charge le tableau de bord, la luminosité, l’audio, la navigation et les capteurs Android standard, comme les capteurs de luminosité et de proximité. Les LED, les boutons et les relais nécessitent un profil propre à votre modèle. Vous pouvez [en demander un ou le rédiger vous-même](/fr/install/supported-panels/#every-other-android-panel).

Sur certaines pages de ce site, l’application est appelée ha-paneld. C’est la même application, vous n’avez donc rien de plus à installer.

<a id="where-the-pieces-live"></a>

## Où se trouvent les éléments

L’[intégration](https://github.com/panel-assistant/ha-integration) et l’[application](https://github.com/panel-assistant/android) sont gratuites et open source. Elles ne contiennent aucun code des fabricants.

<a id="what-it-is-not"></a>

## Ce que ce n’est pas

Panel Assistant est destiné aux panneaux muraux dédiés alimentés sur secteur. Les tablettes et les téléphones peuvent l’exécuter, mais il n’est pas conçu pour ces appareils. Il affiche les tableaux de bord que vous avez déjà et n’en crée pas de nouveaux.

Panel Assistant n’est pas encore terminé et la prise en charge du matériel varie selon le modèle. Vérifiez le vôtre dans [Mon panneau est-il pris en charge ?](/fr/install/supported-panels/)
