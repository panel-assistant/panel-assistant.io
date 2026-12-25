---
title: Shelly Wall Display (modèle d’origine)
description: Caractéristiques matérielles du Shelly Wall Display d’origine, un panneau MT6580 de 4 pouces sous Android 7, nom de code Stargate.
vendor: Shelly
model: Wall Display (modèle d’origine)
soc: MT6580
android: '7.0'
screen: 4 pouces, 480 × 480
support: Recherche
root: Non établi, compilation de base userdebug, accès non confirmé
webview_ships_with: 'Version d’usine non établie'
webview_can_reach: 'Chromium 119.0.6045.194 via le ZIP WebView officiel de Shelly, dernière version majeure compatible avec Android 7'
released: '2023-09 (est.)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (modèle d’origine)
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Panel Assistant ne peut pas être installé sur ce modèle.** Ce modèle fonctionne sous Android 7.0. La version minimale requise est Android 8.0. Avec le micrologiciel 2.3.0 ou ultérieur, vous pouvez tout de même utiliser le [navigateur Home Assistant intégré de Shelly](/fr/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware).

Aucun exemplaire de ce modèle n’a été testé. Vous trouverez le micrologiciel et les mises à jour sur la [page de la famille Wall Display](/fr/hardware/panels/shelly/).

<a id="initial-debugging-access"></a>

## Accès initial au débogage

Aucune méthode d’activation du débogage USB n’est confirmée sur ce modèle. La possibilité d’utiliser ADB en réseau sur le port TCP 5555 sans ordinateur n’est pas établie non plus.

La [procédure du X2i](/fr/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) n’est confirmée que sur le X2i. Un micrologiciel commun ne prouve pas qu’elle fonctionne sur ce modèle. Demandez à Shelly la procédure pour votre modèle et votre micrologiciel.

<a id="specification"></a>

## Caractéristiques techniques

|                                |                                                                                                                                                                                                                                               |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modèle                         | SAWD-0A1XX10EU1                                                                                                                                                                                                                               |
| Micrologiciel                  | Nom de code **Stargate**, identifiant d’appareil `k400_mt6580_32_n`, ancienne branche OTA **WallDisplay** commune avec le [X2](/fr/hardware/panels/shelly/wall-display-x2/)                                                                   |
| SoC                            | MediaTek **MT6580**                                                                                                                                                                                                                           |
| Écran                          | **Carré de 480×480**, 4 pouces                                                                                                                                                                                                                |
| Android                        | 7.0                                                                                                                                                                                                                                           |
| ABI                            | armeabi-v7a                                                                                                                                                                                                                                   |
| Audio                          | La présence d’un **microphone** ou d’un **haut-parleur** n’est pas établie                                                                                                                                                                    |
| Capteurs                       | Température, humidité et lumière ambiante documentées. Accès via l’API Android non vérifié                                                                                                                                                    |
| Relais                         | 1 sortie                                                                                                                                                                                                                                      |
| WebView (moteur du navigateur) | Absent de l’OTA standard. Le [ZIP distinct de Shelly](/fr/hardware/panels/shelly/#webview) installe `com.google.android.webview` **119.0.6045.194**, la version la plus récente pour Android 7                                                |
| Accès root (contrôle total)    | Non établi. L’OTA déclare une compilation de base `userdebug` (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), donc `adb root` pourrait fonctionner **si** adb peut se connecter. Cela n’a pas été confirmé sur un exemplaire. |
| Commercialisation              | Septembre 2023 (est.). Première présentation à l’IFA Berlin ce même mois ([Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/))                            |

## Source

[Shelly Wall Display — base de connaissances](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
