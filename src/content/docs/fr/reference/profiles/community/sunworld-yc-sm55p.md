---
title: Sunworld YC-SM55P
description: Comment choisir un profil pour le Sunworld YC-SM55P de 5,5 pouces équipé de la carte Portworld P76S01 et ce qui reste à confirmer.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Sur le panneau, ouvrez **Paramètres → À propos de la tablette** et consultez le **Numéro de build**. S’il commence par `P76S01-`, l’application du panneau en version 1.0.10 ou ultérieure reconnaît le panneau sans nécessiter d’importation. Le profil intégré `sunworld-p76s01` couvre le YC-SM55P et le YC-SM08P de 8 pouces.

Le profil communautaire ci-dessous s’importe manuellement et le projet ne l’a pas validé. Il repose sur le rapport d’un propriétaire et sur une image du micrologiciel du fabricant fournie via GitHub [#129](https://github.com/panel-assistant/android/issues/129).

<a id="try-the-community-profile"></a>

## Essayer le profil communautaire

Essayez d’abord le profil intégré. Avant l’importation, vérifiez que votre panneau est bien le YC-SM55P de 5,5 pouces. Le profil communautaire peut aussi correspondre à un autre panneau P76S01.

1. Téléchargez le fichier correspondant à votre version :
   - Application du panneau 1.1 : [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
   - Application du panneau 1.0 : [révision `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
2. Assurez-vous qu’une personne se trouve devant le panneau et peut le voir et le toucher, puis suivez les [étapes pour essayer un profil communautaire](/fr/reference/profiles/community/#trying-a-community-profile-safely).
3. Lorsque l’application du panneau s’affiche à nouveau, vérifiez qu’elle utilise le profil `Unofficial Sunworld YC-SM55P (P76S01)` à la révision que vous avez essayée.
4. Vérifiez la luminosité, l’extinction de l’écran et le réveil tactile depuis le panneau et depuis Home Assistant.
5. Vérifiez les touches de volume, le son et le microphone, le cas échéant.
6. Avant de laisser le panneau sans surveillance, testez le retour au profil précédent.
   - Application du panneau 1.0 : utilisez **Revenir en arrière** dans l’onglet **Profil** lorsque cette commande est disponible.
   - Panel Assistant 1.1 avec la version 1.1 de l’application du panneau : recherchez le panneau sous **Vos panneaux**. Choisissez **Automatique** ou le profil utilisé précédemment.

<a id="motion-sensor"></a>

## Capteur de mouvement

Dans Panel Assistant 1.1, le profil intégré lit l’entrée de détection de mouvement. Le profil communautaire ne la lit pas. Les relevés en temps réel proviennent d’un YC-SM08P.

Pour choisir quand l’écran se met en veille, consultez [Mise en veille de l’écran](/fr/manage/adaptive-proximity/#screen-sleep).

L’application `com.portworld.humansensor` de Portworld peut aussi contrôler l’écran. Lorsque `persist.sys.humansensor.switch=true`, elle met l’écran en veille 30 secondes après la fin du mouvement. Lorsque Panel Assistant contrôle l’écran, laissez cette propriété à `false` ou désactivez l’application.

<a id="hardware-not-confirmed"></a>

## Matériel restant à confirmer

Le propriétaire indique que le panneau ne possède ni caméra ni capteur de proximité. Le micrologiciel du fabricant répertorie les composants suivants, dont la présence reste à confirmer et qui ne figurent pas dans le profil communautaire :

- Capteur de température et d’humidité AHT20
- Capteur de luminosité et de proximité EM3071x
- Caméra GC2145

<a id="panel-facts"></a>

## Caractéristiques du panneau

|                                  |                                                                                                                                                     |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Critères du profil communautaire | Modèle `rk3576s_u`, appareil `rk3576s_u` et version du produit `1.0.0`                                                                              |
| Carte                            | Portworld YC-P76S01                                                                                                                                 |
| Variantes                        | `YC-SM55P` de 5,5 pouces (`P76S01-…-55P-…`) et `YC-SM08P` de 8 pouces (`P76S01-…-SM08P-…`)                                                          |
| Autres noms de vente du YC-SM08P | Wiren Board « Wall panel 8 inches Portworld », ALLNET « Touch Display Tablet 8 Zoll » et herry-24 « Android Panel 8 Zoll POR-Serie »                |
| SoC                              | Rockchip RK3576S, quatre cœurs Cortex-A72 et quatre cœurs Cortex-A53                                                                                |
| Android                          | Android 14 (API 34), userdebug, `arm64-v8a` uniquement                                                                                              |
| WebView                          | `com.google.android.webview` uniquement                                                                                                             |
| Micrologiciel signalé            | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                   |
| Image du fabricant examinée      | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                       |
| Affichage                        | 720×1280, 5,5 pouces, densité logique de 240 dpi sur le panneau décrit                                                                              |
| RAM / stockage                   | 3,8 Go / 62,5 Go sur le panneau décrit                                                                                                              |
| Accès root                       | Magisk installé par le propriétaire. Le rapport indiquait que `su`, accessible aux applications, et l’utilitaire root ha-paneld étaient actifs      |
| Tactile / touches                | Tactile capacitif CHSC et touches de volume Android standard                                                                                        |
| Entrée de détection de mouvement | `/sys/ex_ctl/human` : `"0"` = mouvement détecté, `"1"` = aucun mouvement. Les valeurs brutes se terminent par `\n\0`. Supprimez ces deux caractères |
| LED                              | Aucune LED RVB sur le panneau                                                                                                                       |
| Extinction de l’écran            | Profil communautaire : `brightness-zero`. Rétroéclairage PWM confirmé, coupure de l’alimentation du panneau non testée                              |

Pour communiquer vos résultats, suivez les indications de la section [Informations à consigner](/fr/reference/profiles/testing/#what-to-record).
