---
title: Sonoff NSPanel Pro 86P
description: Caractéristiques du Sonoff NSPanel Pro 86P, un panneau carré Rockchip PX30 de 480×480 avec radio Zigbee intégrée.
vendor: Sonoff
model: NSPanel Pro 86P
soc: Rockchip PX30
android: '8.1'
screen: 4 pouces, 480 × 480, portrait uniquement
support: Complète
root: userdebug, sans mot de passe adb ; su pour éteindre le rétroéclairage
webview_ships_with: 'Chromium 107 sur les micrologiciels 1.5.0 et 3.5.1 ; 131 sur la version 4.0.12'
webview_can_reach: 'Chromium 138 — installation manuelle vérifiée sur un micrologiciel userdebug ouvert ; dernière version majeure compatible avec Android 8/9'
released: '2022-09 (est.)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 86P
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="turn-on-debugging"></a>

## Activer le débogage

Pour connecter un ordinateur, suivez les [étapes de débogage du NSPanel Pro](/fr/hardware/panels/sonoff/#gaining-adb-and-root-access) correspondant à votre micrologiciel. Essayez d’abord la procédure réseau, car le port USB se trouve à l’intérieur du boîtier. Si la connexion au panneau par le réseau échoue, suivez la procédure USB.

La [page du NSPanel Pro](/fr/hardware/panels/sonoff/) couvre également la mise à jour de WebView, la LED, les capteurs, Zigbee et les particularités du micrologiciel.

<a id="specifications"></a>

## Caractéristiques techniques

|          |                                                                                                                                                                                                            |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **PX30**                                                                                                                                                                                          |
| CPU      | 4× **Cortex-A35** jusqu’à **1,512 GHz**                                                                                                                                                                    |
| GPU      | **Mali-G31**                                                                                                                                                                                               |
| Écran    | **Carré de 480×480** (1:1), environ 4 pouces, 160 dpi (mdpi, environ 170 ppi physiques), 60 Hz, surface de **480×480 dp**                                                                                  |
| RAM      | **2 Go** (environ 1 960 Mo utilisables)                                                                                                                                                                    |
| Stockage | eMMC ; `/data` environ 3,5 Go                                                                                                                                                                              |
| Android  | 8.1 (API 27)                                                                                                                                                                                               |
| ABI      | arm64-v8a                                                                                                                                                                                                  |
| Radios   | **Zigbee 3.0** ([coordinateur Silicon Labs EFR32](/fr/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Pas de NFC, d’IR, d’Ethernet ni de réseau cellulaire.                                    |
| Audio    | **Microphone** et **haut-parleur** intégrés. Le microphone fonctionne avec l’[assistant vocal](/fr/manage/voice-assistant/)                                                                                |
| Sortie   | Les livraisons étaient prévues à partir du 20 septembre 2022 ([CNX Software](https://www.cnx-software.com/2022/08/12/sonoff-nspanel-pro-android-control-panel-doubles-as-wifi-zigbee-smart-home-gateway/)) |

La gamme NSPanel Pro offre les performances les plus modestes parmi les panneaux entièrement pris en charge. Consultez le [comparatif des performances](/fr/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Identifier votre modèle

Le **86P** est le NSPanel Pro carré de première génération, nommé d’après le boîtier mural européen de 86 mm. Le [120P](/fr/hardware/panels/sonoff/nspanel-pro-120p/) est le modèle haut et étroit. Le [NSPanel Pro Gen2 86](/fr/hardware/panels/sonoff/nspanel-pro-gen2-86/) est également carré, mais il dispose de deux relais et fonctionne sous Android 11.

- **Distinguer le 86P du 120P par logiciel :** exécutez `adb shell getprop ro.product.version`. Un 86P affiche `NSPanel86P_x.y.z`, ou `s6_android_x.y.z` sur certains micrologiciels. Ignorez `ro.product.model` et `ro.product.device` : les deux panneaux indiquent `px30_evb`.
- **Références Sonoff :** le **NSPanel86PW** est blanc et le **NSPanel86PB** est gris foncé ([liste des modèles Sonoff](https://sonoff.tech/en-us/pages/eu-data-act)).
- **Également vendu sous les noms :** NSPanel Pro 86 et NSPanel Pro Gen1. Le 120P est lui aussi vendu sous le nom Gen1.
- **Autres noms :** SN-RKPX30-NSP-01 et nspanel-pro. Certaines annonces du 86P indiquent NSPanel120P. Vérifiez donc que l’écran est carré.

Les cartes Tuya S6E et T6E utilisent un matériel différent de celui du NSPanel Pro. Une carte probablement de type S6E [affichait également `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) après le remplacement de son micrologiciel.

<a id="firmware"></a>

## Micrologiciel

Les ROM complètes sont répertoriées jusqu’à la version **3.0.0** ainsi que pour la version **4.0.12**. Les autres versions figurant sur la [page des micrologiciels](/fr/hardware/firmware/nspanel-pro/) sont des mises à jour différentielles ou limitées aux applications.

Le micrologiciel **4.0.12** a rétabli les [mesures de distance du capteur de proximité](/fr/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct) sur le 86P.
