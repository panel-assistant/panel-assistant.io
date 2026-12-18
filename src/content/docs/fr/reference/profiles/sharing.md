---
title: Partage et contribution de profils
description: Comment préparer, examiner et échanger un profil communautaire de panneau en toute sécurité, et ce dont un profil a besoin avant de pouvoir être fourni avec l’application du panneau.
sourceCommit: e132b3f499b292a1757d97d76675e840a7a25067
---

Les profils d’exécution permettent d’échanger la prise en charge des panneaux sans demander à chaque utilisateur de compiler ha-paneld. Cela ne fait pas de chaque fichier échangé un profil officiellement pris en charge. Facilitez l’expérimentation communautaire tout en rendant visibles la provenance, les éléments probants et le niveau de maturité.

## Profils communautaires et sélectionnés

Un **profil communautaire** est créé et échangé de manière indépendante, puis installé délibérément par un administrateur du panneau. Il peut utiliser l’intégralité du schéma public des profils et du catalogue des pilotes compilés, mais sa présence dans un ticket, un message de forum ou un dépôt tiers ne signifie pas que le projet en assure la prise en charge ou en cautionne la sécurité.

Un **profil fourni/sélectionné** est livré avec ha-paneld. Il est immuable dans l’application installée et respecte les normes du projet en matière de publication, de revue, de tests et de documentation. Les utilisateurs peuvent l’exporter ou en créer une version dérivée locale, mais les modifications locales ne modifient pas la source fournie.

Le passage d’un profil communautaire à un profil fourni relève d’une décision de contribution distincte. La popularité ou la validité du schéma ne suffisent pas ; la correspondance, les caractéristiques matérielles non détectables par sondage, les chemins nécessitant des privilèges, la couverture des micrologiciels et la dégradation sûre des fonctionnalités nécessitent tous des éléments probants pouvant être examinés.

## Métadonnées et provenance

Complétez les métadonnées du profil avant de le partager :

- identifiant stable du profil et version du contenu du profil ;
- famille/modèle du panneau sous une forme lisible par un humain ;
- auteur ou organisation assurant la maintenance ;
- source/page d’accueil où se trouvent les mises à jour et les éléments probants ;
- liens facultatifs vers des produits, des fournisseurs, des communautés ou des références, affichés avec le nom d’hôte de leur destination ;
- une licence autorisant la redistribution ;
- niveau de maturité tel que brouillon, expérimental ou vérifié ;
- modèles exacts, compilations Android et versions de micrologiciel testés ;
- variantes importantes non testées ;
- limitations, capacités réduites et notes de récupération ;
- citations de sources pour les caractéristiques matérielles qui ne peuvent pas être détectées par sondage à l’exécution.

Utilisez `draft` (brouillon) lorsque le fichier est principalement généré à partir de Generic ou d’éléments provenant du micrologiciel/de la documentation commerciale, `experimental` (expérimental) lorsqu’il a été activé sur du matériel mais que des commandes importantes ou des variantes du micrologiciel restent non vérifiées, et `verified` (vérifié) uniquement lorsque le comportement annoncé a été testé sur le matériel indiqué, avec des éléments probants concernant le retour à une version précédente/la récupération. Ces libellés décrivent les éléments probants, et non la confiance accordée à la signature du code.

Consignez les suppositions comme des limitations, et non comme des capacités avérées. Par exemple, une configuration du noyau contenant un pilote de capteur ne prouve pas que le capteur est installé, câblé, exposé par Android ou accessible à ha-paneld.

Les liens du profil sont des aides à la navigation, et non une configuration exécutable ou une approbation. Ils doivent utiliser HTTPS et ne sont ouverts que lorsque l’administrateur les sélectionne ; ha-paneld ne récupère aucune image distante, métadonnée, aucun script ni aucune mise à jour de profil à partir de ces URL. Utilisez `metadata.source` pour la page d’accueil canonique du profil et `metadata.links` pour des pages supplémentaires de produits, de fournisseurs, de Wikipédia, de dépôts ou de références techniques.

## Éléments à partager

Un ensemble utile de fichiers pour un profil communautaire se limite normalement aux éléments suivants :

1. la révision YAML exportée ;
2. un court README ou un message indiquant le matériel et le micrologiciel testés ;
3. des diagnostics passifs expurgés ;
4. les résultats des tests par étapes décrits dans [Tests et dépannage](/fr/reference/profiles/testing/) ;
5. des liens vers les sources des faits qui ne sont pas évidents ;
6. les étapes de récupération et les limitations connues.

N’intégrez pas d’APK, de bibliothèques natives, de scripts shell, de fichiers binaires de micrologiciel, d’informations d’authentification ou d’archives de diagnostic privées dans un profil. Si un nouveau pilote est nécessaire, contribuez-le à ha-paneld séparément ; le profil pourra l’exiger une fois son implémentation disponible dans une version publiée du cœur.

## Échange en toute sécurité

Examinez un profil comme une configuration ayant des conséquences sur le matériel :

