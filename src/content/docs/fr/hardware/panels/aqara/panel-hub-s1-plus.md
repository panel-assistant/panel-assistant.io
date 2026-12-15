---
title: Aqara Panel Hub S1 Plus
description: Caractéristiques matérielles établies par analyse du micrologiciel et limites du système d’origine et d’ADB pour l’Aqara Panel Hub S1 Plus. Le micrologiciel d’origine est verrouillé et non pris en charge ; Android préparé par le propriétaire est nécessaire.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Recherche
root: Aucun sur le micrologiciel d’origine ; chargeur de démarrage verrouillé et version de production user
webview_ships_with: 'AOSP System WebView sur la partition product (micrologiciel 4.5.80_0016.0017)'
webview_can_reach: 'Non établi ; exige WebView armeabi-v7a 32 bits sur Android préparé par le propriétaire'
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

- **Noms commerciaux et identifiants de modèles :** Aqara Panel Hub S1 Plus / MagicPad S1 Plus (`lumi.switch.agl003` international EU/US/AU/KR ; `lumi.switch.acn034` CN).
- **Identité de la carte :** `Allwinner/peony_evb2/peony-perf1` (`QUAD-CORE R818 EVB2`).
- **Micrologiciel examiné :** `4.5.80_0016.0017`.

## Référence matérielle pour les appareils préparés par leur propriétaire

Les interfaces ci-dessous proviennent de l’analyse statique du micrologiciel `4.5.80_0016.0017` et n’ont pas été vérifiées sur un appareil réel.

- **SoC et ABI :** Allwinner R818 / A133 (`sun50iw10p1`, `peony`), Android 10 (API 29), **espace utilisateur `armeabi-v7a` 32 bits uniquement** (`ro.product.cpu.abilist=armeabi-v7a,armeabi` ; `abilist64` est vide). Tout APK ou System WebView (`product/app/webview`) installé sur un appareil préparé par son propriétaire exige des binaires `armeabi-v7a` ; les APK 64 bits (`arm64-v8a`) ne peuvent pas s’exécuter.
- **Relais du socle mural (`switch_ch`) :** Gérés par le microcontrôleur du socle détachable (`lichun`) via UART `/dev/ttyS5` (`system:system`), qui commande les canaux de relais physiques et mesure la puissance par liaison série plutôt que par GPIO direct ou par des nœuds sysfs `/sys/class/strelay`.
- **Radio Zigbee / Thread :** NCP Silicon Labs EFR32 sur UART `/dev/ttyS3` (`0777`, `system:system`), associé dans le micrologiciel d’origine à `cpcd` et `zigbeed` / `Z3Gateway` (PTY `/dev/ttyZigbeeNCP`) ; l’accès série direct entre en concurrence avec ces démons lorsqu’ils fonctionnent.
- **Microphones et audio :** Réseau de microphones numériques à 4 canaux (`SUNXI-DMIC`) via `AudioRecord` d’Android (carte de mixage ALSA `1`, commandes `0..3` via `tinymix`) et haut-parleur (`SUNXI-CODEC`).
- **Proximité / radar mmWave :** Exposés via `SensorManager` d’Android (`TYPE_PROXIMITY`), avec des nœuds sysfs de seuil de maintien du radar sous `/sys/class/input/event6/device/{ahold,bhold}`.
- **Écran, tactile et thermique :** Rétroéclairage via `Settings.System.screen_brightness` (`0`–`255`) ou sysfs PWM `/sys/class/pwm/pwmchip0/pwm1/{enable,period,duty_cycle}` (`/sys/class/leds/lcd-backlight/brightness` est réservé à `system:system`) ; `ro.sf.lcd_density=240` ; contrôleur tactile capacitif Goodix (`/sys/class/ctp/tp_version`) ; température du SoC à `/sys/class/thermal/thermal_zone0/temp` (millièmes de degré Celsius).
- **Indisponibles :** Options pour développeurs et commande ADB accessibles à l’utilisateur sur le système d’origine, exécution 64 bits (`arm64-v8a`), matériel de caméra physique (malgré des services HAL de caméra à démarrage différé servant de squelettes sous `/vendor/etc/init`) et nœuds sysfs GPIO directs pour les relais.
