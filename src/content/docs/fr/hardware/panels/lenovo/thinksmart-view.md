---
title: Lenovo ThinkSmart View
description: Compatibilité avec le tableau de bord signalée par un propriétaire et résultats de tests limités pour le Lenovo ThinkSmart View sous LineageOS 8.1.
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
      - Le panneau utilise une image communautaire de LineageOS 8.1 avec accès root. Il ne s’agit pas du micrologiciel de Lenovo. Panel Assistant ne couvre ni le déverrouillage ni la réinstallation du micrologiciel.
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
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

Le ThinkSmart View a été vendu en éditions Microsoft Teams et Zoom. Elles utilisent le même matériel avec des logiciels de réunion différents. Cette page couvre les deux éditions. Un propriétaire a signalé que les fonctions de base du tableau de bord étaient compatibles avec un ThinkSmart View sur lequel il avait réinstallé le micrologiciel avec LineageOS 8.1. L’extinction de l’écran et le réveil nécessitent le [profil communautaire](/fr/reference/profiles/community/lenovo-thinksmart-view/), disponible uniquement par importation. La page du profil présente les étapes d’activation et l’ensemble des preuves. Les rapports des propriétaires indiquent séparément les résultats des différentes commandes et des capteurs. Ces données ne proviennent pas d’un examen sur banc d’essai et ne permettent pas de conclure sur le micrologiciel de Lenovo.
