---
title: Sunworld YC-SM55P
description: Notes factuelles sur le profil communautaire du Sunworld YC-SM55P de 5,5 pouces d’un contributeur, équipé de la carte Portworld P76S01.
sourceCommit: 9ed23605515042202889b6c00a0373444df17a42
---

:::caution
Ce profil communautaire, disponible uniquement par importation, repose sur le rapport de diagnostic d’un contributeur et sur une image du micrologiciel du fabricant fournie via GitHub [#129](https://github.com/panel-assistant/android/issues/129). Il n’est ni inclus, ni sélectionné automatiquement, ni validé par le projet.
:::

Le panneau décrit est vendu sous le nom Sunworld YC-SM55P, avec un écran de 5,5 pouces, et utilise la carte Portworld YC-P76S01. Il fonctionne sous Android 14 sur un Rockchip RK3576S et son propriétaire lui a donné un accès root avec Magisk. L’image du fabricant fournie confirme la carte, l’écran, le tactile et les touches, indépendamment des observations sous Android. Cette même famille de cartes P76S01 équipe le modèle 8 pouces **YC-SM08P** (`P76S01-…-SM08P-…`), également vendu sous les noms Wiren Board « Wall panel 8 inches Portworld », ALLNET « Touch Display Tablet 8 Zoll » et herry-24 « Android Panel 8 Zoll POR-Serie ». Ces modèles partagent l’identité de compilation `rk3576s_u`, un espace utilisateur exclusivement 64 bits `arm64-v8a`, une liste de fournisseurs WebView limitée à `com.google.android.webview` et l’entrée de détection de mouvement active à l’état bas `/sys/ex_ctl/human`.

|                                  |                                                                                                                                                                                                    |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Empreinte du profil              | modèle `rk3576s_u`, appareil `rk3576s_u` et version du produit `1.0.0` (dans Panel Assistant 1.1, le profil intégré `sunworld-p76s01` reconnaît `P76S01-*`)                                        |
| Variantes                        | `YC-SM55P` de 5,5 pouces (`P76S01-…-55P-…`) et `YC-SM08P` de 8 pouces (`P76S01-…-SM08P-…`)                                                                                                         |
| SoC                              | Rockchip RK3576S, quatre cœurs Cortex-A72 et quatre cœurs Cortex-A53                                                                                                                               |
| Android                          | Android 14 (API 34), userdebug                                                                                                                                                                     |
| Micrologiciel signalé            | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                                                                  |
| Image du fabricant examinée      | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                                                                      |
| Affichage                        | 720×1280, 5,5 pouces ; densité logique de 240 dpi sur le panneau décrit                                                                                                                            |
| RAM / stockage                   | 3,8 Go / 62,5 Go sur le panneau décrit                                                                                                                                                             |
| Accès root                       | Magisk installé par le propriétaire ; le rapport indiquait que `su` de type Android, accessible aux applications, et l’assistant root de ha-paneld étaient actifs                                  |
| Tactile / touches                | Tactile capacitif CHSC et touches de volume Android standard                                                                                                                                       |
| Entrée de détection de mouvement | `/sys/ex_ctl/human` (active à l’état bas : `"0"` = mouvement détecté, `"1"` = aucun mouvement. Les valeurs brutes se terminent par `\n\0` et l’octet NUL doit être supprimé avec les blancs ASCII) |
| LED                              | Aucune LED RGB sur le panneau. La LED d’activité eMMC du micrologiciel n’est pas un voyant du panneau destiné à l’utilisateur et reste inchangée                                                   |
| Extinction de l’écran            | `brightness-zero` ; le rétroéclairage PWM est confirmé, mais aucune méthode permettant de couper réellement l’alimentation du panneau n’a été testée                                               |

## Pourquoi il est disponible uniquement par importation

Le micrologiciel s’identifie comme `rk3576s_u` avec la version de produit `1.0.0`. Il s’agit de valeurs de compilation Rockchip génériques plutôt que d’une empreinte propre au produit commercialisé. Intégrer ce profil risquerait donc d’entraîner sa sélection sur un autre panneau P76S01. L’importation manuelle laisse ce choix au propriétaire, qui peut confirmer le produit devant lui. Dans Panel Assistant 1.1, le profil intégré `sunworld-p76s01` reconnaît dans l’identifiant de compilation affiché le préfixe propre à la carte `P76S01-` sur `YC-SM55P` et `YC-SM08P`.

Le profil ne déclare délibérément aucune densité physique de l’écran. La fiche commerciale indique une diagonale de 5,5 pouces, mais les dimensions du panneau figurant dans le micrologiciel semblent être des données génériques de la carte plutôt qu’une mesure fiable du produit fini.

## Matériel restant à confirmer

L’image du fabricant contient des entrées de l’arbre des périphériques pour un AHT20 de mesure de température et d’humidité, un EM3071x de mesure de luminosité et de proximité, et une caméra GC2145. Des entrées correspondantes apparaissent également sur les bus I2C en cours de fonctionnement, mais un nœud de l’arbre des périphériques ne prouve pas qu’un composant est installé, accessible à Android ou utilisable par ha-paneld. L’auteur du rapport indique que le produit fini ne possède ni caméra ni capteur de proximité ; ce brouillon ne déclare donc aucun de ces périphériques facultatifs.

Le micrologiciel inclut aussi l’utilitaire Portworld `com.portworld.humansensor` (`BodyInductionService`), qui lit `/sys/ex_ctl/human` toutes les 2 secondes. Lorsque `persist.sys.humansensor.switch=true`, il met l’écran en veille 30 secondes après la fin du mouvement. Une vérification sur un `YC-SM08P` en fonctionnement confirme que `/sys/ex_ctl/human` renvoie `"0\n\0"` (mouvement détecté) ou `"1\n\0"` (aucun mouvement), actif à l’état bas, avec un octet NUL final (`0x00`). Dans Panel Assistant 1.1, l’application du panneau supprime cet octet ainsi que les caractères d’espacement ASCII. Laissez `persist.sys.humansensor.switch=false` ou désactivez `com.portworld.humansensor` lorsque Panel Assistant gère le réveil et la mise en veille de l’écran.

## Première activation

Suivez la [procédure du catalogue communautaire](/fr/reference/profiles/community/) correspondant à votre version installée pour vérifier et essayer [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml). Une personne doit être devant le panneau et pouvoir le voir et le toucher. Lorsque l’application du panneau revient :

1. Confirmez que le profil en cours d’exécution est `Unofficial Sunworld YC-SM55P (P76S01)` à la révision que vous avez essayée. Vérifiez que l’application n’a pas rétabli le profil précédent.
2. Vérifiez la luminosité, l’extinction de l’écran et le réveil tactile depuis l’interface du panneau et depuis Home Assistant.
3. Vérifiez les touches de volume, la lecture audio et le microphone si l’appareil commercialisé en possède un.
4. Consignez si des données de luminosité ambiante, de proximité, de température, d’humidité ou de caméra sont physiquement disponibles. Une entrée de périphérique sur le bus I2C ne prouve pas que le composant est installé.
5. Pendant qu’une personne est encore devant le panneau, vérifiez et testez la récupération avant de vous fier au profil sans surveillance. Dans la version 1.0 publiée de l’application du panneau, utilisez <span lang="en">**Rollback**</span> dans l’onglet <span lang="en">**Profile**</span> lorsque cette commande est disponible. Dans les versions de développement de Panel Assistant 1.1 avec une application du panneau compatible, choisissez le panneau de test sous <span lang="en">**Panel tools**</span> et vérifiez <span lang="en">**Recovery**</span>. Une affectation centralisée ou une politique de profil par défaut peut prendre le pas sur la récupération ou l’empêcher.

N’ajoutez une version de micrologiciel à `tested_firmware` qu’après avoir testé la révision exacte sur cette version et consigné le résultat. Ne déclarez un périphérique facultatif que lorsqu’un test sur l’appareil en fonctionnement confirme qu’il est installé et utilisable.
