---
title: Amazon Echo Show 5 (2e génération, rapport sous LineageOS uniquement)
description: Un rapport de propriétaire sous LineageOS 18.1 pour l’Echo Show 5 de 2021. Panel Assistant ne l’a pas vérifié sur un appareil et Fire OS d’origine n’est pas pris en charge.
vendor: Amazon
model: Echo Show 5 (2e génération)
soc: MediaTek MT8163
screen: 5,5 pouces 960×480
android: '11'
support: Rapport d’un propriétaire uniquement
root: Aucun sous Fire OS d’origine. LineageOS 18.1 userdebug installé par le propriétaire permet le débogage root.
webview_ships_with: 'AOSP System WebView sous LineageOS 18.1 (Android 11)'
webview_can_reach: 'System WebView actuel pour Android 11 (com.android.webview ou com.google.android.webview, armeabi-v7a 32 bits uniquement)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2e génération, cronos), 5,5 pouces 960×480, un rapport de propriétaire sous LineageOS 18.1'
covers:
  - name: Echo Show 5 (1st generation)
    note: Nom de code checkers, écran 5,5 pouces 960×480, MT8163, analyse du micrologiciel LineageOS 18.1 uniquement (aucun essai sur matériel réel)
  - name: Echo Show 8 (1st generation)
    note: Nom de code crown, écran 8,0 pouces 1280×800, MT8163, analyse du micrologiciel LineageOS 18.1 uniquement (aucun essai sur matériel réel)
  - name: Echo Spot (1st generation)
    note: Nom de code rook, écran circulaire de 2,5 pouces en 480×480, capteur TI OPT3001 mesurant uniquement la lumière ambiante (aucun capteur de proximité), aucun service de cache de caméra, MT8163, analyse du micrologiciel LineageOS 18.1 uniquement (aucun essai sur un appareil réel)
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
      - 'Le diagnostic fourni par le propriétaire le 12 juillet montrait que le profil préliminaire, alors intégré à l’application, correspondait à l’appareil. Depuis la version v0.9.5, le brouillon peut être importé manuellement. Ce rapport est antérieur à ce brouillon.'
      - 'Les deux rapports proviennent du même propriétaire, du même appareil de deuxième génération de 2021 et de la même image LineageOS.'
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Vous cherchez un panneau pour Home Assistant ? Choisissez un autre modèle dans le [guide des panneaux](/fr/install/supported-panels/).

Si votre Echo [figure dans la liste ci-dessous](#models) et fonctionne déjà sous LineageOS 18.1, consultez le [guide du profil communautaire](/fr/reference/profiles/community/echo-show-5-gen2/) pour obtenir son fichier de configuration. Les étapes du guide concernent uniquement l’Echo Show 5 (2e génération).

Les trois autres modèles nécessitent Panel Assistant 1.1. Téléchargez le [fichier pour `checkers` et `crown`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml) ou le [fichier pour `rook`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml), puis [importez-le](/fr/reference/profiles/community/).

Fire OS, le système fourni avec les appareils Echo, n’est pas pris en charge. Il ne propose ni mode développeur utilisable ni méthode standard pour installer des applications Android tierces. Panel Assistant ne fournit aucune instruction pour déverrouiller le chargeur de démarrage ou remplacer Fire OS par LineageOS.

<a id="what-has-been-tested"></a>

## Ce qui a été testé

[Un propriétaire a indiqué](https://github.com/panel-assistant/android/issues/28) avoir exécuté l’application du panneau (ha-paneld) sur un Echo Show 5 (2e génération, `cronos`) sous LineageOS 18.1. Le projet ne l’a pas encore confirmé sur un appareil.

Les trois autres modèles n’ont pas été testés sur du matériel réel. Les éditions Kids ne sont pas couvertes. Les générations plus récentes, comme l’Echo Show 8 (2e génération) ou l’Echo Show 5 (3e génération), ne le sont pas non plus.

<a id="models"></a>

## Modèles

Dans Panel Assistant 1.1, les profils communautaires vérifient `ro.product.system.device` et l’identifiant de compilation de LineageOS. Le brouillon antérieur du profil `cronos` pour la version 1.0 de l’application du panneau ne vérifie pas la présence de LineageOS.

| Modèle                       | `ro.product.system.device` | Écran                          | Image LineageOS analysée                     |
| ---------------------------- | -------------------------- | ------------------------------ | -------------------------------------------- |
| Echo Show 5 (1re génération) | `checkers`                 | 5,5 pouces 960×480             | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5 (2e génération)  | `cronos`                   | 5,5 pouces 960×480             | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8 (1re génération) | `crown`                    | 8,0 pouces 1280×800            | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot (1re génération)   | `rook`                     | 2,5 pouces 480×480, circulaire | `amazon-rook-lineage-18.1-rook-v0.3`         |

<a id="hardware-details"></a>

## Caractéristiques matérielles

Ces informations proviennent de l’analyse des quatre images LineageOS. Elles n’ont pas été vérifiées sur un appareil réel.

- **Processeur :** MediaTek MT8163, Android 11. Seules les applications `armeabi-v7a` 32 bits peuvent s’exécuter.
- **WebView :** `com.android.webview` ou `com.google.android.webview`.
- **Extinction de l’écran :** Les profils 1.1 utilisent `brightness-zero` par défaut pour tenter de préserver le réveil tactile en attendant des essais sur un appareil réel. Le réveil tactile reste à confirmer. On ignore également si `accessibility-lock` permet de réveiller l’écran au toucher ou nécessite un bouton de volume.
- **Écran tactile :** `goodix-ts.idc` ne déclare pas `touch.wake = 1` sur `checkers`, `cronos` et `rook`. Le contrôleur tactile de `crown` reste à confirmer.
- **Accès root :** Les profils 1.1 fonctionnent sans accès root. L’application n’en dispose donc pas. Activez `AccessibilityService` d’Android pour simuler un toucher à distance, prendre des captures d’écran et contrôler la barre de navigation. `/system/bin/adb_root` est réservé au débogage ADB.
- **Taille du tableau de bord :** `community-cronos-lineageos18.yaml` définit `dashboard_zoom: 85`. L’Echo Show 8 affiche les tableaux de bord standard à 100 %. L’Echo Spot nécessite une disposition avec une carte Coup d’œil ou Horloge.
- **Cache de la caméra :** Sur `checkers`, `cronos` et `crown`, Panel Assistant traite le commutateur physique en lecture seule. L’Echo Spot n’a pas de service de cache de caméra.
- **Caméra et microphone :** Leur fonctionnement reste à confirmer sur les quatre modèles.
- **Capteurs des Echo Show 5 et 8 (mesures sur appareil non vérifiées) :** Les images donnent accès aux mesures de lumière ambiante et de proximité (`JSA1214`). Le rapport du propriétaire ne mentionne aucun capteur de proximité sur l’Echo Show 5 (2e génération).
- **Capteurs de l’Echo Spot (mesures sur appareil non vérifiées) :** Un capteur de lumière `OPT3001` et aucun capteur optique de proximité.
- **Boutons et audio :** Touches de volume, bouton de coupure du microphone et audio standard d’Android.
- **Équipements absents :** Relais, Ethernet, PoE, Zigbee et Thread.
