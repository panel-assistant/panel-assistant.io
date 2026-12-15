---
title: Profils de panneau communautaires
description: Profils communautaires de panneaux non intégrés à l’application, importation sûre et activation d’une caméra non déclarée par un profil.
sidebar:
  label: Vue d’ensemble
  order: 0
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Ce catalogue regroupe des profils communautaires non intégrés à ha-paneld. La présence d’un profil ici ne signifie pas que ha-paneld fonctionne sur le matériel commercial nommé tel qu’il est vendu. Chaque profil peut décrire un reflashage particulier, une modification du micrologiciel ou une seule installation signalée plutôt que le logiciel d’origine du fabricant.

Les profils communautaires ne participent pas à la sélection automatique des profils intégrés à l’application du panneau. Téléchargez le fichier YAML individuel, puis examinez sa source, les micrologiciels testés et ses limites. Suivez les étapes correspondant à votre version.

Avant d’enregistrer, vérifiez que le contrôle ou l’aperçu indique que toutes les conditions d’un groupe de correspondance complet concordent avec les caractéristiques immuables du panneau. Un nom correspondant ne suffit pas. L’activation sur le panneau vérifie strictement cette identité et refuse les captures exclusives dangereuses de l’écran tactile, mais ne vérifie pas d’avance chaque voie d’accès privilégiée. Après le redémarrage contrôlé, les pilotes propres à chaque capacité sondent leurs interfaces et leurs droits à l’initialisation ou à l’utilisation. Les capacités indisponibles le restent. L’état de santé au démarrage détermine si la révision candidate reste active ou si le panneau revient à la précédente. La réussite de la vérification, de l’importation ou de l’activation ne prouve pas que toutes les capacités déclarées fonctionnent.

## Essayer un profil communautaire en sécurité

**Version publiée 1.0 de l’application du panneau**

1. Ouvrez la page de l’appareil du panneau dans Home Assistant, sélectionnez **Visiter**, puis ouvrez **Profil**. Exportez la révision active et faites une sauvegarde complète à jour du panneau. En connexion directe, utilisez le port HTTP indiqué par le panneau (`http://<panel-ip>:8888/profiles` avec le port par défaut).
2. Téléchargez et examinez le YAML. Vérifiez que le micrologiciel et les modifications indiqués correspondent exactement à ceux du panneau devant vous.
3. Utilisez **Importer** et **Valider le YAML** sur la page **Profil**. Ne poursuivez pas si l’identité ne correspond que partiellement, si un pilote compilé requis est absent ou si une configuration d’entrée dangereuse est signalée. La validation ne prouve pas que les droits nécessaires sont disponibles sur le matériel.
4. Utilisez **Enregistrer la révision** pour conserver une révision locale inactive. L’enregistrement laisse le profil en cours d’exécution inchangé.
5. Testez le profil et utilisez **Activer** uniquement lorsqu’une personne peut voir et toucher le panneau, en suivant la [liste de vérification des profils](/fr/reference/profiles/testing/). L’activation est liée à l’identifiant, à la révision et à l’empreinte exacts du profil.
6. Après le redémarrage, examinez les capacités effectives et confirmez la révision active, les commandes attendues et les entités Home Assistant. Une voie indisponible doit rester indiquée comme telle. Testez **Revenir en arrière** avant de vous fier au profil sans surveillance. Un échec des contrôles au démarrage peut rétablir automatiquement la dernière révision connue comme fonctionnelle.

Dans la procédure autonome 1.0, **Passer en automatique** rétablit la sélection parmi les profils intégrés ou le profil Generic.

**Versions de développement de Panel Assistant 1.1 avec une application du panneau compatible**

1. Faites une sauvegarde complète à jour du panneau et conservez le YAML exact des révisions active et candidate. Dans Home Assistant, ouvrez **Tous les panneaux** → **Profils**. Sélectionnez le panneau cible sous **Vérifier sur**, collez le YAML examiné dans l’éditeur et sélectionnez **Vérifier**. Avant d’enregistrer, effectuez les mêmes contrôles d’identité, de compatibilité et de configuration des entrées.
2. Sélectionnez **Enregistrer le profil** pour stocker un profil indépendant dans la bibliothèque. Si vous modifiez un profil partagé, l’enregistrement peut mettre à jour les panneaux qui l’utilisent.
3. En présence de quelqu’un sur place, utilisez le bouton **Essayer sur …**, qui porte le nom du panneau de test. Vérifiez la révision active, les capacités et les entités lorsque l’application est de nouveau accessible.
4. Sous **Outils du panneau**, choisissez le panneau, puis ouvrez **Récupération**. Une affectation centrale ou une politique par défaut peut prendre le pas sur la récupération ou l’empêcher. Pendant qu’une personne est encore devant le panneau, assurez-vous de disposer d’une voie de récupération et testez-la avant de vous fier au profil sans surveillance.

## Activer la caméra sur un panneau dont le profil n’en déclare pas

La caméra est proposée sur tout panneau qui en possède une : soit une caméra déclarée par le profil avec `hardware.camera`, soit une caméra énumérée par Android sur un panneau dont le profil ne dit rien. Une carte dotée d’une caméra fonctionnelle n’a donc généralement besoin d’aucune entrée de profil, et le groupe Caméra apparaît dans **Configurer** sans que personne modifie le YAML.

