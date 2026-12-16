---
title: Lenovo Smart Display 7, 8 et 10
description: Analyse des profils réservés au catalogue communautaire pour les Lenovo Smart Display 7 (ivy), 8 (amber) et 10 (blueberry) préparés par leur propriétaire.
sourceCommit: 7ecc99a0a7fea1356f88108b00aede55206eacf4
---

:::caution
Ces profils communautaires à importer reposent sur une analyse statique du micrologiciel de versions `userdebug` d’Android Things 8.1 (`OIMK` / `OIMC`) préparées par le propriétaire. Ils sont réservés au catalogue communautaire. Le projet ne les inclut pas, ne les sélectionne pas automatiquement et ne les a pas validés sur le matériel. Panel Assistant ne fournit aucun outil de déverrouillage du chargeur d’amorçage, de chargement EDL ou de flashage. La préparation, la récupération et la maintenance des ROM restent hors du périmètre du projet.
:::

Les écrans connectés Lenovo sous Android Things dont les services cloud ont été abandonnés se répartissent en deux familles matérielles. Elles partagent un espace utilisateur Android 8.1 (API 27) exclusivement 32 bits en `armeabi-v7a` et le comportement des périphériques Android Things. Les modèles 8 et 10 pouces (`amber` et `blueberry`) utilisent un Qualcomm Snapdragon 624. Le modèle 7 pouces (`ivy`) utilise un MediaTek MT8167S.

