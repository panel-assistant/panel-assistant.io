---
title: Sonoff NSPanel Pro 120P
description: Caractéristiques du Sonoff NSPanel Pro 120P, un panneau Rockchip RK3326-S de 750×1334 en orientation portrait avec radio Zigbee intégrée.
vendor: Sonoff
model: NSPanel Pro 120P
soc: Rockchip RK3326-S
android: '8.1'
screen: 4,7 pouces, 750 × 1334, portrait, paysage disponible
support: Complète
root: userdebug, sans mot de passe adb ; su pour éteindre le rétroéclairage
webview_ships_with: 'Chromium 129.0.6668.70 sur le micrologiciel 4.0.12 ; version inconnue pour les autres micrologiciels'
webview_can_reach: 'Chromium 138 — installation manuelle vérifiée sur un micrologiciel userdebug ouvert ; version majeure maximale sous Android 8/9'
released: '2024-08 (est.)'
evidence: [bench, open, firmware, documented, owners]
sidebar:
  label: NSPanel Pro 120P
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Le **120P** est la variante haute de la gamme [Sonoff NSPanel Pro](/fr/hardware/panels/sonoff/), nommée d’après le boîtier mural européen de 120 mm. Il est entièrement pris en charge.

La [page du NSPanel Pro](/fr/hardware/panels/sonoff/) présente l’accès root, la mise à jour du WebView et Zigbee. Pour choisir entre les deux formats, [comparez-le au 86P carré](/fr/hardware/panels/sonoff/#variants-86p-and-120p).

<a id="turn-on-debugging"></a>

## Activer le débogage

Pour installer des applications depuis votre ordinateur, suivez la [procédure adb du NSPanel Pro](/fr/hardware/panels/sonoff/#gaining-adb-and-root-access). Essayez d’abord la procédure réseau. La disponibilité d’adb sur le réseau (port TCP 5555) dépend du micrologiciel installé.

:::caution
Sur un exemplaire du 120P, l’alimentation du panneau par son port USB a déclenché une mise à jour d’usine qui a effacé ses applications et ses réglages. N’utilisez l’USB que si l’accès réseau est indisponible et que vous êtes prêt à reconfigurer le panneau. Le port est caché à l’intérieur du boîtier.
:::

<a id="specification"></a>

## Caractéristiques techniques

|          |                                                                                                                                                                                                 |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | Rockchip **RK3326-S** (`ro.board.platform=rk3326`, arbre de périphériques `rockchip,px30`)                                                                                                      |
| CPU      | 4× **Cortex-A35** jusqu’à **1,512 GHz** (408 MHz au repos)                                                                                                                                      |
| GPU      | **Mali-G31**                                                                                                                                                                                    |
| Écran    | **750×1334** en portrait, **240 dpi** (forçage à 250) ; paysage disponible ; environ 1 cm plus étroit et plus long que le [86P](/fr/hardware/panels/sonoff/nspanel-pro-86p/)                    |
| RAM      | **2 Go** (environ 1960 Mo utilisables)                                                                                                                                                          |
| Stockage | eMMC ; `/data` environ 3,5 Go                                                                                                                                                                   |
| Android  | 8.1 (API 27)                                                                                                                                                                                    |
| ABI      | arm64-v8a                                                                                                                                                                                       |
| Radios   | **Zigbee 3.0** (coordinateur Silicon Labs EFR32, voir [Passerelle Zigbee](/fr/hardware/panels/sonoff/#zigbee-gateway)), Wi-Fi, Bluetooth. Pas de NFC, d’IR, d’Ethernet ni de réseau cellulaire. |
| Audio    | **Microphone** et **haut-parleur** intégrés ; le microphone fonctionne avec l’[assistant vocal](/fr/manage/voice-assistant/)                                                                    |
| Sortie   | Vers le 14 août 2024 (est., [haade.fr](https://haade.fr/en/blog/special-discount-new-sonoff-nspanel-pro-120-on-itead-site))                                                                     |

En matière de performances, la gamme NSPanel Pro constitue l’**entrée de gamme** parmi les panneaux entièrement pris en charge. Consultez les [performances à attendre de votre tableau de bord](/fr/hardware/panels/sonoff/#performance-expectations) et le [comparatif des performances](/fr/hardware/#performance-comparison).

<a id="check-which-model-you-have"></a>

## Identifier votre modèle

Exécutez `adb shell getprop ro.product.version`. Sur un 120P, la réponse commence par `NSPanel120P_`. Ignorez `ro.product.model` et `ro.product.device` : le 86P renvoie lui aussi `px30_evb`.

<a id="firmware-differences"></a>

## Différences entre les micrologiciels

- **Proximité :** avec les micrologiciels 4.x, le capteur indique uniquement si l’objet est proche ou éloigné. Voir [Capteurs](/fr/hardware/panels/sonoff/#sensors-light-and-proximity-are-app-direct).
- **ROM complète :** seule la version **4.0.12** figure comme ROM complète sur la [page des micrologiciels](/fr/hardware/firmware/nspanel-pro/). Les autres versions qui y figurent sont des mises à jour partielles (diff) ou limitées aux applications.

<a id="also-sold-as"></a>

## Également vendu sous les noms

NSPanel Pro 120, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, SN_3326S, nspanel-pro-ver120. Le 86P est lui aussi vendu sous le nom Gen1. Le [NSPanel Pro Gen2](/fr/hardware/panels/sonoff/nspanel-pro-gen2-86/) et les cartes Tuya S6E et T6E sont des matériels distincts.
