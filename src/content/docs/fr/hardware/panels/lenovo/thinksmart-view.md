---
title: Lenovo ThinkSmart View
description: Compatibilité avec le tableau de bord signalée par un propriétaire et résultats de tests limités pour le Lenovo ThinkSmart View sous LineageOS 15.1 (Android 8.1).
vendor: Lenovo
model: ThinkSmart View
android: '8.1'
support: Community-tested
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 pouces 1280×800
root: Aucun sous le micrologiciel Lenovo d’origine (édition Teams ou Zoom) ; LineageOS 15.1 userdebug installé par le propriétaire fournit root et ADB réseau
webview_ships_with: 'AOSP System WebView obsolète sous LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Plafond Chromium 138 sous Android 8.1 (com.android.webview, armeabi-v7a 32 bits uniquement)'
requires_custom_os: true
ownerReports:
  - schemaVersion: 1
    id: android-130-generic
    source: https://github.com/panel-assistant/android/issues/130
    observed: '2026-08-29'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: Le propriétaire a signalé que tout fonctionnait, sauf l’extinction de l’écran. Les interactions tactiles n’ont pas été confirmées séparément.
      - behavior: brightness
        outcome: works
        notes: La diminution de la luminosité a fonctionné après avoir accordé l’autorisation de modifier les paramètres système.
      - behavior: sleep-wake
        outcome: fails
        notes: Avec Generic, le tableau de bord restait visiblement éclairé à une luminosité de zéro. Ce micrologiciel ne permet pas de commander le rétroéclairage pour éteindre l’écran.
    limitations:
      - Le panneau utilise une image communautaire de LineageOS 15.1 (Android 8.1) avec accès root. Il ne s’agit pas du micrologiciel de Lenovo. Panel Assistant ne couvre ni le déverrouillage ni la réinstallation du micrologiciel.
  - schemaVersion: 1
    id: android-130-community-profile
    source: https://github.com/panel-assistant/android/issues/130#issuecomment-5606586655
    observed: '2026-09-09'
    model:
      manufacturer: Lenovo
      name: ThinkSmart View (starfire)
    firmware:
      build: lineage_starfire-userdebug 8.1.0 OPM7.181205.001 d41d2fdda0 test-keys
      android: '8.1'
    software:
      appVersion: unknown
      appBuild: unknown
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.lenovo-thinksmart-view-lineageos
      revision: unknown
    results:
      - behavior: sleep-wake
        outcome: works
        notes: Avec le profil communautaire, Home Assistant pouvait réduire la luminosité du panneau, éteindre complètement l’écran et le réveiller. Toucher l’écran ne le réveille pas. Les deux boutons de volume permettent chacun de le réveiller.
      - behavior: light
        outcome: untested
        notes: Android signale un capteur de lumière ambiante. Aucune réaction à des variations réelles de luminosité n’a été signalée.
      - behavior: proximity
        outcome: untested
        notes: Android signale un capteur de proximité. Aucune réaction n’a été signalée.
      - behavior: microphone
        outcome: untested
        notes: Le fonctionnement n’a pas été établi sur ce micrologiciel. Le profil laisse le microphone désactivé.
    limitations:
      - Ces résultats concernent le panneau et la version du micrologiciel d’un seul propriétaire. Le profil est disponible uniquement par importation et n’est pas sélectionné automatiquement.
      - Ne définissez ni code PIN, ni schéma, ni mot de passe sur le panneau. Sur un panneau protégé, la fonction d’extinction de l’écran réduit la luminosité sans mettre le panneau en veille.
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

Le ThinkSmart View a été vendu en éditions Microsoft Teams et Zoom. Elles utilisent le même matériel avec des logiciels de réunion différents. Cette page couvre les deux éditions. Un propriétaire a signalé que les fonctions de base du tableau de bord étaient compatibles avec un ThinkSmart View sur lequel il avait réinstallé le micrologiciel avec LineageOS 15.1 (Android 8.1). L’extinction de l’écran et le réveil nécessitent le [profil communautaire](/fr/reference/profiles/community/lenovo-thinksmart-view/), disponible uniquement par importation. La page du profil présente les étapes d’activation et l’ensemble des preuves. Les rapports des propriétaires indiquent séparément les résultats des différentes commandes et des capteurs. Ces données ne proviennent pas d’un examen sur banc d’essai et ne permettent pas de conclure sur le micrologiciel de Lenovo.

