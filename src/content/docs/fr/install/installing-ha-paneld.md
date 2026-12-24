---
title: Ajouter un panneau
description: Ajouter un panneau depuis Home Assistant, par le réseau ou avec un câble USB.
sourceCommit: 47e7db24fbacaf766f2c303f2d5152f90ee6afff
---

L’ajout d’un panneau se fait depuis Home Assistant, sans ligne de commande. Deux méthodes sont possibles ; toutes deux aboutissent à l’apparition du panneau comme appareil.

Quelle que soit la méthode choisie, commencez par [Préparer le panneau](/fr/install/prepare-a-panel/).

Sur un Sonoff NSPanel Pro neuf, ouvrez au moins une fois l’application eWeLink intégrée au panneau avant de lancer l’un ou l’autre des programmes d’installation.

## Par le réseau

Pour un panneau déjà connecté à votre réseau. Allez dans **Paramètres**, **Appareils et services**, ajoutez **Panel Assistant** et indiquez l’adresse du panneau. L’intégration vérifie ce qui se trouve sur le panneau, vous demande si nécessaire d’approuver une invite de débogage sur l’écran du panneau, vous demande de confirmer l’installation, installe l’application du panneau, la démarre, puis crée l’appareil. Si le panneau exécute déjà l’application, elle l’adopte, ce qui est plus rapide.

## Par USB

Pour un panneau encore dans sa boîte, ou dont le logiciel du fabricant complique l’accès réseau. Branchez-le à votre ordinateur portable et installez-le depuis votre navigateur avec le câble USB. Votre navigateur reste connecté à Home Assistant, qui fournit la version vérifiée ; le panneau n’a pas besoin d’ADB réseau. Lancez le parcours depuis **Paramètres**, **Appareils et services**, **Ajouter une intégration**, **Panel Assistant**, **Installer par USB sur cet ordinateur** ; il nécessite un navigateur basé sur Chromium. Voir [Installer par USB](/fr/install/install-over-usb/).

Les deux installateurs peuvent aussi demander une mise à jour vérifiée et compatible du moteur de navigateur sur les panneaux pris en charge. Une mise à jour qui n’aboutit pas n’empêche ni la configuration ni l’association ; voir [Préparer le panneau](/fr/install/prepare-a-panel/) pour la récupération.

## Les protections de l’installateur

Les deux méthodes vérifient le panneau avant de modifier quoi que ce soit. La méthode réseau adopte une application existante au lieu de la réinstaller. L’installation par USB n’écrase pas une autre installation existante. Si le build exact sélectionné est déjà installé, l’installateur termine sa configuration. L’installateur USB peut reprendre la progression enregistrée pour le même panneau et la même version si ses vérifications réussissent. Pour les sauvegardes avant une mise à jour de l’application, voir [Mises à jour et récupération](/fr/manage/updates-and-recovery/).

## Ce que change la configuration

### Sur le panneau

Panel Assistant n’effectue ces modifications que pendant une installation ou une mise à jour que vous lancez, ou lorsque vous confirmez l’alerte dans Réparations qui permet de la terminer. La vérification régulière du panneau par Home Assistant, une reconnexion ou un redémarrage ne réappliquent ces modifications que pour terminer une installation que vous avez lancée. Si vous rétablissez un réglage sur le panneau, il reste donc tel que vous l’avez laissé jusqu’à la prochaine mise à jour. Le service d’accessibilité et le débogage réseau sur les panneaux rootés font exception, comme indiqué ci-dessous.

- **Écran d’accueil.** L’application devient l’écran d’accueil du panneau. Chaque installation ou mise à jour la définit à nouveau comme écran d’accueil.
- **Autorisations.** L’accès à la caméra et au microphone si le panneau en dispose, les notifications à partir d’Android 13 et les autorisations de modifier les paramètres système, de s’afficher par-dessus les autres applications, d’installer ses propres mises à jour et de modifier les paramètres sécurisés. Une autorisation que vous avez désactivée le reste.
- **Débogage réseau.** Panel Assistant met à jour l’application via le débogage réseau (ADB sur le port 5555). Lors d’une première installation par USB, l’installateur tente de l’activer. Le maintien du débogage réseau après un redémarrage dépend du micrologiciel du panneau et de la façon dont il a été activé. À partir de la version 1.0.5 de l’application du panneau, un panneau rooté laisse le débogage réseau dans l’état défini par son micrologiciel. Si vous activez le réglage **Laisser ADB désactivé** sur le panneau lui-même (désactivé par défaut), le port se ferme dès que le panneau se connecte à Home Assistant et reste fermé, car Panel Assistant utilise la connexion propre à l’application.
- **Administrateur de l’appareil.** Après la configuration, Panel Assistant peut autoriser l’application du panneau à verrouiller l’écran. L’application n’a besoin de cette autorisation que si le panneau peut utiliser le verrouillage d’écran d’Android pour éteindre l’écran, même si ce n’est qu’une solution de secours.
- **Service d’accessibilité.** Il est activé, puis réactivé à chaque démarrage de l’application. L’application l’utilise pour les actions suivantes :
  - transmettre à Home Assistant les appuis sur les boutons physiques
  - afficher Retour et Applications récentes sur les panneaux sans touches de navigation
  - prendre des captures d’écran (à partir d’Android 11) et simuler des appuis depuis la page du panneau sur les panneaux sans accès root
  - se sélectionner elle-même quand Android demande quelle application utiliser comme écran d’accueil
  - appuyer sur Installer quand Android demande de confirmer une mise à jour de l’application elle-même
  - sur un Meta Portal, fermer au démarrage la demande de Meta d’afficher du contenu par-dessus les autres applications et définir le nom de l’appareil
