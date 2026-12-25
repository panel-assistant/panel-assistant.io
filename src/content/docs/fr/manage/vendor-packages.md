---
title: Paquets du fabricant
description: Empêcher une application du fabricant de se relancer au démarrage et de recouvrir votre tableau de bord, de façon réversible et uniquement pour les paquets choisis.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Si une application du fabricant se lance au démarrage ou affiche un widget flottant par-dessus votre tableau de bord, neutralisez-la. C’est par exemple le cas de `com.eWeLinkControlPanel` sur le Sonoff NSPanel Pro 120 après une mise à jour du micrologiciel.

Le panneau nécessite **un accès root ou l’[assistant root](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Sans cet accès, la carte **Paquets du fabricant** reste verrouillée et indique quel accès manque.

<a id="tame-a-package"></a>

## Neutraliser un paquet

:::caution
Neutralisez uniquement les logiciels du fabricant que vous reconnaissez. En cas de doute, n’y touchez pas. Si vous désactivez un lanceur du fabricant (application d’écran d’accueil) que vous utilisez, la navigation sur le panneau peut devenir difficile.

Si cela se produit et que vous pouvez toujours ouvrir la carte **Paquets du fabricant**, utilisez **Réactiver** dans cette carte.
:::

Sur un Tuya TPA10, [faites d’abord fonctionner adb et remplacez les boutons physiques du panneau](/fr/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access), sinon vous risquez de perdre l’accès au panneau.

1. Dans Home Assistant, ouvrez **Panel Assistant** dans la barre latérale et choisissez le panneau.
2. Ouvrez **Installer** et cherchez la carte **Paquets du fabricant**.
3. Appuyez sur **Rechercher un paquet…** et consultez d’abord **Recommandées pour ce panneau**. Une courte note explique pourquoi chaque application figure dans la liste.
4. Si l’application n’y figure pas, cherchez dans **Autres applications** ou **Applications les plus gourmandes en CPU**, ou saisissez le nom de son paquet.
5. Appuyez sur **Neutraliser** à côté de l’application. Le bouton **Neutraliser toutes les applications recommandées**, s’il apparaît, neutralise uniquement les applications admissibles portant le badge **recommandée**.

Vos choix s’appliquent une fois la configuration initiale terminée. L’application du panneau les applique à nouveau aux applications admissibles chaque fois qu’elle démarre.

La neutralisation arrête l’application, l’empêche de se lancer au démarrage et l’empêche de s’afficher par-dessus le tableau de bord. L’application et ses données restent sur le panneau.

Vous ne pouvez pas neutraliser l’interface système, l’application Paramètres, la téléphonie, le framework Android ni Panel Assistant lui-même.

<a id="undo-it"></a>

## Annuler la neutralisation

Appuyez sur **Réactiver** à côté de l’application dans la carte **Paquets du fabricant**. Cette action tente aussi de rétablir la permission de superposition sur le tableau de bord si l’application en disposait avant sa neutralisation.

<a id="open-the-panels-address-directly"></a>

## Ouvrir directement l’adresse du panneau

Avec la version 1.0 de l’application du panneau, vous pouvez aussi utiliser `http://<panel-ip>:8888/install` (port par défaut). Si le mode Renforcé est activé et que vous utilisez un autre appareil, approuvez chaque modification sur le panneau.

Une fois que Panel Assistant 1.1 gère un panneau équipé de la version 1.1 de l’application, utilisez plutôt la barre latérale. Depuis un autre appareil, cette adresse ne permet de lister, de neutraliser ou de réactiver les paquets que si le réglage **API REST** du panneau est activé.
