---
title: Echo Show 5 Gen 2 (LineageOS)
description: Notes sur les éléments probants du profil communautaire concernant l’Amazon Echo Show 5 Gen 2 d’un contributeur, reflashé avec LineageOS 18.1.
sourceCommit: fc5da1e65d428c762dfa5ce69e66941d67a8508e
---

:::caution
Ce profil communautaire, utilisable uniquement par importation, repose sur le rapport de diagnostic d’un contributeur dans le ticket GitHub [#28](https://github.com/panel-assistant/android/issues/28). Il décrit l’appareil de cet utilisateur après le remplacement de son système d’origine par LineageOS 18.1, et non le modèle tel qu’il est vendu. Fire OS d’origine ne peut pas exécuter ha-paneld, et ce profil n’est ni inclus, ni sélectionné automatiquement, ni validé par le projet.
:::

L’appareil de 2021 signalé est un écran connecté de 5,5 pouces dont le système reflashé identifie le matériel par le nom de code d’appareil `cronos` et le modèle `Amzn Echo Show 5 (2nd Generation)`. Le profil communautaire exige les deux valeurs observées dans le même groupe de correspondance ; ses critères ne peuvent être élargis qu’après qu’un autre diagnostic a démontré l’existence d’une véritable variante du micrologiciel.

|                       |                                                                                                                   |
| --------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Empreinte du profil   | appareil `cronos` et modèle `Amzn Echo Show 5 (2nd Generation)`                                                   |
| SoC                   | MediaTek MT8163, quatre cœurs                                                                                     |
| Android               | LineageOS 18.1 / Android 11 (API 30), userdebug                                                                   |
| ABI                   | armeabi-v7a (espace utilisateur 32 bits)                                                                          |
| Écran                 | 960×480 à 195 dpi, 5,5 pouces                                                                                     |
| RAM / stockage        | 1 Go / 8 Go                                                                                                       |
| Accès root            | `su` de type Android accessible aux applications sur la seule image compilée de LineageOS décrite dans le rapport |
| Capteurs              | détection de la lumière ambiante d’après le rapport ; aucun capteur de proximité Android signalé                  |
| LED / relais / Zigbee | aucun élément signalé                                                                                             |
| WebView système       | LineageOS WebView 146 signalé                                                                                     |

## Périmètre du profil

Le profil [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) sélectionne uniquement des mécanismes déjà intégrés au code compilé pour Android : l’extinction de l’écran par le réglage standard de la luminosité, la détection de la lumière ambiante via Android et la forme de `su` typique d’Android décrite dans le rapport. Il ne déclare aucun comportement relatif aux LED RGB, aux relais, à la radio, aux boutons matériels, au gouverneur CPU ou à la densité d’affichage.

La déclaration d’accès root consigne les observations faites sur une seule image système et n’accorde aucune autorisation. Après l’activation et le redémarrage, le pilote en cours d’exécution doit tester la voie d’accès effective. Si elle est absente ou bloquée, elle reste indisponible et ne permet pas de conclure qu’un système installé à partir d’une autre image est compatible.

## Limites

- Le déverrouillage, le reflashage, la récupération et la maintenance de l’image communautaire LineageOS ne relèvent pas du projet ha-paneld. Aucune instruction d’installation ni aucune image de récupération ne sont fournies ici.
- Le profil ne décrit ni l’Echo Show 5 de première génération ni aucune génération d’Echo Show 8.
- Le nœud `/sys/class/leds/lcd-backlight` signalé ne prouve pas qu’un mécanisme d’écriture sur le rétroéclairage matériel est pris en charge. Le contrôle de l’écran continue d’utiliser la voie standard de réglage de la luminosité d’Android.
- La luminosité minimale signalée de 10 correspond au seuil minimal général de ha-paneld qui empêche l’écran de devenir noir et n’établit pas une limite matérielle.

Utilisez la [procédure du catalogue communautaire](/fr/reference/profiles/community/) pour importer et valider le YAML. Examinez un nouveau rapport de diagnostic produit sur le panneau et confirmez chaque capacité attendue après redémarrage avant de vous fier à ce profil pour un fonctionnement sans surveillance.
