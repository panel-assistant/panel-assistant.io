---
title: Sunworld YC-SM55P
description: Notes factuelles sur le profil communautaire du Sunworld YC-SM55P de 5,5 pouces d’un contributeur, équipé de la carte Portworld P76S01.
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::caution
Ce profil communautaire, disponible uniquement par importation, repose sur le rapport de diagnostic d’un contributeur et sur une image du micrologiciel du fabricant fournie via GitHub [#129](https://github.com/panel-assistant/android/issues/129). Il n’est ni inclus, ni sélectionné automatiquement, ni validé par le projet.
:::

Le panneau décrit est vendu sous le nom Sunworld YC-SM55P, avec un écran de 5,5 pouces, et utilise la carte Portworld YC-P76S01. Il fonctionne sous Android 14 sur un Rockchip RK3576S et son propriétaire l’a rooté avec Magisk. L’image du micrologiciel du fabricant transmise avec le rapport confirme la carte et les composants matériels de l’écran, du tactile et des touches, sans se fonder uniquement sur le système Android en cours d’exécution.

|                             |                                                                                                                                                                   |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Empreinte du profil         | modèle `rk3576s_u`, appareil `rk3576s_u` et version du produit `1.0.0`                                                                                            |
| SoC                         | Rockchip RK3576S, quatre cœurs Cortex-A72 et quatre cœurs Cortex-A53                                                                                              |
| Android                     | Android 14 (API 34), userdebug                                                                                                                                    |
| Micrologiciel signalé       | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                                 |
| Image du fabricant examinée | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                                     |
| Affichage                   | 720×1280, 5,5 pouces ; densité logique de 240 dpi sur le panneau décrit                                                                                           |
| RAM / stockage              | 3,8 Go / 62,5 Go sur le panneau décrit                                                                                                                            |
| Accès root                  | Magisk installé par le propriétaire ; le rapport indiquait que `su` de type Android, accessible aux applications, et l’assistant root de ha-paneld étaient actifs |
| Tactile / touches           | Tactile capacitif CHSC et touches de volume Android standard                                                                                                      |
| LED                         | Aucune LED RGB sur le panneau. La LED d’activité eMMC du micrologiciel n’est pas un voyant du panneau destiné à l’utilisateur et reste inchangée                  |
| Extinction de l’écran       | `brightness-zero` ; le rétroéclairage PWM est confirmé, mais aucune méthode permettant de couper réellement l’alimentation du panneau n’a été testée              |

## Pourquoi il est disponible uniquement par importation

Le micrologiciel s’identifie comme `rk3576s_u` avec la version de produit `1.0.0`. Il s’agit de valeurs de compilation Rockchip génériques plutôt que d’une empreinte propre au produit commercialisé ; inclure ce profil risquerait donc d’entraîner sa sélection sur un autre panneau P76S01. L’importation manuelle laisse ce choix au propriétaire, qui peut vérifier le produit qu’il a devant lui.

Le profil ne déclare délibérément aucune densité physique de l’écran. La fiche commerciale indique une diagonale de 5,5 pouces, mais les dimensions du panneau figurant dans le micrologiciel semblent être des données génériques de la carte plutôt qu’une mesure fiable du produit fini.

## Matériel restant à confirmer

L’image du fabricant contient des entrées de l’arbre des périphériques pour un AHT20 de mesure de température et d’humidité, un EM3071x de mesure de luminosité et de proximité, et une caméra GC2145. Des entrées correspondantes apparaissent également sur les bus I2C en cours de fonctionnement, mais un nœud de l’arbre des périphériques ne prouve pas qu’un composant est installé, accessible à Android ou utilisable par ha-paneld. L’auteur du rapport indique que le produit fini ne possède ni caméra ni capteur de proximité ; ce brouillon ne déclare donc aucun de ces périphériques facultatifs.

Le micrologiciel comprend également les utilitaires Portworld boot-start et human-sensor. Cette révision ne les désactive pas, car leur rôle et leur effet sur ce produit précis n’ont pas encore été vérifiés.

## Première activation

Suivez la [procédure du catalogue communautaire](/fr/reference/profiles/community/) correspondant à votre version installée pour vérifier et essayer [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml). Une personne doit être devant le panneau et pouvoir le voir et le toucher. Lorsque l’application du panneau revient :

1. Confirmez que le profil en cours d’exécution est `Unofficial Sunworld YC-SM55P (P76S01)` à la révision que vous avez essayée. Vérifiez que l’application n’a pas rétabli le profil précédent.
2. Vérifiez la luminosité, l’extinction de l’écran et le réveil tactile depuis l’interface du panneau et depuis Home Assistant.
3. Vérifiez les touches de volume, la lecture audio et le microphone si l’appareil commercialisé en possède un.
4. Consignez si des données de luminosité ambiante, de proximité, de température, d’humidité ou de caméra sont physiquement disponibles. Une entrée de périphérique sur le bus I2C ne prouve pas que le composant est installé.
5. Pendant qu’une personne est encore devant le panneau, vérifiez et testez la récupération avant de vous fier au profil sans surveillance. Dans la version 1.0 publiée de l’application du panneau, utilisez <span lang="en">**Rollback**</span> dans l’onglet <span lang="en">**Profile**</span> lorsque cette commande est disponible. Dans les versions de développement de Panel Assistant 1.1 avec une application du panneau compatible, choisissez le panneau de test sous <span lang="en">**Panel tools**</span> et vérifiez <span lang="en">**Recovery**</span>. Une affectation centralisée ou une politique de profil par défaut peut prendre le pas sur la récupération ou l’empêcher.

N’ajoutez une version de micrologiciel à `tested_firmware` qu’après avoir testé la révision exacte sur cette version et consigné le résultat. Ne déclarez un périphérique facultatif que lorsqu’un test sur l’appareil en fonctionnement confirme qu’il est installé et utilisable.
