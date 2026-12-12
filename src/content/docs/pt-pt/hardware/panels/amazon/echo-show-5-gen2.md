---
title: Amazon Echo Show 5 (2.ª geração, apenas relato com LineageOS)
description: Relato de um proprietário sobre o Echo Show 5 de 2021 com LineageOS 18.1. O projeto Panel Assistant ainda não confirmou o funcionamento num dispositivo. O Fire OS de origem não é suportado.
vendor: Amazon
model: Echo Show 5 (2nd generation)
android: '11'
support: Apenas relato de proprietário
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
        outcome: untested
        notes: O proprietário relatou que a aplicação funcionava bem com o perfil Generic. O relato não descreve testes do painel de controlo, da interação tátil ou da ligação ao Home Assistant.
    limitations:
      - O relato abrange uma imagem comunitária do LineageOS 18.1. O Panel Assistant não dispõe de um método de instalação suportado para o Fire OS de origem.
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
        notes: O proprietário indicou que a retroiluminação no Android variava entre 10 e 255. O relato não descreve separadamente a regulação do brilho a partir do Home Assistant.
      - behavior: light
        outcome: untested
        notes: O Android indica uma entrada de luz ambiente. Não foi demonstrada uma resposta a alterações reais da luz.
      - behavior: proximity
        outcome: untested
        notes: O relato não menciona nenhum sensor de proximidade.
      - behavior: leds
        outcome: untested
        notes: O relato não menciona nenhum LED.
      - behavior: relays
        outcome: untested
        notes: O relato não menciona nenhum relé.
    limitations:
      - O relatório de diagnóstico do proprietário de 12 de julho mostrou que o perfil preliminar correspondia ao dispositivo quando ainda vinha incluído na aplicação. Desde a v0.9.5, a versão provisória do perfil está disponível para importação manual. Este relato é anterior a essa versão.
      - Os dois relatos referem-se ao mesmo proprietário, ao mesmo aparelho de 2.ª geração de 2021 e à mesma imagem do LineageOS.
---

Um proprietário relatou ter executado o ha-paneld num Echo Show 5 (2.ª geração, 2021, `cronos`) com LineageOS 18.1. O projeto ainda não o confirmou num dispositivo. O Fire OS de origem não é suportado e o relato não demonstra compatibilidade com a edição Kids nem com qualquer outro modelo Echo Show.

Recomendamos escolher outro dispositivo para o painel de controlo do Home Assistant. Se já tem este Echo, consulte o [perfil comunitário e guia de compra](/pt-pt/reference/profiles/community/echo-show-5-gen2/) para conhecer o relato do proprietário, as limitações da versão provisória do perfil e as opções com melhor suporte.
