---
title: Smatek S6E
description: 'Caractéristiques matérielles du Smatek S6E et des variantes S6EPro-NZ et S6PE-NZ.'
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
sold_as_note: 'Passerelle Zigbee Tuya et deux relais câblés'
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: 'Android 11, alimentation secteur, Ethernet, RS485 et deux relais'
  - brand: Smatek
    name: S6PE-NZ
    note: 'Android 11 et alimentation par Ethernet'
evidence: [documented]
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
---

Smatek présente le S6E comme un panneau de 4 pouces sous Android 8.1 avec 2 Go de RAM, 8 Go de stockage, une passerelle Zigbee Tuya et deux relais câblés. [Page produit du Smatek S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/).

## Modèles apparentés

Le S6EPro-NZ est un panneau PX30 sous Android 11, alimenté sur secteur et équipé d’Ethernet, d’une interface RS485 et de deux relais. [Page produit du Smatek S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/).

Smatek présente le S6PE-NZ sous Android 11 comme un modèle destiné aux installations alimentées par Ethernet. [Page produit du Smatek S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/).

## Retours de propriétaires

Un propriétaire soupçonnait que son panneau utilisait une carte S6E et a relevé les identifiants Android `px30_evb` et `s6_android_1.0.2` après avoir flashé une image de micrologiciel. Un autre propriétaire de S6E signale deux lignes de commande de relais, sur `gpio114` et `gpio115`. L’installation de Panel Assistant et le pilotage des relais restent à vérifier. La [page de la famille T6E](/fr/hardware/panels/tuya/t6e/#profil-panel-assistant) explique comment les identifiants Android communs `px30_evb` peuvent entraîner la sélection du profil Sonoff dans les versions actuelles. Elle présente aussi le profil `smatek-t6e-s6e` prévu pour Panel Assistant 1.1 et met en garde contre les panneaux visuellement identiques `TPP01-Z` sous Linux sur RK3308. [Retour après flashage de l’image](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [retour sur les relais](https://github.com/seaky/nspanel_pro_tools_apk/issues/95).
