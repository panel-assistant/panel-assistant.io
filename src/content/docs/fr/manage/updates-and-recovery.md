---
title: Mises à jour et récupération
description: Maintenir l’application du panneau à jour et savoir ce qui peut être récupéré en cas de problème.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="updating-a-panel"></a>

## Mettre à jour un panneau

1. Pour être sûr de disposer d’une sauvegarde, [faites-en une](#make-a-backup) au préalable.
2. Dans Home Assistant, ouvrez **Paramètres → Système → Mises à jour** et recherchez l’entité de mise à jour du panneau.
3. Si elle propose une version plus récente, installez-la. Panel Assistant confirme que le panneau a repris un fonctionnement normal.

Sur les panneaux pris en charge, la mise à jour peut aussi installer une version compatible de System WebView, qui affiche votre tableau de bord. Si cette étape reste inachevée, utilisez **Réessayer** dans la [réparation](/fr/home-assistant/repairs/) liée à la mise à jour du panneau. Pour les autres panneaux, consultez [Mettre à jour le WebView système](/fr/hardware/guides/update-the-webview/).

<a id="automatic-updates"></a>

### Mises à jour automatiques

Panel Assistant 1.0 ne met à jour un panneau qu’à votre demande. Dans Panel Assistant 1.1, ouvrez **Tous les panneaux → Paramètres** et recherchez **Mettre à jour les panneaux automatiquement** sous **Système**.

- **Activé :** la mise à jour de Panel Assistant installe aussi la version correspondante de l’application sur tous les panneaux, un par un. Un panneau éteint la reçoit dès qu’il se rallume.
- **Désactivé :** les mises à jour ne démarrent qu’à votre demande.

Cette option est activée par défaut pour les nouvelles installations et désactivée si vous aviez déjà des panneaux avant la version 1.1.

<a id="panels-that-need-adb"></a>

### Panneaux qui ont besoin d’ADB

Certains panneaux ne peuvent pas installer eux-mêmes les mises à jour de l’application. Panel Assistant les met à jour via ADB, la connexion de débogage d’Android.

Si une autorisation est nécessaire, Home Assistant affiche une réparation qui indique le nom du panneau. Suivez les instructions de la réparation et acceptez la demande sur ce panneau.

Vous pourrez [retirer cette autorisation](/fr/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) plus tard.

<a id="a-panel-that-cannot-be-updated"></a>

### Un panneau qui ne peut pas être mis à jour

Si ADB cesse de fonctionner sur un panneau qui en a besoin, le panneau continue de fonctionner avec sa version actuelle. Dès que Home Assistant détecte le problème, il affiche une réparation qui indique le nom du panneau. Dans Panel Assistant 1.1, si le panneau est connecté, cela se produit généralement après l’échec d’une mise à jour.

Une mise à jour du micrologiciel du fabricant, une réinitialisation d’usine ou une option du fabricant qui rétablit le logiciel d’origine peuvent désactiver ADB. Sur la plupart des panneaux, il suffit de réactiver les options pour les développeurs et le débogage USB pour rétablir les mises à jour. Consultez [Préparer un panneau](/fr/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Utilisez un câble USB si la réparation reste affichée ou si le panneau désactive lui-même le débogage réseau. C’est le cas, par exemple, d’un Meta Portal après un redémarrage ou d’un Shelly Wall Display après une réinitialisation.

Sur un Sonoff NSPanel Pro 120P, la connexion USB peut effacer les applications et les paramètres du panneau. [Essayez d’abord la connexion réseau](/fr/hardware/panels/sonoff/nspanel-pro-120p/#turn-on-debugging).

1. Si le panneau est raccordé au secteur, coupez le courant au disjoncteur avant de le retirer du mur. Laissez le disjoncteur coupé tant que le panneau est connecté à un ordinateur.
2. Branchez le panneau à votre ordinateur par USB.
3. Lancez l’installateur USB depuis Home Assistant, comme indiqué dans [Installer par USB](/fr/install/install-over-usb/#it-starts-inside-home-assistant). Vous n’avez pas besoin de désinstaller l’application au préalable.
4. Si le panneau le demande, cochez **Toujours autoriser depuis cet ordinateur** et appuyez sur **Autoriser**. Attendez que l’installateur indique que Panel Assistant peut de nouveau joindre le panneau.
5. Installez la mise à jour du panneau depuis Home Assistant. Ses paramètres et son historique sont conservés.

Si Home Assistant affiche également **Autoriser les mises à jour sur …**, le panneau n’a pas encore accepté cette instance de Home Assistant :

1. Ouvrez cette réparation. Vous pouvez aussi aller dans **Paramètres**, **Appareils et services**, **Panel Assistant**, sélectionner **Configurer** pour le panneau et choisir **Autoriser les mises à jour**.
2. Lorsque le panneau le demande, cochez **Toujours autoriser depuis cet ordinateur** et appuyez sur **Autoriser**.

<a id="what-an-update-protects"></a>

## Ce qu’une mise à jour protège

Avant de mettre à jour l’application du panneau depuis Home Assistant, Panel Assistant tente de créer et de vérifier une sauvegarde des paramètres du panneau. Si cette sauvegarde échoue :

- **Panel Assistant 1.0** interrompt la mise à jour.
- **Panel Assistant 1.1** interrompt la mise à jour si le panneau reste occupé. Dans la plupart des autres cas, il poursuit la mise à jour sans nouvelle sauvegarde et affiche la notification **Échec de la sauvegarde avant la mise à jour**.

Consultez [le contenu des sauvegardes et la procédure de restauration](/fr/manage/install-safety/#backed-up-before-app-updates).

<a id="make-a-backup"></a>

### Faire une sauvegarde

Faites une sauvegarde avant toute modification dont vous n’êtes pas sûr.

1. Dans la barre latérale de Panel Assistant, choisissez le panneau et ouvrez **Installer**.
2. Sous **Sauvegarde et restauration**, choisissez **Télécharger la sauvegarde**. Saisissez une phrase secrète pour obtenir un fichier `.hpb` chiffré ou choisissez un fichier `.zip` non chiffré. Conservez le fichier téléchargé.

Pour utiliser une sauvegarde sur un autre panneau, consultez [Remplacer un panneau en panne](/fr/manage/replace-a-panel/).

<a id="if-a-restore-does-not-complete"></a>

### Si une restauration n’aboutit pas

Dans Panel Assistant 1.1, si une restauration échoue, reste partielle ou est interrompue, le réglage **API REST** du panneau s’active. Vous pouvez ainsi toujours accéder au panneau via votre réseau pour réessayer.

En cas d’interruption, ce réglage s’active au prochain démarrage de l’application. Si le panneau ne peut pas enregistrer la modification, le résultat de la restauration le signale. L’application réessaie alors à son prochain démarrage.

Pour désactiver ce réglage, ouvrez **Configurer** sur le panneau ou sur sa page dans la barre latérale de Panel Assistant. Le réglage **API REST** se trouve sous **Système**, dans les paramètres avancés. Vous ne pouvez pas le modifier depuis une page ouverte à l’adresse du panneau sur un autre appareil.

<a id="recovery"></a>

## Récupération

- **Le tableau de bord ne se charge plus après une mise à jour :** consultez [Dépannage](/fr/manage/troubleshooting/).
- **Écran noir, lanceur figé ou boucle de démarrage sur un panneau mural sans boutons :** consultez [Récupérer un panneau bloqué](/fr/hardware/guides/rescue-a-stuck-panel/).
- **Micrologiciel :** Panel Assistant n’y touche jamais. Sur certains panneaux rootés, vous pouvez [sauvegarder et restaurer le micrologiciel](/fr/hardware/guides/firmware-backup-and-restore/) manuellement.

:::danger
La restauration du micrologiciel est expérimentale et n’a pas été testée sur un appareil rendu inutilisable. Toute intervention sur les partitions peut rendre un panneau inutilisable. Lisez ce guide en entier avant de commencer.
:::