- **Moteur du navigateur.** Sur les panneaux qui en ont besoin, l’installation ou la mise à jour peut aussi mettre à jour WebView, le moteur d’Android qui affiche votre tableau de bord, comme indiqué plus haut.
- **Taille d’affichage et du texte.** Ces tailles sont réglées une seule fois sur les modèles qui en ont besoin.
- **Meta Portal.** L’économiseur d’écran de Meta est désactivé. Le centre de contrôle de Meta cesse d’afficher sa barre de balayage vers le haut par-dessus les autres applications. Le vérificateur de paquets d’Android est désactivé pour que l’application puisse se mettre à jour elle-même. Ce dernier changement touche à la sécurité. Avant d’installer une nouvelle application, le Portal ne vérifie plus si elle est signée par Meta.
- **Shelly Wall Display.** Le lanceur de Shelly cesse d’afficher son élément en surimpression dans le coin par-dessus les autres applications.

Deux actions se déroulent automatiquement. Après le redémarrage d’un panneau rooté, Home Assistant relance l’assistant root de l’application s’il s’est arrêté. Cet assistant gère le débogage réseau. Chaque fois qu’un Shelly Wall Display se reconnecte, Home Assistant vérifie le panneau via le débogage réseau. Si le micrologiciel de Shelly a arrêté l’application, Home Assistant appuie une fois sur Accueil pour la remettre à l’écran.

Lors de son premier démarrage, l’application coupe aussi le son de la sonnerie et des notifications, ce qui coupe le signal sonore de démarrage, et règle le délai de mise en veille de l’écran Android sur sa durée maximale pour que le micrologiciel ne réduise pas la luminosité. Ces deux réglages peuvent être désactivés dans les paramètres de l’application.

Pour annuler la configuration, choisissez **Retirer de ce panneau** dans les options de Panel Assistant pour ce panneau. Cette action rétablit l’écran d’accueil, la taille d’affichage et du texte ainsi que les réglages du fabricant modifiés lors de la configuration. Le débogage réseau et le moteur du navigateur mis à jour restent tels quels.

### Sur votre réseau et en ligne

- **Appareils qui annoncent le débogage réseau.** Tout appareil Android qui l’annonce est proposé comme panneau sur lequel vous pouvez installer l’application.
- **Panneaux connus des autres applications.** Panel Assistant recherche les panneaux déjà connus de Fully Kiosk, Shelly, ESPHome ou de l’application Companion uniquement lorsque vous ouvrez la procédure d’ajout d’un panneau. Il vérifie brièvement leurs ports de débogage réseau et leurs ports d’application.
  - Dans **Panel Assistant 1.1**, vous pouvez aussi activer l’option _Les rechercher après le démarrage de Home Assistant_ (dans la barre latérale, **Tous les panneaux**, **Paramètres**, sous _Panneaux connus des autres applications_). Cette option est désactivée par défaut. Panel Assistant effectue alors la même vérification une seule fois en arrière-plan.
    - Il attend au moins 15 minutes après le démarrage de Home Assistant et lance la vérification uniquement lorsque Home Assistant est inactif. Si Home Assistant reste occupé pendant l’heure qui suit ces 15 minutes, la vérification est reportée à son prochain démarrage.
    - Il vérifie quatre appareils à la fois, pendant sept secondes au maximum par appareil.
    - Il ne contacte jamais une adresse que vous avez déjà ajoutée.
    - Il affiche chaque panneau trouvé dans **Découverts** et s’arrête si Home Assistant s’arrête ou si vous désactivez l’option.
- **En ligne.** La page d’installation par USB se charge depuis install.panel-assistant.io. Toutes les six heures, Home Assistant consulte panel-assistant.io pour vérifier si de nouvelles versions de l’application du panneau sont disponibles. Si cette liste est indisponible, il consulte GitHub. Les mises à jour de WebView sont téléchargées depuis panel-assistant.io.

## Après l’installation

Le panneau apparaît comme appareil avec un capteur d’état et des diagnostics, ainsi que sur la page Panel Assistant de la barre latérale. Vous terminez ensuite dans l’assistant de configuration du panneau, où vous lui donnez un nom et choisissez son tableau de bord. Tant que la configuration n’est pas terminée, l’écran du panneau affiche un code QR et un bouton **Configurer** : vous pouvez donc aussi terminer depuis un téléphone ou sur le panneau lui-même. Pour changer de tableau de bord ultérieurement, ouvrez la page de l’appareil du panneau dans Home Assistant et sélectionnez **Visiter**. Si vous ouvrez directement l’adresse du panneau, utilisez le port HTTP qu’il indique ; le port par défaut est 8888.

Continuez avec [Connecter un panneau](/fr/home-assistant/connect-a-panel/).
