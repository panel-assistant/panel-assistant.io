---
title: Partager et proposer des profils
description: Comment partager un profil de panneau, le vérifier avant de l’utiliser et le proposer pour l’application du panneau.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="share-your-profile"></a>

## Partager votre profil

1. Récupérez le texte YAML complet de la version que vous partagez :
   - Dans la version 1.0, utilisez **Exporter** sur la page **Profil**.
   - Dans Panel Assistant 1.1, ouvrez le profil sous **Tous les panneaux** → **Profils** et copiez tout le texte.
2. [Complétez les métadonnées](#metadata-to-fill-in).
3. Rédigez un court README ou un message indiquant le matériel et le micrologiciel testés.
4. Ajoutez les [résultats de vos tests par étapes](/fr/reference/profiles/testing/) et les diagnostics passifs expurgés des données sensibles. Consultez les [éléments à consigner](/fr/reference/profiles/testing/#what-to-record).
5. [Supprimez les données privées](#privacy-and-redaction) de chaque fichier avant de le publier.

N’intégrez pas d’APK, de bibliothèques natives, de scripts shell, de fichiers binaires de micrologiciel, d’informations d’authentification ou d’archives de diagnostic privées dans un profil. Proposez tout nouveau pilote séparément pour ha-paneld, l’application du panneau. Un profil pourra l’exiger dès qu’une version publiée l’inclura.

<a id="privacy-and-redaction"></a>

## Confidentialité et suppression des données sensibles

Supprimez :

- les noms et identifiants des panneaux et les noms des pièces ;
- les adresses IP, y compris les adresses IPv6 publiques, et les adresses MAC ;
- les SSID ou identifiants de connexion Wi-Fi ;
- les noms d’hôte, noms d’utilisateur et mots de passe MQTT ;
- les URL, jetons, états des entités et contenus des tableaux de bord Home Assistant ;
- les données privées des paquets ou des applications ;
- les numéros de série ou identifiants du fournisseur propres à un seul appareil, sauf s’ils sont strictement nécessaires et divulgués en connaissance de cause.

Conservez le modèle et l’appareil indiqués par la compilation, la version d’Android, l’ABI, la version du produit indiquée par le fournisseur et les chemins matériels. Ces éléments aident généralement à établir une correspondance. Examinez tout rapport avant de le publier, même si ses données sensibles ont été supprimées.

<a id="check-a-profile-before-you-use-it"></a>

## Vérifier un profil avant de l’utiliser

Le simple fait qu’une personne ait publié un profil ne signifie pas que le projet le prend en charge ou l’approuve. Une signature ne garantit pas que le profil convient à votre panneau. Un niveau de maturité comme `verified` indique les preuves issues des tests. Il ne constitue pas une signature de confiance.

1. Vérifiez que les [règles de correspondance](/fr/reference/profiles/format/#match) identifient votre produit et pas seulement sa puce (SoC).
2. Examinez les [pilotes](/fr/reference/profiles/format/#capabilities-and-compiled-drivers), les droits requis, les chemins du système de fichiers et des périphériques, les recommandations de paquets et les identifiants des artefacts de mise à jour gérés par le cœur.
3. Vérifiez l’auteur, la source, la licence et l’empreinte du fichier fournie par l’éditeur.
4. Conservez une révision dont vous savez qu’elle fonctionne et assurez-vous qu’une affectation gérée ou un profil par défaut vous permettra d’y revenir.
5. Prévisualisez et validez le profil sur le panneau cible, puis comparez-le à la révision active.
6. Enregistrez et utilisez le profil comme indiqué ci-dessous. Pour le premier essai, assurez-vous que quelqu’un est présent devant le panneau.

La [procédure pour les profils communautaires](/fr/reference/profiles/community/#trying-a-community-profile-safely) explique comment charger le fichier et revenir en arrière.

**Dans la version 1.0 :** sur la page **Profil**, enregistrez le profil localement et n’activez que la révision exacte que vous avez examinée.

**Dans Panel Assistant 1.1, avec la version 1.1 de l’application du panneau :**

1. Ouvrez **Tous les panneaux** → **Profils**, choisissez la cible sous **Vérifier sur**, puis sélectionnez **Vérifier**.
2. Pour un premier essai, utilisez **Nouveau profil** ou **Modifier une copie**. Enregistrer une mise à jour d’un profil partagé peut mettre automatiquement à jour les panneaux auxquels il est affecté, y compris les panneaux hors ligne lorsqu’ils se reconnectent.
3. Sélectionnez **Enregistrer le profil**, puis affectez le profil à ce seul panneau.

<a id="metadata-to-fill-in"></a>

## Métadonnées à compléter

- identifiant stable du profil et version du contenu du profil ;
- famille et modèle du panneau en termes simples ;
- auteur ou organisation assurant la maintenance ;
- `metadata.source` : page d’accueil du profil ;
- `metadata.links` : liens facultatifs vers des pages de produits, de fournisseurs, de communautés ou de référence ;
- licence autorisant la redistribution ;
- niveau de maturité selon le tableau ci-dessous ;
- modèles exacts, compilations Android et versions de micrologiciel testés, ainsi que les variantes importantes non testées ;
- limitations, capacités réduites et notes de récupération ;
- sources des informations sur le matériel qui ne sont pas évidentes ou ne peuvent pas être vérifiées à l’exécution.

Les liens doivent utiliser HTTPS. La [référence du format](/fr/reference/profiles/format/#metadata-and-requires) indique les champs exacts.

| Maturité       | Quand utiliser ce niveau                                                                                                                                                     |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `draft`        | Le fichier provient principalement de [Generic](/fr/reference/profiles/#starting-from-generic) ou d’informations tirées du micrologiciel ou de la documentation commerciale. |
| `experimental` | Le profil a été exécuté sur du matériel, mais des commandes importantes ou des variantes du micrologiciel restent à vérifier.                                                |
| `verified`     | Le comportement annoncé a été testé sur le matériel indiqué, avec des preuves du retour à une version précédente et de la récupération.                                      |

Consignez toute supposition comme une limitation, jamais comme une capacité.

<a id="propose-a-profile-for-the-panel-app"></a>

## Proposer un profil pour l’application du panneau

Un profil fourni avec ha-paneld ne peut pas être modifié dans l’application installée. La popularité du profil ou la validité du fichier ne suffisent pas. Incluez tout ce que vous fourniriez pour [partager votre profil](#share-your-profile), ainsi que :

- un corpus de tests donnant la priorité aux correspondances exactes sur les correspondances larges, avec des cas positifs et des cas proches mais non correspondants ;
- des tests couvrant le schéma et les invariants de capacités entre profils ;
- des preuves pour chaque chemin nécessitant des privilèges, chaque artefact de mise à jour sélectionné géré par le cœur et chaque caractéristique matérielle que l’application ne peut pas détecter ;
- des preuves que le profil passe en mode dégradé en toute sécurité ;
- une validation sur chaque famille de micrologiciels déclarée compatible ou, si la couverture est incomplète, une indication explicite des variantes ou des limitations ;
- des tests supervisés sur place pour vérifier le matériel visible par l’utilisateur, le retour à une version précédente et l’absence de tout écran vide ;
- une page publique sur le matériel décrivant le SoC et l’ABI, l’affichage, les capteurs, les LED, les relais, les boutons, les radios, les droits et la méthode de déploiement ;
- des mises à jour de l’index du matériel pris en charge et des deux listes des modèles de signalement concernant le matériel des panneaux ;
- des informations sur le téléchargement public ou les archives des micrologiciels dont la redistribution est légalement autorisée, sans inclure de fichiers binaires de micrologiciel ;
- des notes de version précisant l’incidence sur la configuration et les éventuelles interventions nécessaires sur les installations existantes.

Un profil peut rester au niveau de maturité `draft` ou `experimental` tant qu’aucune preuve issue de tests sur du matériel physique n’est disponible.

<a id="maintain-a-shared-profile"></a>

## Maintenance d’un profil partagé

- Publiez chaque modification sous une [nouvelle version du contenu](/fr/reference/profiles/format/#identity-and-versions). Ne modifiez jamais une version publiée.
- Conservez les anciens fichiers et leurs empreintes.
- Mettez en évidence les changements de règles de correspondance, de pilotes, de droits et de valeurs par défaut. Distinguez les corrections limitées aux métadonnées des changements de comportement.
- Testez le profil avec la plus ancienne version de ha-paneld déclarée compatible, puis à nouveau après toute modification du schéma du cœur ou des pilotes.
- Si vous cessez d’assurer la maintenance du profil, indiquez-le dans les métadonnées de la source et réduisez la plage des versions de micrologiciel testées.
