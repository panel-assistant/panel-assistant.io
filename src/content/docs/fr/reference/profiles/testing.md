---
title: Tests et dépannage des profils
description: Les étapes pour vérifier un profil de panneau sur du matériel réel, les éléments à consigner et la marche à suivre si un profil candidat fonctionne mal.
---

Un fichier YAML valide ne suffit pas à établir qu’un profil matériel fonctionne. La validation vérifie que ha-paneld peut interpréter la structure du document en toute sécurité. Les tests par étapes permettent de déterminer si les caractéristiques déclarées et les pilotes sélectionnés correspondent au panneau physique.

## Avant l’activation

Si le profil candidat touche à l’alimentation de l’écran, à la capture des entrées, aux LEDs, aux relais, aux lanceurs, aux paquets ou à du matériel dont l’accès exige des privilèges, assurez-vous qu’une personne sur place peut voir et toucher le panneau. Ne redémarrez pas un panneau à distance, n’y désinstallez rien et n’y flashez rien dans le cadre des tests de profil. Ne redémarrez pas à distance un panneau verrouillé par un code PIN car le chiffrement Android basé sur les fichiers peut empêcher ha-paneld de démarrer avant le déverrouillage.

Avant de préparer une modification, vérifiez que la révision active fonctionne correctement et confirmez la cible de récupération. Dans la version publiée 1.0 de l’application du panneau, utilisez la page autonome **Profil**. Dans Panel Assistant 1.1, avec la version 1.1 de l’application du panneau, ouvrez **Tous les panneaux** → **Profils**, choisissez le panneau sous **Outils du panneau**, puis ouvrez **Récupération**. Exportez ou conservez le YAML exact de la révision active et de la nouvelle révision candidate. Avant de tester le comportement de l’écran, vérifiez que l’interface de gestion locale du panneau reste accessible et qu’un tableau de bord normal est configuré.

## Séquence de tests par étapes

### Étape 1 — Identité et correspondance uniquement

Commencez par les métadonnées, les exigences et les règles de correspondance exactes. Laissez de côté le matériel facultatif. Sur la page **Profil** en version 1.0, importez et validez le profil sans l’activer. Dans l’éditeur de Panel Assistant 1.1, choisissez la cible sous **Vérifier sur**, puis sélectionnez **Vérifier** pour valider et comparer le YAML non enregistré sur ce panneau. Vérifiez que l’empreinte visée correspond et que les empreintes voisines ne correspondent pas, notamment celles de panneaux partageant un modèle de référence Rockchip. Lorsqu’un profil prévoit aussi un repli large, attribuez à ce groupe une priorité de branche plus faible et testez un conflit entre profils où la règle exacte d’un autre produit doit l’emporter.

Activez d’abord cette révision minimale. En version 1.0, enregistrez une révision locale inactive avant de l’activer. Dans la procédure de gestion des profils de Panel Assistant 1.1, enregistrez un profil indépendant avant de l’affecter au panneau de test. Enregistrer des modifications d’un profil partagé peut mettre à jour les panneaux qui le suivent. Vérifiez que le service redémarre, que la révision attendue est bien active, que les capacités sûres du profil Generic fonctionnent toujours et que le retour arrière rétablit la révision précédente. Vérifiez l’affectation centrale ou le profil par défaut qui s’applique avant de compter sur le maintien de la révision rétablie sur un panneau géré.

### Étape 2 — Capacités Android standard

Renseignez les caractéristiques de l’écran et des capteurs, puis ajoutez les mécanismes Android courants. Vérifiez la luminosité, l’audio, la navigation, le rendu du tableau de bord, les capteurs de luminosité et de proximité exposés par Android, ainsi que le rapport sur les capacités. Le profil doit continuer à fonctionner correctement avec des capacités réduites si Android n’expose pas un capteur facultatif.

### Étape 3 — Mécanismes candidats passifs et preuves en lecture seule

Ajoutez les chemins candidats ou les variantes de micrologiciel que les diagnostics passifs permettent d’étayer. Dans les diagnostics, vérifiez le résultat de la comparaison entre la déclaration et l’observation à l’exécution. La présence d’un pilote compilé ou d’un nom de nœud dans le micrologiciel ne suffit pas. Le panneau cible doit exposer l’interface utilisée à l’exécution et en autoriser l’accès.

### Étape 4 — Une seule commande matérielle observable à la fois

