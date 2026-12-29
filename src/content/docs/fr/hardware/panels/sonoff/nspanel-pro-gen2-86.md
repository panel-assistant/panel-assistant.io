---
title: Sonoff NSPanel Pro Gen2 86
description: Caractéristiques matérielles du Sonoff NSPanel Pro Gen2 86, le NSPanel Pro à deux relais qui partage la plateforme Rockchip et la branche de micrologiciel du 86P.
vendor: Sonoff
model: NSPanel Pro Gen2 86
soc: Rockchip RK3326-S
android: '11'
screen: 3,95 pouces, 480 × 480
support: Rapport d’un propriétaire uniquement
root: Oui, build userdebug avec su (rapport d’un propriétaire)
webview_ships_with: '131.0.6778.200 sur le firmware 4.10.0 (selon un propriétaire)'
webview_can_reach: '155.0.8059.39 avec adb install (selon un propriétaire)'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (dual relay)
    firmware:
      build: ns_relay_4.6.0 and ns_relay_4.7.0 (two units), product PX30_Android11, userdebug
      android: '11'
    software:
      appVersion: 1.0.6
      appBuild: '2841'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: nspanel-pro-gen2
      revision: 1.0.1
    results:
      - behavior: dashboard
        outcome: untested
        notes: Le rapport porte sur le matériel et la proximité. Il ne décrit pas le tableau de bord.
      - behavior: proximity
        outcome: fails
        notes: Avec le profil NSPanel Pro de première génération, Android détectait le capteur de proximité comme un capteur binaire. Après le passage des deux appareils au profil Gen2 avec la version 1.0.6, l’étalonnage enregistré ne s’appliquait plus et la configuration guidée n’a pas pu être menée à terme. La valeur brute de /sys/class/st_psensor/psensor_value varie avec la distance.
    limitations:
      - L’application Sonoff du panneau retirait le service d’accessibilité de Panel Assistant au démarrage. Le propriétaire laisse donc l’application Sonoff désactivée.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

<a id="initial-debugging-access"></a>

## Accès initial au débogage

1. Activez le **mode développeur eWeLink** dans l’application eWeLink de votre téléphone, pas sur le panneau. Suivez la [procédure pour le micrologiciel 1.3.2 et les versions ultérieures](/fr/hardware/panels/sonoff/#gaining-adb-and-root-access), car l’emplacement du port USB du Gen2 n’est pas documenté.
2. Cette opération active **ADB sur le réseau via le port TCP 5555** et le débogage USB. Les deux se réactivent à chaque redémarrage.
3. [Installez l’application via le réseau](/fr/install/installing-ha-paneld/#over-the-network).

Cette procédure de débogage a été confirmée par examen des versions `4.8.0` à `4.9.6` du micrologiciel international, sans essai sur un panneau. Seuls des propriétaires de panneaux sous `4.6.0` et `4.7.0` ont signalé avoir vérifié cette procédure sur des panneaux réels. Si un panneau se bloque, consultez [Récupérer un panneau bloqué](/fr/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Ce qui fonctionne

- **Installation :** un propriétaire a indiqué que l’installation s’était déroulée sans problème et que l’application fonctionnait avant la version 1.0.5 de l’application du panneau. Un propriétaire a également installé la version 1.0.6 sur deux panneaux.
- **Relais :** à partir de la version 1.0.5, l’application Panel Assistant du panneau reconnaît le Gen2 et commande les deux relais. Ils apparaissent sous les noms `switch.<panel>_relay_1` et `_relay_2`.
- **Zigbee :** l’application du panneau ne permet pas de commander Zigbee sur le Gen2. Vous perdez le [commutateur du routeur Zigbee](/fr/hardware/panels/sonoff/#zigbee-gateway) du 86P, qui permet d’étendre un réseau Zigbee.
- **Proximité (réveil à votre approche) :** utilisez la version 1.0.7 ou ultérieure de l’application du panneau, puis lancez la [configuration guidée](/fr/manage/adaptive-proximity/#guided-setup). Cette version ajoute les capteurs de luminosité et de proximité au profil Gen2 et peut réutiliser un étalonnage compatible déjà enregistré.
- **Proximité avec la version 1.0.6 :** un propriétaire n’a pas pu terminer la configuration sur deux panneaux après leur passage du profil de première génération au profil Gen2. Aucun rapport de propriétaire présenté ici ne porte sur la version 1.0.7.

Si votre Gen2 se comporte différemment, envoyez un [rapport de bogue ou d’assistance](https://github.com/panel-assistant/android/issues/new/choose).

<a id="specifications"></a>

## Caractéristiques techniques

Commercialisé pour les boîtes d’encastrement européennes de 86 mm sous le nom NSPanel Pro Gen2, en noir (NSPanel86PB-Relay) et en blanc (NSPanel86PW-Relay). Le 86P, plus ancien, fonctionne sous Android 8.1.

|          |                                                                                                                                                         |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S**, 4× Cortex-A35 jusqu’à 1,5 GHz, Mali-G31 (annoncé)                                                                                |
| Écran    | **Carré, 480×480**, 3,95 pouces (annoncé)                                                                                                               |
| RAM      | 2 Go (annoncés)                                                                                                                                         |
| Stockage | 32 Go eMMC (annoncés)                                                                                                                                   |
| Android  | **11** (API 30), build `userdebug` avec `su`, SELinux en mode permissif (rapport d’un propriétaire)                                                     |
| Relais   | **Deux**, 5 A par canal et 10 A de charge résistive totale (annoncés)                                                                                   |
| Radios   | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, contre un MG21 sur le [86P](/fr/hardware/panels/sonoff/nspanel-pro-86p/)), Wi-Fi double bande, Bluetooth LE |
| Audio    | **Microphone** et **haut-parleur** (annoncés). Le microphone a réussi le test vocal sur les deux appareils d’un propriétaire                            |
| Capteurs | Luminosité et proximité (annoncés)                                                                                                                      |
| Source   | [Page produit de Sonoff](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)                      |

<a id="reported-by-an-owner"></a>

## Observations rapportées par un propriétaire

Dans [android #227](https://github.com/panel-assistant/android/issues/227), fxsml a communiqué les observations suivantes sur deux appareils.

|                                                           | Gen2 86 (les deux appareils)                                                                                                   |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Micrologiciel                                             | `ns_relay_4.6.0` sur l’un, `ns_relay_4.7.0` sur l’autre                                                                        |
| Produit                                                   | `PX30_Android11`                                                                                                               |
| Luminosité et proximité                                   | `2-0048` : `ls_stk3acx` et `ps_stk3acx` (Sensortek)                                                                            |
| Tactile                                                   | `1-002e` : `chsc_cap_touch`                                                                                                    |
| Signal de proximité                                       | Valeur binaire 0 ou 1 via le capteur Android. Valeur brute sur une plage de valeurs dans `/sys/class/st_psensor/psensor_value` |
| [System WebView](/fr/hardware/guides/update-the-webview/) | 131.0.6778.200 installée                                                                                                       |

La valeur du capteur de proximité au repos diffère d’un appareil à l’autre. Seul compte donc l’écart par rapport à la valeur au repos.

Un autre propriétaire, pete1, [indique sur le forum eWeLink](https://forum.ewelink.cc/t/209666) que le firmware `4.10.0` intègre WebView 131.0.6778.200. Après son remplacement par la version 155.0.8059.39 avec `adb install`, l’application Home Assistant a cessé de planter.
