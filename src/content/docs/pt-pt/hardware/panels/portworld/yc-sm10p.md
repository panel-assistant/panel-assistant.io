---
title: Portworld YC-SM10P
description: Compatibilidade com o painel de controlo e âmbito dos testes relatados por um proprietário do Portworld YC-SM10P.
vendor: Portworld
model: YC-SM10P
soc: Rockchip RK3566 (RK3576 na versão de 2026 com Android 14)
android: '11'
screen: 10,1 pol., 1280 × 800
sold_as:
  - brand: Sunworld
    name: 'YC-SM10P'
    note: 'Alguns vendedores anunciam-no com o nome Sunworld'
support: Community-tested
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-138-generic
    source: https://github.com/panel-assistant/android/issues/138
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.6
      appBuild: '527'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: O proprietário relatou que o painel de controlo funcionava bem com o motor de renderização integrado e o perfil Generic. A interação tátil não foi verificada em separado.
    limitations:
      - Este relato sobre o painel de controlo é anterior aos testes com o perfil comunitário. Consulte o relato posterior para ver os resultados corrigidos dos sensores.
  - schemaVersion: 1
    id: android-138-corrected-hardware
    source: https://github.com/panel-assistant/android/issues/138#issuecomment-5570358840
    observed: unknown
    model:
      manufacturer: Portworld
      name: YC-SM10P
    firmware:
      build: C06-V21.3-YC-10.1MIPI-TV101WXM-NM1-SW0.6-20231013-270
      android: '11'
    software:
      appVersion: 0.9.7-rc3
      appBuild: '707'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: community
      id: community.yc-sm10p
      revision: unknown
    results:
      - behavior: brightness
        outcome: works
        notes: O controlo do brilho funcionou depois de conceder a permissão WRITE_SETTINGS.
      - behavior: sleep-wake
        outcome: works
        notes: Durante a suspensão e a reativação, o proprietário observou valores de alimentação da retroiluminação de 4 / 0 e valores de brilho de 0 / 120.
      - behavior: light
        outcome: fails
        notes: 'Correção. O sensor indicado inicialmente não reagiu. O registo de arranque dos sensores não confirmou nenhuma leitura.'
      - behavior: proximity
        outcome: fails
        notes: 'Correção. O sensor indicado não reagiu. A indicação inicial de que funcionava foi retirada.'
      - behavior: buttons
        outcome: not-fitted
        notes: O proprietário não indicou a presença de botões físicos.
      - behavior: leds
        outcome: not-fitted
        notes: O proprietário não indicou a presença de LEDs.
      - behavior: relays
        outcome: not-fitted
        notes: O proprietário não indicou a presença de relés.
    limitations:
      - O perfil comunitário ativo era a versão 0.1.1. O valor exato do hash da revisão é desconhecido.
      - O acesso direto por su funcionou. A persistência do serviço auxiliar ficou por confirmar.
      - A compatibilidade com o painel de controlo foi relatada anteriormente com o perfil Generic. Neste relato, não voltou a ser verificada em separado com o perfil comunitário.
sourceCommit: 161663cc1017c4c51696b7e49bd7749771910b78
---

Um proprietário relatou que as funções básicas do painel de controlo funcionavam com o perfil Generic. Os relatos apresentam resultados separados para cada controlo e sensor. O relato não corresponde a um ensaio de bancada e não permite tirar conclusões sobre todas as versões do firmware.

<a id="published-specifications"></a>

## Especificações publicadas

Os anúncios deste painel no AliExpress indicam um ecrã de 10,1 pol. com uma resolução de 1280 × 800. Há duas versões à venda com o mesmo nome de modelo. Um anúncio indica um Rockchip RK3566 com Android 11. É dessa versão que provêm os relatos acima. Outro anúncio descreve uma versão de 2026 com RK3576, Android 14, 4 GB de RAM, ecrã IPS e ligações RJ45, RS485 e USB Type-C. Um terceiro anúncio vende o painel como Sunworld YC-SM10P.

Estas informações vêm de anúncios consultados em novembro de 2026 e não de medições. O campo da marca no anúncio não identifica o vendedor. Consulte o [anúncio da versão RK3566](https://www.aliexpress.com/item/1005011952795896.html), o [anúncio da versão RK3576](https://www.aliexpress.com/item/1005012371267912.html) e o [anúncio com o nome Sunworld](https://www.aliexpress.com/item/1005012467458518.html).
