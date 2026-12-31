---
title: Remplacer un panneau en panne
description: Remplacez un panneau mural hors service en conservant vos identifiants d’entité, votre historique et la plupart de vos automatisations.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Un nouveau panneau peut reprendre les identifiants d’entité de l’ancien. Vos tableaux de bord et la plupart de vos automatisations continuent alors de fonctionner, et vous conservez votre historique.

:::caution
Ne supprimez pas encore l’ancien panneau. Dans Panel Assistant 1.0, la suppression du panneau entraîne aussi celle de ses sauvegardes.
:::

Vous ne savez pas si le panneau est hors service ? Essayez d’abord de [débloquer le panneau](/fr/hardware/guides/rescue-a-stuck-panel/).

<a id="let-the-new-panel-take-over"></a>

## Laisser le nouveau panneau prendre le relais

À partir de Panel Assistant 1.1.0-rc2, un nouveau panneau peut reprendre le nom, la zone, les entités, l’historique et les automatisations de l’ancien.

1. Éteignez l’ancien panneau. S’il est raccordé au secteur, coupez le disjoncteur avant de remplacer le panneau.
2. Attendez que l’ancien panneau apparaisse comme indisponible dans Home Assistant.
3. [Ajoutez le nouveau panneau](/fr/install/installing-ha-paneld/) via le réseau. À la question **Ce panneau en remplace-t-il un autre ?**, choisissez l’ancien panneau et confirmez.
4. Dans la barre latérale de Panel Assistant, ouvrez **Tous les panneaux**, **Sauvegardes**. Sur la carte du panneau, restaurez une sauvegarde antérieure au remplacement. L’[étape 6](#6-restore-the-settings) indique quand ignorer cette opération.

Si Home Assistant ne pose pas cette question ou si vous effectuez l’installation par USB, suivez plutôt les sections numérotées ci-dessous.

<a id="1-write-down-its-details"></a>

## 1. Noter les informations du panneau

Dans Home Assistant, ouvrez la page de l’ancien panneau dans la liste des appareils et notez :

- son nom, sa pièce et les identifiants d’entité que vous utilisez, indiqués dans les paramètres de chaque entité
- les automatisations, scripts et scènes qui figurent sur cette page
- les entités que vous avez renommées, masquées ou activées, les relais affichés comme éclairage, serrure ou ventilateur, ainsi que les entrées

Vous avez déjà supprimé le panneau ? Ouvrez vos automatisations, scripts et cartes de tableau de bord en mode édition pour retrouver ses identifiants d’entité. Notez les automatisations, scripts et cartes qui affichent un appareil inconnu.

<a id="2-save-its-last-backup"></a>

## 2. Conserver la dernière sauvegarde

Dans Panel Assistant 1.1, passez cette étape : les sauvegardes sont conservées pendant 30 jours après la suppression du panneau.

Dans la version 1.0, copiez le dossier `panel_assistant/backups` du dossier de configuration de Home Assistant sur votre ordinateur. Vous pouvez utiliser une application de partage de fichiers disponible dans **Paramètres**, **Applications**. Gardez cette copie confidentielle, car elle contient des informations de connexion.

Vous n’avez pas de sauvegarde ? Vous pouvez refaire les réglages manuellement.

<a id="3-delete-the-old-panel"></a>

## 3. Supprimer l’ancien panneau

Accédez à **Paramètres**, **Appareils et services**, **Panel Assistant**. Ouvrez le menu à trois points de l’ancien panneau et choisissez **Supprimer**.

<a id="4-add-the-new-panel"></a>

## 4. Ajouter le nouveau panneau

Si le panneau est raccordé au secteur, coupez le courant au disjoncteur avant de le remplacer. Puis [ajoutez le nouveau panneau](/fr/install/installing-ha-paneld/). Dans l’assistant de configuration :

- **Nom convivial :** utilisez le nom qui figure dans les anciens identifiants d’entité. Dans `sensor.hallway_wall_panel_temperature`, la pièce est Hallway et le nom est Wall Panel.
- **Pièce :** choisissez l’ancienne pièce uniquement si elle précède le nom complet dans les anciens identifiants. Dans `sensor.porch_panel_temperature`, le nom est Porch Panel, sans pièce. Sinon, laissez ce champ vide ici et dans la dernière fenêtre de Home Assistant, puis indiquez la pièce après l’étape 6.

<a id="5-check-the-entity-ids"></a>

## 5. Vérifier les identifiants d’entité

S’ils diffèrent de ceux que vous avez notés, ouvrez la page du nouveau panneau dans la liste des appareils :

1. Indiquez la pièce si elle manque, sauf si l’étape 4 vous demandait de laisser ce champ vide.
2. Ouvrez le menu à trois points et choisissez **Recréer les identifiants d’entité**. Les nouveaux identifiants s’affichent avant toute modification.
3. Si cela permet de retrouver davantage d’anciens identifiants, choisissez **Mettre à jour**. Sinon, choisissez **Annuler**.
4. Modifiez les identifiants qui diffèrent encore dans les paramètres de chaque entité concernée.

<a id="6-restore-the-settings"></a>

## 6. Restaurer les paramètres

Passez cette étape si le nouveau panneau est d’un modèle différent et que vous avez sélectionné manuellement le profil matériel de l’ancien.

- **1.1 :** dans la barre latérale de Panel Assistant, ouvrez **Tous les panneaux**, **Sauvegardes**. Sur la carte du nouveau panneau, choisissez **Restaurer à partir d’un autre panneau**. Si cette option ou l’ancien panneau n’apparaît pas, refaites les réglages manuellement.
- **1.0 :** sélectionnez le nouveau panneau dans la barre latérale de Panel Assistant, puis **Installer**. Sous **Sauvegarde et restauration**, sélectionnez le fichier le plus récent dont l’aperçu affiche l’ancien panneau, puis **Restaurer cette archive maintenant**.

<a id="7-redo-the-rest"></a>

## 7. Refaire les autres réglages

Lorsque vous supprimez l’ancien panneau, Home Assistant supprime aussi :

- les noms, icônes et étiquettes que vous avez attribués à ses entités, ainsi que vos réglages de masquage et d’activation
- vos choix concernant les entités accessibles à Assist, donc vérifiez qu’aucune donnée privée n’est de nouveau exposée
- les relais affichés comme éclairage, serrure ou ventilateur, ainsi que certaines entrées

Les automatisations et les scripts qui utilisent le panneau en tant qu’appareil cessent aussi de fonctionner, parfois **sans avertissement**. Ouvrez chacun d’eux, sélectionnez le nouveau panneau et enregistrez.
