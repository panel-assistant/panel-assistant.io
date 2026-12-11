---
title: Performances
description: Pourquoi un panneau mural peut sembler lent avec un tableau de bord fluide sur téléphone, comment le mesurer et quelles corrections privilégier.
sourceCommit: 396e908e6370b88a9fd555abcb67b0816c4cd6f4
---

Un panneau mural Android économique peut sembler lent, saccader au défilement, devenir vide ou cesser de s’actualiser alors que le même tableau de bord fonctionne bien sur téléphone ou ordinateur. Commencez par le travail envoyé par Home Assistant au panneau, puis mesurez les limites restantes du tableau de bord et du matériel avant de supposer qu’il faut remplacer le panneau.

:::tip
Une cause fréquente est le nombre d’états et de mises à jour d’entités Home Assistant reçus par le tableau de bord. [La course](/fr/manage/drag-race/) compare deux panneaux identiques filmés côte à côte, avec des moteurs de rendu, des moteurs WebView et des abonnements aux entités différents. Une grande installation peut faire traiter à un panneau peu puissant des milliers d’entités jamais affichées. Avec le [moteur de rendu intégré](/fr/manage/built-in-renderer/), la première correction à essayer est le filtrage des entités.
:::

## Mesurer avant toute modification

Sur la page de l’appareil dans Home Assistant, **Visiter** ouvre normalement le panneau dans la barre latérale Panel Assistant. Si vous pouvez joindre directement le panneau, vous pouvez aussi ouvrir son interface web à l’adresse configurée (par exemple `http://<panel-ip>:8888/` avec le port par défaut). Ouvrez l’onglet **Tableau de bord** de l’application du panneau et enregistrez la même vue du tableau de bord pendant une durée comparable avant et après chaque modification.

- **Réactivité du tableau de bord** : temps avant que le tableau de bord soit interactif et rechargements inattendus du moteur. Lorsque les mesures WebView sont disponibles, la carte affiche aussi la latence mesurée des appuis, la décomposition de l’interaction mesurée la plus lente en temps d’entrée, de traitement et de présentation, ainsi que les blocages du fil principal.
- **Flux d’état Home Assistant** : mises à jour par seconde, débit JSON non compressé, nombre d’états chargés initialement et estimation du retard du fil principal à partir d’échantillons. Si l’apprentissage automatique a collecté le trafic par entité, la carte présente également jusqu’à trois entités ayant cumulé le plus de données d’état au cours de la dernière heure environ, avec leur nombre de mises à jour sur cette même période.
- **Performances** et **Processus principaux** : CPU, RAM, GPU, fréquence, température et processus les plus actifs, selon les données disponibles sur le panneau.
- **Flux de la caméra**, sur un panneau proposant une caméra : abonnés maintenant la session ouverte, encodeur utilisé, fréquence demandée à côté de celle livrée, débit livré à côté du plafond de l’encodeur. Un débit bien inférieur à la demande est signalé sans cause attribuée : cadence de capture en pièce sombre, encodage et concurrence sur le matériel vidéo sont tous possibles ; la carte ne choisit pas au hasard. La demande n’est jamais réduite silencieusement : lorsque la session ne peut fournir la fréquence demandée, la carte montre celle-ci à côté de la fréquence donnée à l’encodeur. La carte n’affiche volontairement aucun chiffre CPU : un encodage matériel utilise le codec et le compositeur en plus de l’application ; aucun processus unique ne représente son coût. Lisez la charge totale dans Performances et Processus principaux.
- Page **Entités**, sur les panneaux dotés de commandes locales du filtre : abonnement actuel du moteur intégré, découvertes de l’apprentissage automatique et règles du tableau de bord nécessitant encore une décision.
- **Rapport de diagnostic** (`/diag`) : rapport à copier dans un ticket si la cause reste incertaine.

Le moteur intégré collecte directement ces mesures navigateur, sans root ni débogage WebView. Avec une application de tableau de bord distincte, l’application du panneau peut montrer le CPU du moteur et les chiffres de rendu Android si root ou l’auxiliaire est disponible, mais ne mesure pas sa latence réelle d’interaction.

La mesure du fil principal pour les événements d’état estime le temps écoulé entre un écouteur d’un message Home Assistant pertinent et l’appel d’une fonction planifiée dans une tâche ultérieure. Elle peut inclure le temps passé par l’observateur de l’application, d’autres gestionnaires et microtâches, ainsi que l’attente de cet appel. Le débit mesure le JSON non compressé des messages WebSocket observés.

