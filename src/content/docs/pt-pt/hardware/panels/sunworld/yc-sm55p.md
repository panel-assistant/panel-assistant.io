---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: Sunworld YC-SM55P
description: Ligue um Sunworld YC-SM55P ao Panel Assistant e veja o que funcionou segundo um proprietário.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5,5 polegadas, 1280 × 720
support: Testado pela comunidade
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
        notes: O proprietário relatou que funcionava como dispositivo Generic. O motor de renderização integrado indicou o estado rendered. A interação tátil não foi confirmada separadamente.
      - behavior: proximity
        outcome: not-fitted
        notes: O proprietário confirmou a ausência de hardware de proximidade.
      - behavior: leds
        outcome: not-fitted
        notes: O proprietário relatou que não havia LEDs coloridos.
    limitations:
      - O relato refere-se ao perfil Generic. A publicação posterior de um perfil comunitário não comprova que esse perfil tenha sido ativado nem que suporte o hardware.
      - Vendido como Sunworld YC-SM55P numa placa Portworld P76S01. O identificador de modelo devolvido pelo Android é rk3576s_u.
      - O proprietário confirmou que o painel não tinha câmara. As declarações do firmware, por si só, não comprovam a presença física do hardware.
---

<a id="initial-debugging-access"></a>

## Acesso inicial à depuração

1. Ligue o painel à rede por Wi-Fi ou Ethernet e consulte o respetivo endereço IP nas Definições.
2. No Panel Assistant, escolha **Adicionar um painel na sua rede** e introduza esse endereço sem indicar a porta. O Panel Assistant tenta automaticamente a porta 5555.

Em alternativa, use um cabo USB que permita transferir dados e o [instalador por USB](/pt-pt/install/install-over-usb/). A localização da porta USB na caixa do painel não está documentada aqui.

A compilação examinada usa Android 14: `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`. A depuração por USB e o ADB pela rede na porta TCP 5555 estão ativos de fábrica.

Se a depuração estiver desativada no seu painel, toque sete vezes em **Definições → Acerca do tablet → Número de compilação**. Em seguida, abra **Sistema → Opções de programador** e [ative a depuração](/pt-pt/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Se o painel bloquear, consulte [Recuperar um painel bloqueado](/pt-pt/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## O que funciona

Um proprietário relatou que o painel de controlo funcionava no Android 14 com o perfil Generic. Os controlos e sensores estão indicados no relato do proprietário acima. Os resultados podem variar com outras versões do firmware.

<a id="before-you-buy"></a>

## Antes de comprar

Pergunte ao vendedor que versão do Android vai receber. Alguns anúncios oferecem Android 11 ou 13, versões que ainda não foram verificadas.

[Um anúncio no AliExpress](https://www.aliexpress.com/item/1005012430488902.html), consultado em novembro de 2026, indica:

- Ecrã IPS, sem câmara
- Dois microfones, altifalante de 1 W
- Tomada de rede RJ45. Apenas o título menciona RS485
- Alimentação a 12 V CC ou por Ethernet
