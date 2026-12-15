---
title: Amazon Echo Show 5 (2.ª geração, apenas relato com LineageOS)
description: Relato de um proprietário sobre o Echo Show 5 de 2021 com LineageOS 18.1. O projeto Panel Assistant ainda não confirmou o funcionamento num dispositivo. O Fire OS de origem não é suportado.
vendor: Amazon
model: Echo Show 5 (2nd generation)
soc: MediaTek MT8163
screen: 5,5 polegadas, 960×480
android: '11'
support: Apenas relato de proprietário
root: Sem acesso root no Fire OS de origem; o LineageOS 18.1 userdebug instalado pelo proprietário disponibiliza depuração com root
webview_ships_with: 'AOSP System WebView no LineageOS 18.1 (Android 11)'
webview_can_reach: 'System WebView atual para Android 11 (com.android.webview ou com.google.android.webview, apenas armeabi-v7a de 32 bits)'
evidence: []
requires_custom_os: true
sold_as_note: 'Echo Show 5 (2.ª geração, cronos), 5,5 polegadas, 960×480, um relato de proprietário com LineageOS 18.1'
covers:
  - name: Echo Show 5 (1.ª geração)
    note: Nome de código checkers, ecrã de 5,5 polegadas 960×480, MT8163, apenas análise do firmware LineageOS 18.1 (não testado em hardware real)
  - name: Echo Show 8 (1.ª geração)
    note: Nome de código crown, ecrã de 8,0 polegadas 1280×800, MT8163, apenas análise do firmware LineageOS 18.1 (não testado em hardware real)
  - name: Echo Spot (1.ª geração)
    note: Nome de código rook, ecrã circular de 2,5 polegadas 480×480, sem serviço da tampa da câmara, MT8163, apenas análise do firmware LineageOS 18.1 (não testado em hardware real)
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

Um proprietário relatou ter executado o ha-paneld num Echo Show 5 (2.ª geração, 2021, `cronos`) com LineageOS 18.1. O projeto ainda não o confirmou num dispositivo. O Fire OS de origem não é suportado. A análise estática das imagens comunitárias do LineageOS 18.1 também documenta os modelos da mesma família MediaTek MT8163 (`checkers`, `crown` e `rook`, indicados acima), que continuam sem testes em hardware real; as edições Kids e as gerações mais recentes (como Echo Show 8 Gen 2 ou Echo Show 5 Gen 3) não estão abrangidas.

Recomendamos escolher outro dispositivo para o painel de controlo do Home Assistant. Se já tem um destes modelos Echo MT8163 com LineageOS 18.1, consulte o [perfil comunitário e guia de compra](/pt-pt/reference/profiles/community/echo-show-5-gen2/) para conhecer o relato do proprietário, as limitações das versões provisórias dos perfis e as opções com melhor suporte.

## Limitações do firmware de origem

O Amazon Fire OS de origem dos dispositivos Echo Show e Echo Spot não disponibiliza um modo de programador utilizável nem um método normal de instalação de aplicações Android de terceiros, pelo que o firmware de origem não é suportado. O Panel Assistant não fornece instruções para desbloquear o bootloader, instalar firmware ou instalar sistemas operativos personalizados. Nas versões 1.1.0+, os perfis comunitários disponíveis apenas por importação exigem compilações do LineageOS 18.1 instaladas pelo proprietário (`ro.product.system.device` com o valor `checkers`, `cronos`, `crown` ou `rook`, associado a uma identidade de compilação LineageOS), pelo que nunca correspondem ao Fire OS de origem (o rascunho `cronos` da versão 1.0 em `main` é anterior a estas verificações LineageOS).

## Modelos e identidade da placa

- **Echo Show 5 (1.ª geração):** `ro.product.system.device=checkers`, `ro.product.system.model=Echo Show 5`, ecrã horizontal de 5,5 polegadas 960×480 (`amazon-checkers-lineage-18.1-checkers-v0.9`).
- **Echo Show 5 (2.ª geração):** `ro.product.system.device=cronos`, `ro.product.system.model=Echo Show 5 (2nd Generation)`, ecrã horizontal de 5,5 polegadas 960×480 (`amazon-cronos-lineage-18.1-cronos-v0.6`).
- **Echo Show 8 (1.ª geração):** `ro.product.system.device=crown`, `ro.product.system.model=Echo Show 8`, ecrã horizontal de 8,0 polegadas 1280×800 (`amazon-crown-lineage-18.1-crown-v0.7`).
- **Echo Spot (1.ª geração):** `ro.product.system.device=rook`, `ro.product.system.model=Echo Spot`, ecrã circular de 2,5 polegadas 480×480 (`amazon-rook-lineage-18.1-rook-v0.3`). O nome de código `rook` corresponde ao Echo Spot de 1.ª geração e não abrange o Echo Show 8 de 2.ª geração.

## Referência de hardware para dispositivos preparados pelo proprietário

Os dados de hardware abaixo resultam da análise estática das quatro imagens comunitárias do LineageOS 18.1 e não foram verificados numa unidade real em bancada.

- **SoC e ABI:** MediaTek MT8163, Android 11 (API 30, `RQ3A.211001.001`, `userdebug`, SELinux em modo permissivo), **apenas espaço de utilizador `armeabi-v7a` de 32 bits** (`ro.product.cpu.abilist=armeabi-v7a,armeabi`; `abilist64` está vazio). Os binários de 64 bits (`arm64-v8a`) não podem ser executados. A configuração da framework Android 11 permite tanto `com.android.webview` como `com.google.android.webview` (`armeabi-v7a`).
- **Retroiluminação e desligar do ecrã:** O brilho usa a definição normal `Settings.System.screen_brightness` (`0`–`255`) através de `mediatek,lcd-backlight`. Como `mediatek,lcd-backlight` usa a classe LED da MediaTek em vez de um nó Linux de retroiluminação `bl_power`, os perfis comunitários 1.1.0+ usam `KEYCODE_SLEEP` através do método `keyevent` com tecla identificada pelo nome, em vez de `bl_power` (o rascunho `cronos` da versão 1.0 em `main` ainda usa `brightness-zero`). Não defina PIN, padrão nem palavra-passe no ecrã de bloqueio, pois o método keyevent recusa a suspensão e reduz o brilho para um mínimo ainda visível.
- **Tampa de privacidade da câmara (só de leitura):** Em `checkers`, `cronos` e `crown`, `EchoParts` gere o interruptor físico `9` (`SW_CAMERA_LENS_COVER`). O Panel Assistant trata o interruptor físico da tampa estritamente como só de leitura e nunca o captura nem escreve nele. O Echo Spot (`rook`) não tem o serviço de tampa da câmara `EchoParts`.
- **Sensores:** Os sensores de luz ambiente e proximidade estão disponíveis através do `SensorManager` do Android (`mediatek,als_ps`, I2C `0x44`); as leituras reais ainda não foram caracterizadas.
- **Botões, áudio e temperatura:** Teclas de volume e botão físico de silenciar o microfone através de `gpio-keys` / `mute-gpio`; `AudioRecord` / `AudioTrack` normais do Android (`amazon_wrapper`, com amplificador de altifalante TI TAS5805M em `cronos`); zonas térmicas normais da MediaTek em `/sys/class/thermal/thermal_zone*/temp` (milésimos de grau C); depuração normal com root do LineageOS 18.1 (`/system/bin/adb_root`) quando ativada pelo proprietário nas Opções de programador.
- **Indisponível:** Instalação no Fire OS de origem, execução de 64 bits (`arm64-v8a`) e hardware integrado de relés, Ethernet/PoE ou rádio Zigbee/Thread.
