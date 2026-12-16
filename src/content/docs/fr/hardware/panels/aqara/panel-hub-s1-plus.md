---
title: Aqara Panel Hub S1 Plus
description: Caractéristiques matérielles établies par analyse du micrologiciel et limites du système d’origine et d’ADB pour l’Aqara Panel Hub S1 Plus. Le micrologiciel d’origine est verrouillé et non pris en charge ; Android préparé par le propriétaire est nécessaire.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Recherche
root: Aucun sur le micrologiciel d’origine ; chargeur de démarrage verrouillé et version de production user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, micrologiciel 4.5.80_0016.0017)'
webview_can_reach: 'Nécessite un WebView moderne armeabi-v7a 32 bits sous Android préparé par le propriétaire'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
---

:::note
**Analyse du micrologiciel uniquement : le projet n’a testé aucun appareil réel et aucun profil intégré n’est fourni pour ce panneau.** Le micrologiciel Aqara d’origine n’est pas pris en charge. Les caractéristiques matérielles de cette page sont consignées uniquement à titre de référence, y compris pour les propriétaires qui entretiennent déjà leur propre environnement Android préparé, en dehors du périmètre d’installation de Panel Assistant.
:::

## Limites du micrologiciel d’origine

L’analyse de la version d’origine `4.5.80_0016.0017` confirme que l’Aqara Panel Hub S1 Plus est livré avec un chargeur de démarrage verrouillé et une version de production Android 10 `user` verrouillée (API 29, `QP1A.191105.004`, `ro.secure=1`, `ro.adb.secure=1`, `ro.debuggable=0`, `persist.sys.usb.config=none`), sans options pour développeurs ni commande ADB accessibles à l’utilisateur dans `LumiSettings`. Comme le micrologiciel d’origine ne propose aucune méthode d’installation ADB sans root, il n’est pas pris en charge sur ce panneau. Panel Assistant ne développe pas de prise en charge du système d’origine et ne fournit pas d’instructions de déverrouillage du chargeur de démarrage, de flashage ou d’accès avec privilèges élevés.

## Modèles et identité de la carte

- **Noms commerciaux et identifiants de modèles.** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` international EU/US/AU/KR, `lumi.switch.acn034` CN, références du fabricant `JYMKP01LM` Wi-Fi et `JYMKP02LM` avec Ethernet USB `eth0`).
- **Identité de la carte et du fabricant.** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`, `ro.board.platform=peony`), avec les propriétés `ro.sys.name=Aqara-Panel`, `ro.sys.model=lumi.switch.acn034` et `ro.sys.manufacturer=Aqara` dans `/vendor/etc/build.prop`.
- **Micrologiciel examiné :** `4.5.80_0016.0017`.

## Référence matérielle pour les appareils préparés par leur propriétaire

Les interfaces ci-dessous proviennent de l’analyse statique du micrologiciel `4.5.80_0016.0017` et n’ont pas été vérifiées sur un appareil réel.