Testez un seul mécanisme de LED, de bouton, de relais ou d’écran par révision. Assurez-vous de pouvoir observer le résultat physique et de disposer d’une voie de récupération indépendante de la nouvelle commande. Si le mécanisme candidat éteint l’écran, vérifiez sur place qu’une action locale, comme le toucher ou l’appui sur un bouton physique, réveille le panneau avant de compter sur Home Assistant ou sur la proximité. ha-paneld ne doit jamais laisser le panneau avec l’écran noir et sans réaction.

Pour les périphériques d’entrée, vérifiez le nœud d’événements, le type, le code, le comportement à l’appui et au relâchement, et si la capture exclusive empêche une action Android essentielle. Ne capturez pas une entrée d’alimentation ou de navigation au seul motif que son numéro d’événement semble plausible.

Pour les relais et le matériel raccordé au secteur, utilisez une charge d’essai électriquement sûre, sous surveillance, et vérifiez la mise hors tension aussi bien que la mise sous tension. Ne déduisez jamais la présence d’un relais physique de la seule existence de nœuds sysfs fantômes.

### Étape 5 — Comportement selon les privilèges disponibles

Attendez que la voie standard fonctionne correctement avant de tester une voie privilégiée déclarée. Vérifiez les privilèges réellement disponibles indépendamment de ce que déclare le profil.

Un pilote qui s’appuie sur root ou sur l’auxiliaire doit rester limité à l’opération compilée et aux paramètres validés. Testez les cas d’échec courants suivants : auxiliaire absent, accès via `su` refusé, nœud inaccessible et valeur relue mal formée.

### Étape 6 — Redémarrage, mise à niveau et récupération

Redémarrez ha-paneld via la procédure d’activation du profil. Ne testez ensuite le redémarrage normal de l’appareil que sous surveillance sur place et si l’opération est par ailleurs sans danger. Vérifiez que la révision sélectionnée est de nouveau active, que toute perte de privilèges est signalée et que l’interface de gestion reste accessible en cas d’échec d’une sonde de pilote.

Affichez l’aperçu d’un profil candidat délibérément invalide ou incompatible et vérifiez qu’il ne peut pas être activé via la procédure habituelle. En version 1.0, l’aperçu de validation du panneau doit réussir avant d’utiliser **Enregistrer la révision**. Dans l’éditeur de Panel Assistant 1.1, utilisez **Vérifier** sur la cible avant d’enregistrer ou d’affecter le profil. Dans un environnement de développement prévu pour ce test, testez aussi le cas d’une révision déjà installée qui devient incompatible après une mise à niveau du cœur et vérifiez le retour automatique à la dernière révision connue comme fonctionnelle. Vérifiez qu’un changement de capacités supprime les entités obsolètes de ce panneau précédemment découvertes par Home Assistant et ajoute les nouvelles.

## Éléments à consigner

Pour chaque capacité testée, il est utile de consigner les éléments suivants :

- fabricant et modèle du panneau, et chaîne exacte de version du produit Android ;
- ID du profil, version, révision et empreinte du contenu ;
- version de ha-paneld ;
- version d’Android et ABI ;
- voie réellement utilisable : Android standard, auxiliaire, `su` du fabricant ou autre voie explicitement déclarée ;
- observations de diagnostic passif qui étayent le choix du pilote ;
- résultat physique observé et résultat de la récupération ;
- versions du micrologiciel testées et versions importantes qui n’ont pas été testées ;
- toute capacité absente, refusée ou dégradée.

Ne publiez pas les adresses ni les ID des panneaux, les détails du Wi-Fi, les identifiants MQTT, les URLs ou jetons de Home Assistant, le contenu des tableaux de bord ni les données privées des paquets ou applications.

## Dépannage

### Impossible d’importer le YAML

Repérez le champ d’après son chemin et les numéros de ligne et de colonne indiqués dans l’erreur. Les causes fréquentes sont les clés en double, une erreur d’indentation, un champ inconnu, une valeur scalaire du mauvais type, une valeur d’énumération ou un ID de pilote non pris en charge, ou un document écrit pour un schéma plus récent. Ne déplacez pas un champ inconnu dans une autre section pour contourner l’erreur. Validez le document d’après le schéma et le catalogue de pilotes du panneau cible.

### La validation signale qu’il faut un cœur plus récent ou qu’un pilote requis est absent

La version installée de ha-paneld ne peut pas interpréter le comportement demandé en toute sécurité. Passez à une version compatible de ha-paneld ou modifiez le profil pour qu’il n’utilise que les mécanismes dont il a réellement besoin. Installer un auxiliaire ou accorder l’accès root ne peut pas ajouter un pilote qui n’a pas été compilé dans l’application.

