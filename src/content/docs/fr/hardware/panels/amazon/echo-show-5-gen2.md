---
title: 'Amazon Echo Show 5 (2e génération)'
description: 'Compatibilité du tableau de bord et résultats d’essais limités, signalés par un propriétaire sur un Echo Show 5 de 2021 équipé de LineageOS 18.1 après flashage.'
vendor: Amazon
model: Echo Show 5 (2nd generation)
android: '11'
support: Community-tested
sold_as:
  - brand: Amazon
    name: 'Echo Show 5 Kids (2nd generation)'
evidence: []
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
        outcome: works
        notes: 'Le propriétaire indique que l’application fonctionnait bien avec le profil Generic. Le fonctionnement des commandes tactiles n’a pas été établi séparément.'
    limitations:
      - 'L’appareil utilise une image communautaire de LineageOS 18.1 à la place du système Fire OS d’Amazon. Fire OS d’origine ne peut pas exécuter l’application du panneau. Le déverrouillage et le flashage ne relèvent pas de Panel Assistant.'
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
      level: community
      id: community.cronos-lineageos18
      revision: unknown
    results:
      - behavior: brightness
        outcome: untested
        notes: 'Le propriétaire indique que le rétroéclairage sous Android va de 10 à 255. Il n’a pas fait de retour distinct sur le réglage de la luminosité depuis Home Assistant.'
      - behavior: light
        outcome: untested
        notes: 'Android signale une entrée pour les mesures de lumière ambiante. La réaction à des variations réelles de luminosité n’a pas été établie.'
      - behavior: proximity
        outcome: not-fitted
        notes: 'Aucun capteur de proximité n’a été signalé.'
      - behavior: leds
        outcome: not-fitted
        notes: 'Aucune LED n’a été signalée.'
      - behavior: relays
        outcome: not-fitted
        notes: 'Aucun relais n’a été signalé.'
    limitations:
      - 'L’application sélectionnait ce profil sur ce panneau lorsqu’il était encore intégré, avant son transfert dans le catalogue communautaire de profils à importer manuellement. Ce profil n’est pas sélectionné automatiquement.'
      - 'Seule la deuxième génération de 2021 est couverte (nom de code cronos). Ces informations ne s’étendent ni aux Echo Show 5 de première ou de troisième génération ni à aucun Echo Show 8.'
sourceCommit: fd47cd5eb667148a4d630406ec45f4449846015c
---

L’Echo Show 5 Kids (2e génération) est le même appareil de 2021, vendu avec une coque pour enfants et un abonnement. Cette page couvre donc aussi cette version. Un propriétaire signale une compatibilité de base du tableau de bord sur un Echo Show 5 de 2021 équipé de LineageOS 18.1 après flashage. Ce résultat ne s’applique ni aux autres modèles Echo Show ni au système Fire OS d’Amazon. La page du [profil communautaire](/fr/reference/profiles/community/echo-show-5-gen2/), à importer manuellement, rassemble tous les éléments disponibles. Les rapports de propriétaires présentent des résultats séparés pour les différentes commandes et les différents capteurs qu’ils abordent. Ces résultats ne proviennent pas d’une inspection sur banc d’essai du projet.
