---
title: Ajouter un panneau
description: Ajouter un panneau depuis Home Assistant, par le réseau ou avec un câble USB.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Vous remplacez un panneau en panne ? Lisez d’abord [Remplacer un panneau en panne](/fr/manage/replace-a-panel/).

Commencez par [préparer le panneau](/fr/install/prepare-a-panel/). Sur un Sonoff NSPanel Pro neuf, ouvrez aussi au moins une fois l’application eWeLink intégrée au panneau.

Si le panneau est encore dans sa boîte ou si le logiciel du fabricant complique l’accès au réseau, [installez l’application par USB](/fr/install/install-over-usb/).

<a id="over-the-network"></a>

## Par le réseau

1. Dans Home Assistant, allez dans **Paramètres**, **Appareils et services**, puis ajoutez **Panel Assistant**.
2. Saisissez l’adresse du panneau. Vous la trouverez dans la liste des appareils connectés à votre routeur.
3. Si le panneau vous demande d’autoriser le débogage, cochez **Toujours autoriser depuis cet ordinateur** et appuyez sur **Autoriser**.
4. Confirmez l’installation dans Home Assistant.
5. Terminez l’assistant de configuration sur l’écran du panneau ou scannez son code QR pour terminer depuis un téléphone. Vous donnez un nom au panneau et choisissez son tableau de bord.

Home Assistant ajoute alors le panneau comme appareil.

