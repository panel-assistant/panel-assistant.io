---
title: Dépannage
description: Les problèmes courants d’un panneau mural et les premiers points à vérifier.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Si aucune section ci-dessous ne correspond à votre problème, ouvrez le rapport du panneau :

1. Dans Home Assistant, ouvrez **Paramètres → Appareils et services → Panel Assistant**. Ouvrez la page de l’appareil correspondant au panneau et vérifiez son capteur d’état.
2. Sélectionnez **Visiter**.
3. Dans la carte **Fonctionnalités**, ouvrez **Rapport de diagnostic** (`/diag`).

Si Home Assistant ne peut pas joindre le panneau, vérifiez son alimentation et sa connexion réseau. Ouvrez ensuite `http://<panel-address>:8888/diag` dans un navigateur.

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## Le tableau de bord est vide, partiellement affiché ou rempli d’erreurs de script

1. Vérifiez le WebView système, qui affiche le tableau de bord. Une version obsolète est la cause la plus fréquente de ces problèmes. Le guide [Mettre à jour le WebView système](/fr/hardware/guides/update-the-webview/) indique la méthode de mise à jour adaptée à votre panneau.
2. Appuyez sur **Recharger le tableau de bord** sur la page de l’appareil correspondant au panneau.
3. Dans Panel Assistant 1.1, si le tableau de bord intégré reste bloqué, [activez le bouton **Redémarrer l’application du tableau de bord** et appuyez dessus](/fr/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app). Seuls les panneaux pris en charge disposent de ce bouton.

