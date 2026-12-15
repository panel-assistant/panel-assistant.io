---
title: Lenovo ThinkSmart View
description: Compatibilidade com o painel de controlo e âmbito dos testes relatados por um proprietário do Lenovo ThinkSmart View com LineageOS 15.1 (Android 8.1).
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 polegadas, 1280×800
android: '8.1'
support: Community-tested
root: Sem acesso root no firmware Lenovo de origem (edição Teams ou Zoom); o LineageOS 15.1 userdebug instalado pelo proprietário disponibiliza root e ADB em rede
webview_ships_with: 'AOSP System WebView desatualizado no LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Limite Chromium 138 no Android 8.1 (com.android.webview, apenas armeabi-v7a de 32 bits)'
sold_as:
  - brand: Lenovo
    name: 'ThinkSmart View for Zoom'
  - brand: Lenovo
    name: 'ThinkSmart View for Microsoft Teams'
evidence: []
requires_custom_os: true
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
      - O dispositivo usa uma imagem comunitária do LineageOS 15.1 (Android 8.1) com acesso root em vez do firmware da Lenovo. O Panel Assistant não abrange o desbloqueio nem a reinstalação de firmware.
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
sourceCommit: 34b88776010eed59748deb0e3401eff345549535
---

O ThinkSmart View foi vendido em edições para Microsoft Teams e Zoom. Ambas usam o mesmo hardware com software de videoconferência diferente, pelo que esta página abrange as duas. Um proprietário relatou que as funções básicas do painel de controlo funcionavam num ThinkSmart View em que instalou o LineageOS 15.1 (Android 8.1). Para desligar o ecrã e reativar o painel, é preciso importar o [perfil comunitário](/pt-pt/reference/profiles/community/lenovo-thinksmart-view/). A página do perfil inclui os passos de ativação e a documentação completa dos testes. Os relatos dos proprietários apresentam resultados separados para cada controlo e sensor. Estes resultados não correspondem a um ensaio de bancada e não comprova o funcionamento no firmware da Lenovo.

## Limitações do firmware de origem

O firmware de origem do Lenovo ThinkSmart View está bloqueado no cliente de reuniões dedicado (Microsoft Teams na edição Teams ou Zoom na edição Zoom) e não disponibiliza um método normal de instalação Android. O firmware de origem não é suportado em nenhuma das edições. O Panel Assistant não fornece instruções para desbloquear o bootloader, instalar firmware ou instalar sistemas operativos personalizados. A revisão `0.4.0` do perfil (para a aplicação do painel 1.1.0+) acrescenta a verificação `ro.lineage.device=starfire`, pelo que o firmware Lenovo de origem nunca corresponde (o rascunho `0.3.0` em `main` indicado na ligação verifica o modelo e o dispositivo sem essa verificação LineageOS).

## Modelos e identidade da placa

- **Nomes comerciais e ID do modelo:** Lenovo ThinkSmart View (`CD-18781Y`, vendido nas edições Microsoft Teams e Zoom).
- **Identidade da placa no LineageOS:** `ro.product.model=Lenovo StarView`, `ro.product.device=starfire`, `ro.lineage.device=starfire`.
- **Firmware comunitário analisado:** `lenovo-thinksmart-view-lineage-15.1-20240531` (`OPM7.181205.001`, `lineage_starfire-userdebug`).

## Referência de hardware para dispositivos preparados pelo proprietário

Os dados de hardware abaixo resultam da análise estática da imagem comunitária do LineageOS 15.1, juntamente com o único relato de proprietário acima; os elementos que não estão assinalados como funcionais nos relatos não foram verificados em hardware real.

- **SoC e ABI:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`), Android 8.1.0 (API 27, SELinux em modo permissivo), **apenas espaço de utilizador `armeabi-v7a` de 32 bits** (`ro.product.cpu.abilist=armeabi-v7a`; `abilist64` está vazio). Os binários de 64 bits (`arm64-v8a`) não podem ser executados.
- **Limite do WebView:** A configuração da framework Android 8.1 só permite `com.android.webview` (`com.google.android.webview` é rejeitado pela lista de permissões do sistema), com um limite Chromium 138 na API 27.
- **Ecrã, retroiluminação e desligar do ecrã:** Ecrã tátil capacitivo Goodix (`gt9xx-i2c@14`) de 8,0 polegadas 1280×800 (`ro.sf.lcd_density=260`). O brilho usa a definição normal `Settings.System.screen_brightness` (`0`–`255`) com a permissão **Modificar definições do sistema**. Como o brilho zero do Android mantém o ecrã visivelmente aceso, o desligar efetivo do ecrã usa `KEYCODE_SLEEP` através do método `keyevent` do perfil comunitário; tocar não o reativa localmente, mas um botão físico de volume reativa-o. Não defina PIN, padrão nem palavra-passe no ecrã de bloqueio.
- **Sensores:** Os sensores de luz ambiente, proximidade e IMU estão disponíveis através do `SensorManager` do Android (`sensors.qcom` e `/sys/devices/iio:device*`), embora as leituras reais não tenham sido caracterizadas nos relatos dos proprietários.
- **Botões, câmara e áudio:** Os botões físicos são mapeados através dos keylayouts normais (`VOLUME_UP`, `HOMEPAGE`, `POWER`, `VOLUME_DOWN`); câmara frontal de 5 MP com tampa física deslizante através do `Camera2` do Android; conjunto de dois microfones com interruptor físico de silenciamento e altifalante de 10 W através das APIs normais de áudio do Android (a captura da câmara e do microfone continua sem verificação na compilação comunitária).
- **Temperatura e depuração:** Zonas térmicas normais do Linux em `/sys/class/thermal/thermal_zone*/temp` (milésimos de grau C); o LineageOS 15.1 inclui ADB em rede (`service.adb.tcp.port=5555`) quando ativado pelo proprietário nas Opções de programador.
- **Indisponível:** Instalação no sistema operativo de origem, execução de 64 bits (`arm64-v8a`), relés integrados e hardware de rádio Zigbee ou Thread.
