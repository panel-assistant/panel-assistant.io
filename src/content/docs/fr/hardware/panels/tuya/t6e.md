---
title: Tuya T6E
description: 'Caractéristiques matérielles, variantes commercialisées et limites du profil Panel Assistant pour le T6E Android de 4 pouces.'
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 pouces, 480 × 480
support: Non testé
sold_as:
  - brand: Smatek
    name: T6E
    note: 'Android 8.1 avec Zigbee Tuya'
  - brand: Zemismart
    name: T6E
    note: 'Panneau de 4 pouces pour le marché de l’Union européenne'
  - brand: Avatto
    name: T6E
    note: 'Version Android équipée d’un PX30'
  - brand: MOES
    name: T6E
    note: 'Version Android de 4 pouces'
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Avant l’achat, vérifiez que l’annonce indique **Rockchip PX30** et **Android 8.1**. Le fonctionnement de Panel Assistant n’a encore été vérifié sur aucun T6E.

Certains panneaux Tuya de 4 pouces d’apparence identique fonctionnent sous Linux et ne peuvent pas exécuter Panel Assistant. Les revendeurs proposent les deux variantes dans les mêmes annonces. Les modèles sous Linux portent souvent la référence `TPP01-Z` ou Smatek `P6EL` et disposent d’un Rockchip RK3308 et de 256 Mo de RAM.

<a id="hardware"></a>

## Matériel

Smatek indique les caractéristiques suivantes. Elles peuvent varier selon la marque.

- Écran mural encastrable de 4 pouces, 480 × 480
- 1 Go de RAM et 8 Go de stockage
- Wi-Fi à 2,4 GHz, Bluetooth Low Energy (BLE) et passerelle Zigbee Tuya
- Deux **microphones** et un **haut-parleur** de 1 W. Les fonctions vocales n’ont pas été testées

Sources : [Smatek](https://smatek.com/product/4-inch-smart-control-panel-t6e/), [Tuya](https://pages.tuya.com/iot/Touch-Control-Panel).

<a id="also-sold-as"></a>

## Autres appellations commerciales

- [Zemismart](https://www.zemismart.com/products/t6e) : panneau de 4 pouces pour le marché de l’Union européenne, en édition Tuya ou Alexa.
- Avatto : un modèle T6E est équipé d’un [PX30 et d’Android 8.1](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf). Un autre T6E, le [Smart Control Panel S](https://avattoeg.com/product/smart-control-panel-s/), fonctionne sous Linux sur un RK3308B-S.
- MOES : T6E Android de 4 pouces, d’après la [fiche d’un revendeur](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

<a id="panel-assistant-profile"></a>

## Profil Panel Assistant

Utilisez Panel Assistant 1.1 ou une version ultérieure. L’application reconnaît ces panneaux et applique l’un des deux profils expérimentaux suivants, encore non vérifiés sur des panneaux réels :

- `smatek-t6e-s6e` : Smatek T6E et modèle apparenté [S6E](/fr/hardware/panels/smatek/s6e/)
- `sznaner-px30` : Sznaner 86M de 4 pouces, FX de 6,8 pouces et F7 de 7 pouces

Ces profils ne pilotent ni les relais ni la radio Zigbee.

**Profil incorrect :** les versions antérieures à la 1.1 peuvent attribuer à un T6E ou à un S6E le nom et les réglages du Sonoff NSPanel Pro. La version 1.1 le fait encore si la version du produit commence par `s6_android_` ou si le logiciel eWeLink est installé. Retours : [panneau dont le micrologiciel a été remplacé, peut-être un S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [propriétaire d’un T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

**WebView :** les tableaux de bord Home Assistant actuels exigent une version de `com.android.webview` plus récente que celle fournie avec le panneau. La version la plus récente compatible est Chromium 138. La possibilité de [mettre à jour WebView](/fr/hardware/guides/update-the-webview/) sur ce panneau reste à confirmer.

**HTTPS :** la chaîne de certification d’un certificat Let's Encrypt doit remonter à `ISRG Root X1`, car le micrologiciel ne contient pas `ISRG Root X2`. [Corriger une erreur de certificat](/fr/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="reported-wiring"></a>

## Câblage signalé

| Composant          | S6E                                  | Sznaner 86M, FX et F7               |
| ------------------ | ------------------------------------ | ----------------------------------- |
| Radio Zigbee       | `/dev/ttyS5`                         | `/dev/ttyS3`                        |
| Relais             | `gpio114` et `gpio115` (facultatifs) | `/proc/vendor/relay_{first..forth}` |
| Capteur climatique | CHT8305 sur `twi.1` (facultatif)     | Non renseigné                       |

Sur le S6E, il faut arrêter `/oem/ember-host/bin/*` et `ty_launcher` avant que d’autres logiciels puissent utiliser la radio Zigbee.

D’après l’analyse du micrologiciel et les retours de propriétaires : [port série Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [répertoire de la passerelle](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [relais du S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [comparaison des micrologiciels du T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