Si le WebView est à jour, consultez la section [démarrage et récupération](/fr/manage/built-in-renderer/#startup-and-recovery).

<a id="the-dashboard-is-slow"></a>

## Le tableau de bord est lent

Consultez la page [Performances](/fr/manage/performance/) pour savoir quoi mesurer et quelles solutions sont généralement efficaces.

<a id="the-installer-cannot-reach-the-panel"></a>

## L’installateur ne peut pas joindre le panneau

Sur le réseau :

1. Vérifiez l’adresse du panneau dans la liste des appareils de votre routeur.
2. Dans les paramètres du panneau, vérifiez que le débogage réseau (ADB réseau sur le port TCP 5555) est toujours activé. Certains panneaux le désactivent après un redémarrage.
3. Si le panneau vous demande d’autoriser la connexion, acceptez.

Par USB :

1. Utilisez Chrome, Edge ou un autre navigateur basé sur Chromium sur l’ordinateur auquel le câble est connecté.
2. Vérifiez que le débogage USB est activé, puis essayez un autre câble.

Le guide [Préparer le panneau](/fr/install/prepare-a-panel/) et les [pages consacrées au matériel](/fr/hardware/) expliquent comment activer le débogage. Si le panneau refuse toute connexion réseau, [installez par USB](/fr/install/install-over-usb/).

<a id="a-network-install-stopped-partway"></a>

## Une installation réseau s’est arrêtée en cours de route

Ne désinstallez pas Panel Assistant, n’effacez pas ses données et ne réinitialisez pas le panneau.

Retrouvez votre message ci-dessous et suivez les étapes indiquées.

Le panneau est déjà ajouté et vous étiez en train d’autoriser les mises à jour dans **Configurer** ou dans une réparation ? Réessayez alors à cet endroit. N’ajoutez pas de nouveau l’intégration, même si une étape vous le demande.

<a id="no-apk-was-installed"></a>

### Aucun APK n’a été installé

Le message indique que rien n’a été installé, que l’application ou l’APK (son fichier d’installation) n’a pas été installé, ou qu’aucune modification n’a été apportée au panneau.

1. Vérifiez que le panneau est allumé et connecté à votre réseau à la même adresse.
2. Ajoutez de nouveau l’intégration Panel Assistant et saisissez cette adresse.
3. Si l’installation s’arrête de nouveau au même endroit et que Panel Assistant est présent sur le panneau, suivez la section suivante. Sinon, [demandez de l’aide](#the-install-may-have-changed-the-panel).

<a id="installed-but-not-started-or-checked"></a>

### Installé, mais pas démarré ou vérifié

Le message indique que Panel Assistant est installé, mais que Home Assistant n’a pas pu le démarrer, le joindre ou terminer sa vérification.

1. Ouvrez Panel Assistant depuis la liste des applications du panneau et attendez que son écran de configuration ou son tableau de bord s’affiche. Si aucun des deux ne s’affiche, ne relancez pas l’installation automatique : [demandez de l’aide](#the-install-may-have-changed-the-panel).
2. Ajoutez de nouveau l’intégration Panel Assistant avec la même adresse. Lorsque l’application répond, Home Assistant n’installe rien.
3. Si le message « Terminer la configuration de ce panneau » s’affiche, choisissez **Ouvrir l’assistant de configuration** et suivez toutes les étapes.
4. Si le message « Panel Assistant est installé mais pas connecté » s’affiche, choisissez **Se connecter à Home Assistant**.

Home Assistant peut indiquer qu’une autre version compilée de l’application est déjà installée sur le panneau. Dans ce cas, ouvrez l’application sur le panneau, fermez la boîte de dialogue et ajoutez de nouveau le panneau.

<a id="the-install-may-have-changed-the-panel"></a>

### L’installation a peut-être modifié le panneau

Le message indique que l’installation s’est interrompue en cours de route, qu’elle ne s’est peut-être pas terminée ou que sa fin n’a pas pu être confirmée. Dans les versions antérieures, l’installateur « s’est arrêté avec un résultat non reconnu » ou ne peut pas garantir qu’il est sûr de continuer.

Ne relancez pas encore l’installation automatique. Dans une réparation, sélectionnez **Réessayer** uniquement après avoir vérifié le panneau et le [rapport d’assistance](/fr/home-assistant/support-report/). Regardez le panneau :

- **Panel Assistant s’affiche ou s’ouvre depuis la liste des applications :** suivez [la section précédente](#installed-but-not-started-or-checked) pour le connecter.
- **Panel Assistant n’est pas sur le panneau :** demandez de l’aide dans les [tickets de l’intégration](https://github.com/panel-assistant/ha-integration/issues). Indiquez le modèle du panneau, la version que vous avez choisie, le message complet et les lignes du journal de Home Assistant contenant `panel_assistant`.

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## Le matériel du panneau n’apparaît pas dans Home Assistant

Les [pages consacrées au matériel](/fr/hardware/) indiquent ce que chaque panneau expose.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## Le panneau reste bloqué sur un écran noir ou une application figée

Suivez le guide [Récupérer un panneau bloqué](/fr/hardware/guides/rescue-a-stuck-panel/). Lisez d’abord ses consignes de sécurité électrique. Si le panneau ne peut pas être récupéré, consultez le guide [Remplacer un panneau en panne](/fr/manage/replace-a-panel/).

<a id="https-and-lets-encrypt-certificate-errors"></a>

## Erreurs de certificat HTTPS et Let's Encrypt

Cette section s’applique si seul le panneau signale un certificat non approuvé. Vérifiez si votre proxy inverse présente une chaîne exclusivement ECDSA vers `ISRG Root X2` sans signature croisée de `ISRG Root X1`. Si c’est le cas, configurez le proxy ou le client ACME pour qu’il présente le certificat par défaut dont la chaîne remonte à `ISRG Root X1`.

Les panneaux muraux dont la ROM complète est archivée disposent des certificats racines suivants :

- **ISRG Root X1 (`6187b673.0`) :** présent sur tous ces panneaux.
- **ISRG Root X2 (`8794b4e3.0`) :** présent sur les panneaux sous Android 14, comme Sunworld P76S01 et ZHICAI SMT1019. Également présent sur Shelly Wall Display à partir de la version 2.8.5 du micrologiciel. Absent de tous les autres panneaux archivés sous Android 8.1, 9, 10 et 11.

Dans Panel Assistant 1.1, la ligne `[tls-trust]` du rapport `/diag` du panneau indique lesquels de ces certificats racines le panneau approuve.

<a id="the-panels-clock-or-timezone-is-wrong"></a>

## L’heure ou le fuseau horaire du panneau est incorrect

Dans Panel Assistant 1.1, avec la version 1.1 de l’application du panneau, vérifiez que l’option **Utiliser l’heure et le fuseau horaire de Home Assistant** est activée. Le panneau vérifie l’heure de Home Assistant toutes les cinq minutes.

Si l’horloge est trop décalée pour établir une connexion sécurisée, vous devrez peut-être la corriger manuellement.

<a id="see-the-panels-live-log"></a>

## Consulter le journal du panneau en direct

- **Panel Assistant 1.1 :** ouvrez **Tous les panneaux** dans la barre latérale de Panel Assistant et choisissez **Journaux**.
- **Panel Assistant 1.0 :** utilisez l’onglet **Journaux** sur la page du panneau lui-même.

Dans la version 1.1, gardez l’onglet ouvert : sauf si vous définissez une destination pour les journaux, les lignes ne s’affichent que lorsque l’onglet est ouvert. Un redémarrage de Home Assistant les efface.

<a id="something-else"></a>

## Autre problème

Posez votre question dans les [tickets de l’intégration](https://github.com/panel-assistant/ha-integration/issues) ou, pour l’application du panneau elle-même, dans les [tickets de ha-paneld](https://github.com/panel-assistant/android/issues). Indiquez le modèle du panneau et la version affichée sur la page de l’appareil correspondant au panneau, puis joignez le fichier de diagnostics téléchargé depuis cette page.

Relisez les diagnostics avant de les publier. Supprimez tout ce qui permet d’identifier votre panneau, votre réseau ou votre installation Home Assistant.
