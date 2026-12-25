---
title: Lenovo Smart Display 7, 8 et 10
description: Profils communautaires pour les Lenovo Smart Display 7 (ivy), 8 (amber) et 10 (blueberry) préparés par leur propriétaire.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Ces profils fonctionnent uniquement sur les écrans dont le propriétaire a déjà installé une version `userdebug` d’Android Things 8.1. Le logiciel d’origine verrouillé n’est pas pris en charge et aucun des deux profils ne lui correspond. Panel Assistant ne déverrouille ni ne flashe ces écrans.

Ces profils reposent sur une analyse du micrologiciel et n’ont pas été testés sur le matériel. L’application du panneau ne les sélectionne jamais automatiquement.

<a id="import-the-profile"></a>

## Importer le profil

Les deux profils nécessitent Panel Assistant 1.1.

1. Comparez les caractéristiques de votre panneau aux **Critères à remplir tous** ci-dessous, sans tenir compte des majuscules. Le bouton **Vérifier** de l’étape 3 ne vérifie pas ces critères.

   La [page des profils communautaires](/fr/reference/profiles/community/#trying-a-community-profile-safely) indique où trouver les principales caractéristiques. Pour `oem_product_name`, exécutez `adb shell getprop ro.oem.product.name`.

2. Téléchargez le fichier correspondant à votre modèle depuis [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial).
3. Pour l’importer, suivez les [étapes indiquées pour les profils communautaires](/fr/reference/profiles/community/#trying-a-community-profile-safely).
4. Activez-le uniquement lorsque vous pouvez voir et toucher le panneau.

<a id="models-and-match-rules"></a>

## Modèles et critères de correspondance

|                         | Smart Display 8 (`amber`) et 10 (`blueberry`)                                                                                                                                                                      | Smart Display 7 (`ivy`)                                                                                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fichier du profil       | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                         | `community-lenovo-smart-display-7.yaml`                                                                                                                   |
| Numéros de modèle       | `SD-8501F` (8 pouces), `SD-X701B` / `SD-X701F` (10 pouces)                                                                                                                                                         | `CD-17302F` (7 pouces)                                                                                                                                    |
| Critères à remplir tous | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`, `sd-x701b` ou `sd-x701f` + `build_display` commençant par `oimk` + `build_type: userdebug` ou `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` commençant par `oimc` + `build_type: userdebug` ou `eng` |
| Puce                    | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8 cœurs Cortex-A53                                                                                                                                                | MediaTek `MT8167S` (carte `mt8516`)                                                                                                                       |
| Android                 | Android Things 8.1 (`OIMK`, API 27)                                                                                                                                                                                | Android Things 8.1 (`OIMC`, API 27)                                                                                                                       |
| Écran                   | 800×1280 (8,0 pouces) ou 1200×1920 (10,1 pouces)                                                                                                                                                                   | 600×1024 (7,0 pouces)                                                                                                                                     |

Sur les trois modèles :

- **Applications :** uniquement en `armeabi-v7a` 32 bits.
- **Capteur de luminosité :** `TYPE_LIGHT` via `com.google.android.things.sparrow.oem` (VCNL4200 sur le 7).
- **Extinction de l’écran :** le micrologiciel refuse la mise en veille normale. Le profil utilise donc `brightness-zero`. Le rétroéclairage s’éteint complètement. Touchez l’écran pour le réveiller. Sur les modèles 8 et 10, couper l’alimentation de l’écran désactive aussi le réveil tactile.
- **WebView :** `com.android.webview` uniquement, jusqu’à Chromium 138.

Un modèle de 8 pouces peut s’identifier comme `Lenovo Smart Display 10`. Le même profil couvre les deux tailles.

Deux versions ne correspondent à aucun des profils :

- **M10 japonais (`SD-X501F`) :** impossible de diffuser du son par un haut-parleur.
- **Smart Display 7 sous `ivy-aosp81` :** vous devez créer votre propre copie du profil. Adaptez les critères de correspondance, la méthode d’extinction de l’écran, les recommandations sur les paquets et la limite de version de WebView. Cette version prend en charge la mise en veille Android standard.

<a id="packages-you-can-disable"></a>

## Paquets que vous pouvez désactiver

Ne désactivez jamais `com.google.android.things.sparrow.oem`. Sans ce paquet, le capteur de luminosité et les boutons de volume cessent de fonctionner. Sur les modèles 8 et 10, laissez également `com.google.assistant.gallium.client.androidthingshost` activé.

Vous pouvez désactiver ces paquets sans risque sur les trois modèles :

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

Vous pouvez désactiver les paquets suivants sans risque uniquement sur les modèles indiqués :

- **Smart Display 8 et 10 :** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7 :** `com.google.android.apps.quartz` et `com.google.assistant.core`

<a id="known-problems"></a>

## Problèmes connus

- **WebView obsolète :** [mettez à jour WebView](/fr/hardware/guides/update-the-webview/). Le moteur de rendu intégré à l’application l’utilise aussi. Le guide ne mentionne aucune version dont la compatibilité avec ces écrans est confirmée.
- **Certificats Let’s Encrypt :** le système ne possède pas le certificat `ISRG Root X2`. Un proxy inverse devrait fournir le certificat par défaut dont la chaîne mène à `ISRG Root X1`.
- **Volume du microphone trop faible pour la commande vocale sur les modèles 8 et 10 :** modifiez `/system/etc/mixer_paths.xml`. Ajoutez `DEC1 Volume=108` et `DEC2 Volume=108` à `speaker-dmic-endfire-TERT_MI2S_TX`.
- **Clavier à l’écran absent :** sur le `SD-X701B` de 10 pouces sous `OIMK`, le clavier de Lenovo peut ne pas s’afficher. Utilisez une autre application de clavier ou configurez le Wi-Fi via ADB.
- **Décalage d’une heure :** le passage à l’heure d’été peut être incorrect tant que vous n’avez pas mis à jour `/system/usr/share/zoneinfo/tzdata`.
