---
title: Lenovo ThinkSmart View
description: O que funciona num Lenovo ThinkSmart View com LineageOS 15.1 (Android 8.1), segundo um proprietário, e os detalhes do hardware.
vendor: Lenovo
model: ThinkSmart View
soc: Qualcomm Snapdragon 624 / APQ8053
screen: 8,0 polegadas, 1280×800
android: '8.1'
support: Testado pela comunidade
root: Sem acesso root no firmware Lenovo de origem (edição Teams ou Zoom). O LineageOS 15.1 userdebug instalado pelo proprietário disponibiliza acesso root e ADB em rede
webview_ships_with: 'AOSP System WebView desatualizado no LineageOS 15.1 (Android 8.1)'
webview_can_reach: 'Limite de Chromium 138 no Android 8.1 (com.android.webview, apenas armeabi-v7a de 32 bits)'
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
        notes: Foi possível reduzir o brilho depois de conceder a permissão Modificar definições do sistema.
      - behavior: sleep-wake
        outcome: fails
        notes: Com o perfil genérico, o painel de controlo continuava visivelmente iluminado mesmo com o brilho a zero. Este firmware não disponibiliza um controlo da retroiluminação que permita desligar o ecrã.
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
        notes: Com o perfil comunitário, foi possível reduzir o brilho do painel, desligar totalmente o ecrã e reativá-lo a partir do Home Assistant. Tocar no ecrã não o reativa, mas premir qualquer um dos dois botões de volume reativa-o.
      - behavior: light
        outcome: untested
        notes: O Android indica a presença de um sensor de luz ambiente. O proprietário não relatou se o sensor reagiu a alterações reais da luz.
      - behavior: proximity
        outcome: untested
        notes: O Android indica a presença de um sensor de proximidade. O proprietário não relatou se o sensor reagiu.
      - behavior: microphone
        outcome: untested
        notes: O funcionamento do microfone não foi comprovado neste firmware. O perfil não declara nenhum microfone, pelo que a aplicação do painel, a partir da versão 1.0, só disponibiliza o assistente de voz se o Android indicar a presença de um microfone integrado e verifica se este capta som antes de começar a ouvir.
    limitations:
      - O relato abrange apenas o painel de um proprietário e a respetiva compilação de firmware. É necessário importar o perfil, pois este não é selecionado automaticamente.
      - Não defina um PIN, um padrão ou uma palavra-passe no painel. Se tiver configurado um destes métodos de bloqueio, o comando para desligar o ecrã reduz o brilho sem pôr o painel em suspensão.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Antes de poder usar o Panel Assistant, tem de substituir o software da Lenovo pelo LineageOS 15.1 (Android 8.1). O firmware de origem não é suportado em nenhuma das duas edições, Teams e Zoom. O Panel Assistant não fornece instruções para desbloquear o dispositivo nem para reinstalar o firmware.

[Um proprietário relata](https://github.com/panel-assistant/android/issues/130) que é possível usar as funções básicas do painel de controlo no LineageOS 15.1.

1. Não defina um PIN, um padrão ou uma palavra-passe. Se o fizer, o painel limita-se a reduzir o brilho quando deveria desligar o ecrã.
2. Conceda à aplicação do painel a [permissão **Modificar definições do sistema**](/pt-pt/home-assistant/repairs/#panel-permissions) para que possa reduzir o brilho do ecrã.
3. [Importe e ative o perfil comunitário](/pt-pt/reference/profiles/community/lenovo-thinksmart-view/#first-activation) para que o ecrã se possa desligar totalmente. Reduzir o brilho a zero, por si só, mantém o ecrã aceso.
4. Desligue ou ligue o **Ecrã** a partir do Home Assistant. Tocar no ecrã não reativa o painel, mas premir qualquer um dos dois botões de volume reativa-o.

<a id="community-profile-version"></a>

## Versão do perfil comunitário

A revisão do perfil comunitário é a `0.4.1`. Requer a versão 1.1.0-rc1 ou posterior da aplicação do painel. Só é compatível com compilações do LineageOS que indiquem `ro.lineage.device=starfire`.

Para verificar a sua compilação, execute `adb shell getprop ro.lineage.device`.

A revisão anterior, `0.3.0`, não verifica se o dispositivo usa o LineageOS. Se a importou, continua ativa após uma atualização da aplicação até importar e ativar o ficheiro mais recente.

<a id="stock-firmware-limits"></a>

## Limitações do firmware de origem

O firmware de origem só permite usar a aplicação de reuniões (Microsoft Teams na edição Teams ou Zoom na edição Zoom). Não disponibiliza um método normal de instalação de aplicações Android.

<a id="hardware-details"></a>

## Detalhes do hardware

Estes dados provêm dos relatos do proprietário apresentados acima e da análise da imagem do LineageOS `lenovo-thinksmart-view-lineage-15.1-20240531`. Tudo o que não estiver assinalado como funcional nesses relatos continua por verificar.

- **Modelo:** `CD-18781Y`. As edições Teams e Zoom usam o mesmo hardware.
- **Processador:** Qualcomm Snapdragon 624 / APQ8053 (`msm8953`). Só executa aplicações `armeabi-v7a` de 32 bits.
- **WebView:** O Android 8.1 (API 27) só aceita `com.android.webview`, até ao Chromium 138.
- **Ecrã:** Ecrã tátil capacitivo de 8,0 polegadas com resolução de 1280×800. O perfil usa `KEYCODE_SLEEP` para o desligar.
- **Sensores:** Luz ambiente, proximidade e movimento do próprio painel. Nenhum relato de proprietário confirma leituras em tempo real.
- **Câmara:** Câmara frontal de 5 MP com tampa deslizante.
- **Áudio:** Dois microfones com interruptor físico de silenciamento e um altifalante de 10 W. Nenhum relato de proprietário confirma o funcionamento da câmara ou dos microfones.
- **Indisponível:** Relés integrados e rádios Zigbee ou Thread.
