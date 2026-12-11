---
title: Sécurité de l’installation
description: Ce que Panel Assistant vérifie avant de modifier un panneau, pourquoi une installation interrompue peut être relancée sans risque et ce qu’il sauvegarde avant une mise à jour.
sourceCommit: 761d6a72fee28ab8639a6dca9fa60452d2cb5ff7
---

Panel Assistant installe et met à jour les panneaux depuis Home Assistant. Il est conçu pour qu’une installation donne le même résultat, qu’elle s’exécute une seule fois ou qu’elle soit relancée après une interruption. Cette page décrit ses vérifications et les données qu’il conserve.

## Des vérifications avant toute modification

Les deux installateurs examinent le panneau avant de le modifier. L’installateur réseau vérifie ce qui est déjà présent et vous demande de confirmer l’installation. Un panneau qui exécute déjà l’application du panneau est adopté plutôt que réinstallé. L’installateur USB n’écrase pas une autre installation existante : si la compilation sélectionnée est déjà installée à l’identique, il termine sa configuration ; si une autre compilation est installée, il la reconnecte à Panel Assistant sans installer de mise à jour.

La version provient de votre propre Home Assistant. Home Assistant la vérifie avant de la transmettre à l’installateur : rien n’atteint donc le panneau sans avoir été vérifié par Home Assistant. [Installer par USB](/fr/install/install-over-usb/) et [Ajouter un panneau](/fr/install/installing-ha-paneld/) décrivent chaque méthode.

## Une installation peut être relancée sans risque

Une installation arrêtée en cours de route peut être relancée. Par USB, l’installateur conserve sa progression dans votre navigateur, vérifie d’abord l’étape interrompue, puis reprend à cet endroit au lieu de tout recommencer. Par le réseau, ajouter de nouveau le panneau avec la même adresse demande à Home Assistant de le vérifier à nouveau avant toute modification ; si l’application du panneau est déjà installée, Home Assistant la connecte sans rien installer.

Lorsque Home Assistant ne peut pas déterminer jusqu’où l’installation est allée, il s’arrête plutôt que de deviner, et son message le précise. Le [dépannage](/fr/manage/troubleshooting/#une-installation-réseau-sest-arrêtée-en-cours-de-route) explique chaque message et la marche à suivre.

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

<a id="une-sauvegarde-avant-chaque-mise-à-jour"></a>

## Une sauvegarde avant les mises à jour de l’application

Avant de mettre à jour l’application du panneau depuis Home Assistant, Panel Assistant vérifie une sauvegarde des paramètres du panneau. Panel Assistant 1.0.3 conserve jusqu’à cinq sauvegardes par panneau. Panel Assistant 1.1 conserve les sauvegardes selon leur ancienneté et garde aussi jusqu’à cinq des instantanés les plus récents pris avant une mise à jour pour chaque panneau. Après la mise à jour de l’application, il vérifie que le panneau fonctionne de nouveau correctement.

Avant une modification dont vous n’êtes pas sûr, et toujours avant de supprimer l’application ou d’effacer ses données, faites vous-même une sauvegarde complète. Dans l’interface web du panneau, ouvrez **Installer**, puis choisissez **Télécharger la sauvegarde** dans **Sauvegarde et restauration**. Vérifiez que le fichier téléchargé n’est pas vide. Une phrase secrète permet de créer un fichier `.hpb` chiffré. Si vous choisissez explicitement une sauvegarde non chiffrée, vous obtenez un fichier `.zip`. La sauvegarde contient les paramètres, l’état persistant du panneau et le catalogue des profils. Si la case **Inclure l’accès Home Assistant Companion** ou **Identifiants Home Assistant Companion**, selon la version, est disponible et cochée, la sauvegarde inclut aussi cette connexion. Les deux formats peuvent contenir des identifiants de connexion. Conservez la sauvegarde en lieu sûr. Le panneau réapprend le catalogue des entités et les historiques de proximité et d’ambiance, qui ne sont pas restaurés depuis la sauvegarde. Pour restaurer la sauvegarde, utilisez **Restaurer** sur la même page **Installer**.

## Ce que Panel Assistant laisse intact

Panel Assistant ne reflashe pas un panneau, ne lui donne pas l’accès root et ne touche jamais à son firmware. Sur certains panneaux disposant de l’accès root, la sauvegarde et la restauration du firmware constituent une opération manuelle distincte, décrite dans [sauvegarde et restauration du firmware](/fr/hardware/guides/firmware-backup-and-restore/). [Mises à jour et récupération](/fr/manage/updates-and-recovery/) explique ce qui peut être récupéré en cas de problème.
