---
title: Smatek S9E
description: Connectez un Smatek S9E, un panneau encastrable Rockchip RK3566 de 10,1 pouces avec deux relais secteur, quatre boutons rétroéclairés, Zigbee, Ethernet et RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 pouces, 1920 × 1200
support: Testé par la communauté
root: Relais, LED des boutons, proximité (su signalé comme fonctionnel depuis l’application)
webview_ships_with: 'Chromium 83 avec le micrologiciel de 2024-07 et 131 avec celui de 2025-12'
webview_can_reach: 'Non établi — root et userdebug ne suffisent pas à confirmer un remplacement'
released: 'not before 2021 (est., RK3566 SoC)'
sold_as_note: 'Version Zigbee (Tuya) avec deux relais secteur, 100-240 V CA'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Version Android sans passerelle Zigbee : RS485, quatre boutons, 100-240 V CA'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Comme le S9E-NZ, alimenté par Ethernet (PoE) ou en 9-24 V CC au lieu du secteur'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Accès initial au débogage

1. Connectez le panneau au Wi-Fi ou à Ethernet.
2. Relevez son adresse IP dans les paramètres Android.
3. Dans [Panel Assistant](/fr/install/installing-ha-paneld/#over-the-network), choisissez **Ajouter un panneau sur votre réseau** et saisissez cette adresse sans numéro de port.

Les micrologiciels 1.0.2 et 1.1.0 activent automatiquement ADB sur le réseau via le port TCP 5555 à chaque démarrage. Panel Assistant essaie ce port automatiquement.

Si la connexion réseau échoue, essayez l’USB. Cette méthode n’a pas été confirmée sur un S9E réel et l’emplacement du port USB n’est pas documenté.

1. Ouvrez **Paramètres → À propos de la tablette** et appuyez sept fois sur **Numéro de build**.
2. Activez **Système → Options pour les développeurs → Débogage USB**.
3. Coupez l’alimentation secteur avant de brancher un ordinateur. On ignore si l’USB seul suffit à alimenter le panneau.
4. Branchez un câble permettant le transfert de données et suivez les instructions de l’[installateur USB](/fr/install/install-over-usb/).

Si le panneau ne répond plus, consultez [Récupérer un panneau bloqué](/fr/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works-in-home-assistant"></a>

## Ce qui fonctionne dans Home Assistant

Un propriétaire a commandé les relais et les LED des boutons depuis Home Assistant avec le micrologiciel 1.1.0. Un propriétaire signale également que le capteur de lumière et le signal brut de proximité fonctionnent.

Le profil S9E de l’application est expérimental. La prise en charge n’est pas confirmée pour tous les S9E ni pour toutes les versions du micrologiciel.

Les relais commutent des **charges secteur**. Testez-les sur votre propre S9E avant de vous y fier. Leur fonctionnement n’a pas été vérifié sur un panneau réel sous 1.0.2.

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

| Commande                            | Dans Home Assistant                                                                        |
| ----------------------------------- | ------------------------------------------------------------------------------------------ |
| Relais                              | `switch.<panel>_relay_1` et `_relay_2`                                                     |
| Boutons F1 à F4                     | `event.<panel>_button` : `KEYCODE_F1` à `KEYCODE_F4`, chacun avec un événement `_RELEASED` |
| LED des boutons                     | `light.<panel>_button_led_1` à `_button_led_4`, allumées ou éteintes                       |
| Proximité                           | `binary_sensor.<panel>_proximity` et `sensor.<panel>_proximity_level`                      |
| Lumière                             | `sensor.<panel>_illuminance`                                                               |
| Température et humidité de la pièce | `sensor.<panel>_room_temperature` et `_room_humidity`, lues par l’auxiliaire root          |
| Extinction de l’écran               | Le rétroéclairage s’éteint, Android reste actif                                            |

- Toutes ces fonctions nécessitent un accès root, sauf le capteur de lumière.
- Les boutons nécessitent la version 1.0.0 ou ultérieure de l’application du panneau.
- Pour la proximité, effectuez d’abord la [configuration guidée](/fr/manage/adaptive-proximity/#guided-setup).
- L’application ne donne pas accès à la LED d’état RGB, au moteur de vibration ni aux LED d’activité Ethernet.

<a id="hardware"></a>

## Matériel

|                 |                                                                                                                                                  |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC             | Rockchip **RK3566** (quatre cœurs Cortex-A55)                                                                                                    |
| RAM et stockage | **2 Go** de RAM, **16 Go** eMMC                                                                                                                  |
| Écran           | **10,1 pouces**, **1920×1200** multipoint                                                                                                        |
| Android         | 11                                                                                                                                               |
| Connectivité    | Wi-Fi, Bluetooth, **Zigbee**, **Ethernet RJ45**, **RS485**                                                                                       |
| Capteurs        | **Radar** de proximité, **lumière** ambiante, **température et humidité**                                                                        |
| Audio           | **Quatre microphones** et deux **haut-parleurs** de 2 W chacun. Aucun test vocal n’est documenté.                                                |
| Root            | Un propriétaire indique que `su` fonctionne depuis l’application sous 1.1.0. Ce point reste à vérifier sur les autres versions du micrologiciel. |

Les caractéristiques proviennent de la fiche produit de Smatek.

<a id="dashboard-looks-broken"></a>

## Le tableau de bord s’affiche mal

Vérifiez le WebView, qui assure l’affichage du tableau de bord. Le micrologiciel 1.0.2 intègre Chromium 83 et la version 1.1.0 intègre Chromium 131. Aucun remplacement n’a été vérifié sur ce modèle. Consultez [Mettre à jour le WebView système](/fr/hardware/guides/update-the-webview/).

<a id="also-sold-as"></a>

## Également vendu sous les noms

Smatek S9, S9E-NZ (sans passerelle Zigbee), S9PE et S9PE-NZ (PoE). Android indique `S9` pour `Build.MODEL` et `rk3566_r` pour `Build.DEVICE`.

<a id="firmware-versions"></a>

## Versions du micrologiciel

Aucune note de version du fabricant n’a été trouvée pour ces deux versions du micrologiciel. Pour connaître la vôtre, exécutez `adb shell getprop ro.product.version`.

| Image                              | `ro.product.version` | Numéro de build              | Classe des relais     |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

Les deux images contiennent le même pilote de relais et un mécanisme de restauration de l’état des relais à la mise sous tension. Ni l’un ni l’autre n’a été testé sur un panneau réel sous 1.0.2. L’application recherche les deux noms de classe des relais.

Les liens de téléchargement Smatek d’origine ne fonctionnent plus. Pour obtenir une copie, contactez l’assistance Smatek ou [le propriétaire qui a partagé les images](https://github.com/panel-assistant/android/issues/3).

:::caution
Le micrologiciel 1.1.0 peut effacer les données du panneau. Il efface `/data` si l’espace libre sur cette partition passe sous 100 Mo et que le démarrage ne se termine pas dans les 180 secondes.
:::

Le micrologiciel 1.0.2 déclenche la récupération après cinq démarrages interrompus. La version 1.1.0 supprime ce mécanisme. Aucune combinaison des boutons d’alimentation et de volume permettant de lancer la récupération n’est documentée pour ces deux versions. Consultez [Sauvegarde et restauration du micrologiciel](/fr/hardware/guides/firmware-backup-and-restore/#per-panel-notes) avant toute opération sur les partitions.

## Sources

- [Rapport Smatek S9E sur GitHub](https://github.com/panel-assistant/android/issues/3) : les deux images du micrologiciel.
- [Fonctionnement des relais et des LED des boutons sous 1.1.0](https://github.com/panel-assistant/android/issues/93) et [proximité via GPIO 18](https://github.com/panel-assistant/android/issues/5) : témoignages de propriétaires.
- [seaky/nspanel_pro_tools_apk, ticket 98, « Ajouter la prise en charge du Smatek S9E »](https://github.com/seaky/nspanel_pro_tools_apk/issues/98) : chemins de commande.
- [Communauté Home Assistant : « Panneau tactile Smatek S9E »](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244).
- [Page produit Smatek S9E](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Variante Smatek S9E-NZ alimentée sur secteur](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Variante PoE Smatek S9PE-NZ](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Fiche technique Smatek S9E (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf).
