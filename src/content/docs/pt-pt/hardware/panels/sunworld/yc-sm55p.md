---
sourceCommit: f48cae37b1569e09b02fb20336a54a662dfcbac6
title: Sunworld YC-SM55P
description: Compatibilidade com o painel de controlo relatada por um proprietário e resultados de testes de alcance limitado para o Sunworld YC-SM55P.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5.5 in, 1280 × 720
support: Community-tested
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-129-generic
    source: https://github.com/panel-assistant/android/issues/129
    observed: '2026-08-28'
    model:
      manufacturer: Sunworld
      name: YC-SM55P
    firmware:
      build: P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01
      android: '14'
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
        notes: O proprietário relatou que funcionava como dispositivo Generic. O motor de apresentação incorporado indicou que o painel de controlo foi apresentado. A interação tátil não foi confirmada separadamente.
      - behavior: proximity
        outcome: not-fitted
        notes: O proprietário confirmou a ausência de hardware de proximidade.
      - behavior: leds
        outcome: not-fitted
        notes: O proprietário relatou que não havia LED de cor.
    limitations:
      - O relato refere-se ao perfil Generic. A publicação posterior de um perfil comunitário não comprova que esse perfil tenha sido ativado nem que suporte o hardware.
      - Vendido como Sunworld YC-SM55P numa placa Portworld P76S01. O identificador de modelo devolvido pelo Android é rk3576s_u.
      - O proprietário confirmou que o painel não tinha câmara. As declarações do firmware, por si só, não comprovam a presença física do hardware.
---

Um proprietário relata compatibilidade básica com o painel de controlo através do perfil Generic. Os resultados para os vários controlos e sensores aparecem em separado abaixo. O relato não resulta de uma inspeção em bancada nem é extensível a todas as versões de firmware.

<a id="published-specifications"></a>

## Especificações publicadas

Um anúncio no AliExpress que indica Sunworld como marca descreve um ecrã IPS de 5,5 polegadas com resolução de 1280 × 720, dois microfones, um altifalante de 1 W, sem câmara, com RJ45 e alimentação a 12 V CC ou por Ethernet. O título também menciona RS485. Os vendedores anunciam o painel com Android 11 ou 13. A unidade do relato acima tinha Android 14. Estes dados vêm do [anúncio](https://www.aliexpress.com/item/1005012430488902.html), consultado em novembro de 2026, e não de medições.