## Limites du micrologiciel d’origine

Le micrologiciel Lenovo ThinkSmart View d’origine est verrouillé sur son client de réunion dédié (Microsoft Teams pour l’édition Teams, Zoom pour l’édition Zoom) et ne propose aucune méthode normale d’installation Android. Le micrologiciel d’origine n’est pris en charge sur aucune des deux éditions. Panel Assistant ne fournit pas d’instructions de déverrouillage du chargeur de démarrage, de flashage ou d’installation d’un système d’exploitation personnalisé. La révision `0.4.0` du profil (pour l’application du panneau 1.1.0+) ajoute le contrôle `ro.lineage.device=starfire` pour que le micrologiciel Lenovo d’origine ne corresponde jamais (le brouillon `0.3.0` lié sur `main` compare modèle et appareil sans ce contrôle LineageOS).

## Modèles et identité de la carte

- **Noms commerciaux et identifiant du modèle :** Lenovo ThinkSmart View (`CD-18781Y`, vendu en éditions Microsoft Teams et Zoom).
- **Identité de la carte sous LineageOS :** `ro.product.model=Lenovo StarView`, `ro.product.device=starfire`, `ro.lineage.device=starfire`.
- **Micrologiciel communautaire analysé :** `lenovo-thinksmart-view-lineage-15.1-20240531` (`OPM7.181205.001`, `lineage_starfire-userdebug`).

## Référence matérielle pour les appareils préparés par leur propriétaire

Les détails matériels ci-dessous proviennent de l’analyse statique de l’image communautaire LineageOS 15.1 et du seul rapport de propriétaire ci-dessus ; les éléments non indiqués comme fonctionnels dans les rapports n’ont pas été vérifiés sur du matériel réel.

- **SoC et ABI :** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`), Android 8.1.0 (API 27, SELinux permissif), **espace utilisateur `armeabi-v7a` 32 bits uniquement** (`ro.product.cpu.abilist=armeabi-v7a` ; `abilist64` est vide). Les binaires 64 bits (`arm64-v8a`) ne peuvent pas s’exécuter.
- **Plafond de la version WebView :** La configuration du framework Android 8.1 autorise uniquement `com.android.webview` (`com.google.android.webview` est rejeté par la liste d’autorisation du système), avec un plafond Chromium 138 sur API 27.
- **Écran, rétroéclairage et extinction :** Écran tactile capacitif Goodix (`gt9xx-i2c@14`) de 8,0 pouces 1280×800 (`ro.sf.lcd_density=260`). La luminosité utilise le réglage standard `Settings.System.screen_brightness` (`0`–`255`) avec **Modifier les paramètres système**. Comme la luminosité Android à zéro laisse l’écran visiblement éclairé, l’extinction réelle utilise `KEYCODE_SLEEP` via la méthode `keyevent` du profil communautaire ; le tactile ne le réveille pas localement, contrairement à un bouton physique de volume. Ne définissez ni code PIN, ni schéma, ni mot de passe de verrouillage.
- **Capteurs :** Les capteurs de lumière ambiante, de proximité et IMU sont exposés via `SensorManager` d’Android (`sensors.qcom` et `/sys/devices/iio:device*`), mais leurs mesures réelles n’ont pas été caractérisées dans les rapports de propriétaires.
- **Boutons, caméra et audio :** Les boutons physiques utilisent les correspondances de touches standard (`VOLUME_UP`, `HOMEPAGE`, `POWER`, `VOLUME_DOWN`) ; caméra avant de 5 MP avec cache coulissant physique via `Camera2` d’Android ; réseau de deux microphones avec commutateur matériel de coupure et haut-parleur de 10 W via les API audio standard d’Android (la capture caméra et microphone reste non vérifiée sur l’image communautaire).
- **Thermique et débogage :** Zones thermiques Linux standard à `/sys/class/thermal/thermal_zone*/temp` (millièmes de degré Celsius) ; LineageOS 15.1 inclut ADB réseau (`service.adb.tcp.port=5555`) lorsque le propriétaire l’active dans les options pour développeurs.
- **Indisponibles :** Installation sur le système d’origine, exécution 64 bits (`arm64-v8a`), relais intégrés et matériel radio Zigbee ou Thread.
