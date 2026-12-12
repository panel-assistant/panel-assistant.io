---
title: Lenovo ThinkSmart View
description: Compatibilidade com o painel de controlo e âmbito dos testes relatados por um proprietário do Lenovo ThinkSmart View com LineageOS 8.1.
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
        notes: O proprietário relatou que tudo funcionava, à exceção de desligar o ecrã. A interação tátil não foi verificada em separado.
      - behavior: brightness
        outcome: works
        notes: Foi possível reduzir o brilho depois de conceder a permissão Modify system settings (Modificar definições do sistema).
      - behavior: sleep-wake
        outcome: fails
        notes: Com o perfil Generic, o painel de controlo continuava visivelmente iluminado mesmo com o brilho a zero. Este firmware não disponibiliza um controlo da retroiluminação que permita desligar o ecrã.
    limitations:
      - O dispositivo usa uma imagem comunitária do LineageOS 8.1 com acesso root em vez do firmware da Lenovo. O Panel Assistant não abrange o desbloqueio nem a reinstalação de firmware.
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
        notes: Com o perfil comunitário, foi possível reduzir o brilho do painel, desligar totalmente o ecrã e reativá-lo a partir do Home Assistant. Tocar no ecrã não o reativa. Qualquer um dos dois botões de volume o reativa.
      - behavior: light
        outcome: untested
        notes: O Android indica a presença de um sensor de luz ambiente. O proprietário não relatou se o sensor reagiu a alterações reais da luz.
      - behavior: proximity
        outcome: untested
        notes: O Android indica a presença de um sensor de proximidade. O proprietário não relatou se o sensor reagiu.
      - behavior: microphone
        outcome: untested
        notes: O funcionamento do microfone não foi demonstrado neste firmware. O perfil mantém-no desativado.
    limitations:
      - O relato abrange apenas o painel de um proprietário e a respetiva compilação de firmware. É necessário importar o perfil, pois este não é selecionado automaticamente.
      - Não defina um PIN, um padrão ou uma palavra-passe no painel. Se tiver configurado um destes métodos de bloqueio, o comando para desligar o ecrã reduz o brilho sem pôr o painel em suspensão.
sourceCommit: 161663cc1017c4c51696b7e49bd7749771910b78
---

O ThinkSmart View foi vendido em edições para Microsoft Teams e Zoom. Ambas usam o mesmo hardware com software de videoconferência diferente, pelo que esta página abrange as duas. Um proprietário relatou que as funções básicas do painel de controlo funcionavam num ThinkSmart View em que instalou o LineageOS 8.1. Para desligar o ecrã e reativar o painel, é preciso importar o [perfil comunitário](/pt-pt/reference/profiles/community/lenovo-thinksmart-view/). A página do perfil inclui os passos de ativação e a documentação completa dos testes. Os relatos dos proprietários apresentam resultados separados para cada controlo e sensor. Estes resultados não correspondem a um ensaio de bancada e não comprova o funcionamento no firmware da Lenovo.