Trois conditions peuvent encore la rendre absente, et la carte Caméra dans **Configurer** indique laquelle s’applique au lieu de disparaître :

- **Le profil la supprime.** `hardware.camera: false` est un troisième état délibéré, différent de l’omission de la clé : il indique que l’appareil énuméré n’est pas une caméra de pièce utilisable, par exemple une entrée de capture HDMI. Retirez la ligne, ou définissez-la sur `true`, pour proposer la caméra.
- **Android n’a énuméré aucune caméra.** Si le panneau en possède bien une, déclarez `hardware.camera: true` dans son profil. Une déclaration prime sur une énumération vide : c’est aussi la solution lorsque le service caméra est présent mais que l’énumération manque de fiabilité.
- **L’énumération n’a pas encore répondu.** Cela ne dit rien du matériel. Attendez quelques secondes et rechargez Configurer ; aucune modification n’est nécessaire.

Déclarer une caméra que la carte n’expose pas est sans danger. Une sonde légère à l’exécution lit la liste des identifiants de caméra Android pour les rapports de capacités ; une caméra déclarée reste proposée, et une carte sans caméra refuse une ouverture avec une erreur classée `no_camera_id`, dont l’action indique que le profil est incorrect. Cela ne déstabilise pas le panneau.

Une exigence accompagne ce drapeau. La caméra reste bloquée si le panneau ne peut pas indiquer à la pièce qu’elle est ouverte ; lorsque l’écran est éteint, cela nécessite une indication hors écran. Pour capturer avec l’écran éteint, fournissez une voie d’indication LED fonctionnelle. Lorsque l’écran est allumé, l’indicateur à l’écran peut satisfaire l’exigence sans LED. Définissez `hardware.camera_lens_offset_px` pour placer cet indicateur sous l’objectif plutôt qu’à côté.

Tout le reste du fonctionnement de la caméra est inchangé : elle reste désactivée tant qu’elle n’a pas été activée, son interrupteur n’est jamais un réglage par défaut suggéré, et l’activer via l’entité caméra Home Assistant demande une approbation sur l’écran du panneau. Le réglage Caméra dans Configurer est une voie de configuration distincte pour le propriétaire.

## Catalogue

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) (et `community-amazon-echo-show-lineageos18.yaml` en 1.1.0+ pour `checkers`, `cronos`, `crown` et `rook`) : brouillons pour LineageOS 18.1 installé par le propriétaire sur des Echo Show 5 / 8 et Echo Spot MT8163. Fire OS d’origine n’est pas pris en charge. Le brouillon `cronos` 1.0 lié utilise `brightness-zero` pour l’extinction et précède les contrôles LineageOS de 1.1.0 ; en 1.1.0+, les deux brouillons exigent `ro.product.system.device` et une identité de version LineageOS (pour que Fire OS d’origine ne corresponde jamais), passent à `KEYCODE_SLEEP` pour l’extinction car le rétroéclairage de classe LED MediaTek n’a pas de `bl_power`, et conservent le commutateur du cache de confidentialité de la caméra en lecture seule. Le déverrouillage, le flashage et la maintenance des ROM sont hors du périmètre du projet. Consultez les [notes propres à ce profil](/fr/reference/profiles/community/echo-show-5-gen2/).
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) : brouillon pour LineageOS 15.1 (Android 8.1) installé par le propriétaire sur le Lenovo ThinkSmart View. Le brouillon `0.3.0` lié compare `lenovo starview` / `starfire` et choisit la mise en veille Android `KEYCODE_SLEEP` car la luminosité à zéro laisse l’écran visiblement éclairé ; la révision `0.4.0` du profil (pour l’application du panneau 1.1.0+) ajoute le contrôle `ro.lineage.device=starfire` pour que le micrologiciel Lenovo d’origine ne corresponde jamais. Il indique que le tactile ne réveille pas le panneau, contrairement à un bouton de volume, et rapporte la confirmation du contributeur que Home Assistant peut réduire sa luminosité, l’éteindre complètement et le réveiller. Consultez les [notes propres à ce profil](/fr/reference/profiles/community/lenovo-thinksmart-view/).
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml) : un brouillon pour le Sunworld YC-SM55P de 5.5 pouces d’un contributeur, sur carte Portworld P76S01. Le profil consigne l’identité RK3576S issue du micrologiciel et des voies de commande Android prudentes, mais laisse les capteurs facultatifs et la caméra désactivés jusqu’aux tests physiques. Son identité de compilation Rockchip générique ne permet pas une sélection automatique sûre. Voir les [notes de preuve propres au profil](/fr/reference/profiles/community/sunworld-yc-sm55p/).

Pour le format des profils, la frontière de confiance et les exigences de contribution, voir le [guide des profils à l’exécution](/fr/reference/profiles/), la [référence du format](/fr/reference/profiles/format/), la [liste de vérification des tests](/fr/reference/profiles/testing/) et le [guide de partage](/fr/reference/profiles/sharing/).