- lisez les règles de correspondance et assurez-vous qu’elles identifient votre produit plutôt que seulement son SoC ;
- examinez chaque pilote et chaque exigence en matière de droits ;
- examinez les chemins du système de fichiers/des périphériques, les recommandations de paquets et les identifiants des artefacts de mise à jour gérés par le cœur ;
- vérifiez l’auteur/la source/la licence ainsi que l’empreinte du fichier obtenue auprès de l’éditeur ;
- prévisualisez et validez le profil sur le panneau cible, puis comparez-le à la révision active avant de l’enregistrer ou de l’affecter ;
- dans la page **Profil** de la version publiée 1.0, enregistrez localement et n’activez que la révision exacte examinée ;
- dans Panel Assistant 1.1, avec la version 1.1 de l’application du panneau, ouvrez **Tous les panneaux** → **Profils**, choisissez la cible sous **Vérifier sur**, puis sélectionnez **Vérifier**. **Enregistrer le profil** stocke le contenu dans la bibliothèque. Enregistrer une mise à jour d’un profil partagé peut mettre automatiquement à jour les panneaux affectés, y compris les panneaux hors ligne lorsqu’ils se reconnectent. Pour un premier essai sous surveillance sur place, utilisez un profil indépendant et affectez-le explicitement à un seul panneau ;
- conservez une révision connue comme fonctionnelle pour revenir en arrière. Vérifiez qu’une affectation gérée ou un profil par défaut autorisera la récupération souhaitée.

Une signature publiée séparément par l’auteur peut aider à établir l’origine, mais ha-paneld ne l’interprète pas comme une attribution de droits et elle ne permet de contourner ni la validation, ni les sondages des droits en temps réel, ni la confirmation d’activation. L’absence de signature ne signifie pas nécessairement un caractère malveillant, et la présence d’une signature ne signifie pas une adéquation à votre matériel exact.

## Confidentialité et suppression des données sensibles

Avant de joindre publiquement un profil ou un rapport de diagnostic, supprimez :

- les noms des panneaux, les identifiants des panneaux et les noms des pièces ;
- adresses IP, adresses MAC et adresses IPv6 routables à l’échelle mondiale ;
- SSID ou identifiants de connexion Wi-Fi ;
- noms d’hôte, noms d’utilisateur et mots de passe MQTT ;
- URL, jetons, état des entités et contenu des tableaux de bord Home Assistant ;
- données privées des paquets/applications ;
- numéros de série ou identifiants du fournisseur propres à un seul appareil, sauf s’ils sont strictement nécessaires et divulgués en connaissance de cause.

Le modèle et l’appareil indiqués par la compilation, la version Android, l’ABI, la version du produit du fournisseur et les chemins matériels à portée délimitée sont généralement les éléments utiles pour établir une correspondance. Examinez tout rapport généré avant de le publier, même si ses données sensibles ont été supprimées.

## Exigences pour une contribution fournie avec l’application

Une proposition visant à fournir un profil avec l’application devrait inclure tous les éléments d’un profil communautaire, ainsi que :

- un corpus de correspondance donnant la priorité aux correspondances exactes avant les correspondances larges, avec des jeux de données de test positifs et des cas proches mais non correspondants ;
- une couverture du schéma et des invariants de capacités entre profils ;
- des preuves pour chaque chemin nécessitant des privilèges, chaque artefact de mise à jour sélectionné géré par le cœur et chaque fait matériel impossible à vérifier par sondage ;
- une validation sur chaque famille de micrologiciels déclarée prise en charge, ou des variantes/limitations explicites lorsque la couverture est incomplète ;
- des tests sous supervision du matériel visible par l’utilisateur, ainsi que du retour à une version antérieure et du rétablissement après extinction de l’écran ;
- une page publique sur le matériel couvrant le SoC/ABI, l’affichage, les capteurs, les LED/relais/boutons/radios, les droits et la méthode de déploiement ;
- des mises à jour de l’index du matériel pris en charge et des deux listes des modèles de signalement concernant le matériel des panneaux ;
- des informations publiques sur l’obtention/archivage des micrologiciels lorsque leur redistribution est légalement autorisée, sans ajouter de fichiers binaires de micrologiciel au dépôt ;
- des notes de version précisant l’incidence sur la configuration et indiquant si les installations existantes nécessitent une intervention.

Le projet peut conserver un profil utile au stade communautaire ou expérimental tant qu’aucune preuve matérielle n’existe. Le comportement prudent de Generic est préférable à l’intégration de suppositions qui semblent certaines.

## Maintenance d’un profil partagé

Gardez les versions publiées immuables. Publiez une nouvelle version du contenu du profil pour toute modification et conservez les anciens fichiers/empreintes afin que les utilisateurs puissent reproduire une installation fonctionnelle. Décrivez bien en évidence les changements de correspondance, de pilotes, de droits et de valeurs par défaut ; les corrections limitées aux métadonnées devraient rester distinctes des révisions du comportement.

Testez avec la plus ancienne version de ha-paneld déclarée compatible et validez à nouveau après toute modification du schéma du cœur ou des pilotes. Si la maintenance s’arrête, indiquez-le dans les métadonnées de la source et réduisez la plage des micrologiciels testés plutôt que de laisser entendre que la compatibilité se poursuit.
