---
title: Profils de panneau à l’exécution
description: Comment les profils décrivent un modèle de panneau mural Android, et comment en écrire, en tester et en activer un.
sidebar:
  label: Vue d’ensemble
  order: 0
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Les profils décrivent les particularités d’un modèle de panneau mural Android : sa reconnaissance par ha-paneld, les pilotes matériels compilés utilisables, les caractéristiques connues de l’écran et des capteurs, et les variantes dépendant du micrologiciel. Ce sont des fichiers YAML lisibles. Ils peuvent être consultés, exportés, modifiés, importés et activés depuis une installation ha-paneld en fonctionnement sans reconstruire l’application Android.

Cette page est le guide pratique de création. Consultez la [référence du format et de la compatibilité](/fr/reference/profiles/format/) pour le modèle de document, [Tests et dépannage](/fr/reference/profiles/testing/) avant d’activer des commandes matérielles, et le [guide de partage et de contribution](/fr/reference/profiles/sharing/) avant de publier un profil. Un catalogue clairement distinct de [profils communautaires](/fr/reference/profiles/community/) existe aussi ; ces fichiers sont des imports manuels, pas une prise en charge intégrée.

Les profils intégrés à l’application se trouvent dans le dépôt ha-paneld sous [`app/src/main/assets/device-profiles`](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles).

![La page Profil du panneau en version 1.0 montrant le YAML d’une révision intégrée dans l’éditeur, avec des badges de vérification pour les recommandations de désactivation de paquets, les voies root et les métadonnées d’artefact WebView, puis les faits observés sur l’appareil](/screenshots/ui-profile-dark.png)

## Ce qu’un profil peut faire

Un profil peut sélectionner des pilotes et transformations déjà fournis par ha-paneld et fournir leurs paramètres typés. Il peut décrire les faits matériels, règles de correspondance, variantes de micrologiciel, recommandations d’affichage, capacités candidates et niveau d’autorité Android utile sur le panneau.

Un profil ne peut pas ajouter de code exécutable, commandes shell, verbes du démon auxiliaire, ioctls noyau, bibliothèques natives ou nouveau protocole matériel. Si un panneau nécessite un mécanisme absent de l’éditeur ou de la référence du format, celui-ci doit d’abord être implémenté et vérifié dans ha-paneld. Cette limite garde le fichier YAML échangé inspectable et l’empêche de devenir un script root arbitraire.

