---
title: Echo Show 5 Gen 2 (retour d’expérience d’un propriétaire sur LineageOS)
description: Les observations d’un propriétaire sur un Echo Show 5 de 2021 sous LineageOS 18.1 et les points qui restent à vérifier.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Si vous achetez un écran pour votre tableau de bord Home Assistant, choisissez un autre panneau dans le [guide des panneaux](/fr/install/supported-panels/). Vérifiez le modèle et le micrologiciel exacts avant l’achat. Les panneaux muraux peuvent aussi nécessiter un boîtier de montage, un raccordement au secteur et l’intervention d’un installateur.

Prix relevés au Royaume-Uni le 22 novembre 2026 :

- Echo Show 5 de 2021 d’occasion : [44,98 £](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681), livraison comprise, en bon état.
- [Sonoff NSPanel Pro 86P](/fr/hardware/panels/sonoff/nspanel-pro-86p/) neuf, un panneau mural compact pour quelques commandes : [75 £](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/), livraison standard comprise.
- [Shelly Wall Display X2i](/fr/hardware/panels/shelly/wall-display-x2i/) neuf, un panneau mural plus grand : [159,99 £](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/), livraison standard gratuite selon les conditions du vendeur.

Si vous possédez déjà un Echo Show 5 de 2021 (2e génération, `cronos`), vérifiez son système d’exploitation :

- **Fire OS (le logiciel d’Amazon) :** ce système n’est pas pris en charge. Utilisez donc l’appareil comme un Echo. Le projet ne prend en charge ni l’installation de LineageOS, ni la maintenance des ROM communautaires, ni la récupération de l’appareil.
- **LineageOS 18.1 (une version communautaire d’Android 11) :** vous pouvez essayer un brouillon de profil, c’est-à-dire un fichier de paramètres. Un propriétaire indique que l’application du panneau (ha-paneld) fonctionnait bien. Le projet n’a pas encore confirmé ce résultat sur un appareil.

<a id="try-the-draft-profile"></a>

## Essayer le brouillon de profil

1. Téléchargez le brouillon pour `cronos` correspondant à la version de l’application du panneau :
   - **1.1.0-rc1 ou version ultérieure :** [ce fichier](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) est le brouillon 1.1. La version 1.0 de l’application le refuse.
   - **1.0 :** l’ancien [brouillon 1.0](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml) utilise lui aussi `brightness-zero` pour éteindre l’écran. Il ne vérifie pas la présence de LineageOS et suppose que les applications disposent d’un accès root. Il ne s’applique que si Android indique exactement `AMZN Echo Show 5 (2nd Generation)` comme modèle, y compris `AMZN`.
2. Suivez la [procédure d’importation manuelle](/fr/reference/profiles/community/#trying-a-community-profile-safely).
3. Après le redémarrage de l’application du panneau, vérifiez le profil actif et la connexion à Home Assistant. Testez chaque fonction d’affichage dont vous avez besoin avant de laisser le panneau sans surveillance.

<a id="what-is-unverified"></a>

## Ce qui reste à vérifier

Les rapports de juillet 2026 portent sur un seul appareil. L’application fonctionnait avec le profil Generic et un profil intégré préliminaire a ensuite reconnu l’appareil. Les points suivants restent à vérifier :

- la connexion à Home Assistant, le tableau de bord et les commandes tactiles
- la variation de luminosité, la mise en veille et le réveil
- les mesures de lumière ambiante
- le brouillon de profil actuel
- les autres modèles d’Echo Show et l’édition Kids

Les valeurs de rétroéclairage signalées n’établissent ni la prise en charge d’un pilote de luminosité ni des limites matérielles sûres. L’appareil signalé dispose d’un écran de 5,5 pouces et de 1 Go de mémoire vive.

Consultez le [premier rapport](https://github.com/panel-assistant/android/issues/28), le [diagnostic complémentaire](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919) et les [observations brutes](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989) du propriétaire.

<a id="profiles-in-panel-assistant-11"></a>

## Profils dans Panel Assistant 1.1

Trois profils disponibles uniquement par importation couvrent la famille MT8163. Téléchargez les deux derniers depuis le [dossier des profils](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial), puis suivez la même procédure d’importation :

| Profil                                        | Révision | Modèles                                                                                                      | Remarques                                                                                                                       |
| --------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `community-cronos-lineageos18.yaml`           | `1.2.0`  | `cronos`                                                                                                     | `setting_defaults.dashboard_zoom: 85` pour l’écran 960×480                                                                      |
| `community-amazon-echo-show-lineageos18.yaml` | `1.1.0`  | Echo Show 5 : `checkers` (1re génération), `cronos` (2e génération) ; Echo Show 8 : `crown` (1re génération) | Capteur Solteam `JSA1214`                                                                                                       |
| `community-amazon-echo-spot-lineageos18.yaml` | `1.0.0`  | Echo Spot de 1re génération `rook`, écran circulaire de 2,5 pouces en 480×480                                | Capteur TI `OPT3001` de lumière ambiante uniquement, `sensors.proximity: false`, aucun service de gestion du cache de la caméra |

`rook` ne désigne pas l’Echo Show 8 de 2e génération. Les trois profils suivent les mêmes règles :

- **Correspondance :** `ro.product.system.device` doit être associé à un identifiant de version de LineageOS (`ro.build.display.id` ou `ro.lineage.device`). Le Fire OS d’origine ne correspond jamais.
- **Commande :** les profils fonctionnent sans accès root, une configuration dite « zéro root » (`platform.su_form: none`, `platform.app_can_su: false`). Le service Android `AccessibilityService` permet de simuler un toucher à distance, de prendre des captures d’écran et de contrôler la barre de navigation.
- **Extinction de l’écran :** le réglage par défaut est `brightness-zero`. Avec `accessibility-lock`, il reste à tester si le réveil se fait au toucher ou s’il faut appuyer sur un bouton de volume.
- **Cache de la caméra :** l’application peut lire l’état de l’interrupteur physique de confidentialité des Show 5/8, mais ne peut jamais le modifier.
