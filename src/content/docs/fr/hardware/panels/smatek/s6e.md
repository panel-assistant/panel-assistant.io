---
title: Smatek S6E
description: Caractéristiques matérielles du Smatek S6E et des variantes S6EPro-NZ et S6PE-NZ.
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 pouces, 480 × 480
support: Non testé
sold_as_note: Passerelle Zigbee Tuya et deux relais câblés
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: Android 11, alimentation en courant alternatif, Ethernet, RS485 et deux relais
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 et alimentation par Ethernet
evidence: [documented]
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Personne n’a confirmé avoir installé Panel Assistant sur ce panneau ni avoir commandé ses relais avec l’application.

Avant d’acheter, [repérez les modèles d’apparence similaire](/fr/hardware/panels/tuya/t6e/). Les panneaux `TPP01-Z` (RK3308) fonctionnent sous Linux et ne peuvent pas exécuter Panel Assistant. Ignorez la vérification d’Android 8.1 indiquée sur cette page pour les S6EPro-NZ et S6PE-NZ, qui fonctionnent sous Android 11.

[Smatek indique pour le S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/) :

- un écran de 4 pouces, Android 8.1, 2 Go de RAM et 8 Go de stockage
- une passerelle Zigbee Tuya et deux relais câblés
- deux **microphones** et un **haut-parleur** de 1 W ; les fonctions vocales n’ont pas été testées

<a id="related-models"></a>

## Modèles apparentés

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/) : PX30, Android 11, alimentation en courant alternatif, Ethernet, RS485 et deux relais.
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/) : Android 11, alimentation par Ethernet.

<a id="panel-assistant-profile"></a>

## Profil Panel Assistant

Panel Assistant 1.1 ajoute le profil `smatek-t6e-s6e` pour le S6E. Ce profil ne commande pas les relais.

La version 1.0 peut [confondre un panneau `px30_evb` avec un Sonoff](/fr/hardware/panels/tuya/t6e/#panel-assistant-profile). La version 1.1 le confond encore avec un Sonoff si la version du produit commence par `s6_android_`.

<a id="owner-reports"></a>

## Retours de propriétaires

- Un propriétaire qui soupçonnait que son panneau utilisait une carte S6E [a relevé `px30_evb` et `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) après avoir flashé une image de micrologiciel.
- Un propriétaire de S6E [a signalé des lignes de commande de relais](https://github.com/seaky/nspanel_pro_tools_apk/issues/95) sur `gpio114` et `gpio115`.
