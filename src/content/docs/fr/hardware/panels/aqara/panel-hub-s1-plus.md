---
title: Aqara Panel Hub S1 Plus
description: L’Aqara Panel Hub S1 Plus est verrouillé et non pris en charge avec son micrologiciel d’origine. Caractéristiques matérielles pour les propriétaires qui y utilisent déjà leur propre version d’Android.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Recherche
root: Aucun sur le micrologiciel d’origine ; chargeur de démarrage verrouillé et version de production user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, micrologiciel 4.5.80_0016.0017)'
webview_can_reach: 'Nécessite une mise à jour vers un WebView armeabi-v7a 32 bits récent sous Android préparé par le propriétaire'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant ne prend pas en charge ce panneau avec son micrologiciel Aqara d’origine. [Choisissez un panneau pris en charge](/fr/install/supported-panels/) si vous n’avez pas encore fait votre achat.

Ces informations s’adressent aux propriétaires qui utilisent déjà leur propre version d’Android sur ce panneau. Elles proviennent du micrologiciel `4.5.80_0016.0017`. Nous n’avons pas testé de panneau réel. Faute de profil intégré, l’application du panneau utiliserait le profil Generic, sans pouvoir commander les relais ni la radio Zigbee.

<a id="stock-firmware"></a>

## Micrologiciel d’origine

Le panneau dispose d’un chargeur de démarrage verrouillé et d’une version de production verrouillée d’Android 10. Son application de paramètres, `LumiSettings`, ne propose à l’utilisateur ni options pour les développeurs ni commande d’activation d’ADB. Il n’existe aucune méthode d’installation par ADB sans accès root. Nous ne fournissons aucune instruction de déverrouillage, de flashage ou d’accès avec privilèges élevés.

<a id="models"></a>

## Modèles

| Caractéristique                             | Valeur                                                 |
| ------------------------------------------- | ------------------------------------------------------ |
| ID du modèle international (EU, US, AU, KR) | `lumi.switch.agl003`                                   |
| ID du modèle pour la Chine                  | `lumi.switch.acn034`                                   |
| Code produit, Wi-Fi                         | `JYMKP01LM`                                            |
| Code produit, Ethernet USB (`eth0`)         | `JYMKP02LM`                                            |
| Carte                                       | `Allwinner/peony_evb2/peony-perf1`, plateforme `peony` |

<a id="apps-webview-and-https"></a>

## Applications, WebView et HTTPS

- **Applications :** seules les versions `armeabi-v7a` 32 bits fonctionnent, pas les versions `arm64-v8a`.
- **WebView :** le Chromium `74.0.3729.186` d’origine est trop ancien pour les tableaux de bord Home Assistant actuels. Remplacez-le par la version `armeabi-v7a` récente indiquée [à la ligne de ce panneau](/fr/hardware/guides/update-the-webview/#stock-versions-and-known-working-replacements). Nous n’avons pas confirmé son fonctionnement sur ce panneau. Le moteur de rendu intégré de Panel Assistant en a également besoin.
- **HTTPS :** le magasin de certificats d’origine contient `ISRG Root X1`, mais pas `ISRG Root X2`. Si vous utilisez Let's Encrypt, votre chaîne de certificats doit remonter à `ISRG Root X1`, directement ou par signature croisée. [Corriger une erreur de certificat](/fr/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="replacing-the-aqara-apps"></a>

## Remplacer les applications Aqara

À chaque démarrage, `com.lumi.systemmanager` exécute `setprop sys.gateway.config 3` pour activer le capteur de proximité. Ne désactivez cette application que si un autre composant exécute cette commande au démarrage. Sinon, le capteur ne démarrera jamais.

Conservez `com.lumi.settings`, car l’application Paramètres standard d’Android est absente.

L’analyse statique du micrologiciel a permis de repérer les applications suivantes, qui pourraient être désactivées. Nous n’avons testé la désactivation d’aucune d’elles sur un panneau réel. `com.lumi.ota` est l’application de mise à jour.

- **Aqara :** `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`
- **Lumi :** `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.lumi.factory`
- **Autres :** `com.goodix.rawdata`, `com.android.gallery3d`

<a id="relays-and-power-metering"></a>

## Relais et mesure de puissance

Arrêtez d’abord les démons `ha_*` du fabricant (`sys.svc.gateway=100`), qui se disputent l’accès au port série. Le socle mural amovible commande les relais via `/dev/ttyS3` à `115200 8N1`, sans accès GPIO direct ni nœuds sysfs.

Commande : `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]`

| ID de ressource              | Fonction                                                                    |
| ---------------------------- | --------------------------------------------------------------------------- |
| `4.1.85`, `4.2.85`, `4.3.85` | Relais 1 à 3                                                                |
| `0.12.85`                    | Puissance de la charge (W)                                                  |
| `0.13.85`                    | Énergie totale                                                              |
| `8.0.2014`                   | Protection : `0` normal, `1` surchauffe (`85 °C`), `2` surcharge (`2200 W`) |
| `8.0.2022`                   | Version du micrologiciel du socle mural                                     |

<a id="zigbee-and-thread-radio"></a>

## Radio Zigbee et Thread

Arrêtez les démons `zigbee_*` du fabricant (`sys.zigbee.ota=21`) avant d’utiliser directement la radio. Il s’agit d’un coprocesseur radio (RCP) Multi-PAN Silicon Labs EFR32MG.

| Connexion        | Valeur                                                                     |
| ---------------- | -------------------------------------------------------------------------- |
| SPI              | `/dev/spidev2.0`, `4 MHz` en fonctionnement, `2 MHz` pour les mises à jour |
| Interruption     | `PH19` / `gpio243`                                                         |
| Réveil           | `PB8` / `gpio40`                                                           |
| Réinitialisation | `PB7` / `gpio39`                                                           |

<a id="sensors-sound-and-screen"></a>

## Capteurs, son et écran

- **Proximité :** `VI5300`, `TYPE_PROXIMITY` sous Android, **logique binaire inversée** (`1.0` = proche, `0.0` = loin). Après un redémarrage, le capteur reste inactif jusqu’à l’exécution de `/system/bin/vi5300 -s` (`setprop sys.gateway.config 3`).
- **Distance en millimètres :** `/dev/vi5300`. L’`ioctl` `0x8010700c` lit la structure de mesure de 16 octets et `0x4004700f` règle le seuil de déclenchement.
- **Lumière ambiante :** `MK6212`, `TYPE_LIGHT`.
- **Son :** haut-parleur et réseau de microphones numériques à 4 canaux (`AudioRecord`, commandes des microphones `0` à `3` sur la carte ALSA `1`).
- **Écran :** `720x1440` en portrait ou `1440x720` en paysage, densité `240`.
- **Rétroéclairage :** `Settings.System.screen_brightness`, de `0` à `255`. Seul `system` peut accéder à `/sys/class/leds/lcd-backlight/brightness`.
- **Température du processeur :** `/sys/class/thermal/thermal_zone0/temp`, en millièmes de degré Celsius.
- **Équipements absents :** caméra, accéléromètre, gyroscope, magnétomètre, capteurs de température ou d’humidité.
