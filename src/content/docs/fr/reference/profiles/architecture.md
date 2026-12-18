---
title: Architecture des profils d’appareil
description: Comment l’application du panneau résout un profil immuable pour chaque exécution du service, identifie les panneaux et sépare les données matérielles des pilotes compilés.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Chaque panneau pris en charge possède un profil canonique qui déclare tout ce que ha-paneld fait de propre à ce matériel. Les modules fonctionnels génériques utilisent le profil résolu au lieu de coder en dur des chemins et des particularités. La question « Que fait ha-paneld pour ce panneau ? » reçoit ainsi une réponse unique.

Les profils sont des documents YAML versionnés, chargés à l’exécution. ha-paneld fournit des profils intégrés immuables pour le matériel maintenu par le projet. Les administrateurs peuvent consulter, copier, importer et activer des révisions locales sans reconstruire l’application Android. Les deux sources utilisent le même analyseur, le même validateur, le même mécanisme de correspondance et le même catalogue de pilotes compilés. Le YAML chargé à l’exécution centralise les données matérielles d’un panneau et les dissocie du cycle de publication de l’application. Les pilotes compilés implémentent chaque fonction.

Pour créer un profil, consultez [Profils de panneau à l’exécution](/fr/reference/profiles/). Pour le modèle de document, consultez [Format et compatibilité des profils](/fr/reference/profiles/format/).

<a id="profile-versus-driver"></a>

## Rôles du profil et du pilote

Un profil décrit le matériel et sélectionne des mécanismes. Un pilote implémente un mécanisme.

- **Profil**. Identité du panneau, règles d’empreinte, stratégies nommées pour le micrologiciel ou le modèle, capacités candidates, paramètres de pilote typés, métadonnées d’écran, de capteurs et de SoC, liens de référence inertes, recommandations de mise à jour et indications d’accès.
- **Pilote**. Code compilé qui sonde ou utilise une API Android, un nœud de périphérique, une classe sysfs, une commande du démon auxiliaire ou un autre mécanisme circonscrit.

Cette séparation fixe une limite de sécurité et de maintenance. Un profil importé peut seulement sélectionner les pilotes connus du cœur en cours d’exécution. Il ne peut contenir ni code exécutable, ni commande shell, ni verbe du démon auxiliaire, ni bibliothèque native, ni données ioctl, ni nouveau protocole. Les liens HTTPS vers les produits et les références servent uniquement à l’affichage. Ils ne sont jamais consultés ni interprétés comme des données de configuration. Un nouveau mécanisme doit toujours être implémenté et publié selon le processus habituel de ha-paneld. Une fois le mécanisme disponible dans le catalogue, d’autres panneaux peuvent le sélectionner dans leur YAML.

<a id="one-resolved-profile-per-service-lifetime"></a>

## Un profil résolu par exécution du service

Au démarrage, le service de premier plan résout un profil une seule fois, puis fournit le même résultat immuable aux capteurs, aux contrôleurs matériels, à l’interface HTTP et aux entités Panel Assistant. L’activation d’un profil exige donc un redémarrage du service. Modifier certains champs à chaud ferait diverger les contrôleurs de longue durée, les écouteurs evdev et les entités Home Assistant sur les caractéristiques du panneau.

Dans la version publiée 1.0, l’activation depuis la page autonome **Profil** du panneau suit les étapes suivantes.

1. Analyser et valider le YAML non fiable sans modifier l’état d’exécution.
2. Afficher l’empreinte exacte du candidat, les résultats de compatibilité et de correspondance, les risques et les différences avec la révision active.
3. Enregistrer une révision immuable et inactive. L’enregistrement ou l’importation à eux seuls ne changent jamais la sélection.
4. Lors d’une activation explicite, enregistrer la révision exacte souhaitée et la génération, renvoyer la réponse HTTP, puis redémarrer le service.
5. Résoudre et construire chaque contrôleur à partir de cette révision.
6. Déclarer l’activation réussie uniquement lorsque le démarrage atteint le point de contrôle requis.
7. Si la résolution ou le démarrage échoue, ou si le service ne se lance pas, sélectionner la dernière révision connue comme fonctionnelle et redémarrer de manière prudente.

À l’étape 4, la réponse HTTP est renvoyée _avant_ le redémarrage. Le client reçoit ainsi le résultat avant la fermeture de la connexion.

