---
title: Architecture des profils d’appareil
description: Comment l’application du panneau choisit un profil, ce qu’un profil peut ou ne peut pas faire et ce qui se passe en cas d’échec.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Pour créer, tester ou modifier un profil, consultez [Profils de panneau à l’exécution](/fr/reference/profiles/).

Un profil est un fichier YAML qui décrit les caractéristiques d’un type de panneau. Un panneau utilise un seul profil à la fois. L’application le choisit dans cet ordre :

1. La révision exacte du profil choisie pour le panneau. C’est un profil épinglé.
2. Le profil intégré qui correspond le mieux au panneau.
3. Le profil intégré `generic.yaml` si rien ne correspond ou si les meilleurs candidats sont exactement à égalité.
4. Un mode d’urgence sans fonctions matérielles si `generic.yaml` est absent ou invalide. Vous pouvez toujours gérer le panneau localement.

Si le panneau utilise le mauvais profil ou si un nouveau profil fonctionne mal, choisissez-en un autre :

- **Panel Assistant 1.1 avec l’application du panneau 1.1 :** dans Home Assistant, ouvrez **Tous les panneaux** → **Profils**. Repérez le panneau sous **Vos panneaux**, puis choisissez **Automatique** ou [un autre profil](/fr/reference/profiles/#panel-assistant-11).
- **Application du panneau 1.0 :** ouvrez la [page **Profil**](/fr/reference/profiles/#panel-app-10) du panneau, choisissez un autre profil et sélectionnez **Activer**. **Retour arrière** rétablit le profil fonctionnel précédent.

<a id="before-you-save-or-activate"></a>

## Avant d’enregistrer ou d’activer un profil

Dans Panel Assistant 1.1, **Vérifier** affiche les problèmes de validation et les différences avec le profil actif du panneau sélectionné. Cette commande ne signale pas les réglages à risque ci-dessous. Recherchez-les dans le YAML avant d’enregistrer, car l’enregistrement peut mettre à jour les panneaux qui suivent ce profil :

- chemins contrôlés par root ;
- écritures sur les relais ou les GPIO ;
- lectures et captures exclusives evdev ;
- intents recommandés pour désactiver des paquets ;
- métadonnées des anciens artefacts WebView ;
- profil local qui reprend l’identifiant d’un profil intégré.

L’aperçu de la page **Profil** de la version 1.0 signale bien ces éléments.

<a id="profile-versus-driver"></a>

## Rôles du profil et du pilote

- **Profil** : contient l’identité du panneau, les règles de correspondance, les stratégies nommées, les capacités possibles, les paramètres des pilotes et [d’autres champs](/fr/reference/profiles/format/).
- **Pilote** : code intégré à l’application qui vérifie ou commande un mécanisme matériel.

Un profil peut uniquement sélectionner les pilotes déjà présents dans l’application en cours d’exécution. Il ne peut contenir ni code, ni scripts, ni expressions, ni modifications conditionnelles, ni commandes shell, ni verbes du programme auxiliaire, ni bibliothèques natives, ni données ioctl, ni nouveau protocole. Tout nouveau mécanisme doit d’abord être intégré à une version publiée de l’application.

Sur la page **Profil** de la version 1.0, **Valider le YAML** signale les pilotes absents de l’application. Dans l’éditeur de la version 1.1, le panneau sélectionné valide le YAML.

Les liens vers les produits et les références utilisent HTTPS et servent uniquement à l’affichage. L’application ne consulte jamais ces liens.

## Activation

Changer de profil redémarre le service de l’application. Sur la page **Profil** de la version 1.0 :

1. L’application valide le YAML sans modifier le fonctionnement du panneau.
2. Elle affiche l’empreinte du profil candidat, sa compatibilité, le résultat de la correspondance, les risques et les différences avec la révision active.
3. L’enregistrement ou l’importation crée une révision inactive qui ne peut pas être modifiée.
4. Lorsque vous activez cette révision précise, l’application enregistre votre choix et redémarre le service.
5. L’application ne déclare l’activation réussie que lorsque le démarrage atteint le point de contrôle requis.
6. Si le profil ne peut pas être chargé ou si le démarrage échoue, l’application sélectionne la dernière révision connue comme fonctionnelle et redémarre.

### Panel Assistant 1.1

Avec la version 1.1 de l’application du panneau, Home Assistant héberge la bibliothèque de profils :

- **Enregistrer le profil** crée une révision dans la bibliothèque et peut mettre à jour les panneaux auxquels ce profil est affecté.
- Un profil défini pour un panneau prime sur le profil par défaut de son type.
- Le panneau valide toujours le profil et redémarre pour l’activer.
- **Récupération** est distincte de la bibliothèque. Une affectation centrale ou un profil par défaut peut prendre le pas sur une action de récupération ou l’empêcher.

## Sources

Les [profils intégrés](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) sont fournis dans l’APK et ne peuvent être ni modifiés ni supprimés. Modifier un profil intégré crée une copie locale.

Le panneau stocke chaque révision importée par identifiant de profil et par empreinte SHA-256 en minuscules du YAML exact. L’importation sur le panneau enregistre uniquement le YAML exact que vous avez prévisualisé.

<a id="matching"></a>

## Correspondance

Pour établir la correspondance, l’application lit le modèle et l’appareil déclarés par le build Android, la version du produit indiquée par le fabricant et l’identifiant d’affichage du build. `ro.build.display.id` correspond à `build_display` dans le YAML. La version 1.1 de l’application du panneau utilise d’autres données, comme la carte, le matériel et la marque OEM. Consultez la [liste complète](/fr/reference/profiles/format/#match).

Plusieurs cartes déclarent `px30_evb`. La version 1.1 vérifie donc aussi les paquets installés, certains fichiers système ainsi que la taille et la densité de l’écran. La recherche de correspondance n’écrit rien sur le matériel et n’exécute aucune commande privilégiée.

Les correspondances exactes de produit priment sur les profils intégrés de repli par plateforme, comme `px30`, `rk3326`, `rk3566` et `rk3576`. L’application compare d’abord la priorité la plus élevée parmi les groupes correspondants, puis celle du profil.

Vous devez activer ou affecter les profils locaux et communautaires. Le panneau refuse ces profils si leurs règles ne lui correspondent pas. En version 1.1, il peut accepter un profil intégré destiné à un autre modèle. Vérifiez donc d’abord le modèle. Si un profil est épinglé, le panneau conserve la révision exacte même lorsque vous en importez une plus récente.

Des stratégies nommées intégrées à l’application peuvent déduire quelques valeurs de ces données, comme le libellé du modèle ou la densité.

<a id="live-checks"></a>

## Vérifications à l’exécution

Quand Android offre une méthode de vérification fiable, le pilote confirme que le matériel est présent et accessible.

- **Generic reste prudent.** Il peut par exemple utiliser les capteurs Android standard et les régulateurs de fréquence du processeur disponibles. Il exclut les relais, les boutons evdev, les radios du fabricant, les puces de climatisation et les artefacts de mise à jour.
- **Generic peut utiliser l’accès root.** Si le panneau propose la commande `su` standard d’Android, Generic essaie de l’utiliser pour des actions comme la capture d’écran et le réglage de la fréquence du processeur.
- **Un profil n’accorde pas l’accès root.** Un pilote nécessitant le root reste indisponible si les vérifications de `su` ou du programme auxiliaire échouent à l’exécution.
- **Les fonctions indisponibles sont signalées.** L’interface et les diagnostics indiquent ce qui fonctionne et signalent les défauts d’accès.

Certaines caractéristiques ne peuvent pas être détectées et doivent donc être fournies par le profil :

- modèle du SoC et classe des cœurs du processeur ;
- nœud distinct pour le rétroéclairage des boutons ;
- correspondance des boutons evdev ;
- comportement des capteurs propre au micrologiciel ;
- densité physique de l’écran en pixels par pouce ;
- identifiant d’un artefact de mise à jour éprouvé. Son URL, sa version et l’empreinte du signataire sont intégrées à l’application.

Un profil peut aussi contenir des données d’étalonnage de proximité issues de mesures. L’application vérifie le capteur à l’exécution avant d’utiliser ces données.

<a id="generic-passive-draft"></a>

## Création passive d’un brouillon à partir de Generic

Sur la page **Profil** de la version 1.0 d’un panneau utilisant Generic, **Générer un brouillon pour l’appareil** crée un profil de départ. Cette commande n’écrit rien sur le matériel et ne le sonde pas activement. Elle ne modifie pas non plus les réglages, n’exécute pas `su` et ne fait pas appel au programme auxiliaire.

Les valeurs inconnues sont signalées. Consultez [Commencer avec Generic](/fr/reference/profiles/#starting-from-generic).

L’éditeur de Panel Assistant 1.1 ne propose pas ce bouton. Partez de l’[exemple communautaire minimal](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml).

<a id="schema-and-compatibility"></a>

## Schéma et compatibilité

- Le schéma 2 est le seul format accepté. Les révisions enregistrées au format du schéma 1 peuvent être identifiées, exportées et supprimées, mais ne peuvent pas être activées ni servir à un retour arrière.
- Les champs inconnus font échouer la validation. Les identifiants de pilotes et de recettes requis doivent exister dans l’application en cours d’exécution.
- L’application valide à nouveau les profils installés après une mise à jour. Une révision locale incompatible ne peut pas remplacer un profil actif qui fonctionne correctement.

Pour l’accès root, le programme auxiliaire et l’accès réseau, consultez la [politique de sécurité](/fr/reference/security/).
