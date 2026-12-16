---
title: Amazon Echo Show 5 (2e génération, rapport sous LineageOS uniquement)
description: Un rapport de propriétaire sous LineageOS 18.1 pour l’Echo Show 5 de 2021. Panel Assistant ne l’a pas vérifié sur un appareil et Fire OS d’origine n’est pas pris en charge.
vendor: Amazon
model: Echo Show 5 (2nd generation)
soc: MediaTek MT8163
screen: 5,5 pouces 960×480
android: '11'
support: Rapport d’un propriétaire uniquement
root: Aucun sous Fire OS d’origine ; LineageOS 18.1 userdebug installé par le propriétaire permet le débogage root
webview_ships_with: 'AOSP System WebView sous LineageOS 18.1 (Android 11)'
webview_can_reach: 'System WebView actuel pour Android 11 (com.android.webview ou com.google.android.webview, armeabi-v7a 32 bits uniquement)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2e génération, cronos), 5,5 pouces 960×480, un rapport de propriétaire sous LineageOS 18.1'
covers:
  - name: Echo Show 5 (1re génération)
    note: Nom de code checkers, écran 5,5 pouces 960×480, MT8163, analyse du micrologiciel LineageOS 18.1 uniquement (aucun essai sur matériel réel)
  - name: Echo Show 8 (1re génération)
    note: Nom de code crown, écran 8,0 pouces 1280×800, MT8163, analyse du micrologiciel LineageOS 18.1 uniquement (aucun essai sur matériel réel)
  - name: Echo Spot (1re génération)
    note: Nom de code rook, écran circulaire de 2,5 pouces en 480×480, capteur de lumière ambiante TI OPT3001 sans capteur de proximité, aucun service de cache de caméra, MT8163, analyse du micrologiciel LineageOS 18.1 uniquement (aucun essai sur un appareil réel)
ownerReports:
  - schemaVersion: 1
    id: android-28-generic
    source: https://github.com/panel-assistant/android/issues/28
    observed: '2026-07-10'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.0
      appBuild: '158'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: untested
        notes: 'Le propriétaire indique que l’application fonctionnait bien avec Generic. Le rapport ne décrit aucun test du tableau de bord, du tactile ou de la connexion à Home Assistant.'
    limitations:
      - 'Le rapport couvre une image communautaire de LineageOS 18.1. Panel Assistant ne propose aucune méthode d’installation prise en charge pour Fire OS d’origine.'
  - schemaVersion: 1
    id: android-28-profile
    source: https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989
    observed: '2026-07-15'
    model:
      manufacturer: Amazon
      name: Echo Show 5 (2nd generation, cronos)
    firmware:
      build: lineage_cronos-userdebug 11 RQ3A.211001.001 eng.r0rt1z.20260624.021154 test-keys
      android: '11'
    software:
      appVersion: 0.9.2-rc1
      appBuild: '200'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: built-in
      id: echo-show-5-gen2
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: 'Le propriétaire indique que le rétroéclairage sous Android va de 10 à 255. Il n’a pas fait de retour distinct sur le réglage de la luminosité depuis Home Assistant.'
      - behavior: light
        outcome: untested
        notes: 'Android signale une entrée pour les mesures de lumière ambiante. La réaction à des variations réelles de luminosité n’a pas été établie.'
      - behavior: proximity
        outcome: untested
        notes: 'Aucun capteur de proximité n’a été signalé.'
      - behavior: leds
        outcome: untested
        notes: 'Aucune LED n’a été signalée.'
      - behavior: relays
        outcome: untested
        notes: 'Aucun relais n’a été signalé.'
    limitations:
      - 'Le diagnostic du propriétaire du 12 juillet montrait une correspondance avec le profil préliminaire alors intégré. Depuis v0.9.5, le brouillon est disponible par importation manuelle. Ce rapport est antérieur à ce brouillon.'
      - 'Les deux rapports proviennent du même propriétaire, du même appareil de deuxième génération de 2021 et de la même image LineageOS.'