L’application du panneau maintient l’interface de gestion locale accessible en cas d’échec d’un profil. Lorsqu’aucun profil installé propre au panneau ne peut fonctionner, ha-paneld sélectionne normalement le profil de secours intégré `generic.yaml`. Si ce profil est lui-même absent ou corrompu, un contrat d’urgence dépourvu de capacités maintient l’interface de gestion locale disponible sans présumer de la prise en charge matérielle.

Dans Panel Assistant 1.1, avec la version 1.1 de l’application du panneau, Home Assistant héberge la bibliothèque de profils gérés. **Vérifier** prévisualise le YAML non enregistré sur le panneau sélectionné. **Enregistrer le profil** crée une révision dans la bibliothèque et peut faire passer les panneaux affectés à cette nouvelle révision. Une exception propre au panneau prime sur le profil partagé par défaut de son type. Le panneau valide toujours le profil reçu et l’active au redémarrage de son application. **Récupération** est distincte de la bibliothèque. Une affectation centrale ou une politique par défaut peut prendre le pas sur une action de récupération ou l’empêcher.

<a id="sources-and-immutability"></a>

## Sources et immutabilité

Les révisions intégrées résident dans l’APK et ne peuvent être ni modifiées ni supprimées. Modifier une révision intégrée crée une copie locale complète. Le fichier local ne dépend donc d’aucun état modifiable caché dans la copie intégrée. Les fichiers intégrés se trouvent dans le dépôt ha-paneld, sous [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

Sur le panneau, les révisions importées sont stockées par identifiant de profil stable et par empreinte SHA-256 en minuscules du YAML exact. Les jetons d’aperçu lient l’importation locale aux octets inspectés. Les générations du catalogue local empêchent une opération obsolète de sélectionner une autre révision après qu’un autre administrateur a modifié le catalogue.

Le panneau résout une révision explicitement épinglée ou une correspondance automatique. Enregistrer une révision inactive sur le panneau ne change pas la sélection.

<a id="matching"></a>

## Correspondance

La correspondance automatique est une opération pure, limitée à des données immuables du build : le modèle et l’appareil déclarés par le build Android, la propriété de version du produit du fabricant et l’identifiant d’affichage du build Android (`ro.build.display.id`, comparé sous le nom `build_display` dans le YAML des profils). Elle ne sonde pas sysfs et n’exécute aucune commande privilégiée.

Les identités de produit exactes des profils intégrés sont évaluées avant leurs règles de repli par plateforme de référence, comme `px30`, `rk3326`, `rk3566` et `rk3576`, car des fabricants différents peuvent utiliser le même SoC. Le mécanisme de résolution compare la priorité du groupe correspondant le mieux classé, puis celle du profil. En cas d’égalité exacte, il choisit par prudence le profil Generic intégré, ou le contrat d’urgence dépourvu de capacités si ce profil est indisponible. Ce classement à deux niveaux permet à un profil de définir une identité exacte et une règle de repli de compatibilité de priorité inférieure, sans que la règle générale l’emporte sur la règle exacte d’un autre produit. Les règles de correspondance locales et communautaires servent uniquement à l’aperçu et ne participent jamais à la sélection automatique. Une révision locale ne peut remplacer la détection intégrée que par activation explicite. Une fois la révision épinglée, le panneau conserve cette révision exacte, même après une nouvelle importation.

Le mécanisme de résolution suit cet ordre.

1. Utiliser la révision explicitement épinglée, s’il y en a une.
2. Sinon, lire les données immuables du build et réunir les profils intégrés dont l’identité exacte de produit ou la règle de repli par plateforme correspond.
3. Classer les candidats selon la priorité du groupe correspondant le mieux classé, puis selon la priorité du profil.
4. Utiliser le profil intégré `generic.yaml` si rien ne correspond ou si les meilleurs candidats sont exactement à égalité.
5. Utiliser le contrat d’urgence dépourvu de capacités si le profil Generic intégré est absent ou invalide.

En cas d’incertitude, le mécanisme se replie sur Generic, puis sur le contrat d’urgence, sans faire de supposition sur le matériel.

Des stratégies nommées définies dans le cœur peuvent déduire quelques valeurs circonscrites de ces mêmes données, par exemple une variante de produit qui change le libellé local du modèle ou la densité recommandée. Le schéma ne prévoit ni scripts généralistes, ni expressions arbitraires, ni section de modifications conditionnelles. Les profils peuvent contenir un étalonnage de proximité mesuré, avec des observations sans obstacle et avec un objet proche, ainsi qu’un geste de la main validé. Le système vérifie tout de même la source au moment de l’utiliser.

<a id="the-rule-that-keeps-profiles-from-being-brittle"></a>

## Vérifications à l’exécution

Un profil déclare **des capacités candidates et des particularités**. Le pilote fonctionnel effectue tout de même des vérifications à l’exécution lorsque la plateforme offre une méthode fiable. Le profil indique où et comment chercher. La vérification indique si l’interface est réellement présente et accessible.

Certains faits ne peuvent pas être découverts de façon générique et restent déclarés dans le profil : modèle du SoC et classe de cœur du processeur, nœud propre au rétroéclairage des boutons, correspondance des boutons evdev, comportement d’un capteur sur un micrologiciel donné, densité physique de l’écran en pixels par pouce ou identifiant d’un artefact de mise à jour du cœur déjà éprouvé. L’URL, la version et l’empreinte du signataire de l’artefact restent compilées dans le cœur. Le YAML ne les fournit pas. Le partage d’un profil suppose d’étayer ces faits et de s’assurer de leur compatibilité.

- **Generic reste prudent.** Les capteurs Android standard, les régulateurs de fréquence du processeur disponibles et les autres voies sûres peuvent être observés. Les relais, les boutons evdev, les radios du fabricant, les puces de climatisation, les artefacts de mise à jour et les chemins privilégiés restent absents tant qu’un profil ayant fait l’objet d’une revue ne les déclare pas.
- **Une déclaration ne confère pas de privilèges.** Un pilote nécessitant le root reste indisponible si les vérifications de `su` ou du démon auxiliaire échouent à l’exécution.
- **Une capacité indisponible reste signalée comme telle.** L’interface et les diagnostics distinguent une déclaration, la disponibilité réelle et l’absence de voie disposant des privilèges requis.
- **Un profil n’étend jamais le protocole du démon auxiliaire.** Les commandes root et celles du démon auxiliaire restent compilées, authentifiées, limitées à une liste d’autorisation et circonscrites indépendamment du YAML.

<a id="generic-passive-draft"></a>

## Brouillon passif de Generic

Un panneau non reconnu peut exporter un brouillon constitué uniquement de données recueillies passivement. Sa génération lit l’empreinte immuable et des observations Android circonscrites. Elle ne doit rien écrire dans le matériel, ni modifier les réglages, ni exécuter `su`, ni invoquer le démon auxiliaire, ni effectuer de sondages actifs exploratoires.

Le brouillon contient délibérément des valeurs inconnues ou marquées TODO. Il donne aux auteurs de la communauté un point de départ sûr et reproductible, sans transformer des noms de fichiers ou des arguments commerciaux en capacités avérées. Voir [Commencer avec Generic](/fr/reference/profiles/#commencer-avec-generic).

<a id="schema-and-compatibility"></a>

## Schéma et compatibilité

Le descripteur du schéma et le catalogue des pilotes sont des contrats typés gérés à l’exécution et utilisés pour la validation. La page autonome **Profil** en version 1.0 affiche ces informations. Dans l’éditeur de Panel Assistant 1.1, le panneau sélectionné fournit son schéma et valide le YAML. Les champs ordinaires inconnus sont rejetés à la validation, les identifiants de pilotes et de recettes requis doivent exister dans le cœur en cours d’exécution et le schéma 2 est le seul format accepté. Les révisions de schéma 1 stockées sur le panneau restent identifiables, exportables et supprimables, mais ne peuvent être activées ni servir de cibles de retour arrière.

La version du contenu d’un profil est indépendante du schéma du document. Les profils installés sont validés à nouveau après une mise à jour de l’application. Une révision locale incompatible ne peut pas remplacer un profil actif qui fonctionne correctement.

<a id="risks-highlighted-before-import"></a>

## Risques signalés avant l’importation

La validation distingue les comportements aux conséquences importantes des métadonnées ordinaires. L’aperçu signale les chemins contrôlés par root, les écritures sur les relais ou les GPIO, les lectures et captures exclusives evdev, les demandes recommandées de désactivation de paquets, les métadonnées des anciens artefacts WebView et tout profil local qui remplace une correspondance intégrée. Ces signalements servent à la vérification et n’accordent aucune permission. L’activation requiert toujours la confirmation de la révision exacte, et chaque pilote effectue sa propre validation des paramètres et ses propres contrôles à l’exécution.

:::note
Pour les limites de confiance à l’exécution concernant l’importation de profils, le démon auxiliaire root, `su` et l’interface HTTP du réseau local, voir la [position en matière de sécurité](/fr/reference/security/).
:::
