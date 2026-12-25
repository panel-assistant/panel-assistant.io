---
title: Sécurité de l’installation
description: Comment sauvegarder un panneau, quelles données sont sauvegardées avant une mise à jour et que faire si l’installation s’interrompt.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Une sauvegarde avant les mises à jour de l’application

Faites toujours une sauvegarde complète avant de supprimer l’application ou d’effacer ses données. Faites-en aussi une avant de mettre à jour l’application, car la sauvegarde automatique peut échouer.

1. Dans Home Assistant, choisissez le panneau dans la barre latérale de Panel Assistant.
2. Ouvrez **Installer**. Sous **Sauvegarde et restauration**, choisissez **Télécharger la sauvegarde**.
3. Définissez une phrase secrète pour obtenir un fichier `.hpb` chiffré. Si vous perdez cette phrase, vous ne pourrez pas la récupérer. Une sauvegarde non chiffrée est un fichier `.zip`.
4. Vérifiez que le fichier téléchargé n’est pas vide et conservez-le en lieu sûr. Les deux formats peuvent contenir des identifiants de connexion.

Pour restaurer la sauvegarde, ouvrez **Installer**, puis **Restaurer**. Le résultat s’affiche dans la même carte.

Dans Panel Assistant 1.1, vous pouvez aussi restaurer une sauvegarde automatique depuis **Tous les panneaux → Sauvegardes** dans la barre latérale.

La sauvegarde contient les paramètres, l’état enregistré du panneau et le catalogue des profils. Elle contient aussi les identifiants de connexion à Home Assistant Companion si la case **Inclure les identifiants de connexion à Home Assistant Companion** est disponible et cochée. Après une restauration, le panneau reconstitue son catalogue d’entités et ses historiques de proximité et d’ambiance.

Panel Assistant tente de sauvegarder les paramètres avant chaque mise à jour de l’application depuis Home Assistant. Si cette sauvegarde échoue :

- **Panel Assistant 1.0** arrête la mise à jour. Il conserve jusqu’à cinq sauvegardes par panneau.
- **Panel Assistant 1.1** arrête la mise à jour si le panneau reste occupé. Dans la plupart des autres cas, il effectue la mise à jour sans nouvelle sauvegarde et affiche la notification **Échec de la sauvegarde avant la mise à jour**. Il conserve les sauvegardes selon leur ancienneté et garde aussi jusqu’à cinq des instantanés les plus récents pris avant une mise à jour pour chaque panneau.

<a id="if-an-install-stops-part-way"></a>

## Si une installation s’interrompt en cours de route

Vous pouvez la relancer, mais vérifiez d’abord si un message s’affiche.

- **Par le réseau :** si Home Assistant affiche un message, [retrouvez-le dans la rubrique Dépannage](/fr/manage/troubleshooting/#a-network-install-stopped-partway) et suivez les étapes indiquées. Sinon, ajoutez de nouveau le panneau avec la même adresse. Home Assistant vérifie le panneau avant toute modification.
- **Par USB :** suivez les instructions éventuelles de l’installateur. Si vous l’avez fermé, rouvrez-le depuis Home Assistant dans le même navigateur. Il vérifie l’étape interrompue, puis reprend l’installation.

<a id="if-the-panel-app-is-already-installed"></a>

## Si l’application du panneau est déjà installée

- **Par le réseau :** Home Assistant connecte le panneau sans rien installer.
- **Par USB :** si la version installée sur le panneau correspond exactement à celle que vous avez sélectionnée, l’installateur termine la configuration. Si une autre version est installée, il reconnecte le panneau sans [mettre à jour l’application](/fr/manage/updates-and-recovery/).

<a id="what-panel-assistant-leaves-alone"></a>

## Ce que Panel Assistant laisse intact

L’installation fait de l’application l’écran d’accueil du panneau et modifie certains paramètres Android. Avant de commencer, consultez [les modifications apportées par la configuration](/fr/install/installing-ha-paneld/#on-the-panel).

Panel Assistant ne roote jamais un panneau et ne modifie jamais son firmware. Sur certains panneaux disposant de l’accès root, vous pouvez [sauvegarder vous-même le firmware](/fr/hardware/guides/firmware-backup-and-restore/).