- **SoC, ABI, WebView et TLS.** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **espace utilisateur `armeabi-v7a` 32 bits uniquement** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`, `abilist64` vide). Tout APK ou WebView système (`product/app/webview`) installé sur un appareil préparé par son propriétaire exige des binaires `armeabi-v7a`. Les APK 64 bits (`arm64-v8a`) ne s’exécutent pas. Le WebView d’origine, Chromium `74.0.3729.186` (`armeabi-v7a`), est trop ancien pour les tableaux de bord Home Assistant actuels. Installez un WebView `armeabi-v7a` récent ou utilisez le moteur de rendu intégré. Parmi les 138 certificats racines de `/system/etc/security/cacerts/` figure `ISRG Root X1` de Let's Encrypt (`6187b673.0`). `ISRG Root X2` (`8794b4e3.0`) est absent. Les chaînes HTTPS Let's Encrypt doivent donc remonter à `ISRG Root X1`, directement ou par signature croisée.
- **Relais du socle mural et mesure de puissance.** Le microcontrôleur du socle détachable (Huada HC32 / `UniverBase`) les pilote par UART `/dev/ttyS3` (`115200 8N1`, `0777`, `system:system`). Ils ne passent ni par GPIO direct ni par les nœuds sysfs `/sys/class/strelay`. `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]` accède aux canaux de relais `4.1.85` à `4.3.85` (CH1–CH3), à la puissance active `0.12.85` (W), à l’énergie cumulée `0.13.85`, à l’état de protection `8.0.2014` (`0` normal, `1` surchauffe `85 °C`, `2` surcharge `2200 W`) et à la version du micrologiciel du microcontrôleur du socle `8.0.2022`. Arrêtez les démons du fabricant `ha_*` (`sys.svc.gateway=100`) avant tout accès direct à `/dev/ttyS3` pour éviter un conflit avec `ha_master` sur le port série.
- **Radio Zigbee / Thread.** RCP multiprotocole Multi-PAN Silicon Labs EFR32MG Zigbee/Thread sur SPI `/dev/spidev2.0` (`4 MHz` en fonctionnement, `2 MHz` en OTA, IRQ `PH19` / `gpio243`, réveil `PB8` / `gpio40`, réinitialisation `PB7` / `gpio39`). Le micrologiciel d’origine l’associe à `cpcd` et à `zigbeed` / `Z3Gateway` / `ha_matter` (PTY `/dev/ttyZigbeeNCP`). Arrêtez les démons du fabricant `zigbee_*` (`sys.zigbee.ota=21`) avant d’accéder directement au SPI.
- **Capteurs de proximité et de lumière ambiante.** Le capteur de proximité à temps de vol (ToF) VisionICs `VI5300` (`twi1` `0x6c`, `"vi5300 Proximity Sensor"`) est exposé par `SensorManager` d’Android (`TYPE_PROXIMITY`) avec une polarité **binaire inversée** (`1.0` = proche, `0.0` = loin). `/dev/vi5300` donne accès à la distance brute en millimètres et au seuil de déclenchement (l’`ioctl` `0x8010700c` lit la structure de mesure de 16 octets et `0x4004700f` règle le seuil en mm). Le `MK6212` mesure la lumière ambiante (`twi1` `0x43`, `"mk6212 Ambient Light Sensor"`, `TYPE_LIGHT`). Après le redémarrage, le `VI5300` reste inactif jusqu’à l’exécution de `/system/bin/vi5300 -s` (`setprop sys.gateway.config 3`).
- **Logiciels du fabricant et initialisation au démarrage.** Sur les panneaux préparés par le propriétaire pour remplacer l’interface Aqara, `com.lumi.systemmanager` (`SystemManager.apk`) déclenche `setprop sys.gateway.config 3` au démarrage pour lancer la mesure de distance du `VI5300`. Ne désactivez pas `com.lumi.systemmanager` sans conserver ce déclenchement au démarrage. Sinon, `TYPE_PROXIMITY` restera inactif en permanence. Gardez `com.lumi.settings` (`LumiSettings.apk`), car le système n’inclut pas l’APK `Settings.apk` d’AOSP. L’analyse statique a relevé des paquets d’origine qui pourraient être désactivés en remplaçant l’interface Aqara. Ils restent à vérifier sur un appareil en fonctionnement, y compris l’application OTA du fabricant `com.lumi.ota`. La liste comprend `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`, `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.goodix.rawdata`, `com.lumi.factory` et `com.android.gallery3d`.
- **Microphones et audio.** Réseau de microphones numériques à 4 canaux (`SUNXI-DMIC`) via `AudioRecord` d’Android (carte de mixage ALSA `1`, contrôles `0..3` avec `tinymix`) et haut-parleur (`SUNXI-CODEC`, activation de l’amplificateur sur `PF2`).
- **Écran, tactile, horloge et température.** Écran MIPI DSI à 4 voies `gc9702_lcd` (`720x1440` en portrait, `1440x720` en paysage, `ro.sf.lcd_density=240`). Rétroéclairage via `Settings.System.screen_brightness` (`0`–`255`) ou `/sys/class/leds/lcd-backlight/brightness` (réservé à `system:system`, matériel `pwm3` à `50 kHz`). Contrôleur tactile capacitif Goodix (`twi0` `0x5d`, `/sys/class/ctp/tp_version`), horloge temps réel matérielle `sd2059` (`twi1` `0x32`) et température du SoC dans `/sys/class/thermal/thermal_zone0/temp` (en millièmes de degré Celsius).
- **Indisponibles.** Options pour développeurs et commande ADB accessibles à l’utilisateur sur le système d’origine, exécution 64 bits (`arm64-v8a`), certificat Let's Encrypt `ISRG Root X2` (`8794b4e3.0`) dans le magasin de certificats système d’origine (`ISRG Root X1` est présent), caméra physique (malgré les définitions HAL inactives dans `/vendor/etc/init`), accéléromètre, gyroscope, magnétomètre, capteurs de température et d’humidité, nœuds sysfs GPIO directs pour les relais et `/dev/ttyS2`, `/dev/ttyS4`, `/dev/ttyS5` (désactivés dans le DTS).
