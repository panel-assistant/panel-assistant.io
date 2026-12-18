---
title: Le moteur de rendu intégré
description: Comment l’application du panneau affiche elle-même votre tableau de bord Home Assistant, récupère en cas d’échec et filtre les entités reçues.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

L’application du panneau affiche votre tableau de bord Home Assistant dans son propre WebView au lieu de le confier à une application distincte. Cela lui permet de revenir rapidement au tableau de bord après un redémarrage de l’application : elle peut rouvrir le dernier tableau de bord vérifié par Home Assistant pour le même serveur, compte et réglage de tableau de bord d’accueil, tout en vérifiant la liste actuelle en arrière-plan. Si Home Assistant indique que le tableau de bord a été supprimé ou que le choix par défaut du compte a changé, le panneau adopte le choix actuel.

Une fois le tableau de bord actif, l’application du panneau peut détecter une connexion bloquée, libérer la mémoire accumulée par WebView et contenir les plantages du moteur de rendu. La connexion intégrée rend aussi possible le filtrage des entités du tableau de bord. Le panneau reste un appareil à application unique, avec une seule application à installer et à mettre à jour.

Le moteur de rendu intégré est de loin la méthode recommandée pour afficher votre tableau de bord, et celle choisie par la configuration guidée. Une application de tableau de bord distincte reste une option prise en charge, par exemple pour plusieurs serveurs Home Assistant ou les notifications push Android de l’application Companion (voir [Limites](#limites)). La commande vocale Assist ne dépend d’aucune de ces applications : sur un panneau avec microphone, son propre [assistant vocal](/fr/manage/voice-assistant/) la fournit quelle que soit l’application active.

<a id="startup-and-recovery"></a>

## Démarrage et récupération

Le moteur de rendu utilise l’interface documentée `?external_auth=1` de Home Assistant : l’application du panneau peut donc savoir quand le tableau de bord est connecté au lieu de traiter la page comme une boîte noire. Il :

- Rouvre le dernier tableau de bord vérifié après un redémarrage de l’application tout en actualisant la liste Home Assistant en arrière-plan. Une brève vérification de compatibilité s’exécute d’abord. Le tableau de bord mémorisé est lié au serveur Home Assistant, au compte et au tableau de bord configuré ; le panneau utilise le tableau de bord ou l’onglet explicitement choisi s’il est disponible.
- Met le tableau de bord en pause lorsque l’écran est éteint et le reprend au réveil. Si la page est encore en cours de chargement quand l’écran s’éteint, elle continue brièvement avant la mise en pause.
- Recharge un tableau de bord ouvert mais jamais connecté. Les tentatives s’espacent après des échecs répétés, et le panneau affiche un écran clair **Reconnexion à Home Assistant…** au lieu d’une page d’erreur du navigateur.
- Réessaie les vérifications récupérables avec des délais croissants. Une connexion définitivement rejetée arrête les tentatives et affiche les instructions de connexion par navigateur. Une version Home Assistant non prise en charge ou un WebView incompatible indique la mise à jour nécessaire et l’attend.
- Libère la mémoire accumulée avec des rechargements invisibles lorsque l’écran est éteint.
- Contient et limite la fréquence des plantages du moteur de rendu. Une page qui plante sans cesse revient au lanceur d’administration au lieu de redémarrer toute la nuit.
- Lorsque Home Assistant annonce son arrêt ou devient indisponible, affiche une notification native sur le panneau et ne l’efface qu’une fois son retour démontré.

Avec le geste par défaut, tirez vers le bas depuis le bord supérieur de l’écran pour actualiser, ou faites-le deux fois rapidement pour un rechargement complet. Le moteur de rendu prend aussi en charge un retour facultatif au tableau de bord d’accueil après inactivité, la lecture automatique des flux de caméra et HTTPS avec une autorité de certification privée installée par l’utilisateur. **Masquer les barres système Android** donne un tableau de bord bord à bord ; balayez depuis un bord pour faire réapparaître les barres. Sur les panneaux utilisant la barre de navigation logicielle de l’application, **Tableau de bord** ramène le moteur de rendu au premier plan sans le recharger, et **Recharger le tableau de bord** est une action de récupération distincte.

Dans Panel Assistant 1.1, avec la version 1.1 de l’application du panneau, la carte **Gestes** sous **Tous les panneaux → Paramètres** définit les actions communes à tous les panneaux. Les gestes configurables sont le balayage vers le bas depuis le bord supérieur, le balayage vers l’intérieur depuis un bord latéral, le balayage à deux doigts dans n’importe quelle direction, le double appui à deux doigts, l’appui prolongé dans un coin et le geste de la main. Vous pouvez notamment revenir en arrière, passer à la vue suivante ou précédente, ouvrir ou recharger un tableau de bord, réveiller ou éteindre l’écran, modifier la luminosité ou lancer Assist. D’autres actions s’exécutent dans Home Assistant. Elles permettent d’allumer ou d’éteindre les lumières de la zone, d’exécuter un script ou une automatisation, ou d’envoyer un événement **Geste**. Panel Assistant les exécute avec le nom et la zone du panneau, de sorte qu’un même réglage peut servir dans toutes les pièces. Tout geste associé à l’une de ces actions apparaît aussi sur l’entité d’événement **Geste** du panneau et peut déclencher une automatisation. Par défaut, seul le balayage depuis le bord supérieur est associé à une action. Sur la page Configurer, **Gestes sur ce panneau** permet de choisir une action propre au panneau pour chaque geste. Les autres gestes suivent les réglages de **Tous les panneaux**. Le balayage vers le haut depuis le bord inférieur, les sept appuis dans le coin supérieur gauche et le réveil par appui restent identiques sur tous les panneaux.

**Zoom (%)** ajuste la taille à laquelle le moteur de rendu dessine le tableau de bord, avec 100% par défaut. Le moteur de rendu ajoute une entrée **Paramètres de l'application** à la barre latérale Home Assistant, qui ouvre la page de configuration du panneau. Au premier lancement, il masque la barre latérale ancrée et maintient la connexion pendant l’inactivité ; vous pouvez rouvrir la barre ou changer ces réglages ensuite. L’option distincte **Masquer la navigation Home Assistant (native)** demande au frontend de retirer sa navigation lorsque le mode kiosque natif est actif. Si le tableau de bord n’a simplement pas la bonne taille, voir [Dimensionnement de l’affichage](/fr/manage/display-sizing/).

## Prérequis et compatibilité

Le moteur de rendu intégré nécessite les deux éléments suivants :

- **Home Assistant 2026.4.2 ou version ultérieure** ; et
- un Android System WebView prenant en charge l’écouteur WebMessage et les scripts exécutés au démarrage du document pour l’interface d’hôte natif de Home Assistant.

La plupart des utilisateurs ont seulement besoin d’un Android System WebView à jour. L’application du panneau vérifie ces fonctionnalités de WebView et la version de Home Assistant avant de charger le tableau de bord. Si Home Assistant est momentanément inaccessible, l’application peut réutiliser une version compatible qu’elle a déjà vérifiée à la même adresse Home Assistant.

Si le panneau affiche **Mise à niveau de Home Assistant requise**, mettez Home Assistant à jour puis sélectionnez **Réessayer**. Rien sur le panneau ne peut remplacer cette mise à jour.

S’il affiche **Le moteur Web de ce panneau est trop ancien**, suivez [Mettre à jour WebView](/fr/hardware/guides/update-the-webview/). Une mise à jour de l’application lancée depuis Home Assistant peut aussi installer un WebView vérifié et compatible lorsque le panneau le permet. Les autres panneaux nécessitent la méthode décrite dans le guide. Après la mise à jour de WebView, sélectionnez **Réessayer**.

Le moteur de rendu intégré conserve le même pont isolé en cas d’échec d’un contrôle de compatibilité. Une autre application de tableau de bord peut être utile si Home Assistant ne peut pas être mis à jour. Les applications qui utilisent le même WebView système restent tributaires des fonctionnalités de ce WebView.

## Configuration

Sur un panneau neuf ou réinitialisé, sélectionnez **Mise en route** sur le panneau lui-même, ou ouvrez sa page de configuration depuis un ordinateur portable ou un téléphone (par exemple, `http://<panel>:8888/setup` avec le port par défaut). La configuration guidée choisit le moteur de rendu, connecte le panneau à Home Assistant, sélectionne le choix par défaut du compte, un tableau de bord ou un onglet précis. Sur les panneaux dotés de commandes locales de filtrage des entités, la configuration vous interroge aussi sur le filtre avant le premier chargement. L’autorisation se fait dans le navigateur de l’administrateur : aucun identifiant n’est saisi sur le panneau.

Sur un panneau déjà configuré, sélectionnez **Visiter** sur sa page d’appareil dans Home Assistant, puis ouvrez **Configurer**. Sous **Connexion à Home Assistant**, saisissez l’URL Home Assistant et choisissez **Connexion par navigateur**, puis sélectionnez **Moteur de rendu intégré (Panel Assistant)** sous **Appli du tableau de bord**.

## Apparence du tableau de bord et verrouillage Android

Les paramètres avancés de la page Configurer comprennent trois commandes indépendantes, chacune agissant sur une couche différente :

| Option de Configurer                                                      | Ce qu’elle modifie                                                                                                                                                                                                                                                                                                                                               | Ce qu’elle **ne modifie pas**                                                                                                                                                                                        |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Masquer la navigation Home Assistant (native)** (désactivée par défaut) | Une fois Home Assistant connecté, demande à son frontend de masquer sa navigation. Moteur de rendu intégré uniquement.                                                                                                                                                                                                                                           | Ne verrouille pas Android, ne masque pas ses barres système et n’injecte ni ne modifie le CSS du tableau de bord. Si Home Assistant rejette ou ne prend pas en charge la demande, le tableau de bord reste inchangé. |
| **Masquer les barres système Android** (activée par défaut)               | Masque les barres d’état et de navigation Android pour un tableau de bord bord à bord. Balayez depuis un bord pour les afficher. Moteur de rendu intégré uniquement.                                                                                                                                                                                             | N’empêche pas de quitter l’application et ne masque pas les menus et la navigation de Home Assistant.                                                                                                                |
| **Verrouiller Android sur le tableau de bord** (désactivée par défaut)    | Lorsque l’accès root et le débogage réseau sont disponibles, masque les barres système Android et revient au tableau de bord sélectionné en environ trois secondes si une autre application ou Applications récentes s’ouvre. Cela dissuade de quitter le tableau de bord par curiosité ; ce n’est pas une frontière de sécurité contre une personne déterminée. | Ne change pas l’apparence du tableau de bord. Aucun effet sans root. Après un redémarrage, une fenêtre déverrouillée de 60 secondes permet la récupération, puis le verrouillage enregistré s’applique à nouveau.    |

Pour un tableau de bord plus épuré, activez **Masquer la navigation Home Assistant (native)** une fois que personne n’a besoin de cette navigation sur le panneau ; **Masquer les barres système Android** est déjà activé. Activez **Verrouiller Android sur le tableau de bord** uniquement pour décourager une sortie occasionnelle de l’application, et après avoir testé les issues : la page Configurer, l’interrupteur Home Assistant, `adb`, sept appuis rapides dans le coin supérieur gauche ou la fenêtre déverrouillée après un redémarrage.

Avec l’application du panneau et l’intégration en version 1.1, **Tous les panneaux → Paramètres → Moteur de rendu intégré** dans Panel Assistant permet de définir des valeurs communes pour le thème du tableau de bord, le retour après inactivité, les barres système Android et la navigation Home Assistant. Chaque panneau peut conserver sa propre valeur pour chacun de ces réglages et revenir à la valeur commune. Dans Panel Assistant 1.1, **Masquer les barres système Android** est aussi une entité de configuration sur l’appareil du panneau dans Home Assistant, créée désactivée.

## Filtre d’entités

:::caution
L’apprentissage automatique ne peut pas prouver toutes les dépendances d’une carte personnalisée ou d’un modèle dynamique, et un ensemble d’entités incomplet peut rendre des cartes absentes ou obsolètes. Examinez l’ensemble appris après toute modification d’un tableau de bord et gardez à portée de main le moyen de désactiver le filtre.
:::

Le filtre s’applique uniquement au moteur de rendu intégré. Il modifie l’abonnement du frontend à Home Assistant : Home Assistant filtre donc les états avant de les sérialiser et de les envoyer au panneau. Les autres applications de tableau de bord ne sont pas affectées. [Performances](/fr/manage/performance/) explique pourquoi c’est généralement la plus grande amélioration sur un panneau lent.

Suivez ces étapes sur les panneaux qui gèrent le filtrage des entités localement.

### Procédure automatique

1. Sélectionnez **Visiter** sur la page de l’appareil du panneau dans Home Assistant, puis ouvrez **Configurer**, **Tableau de bord**, sélectionnez **Moteur de rendu intégré (Panel Assistant)** et activez **Filtrage des entités**.
2. Ouvrez l’onglet **Entités** et sélectionnez **Analyser le tableau de bord maintenant**.
3. Visitez chaque onglet du tableau de bord et utilisez ses commandes, fenêtres contextuelles et contenus conditionnels pour que le panneau puisse observer leurs dépendances pendant l’exécution.
4. Examinez les listes actuelles, suggérées et exclues. Épinglez les entités utilisées indirectement par des cartes personnalisées ou des modèles, et résolvez les vérifications du filtre affichées au-dessus des tableaux.
5. Sélectionnez **Appliquer l’ensemble de règles** lorsque le candidat est prêt. Le panneau affiche les nombres d’entités avant et après, demande confirmation, puis recharge le tableau de bord avec l’abonnement filtré.

![L’onglet Entités de l’interface web du panneau, montrant le filtre d’abonnement, les entités actuellement suivies et les entités suggérées](/screenshots/ui-entities-dark.png)

La page Entités explique pourquoi chaque entité a été trouvée, consigne vos épinglages et exclusions manuels et garde visibles les règles larges ou dynamiques reconnues jusqu’à leur correction ou votre décision explicite. Des comportements non reconnus peuvent néanmoins exister : testez donc chaque onglet après l’activation du filtre. Si un élément manque, désactivez **Filtrage des entités** sur la page Configurer et rechargez avant de revoir le candidat.

### Quand le panneau retient le tableau de bord

Si le filtrage automatique est activé et que le filtre n’est pas prêt, le moteur de rendu intégré peut afficher un écran d’attente natif avant d’ouvrir le tableau de bord. Si l’attente se poursuit après environ 90 secondes, le moteur peut ouvrir le tableau de bord sans filtre tout en vérifiant le filtre en arrière-plan. Les conditions de connexion et de compatibilité de Home Assistant continuent de s’appliquer. Sur les panneaux qui filtrent les entités localement, si la première analyse n’est pas terminée ou a échoué, le panneau réessaie à intervalles croissants. Si Home Assistant rejette les identifiants du panneau, le panneau affiche des instructions de connexion. Si une analyse trouve une règle qu’elle ne peut pas borner, comme un tableau de bord généré par une stratégie ou un sélecteur non borné, le panneau peut vous proposer d’ignorer les règles qui le permettent et de continuer, de désactiver le filtre ou d’examiner ces règles sur la page Entités. Vous pouvez prendre cette décision sur le panneau ou depuis tout appareil du réseau. Sélectionnez **Visiter** sur la page de l’appareil dans Home Assistant, puis ouvrez **Entités** (par exemple, `http://<panel>:8888/entities` avec le port par défaut). L’écran d’attente affiche aussi l’adresse.

Tant que l’analyse des entités attend une décision, le panneau évite d’analyser le catalogue à répétition. Il vérifie pour la première fois au bout de cinq minutes si le tableau de bord a changé, puis augmente l’intervalle jusqu’à une heure. Il peut relancer une analyse si la configuration du tableau de bord ou le choix par défaut du compte change, si vous prenez la décision ou si les réglages Home Assistant du panneau changent.

Une mise à jour de l’application du panneau peut nécessiter une nouvelle analyse d’un tableau de bord déjà filtré. Si elle trouve des règles qui peuvent être ignorées, le panneau peut les enregistrer comme ignorées et reprendre l’affichage filtré s’il peut conserver toutes les entités de l’ensemble précédemment accepté et qu’aucune règle bloquante ne subsiste. Les règles ignorées restent visibles sur la page Entités et peuvent y être réactivées. Cette récupération s’applique uniquement à une analyse rendue nécessaire par la mise à jour. Les règles qui ne peuvent pas être ignorées, comme un tableau de bord trop volumineux pour être analysé, peuvent toujours déclencher l’attente décrite ci-dessus.

### Modèles et épinglages manuels

L’application du panneau n’exécute pas les modèles du tableau de bord rendus côté serveur par Home Assistant : elle ne peut donc pas savoir quelles entités un modèle renvoie et ne le devine pas. Elle traite différemment les deux sortes d’entités utilisées par un modèle.

Les entités qu’un modèle **lit** seulement, comme un état testé dans une condition, n’exigent rien. Home Assistant exécute lui-même le modèle et envoie le résultat au panneau via un abonnement distinct que le filtre ne touche pas. Ces entités sont censées être absentes des listes de la page Entités ; les ajouter ne ferait qu’élargir l’abonnement sans avantage.

Les entités qu’un modèle **renvoie** sont différentes. Elles deviennent des cartes du tableau de bord qui lisent leur état via l’abonnement filtré : elles doivent donc y figurer. Le panneau ne peut pas les découvrir sans exécuter le modèle ; choisir de continuer malgré une vérification de découverte d’entités ne les ajoute pas non plus. Ce choix permet seulement aux mises à jour automatiques de continuer sans elles.

Pour en ajouter une, saisissez une partie de son nom ou de son identifiant dans le champ de recherche en haut de la page Entités. La recherche couvre le catalogue Home Assistant synchronisé avec le panneau, et non seulement les entités déjà trouvées, et indique le nombre de correspondances de chaque tableau. Définissez chaque entité nécessaire sur **Épinglée**. Un épinglage manuel reste jusqu’à son retrait, y compris après modification du tableau de bord et nouvelles analyses.

### Réinitialiser les données apprises

Utilisez **Réinitialiser les données apprises** sur la page Entités lorsque d’anciennes observations du tableau de bord ou décisions manuelles rendent le candidat trompeur. Après confirmation, cette action efface les appartenances et observations apprises, les épinglages et exclusions manuels et les décisions de sécurité ignorées. Elle conserve le filtre actif connu comme fonctionnel et le catalogue Home Assistant utilisé pour les noms du candidat, et lance une nouvelle analyse si l’apprentissage est activé. La réinitialisation reconstruit donc le candidat au lieu d’élargir immédiatement l’abonnement à tous les états Home Assistant.

## Thèmes

**Thème du tableau de bord** (Configurer, puis Moteur de rendu intégré) détermine qui choisit entre clair et sombre :

- **Comme dans Home Assistant** (par défaut) laisse le choix à Home Assistant. Le panneau ne fournit qu’un point de départ : sur Android 13 et ultérieur, il suit en direct le réglage système ; sur Android 10 à 12, il suit ce réglage au chargement ; sur Android 9 et antérieur, l’interrupteur **Mode sombre** (Configurer, puis Affichage) le définit. Un thème choisi dans Home Assistant prime sur ce point de départ.
- **Lumière ambiante** choisit clair ou sombre à partir du modèle de pièce utilisé par la luminosité automatique. Celle-ci doit être activée ; avant l’arrivée de mesures utilisables, le choix suit Home Assistant. Un changement exige une minute entière de lumière ou d’obscurité soutenue.
- **Sombre** et **Clair** laissent le panneau choisir. C’est utile pour donner une apparence fixe à un panneau mural.

Forcer un thème change le mode clair ou sombre tout en conservant le nom du thème sélectionné et les couleurs personnalisées. Revenir à **Comme dans Home Assistant** rétablit le mode précédent, ou Auto si aucun mode n’avait été défini. Le mode forcé par le panneau n’est jamais enregistré dans le compte Home Assistant.

Un thème Home Assistant nommé qui ne définit qu’un seul mode peut encore déterminer l’apparence. Si Home Assistant prend le pas sur le mode demandé par le panneau, la carte **Diagnostics d’exécution** de l’interface web du panneau le signale et la ligne `[renderer]` du rapport `/diag` contient `theme_overridden=true`.

L’interface web du panneau est indépendante de tout cela et suit toujours le navigateur dans lequel vous la consultez.

## Utiliser plutôt une application de tableau de bord distincte

Si un panneau a besoin d’une capacité citée dans [Limites](#limites), ouvrez Configurer et sélectionnez l’autre application installée sous **Appli du tableau de bord**. Enregistrez la modification pour changer d’application de tableau de bord. Ne choisissez pas **automatique** pour cela, car « automatique » utilise le moteur de rendu intégré dès qu’il est prêt.

## Limites

- **Un serveur Home Assistant par tableau de bord.** Le moteur de rendu intégré ne reçoit pas les notifications push Android de l’application Companion. Avec l’application du panneau et l’intégration en version 1.1, il prend en charge les [cartes de notification sur le panneau](/fr/manage/notifications/), avec un signal sonore local sur les panneaux compatibles. Pour utiliser plusieurs serveurs ou les notifications push de Companion, choisissez une application de tableau de bord distincte qui les prend en charge. Sur un panneau doté d’un microphone, son propre [assistant vocal](/fr/manage/voice-assistant/) assure la commande vocale Assist, quelle que soit l’application de tableau de bord active.
- **Pas de sélecteur de fichiers ni de lecture de type Cast.** Le moteur de rendu intégré prend en charge la vidéo du tableau de bord en plein écran.
- Un **WebView système compatible** reste nécessaire pour afficher le frontend Home Assistant. Un WebView obsolète déclenche un avertissement de santé dans l’interface web ; mettez-le à jour avec la [méthode adaptée à votre panneau](/fr/hardware/guides/update-the-webview/).
- La connexion par navigateur et l’installation avancée non interactive fonctionnent toutes deux sans root.