sourceCommit: ead1bdbb4717afd2d2256102c0163658d84a6bd9
---

Un propriétaire a signalé l’exécution de ha-paneld sur un Echo Show 5 (2e génération, 2021, `cronos`) sous LineageOS 18.1. Le projet ne l’a pas encore confirmé sur un appareil. Fire OS d’origine n’est pas pris en charge. L’analyse statique des images communautaires LineageOS 18.1 documente aussi les modèles apparentés MediaTek MT8163 (`checkers`, `crown` et `rook`, indiqués ci-dessus), qui n’ont toujours pas été testés sur du matériel réel ; les éditions Kids et les générations plus récentes (comme Echo Show 8 Gen 2 ou Echo Show 5 Gen 3) ne sont pas couvertes.

Nous recommandons de choisir un autre panneau pour un tableau de bord Home Assistant. Si vous possédez déjà l’un de ces modèles Echo MT8163 sous LineageOS 18.1, consultez le [profil communautaire et le guide d’achat](/fr/reference/profiles/community/echo-show-5-gen2/) pour les observations du propriétaire, les limites des brouillons de profils et les solutions mieux prises en charge.

## Limites du micrologiciel d’origine

Fire OS d’Amazon d’origine sur les appareils Echo Show et Echo Spot ne propose ni mode développeur utilisable ni méthode normale d’installation d’applications Android tierces ; le micrologiciel d’origine n’est donc pas pris en charge. Panel Assistant ne fournit pas d’instructions de déverrouillage du chargeur de démarrage, de flashage ou d’installation d’un système d’exploitation personnalisé. Dans Panel Assistant 1.1, les profils communautaires disponibles uniquement par importation exigent des versions de LineageOS 18.1 installées par le propriétaire (`ro.product.system.device` parmi `checkers`, `cronos`, `crown` ou `rook`, associé à une identité de version LineageOS) ; Fire OS d’origine ne correspond donc jamais à ces profils (le brouillon `cronos` 1.0 antérieur sur `main` précède ces contrôles LineageOS).

## Modèles et identité de la carte

- **Echo Show 5 (1re génération) :** `ro.product.system.device=checkers`, `ro.product.system.model=Echo Show 5`, 5,5 pouces 960×480 en paysage (`amazon-checkers-lineage-18.1-checkers-v0.9`).
- **Echo Show 5 (2e génération) :** `ro.product.system.device=cronos`, `ro.product.system.model=Echo Show 5 (2nd Generation)`, 5,5 pouces 960×480 en paysage (`amazon-cronos-lineage-18.1-cronos-v0.6`).
- **Echo Show 8 (1re génération) :** `ro.product.system.device=crown`, `ro.product.system.model=Echo Show 8`, 8,0 pouces 1280×800 en paysage (`amazon-crown-lineage-18.1-crown-v0.7`).
- **Echo Spot (1re génération) :** `ro.product.system.device=rook`, `ro.product.system.model=Echo Spot`, écran circulaire 2,5 pouces 480×480 (`amazon-rook-lineage-18.1-rook-v0.3`). Le nom de code `rook` désigne l’Echo Spot de 1re génération et ne couvre pas l’Echo Show 8 (2e génération).

## Référence matérielle pour les appareils préparés par leur propriétaire

Les détails matériels ci-dessous proviennent de l’analyse statique des quatre images communautaires LineageOS 18.1 et n’ont pas été vérifiés sur un appareil réel au banc d’essai.

