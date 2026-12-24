---
title: Installer par USB
description: Mettre en service un panneau neuf depuis votre navigateur avec un câble USB, avant de le fixer au mur.
sourceCommit: 2ef99e6f646c9c16596e51ebee3c239cce4ec471
---

La méthode USB s’adresse à un panneau encore dans sa boîte ou dont le logiciel du fabricant complique l’accès réseau. Branchez le panneau à l’ordinateur devant lequel vous êtes installé : votre navigateur installe l’application du panneau directement par le câble. Le panneau n’a pas besoin d’ADB sur le réseau. Votre navigateur doit rester connecté à Home Assistant, qui fournit la version vérifiée. La plupart des gens ne l’utilisent qu’une seule fois, avant de fixer le panneau.

## Tout commence dans Home Assistant

L’installateur USB est lancé depuis Home Assistant par un administrateur : allez dans **Paramètres**, **Appareils et services**, **Ajouter une intégration**, choisissez **Panel Assistant**, puis **Installer par USB sur cet ordinateur**. Le lien **Ajouter un panneau** sur la page Panel Assistant de la barre latérale ouvre le même choix. Home Assistant vérifie la version publiée et la transmet à l’installateur, qui s'ouvre dans sa propre fenêtre sécurisée. C'est pourquoi ce site ne comporte pas de bouton d'installation : la page qui effectue l'installation accepte uniquement une version publiée provenant de votre propre Home Assistant. Ainsi, rien n'est installé sur votre panneau sans avoir été vérifié par Home Assistant.

## Ce qu'il vous faut

- L'[intégration](/fr/home-assistant/custom-integration/) installée et un compte administrateur.
- Un navigateur basé sur Chromium, comme Chrome ou Edge. Firefox et Safari ne peuvent pas communiquer avec les périphériques USB.
- Un câble USB permettant le transfert de données entre le panneau et l’ordinateur sur lequel fonctionne ce navigateur. Ne le branchez pas au serveur Home Assistant.
- Un accès au port USB du panneau. Sur un panneau mural, il peut se trouver au dos ou à l’intérieur du boîtier. Consultez d’abord la [page consacrée au matériel](/fr/hardware/) de votre modèle. Si elle ne précise pas où se trouve le port, demandez-le au vendeur. Si le panneau est raccordé directement au secteur, coupez le disjoncteur correspondant avant de le décrocher du mur et laissez le disjoncteur coupé tant que le panneau est relié à un ordinateur.
- Le débogage USB activé dans les options pour les développeurs du panneau. Si le panneau affiche une demande d’autorisation lors de la connexion, quelqu’un doit l’accepter sur son écran ; certains panneaux ne la demandent jamais. Les [pages consacrées au matériel](/fr/hardware/) donnent les procédures de débogage connues et identifient les modèles dont l’accès USB initial reste non vérifié.

## Le déroulement

1. Sélectionnez **Ouvrir l’installateur USB**. Sur la page qui s’ouvre, conservez la version recommandée et appuyez sur **Continuer**. Home Assistant propose les versions compatibles les plus récentes qu’il peut vérifier. Les versions de test sont signalées et proposées lorsque l’intégration en cours d’exécution les autorise.
2. L’installateur s’ouvre dans une nouvelle fenêtre et vérifie la version publiée. Appuyez sur **Trouver mon panneau** et choisissez le panneau dans la liste du navigateur.
3. Si le panneau vous demande d’autoriser le débogage USB, cochez **Toujours autoriser depuis cet ordinateur** et approuvez la demande sur l’écran du panneau. Certains panneaux ne demandent rien et l’installateur poursuit directement.
4. Pour une nouvelle installation, confirmez avant que l’application ne soit copiée ou installée. Si la compilation exacte sélectionnée est déjà installée, Continuer termine sa configuration. Si une autre compilation de l’application est déjà installée, l’installateur la reconnecte à Panel Assistant en activant ADB réseau si nécessaire ; il n’installe pas de mise à jour.
5. Gardez le câble branché et la fenêtre de l’installateur ouverte jusqu’à ce qu’elle annonce la fin de l’installation. Si le panneau n’est pas encore connecté au Wi-Fi, l’installateur ouvre les paramètres Wi-Fi sur le panneau via USB et attend pendant que vous l’y connectez, puis poursuit la configuration dans le même onglet dès que le panneau obtient une adresse sur votre réseau. Vous pouvez aussi ignorer cette étape et connecter le Wi-Fi plus tard depuis l’écran du panneau. Lorsque l’ordinateur se trouve sur le même réseau, l’installateur ouvre automatiquement l’assistant de configuration du panneau ; s’il vous demande de terminer sur l’écran du panneau ou indique que le panneau a une session ouverte sur une autre instance de Home Assistant, suivez les instructions affichées.

Si le panneau ne figure pas dans la liste du navigateur, vérifiez que le débogage USB est activé, puis essayez un autre câble. Certains câbles alimentent le panneau sans transmettre de données. Sous Windows, l’absence d’un pilote USB peut aussi empêcher le panneau d’apparaître dans la liste. Les ordinateurs sous macOS ou Linux n’ont généralement pas besoin de pilote supplémentaire.

Si le câble se débranche en cours d’installation, rebranchez-le et attendez que le panneau démarre. Si le message d’erreur vous invite à réessayer, appuyez sur **Réessayer**, puis sur **Trouver mon panneau**. Si la fenêtre de l’installateur a été fermée, rouvrez-la depuis Home Assistant dans le même navigateur et choisissez la même version. L’installateur USB peut reprendre la progression enregistrée pour le même panneau et la même version si ses vérifications réussissent. S’il s’arrête, suivez les instructions à l’écran.

## Ensuite

L’application fonctionne sur le panneau. Si vous avez ignoré la connexion au Wi-Fi pendant l’installation, utilisez **Paramètres réseau** sur l’écran du panneau (ou l’application Paramètres du panneau) pour rejoindre votre réseau : son assistant de configuration et sa connexion à Home Assistant en ont tous deux besoin. Si le panneau n’apparaît pas dans Home Assistant une fois sa configuration terminée, allez dans **Paramètres**, **Appareils et services**, **Ajouter une intégration**, choisissez **Panel Assistant**, puis **Ajouter un panneau de votre réseau**, et saisissez l’adresse du panneau. L’installateur USB ne met pas à jour un panneau sur lequel l’application est déjà installée ; pour cela, voir [Mises à jour et récupération](/fr/manage/updates-and-recovery/).
