---
title: Installer par USB
description: Installez l’application du panneau depuis votre navigateur avec un câble USB, avant de fixer le panneau au mur.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Installez l’application du panneau depuis votre navigateur avec un câble USB. Vous n’avez pas besoin d’activer le débogage réseau (ADB) sur le panneau.

Si le panneau est raccordé directement au secteur, coupez le disjoncteur correspondant avant de le décrocher du mur. Laissez le disjoncteur coupé tant que le panneau est relié à un ordinateur.

Sur un Sonoff NSPanel Pro 120P, l’utilisation du port USB peut effacer les applications et les paramètres du panneau. [Essayez d’abord de passer par le réseau](/fr/hardware/panels/sonoff/#gaining-adb-and-root-access).

<a id="what-you-need"></a>

## Ce qu’il vous faut

- L’[intégration Panel Assistant](/fr/home-assistant/custom-integration/) et un compte administrateur Home Assistant.
- Chrome, Edge ou un autre navigateur basé sur Chromium. Firefox et Safari ne fonctionnent pas.
- Un câble USB permettant le transfert de données. Certains câbles ne servent qu’à l’alimentation.
- Le [**débogage USB** activé](/fr/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) dans les options pour les développeurs du panneau.
- Un accès au port USB, qui peut se trouver à l’intérieur du boîtier. Consultez la [page consacrée au matériel](/fr/hardware/) de votre modèle ou renseignez-vous auprès du vendeur. Si cette page indique que l’accès USB n’a pas été vérifié, demandez les instructions au fournisseur avant de procéder à l’installation.

<a id="it-starts-inside-home-assistant"></a>

## Tout commence dans Home Assistant

1. Si le panneau est raccordé directement au secteur, vérifiez que le disjoncteur est coupé. Branchez le panneau à l’ordinateur sur lequel fonctionne votre navigateur, pas au serveur Home Assistant.
2. Dans Home Assistant, allez dans **Paramètres**, **Appareils et services**, **Ajouter une intégration** et choisissez **Panel Assistant**.
3. Choisissez **Installer par USB sur cet ordinateur**, puis **Ouvrir l’installateur USB**.
4. Conservez la version recommandée et appuyez sur **Continuer**.
5. Une nouvelle fenêtre s’ouvre. Gardez-la ouverte, laissez le câble branché et veillez à ce que Home Assistant reste accessible jusqu’à ce que l’installateur annonce la fin de l’installation.
6. Appuyez sur **Trouver mon panneau** et choisissez le panneau dans la liste.
7. Si le panneau vous demande d’autoriser le débogage USB, cochez **Toujours autoriser depuis cet ordinateur** et approuvez la demande.
8. Confirmez l’installation lorsque vous y êtes invité.
9. Si le panneau n’est pas connecté au Wi-Fi, choisissez votre réseau dans l’installateur. Si l’installateur ouvre les paramètres Wi-Fi du panneau à la place, connectez-vous depuis cet écran. Vous pouvez ignorer cette étape et vous connecter plus tard, mais la connexion est nécessaire pour la configuration.

Lorsque l’ordinateur et le panneau sont sur le même réseau, l’installateur ouvre automatiquement l’assistant de configuration du panneau. Si l’installateur s’arrête ou indique que le panneau est connecté à une autre instance de Home Assistant, suivez ses instructions. S’il vous le demande, terminez la configuration sur l’écran du panneau.

<a id="if-something-goes-wrong"></a>

## En cas de problème

- **Le panneau ne figure pas dans la liste :** vérifiez que le débogage USB est activé, puis essayez un autre câble. Appuyez à nouveau sur **Trouver mon panneau**.
  - Sous Windows, l’absence d’un pilote USB peut aussi empêcher le panneau d’apparaître dans la liste. Les Mac et les ordinateurs sous Linux n’ont généralement pas besoin de pilote USB.
- **Le câble s’est débranché :** rebranchez-le et attendez que le panneau démarre. Si vous êtes invité à réessayer, appuyez sur **Réessayer**, puis sur **Trouver mon panneau**.
- **La fenêtre de l’installateur s’est fermée :** rouvrez-la depuis Home Assistant dans le même navigateur et choisissez la même version. Si les vérifications de l’installateur réussissent, l’installation reprend au dernier point enregistré.

<a id="afterwards"></a>

## Ensuite

Si vous avez ignoré l’étape du Wi-Fi, ouvrez **Paramètres réseau** sur l’écran du panneau ou ouvrez sa propre application Paramètres. Connectez-le à votre réseau depuis cet écran.

Si le panneau n’apparaît pas dans Home Assistant une fois la configuration terminée, choisissez à nouveau **Ajouter une intégration**, puis **Panel Assistant**. Choisissez ensuite **Ajouter un panneau de votre réseau** et saisissez l’[adresse du panneau](/fr/install/installing-ha-paneld/#over-the-network).

Vous pouvez relancer l’installateur USB sur un panneau où l’application est déjà installée, mais il ne la met pas à jour. Pour la mettre à jour, consultez [Mises à jour et récupération](/fr/manage/updates-and-recovery/).
