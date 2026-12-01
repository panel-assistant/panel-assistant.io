---
title: 'Recherche et interopérabilité'
description: 'Panel Assistant a pour but de prolonger l’utilisation de matériel encore opérationnel dans de bonnes conditions de sécurité et d’offrir aux fabricants une solution qui leur évite de développer eux-mêmes la prise en charge de Home Assistant.'
sourceCommit: cc85f9d0a3bdc5a3eda1ab6e10a6fd72766afdb6
---

Panel Assistant a pour but de prolonger l’utilisation de matériel encore opérationnel dans de bonnes conditions de sécurité et d’offrir aux fabricants une solution qui leur évite de développer eux-mêmes la prise en charge de Home Assistant.

De nombreux panneaux muraux sont vendus pour fonctionner avec le service d’un seul fabricant. Ils se retrouvent sans usage lorsque le service disparaît ou que le produit est abandonné. Le matériel fonctionne encore. Sans moyen de lui donner un nouvel usage, il finit en décharge. Panel Assistant permet à son propriétaire d’y faire fonctionner son propre tableau de bord Home Assistant.

À plus long terme, nous visons une solution universelle qui repose sur une seule intégration ouverte. Tout fabricant pourrait l’adopter pour rendre son panneau compatible avec Home Assistant sans avoir à écrire ni à maintenir son propre code. Le projet utilise des profils au format texte simple pour décrire chaque appareil et donner à son propriétaire un accès raisonnable au matériel qu’il a payé. Le code est ouvert, les profils sont lisibles et chaque propriétaire peut voir de quoi son panneau est capable.

**Nos principes de travail**

- **Intervenir sur son propre matériel.** Nous travaillons sur les appareils que l’opérateur possède ou qu’il est expressément autorisé à modifier. Ce travail ne sert pas à accéder aux appareils ou aux comptes d’autrui.
- **Respecter les choix du fabricant dans les limites des attentes de l’acheteur.** Nous suivons les décisions du fabricant en matière de sécurité. Lorsqu’une règle retire une fonctionnalité que l’utilisateur final a payée de bonne foi et qu’il pouvait raisonnablement s’attendre à utiliser, le propriétaire devrait pouvoir la rétablir sur le matériel qu’il possède. Le cas le plus clair est celui d’un produit abandonné par son fabricant.
- **La sécurité d’abord.** Dans ce projet, la sécurité prime sur l’ajout de fonctionnalités. Un appareil réaffecté doit gagner en sécurité. Nous cherchons à offrir une meilleure protection que les anciens micrologiciels en maintenant notre logiciel à jour et ouvert là où ces micrologiciels n’évoluent plus. L’application et l’intégration sont maintenues et reçoivent des correctifs. L’accès à chaque capteur susceptible de transmettre des informations personnelles ou sensibles hors de l’appareil est contrôlé afin qu’un profil n’accorde que les accès nécessaires au tableau de bord. Nous protégeons d’abord les microphones, qui présentent le risque le plus immédiat sur un panneau mural, puis les caméras. La même retenue s’applique à tout capteur susceptible de servir à exfiltrer des données permettant d’identifier une personne ou des données privées. À chaque version, nous nous fixons pour objectif de faire mieux que la situation existante.
- **Une documentation publique.** Nous publions nos méthodes, profils, résultats et limites. Nous ne gardons aucune technique secrète. Cette transparence permet aux propriétaires de faire un choix éclairé et aux fabricants comme à la communauté d’examiner notre travail.
- **Réserver le projet aux usages constructifs.** Le projet est destiné à l’interopérabilité dans un cadre légal, à la réparation, à la préservation et à l’éducation. Il ne sert ni à obtenir un accès non autorisé, ni à contourner les protections d’un matériel qui ne vous appartient pas, ni à distribuer des clés ou des identifiants d’accès de fabricants.

Panel Assistant est un projet open source sous licence Apache 2.0. Les contributions sont les bienvenues.
