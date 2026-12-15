---
title: Lenovo ThinkSmart View (LineageOS)
description: Notes sur les éléments probants du profil communautaire concernant le Lenovo ThinkSmart View d’un contributeur, reflashé avec LineageOS 15.1 (Android 8.1).
sourceCommit: cb91a53b7fe4ae129274b56dae846d3dcc4a9eff
---

:::caution
Ce profil communautaire, utilisable uniquement par importation, repose sur le rapport de diagnostic d’un contributeur et sur des tests de l’écran réalisés en présence d’une personne, dans le ticket GitHub [#130](https://github.com/panel-assistant/android/issues/130). Il décrit un Lenovo ThinkSmart View reflashé avec LineageOS 15.1 (Android 8.1), et non le micrologiciel Lenovo commercialisé avec l’appareil. Il n’est ni fourni, ni sélectionné automatiquement, ni validé par le projet.
:::

Le panneau décrit est un Lenovo ThinkSmart View dont l’identité Android est `lenovo starview` / `starfire`, exécutant une image communautaire LineageOS 15.1 (Android 8.1) avec accès root. Le profil Generic peut réduire sa luminosité une fois l’autorisation **Modifier les paramètres système** accordée, mais une luminosité Android réglée sur zéro laisse l’écran visiblement éclairé, car ce micrologiciel n’expose aucun périphérique Linux de classe backlight. Un test réalisé en présence d’une personne a confirmé que `KEYCODE_SLEEP` met Android complètement en veille.

|                       |                                                                                                                                                                                                                                                                |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Empreinte du profil   | modèle `lenovo starview` et appareil `starfire` dans le brouillon `0.3.0` lié ; la révision `0.4.0` du profil (pour l’application du panneau 1.1.0+) exige aussi `ro.lineage.device=starfire` pour que le micrologiciel Lenovo d’origine ne corresponde jamais |
| SoC                   | Qualcomm Snapdragon 624 / MSM8953, huit cœurs Cortex-A53 (espace utilisateur `armeabi-v7a` 32 bits uniquement)                                                                                                                                                 |
| Android               | LineageOS 15.1 (Android 8.1, API 27), userdebug, SELinux permissif                                                                                                                                                                                             |
| Micrologiciel signalé | `lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys`                                                                                                                                                                                        |
| Affichage             | 1280×800, 8,0 pouces (`ro.sf.lcd_density=260`), environ 189 ppi                                                                                                                                                                                                |
| RAM / stockage        | 1,8 Go / 7,8 Go sur le panneau décrit                                                                                                                                                                                                                          |
| Accès root            | Le `su` de type Android accessible aux applications et l’assistant root de ha-paneld étaient actifs dans le rapport                                                                                                                                            |
| Capteurs              | Les capteurs Android de luminosité ambiante et de proximité figurent dans le brouillon de profil exporté ; Lenovo mentionne les deux pour ce produit                                                                                                           |
| LED                   | Aucune LED RGB du panneau prise en charge. Les entrées LED Linux du rapport de diagnostic ne sont pas déclarées comme une lumière destinée à l’utilisateur                                                                                                     |
| Extinction de l’écran | `keyevent` ; il a été démontré que `KEYCODE_SLEEP` déclenche une véritable mise en veille Android                                                                                                                                                              |

## Comportement de l’écran et de la sortie de veille

Le profil [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) remplace la méthode d’extinction de l’écran `brightness-zero` par `keyevent`. Ainsi, la commande **Écran** de Home Assistant demande la mise en veille Android au lieu de régler la luminosité sur le minimum encore visible du micrologiciel. Le brouillon `0.3.0` lié compare `lenovo starview` / `starfire` sans contrôle d’une propriété LineageOS ; la révision `0.4.0` du profil (pour l’application du panneau 1.1.0+) ajoute `ro.lineage.device=starfire` pour que le micrologiciel Lenovo d’origine ne corresponde jamais.

Le test matériel a établi le comportement local : toucher l’écran ne réveille pas le panneau en veille, tandis que l’un ou l’autre des boutons physiques de volume le réveille. Une fois le profil utilisé, le contributeur a ensuite confirmé que Home Assistant peut réduire la luminosité du panneau, l’éteindre complètement et le réveiller ([#130](https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655)). Une commande directe `KEYCODE_WAKEUP` n’a pas réveillé ce micrologiciel, mais le mécanisme de sortie de veille par keyevent de ha-paneld ne repose pas uniquement sur cette commande ; il utilise aussi une impulsion de wakelock sans privilèges.

Aucun code PIN, schéma ou mot de passe ne doit être configuré. Le mécanisme keyevent refuse de mettre en veille un panneau sécurisé et réduit sa luminosité à la place, car une sortie de veille sur un écran d’authentification peut bloquer l’accès à un appareil fixé au mur.

## Capteurs et autres composants matériels

Le brouillon de l’appareil exporté contenait des observations Android de luminosité ambiante et de proximité, et la fiche technique Lenovo mentionne les mêmes capteurs. Le profil déclare donc le pilote de capteurs Android standard, sans seuils ni étalonnage propres à l’appareil. Après l’activation, confirmez que les deux valeurs réagissent à des changements réels.

Lenovo mentionne une caméra et un microphone pour les configurations ThinkSmart View, mais le fonctionnement d’aucun des deux mécanismes de capture n’a été démontré sur ce micrologiciel communautaire. Ils restent désactivés dans cette révision. Les noms GPIO et LED Linux du rapport de diagnostic sont également laissés tels quels, car aucun mécanisme pris en charge pour une LED destinée à l’utilisateur n’a été établi.

## Première activation

Suivez la [procédure du catalogue communautaire](/fr/reference/profiles/community/) pour importer [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml) (le brouillon `0.3.0` lié ne comporte pas le contrôle `ro.lineage.device=starfire` ajouté dans la révision `0.4.0` du profil pour l’application du panneau 1.1.0+), le valider et l’activer pendant qu’une personne se trouve devant le panneau. Après le redémarrage :

1. Vérifiez que le profil actif est `Unofficial Lenovo ThinkSmart View (LineageOS)` et que le panneau n’est pas revenu au profil Generic.
2. Désactivez **Écran** depuis Home Assistant et confirmez qu’Android entre complètement en veille.
3. Activez **Écran** depuis Home Assistant et confirmez que le tableau de bord réapparaît sans écran de verrouillage. En cas d’échec, utilisez un bouton physique de volume pour rétablir l’accès.
4. Confirmez que le seul fait de toucher l’écran ne réveille pas le panneau, conformément au test matériel initial.
5. Vérifiez que les valeurs de luminosité ambiante et de proximité réagissent aux changements physiques.
6. Pendant qu’une personne est encore devant le panneau, testez la voie de récupération décrite dans la procédure communautaire avant de vous fier au profil sans surveillance.

Le rapport du contributeur couvre les étapes 2 et 3 sur le micrologiciel signalé, ce que consigne `tested_firmware`.