|                                     | Smart Display 8 (`amber`) et 10 (`blueberry`)                                                                                                                                            | Smart Display 7 (`ivy`)                                                                                                                                                               |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fichier du profil                   | `community-lenovo-smart-display-8-10.yaml` (dans Panel Assistant 1.1, sous [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) | `community-lenovo-smart-display-7.yaml` (dans Panel Assistant 1.1, sous [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) |
| Numéros de modèle                   | `SD-8501F` (8 pouces), `SD-X701B` / `SD-X701F` (10 pouces), `SD-X501F` (M10 japonais, sans amplificateur de haut-parleur)                                                                | `CD-17302F` (7 pouces)                                                                                                                                                                |
| Critères d’identification du profil | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                           | `model: iot_mt8167s_xl` + `device: mt8167s_xl`, ou `oem_product_name: cd-17302f`, ou `model: cd-17302f`                                                                               |
| SoC                                 | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8 cœurs Cortex-A53                                                                                                                      | MediaTek `MT8167S` (carte `mt8516`)                                                                                                                                                   |
| Android et ABI                      | Android Things 8.1 (`OIMK`, API 27, `userdebug`), `armeabi-v7a` uniquement                                                                                                               | Android Things 8.1 (`OIMC`, API 27, `userdebug`) ou version communautaire `ivy-aosp81`, `armeabi-v7a` uniquement                                                                      |
| Écran                               | 800×1280 (8,0 pouces, `amber`) ou 1200×1920 (10,1 pouces, `blueberry`)                                                                                                                   | 600×1024 (7,0 pouces, `ivy`)                                                                                                                                                          |
| Luminosité ambiante                 | `TYPE_LIGHT` Android via `com.google.android.things.sparrow.oem`                                                                                                                         | `TYPE_LIGHT` du VCNL4200 via `com.google.android.things.sparrow.oem` (`OIMC`) ou le pilote `ivy-aosp81`                                                                               |
| Extinction de l’écran               | `brightness-zero` (rétroéclairage à 0 et masque noir permettant le réveil par appui)                                                                                                     | `brightness-zero` avec `OIMC`. Mise en veille Android standard disponible avec `ivy-aosp81`                                                                                           |
| WebView et TLS                      | `com.android.webview` uniquement (`armeabi-v7a`, jusqu’à Chromium 138) ou moteur de rendu intégré. `ISRG Root X1` présent, `ISRG Root X2` absent                                         | `com.android.webview` uniquement (`armeabi-v7a`, jusqu’à Chromium 138) ou moteur de rendu intégré. `ISRG Root X1` présent, `ISRG Root X2` absent                                      |

<a id="scope-and-owner-provisioned-boundary"></a>

## Périmètre et préparation par le propriétaire

Panel Assistant ne déverrouille jamais les chargeurs d’amorçage, ne lance pas de chargeurs EDL et ne flashe aucune partition système. Ces profils s’appliquent uniquement à un appareil sur lequel le propriétaire a déjà installé un système Android Things 8.1 `userdebug` (`OIMK` / `OIMC`) ou un système AOSP complet communautaire (`ivy-aosp81`). Le micrologiciel de série verrouillé n’est pas pris en charge.

<a id="screen-off-and-wake-behaviour"></a>

## Extinction et réveil de l’écran

Sur les versions Android Things `OIMK` et `OIMC`, `PowerManagerService` rejette toutes les demandes de mise en veille (`goToSleep()` et `lockNow()`). Couper l’alimentation de la dalle Himax MIPI-DSI sur `amber` et `blueberry` désactive aussi le réveil tactile. Les deux profils communautaires utilisent donc `brightness-zero`. Le rétroéclairage à `0` s’éteint complètement, tandis qu’un masque noir plein écran maintient le tactile actif pour le réveil par appui. Les propriétaires qui utilisent le système AOSP complet communautaire (`ivy-aosp81`) sur le modèle 7 pouces disposent de la mise en veille Android standard s’ils souhaitent modifier le réglage localement.

<a id="keep-list-and-package-disable-recommendations"></a>

## Paquets à conserver et désactivations recommandées

Les deux profils contiennent des désactivations facultatives et recommandées pour les paquets inutilisés de l’interface et de la télémétrie Google et Android Things. Le service de gestion des périphériques du fabricant reste actif.

- **Ne désactivez jamais `com.google.android.things.sparrow.oem`.** Sur Android Things `OIMK` et `OIMC`, `sparrow.oem` héberge le pilote PIO en espace utilisateur d’Android Things pour le capteur de luminosité ambiante (dont le VCNL4200 sur `ivy`) et les boutons physiques de volume. Sa désactivation rend la mesure de luminosité ambiante et les touches physiques de volume inopérantes. Sur `OIMK`, laissez également `com.google.assistant.gallium.client.androidthingshost` activé.
- **Désactivation possible sur `amber` / `blueberry` (`OIMK`).** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` et `com.google.android.things.customcheckin`.
- **Désactivation possible sur `ivy` (`OIMC`).** `com.google.android.apps.quartz`, `com.google.assistant.core`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` et `com.google.android.things.customcheckin`.

<a id="hardware-notes-and-known-quirks"></a>

## Caractéristiques matérielles et particularités connues

- **Distinguer le 8 pouces (`amber`) du 10 pouces (`blueberry`).** Les propriétaires utilisent souvent l’image `OIMK` du 10 pouces `blueberry` sur le 8 pouces `amber`. Ainsi, `ro.oem.product.model` indique `Lenovo Smart Display 10` sur les deux appareils. Le profil compare `ro.product.model=iot_msm8x53_som`, `ro.product.device=msm8x53_som` et `ro.oem.product.brand=Lenovo`, ce qui exclut les appareils `iot_msm8x53_som` d’autres marques. Il distingue les modèles 8 et 10 pouces par la résolution physique de la dalle (`800×1280` ou `1200×1920`).
- **Variante M10 japonaise sans son sur haut-parleur.** Le `SD-X501F` (M10 japonais) associe la carte `blueberry` à une dalle de 8 pouces et ne possède pas d’amplificateur de haut-parleur. La lecture audio sur le haut-parleur est donc indisponible.
- **Gain du microphone sur `amber` / `blueberry` (`mixer_paths.xml`).** Le fichier d’origine `/system/etc/mixer_paths.xml` ne définit ni `DEC1 Volume` ni `DEC2 Volume` sur `speaker-dmic-endfire-TERT_MI2S_TX`. Le gain par défaut de 0 dB est trop faible pour la détection du mot d’activation ou la capture vocale dans Assist. Pour utiliser la capture vocale sur les versions `userdebug`, le propriétaire doit ajouter `DEC1 Volume=108` et `DEC2 Volume=108` dans `/system/etc/mixer_paths.xml`.
- **Espace utilisateur `armeabi-v7a` 32 bits uniquement et certificats TLS.** `ro.product.cpu.abilist64` est vide sur les trois modèles. Les APK et paquets natifs 64 bits `arm64-v8a` ne peuvent donc pas s’exécuter. Les mises à jour de WebView système se limitent aux versions `armeabi-v7a` de `com.android.webview` jusqu’à Chromium 138 sous Android 8.1 (API 27). Sinon, utilisez le moteur de rendu intégré en version `armeabi-v7a`. Le magasin de certificats système contient `ISRG Root X1` (`6187b673.0`), mais pas `ISRG Root X2` (`8794b4e3.0`). Les proxys inverses qui servent des certificats Let’s Encrypt doivent donc servir le certificat dont la chaîne par défaut mène à `ISRG Root X1`.
- **Clavier et base des fuseaux horaires.** Sur le `SD-X701B` de 10 pouces sous `OIMK`, le clavier à l’écran de Lenovo peut ne pas s’afficher. Utilisez un autre clavier (IME) ou configurez le Wi-Fi via ADB. Les versions d’origine `OIMK` (2021) et `OIMC` (2019) contiennent des fichiers `/system/usr/share/zoneinfo/tzdata` figés. L’heure affichée peut être décalée d’une heure pendant la période d’heure d’été tant que le propriétaire n’a pas actualisé ces données.

<a id="first-activation"></a>

## Première activation

Suivez la [procédure du catalogue communautaire](/fr/reference/profiles/community/) pour importer `community-lenovo-smart-display-8-10.yaml` ou `community-lenovo-smart-display-7.yaml` depuis [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) (disponible dans Panel Assistant 1.1). Vérifiez que l’aperçu correspond aux caractéristiques de l’appareil. Activez ensuite le profil pendant que vous pouvez voir et toucher le panneau.
