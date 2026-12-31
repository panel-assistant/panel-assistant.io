---
title: Le moteur de rendu intégré
description: Configurez l’affichage du tableau de bord dans l’application du panneau, filtrez ses entités et rétablissez l’affichage en cas de panne.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

L’application du panneau affiche elle-même votre tableau de bord Home Assistant. Vous n’avez donc pas besoin d’une application de tableau de bord distincte. La configuration guidée choisit ce moteur de rendu intégré pour vous.

<a id="setting-it-up"></a>

## Configuration

Sur un panneau neuf ou réinitialisé :

1. Sélectionnez **Mise en route** sur le panneau ou ouvrez sa page de configuration depuis un ordinateur portable ou un téléphone. Avec le port par défaut, l’adresse est `http://<panel>:8888/setup`.
2. Connectez-vous à Home Assistant sur l’écran du panneau ou dans le navigateur de l’ordinateur portable ou du téléphone.
3. Choisissez le réglage par défaut du compte, un tableau de bord ou un onglet précis d’un tableau de bord.
4. Si la configuration vous interroge sur le filtrage des entités, choisissez d’utiliser ou non le [filtre d’entités](#entity-filter).

Sur un panneau déjà configuré :

1. Sélectionnez **Visiter** sur la fiche du panneau dans Home Assistant, puis ouvrez **Configurer**.
2. Sous **Connexion à Home Assistant**, saisissez l’URL de Home Assistant, puis connectez-vous. Cette méthode fonctionne sans root.
3. Affichez les paramètres avancés de la carte **Tableau de bord**.
4. Sous **Appli du tableau de bord**, sélectionnez **Moteur de rendu intégré (Panel Assistant)**.

Si le tableau de bord n’a pas la bonne taille, modifiez **Zoom (%)**, réglé par défaut sur 100 %, ou consultez [Dimensionnement de l’affichage](/fr/manage/display-sizing/).

Pour revenir au tableau de bord d’accueil lorsque personne ne touche le panneau, réglez **Retour à l’accueil après inactivité (min)** dans la carte **Moteur de rendu intégré**. La valeur `0` désactive ce retour. **Tableau de bord d’accueil**, dans la carte **Tableau de bord**, définit la destination du retour.

<a id="show-a-page-you-built-yourself"></a>

## Afficher une page que vous avez créée

Un panneau peut afficher votre propre page web dans un tableau de bord Home Assistant classique. La carte **Page web** intégrée à Home Assistant suffit, sans installation supplémentaire.

1. Placez la page dans le dossier `www` de votre configuration Home Assistant, par exemple sous le nom `www/hallway.html`. Si vous avez dû créer le dossier, redémarrez Home Assistant.
2. Dans Home Assistant, ajoutez une vue à un tableau de bord et réglez sa **Disposition** sur **Panneau (carte unique)**.
3. Ajoutez-y une carte **Page web** avec l’adresse `/local/hallway.html`.
4. Sur la page de configuration du panneau, sélectionnez ce tableau de bord sous **Tableau de bord d’accueil** et, si nécessaire, précisez la vue à afficher à l’aide de l’option de chemin personnalisé.

La page occupe tout le tableau de bord sous la barre supérieure de Home Assistant et les [notifications du panneau](/fr/manage/notifications/) continuent de s’afficher par-dessus.

Toute personne pouvant accéder à votre instance Home Assistant peut ouvrir les fichiers de `www` sans s’authentifier. N’incluez donc aucun mot de passe ni jeton d’accès dans la page. Si la page lit des entités Home Assistant via le tableau de bord et que le [filtre d’entités](#entity-filter) est activé, épinglez ces entités.

<a id="entity-filter"></a>

## Filtre d’entités

Grâce au filtre, Home Assistant envoie au panneau uniquement les entités utilisées par son tableau de bord. C’est généralement [l’amélioration la plus efficace sur un panneau lent](/fr/manage/performance/). Le filtre fonctionne uniquement avec le moteur de rendu intégré.

Le filtre peut omettre des entités nécessaires aux cartes personnalisées ou aux modèles. Certaines cartes peuvent alors disparaître ou ne plus être à jour. Pour recevoir à nouveau toutes les entités, désactivez **Filtrage des entités** sur la page Configurer si cette option est visible, puis rechargez le tableau de bord. Si Panel Assistant 1.1 gère le filtre, épinglez plutôt l’entité manquante.

<a id="automatic-workflow"></a>

### Procédure automatique

1. Sélectionnez **Visiter** sur la fiche du panneau, puis ouvrez **Configurer**. Dans la carte **Moteur de rendu intégré**, activez **Filtrage des entités**. Si cette option est absente, suivez les étapes ci-dessous pour Panel Assistant 1.1.
2. Ouvrez l’onglet **Entités** et sélectionnez **Analyser le tableau de bord maintenant**. Si cet onglet est absent, suivez les mêmes étapes pour la version 1.1.
3. Visitez chaque onglet du tableau de bord et utilisez ses commandes, ses fenêtres contextuelles et ses contenus conditionnels.
4. Examinez les listes des entités actuelles, suggérées, obsolètes ou trop bavardes. Résolvez les problèmes signalés par les vérifications du filtre d’entités au-dessus des tableaux.
5. Recherchez chaque entité utilisée indirectement par des cartes personnalisées ou des modèles et définissez-la sur **Épinglée**.
6. Si le bouton à côté de **Analyser le tableau de bord maintenant** indique **Activer les mises à jour automatiques** ou **Appliquer l’ensemble de règles**, sélectionnez-le et confirmez. **Abonnement à jour** signifie que le filtre est déjà utilisé.
7. Testez chaque onglet du tableau de bord et épinglez l’entité de tout élément manquant. Réexaminez les listes à chaque modification du tableau de bord.

![L’onglet Entités de l’interface web du panneau, montrant le filtre d’abonnement aux entités, les entités actuellement suivies et les entités suggérées](/screenshots/ui-entities-dark.png)

Avec Panel Assistant 1.1 et la version 1.1 de l’application du panneau, Panel Assistant peut prendre le relais une fois **Filtrage des entités** activé. L’onglet **Entités** et le réglage **Filtrage des entités** disparaissent alors.

Ouvrez **Panel Assistant** dans la barre latérale, puis **Tous les panneaux → Filtre d’entités** et choisissez le tableau de bord. Si une carte disparaît ou ne se met plus à jour, [épinglez son entité à cet endroit](/fr/manage/performance/#if-panel-assistant-manages-the-filter).

<a id="templates-and-manual-pins"></a>

### Modèles et épinglages manuels

Épinglez toutes les entités qu’un modèle renvoie sous forme de carte. Le panneau ne peut pas les détecter lui-même. Poursuivre malgré une vérification du filtre d’entités ne les ajoute pas. Les entités qu’un modèle se contente de lire n’ont pas besoin d’être épinglées.

<a id="when-the-panel-holds-the-dashboard"></a>

### Quand le panneau retarde l’ouverture du tableau de bord

Le panneau peut afficher un écran d’attente tant que le filtre n’est pas prêt. Après environ 90 secondes, il peut ouvrir le tableau de bord sans filtre et poursuivre les vérifications en arrière-plan.

Le panneau peut vous demander de prendre une décision. Vous pouvez ignorer les règles qui le permettent et continuer, désactiver le filtrage ou examiner les règles. Pour les examiner, sélectionnez **Ouvrir les paramètres des entités** ou ouvrez `http://<panel>:8888/entities` depuis un autre appareil.

Vous pouvez réactiver les règles ignorées sur la page Entités. Après une mise à jour de l’application du panneau, le panneau peut lui-même ignorer certaines règles.

<a id="reset-learned-data"></a>

### Réinitialiser les données apprises

Si les suggestions sont trompeuses, utilisez **Réinitialiser les données apprises** sur la page Entités. Cette action efface vos épinglages et exclusions manuels, les décisions de sécurité ignorées et toutes les données apprises sur le tableau de bord. Le filtre actif reste en place.

<a id="startup-and-recovery"></a>

## Démarrage et récupération

Tirez vers le bas depuis le bord supérieur de l’écran pour recharger le tableau de bord. Avec la version 1.0 de l’application du panneau, faites-le deux fois rapidement pour un rechargement complet.

| Ce que vous voyez                                                                                            | Que faire                                                                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Reconnexion à Home Assistant…** ou un avis indiquant que Home Assistant est en cours d’arrêt ou hors ligne | Attendez. Le panneau continue de réessayer.                                                                                                                                                          |
| Instructions de connexion                                                                                    | Home Assistant a rejeté la connexion. Suivez les instructions.                                                                                                                                       |
| **Mise à niveau de Home Assistant requise**                                                                  | Mettez Home Assistant à jour vers la version 2026.4.2 ou ultérieure, puis sélectionnez **Réessayer**.                                                                                                |
| **Le moteur Web de ce panneau est trop ancien**                                                              | [Mettez à jour WebView](/fr/hardware/guides/update-the-webview/). Si le message persiste, redémarrez le panneau. Sélectionner **Réessayer** ne suffit pas pour prendre en compte le nouveau WebView. |
| **Lanceur du panneau** à la place du tableau de bord                                                         | La page du tableau de bord a planté à plusieurs reprises. Consultez le [guide de dépannage](/fr/manage/troubleshooting/#the-dashboard-is-blank-half-drawn-or-full-of-script-errors).                 |

<a id="dashboard-appearance-and-the-android-lock"></a>

## Apparence du tableau de bord et verrouillage Android

Ces commandes se trouvent dans les paramètres avancés de la page Configurer :

| Option de la page Configurer                                              | Effet                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Masquer la navigation Home Assistant (native)** (désactivée par défaut) | Demande à Home Assistant de masquer sa navigation. Moteur de rendu intégré uniquement. Ne verrouille pas Android.                                                                                                                                                                                                                                                 |
| **Masquer les barres système Android** (activée par défaut)               | Masque les barres d’état et de navigation Android. Balayez depuis un bord pour les afficher. Moteur de rendu intégré uniquement. N’empêche pas de quitter l’application.                                                                                                                                                                                          |
| **Verrouiller Android sur le tableau de bord** (désactivé par défaut)     | Masque les barres système Android et revient au tableau de bord en trois secondes environ si une autre application ou la vue Applications récentes s’ouvre. Nécessite [l’accès root](/fr/hardware/guides/root-access/) et n’a aucun effet sans cet accès. Décourage les usages occasionnels, mais ne constitue pas une protection contre une personne déterminée. |

N’activez **Masquer la navigation Home Assistant (native)** que lorsque plus personne n’a besoin de cette navigation sur le panneau.

Avant d’activer **Verrouiller Android sur le tableau de bord**, testez les moyens de sortir du verrouillage :

- la page Configurer ;
- l’interrupteur **Verrouillage Android sur le tableau de bord** sur la fiche du panneau dans Home Assistant, à activer d’abord car il est désactivé à sa création ;
- `adb` ;
- sept appuis rapides dans le coin supérieur gauche, qui désactivent le verrouillage ;
- les 60 secondes après un redémarrage pendant lesquelles le panneau reste déverrouillé avant que le verrouillage ne s’applique à nouveau.

Avec l’application du panneau et l’intégration en version 1.1, **Tous les panneaux → Paramètres → Moteur de rendu intégré** permet de définir des valeurs communes pour le thème du tableau de bord, le retour après inactivité, les barres système Android et la navigation Home Assistant. Chaque panneau peut conserver sa propre valeur.

<a id="gestures"></a>

## Gestes

Dans Panel Assistant 1.1, avec la version 1.1 de l’application du panneau, utilisez la carte **Gestes** sous **Tous les panneaux → Paramètres**. Elle définit l’action de chaque geste pour tous les panneaux. Pour modifier les gestes d’un seul panneau, utilisez **Définir pour ce panneau** dans la carte **Gestes** de sa page Configurer.

Par défaut, seul le balayage depuis le bord supérieur déclenche une action. Vous pouvez configurer :

- un balayage vers le bas depuis le bord supérieur ou vers l’intérieur depuis le bord gauche ou droit ;
- un balayage à deux doigts dans n’importe quelle direction ou un double appui à deux doigts ;
- un appui prolongé dans n’importe quel coin ;
- un signe de la main.

Un geste peut changer la vue du tableau de bord, ouvrir ou recharger un tableau de bord, contrôler l’écran ou la luminosité, ou lancer Assist. Il peut aussi allumer ou éteindre les lumières de la zone du panneau, exécuter un script ou une automatisation Home Assistant, ou envoyer un événement Geste.

Le balayage vers le haut depuis le bord inférieur, les sept appuis dans le coin supérieur gauche et le réveil par appui ne sont pas modifiables.

<a id="theming"></a>

## Thèmes

Réglez **Thème du tableau de bord** sur la page Configurer, sous **Moteur de rendu intégré** :

- **Comme dans Home Assistant** (par défaut) laisse Home Assistant choisir entre clair et sombre.
- **Lumière ambiante** suit la luminosité de la pièce et nécessite l’activation de la luminosité automatique. Pour que le thème change, la pièce doit rester éclairée ou sombre pendant une minute entière.
- **Sombre** et **Clair** fixent l’apparence.

Avec **Comme dans Home Assistant**, le réglage initial dépend de la version d’Android :

- **Android 13 et versions ultérieures :** le panneau suit le réglage système en temps réel.
- **Android 10 à 12 :** le panneau suit le réglage système au chargement du tableau de bord.
- **Android 9 et versions antérieures :** le panneau suit le réglage **Mode sombre** sur la page Configurer, sous **Affichage**.

Home Assistant peut tout de même remplacer le choix du panneau, par exemple avec un thème qui ne propose qu’un seul mode.

<a id="limits"></a>

## Limites

- Le moteur de rendu nécessite **Home Assistant 2026.4.2 ou version ultérieure**.
- Il nécessite un [Android System WebView à jour](/fr/hardware/guides/update-the-webview/) prenant en charge l’écouteur WebMessage et les scripts exécutés au démarrage du document.
- Il affiche un seul serveur Home Assistant par tableau de bord.
- Il ne reçoit pas les notifications push Android de l’application Companion. Avec l’application du panneau et l’intégration en version 1.1, il prend en charge les [cartes de notification sur le panneau](/fr/manage/notifications/).
- Il ne propose ni sélecteur de fichiers ni lecture de type Cast. La vidéo du tableau de bord fonctionne en plein écran.
- HTTPS avec une autorité de certification privée fonctionne. Avec Panel Assistant 1.1 et l’application du panneau 1.1, le panneau fait confiance au certificat de votre propre instance de Home Assistant. Sinon, installez l’autorité de certification sur le panneau.

La [commande vocale Assist](/fr/manage/voice-assistant/) fonctionne avec n’importe quelle application de tableau de bord sur un panneau doté d’un microphone.

<a id="using-a-separate-dashboard-app-instead"></a>

## Utiliser plutôt une application de tableau de bord distincte

Utilisez une application distincte si vous avez besoin de plusieurs serveurs Home Assistant ou des notifications push de Companion.

1. Ouvrez la page Configurer et affichez les paramètres avancés de la carte **Tableau de bord**.
2. Sous **Appli du tableau de bord**, sélectionnez l’autre application installée. Le changement est immédiat. Ne choisissez pas **Auto**, qui utilise le moteur de rendu intégré dès qu’il est prêt.
