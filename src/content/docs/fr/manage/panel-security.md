---
title: Compte du panneau et sécurité réseau
description: Choisissez le compte Home Assistant utilisé par votre panneau et prévoyez son accès réseau.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Pour permettre au panneau d’accéder aux tableaux de bord sans accéder aux paramètres de Home Assistant, connectez-le avec un compte non administrateur. [Créez d’abord cet utilisateur](https://www.home-assistant.io/docs/configuration/user-configuration/) si nécessaire. Masquer un élément de la barre latérale ne limite pas l’accès à cet élément.

<a id="change-the-panels-sign-in"></a>

## Changer le compte de connexion du panneau

1. Dans Home Assistant, ouvrez **Panel Assistant**, sélectionnez le panneau, puis ouvrez son onglet **Configurer**.
2. Sous **Connexion à Home Assistant**, choisissez **Reconnecter** et **Copier le lien**.
3. Ouvrez le lien dans une fenêtre de navigation privée.
4. Connectez-vous avec le compte Home Assistant existant que le panneau doit utiliser. Laissez le navigateur revenir au panneau.
5. Si **Paramètres → Système → Réparations** affiche **Confirmer l’utilisateur Home Assistant de &lt;panneau&gt;**, choisissez **Vérifier et confirmer**. Ne validez que si l’utilisateur indiqué est celui que vous avez choisi.

Si votre navigateur ne peut pas joindre le panneau, connectez-vous au réseau du panneau. Si le panneau n’est pas connecté à Home Assistant, connectez-vous directement sur son écran. Ouvrez **Configurer**, puis **Connexion à Home Assistant**.

<a id="which-account-a-new-panel-uses"></a>

## Quel compte utilise un nouveau panneau ?

Un nouveau panneau utilise normalement au départ le compte Home Assistant auquel vous êtes connecté sur votre ordinateur, avec les autorisations de ce compte. Les panneaux installés par USB et ceux qui utilisent HTTP restent connectés avec le compte utilisé lors de la configuration. Les panneaux existants conservent leur compte jusqu’à ce que vous le changiez.

Un nouveau panneau peut basculer vers le compte partagé non administrateur de Panel Assistant, réservé à un usage local, si toutes les conditions suivantes sont réunies :

- vous effectuez l’installation par le réseau avec Panel Assistant 1.1 et une application de panneau compatible ;
- vous configurez le panneau en tant qu’administrateur de Home Assistant ;
- le panneau se connecte à Home Assistant via une connexion HTTPS qu’il reconnaît comme fiable.

<a id="give-the-panel-its-own-dashboard"></a>

## Attribuer au panneau son propre tableau de bord

Home Assistant enregistre un tableau de bord et un thème par défaut pour chaque utilisateur. Si le panneau dispose de son propre compte utilisateur, vous pouvez modifier ces réglages sans affecter ceux de votre téléphone.

Avec le [moteur de rendu intégré](/fr/manage/built-in-renderer/), vous pouvez aussi définir ces réglages pour ce panneau dans son onglet **Configurer** :

- **Tableau de bord d’accueil** : sélectionnez un tableau de bord ou choisissez **Auto** pour utiliser le tableau de bord par défaut de l’utilisateur du panneau.
- **Thème du tableau de bord** : choisissez **Clair**, **Sombre** ou **Comme dans Home Assistant**. Un thème qui ne propose qu’un mode [conserve ce mode](/fr/manage/built-in-renderer/#theming).

<a id="put-the-panel-on-a-separate-network"></a>

## Placer le panneau sur un réseau séparé

Un panneau peut utiliser un VLAN sans accès à Internet si votre pare-feu permet toujours :

- au panneau et à Home Assistant de communiquer dans les deux sens ;
- à un navigateur de votre réseau d’accéder au panneau pour l’authentification ;
- à Home Assistant de joindre la source des mises à jour.

La référence de sécurité indique les [ports que le panneau peut ouvrir](/fr/reference/security/#what-the-panel-opens).

Avec ces accès, Panel Assistant peut envoyer les mises à jour de l’application du panneau et, sur les panneaux compatibles, celles de WebView.

Le panneau a besoin d’un accès à Internet pour télécharger WebView lors d’une première installation par le réseau ou lorsque Home Assistant [ne peut pas le fournir](/fr/hardware/guides/update-the-webview/).

Un réseau séparé ne réduit pas les droits du compte du panneau. L’interface web et les commandes courantes du panneau supposent un [réseau local de confiance](/fr/reference/security/).
