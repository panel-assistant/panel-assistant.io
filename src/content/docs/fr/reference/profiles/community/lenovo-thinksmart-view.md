---
title: Lenovo ThinkSmart View (LineageOS)
description: Configurez le profil communautaire pour un Lenovo ThinkSmart View reflashé avec LineageOS 15.1 (Android 8.1).
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Importez ce profil communautaire pour que Home Assistant puisse éteindre complètement l’écran et le rallumer. Même avec la luminosité réglée sur zéro, l’écran reste visiblement éclairé. Ce profil est réservé aux ThinkSmart View qui exécutent déjà LineageOS 15.1 (Android 8.1). Il ne convient pas au micrologiciel Lenovo d’origine.

Le projet n’a pas validé ce profil et l’application du panneau ne le sélectionne jamais automatiquement. Un contributeur [l’a signalé](https://github.com/panel-assistant/android/issues/130) et [a confirmé](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655) que Home Assistant peut réduire la luminosité du panneau, l’éteindre complètement et le réveiller. Ces tests ont été réalisés avec le micrologiciel signalé dans la section [Caractéristiques matérielles](#hardware-details).

<a id="first-activation"></a>

## Première activation

Restez devant le panneau pendant toute la procédure.

1. Supprimez tout code PIN, schéma ou mot de passe et n’en configurez pas par la suite. Si l’un de ces modes de verrouillage est activé, désactiver **Écran** ne fait que réduire la luminosité du panneau, car celui-ci pourrait rester bloqué sur l’écran de verrouillage à la sortie de veille.
2. Téléchargez [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) pour la version 1.1.0-rc1 ou ultérieure de l’application du panneau. Pour la version 1.0, téléchargez [l’ancien brouillon `0.3.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml), qui ne vérifie pas la présence de LineageOS.
3. Importez, vérifiez et activez le fichier en suivant la [procédure pour les profils communautaires](/fr/reference/profiles/community/#trying-a-community-profile-safely).
4. Après le redémarrage, vérifiez que le profil actif est `Unofficial Lenovo ThinkSmart View (LineageOS)` et non Generic. La réduction de la luminosité ne fonctionne que si l’application du panneau dispose de [l’autorisation **Modifier les paramètres système**](/fr/home-assistant/repairs/#panel-permissions).
5. Désactivez **Écran** depuis Home Assistant et vérifiez que le panneau se met complètement en veille. Toucher l’écran ne devrait pas le réveiller.
6. Activez **Écran** et vérifiez que le tableau de bord réapparaît sans écran de verrouillage. Si l’écran reste éteint, appuyez sur l’un ou l’autre des boutons de volume.
7. Vérifiez que les valeurs de luminosité ambiante et de proximité réagissent aux changements réels.
8. Avant de laisser le panneau sans surveillance, testez le retour au profil précédent. C’est la dernière étape de la procédure pour les profils communautaires.

<a id="which-firmware-matches"></a>

## Micrologiciels compatibles

Le profil proposé en téléchargement est destiné à la version 1.1 ou ultérieure de l’application du panneau. Il ne reconnaît `lenovo starview` / `starfire` que si `ro.lineage.device=starfire` est défini. Il ne reconnaît jamais le micrologiciel Lenovo d’origine. L’ancien brouillon `0.3.0` pour la version 1.0 de l’application du panneau n’effectue pas cette vérification.

Pour vérifier votre version du micrologiciel, exécutez `adb shell getprop ro.lineage.device`. La commande doit afficher `starfire`.

<a id="hardware-details"></a>

## Caractéristiques matérielles

|                       |                                                                                                                                                                                                                  |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identité Android      | modèle `lenovo starview`, appareil `starfire`                                                                                                                                                                    |
| SoC                   | Qualcomm Snapdragon 624 / MSM8953, huit cœurs Cortex-A53 (espace utilisateur `armeabi-v7a` 32 bits uniquement)                                                                                                   |
| Android               | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux permissif                                                                                                                                               |
| Micrologiciel signalé | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                          |
| Affichage             | 1280×800, 8,0 pouces (`ro.sf.lcd_density=260`), environ 189 ppi                                                                                                                                                  |
| RAM / stockage        | 1,8 Go / 7,8 Go sur le panneau décrit                                                                                                                                                                            |
| Accès root            | D’après le rapport, `su` était actif et accessible aux applications, et l’assistant root ha-paneld était actif                                                                                                   |
| Capteurs              | Luminosité ambiante et proximité, sans étalonnage ni seuils propres à l’appareil. Réaction aux changements réels non confirmée                                                                                   |
| LED                   | Aucune LED prise en charge                                                                                                                                                                                       |
| Extinction de l’écran | `keyevent` : `KEYCODE_SLEEP` déclenche une véritable mise en veille Android. `brightness-zero` (luminosité à zéro) laisse l’écran visiblement éclairé                                                            |
| Sortie de veille      | Via Home Assistant ou l’un des deux boutons de volume. Ni le toucher ni `KEYCODE_WAKEUP` seul ne réveillent le panneau                                                                                           |
| Caméra et microphone  | Mentionnés par Lenovo, mais leur fonctionnement n’a pas été vérifié ici. Ils ne figurent pas dans le profil. Les options **Caméra** et **Assistant vocal**, si elles sont proposées, sont désactivées par défaut |