- **SoC et ABI :** MediaTek MT8163, Android 11 (API 30, `RQ3A.211001.001`, `userdebug`, SELinux permissif), **espace utilisateur `armeabi-v7a` 32 bits uniquement** (`ro.product.cpu.abilist=armeabi-v7a,armeabi` ; `abilist64` est vide). Les binaires 64 bits (`arm64-v8a`) ne peuvent pas s’exécuter. La configuration du framework Android 11 autorise à la fois `com.android.webview` et `com.google.android.webview` (`armeabi-v7a`).
- **Rétroéclairage et extinction de l’écran.** La luminosité utilise le réglage standard `Settings.System.screen_brightness` (`0`–`255`) via `mediatek,lcd-backlight`. Ce pilote utilise la classe LED MediaTek sans nœud de rétroéclairage Linux `bl_power`. De plus, `goodix-ts.idc` ne déclare pas `touch.wake = 1` dans les images dont le contrôleur tactile Goodix a été confirmé (`checkers`, `cronos` et `rook`). L’analyse statique n’a pas confirmé le contrôleur tactile de `crown`. Dans Panel Assistant 1.1, les profils communautaires utilisent donc `brightness-zero` par défaut, sans accès root et dans le but de conserver le réveil tactile, en attendant de vérifier sur banc si le verrouillage d’accessibilité d’Android 11 (`accessibility-lock`, `GLOBAL_ACTION_LOCK_SCREEN`) autorise le réveil tactile ou nécessite un bouton de volume physique.
- **Fonctionnement sans accès root.** LineageOS 18.1 sans modification fournit `/system/bin/adb_root` pour le débogage ADB uniquement, sans `su` accessible aux applications. Dans Panel Assistant 1.1, les profils communautaires fonctionnent sans accès root (`platform.su_form: none`, `platform.app_can_su: false`). Une fois activé sur le panneau, `AccessibilityService` d’Android permet de simuler un toucher à distance, de prendre des captures d’écran et de contrôler la barre de navigation sans `su` applicatif.
- **Réglages d’affichage par défaut.** `community-cronos-lineageos18.yaml` fixe `setting_defaults.dashboard_zoom: 85` pour la zone d’affichage large et peu haute de 5,5 pouces en 960×480. L’Echo Show 8 (`1280×800`) affiche les tableaux de bord standard à 100 %. L’Echo Spot (écran circulaire `480×480`) nécessite une disposition dédiée avec une carte Coup d’œil ou Horloge.
- **Cache de confidentialité de la caméra (lecture seule) :** Sur `checkers`, `cronos` et `crown`, `EchoParts` gère le commutateur matériel `9` (`SW_CAMERA_LENS_COVER`). Panel Assistant traite le commutateur du cache physique en lecture seule stricte, sans jamais le réserver exclusivement ni y écrire. L’Echo Spot (`rook`) n’a pas de service de cache de caméra `EchoParts`.
- **Capteurs.** Sur les Echo Show 5/8 (`checkers`, `cronos`, `crown`), `SensorManager` d’Android expose la lumière ambiante et la proximité (Solteam `JSA1214`, I2C `0x44`). L’Echo Spot (`rook`) possède un capteur TI `OPT3001` (I2C `0x44`) qui mesure uniquement la lumière ambiante, sans capteur optique de proximité. Son profil dédié ne recherche donc pas de capteur de proximité. Les mesures sur appareil restent à caractériser.
- **Boutons, audio et thermique :** Touches de volume et bouton physique de coupure du microphone via `gpio-keys` / `mute-gpio` ; `AudioRecord` / `AudioTrack` standard d’Android (`amazon_wrapper`, avec amplificateur de haut-parleur TI TAS5805M sur `cronos`) ; zones thermiques MediaTek standard à `/sys/class/thermal/thermal_zone*/temp` (millièmes de degré Celsius) ; débogage root standard de LineageOS 18.1 (`/system/bin/adb_root`) lorsque le propriétaire l’active dans les options pour développeurs.
- **Indisponibles.** Installation sur Fire OS d’origine, `su` intégré et accessible aux applications sur LineageOS 18.1 sans modification, capteur optique de proximité sur Echo Spot (`rook`), exécution 64 bits (`arm64-v8a`), relais intégrés, Ethernet/PoE et radios Zigbee/Thread.
