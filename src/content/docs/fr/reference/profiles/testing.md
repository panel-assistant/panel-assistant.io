---
title: Tests et dépannage des profils
description: Comment tester un profil de panneau sur du matériel réel, quels éléments consigner et comment rétablir le fonctionnement du panneau en cas de problème.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Testez le profil par étapes, sur un panneau que vous pouvez voir et toucher. La validation vérifie uniquement que le fichier peut être lu en toute sécurité, pas qu’il décrit correctement votre panneau.

<a id="before-activation"></a>

## Avant l’activation

Lors des tests de profil, ne redémarrez pas un panneau distant, n’y désinstallez rien et ne le flashez pas. Après un redémarrage, un panneau verrouillé par un code PIN risque de ne pas démarrer ha-paneld tant que personne ne l’a déverrouillé.

1. Ouvrez les commandes de gestion des profils correspondant à votre version :
   - **Application du panneau 1.0 :** la page **Profil** du panneau.
   - **Panel Assistant 1.1 avec la version 1.1 de l’application du panneau :** **Tous les panneaux** → **Profils**. Choisissez le panneau sous **Outils du panneau**, puis ouvrez **Récupération**.
2. Vérifiez que le profil actuel fonctionne et identifiez le profil auquel vous pouvez revenir.
3. Conservez des copies exactes du YAML de la révision active et de la nouvelle révision.
4. Vérifiez que vous pouvez ouvrir la [page locale du panneau](/fr/home-assistant/connect-a-panel/#open-the-status-page) et qu’un tableau de bord normal est configuré.

<a id="staged-test-sequence"></a>

## Séquence de tests par étapes

<a id="stage-1-identity-and-matching-only"></a>

### Étape 1 — Identité et correspondance uniquement

1. Commencez par les métadonnées, les exigences et les [règles de correspondance](/fr/reference/profiles/format/#match-rules) exactes. Laissez de côté le matériel facultatif.
2. Vérifiez le YAML sans l’activer.
   - **1.0 :** importez-le et validez-le.
   - **1.1 :** choisissez le panneau sous **Vérifier sur**, puis sélectionnez **Vérifier**.
3. Vérifiez que votre panneau correspond aux règles et que les panneaux similaires n’y correspondent pas, notamment ceux qui partagent un modèle de référence Rockchip. Attribuez une priorité de branche plus faible à tout groupe de repli à portée étendue et vérifiez que la règle exacte d’un autre produit l’emporte sur ce groupe.
4. Enregistrez le profil, puis utilisez-le.
   - **1.0 :** enregistrez une révision locale inactive, puis activez-la.
   - **1.1 :** enregistrez un profil indépendant, puis affectez-le au panneau de test. Enregistrer les modifications d’un profil partagé peut mettre à jour tous les panneaux qui le suivent.
5. Vérifiez que la révision attendue est active et que les fonctions de base fonctionnent toujours.
6. Vérifiez que vous pouvez revenir au profil précédent.
   - **1.0 :** utilisez **Retour arrière**.
   - **1.1 :** repérez le panneau sous **Vos panneaux** et choisissez son profil précédent ou **Automatique**.

En version 1.1, **Revenir au dernier profil fonctionnel** est indisponible tant qu’un profil est affecté au panneau ou au type de panneau. Suivez plutôt le point 6.

<a id="stage-2-standard-android-capabilities"></a>

### Étape 2 — Capacités Android standard

Renseignez les caractéristiques de l’écran et des capteurs, puis ajoutez les fonctions Android courantes. Vérifiez la luminosité, l’audio, la navigation, le tableau de bord, les capteurs de luminosité et de proximité, ainsi que le rapport sur les capacités.

<a id="stage-3-passive-candidates-and-read-only-evidence"></a>

### Étape 3 — Candidats passifs et indices en lecture seule

Ajoutez les chemins candidats ou les variantes de micrologiciel que les diagnostics passifs permettent d’étayer. Comparez les résultats déclarés et ceux observés à l’exécution. La présence d’un nom dans le micrologiciel ne suffit pas. Le panneau doit exposer l’élément correspondant et en autoriser l’utilisation.

<a id="stage-4-one-user-visible-hardware-control-at-a-time"></a>

### Étape 4 — Une seule commande matérielle visible par l’utilisateur à la fois

Testez une seule LED, un seul bouton, un seul relais ou une seule commande d’écran par révision. Conservez un moyen de récupération indépendant de la nouvelle commande.

- **Extinction de l’écran :** vérifiez d’abord que le toucher ou l’appui sur un bouton physique réveille le panneau. Le réveil depuis Home Assistant ou par détection de proximité ne suffit pas.
- **Boutons et autres entrées :** vérifiez le nœud d’événements, le type, le code et le comportement à l’appui et au relâchement. Vérifiez si la capture exclusive de l’entrée bloque une action Android essentielle. Ne capturez jamais une entrée d’alimentation ou de navigation en vous fondant uniquement sur son numéro d’événement.
- **Relais et matériel raccordé au secteur :** restez près du panneau et utilisez une charge d’essai électriquement sûre. Vérifiez la mise hors tension aussi bien que la mise sous tension. Ne déduisez jamais la présence d’un relais de la seule existence de nœuds sysfs.

<a id="stage-5-authority-dependent-behaviour"></a>

### Étape 5 — Comportement selon les privilèges disponibles

Ne testez une voie d’accès via root ou un auxiliaire qu’une fois toutes les étapes précédentes réussies. Vérifiez que cette voie est disponible. Testez ensuite les cas suivants : auxiliaire absent, accès via `su` refusé, nœud inaccessible et valeur relue mal formée. Dans chaque cas, l’échec doit être sans danger.

<a id="stage-6-restart-upgrade-and-recovery"></a>

### Étape 6 — Redémarrage, mise à niveau et récupération

1. Redémarrez ha-paneld en passant au profil précédent, puis en revenant au profil testé. Ne redémarrez le panneau que si vous êtes à côté et que l’opération est par ailleurs sans danger.
2. Vérifiez que la révision sélectionnée est de nouveau active, que toute perte de privilèges est signalée et que la page locale du panneau reste accessible si un pilote ne parvient pas à détecter le matériel.
3. Vérifiez qu’un changement de capacités ajoute les nouvelles entités Home Assistant et supprime les anciennes.

<a id="what-to-record"></a>

## Éléments à consigner

Les diagnostics à l’adresse `http://<panel-ip>:8888/diag` indiquent l’identité, les versions et les capacités du panneau.

- fabricant et modèle du panneau, et chaîne exacte de version du produit Android ;
- ID du profil, version, révision et empreinte du contenu ;
- version de ha-paneld ;
- version d’Android et ABI ;
- voie d’accès réellement disponible : Android standard, auxiliaire, `su` du fabricant ou autre voie déclarée ;
- observations de diagnostic qui étayent le choix du pilote ;
- résultat physique observé et résultat de la récupération ;
- versions du micrologiciel testées et versions importantes qui n’ont pas été testées ;
- toute capacité absente, refusée ou dégradée.

Ne publiez pas les adresses ni les ID des panneaux, les détails du Wi-Fi ou les identifiants MQTT. Omettez les URL de Home Assistant, les jetons, le contenu des tableaux de bord et les données privées des applications.

<a id="troubleshooting"></a>

## Dépannage

<a id="the-panel-is-dark-or-unresponsive"></a>

### L’écran du panneau est noir ou le panneau ne répond plus

Interrompez les tests. Depuis un autre appareil, revenez au dernier profil connu comme fonctionnel en suivant le point 6 de l’[étape 1](#stage-1-identity-and-matching-only). Si vous n’y parvenez pas ou si l’écran reste noir, suivez le guide [Récupérer un panneau bloqué](/fr/hardware/guides/rescue-a-stuck-panel/) pour rétablir la luminosité ou le rétroéclairage.

Ne conservez pas un profil susceptible de laisser l’écran noir sans possibilité de le réveiller directement sur le panneau.

<a id="the-yaml-will-not-import"></a>

### Impossible d’importer le YAML

Repérez le champ d’après son chemin et les numéros de ligne et de colonne indiqués dans l’erreur. Recherchez les clés en double, les erreurs d’indentation, les champs inconnus, les valeurs de type incorrect, les pilotes ou options non pris en charge ou l’utilisation d’un schéma plus récent. Vérifiez les champs dans la [référence du format](/fr/reference/profiles/format/).

<a id="validation-says-the-profile-needs-a-newer-core-or-missing-driver"></a>

### La validation signale qu’il faut un cœur plus récent ou qu’un pilote requis est absent

Passez à une version compatible de ha-paneld ou retirez du profil les éléments inutiles. Installer un auxiliaire ou accorder l’accès root ne peut pas ajouter un pilote manquant.

<a id="the-profile-does-not-match"></a>

### Le profil ne correspond pas

Comparez précisément l’[empreinte du brouillon](/fr/reference/profiles/#starting-from-generic) à la règle, y compris la ponctuation utilisée par le fabricant et le format de version du produit. Corrigez la règle ciblée plutôt que d’ajouter un alias de puce trop général. En cas d’égalité entre deux profils intégrés, le panneau utilise Generic. Corrigez l’ordre des règles pour que les correspondances exactes passent avant les replis.

Le panneau ne choisit jamais un profil local ou communautaire en fonction de sa priorité de correspondance. Sur un panneau autonome, activez-le vous-même. Un panneau géré suit le profil qui lui est affecté ou le profil partagé par défaut qui s’applique à lui.

<a id="the-profile-validates-but-a-capability-is-unavailable"></a>

### Le profil est valide, mais une capacité reste indisponible

Consultez la carte **Capacités** sur la [page d’état](/fr/home-assistant/connect-a-panel/#open-the-status-page). Le nœud peut être absent du micrologiciel, les mécanismes de sécurité d’Android (SELinux) peuvent refuser l’accès à l’application ou une voie privilégiée peut être indisponible. Votre modèle peut être dépourvu du matériel concerné.

<a id="activation-returns-pending-and-the-page-disconnects"></a>

### L’activation passe en attente et la page se déconnecte

Une brève déconnexion est normale pendant le redémarrage de l’application. Reconnectez-vous et vérifiez si le nouveau profil est actif ou en attente, ou si le profil précédent a été rétabli automatiquement. En version 1.1, vérifiez la version que le panneau signale comme active. Le simple enregistrement d’une affectation ne confirme pas l’activation.

<a id="the-candidate-auto-rolled-back"></a>

### Le profil candidat a fait l’objet d’un retour arrière automatique

1. Gardez active la dernière révision connue comme fonctionnelle. En version 1.1, vérifiez si une affectation ou un profil partagé par défaut peut prendre le pas sur la récupération ou la bloquer.
2. Exportez ou conservez le profil dont l’activation a échoué et consultez ses diagnostics d’activation. Ne réactivez pas le même fichier à répétition.
3. Limitez la modification à une seule capacité, vérifiez ses exigences et les privilèges nécessaires, puis testez-la dans une nouvelle révision.

<a id="a-save-preview-or-activation-is-stale"></a>

### L’aperçu d’enregistrement ou l’activation est obsolète

- **1.0, enregistrement :** validez de nouveau le YAML sans le modifier, puis réessayez **Enregistrer la révision**.
- **1.0, activation :** actualisez le catalogue, refaites la comparaison, puis activez la révision exacte que vous avez examinée.
- **1.1 :** si quelqu’un d’autre a modifié le profil partagé, rechargez-le et refaites la comparaison. Pour conserver votre propre brouillon, utilisez plutôt **Modifier une copie**.

<a id="the-local-profile-catalogue-is-full"></a>

### Le catalogue de profils locaux est plein

En version 1.0, exportez les révisions dont vous avez encore besoin, puis supprimez les anciennes révisions locales inactives sur la page **Profil**. Les révisions actives, celles en attente et les dernières révisions connues comme fonctionnelles ne peuvent pas être supprimées.

La version 1.1 de l’application du panneau supprime les anciennes révisions importées d’un profil dès qu’une révision plus récente provenant de Panel Assistant est active. Elle conserve celles dont elle a besoin pour la récupération. **Supprimer cette version…** supprime uniquement la copie de Home Assistant.

<a id="home-assistant-still-shows-a-removed-entity"></a>

### Home Assistant affiche encore une entité supprimée

Attendez que le panneau se reconnecte avant de supprimer des entités manuellement.
