---
title: Amazon Echo Show 5 (2.ª geração, apenas um relato com LineageOS)
description: Relato de um proprietário sobre o Echo Show 5 de 2021 com LineageOS 18.1. O projeto Panel Assistant ainda não confirmou o funcionamento num dispositivo. O Fire OS de origem não é suportado.
vendor: Amazon
model: Echo Show 5 (2.ª geração)
soc: MediaTek MT8163
screen: 5,5 polegadas, 960×480
android: '11'
support: Apenas um relato de um proprietário
root: Sem acesso root no Fire OS de origem. O LineageOS 18.1 userdebug instalado pelo proprietário disponibiliza depuração com root
webview_ships_with: 'AOSP System WebView no LineageOS 18.1 (Android 11)'
webview_can_reach: 'System WebView atual para Android 11 (com.android.webview ou com.google.android.webview, apenas armeabi-v7a de 32 bits)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2.ª geração, cronos), 5,5 polegadas, 960×480, um relato de um proprietário sobre o uso do LineageOS 18.1'
covers:
  - name: Echo Show 5 (1st generation)
    note: Nome de código checkers, ecrã de 5,5 polegadas 960×480, MT8163, apenas análise do firmware LineageOS 18.1 (não testado em hardware real)
  - name: Echo Show 8 (1st generation)
    note: Nome de código crown, ecrã de 8,0 polegadas 1280×800, MT8163, apenas análise do firmware LineageOS 18.1 (não testado em hardware real)
  - name: Echo Spot (1st generation)
    note: Nome de código rook, ecrã circular de 2,5 polegadas 480×480, sensor TI OPT3001 apenas de luz ambiente (sem sensor de proximidade), sem serviço da tampa da câmara, MT8163, apenas análise do firmware LineageOS 18.1 (não testado em hardware real)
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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Vai comprar um painel para o Home Assistant? Escolha outro modelo no [guia de painéis](/pt-pt/install/supported-panels/).

Se o seu Echo [constar da lista abaixo](#models) e já tiver o LineageOS 18.1 instalado, consulte o [guia do perfil comunitário](/pt-pt/reference/profiles/community/echo-show-5-gen2/) para obter o ficheiro de configuração. Os passos do guia aplicam-se apenas ao Echo Show 5 (2.ª geração).

Os outros três modelos exigem o Panel Assistant 1.1. Transfira o [ficheiro para `checkers` e `crown`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-show-lineageos18.yaml) ou o [ficheiro para `rook`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-amazon-echo-spot-lineageos18.yaml) e, em seguida, [importe-o](/pt-pt/reference/profiles/community/).

O Fire OS, o software que vem instalado no Echo, não é suportado. Não dispõe de um modo de programador utilizável nem de um método normal de instalação de aplicações Android de terceiros. O Panel Assistant não fornece instruções para desbloquear o bootloader ou substituir o Fire OS pelo LineageOS.

<a id="what-has-been-tested"></a>

## O que foi testado

[Um proprietário relatou](https://github.com/panel-assistant/android/issues/28) ter executado a aplicação do painel (ha-paneld) num Echo Show 5 (2.ª geração, `cronos`) com LineageOS 18.1. O projeto ainda não confirmou o funcionamento num dispositivo.

Os outros três modelos não foram testados em hardware real. As edições Kids não estão abrangidas. As gerações mais recentes, como o Echo Show 8 (2.ª geração) ou o Echo Show 5 (3.ª geração), também não estão abrangidas.

<a id="models"></a>

## Modelos

No Panel Assistant 1.1, os perfis comunitários verificam `ro.product.system.device` e a identidade da compilação do LineageOS. A versão provisória anterior do perfil `cronos` para a versão 1.0 da aplicação do painel não verifica o LineageOS.

| Modelo                    | `ro.product.system.device` | Ecrã                             | Imagem do LineageOS analisada                |
| ------------------------- | -------------------------- | -------------------------------- | -------------------------------------------- |
| Echo Show 5 (1.ª geração) | `checkers`                 | 5,5 polegadas, 960×480           | `amazon-checkers-lineage-18.1-checkers-v0.9` |
| Echo Show 5 (2.ª geração) | `cronos`                   | 5,5 polegadas, 960×480           | `amazon-cronos-lineage-18.1-cronos-v0.6`     |
| Echo Show 8 (1.ª geração) | `crown`                    | 8,0 polegadas, 1280×800          | `amazon-crown-lineage-18.1-crown-v0.7`       |
| Echo Spot (1.ª geração)   | `rook`                     | Circular, 2,5 polegadas, 480×480 | `amazon-rook-lineage-18.1-rook-v0.3`         |

<a id="hardware-details"></a>

## Detalhes do hardware

Estes dados resultam da análise das quatro imagens do LineageOS. Não foram verificados num dispositivo real.

- **Processador:** MediaTek MT8163, Android 11. Só é possível executar aplicações `armeabi-v7a` de 32 bits.
- **WebView:** `com.android.webview` ou `com.google.android.webview`.
- **Ecrã desligado:** Os perfis da versão 1.1 usam `brightness-zero` por predefinição para tentar manter a ativação do ecrã por toque enquanto se aguardam resultados de testes em bancada. Ainda não se confirmou se o ecrã se ativa por toque, nem se, com `accessibility-lock`, basta tocar no ecrã ou é necessário premir um botão de volume.
- **Interação tátil:** `goodix-ts.idc` não declara `touch.wake = 1` em `checkers`, `cronos` e `rook`. O controlador tátil de `crown` ainda não foi confirmado.
- **Root:** Os perfis da versão 1.1 funcionam sem root, pelo que a aplicação não tem acesso root. Ative o `AccessibilityService` do Android para permitir toques remotos, capturas de ecrã e o controlo da barra de navegação. `/system/bin/adb_root` destina-se apenas à depuração por ADB.
- **Tamanho do painel de controlo:** `community-cronos-lineageos18.yaml` define `dashboard_zoom: 85`. No Echo Show 8, os painéis de controlo normais cabem a 100%. O Echo Spot exige uma disposição com cartões de resumo ou de relógio.
- **Tampa da câmara:** O Panel Assistant trata o interruptor físico como só de leitura em `checkers`, `cronos` e `crown`. O Echo Spot não tem serviço da tampa da câmara.
- **Câmara e microfone:** O funcionamento não foi confirmado em nenhum dos quatro modelos.
- **Sensores do Echo Show 5 e 8 (leituras em hardware real não verificadas):** As imagens disponibilizam sensores de luz ambiente e de proximidade (`JSA1214`). O relato do proprietário não indica nenhum sensor de proximidade no Echo Show 5 (2.ª geração).
- **Sensores do Echo Spot (leituras em hardware real não verificadas):** Um sensor de luz `OPT3001` e nenhum sensor ótico de proximidade.
- **Botões e áudio:** Teclas de volume, botão para silenciar o microfone e áudio normal do Android.
- **Não incluídos:** Relés, Ethernet, PoE, Zigbee e Thread.
