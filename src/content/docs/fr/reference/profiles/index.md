---
title: Profils de panneau à l’exécution
description: Créer, tester et activer un profil pour un modèle de panneau mural Android.
sidebar:
  label: Vue d’ensemble
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Un profil est un fichier texte YAML. Il indique à l’application du panneau, ha-paneld, comment reconnaître un modèle de panneau et quels pilotes intégrés autoriser.

- **Panel Assistant 1.1 avec la version 1.1 de l’application du panneau :** [utilisez l’éditeur Profils dans Home Assistant](#panel-assistant-11).
- **Version 1.0 de l’application du panneau :** [utilisez la page Profil du panneau](#panel-app-10).

Pour connaître la version de l’application du panneau, ouvrez `http://<panel-ip>:8888/diag` et consultez la ligne `ha-paneld`.

Lisez d’abord la [liste de vérification des tests](/fr/reference/profiles/testing/). Une personne doit se trouver devant le panneau pour chaque test de matériel ou de paquet.

## Panel Assistant 1.1

1. Dans Home Assistant, ouvrez **Tous les panneaux** → **Profils**.
2. Préparez votre profil. N’écrasez pas le profil affiché à l’ouverture de la page en y collant du texte, car il est peut-être en cours d’utilisation.
   - **Nouveau profil :** sélectionnez **Nouveau profil**, puis remplacez le texte initial par votre YAML ou un [exemple](#examples).
   - **Modification d’un profil existant :** ouvrez-le, sélectionnez **Modifier une copie**, puis modifiez la copie. Repérez le paramètre à modifier dans la [référence du format](/fr/reference/profiles/format/#fields).
3. Sous **Vérifier sur**, choisissez le panneau, puis sélectionnez **Vérifier**. Examinez les résultats de la validation et de la comparaison. Rien n’a encore changé.
4. Enregistrer une modification d’un profil partagé peut mettre à jour tous les panneaux auxquels il est affecté, y compris les panneaux hors ligne lorsqu’ils se reconnectent.

   Sélectionnez **Enregistrer le profil** pour le stocker dans Home Assistant. Pour qu’un panneau utilise un nouveau profil ou une copie, vous devez d’abord le lui affecter.

5. Lorsqu’une personne se trouve devant le panneau, utilisez le bouton **Essayer sur** qui indique son nom pour tester votre nouveau profil ou votre copie.
6. Quand l’application est de nouveau accessible, vérifiez la révision active et les capacités.

Pour revenir en arrière, repérez le panneau sous **Vos panneaux** et choisissez **Automatique** ou le profil qu’il utilisait auparavant. Sous **Récupération**, l’option **Revenir au dernier profil fonctionnel** reste désactivée tant que le panneau utilise un profil que vous avez choisi pour lui.

<a id="panel-app-10"></a>

## Application du panneau 1.0

1. Dans Home Assistant, ouvrez la fiche du panneau, sélectionnez **Visiter**, puis ouvrez **Profil**. Vous pouvez aussi utiliser le port HTTP indiqué par le panneau, par défaut `http://<panel-ip>:8888/profiles`.
2. Si ha-paneld reconnaît le panneau, sélectionnez **Exporter** pour conserver le profil actif, puis **Créer une variante** pour obtenir une copie modifiable. Si le panneau utilise **Generic**, suivez les instructions de la section [Commencer avec Generic](#starting-from-generic).
3. Consultez la [référence du format](/fr/reference/profiles/format/) pour ajouter un identifiant stable en minuscules, une version, la provenance et les informations de compatibilité. Commencez par des règles de [correspondance](#matching) exactes.
4. Utilisez **Importer** et **Valider le YAML** pour afficher un aperçu du profil. Examinez les problèmes de validation, les indications de risque et les différences avec le profil actif, notamment les règles de correspondance, les pilotes et les chemins matériels.
5. Sélectionnez **Enregistrer la révision**. La révision enregistrée reste inactive et ne peut plus être modifiée.
6. Lorsqu’une personne se trouve devant le panneau, sélectionnez **Activer** et confirmez la révision exacte. L’application du panneau redémarre.
7. Vérifiez la révision active, les capacités et les entités Home Assistant, puis testez **Revenir en arrière**. Un échec d’activation peut rétablir la dernière révision connue comme fonctionnelle.

<a id="starting-from-generic"></a>

## Commencer avec Generic

`Generic` est le profil de repli utilisé lorsque ha-paneld ne reconnaît pas un panneau. Il effectue les vérifications Android standard et des tests de détection sans risque. Il ne présume pas de la présence de matériel propre au fabricant, comme des relais, des boutons ou des modules radio.

1. Sur la page **Profil** de la version 1.0, sélectionnez **Générer un brouillon pour l’appareil**. Le brouillon consigne l’empreinte du panneau et signale les valeurs inconnues.
2. Le brouillon s’ouvre en lecture seule. Sélectionnez **Copier le brouillon pour le modifier**.
3. Ajoutez un identifiant préfixé par le nom de l’auteur ou de l’organisation, comme `org.example.wallpanel-x1`. Ajoutez la version, l’auteur, la source, la licence, le niveau de maturité, la plage de versions du micrologiciel testées et les limites connues.
4. Définissez une [règle de correspondance](/fr/reference/profiles/format/#match-rules) qui cible le modèle exact du fabricant ou la version exacte du produit. Évitez les noms de puces comme `px30`, `rk3326`, `rk3566` ou `rk3576`, que des panneaux sans rapport peuvent avoir en commun.
5. Omettez le matériel inconnu ou marquez-le comme tel. Un nom de fichier, une fiche produit en ligne ou un pilote du noyau ne prouve pas la présence du matériel.
6. Ajoutez une capacité à la fois, en vous appuyant sur les résultats des [étapes de test](/fr/reference/profiles/testing/#staged-test-sequence). Pour chacune, suivez les étapes 4 à 7 de la section [Application du panneau 1.0](#panel-app-10) avant d’ajouter la suivante.

Avant de partager un brouillon ou un rapport, supprimez les noms des panneaux, les adresses, les informations sur Home Assistant, les identifiants de connexion et le contenu des tableaux de bord. Consultez la section [Confidentialité et masquage des données](/fr/reference/profiles/sharing/#privacy-and-redaction).

<a id="examples"></a>

## Exemples

- [`minimal-community.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/examples/minimal-community.yaml) est un point de départ pour un panneau fictif. Modifiez son identifiant, sa provenance, son empreinte, les versions du micrologiciel testées et ses limites avant de le vérifier.
- Les [profils intégrés](https://github.com/panel-assistant/android/tree/main/app/src/main/assets/device-profiles) sont des exemples complets. Ne copiez pas leurs pilotes privilégiés ni leurs artefacts de mise à jour sans preuves que le matériel concerné les prend en charge.
- Les [profils communautaires](/fr/reference/profiles/community/) sont des fichiers que vous importez vous-même. Cette page indique les vérifications à effectuer avant d’en utiliser un.

<a id="what-a-profile-can-do"></a>

## Ce qu’un profil peut faire

Un profil peut définir des règles de correspondance, des caractéristiques matérielles, des variantes de micrologiciel, des recommandations d’affichage et des paramètres pour les pilotes déjà présents dans ha-paneld.

Un profil ne peut pas ajouter de code exécutable, de commandes shell, de commandes pour le démon auxiliaire, d’ioctls du noyau, de bibliothèques natives ni de nouveau protocole matériel.

Un profil n’accorde pas l’accès root et n’installe pas l’auxiliaire root. Un pilote privilégié reste indisponible tant que l’accès dont il a besoin ne fonctionne pas sur le panneau en service.

Ne rootez pas un panneau uniquement pour satisfaire aux exigences d’un profil. Les tableaux de bord, l’association et les commandes Android standard fonctionnent sans [accès root](/fr/hardware/guides/root-access/).

<a id="matching"></a>

## Correspondance

Une mauvaise correspondance peut entraîner la sélection d’un pilote inadapté. Utilisez la règle la plus précise possible, dans cet ordre :

1. un modèle du fabricant ou un nom de code propre au produit ;
2. un format exact de version du produit ou un préfixe strictement ancré ;
3. une combinaison de champs de compilation indépendants ;
4. un nom générique de puce ou de plateforme de référence, uniquement comme solution de repli délibérée.

Attribuez à chaque groupe de correspondance exacte une priorité supérieure à celle de son groupe de repli plus large. La priorité du groupe est comparée en premier, puis celle du profil. En cas d’égalité entre profils intégrés, le panneau utilise Generic.

Le panneau ne sélectionne jamais automatiquement un profil importé ou communautaire. Sur un panneau autonome, activez-le vous-même. Un panneau géré utilise le profil qui lui est affecté ou le profil partagé par défaut qui s’applique à lui.

<a id="profile-states-on-the-panel"></a>

## États du profil sur le panneau

| État                                             | Signification                                                                                |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| **Intégré**                                      | Fourni avec ha-paneld et en lecture seule. Vous pouvez l’exporter ou en créer une variante.  |
| **Révision locale inactive**                     | Enregistrée sur ce panneau, mais inutilisée.                                                 |
| **En attente**                                   | Activation acceptée, redémarrage du service en cours.                                        |
| **Actif**                                        | Utilisé par le panneau.                                                                      |
| **Dernière révision connue comme fonctionnelle** | Révision précédente éprouvée, conservée pour la récupération et le retour en arrière manuel. |
| **Retour en arrière automatique**                | L’activation a échoué et la dernière révision connue comme fonctionnelle a été rétablie.     |

**Passer en automatique** rétablit la sélection automatique parmi les profils intégrés au prochain redémarrage contrôlé d’un panneau dont le profil était épinglé.

Ne supprimez pas une révision active ou la dernière révision connue comme fonctionnelle tant qu’il n’existe pas d’autre moyen de récupération valide.

<a id="updating-an-installed-profile"></a>

## Mettre à jour un profil installé

1. Incrémentez la version du profil lorsque les connaissances sur le matériel ou son comportement changent.
2. Avant d’enregistrer une mise à jour, comparez-la à la révision active et lisez le rapport de compatibilité. Dans Panel Assistant 1.1, enregistrer un profil partagé peut mettre à jour automatiquement les panneaux auxquels il est affecté.
3. Répétez les [étapes de test](/fr/reference/profiles/testing/#staged-test-sequence) pertinentes après toute modification, même mineure, de l’un des éléments suivants :
   - règles de correspondance, pilotes privilégiés ou chemins ;
   - variantes de micrologiciel, paquets, recettes ou artefacts de mise à jour.

ha-paneld vérifie à nouveau les profils installés après une mise à jour de l’application. Un profil ne peut pas devenir actif s’il nécessite une version plus récente de l’application, un pilote indisponible ou un schéma non pris en charge.
