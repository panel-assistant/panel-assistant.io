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
webview_ships_with: '131.0.6778.200 sur les deux appareils d’un propriétaire ; version d’origine non confirmée'
webview_can_reach: 'Non établi pour ce modèle'
evidence: [firmware, documented, platform]
ownerReports:
  - schemaVersion: 1
    id: android-227-two-relay-units
    source: https://github.com/panel-assistant/android/issues/227
    observed: '2026-11-30'
    model:
      manufacturer: Sonoff
      name: NSPanel Pro Gen2 86 (deux relais)
    firmware:
      build: ns_relay_4.6.0 et ns_relay_4.7.0 (deux appareils), produit PX30_Android11, userdebug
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
        notes: Le capteur fonctionnait comme capteur Android binaire avec le profil NSPanel Pro de première génération. Après le passage des deux appareils au profil Gen2 avec la version 1.0.6, l’étalonnage enregistré ne s’appliquait plus et la configuration guidée n’a pas pu être menée à terme. La valeur brute de /sys/class/st_psensor/psensor_value varie avec la distance.
    limitations:
      - L’application Sonoff du panneau retirait le service d’accessibilité de Panel Assistant au démarrage. Le propriétaire laisse donc l’application Sonoff désactivée.
sidebar:
  label: NSPanel Pro Gen2 86
  order: 3
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Un nouveau produit commercialisé sur la même plateforme.** Le Gen2 86 est le modèle à deux relais de la [gamme NSPanel Pro](/fr/hardware/panels/sonoff/). Il suit la même branche de versions de micrologiciel que le [86P](/fr/hardware/panels/sonoff/nspanel-pro-86p/), mais utilise Android 11 au lieu d’Android 8.1. Depuis la version 1.0.5 de l’application du panneau, il dispose de son propre profil NSPanel Pro Gen2, qui reconnaît le produit `PX30_Android11` du Gen2 et commande ses deux relais. Un propriétaire, fxsml, a installé Panel Assistant 1.0.6 sur deux appareils Gen2 et nous a communiqué les observations ci-dessous. Merci, fxsml. Si votre Gen2 présente des différences, vous pouvez nous aider en envoyant un [rapport de bogue ou d’assistance](https://github.com/panel-assistant/android/issues/new/choose).
:::

Sonoff commercialise le NSPanel Pro Gen2 86 comme un nouveau panneau pour les boîtes d’encastrement européennes de 86 mm, en noir (NSPanel86PB-Relay) et en blanc (NSPanel86PW-Relay). Par rapport au 86P, la plateforme reste la même et les composants changent : deux relais, une radio Zigbee plus récente et la variante RK3326-S de la puce Rockchip. Commencez par consulter la [page de la gamme](/fr/hardware/panels/sonoff/), qui couvre l’accès root, les mises à jour du WebView et la passerelle Zigbee. Signalez toute différence constatée sur un Gen2.

## Accès initial au débogage

Les versions examinées du micrologiciel international (`4.8.0` à `4.9.6`) utilisent la même procédure d’activation du mode développeur eWeLink que les [86P et 120P d’origine sous 4.x](/fr/hardware/panels/sonoff/#gaining-adb-and-root-access). Le mode développeur active **ADB réseau sur le port TCP 5555** et le débogage USB. Le micrologiciel enregistre ce réglage dans la partition Rockchip `vendor_storage` et le réapplique à chaque redémarrage.

Les seules vérifications sur du matériel en fonctionnement restent les retours d’un propriétaire sous `4.6.0` et `4.7.0`. Pour les versions `4.8.0` à `4.9.6`, le fonctionnement a été vérifié par examen du micrologiciel, sans essai sur banc. Si le panneau se bloque, consultez [Récupérer un panneau bloqué](/fr/hardware/guides/rescue-a-stuck-panel/).

<a id="also-sold-as"></a>

## Également vendu sous les noms

NSPanel Pro Gen2, NSPanel86PB-Relay, NSPanel86PW-Relay, NSPanel Pro Gen2 dual-channel relay smart home control panel, 86 type.

| Caractéristique | Détails                                                                                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC             | Rockchip **RK3326-S**, 4× Cortex-A35 jusqu’à 1,5 GHz, Mali-G31 (annoncé)                                                                                     |
| Écran           | **Carré, 480×480**, 3,95 pouces (annoncé)                                                                                                                    |
| RAM             | 2 Go (annoncés)                                                                                                                                              |
| Stockage        | 32 Go eMMC (annoncés)                                                                                                                                        |
| Android         | **11** (API 30), build `userdebug` avec `su`, SELinux en mode permissif (rapport d’un propriétaire)                                                          |
| Relais          | **Deux**, 5 A par canal et 10 A de charge résistive totale (annoncés). Commandés par le profil Gen2 à partir de la version 1.0.5 de l’application du panneau |
| Radios          | **Zigbee 3.0** (Silicon Labs EFR32**MG24**, contre MG21 sur le 86P), Wi-Fi double bande, Bluetooth LE                                                        |
| Capteurs        | Lumière et proximité, haut-parleur et microphone (annoncés)                                                                                                  |
| Source          | [Page produit de Sonoff](https://sonoff.tech/products/sonoff-nspanel-pro-gen2-dual-channel-relay-smart-home-control-panel-86-type)                           |

<a id="reported-by-an-owner"></a>

## Observations rapportées par un propriétaire

Dans [android #227](https://github.com/panel-assistant/android/issues/227), fxsml a communiqué ces observations sur deux Gen2 86 à relais, l’un sous le micrologiciel `ns_relay_4.6.0` et l’autre sous `ns_relay_4.7.0`. Elles concordent sur les deux appareils et diffèrent du [NSPanel Pro d’origine](/fr/hardware/panels/sonoff/) sur plusieurs points.

| Caractéristique      | Gen2 86 (les deux appareils)                                                                                   |
| -------------------- | -------------------------------------------------------------------------------------------------------------- |
| Micrologiciel        | `ns_relay_4.6.0` et `ns_relay_4.7.0`                                                                           |
| Android              | 11 (API 30), `userdebug`, `su` disponible, SELinux en mode permissif                                           |
| Produit              | `PX30_Android11`                                                                                               |
| Lumière et proximité | `2-0048` : `ls_stk3acx` et `ps_stk3acx` (Sensortek). Les panneaux d’origine utilisent `2-0046` `stk3a5x`       |
| Tactile              | `1-002e` : `chsc_cap_touch`                                                                                    |
| Signal de proximité  | Valeur binaire 0 ou 1 via le capteur Android. Valeur brute variable dans `/sys/class/st_psensor/psensor_value` |
| WebView système      | Version 131.0.6778.200 installée. On ne sait pas s’il s’agit de la version d’origine ou d’une mise à jour      |

La valeur de référence du capteur de proximité diffère entre les deux appareils, comme sur les panneaux d’origine. Seul compte donc l’écart par rapport à la valeur au repos. Sur l’appareil sous 4.7.0, la valeur brute était d’environ 5 780 sans personne devant, d’environ 7 950 avec une personne debout à distance d’utilisation et de 28 000 à 36 000 avec une main à environ 10 cm.

Avec la version 1.0.6, la configuration guidée de la proximité n’a abouti sur aucun des deux appareils après le passage du profil NSPanel Pro de première génération au profil Gen2. La version 1.0.7 de l’application du panneau inclut la révision 1.0.2 du profil Gen2, qui déclare le microphone ainsi que les capteurs de luminosité et de proximité. L’application peut également réutiliser un étalonnage de proximité compatible enregistré pour le même capteur sous le profil précédent. Le rapport sur les deux appareils est antérieur à ces changements.

<a id="what-carries-over-from-the-86p"></a>

## Ce que le Gen2 conserve du 86P

Sonoff distribue le micrologiciel des Gen2 et des panneaux d’origine sur la même branche de versions. La version 4.7.0 couvre les deux. <span lang="en">Before panel app 1.0.5 the panel app's NSPanel Pro profile matched on the RK3326 board name, so installation, the dashboard, screen control and the shared NSPanel Pro behaviour work as on the 86P, and an owner has confirmed this on a Gen2.</span> Depuis la version 1.0.5, le Gen2 a son propre profil, qui ajoute les relais. La version d’Android, la puce des capteurs et le contrôleur tactile diffèrent du 86P, comme indiqué ci-dessus.