Utilisez le graphique aligné pour chercher les corrélations. Des pics d’interaction coïncidant avec un trafic d’états important et l’occupation des événements d’état orientent vers la taille du flux. Un traitement lent avec un flux calme oriente vers le JavaScript du tableau de bord. Un délai de présentation et de longues images de rendu orientent vers la disposition, les animations, caméras ou médias. Des rechargements répétés orientent vers la mémoire ou l’instabilité du moteur. Lisez les mesures ensemble ; un instantané CPU ne suffit pas à identifier la cause.

La ligne **Cause probable** applique ces règles prudemment et indique son degré de confiance. Si les éléments ne soutiennent pas une cause dominante, elle le dit.

### Comparer avec et sans filtre depuis l’extérieur du panneau

Si le tableau de bord non filtré surcharge son propre WebView, les chiffres dans la page peuvent se figer. Les contributeurs qui souhaitent enregistrer une comparaison côte à côte des deux états, mesurée depuis l’extérieur du panneau, peuvent utiliser le script de collecte décrit dans [l’environnement de développement](/fr/reference/development-environment/#mesurer-les-performances-du-tableau-de-bord-depuis-un-ordinateur).

### Débogage distant WebView facultatif

Les cartes de performances intégrées ne nécessitent pas DevTools. Utilisez la carte **Débogage WebView à distance** uniquement pour examiner en profondeur le code de la page.

Avec une application distincte, activez d’abord son propre débogage distant WebView et relancez le tableau de bord ; sans cela, le relais ne trouve pas son WebView. Le relais réseau exige root.

### Écarter le défaut du chien de garde Zigbee d’origine du NSPanel Pro

Les anciens micrologiciels Sonoff NSPanel Pro contenant l’affectation récursive `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` peuvent faire du `guard_process.sh` du fabricant la source du problème. Une [enquête communautaire](https://github.com/panel-assistant/android/issues/34) a confirmé le défaut sur un NSPanel Pro 120 en version d’origine 3.8.0 et l’a signalé sur les 16 panneaux de cet utilisateur. Le script ajoute son répertoire toutes les cinq secondes. Après environ dix heures, la chaîne d’environnement dépasse la limite Linux par chaîne pour démarrer un programme ; les commandes externes échouent avec `E2BIG`, `sleep` ne retarde plus la boucle et le chien de garde peut saturer un cœur CPU. Il peut aussi ne plus redémarrer un `zgateway` arrêté, rendant Zigbee indisponible. Les versions 1.x à 3.x pourraient être touchées partout où cette ligne existe, mais cela n’a pas été vérifié indépendamment.

Cherchez ces signes si un NSPanel Pro d’origine au repos signale une charge système périodique :

- `guard_process.sh` reste près de 100 % d’un cœur et sa taille dépasse largement les quelque 9 MB normaux ;
- `zgateway` manque ou ne se rétablit plus ;
- un redémarrage aide, mais la charge revient environ dix heures après.

Un redémarrage ne remet à zéro l’environnement accumulé que temporairement. Le ticket lié contient une solution root/ADB fournie par l’utilisateur, non validée indépendamment par le projet. Ne l’appliquez que si l’affectation récursive exacte apparaît une seule fois dans le script fabricant. Toute réparation doit d’abord vérifier une sauvegarde non vide et préserver propriétaire, mode et métadonnées SELinux. Arrêtez avant toute modification en cas de correspondance inattendue ; après modification, revenez en arrière si le redémarrage ou la vérification échoue, remettez `/vendor` en lecture seule et vérifiez `zgateway` ainsi que sa disponibilité dans Home Assistant. Une mise à jour réécrivant `/vendor` supprime le correctif local ; le défaut ne revient que si le nouveau micrologiciel contient encore l’affectation. L’examen communautaire de 4.0.12 et 4.6.0 ne l’a pas trouvée.

Ce défaut est distinct d’un `zgateway` stable qui boucle sur une radio sans réponse. Le capteur de santé Zigbee distingue l’utilisation du CPU du chien de garde et de la passerelle, les éléments indiquant si la passerelle a rejoint le réseau et l’historique des redémarrages. Il signale l’affectation récursive précise sans modifier les scripts du fabricant. Après un délai de grâce de 15 minutes, l’application peut tenter de neutraliser la passerelle si elle est configurée pour l’exécuter, reconnaît son organisation et sait si elle a rejoint le réseau. Pour une passerelle qui n’a pas rejoint le réseau, cinq mesures consécutives au-dessus de 50 % d’un cœur pour le chien de garde ou la passerelle déclenchent la tentative. Les mesures sont normalement espacées d’une minute. Sur un routeur qui a rejoint le réseau, une charge CPU élevée et persistante déclenche à elle seule uniquement un avertissement. Des redémarrages répétés peuvent déclencher une tentative de neutralisation même si la passerelle a rejoint le réseau. Le capteur indique si elle a réussi.

## Corrections par ordre d’impact

### 1. Filtrer l’abonnement aux entités du moteur intégré

Le frontend Home Assistant s’abonne normalement à l’état de toutes les entités visibles par l’utilisateur connecté. Le panneau doit toutes les recevoir et traiter même si son tableau de bord n’en utilise que quelques-unes. Le moteur intégré peut ajouter l’ensemble d’entités appris du tableau de bord à cet abonnement ; Home Assistant filtre alors le flux avant sérialisation et envoi. Le panneau conserve sa connexion authentifiée habituelle ; aucun proxy ni serveur supplémentaire n’intervient.

Le filtre ne s’applique qu’au moteur intégré. Sur les panneaux dotés de commandes locales de filtrage des entités, la configuration guidée propose son activation avant le premier chargement du tableau de bord. Sur un panneau déjà configuré qui possède encore ces commandes :

1. Ouvrez la page **Configurer** du panneau puis la section **Tableau de bord**. Sous **Appli du tableau de bord**, sélectionnez **Moteur de rendu intégré (Panel Assistant)** et activez **Filtrage des entités**.
2. Ouvrez l’onglet **Entités** et sélectionnez **Analyser le tableau de bord maintenant**.
3. Visitez chaque onglet et utilisez commandes, fenêtres et contenu conditionnel pour permettre l’observation des dépendances à l’exécution.
4. Examinez les entités actuelles, suggérées et exclues. Épinglez celles nécessaires indirectement à une carte personnalisée ou un modèle.
5. Résolvez les contrôles du filtre. Réduisez les règles trop larges ou dynamiques si possible, ou faites un choix explicite et acceptez l’avertissement affiché.
6. Appliquez l’ensemble, laissez recharger et comparez les mêmes vues avec les cartes de performances de l’onglet Tableau de bord.

L’apprentissage ne peut pas prouver toutes les dépendances d’une carte personnalisée ou d’un modèle dynamique. Une entité manquante peut figer ou rendre indisponible une carte ; examinez donc d’abord le résultat sur un panneau non indispensable et gardez le filtre désactivé tant que le candidat n’est pas crédible. L’abonnement non filtré reste la voie de retour : désactivez **Filtrage des entités** et rechargez.

Si les anciennes observations ou choix manuels ne décrivent plus le tableau de bord, utilisez **Réinitialiser les données apprises** sur la page Entités. Après confirmation, cela efface appartenances apprises, épinglages, exclusions et décisions de sécurité ignorées, conserve le filtre actif connu comme fonctionnel et lance une analyse. Le filtre reste le repli pendant la reconstruction du candidat.

Dans les versions de développement de l’intégration Panel Assistant 1.1 qui proposent **Tous les panneaux → Filtre d’entités**, vous pouvez examiner les résultats de l’analyse du tableau de bord et enregistrer des choix sur le serveur. Enregistrer un choix ici ne l’applique pas au filtre actif d’un panneau.

### 2. Alléger le tableau de bord

- Divisez un tableau dense en vues ciblées et évitez les cartes inutiles au panneau.
- Préférez les cartes intégrées lorsqu’une carte personnalisée anime en continu, construit un arbre de document volumineux ou exécute souvent du JavaScript.
- Surveillez le traitement des interactions, les longues images d’animation et les rechargements du moteur. Si une vue domine, simplifiez-la ou utilisez le bouton de rechargement du panneau pour rétablir provisoirement l’affichage pendant que vous cherchez la carte coûteuse. Si l’entité de rechargement native est disponible dans Home Assistant, son identifiant peut ressembler à `button.<panel>_reload`.
- Testez séparément les cartes caméra et graphiques. Décodage, requêtes d’historique et rendu peuvent dominer même avec un filtrage fonctionnel.

### 3. Réduire les mises à jour inutiles à la source

Le filtrage protège des entités non affichées, sans rendre moins coûteuse une entité nécessaire. Si le tableau montre un compteur électrique, un capteur de distance Bluetooth, un modèle changeant vite ou une entité diagnostic bruyante, réduisez sa fréquence à la source si son intégration le permet. Cela peut aussi réduire le travail d’enregistrement et de base de données de toute l’installation Home Assistant.

Les outils utiles comprennent les filtres throttle et delta ESPHome, les intervalles de rapport Zigbee, les réglages `scan_interval` et des mises à jour de modèles moins fréquentes. Vérifiez que le changement ne nuit pas à une automatisation ou à l’historique avant de le généraliser.

### 4. Adapter le tableau restant au matériel

Les panneaux PX30 et RK3566 peuvent bien exécuter un tableau ciblé, mais leurs performances sur un seul fil restent limitées et ils n’ont généralement que 2 GB de RAM. Le filtrage retire le travail d’état inutile ; il ne rend pas gratuit un flux caméra surdimensionné, une animation complexe ou un immense graphique historique. Concevez pour la taille logique de l’écran et testez la vue la plus lourde, pas seulement l’accueil. Les [pages matériel](/fr/hardware/) comparent les panneaux pris en charge.

## Liste de vérification

- [ ] Le moteur répond aux besoins du tableau de bord, y compris les notifications push Android de l’application Companion si nécessaire
- [ ] Sur les panneaux dotés du filtrage local, le filtrage automatique des entités est activé, le tableau de bord est analysé et le filtre est vérifié puis appliqué explicitement
- [ ] Tous les onglets, fenêtres et chemins conditionnels ont été utilisés pendant l’apprentissage
- [ ] Les dépendances des cartes personnalisées et modèles sont épinglées ou prises en compte
- [ ] Les contrôles du filtre ont été résolus délibérément, pas ignorés par accident
- [ ] Les mêmes vues ont été comparées avant/après avec les cartes de l’onglet Tableau de bord
- [ ] Si la page non filtrée se bloque, les deux essais ont été collectés et validés par le script
- [ ] Cartes lourdes, flux caméra et graphiques ont été testés séparément
- [ ] Les entités nécessaires à haute fréquence ont été réglées à la source si approprié
- [ ] Sur une pile Zigbee NSPanel Pro d’origine, `guard_process.sh` a été vérifié
- [ ] Le rechargement a été essayé, ainsi que la désactivation du filtre lorsque les commandes locales sont disponibles

## Référence

### Pourquoi une grande installation Home Assistant peut ralentir un panneau

Le frontend Home Assistant garde un abonnement WebSocket aux états actuels et à toutes les mises à jour ultérieures des entités accessibles à l’utilisateur. Sans ensemble restreint, le moteur reçoit bien plus de données qu’un tableau mural ciblé n’en utilise. Son fil JavaScript principal doit analyser les messages, actualiser le modèle d’état et déterminer si quelque chose de visible a changé.

Les panneaux économiques y sont particulièrement sensibles : JavaScript, disposition et peinture dépendent fortement d’un seul fil de rendu. Des cœurs supplémentaires aident pour d’autres tâches sans supprimer ce délai ; une RAM limitée rend le ramasse-miettes de plus en plus perturbant quand la mémoire WebView croît.

### Symptômes courants

| Symptôme                                                                                        | Cause probable                                                                          |
| ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Touchers retardés, navigation lente ou défilement saccadé                                       | Travail du fil principal dû à un gros flux d’entités, à des cartes lourdes ou aux deux  |
| Une vue est bien pire que les autres                                                            | Cartes coûteuses, décodage caméra, historique ou grand arbre de document dans cette vue |
| La vue devient vide, l’interface autour reste visible                                           | Pression mémoire WebView ou défaillance du moteur                                       |
| Le tableau se dégrade progressivement en plusieurs jours                                        | Croissance mémoire, fragmentation ou carte accumulant du travail                        |
| Les entités cessent de se mettre à jour puis arrivent en rafale                                 | Interruption WebSocket, reconnexion ou moteur incapable de suivre                       |
| Des panneaux similaires se comportent différemment                                              | Contenu, abonnement, version WebView, durée de fonctionnement ou chaleur différents     |
| Un NSPanel Pro d’origine saccade après environ dix heures et `guard_process.sh` utilise un cœur | Affectation récursive du chien de garde Zigbee fabricant, menant à `E2BIG`              |

Le ramasse-miettes suspend périodiquement JavaScript pour récupérer la mémoire inutilisée. Près du plafond mémoire, ces pauses s’allongent et se multiplient, pouvant affamer le rendu sans que le processus Android ait lui-même planté.