Si Panel Assistant indique que le panneau utilise encore l’ancienne application, [remplacez-la d’abord](/fr/home-assistant/repairs/#old-app-needs-090). Si l’installation s’interrompt en cours de route, consultez [Dépannage](/fr/manage/troubleshooting/#a-network-install-stopped-partway).

Ensuite, [connectez le panneau](/fr/home-assistant/connect-a-panel/) pour utiliser ses composants matériels dans Home Assistant.

<a id="what-setup-changes"></a>

## Ce que change la configuration

<a id="on-the-panel"></a>

### Sur le panneau

Panel Assistant n’effectue ces modifications que pendant une installation ou une mise à jour, ou lorsque vous confirmez une réparation pour la terminer. À partir de la version 1.1, les mises à jour peuvent être [automatiques](/fr/manage/updates-and-recovery/#automatic-updates).

Si vous rétablissez un réglage, il reste tel quel jusqu’à la prochaine mise à jour. Le service d’accessibilité et le débogage réseau sur les panneaux rootés font exception, comme indiqué ci-dessous.

- **Écran d’accueil.** Chaque installation ou mise à jour définit l’application comme écran d’accueil du panneau, sauf si vous avez choisi une autre application de tableau de bord.
- **Autorisations.** Une autorisation que vous avez désactivée le reste. L’application obtient :
  - l’accès à la caméra et au microphone si le panneau en dispose. Le [flux de la caméra](/fr/reference/security/#what-the-panel-opens) est désactivé par défaut
  - l’autorisation d’envoyer des notifications à partir d’Android 13
  - les autorisations de modifier les paramètres système, de s’afficher par-dessus les autres applications, d’installer ses propres mises à jour et de modifier les paramètres sécurisés
- **Assistant vocal.** Sur de nombreux panneaux équipés d’un microphone, il est activé dès le départ et reste à l’écoute d’un mot d’activation. Pour l’arrêter, désactivez [**Assistant vocal**](/fr/manage/voice-assistant/#turn-it-on) sur la carte **Voix** de la page **Configurer** du panneau.
- **Débogage réseau.** Panel Assistant met à jour l’application via ADB sur le port 5555. Lors d’une nouvelle installation par USB, l’installateur tente d’activer le débogage réseau. Sur certains panneaux, il ne reste pas activé après un redémarrage.
  - À partir de la version 1.0.5 de l’application du panneau, un panneau rooté laisse le débogage réseau dans l’état défini par son micrologiciel.
  - Sur les panneaux rootés pris en charge, vous pouvez activer **Laisser ADB désactivé** dans les paramètres du panneau lui-même. Cette option ferme le port tant que le panneau est connecté à Home Assistant. Panel Assistant utilise alors la connexion propre à l’application.
- **Administrateur de l’appareil.** Lorsque le verrouillage d’écran d’Android permet d’éteindre l’écran, l’application peut obtenir l’autorisation de le verrouiller.
- **Service d’accessibilité.** L’application l’active à chaque démarrage et le réactive généralement en quelques secondes si vous le désactivez. Elle l’utilise pour :
  - transmettre à Home Assistant les appuis sur les boutons physiques
  - afficher Retour et Applications récentes sur les panneaux sans touches de navigation
  - prendre des captures d’écran (à partir d’Android 11) et simuler des appuis depuis la page du panneau sur les panneaux sans accès root
  - se sélectionner elle-même quand Android demande quelle application utiliser comme écran d’accueil
  - appuyer sur Installer quand Android demande de confirmer une mise à jour de l’application elle-même
  - sur un Meta Portal, fermer au démarrage la demande de Meta d’afficher du contenu par-dessus les autres applications et définir le nom de l’appareil
- **Moteur du navigateur.** Sur les panneaux pris en charge qui en ont besoin, WebView, le moteur d’Android qui affiche votre tableau de bord, peut être mis à jour. En cas d’échec, vous pouvez [quand même terminer la configuration](/fr/install/prepare-a-panel/#2-the-system-webview-is-current).
- **Taille d’affichage et du texte.** Ces tailles sont réglées une seule fois sur les modèles qui en ont besoin.
- **Délai de mise en veille de l’écran.** Il est réglé sur la durée maximale au premier démarrage. Pour éviter cela, désactivez **Empêcher la baisse de luminosité en cas d’inactivité** dans les paramètres de l’application.
- **Signal sonore de démarrage.** Sur un panneau rooté, l’application coupe le son de la sonnerie et des notifications au premier démarrage. Pour éviter cela, désactivez **Couper le signal sonore de démarrage**.
- **Meta Portal.**
  - L’économiseur d’écran de Meta est désactivé.
  - Le centre de contrôle de Meta cesse d’afficher sa barre de balayage vers le haut par-dessus les autres applications.
  - Panel Assistant tente de désactiver le vérificateur de paquets d’Android pour que l’application puisse se mettre à jour elle-même. Si cette opération réussit, le Portal ne vérifie plus si les nouvelles applications sont signées par Meta avant de les installer.
- **Shelly Wall Display.** Le lanceur de Shelly cesse d’afficher son élément en surimpression dans le coin par-dessus les autres applications.

Home Assistant effectue aussi de lui-même les actions suivantes :

- Après le redémarrage d’un panneau rooté, il relance l’assistant root de l’application si celui-ci s’est arrêté.
- Si le micrologiciel de Shelly arrête l’application sur un Wall Display X2i, Home Assistant la rouvre en appuyant sur Accueil via le débogage réseau.

Avant d’annuler la configuration, lisez [Avant de supprimer ha-paneld](/fr/manage/removal-risks/). La suppression efface l’application et ses paramètres. Sur certains panneaux, il ne reste alors aucun moyen d’accéder aux paramètres d’Android.

Ouvrez ensuite le menu **Configurer** du panneau dans Home Assistant et choisissez **Retirer de ce panneau**. Panel Assistant tente de rétablir l’écran d’accueil, la taille d’affichage et du texte ainsi que les réglages du fabricant qu’il a modifiés.

La suppression ne désactive pas le débogage réseau. À partir de 1.1.0-rc2, elle annule aussi toute mise à jour du moteur du navigateur installée avec l’application du panneau 1.1.0-rc2 ou ultérieure. Les autres mises à jour sont conservées.

<a id="on-your-network-and-online"></a>

### Sur votre réseau et en ligne

- **Appareils qui signalent leur présence.** Tout appareil Android qui annonce le débogage réseau est proposé comme panneau. Il en va de même pour tout Shelly Wall Display qui signale sa présence.
- **Panneaux connus des autres applications.** Lorsque vous ouvrez Ajouter un panneau, Panel Assistant recherche les panneaux connus de Fully Kiosk, Shelly, ESPHome ou de l’application Companion. Il vérifie brièvement leurs ports de débogage réseau et leurs ports d’application.
- **Vérification en arrière-plan.** À partir de la version 1.1, cette vérification s’exécute aussi au moins 15 minutes après le démarrage de Home Assistant, sauf si celui-ci reste occupé. Les panneaux trouvés apparaissent sous Découverts.
  - Pour la désactiver, ouvrez **Tous les panneaux**, **Paramètres** dans la barre latérale. Sous _Panneaux connus des autres applications_, désactivez _Les rechercher après le démarrage de Home Assistant_.
- **En ligne.**
  - La page d’installation par USB se charge depuis install.panel-assistant.io.
  - Toutes les six heures, Home Assistant consulte panel-assistant.io ou, en cas d’échec, GitHub pour vérifier si de nouvelles versions de l’application sont disponibles.
  - Les mises à jour de WebView sont téléchargées depuis panel-assistant.io.