### Le profil ne correspond pas

Comparez précisément l’empreinte du brouillon à la règle, y compris la ponctuation utilisée par le fabricant et le format de version du produit. Corrigez de préférence une règle ciblée avant d’envisager un alias de SoC à portée large. En cas d’égalité entre profils intégrés, le panneau se replie par sécurité sur Generic. Corrigez les éléments de reconnaissance et définissez un ordre de branches explicite où les règles exactes passent avant les replis, sans augmenter les priorités à l’aveugle. Une révision locale ou communautaire exige toujours une sélection explicite, quelle que soit sa priorité de correspondance.

### Le profil est valide, mais une capacité reste indisponible

La validation confirme la déclaration et les paramètres. Vérifiez le résultat de la sonde à l’exécution et les privilèges disponibles pour savoir si le matériel est utilisable. Le nœud peut être absent sur ce micrologiciel, SELinux peut refuser l’accès à l’application, une voie privilégiée déclarée peut être indisponible, ou le modèle commercialisé peut être dépourvu d’un composant présent sur une référence voisine.

### L’activation passe en attente et la page se déconnecte

Une déconnexion temporaire est normale pendant le redémarrage du service. La page **Profil** de la version publiée 1.0 interroge régulièrement le service pour vérifier son état et consulter le catalogue. Reconnectez-vous au même panneau et vérifiez si le profil candidat est devenu actif, est resté brièvement en attente ou a fait l’objet d’un retour arrière automatique. Dans l’éditeur de Panel Assistant 1.1, vérifiez la révision que le panneau signale comme active après sa reconnexion. Le simple enregistrement d’une affectation ne confirme pas l’activation.

### Le profil candidat a fait l’objet d’un retour arrière automatique

Conservez la dernière révision connue comme fonctionnelle en tant que révision active. Sur un panneau géré de façon centralisée, vérifiez si une affectation ou un profil partagé par défaut peut prendre le pas sur la récupération ou empêcher une action de récupération. Exportez ou conservez le profil candidat dont l’activation a échoué et examinez les diagnostics d’activation avant de le modifier pour en faire une nouvelle révision. Ne réactivez pas à répétition le même contenu à l’octet près. Limitez la modification à une seule capacité, vérifiez les exigences et les privilèges disponibles, puis reprenez les tests.

### L’aperçu d’enregistrement ou l’activation est obsolète

Sur la page **Profil** en version 1.0, si l’aperçu est obsolète, validez de nouveau le YAML sans le modifier, puis réessayez **Enregistrer la révision**. L’enregistrement sur le panneau utilise un jeton à usage unique qui expire rapidement et qui est lié aux octets exacts du YAML. Si l’activation signale une révision obsolète du catalogue, actualisez le catalogue, refaites la comparaison et retentez l’activation de la révision exacte examinée. Dans l’éditeur de Panel Assistant 1.1, si quelqu’un d’autre a enregistré une nouvelle révision du profil partagé, rechargez-le et refaites la comparaison, ou utilisez **Modifier une copie** pour conserver votre brouillon indépendamment du profil partagé.

### Le catalogue de profils locaux est plein

Exportez les révisions dont vous avez encore besoin, puis supprimez les anciennes révisions locales inactives devenues inutiles. Le catalogue limite délibérément le nombre total de révisions, le nombre de révisions par ID de profil et la taille cumulée des fichiers YAML en octets. Les révisions actives, les révisions en attente et les dernières révisions connues comme fonctionnelles sont protégées contre la suppression. Activez et vérifiez une révision de remplacement avant de retirer une cible de retour arrière protégée.

### Home Assistant affiche encore une entité supprimée

Laissez l’application du panneau se reconnecter après son redémarrage pour que le nettoyage soit transmis à Home Assistant. Tant que le panneau est hors ligne, Home Assistant ne reçoit pas le nettoyage. Vérifiez que le panneau est connecté avant de supprimer des entités manuellement.

### L’écran du panneau est noir ou le panneau ne répond plus

Utilisez immédiatement la voie de récupération locale prévue et interrompez les essais de profils. Rétablissez la luminosité ou le rétroéclairage, ainsi que la dernière révision du profil connue comme fonctionnelle. Écartez tout profil candidat susceptible de laisser l’écran noir sans possibilité de le réveiller, même si le réveil à distance via Home Assistant fonctionne en temps normal.
