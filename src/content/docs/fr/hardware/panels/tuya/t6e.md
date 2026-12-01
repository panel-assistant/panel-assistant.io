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
sourceCommit: 1eade83613e2dddb8cd4b94f16689f0b8a18b9be
---

Le T6E sous Android est un panneau mural encastrable de 4 pouces, d’une résolution de 480 × 480. Smatek indique un Rockchip PX30, Android 8.1, 1 Go de RAM, 8 Go de stockage, le Wi-Fi à 2,4 GHz, le BLE et une passerelle Zigbee Tuya. Le [Smatek S6E](/fr/hardware/panels/smatek/s6e/) est un modèle apparenté doté de deux relais câblés. [Comparatif des panneaux Tuya](https://pages.tuya.com/iot/Touch-Control-Panel), [page produit du Smatek T6E](https://smatek.com/product/4-inch-smart-control-panel-t6e/).

## Autres appellations commerciales

- Zemismart répertorie un T6E de 4 pouces pour le marché de l’Union européenne, décliné en éditions Tuya et Alexa. [Fiche du T6E chez Zemismart](https://www.zemismart.com/products/t6e).
- Le manuel d’un modèle Avatto T6E indique un PX30 et Android 8.1. Avatto emploie aussi le nom T6E pour une version sous Linux équipée d’un RK3308B-S, appelée Smart Control Panel S. Vérifiez le système d’exploitation et le processeur sur la fiche du modèle concerné. [Manuel du T6E sous Android (PDF)](https://www.a2t.ro/source/Manual_de_utilizare_T6E_Panel.pdf), [page produit du T6E sous Linux](https://avattoeg.com/product/smart-control-panel-s/).
- Un revendeur répertorie un panneau Android MOES de 4 pouces sous le nom T6E. [Fiche du MOES T6E chez le revendeur](https://expert-smart1.odoo.com/shop/tuya-4-inch-moes-4-inch-smart-screen-thermostat-control-panel-25548).

## Profil Panel Assistant

Dans les versions qui sélectionnent le profil Sonoff NSPanel Pro sur la seule base d’identifiants Android communs à plusieurs modèles, un nom de modèle ou d’appareil contenant `px30` ou `rk3326`, ou une version du produit commençant par `s6_android_`, peut attribuer le nom et les réglages Sonoff à un T6E ou à un S6E. Le profil Sonoff suppose que le répertoire de la passerelle Zigbee Sonoff existe et que la barre de navigation native est masquée. Il reconnaît le paquet du lanceur eWeLink et ne définit aucune correspondance pour les relais du S6E. [Retour après flashage d’une image sur une carte potentiellement S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [discussion avec un propriétaire de T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/201).

Des propriétaires de S6E signalent une radio Zigbee sur `ttyS5`, un essai qui a nécessité de créer le répertoire de la passerelle Sonoff et des lignes de commande de relais sur `gpio114` et `gpio115`. Le mainteneur de Tools a également observé qu’un T6E et un Sonoff 86P avaient des composants système similaires, mais traitaient différemment les messages de diffusion envoyés par les applications non système. L’installation de Panel Assistant et le pilotage de la radio et des relais sur ces variantes restent à vérifier. [Retour sur le port série Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/discussions/147), [retour sur le répertoire de la passerelle](https://github.com/seaky/nspanel_pro_tools_apk/discussions/164#discussioncomment-11735301), [retour sur les relais du S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/95), [comparaison du micrologiciel du T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918).
