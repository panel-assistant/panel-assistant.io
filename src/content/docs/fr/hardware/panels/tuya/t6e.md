---
title: Tuya T6E
description: 'Caractéristiques matérielles, variantes commercialisées et limites du profil Panel Assistant pour le T6E Android de 4 pouces.'
vendor: Tuya
model: T6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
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
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

Le T6E sous Android est un panneau mural encastrable de 4 pouces, d’une résolution de 480 × 480. Smatek indique un Rockchip PX30, Android 8.1, 1 Go de RAM, 8 Go de stockage, le Wi-Fi à 2,4 GHz, le BLE et une passerelle Zigbee Tuya. Le [Smatek S6E](/fr/hardware/panels/smatek/s6e/) est un modèle apparenté doté de deux relais câblés. [Comparatif des panneaux Tuya](https://pages.tuya.com/iot/Touch-Control-Panel), [page produit du Smatek T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

:::caution[Attention aux panneaux identiques sous Linux sur RK3308 (TPP01-Z)]
Les vendeurs proposent sous les mêmes annonces des panneaux Tuya de 4 pouces visuellement identiques, équipés d’un Rockchip RK3308 (256 MB de RAM, 256 MB de NAND SPI, Linux 5.10). Ils portent souvent la référence `TPP01-Z` ou Smatek `P6EL` Linux. Ces appareils sous Linux ne peuvent exécuter ni les applications Android ni Panel Assistant. Seuls les modèles Rockchip PX30 sous Android 8.1 (`T6E`, `S6E` et Sznaner `86M`, `FX`, `F7`, avec 1 à 2 Go de RAM et 8 Go d’eMMC) sont compatibles.
:::

## Autres appellations commerciales

- Zemismart répertorie un T6E de 4 pouces pour le marché de l’Union européenne, décliné en éditions Tuya et Alexa. [Fiche du T6E chez Zemismart](https://www.zemismart.com/products/t6e).
- Le manuel d’un modèle Avatto T6E indique un PX30 et Android 8.1. Avatto emploie aussi le nom T6E pour une version sous Linux équipée d’un RK3308B-S, appelée Smart Control Panel S. Vérifiez le système d’exploitation et le processeur sur la fiche du modèle concerné. [Manuel du T6E sous Android (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [page produit du T6E sous Linux](https://avattoeg.com/product/smart-control-panel-s/).
- Un revendeur répertorie un panneau Android MOES de 4 pouces sous le nom T6E. [Fiche du MOES T6E chez le revendeur](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

## Profil Panel Assistant

Dans les versions actuelles qui sélectionnent le profil Sonoff NSPanel Pro sur la seule base d’identifiants Android communs à plusieurs modèles, un nom de modèle ou d’appareil contenant `px30` ou `rk3326`, ou une version du produit commençant par `s6_android_`, peut attribuer le nom et les réglages Sonoff à un T6E ou à un S6E. Le profil Sonoff suppose que le répertoire de la passerelle Zigbee Sonoff existe et que la barre de navigation native est masquée. Il reconnaît le paquet du lanceur eWeLink et ne définit aucune correspondance pour les relais du S6E. Dans Panel Assistant 1.1, les profils expérimentaux dédiés `smatek-t6e-s6e` (Smatek T6E/S6E) et `sznaner-px30` (Sznaner 86M de 4 pouces, FX de 6,8 pouces et F7 de 7 pouces) couvrent ces panneaux et distinguent les appareils `px30_evb` à l’exécution. Ils restent à vérifier sur des appareils réels. [Retour après flashage d’une image sur une carte potentiellement S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [discussion avec un propriétaire de T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

L’analyse du micrologiciel des deux familles indique Android 8.1 (API 27, `arm64-v8a` + `armeabi-v7a`), avec uniquement `com.android.webview` (jusqu’à Chromium 138) et la racine `ISRG Root X1` sans `ISRG Root X2`. Les tableaux de bord Home Assistant actuels exigent, sur ces panneaux API 27, une mise à jour de `com.android.webview` (jusqu’à Chromium 138) ou le moteur de rendu intégré, et un certificat dont la chaîne HTTPS remonte à X1. Le micrologiciel du S6E et les retours de propriétaires décrivent une radio Zigbee sur `/dev/ttyS5` qui nécessite de mettre au repos `/oem/ember-host/bin/*` et `ty_launcher`, un capteur climatique CHT8305 facultatif sur `twi.1` et des lignes de relais facultatives sur `gpio114` et `gpio115`. Les images Sznaner `86M`/`FX`/`F7` exposent `/proc/vendor/relay_{first..forth}` et Zigbee sur `/dev/ttyS3`. L’installation de Panel Assistant et le pilotage de la radio et des relais sur ces variantes restent à vérifier sur des appareils réels. [Retour sur le port série Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [retour sur le répertoire de la passerelle](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [retour sur les relais du S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [comparaison du micrologiciel du T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
