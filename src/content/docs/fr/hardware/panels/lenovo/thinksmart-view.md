---
title: Lenovo ThinkSmart View
description: Ce qui fonctionne selon un propriétaire de Lenovo ThinkSmart View sous LineageOS 15.1 (Android 8.1) et les caractéristiques matérielles du panneau.
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 pouces 1280×800
android: '8.1'
support: Testé par la communauté
root: Aucun accès root avec le micrologiciel Lenovo d’origine (édition Teams ou Zoom). LineageOS 15.1 userdebug installé par le propriétaire fournit un accès root et ADB via le réseau
webview_ships_with: 'AOSP System WebView obsolète sous LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Jusqu’à Chromium 138 sous Android 8.1 (com.android.webview, armeabi-v7a 32 bits uniquement)'
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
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
        notes: Le propriétaire a pu réduire la luminosité après avoir accordé l’autorisation « Modifier les paramètres système ».
      - behavior: sleep-wake
        outcome: fails
        notes: Avec le profil générique, le tableau de bord restait éclairé même avec la luminosité réglée à zéro. Ce micrologiciel ne permet pas de commander le rétroéclairage pour éteindre l’écran.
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
        notes: Avec le profil communautaire, Home Assistant pouvait réduire la luminosité du panneau, éteindre complètement l’écran et le réveiller. Toucher l’écran ne le réveille pas. L’un ou l’autre des boutons de volume le réveille.
      - behavior: light
        outcome: untested
        notes: Android signale un capteur de lumière ambiante. Aucune réaction à des variations réelles de luminosité n’a été signalée.
      - behavior: proximity
        outcome: untested
        notes: Android signale un capteur de proximité. Aucune réaction n’a été signalée.
      - behavior: microphone
        outcome: untested
        notes: Le fonctionnement n’a pas été établi sur ce micrologiciel. Le profil ne déclare aucun microphone. À partir de la version 1.0, l’application du panneau ne propose donc l’assistant vocal que si Android signale un microphone intégré. L’application vérifie que ce microphone capte du son avant de se mettre à l’écoute.
    limitations:
      - Ces résultats concernent le panneau et la version du micrologiciel d’un seul propriétaire. Le profil est disponible uniquement par importation et n’est pas sélectionné automatiquement.
      - Ne définissez ni code PIN, ni schéma, ni mot de passe sur le panneau. Sur un panneau protégé, la fonction d’extinction de l’écran réduit la luminosité sans mettre le panneau en veille.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Avant de pouvoir utiliser Panel Assistant, vous devez remplacer le logiciel de Lenovo par LineageOS 15.1 (Android 8.1). Le micrologiciel d’origine n’est pris en charge ni sur l’édition Teams ni sur l’édition Zoom. Panel Assistant ne fournit aucune instruction pour déverrouiller le panneau ou réinstaller son micrologiciel.

[Un propriétaire indique](https://github.com/panel-assistant/android/issues/130) que le tableau de bord fonctionne pour un usage de base sous LineageOS 15.1.

1. Ne définissez ni code PIN, ni schéma, ni mot de passe. Sinon, le panneau se contente de réduire la luminosité quand l’écran devrait s’éteindre.
2. Accordez à l’application du panneau l’[autorisation **Modifier les paramètres système**](/fr/home-assistant/repairs/#panel-permissions) pour qu’elle puisse réduire la luminosité de l’écran.
3. [Importez et activez le profil communautaire](/fr/reference/profiles/community/lenovo-thinksmart-view/#first-activation) pour que l’écran puisse s’éteindre complètement. Régler la luminosité à zéro ne suffit pas à l’éteindre.
4. Désactivez ou activez **Écran** depuis Home Assistant. Toucher l’écran ne réveille pas le panneau, mais vous pouvez le réveiller avec l’un ou l’autre des boutons de volume.

<a id="community-profile-version"></a>

## Version du profil communautaire

Le profil communautaire est à la révision `0.4.1`. Il nécessite la version 1.1.0-rc1 ou ultérieure de l’application du panneau. Il ne correspond qu’aux versions de LineageOS qui indiquent `ro.lineage.device=starfire`.

Pour vérifier la vôtre, exécutez `adb shell getprop ro.lineage.device`.

La révision précédente `0.3.0` ne vérifie pas la présence de LineageOS. Si vous l’avez importée, elle reste active après une mise à jour de l’application jusqu’à ce que vous importiez et activiez le fichier plus récent.

<a id="stock-firmware-limits"></a>

## Limites du micrologiciel d’origine

Le micrologiciel d’origine est verrouillé sur son application de réunion (Microsoft Teams pour l’édition Teams ou Zoom pour l’édition Zoom). Il ne propose aucune méthode standard pour installer des applications Android.

<a id="hardware-details"></a>

## Caractéristiques matérielles

Ces informations proviennent des rapports du propriétaire ci-dessus et de l’analyse de l’image LineageOS `lenovo-thinksmart-view-lineage-15.1-20240531`. Tout élément dont le fonctionnement n’est pas confirmé dans ces rapports reste à vérifier.

- **Modèle :** `CD-18781Y`. Les éditions Teams et Zoom utilisent le même matériel.
- **Processeur :** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`). Il exécute uniquement des applications `armeabi-v7a` 32 bits.
- **WebView :** Android 8.1 (API 27) accepte uniquement `com.android.webview`, jusqu’à Chromium 138.
- **Écran :** Écran tactile capacitif de 8,0 pouces 1280×800. Le profil l’éteint avec `KEYCODE_SLEEP`.
- **Capteurs :** Lumière ambiante, proximité et mouvements du panneau lui-même. Aucun rapport de propriétaire ne confirme les mesures en temps réel.
- **Caméra :** Caméra avant de 5 MP avec cache coulissant.
- **Audio :** Deux microphones avec un interrupteur physique pour les couper et un haut-parleur de 10 W. Aucun rapport de propriétaire ne confirme le fonctionnement de la caméra ou des microphones.
- **Indisponibles :** Relais intégrés, modules radio Zigbee ou Thread.