Les profils n’accordent pas non plus d’autorité. Un pilote privilégié reste indisponible tant que sa voie active requise ne réussit pas. Voir [Autorité : Android standard et voies privilégiées](#autorité--android-standard-et-voies-privilégiées).

## Démarrage rapide sans environnement de développement

Il faut une installation de ha-paneld prenant en charge les profils et un navigateur web. Android Studio, Gradle, le SDK Android et une copie du dépôt ne sont pas nécessaires.

**Version publiée 1.0 de l’application du panneau**. Utilisez la page autonome **Profil** du panneau.

1. Ouvrez la page de l’appareil du panneau dans Home Assistant, sélectionnez **Visiter**, puis ouvrez **Profil**. En connexion directe, utilisez le port HTTP indiqué par le panneau (`http://<panel-ip>:8888/profiles` avec le port par défaut).
2. Si ha-paneld reconnaît déjà le panneau, utilisez **Exporter** pour conserver la révision active exacte. Les profils intégrés sont immuables. **Créer une variante** crée une copie locale autonome que vous pouvez modifier.
3. Si le panneau utilise **Generic**, sélectionnez **Générer un brouillon pour l’appareil**. Le brouillon consigne l’empreinte du panneau et signale explicitement les valeurs inconnues ou à compléter (TODO). Il ne déduit pas les caractéristiques du matériel nécessitant des privilèges et ne lance aucune sonde active.
4. Donnez au profil un identifiant stable en minuscules et une version, complétez sa provenance et ses métadonnées de compatibilité, puis commencez par des règles de correspondance exactes. Utilisez l’[exemple ci-dessous](#exemples) et la [référence du format](/fr/reference/profiles/format/).
5. Utilisez **Importer** et **Valider le YAML** pour prévisualiser la révision candidate. Examinez l’empreinte, les pilotes et les chemins matériels, les changements d’entités Home Assistant et les droits requis.
6. Sélectionnez **Enregistrer la révision** pour stocker une révision locale immuable et inactive.
7. Suivez la [liste de vérification](/fr/reference/profiles/testing/). Assurez-vous qu’une personne se trouve devant le panneau si la révision change l’écran, les entrées, les LED, les relais, les paquets ou tout autre comportement nécessitant des privilèges. **Activer** demande de confirmer la révision exacte et redémarre l’application du panneau.
8. Après le redémarrage, vérifiez la révision active, les capacités et les entités Home Assistant attendues, puis testez **Revenir en arrière**. Un échec d’activation peut rétablir la dernière révision connue comme fonctionnelle.

**Versions de développement de Panel Assistant 1.1 avec une application du panneau compatible**. Dans Home Assistant, ouvrez **Tous les panneaux** → **Profils**. L’application du panneau 1.1 compatible affiche des indications dans la page intégrée utilisée par les anciennes versions de l’intégration.

1. Collez le YAML dans l’éditeur. Sous **Vérifier sur**, choisissez le panneau cible, puis sélectionnez **Vérifier**. Examinez la validation et la comparaison effectuées par le panneau avant d’enregistrer. Cette vérification ne modifie ni la bibliothèque ni le panneau en cours d’exécution.
2. Sélectionnez **Enregistrer le profil** pour stocker la révision dans Home Assistant. Un nouveau profil indépendant doit être affecté à un panneau pour qu’il l’utilise. Enregistrer une mise à jour d’un profil partagé peut mettre automatiquement à jour les panneaux affectés, y compris les panneaux hors ligne lorsqu’ils se reconnectent.
3. En présence de quelqu’un sur place, utilisez le bouton **Essayer sur …**, qui porte le nom du panneau sélectionné, pour tester un profil indépendant. Vérifiez la révision active et les capacités quand l’application est de nouveau accessible. Choisissez le panneau sous **Outils du panneau**, puis ouvrez **Récupération** pour examiner les actions possibles. Une affectation centrale ou une politique par défaut peut prendre le pas sur une action de récupération ou l’empêcher.

Conservez le YAML exporté comme fichier à partager, avec sa provenance et les résultats des tests par étapes sur le matériel.

## Exemples

L’exemple [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) utilise le schéma public des profils. C’est un support pédagogique, pas l’affirmation que le matériel fictif existe. Ce point de départ prudent, fondé sur Android standard, n’active aucun protocole fabricant, voie root/auxiliaire, relais, entrée evdev, artefact de mise à jour, état souhaité de paquet ou recette de provisionnement.

Modifiez l’identifiant, la provenance, l’empreinte exacte, les micrologiciels testés et les limites avant de vérifier le profil sur un panneau réel. Pour les essais, enregistrez-le comme révision inactive sur la page **Profil** en version 1.0, ou comme profil indépendant dans l’éditeur **Profils** de la version de développement 1.1. Une correspondance ne suffit pas pour affecter un profil communautaire.

Pour des exemples de production complets, exportez un profil intégré immuable depuis un panneau en fonctionnement, ou lisez les [fichiers YAML intégrés](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles). Ils utilisent le même schéma mais peuvent sélectionner des pilotes privilégiés compilés et des artefacts gérés par le cœur, à ne pas copier sans preuves matérielles.

## Cycle de vie du profil

ha-paneld traite le contenu des profils comme des révisions immuables. Le cycle de vie ci-dessous décrit le catalogue et l’état de démarrage du panneau lui-même, y compris la procédure autonome de la version publiée 1.0.

- **Intégré** : fourni avec ha-paneld et immuable. Il peut être exporté ou copié pour modification.
- **Révision locale inactive** : importée ou créée sur ce panneau, validée et enregistrée, mais inutilisée par les contrôleurs actifs.
- **En attente** : la révision exacte est acceptée pour activation et le service redémarre.
- **Actif** : révision utilisée pour construire les capteurs, contrôleurs matériels, modèle de capacités de l’interface et surface de découverte Home Assistant actuels.
- **Dernière connue comme fonctionnelle** : sélection précédente éprouvée, conservée comme cible de récupération et de retour arrière manuel après le démarrage réussi d’une nouvelle révision.
- **Retour arrière automatique** : candidat dont l’activation a échoué et qui a été automatiquement remplacé par la dernière révision connue comme fonctionnelle.

L’enregistrement lie une révision immuable au YAML exact de son aperçu de validation. L’activation et la suppression vérifient également la génération du catalogue ; si un autre navigateur ou un administrateur a modifié le catalogue, ces opérations fondées sur un état périmé sont refusées. Actualisez la page et comparez à nouveau avant d’agir sur le nouvel état.

Supprimer une révision locale inactive ne change pas le panneau actif. Une révision active ou dernière connue comme fonctionnelle ne doit pas être supprimée avant qu’une autre voie de récupération valide existe.

**Passer en automatique** ramène un panneau épinglé à la reconnaissance par empreinte des profils intégrés au prochain redémarrage contrôlé. Les révisions importées et communautaires ne participent jamais à ce choix automatique ; elles restent disponibles uniquement pour une activation épinglée explicite.

## Commencer avec Generic

`Generic` est le repli prudent d’un panneau non reconnu. Il utilise les contrôles ordinaires de capacités Android et des sondes d’exécution sûres, sans inventer de matériel fabricant, boutons evdev, relais, radios, puces climatiques, artefacts de mise à jour ou actions sur les paquets.

C’est donc le bon point de départ d’un profil communautaire :

1. Sur la page **Profil** de la version publiée 1.0, utilisez **Générer un brouillon pour l’appareil** pour recueillir les informations exactes dont ha-paneld dispose sur le modèle de compilation, l’appareil de compilation et la version du produit, ainsi qu’une sélection d’observations passives. Examinez le rapport passif distinct, au contenu limité et expurgé des données sensibles, avant de partager vos observations.
2. Masquez les informations sensibles et relisez avant de partager. Le rapport généré est conçu pour l’assistance, mais l’auteur reste responsable de retirer noms de panneaux, adresses, détails Home Assistant, identifiants secrets et contenu des tableaux de bord.
3. Ajoutez d’abord identité et provenance. Utilisez un identifiant stable en minuscules préfixé par l’auteur ou l’organisation, comme `org.example.wallpanel-x1`, plus une version initiale, les informations auteur/source/licence, un niveau de maturité, la plage de micrologiciels testés et les limites connues.
4. Ajoutez des règles d’empreinte étroites et exactes. Un modèle fabricant ou préfixe de version produit est généralement plus sûr qu’un alias de SoC large comme `px30`, `rk3326`, `rk3566` ou `rk3576`, partagé par des panneaux sans rapport.
5. Laissez les sections de capacités inconnues absentes ou explicitement inconnues. Un nom de fichier, une annonce commerciale ou un pilote noyau compilé dans le micrologiciel ne prouve ni la présence de matériel actif ni son accessibilité à une application Android.
6. Ajoutez une capacité étayée à la fois, puis validez, comparez et testez avant de continuer.

Le brouillon est volontairement passif et en lecture seule. Ne transformez pas des commandes shell exploratoires ou des essais root ponctuels en champs de profil. Lorsqu’une nouvelle sonde active ou un pilote est nécessaire, proposez une implémentation ha-paneld bornée avec sa propre validation et ses tests.

## Reconnaître un panneau en sécurité

La correspondance est une décision de sécurité, pas seulement une commodité. Une mauvaise correspondance peut sélectionner un pilote inadapté ou revendiquer les capacités d’un autre produit utilisant la même carte de référence.

Préférez l’identité produit exacte dans cet ordre :

1. modèle fabricant ou nom de code d’appareil propre au produit ;
2. format exact de version produit ou préfixe strictement ancré ;
3. combinaison de champs de compilation indépendants ;
4. alias large de SoC/plateforme de référence uniquement comme repli de compatibilité délibéré.

Attribuez à chaque groupe exact une priorité de branche supérieure à son repli large. ha-paneld compare d’abord la priorité du groupe reconnu, puis celle du profil ; une égalité exacte entre profils intégrés mène par sécurité à Generic. Les priorités reproduisent un ordre de branches délibéré mais ne remplacent pas une empreinte étroite.

Les révisions communautaires et importées ne participent jamais à la sélection automatique des profils intégrés au panneau, même lorsque la correspondance est exacte. Une correspondance aide l’administrateur à déterminer si le fichier décrit le panneau. Dans la procédure autonome, seule une activation explicite épingle la révision locale et son empreinte exactes. Un panneau géré suit le profil de bibliothèque qui lui est affecté ou le profil partagé par défaut applicable.

Utilisez un champ de stratégie nommé, géré par le cœur, pour une différence prise en charge dans une même famille matérielle, comme un libellé produit ou une règle de densité. Le format ne contient ni langage général d’expressions ni modifications arbitraires de variantes. L’échelle de proximité, sa polarité et son comportement binaire ou à plage de valeurs ne sont pas des stratégies de profil. Un profil peut inclure un étalonnage mesuré dans `sensors.proximity_calibration`, sous réserve des contrôles effectués sur la source à l’exécution. Utilisez des profils distincts lorsque les stratégies disponibles ne permettent pas de décrire une véritable différence de méthode d’acquisition, de pilote, de périmètre des privilèges ou de récupération.

## Autorité : Android standard et voies privilégiées

Les profils décrivent des mécanismes candidats ; les sondes en direct décident si le panneau actif peut les utiliser.

### Android standard

Commencez ici. Le rendu du tableau de bord, l’association Panel Assistant et les capteurs Android ordinaires, la luminosité, l’audio, la navigation et l’interface web locale ne nécessitent pas root. Un nouveau profil doit prouver son identité et son comportement Android standard avant d’ajouter un pilote privilégié.

### Root du fabricant ou auxiliaire ha-paneld

Un pilote compilé peut nécessiter une voie `su` du fabricant fonctionnelle ou l’auxiliaire root ha-paneld installé séparément. Déclarer cette exigence ne crée pas la voie, n’installe pas l’auxiliaire et n’élargit pas sa liste d’autorisation. L’auxiliaire n’accepte que des commandes compilées et bornées et authentifie son correspondant ; le profil fournit à ces commandes des paramètres validés, jamais du texte de commande.

Ne recommandez pas de rooter un appareil livré sans root pour satisfaire un profil. Documentez honnêtement les fonctions réduites. Voir [Accès root](/fr/hardware/guides/root-access/) pour l’aspect matériel.

## Mettre à jour un profil installé

Les versions du contenu et celles du schéma de document répondent à des besoins différents. Incrémentez la version du profil lorsque les connaissances matérielles ou le comportement changent. La version du schéma ne change que lorsque ha-paneld modifie le langage du document.

Avant d’enregistrer une mise à jour, comparez-la à la révision active et lisez le rapport de compatibilité. Dans l’éditeur de développement 1.1, vérifiez toute modification d’un profil partagé avant de l’enregistrer, car les panneaux affectés peuvent adopter automatiquement la nouvelle révision. Une mise à jour de ha-paneld revalide les profils installés avant leur utilisation. Un fichier qui exige un cœur plus récent, un pilote indisponible ou un schéma futur non pris en charge ne peut pas devenir actif.

Considérez toute modification de correspondance, pilote privilégié, chemin, variante de micrologiciel, état souhaité de paquet, sélection de recette ou artefact de mise à jour du cœur comme significative pour le comportement, même si la différence YAML est petite. Répétez les étapes de test pertinentes et augmentez la version du profil.

## Étapes suivantes

- [Format et compatibilité des profils](/fr/reference/profiles/format/)
- [Tests et dépannage](/fr/reference/profiles/testing/)
- [Partager et contribuer des profils](/fr/reference/profiles/sharing/)
- [Architecture des profils d’appareil](/fr/reference/profiles/architecture/)
- [Posture de sécurité](/fr/reference/security/)
- [Matériel des panneaux](/fr/hardware/)
