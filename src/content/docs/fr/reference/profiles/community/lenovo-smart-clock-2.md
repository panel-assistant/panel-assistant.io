---
title: Lenovo Smart Clock 2 (CD-24502F)
description: Comment essayer le profil communautaire du réveil Lenovo Smart Clock 2 (CD-24502F, Helios) sous Android 10 Go d’origine.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Utilisez ce profil communautaire sur un réveil Lenovo Smart Clock 2 (`LenovoCD-24502F`, carte `Helios`) que vous avez déjà préparé vous-même. Il repose sur le micrologiciel d’origine `1.2.2`. L’équipe du projet ne l’a pas testé sur un réveil réel.

Panel Assistant ne fournit aucun outil pour déverrouiller ou flasher le réveil. Les données USB passent par les contacts du socle magnétique. Le réveil n’a pas de port USB. Il ne dispose ni d’un accès root, ni d’une caméra frontale, ni de relais, ni de radio Zigbee ou Thread.

<a id="first-activation"></a>

## Première activation

1. Gardez le réveil à portée de main et suivez la [procédure du catalogue communautaire](/fr/reference/profiles/community/#trying-a-community-profile-safely) pour importer, vérifier et activer `docs/profiles/unofficial/community-lenovo-smart-clock-2.yaml`. Ce profil nécessite Panel Assistant 1.1. Le [catalogue](/fr/reference/profiles/community/#catalogue) contient un lien vers le dossier du fichier.
2. Après le redémarrage, vérifiez que la page Profils indique `Unofficial Lenovo Smart Clock 2 (CD-24502F)` comme profil actif et non Générique.
3. Vérifiez la baisse de luminosité, l’extinction de l’écran et la sortie de veille depuis l’interface du panneau et depuis Home Assistant.
4. Vérifiez que les mesures de luminosité et de proximité varient, puis testez les boutons de volume et l’interrupteur coulissant de coupure du micro à l’arrière.
5. Avant de laisser le réveil sans surveillance, entraînez-vous à revenir en arrière. Sur la page Profils, sous **Vos panneaux**, choisissez **Automatique**, vérifiez que le profil change, puis sélectionnez à nouveau ce profil.

L’option **Revenir au dernier profil fonctionnel**, sous **Récupération**, n’est pas disponible tant qu’un profil est sélectionné pour le réveil. Choisissez **Automatique** à la place.

<a id="webview-and-memory"></a>

## WebView et mémoire

Mettez à jour le WebView du système, `com.android.webview`, avec une version `armeabi-v7a` 32 bits. La version d’origine est obsolète. Évitez les anciennes versions de Bromite. Elles présentent des régressions avec les proxys inverses.

Le moteur de rendu intégré utilise ce même WebView et nécessite donc aussi cette mise à jour. L’équipe du projet n’a validé aucune version ni méthode d’installation sur ce réveil.

Utilisez des tableaux de bord légers, par exemple une horloge de chevet ou des cartes de type tuile compactes adaptées à l’écran de 480×800. Avec 1 Go de RAM, un tableau de bord chargé ou affiché en même temps qu’un flux de caméra peut amener Android à fermer des applications.

<a id="vendor-packages"></a>

## Paquets du fabricant

Si vous utilisez Panel Assistant comme lanceur, vous pouvez désactiver sans risque les paquets d’origine suivants :

- `com.google.assistant.launcher`
- `com.google.android.apps.mediashell` (récepteur Cast)
- `com.google.assistant.core`
- `com.google.assistant.display.android.updater`
- `com.google.android.marvin.talkback`
- `com.lenovo.mdm.admin.agent` (`lenovoAdminAgent`) et `com.tonly.helios.ota` (`AsseccoryOTA`, mises à jour OTA du socle)

Gardez `com.google.oem` activé, sauf si vous avez vérifié que votre réveil ne l’utilise pas.

<a id="hardware-and-software"></a>

## Matériel et logiciel

|                                    |                                                                                                                                                                                            |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Critère d’identification du profil | Modèle `lenovocd-24502f`                                                                                                                                                                   |
| SoC                                | MediaTek MT8167S (`mt8167s-som`)                                                                                                                                                           |
| Android                            | Android 10 Go (API 29, `QP1A.190711.020`, `user/release-keys`, `ro.config.low_ram=true`)                                                                                                   |
| ABI de l’espace utilisateur        | `armeabi-v7a` 32 bits uniquement (`ro.product.cpu.abilist64` est vide). Les applications `arm64-v8a` ne peuvent pas s’exécuter                                                             |
| Écran                              | 480×800 WVGA, 4,0 pouces, `ro.sf.lcd_density=240`                                                                                                                                          |
| RAM                                | 1 Go (`low_ram`)                                                                                                                                                                           |
| Accès root                         | Aucun (`su_form: none`, `app_can_su: false`)                                                                                                                                               |
| Capteurs                           | Capteurs Android de luminosité ambiante et de proximité à deux sources (`stk3x1x` / `ltr559`), plus un accéléromètre détectant les tapotements pour reporter l’alarme (`mc3416` / `da213`) |
| Commandes physiques                | Boutons de réglage du volume (+ et −) et interrupteur coulissant à l’arrière pour couper le micro (commande active à l’état bas) (`KEY_MICMUTE`, code de touche 248)                       |
| Caméra, relais et radios           | Aucune caméra frontale (`camera: false`), aucun relais intégré ni radio Zigbee ou Thread                                                                                                   |
| Extinction de l’écran              | `brightness-zero` par défaut (Android 10 Go d’origine prend également en charge la mise en veille standard)                                                                                |

Le magasin de certificats système contient `ISRG Root X1` (`6187b673.0`), mais pas `ISRG Root X2` (`8794b4e3.0`).
