---
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
title: Smatek S6E
description: Dados de hardware do Smatek S6E e das variantes S6EPro-NZ e S6PE-NZ.
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 polegadas, 480 × 480
support: Não testado
sold_as_note: Gateway Zigbee da Tuya e dois relés com fios
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: Android 11, alimentação em corrente alternada, Ethernet, RS485 e dois relés
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 e alimentação por Ethernet
evidence: [documented]
---

Ainda ninguém confirmou ter instalado o Panel Assistant neste painel ou ter acionado os relés através da aplicação.

Antes de comprar, [verifique se há modelos semelhantes](/pt-pt/hardware/panels/tuya/t6e/). Os painéis `TPP01-Z` (RK3308) usam Linux e não conseguem executar o Panel Assistant. Ignore a verificação do Android 8.1 indicada nessa página para o S6EPro-NZ e o S6PE-NZ, que usam Android 11.

[A Smatek apresenta o S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/) com:

- um ecrã de 4 polegadas, Android 8.1, 2 GB de RAM e 8 GB de armazenamento
- um gateway Zigbee da Tuya e dois relés com fios
- dois **microfones** e um **altifalante** de 1 W; a funcionalidade de voz não foi testada

<a id="related-models"></a>

## Modelos relacionados

- [S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/): PX30, Android 11, alimentação pela rede elétrica, Ethernet, RS485 e dois relés.
- [S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/): Android 11, alimentação por Ethernet.

<a id="panel-assistant-profile"></a>

## Perfil do Panel Assistant

O Panel Assistant 1.1 adiciona o perfil `smatek-t6e-s6e` para o S6E. Este perfil não controla os relés.

A versão 1.0 pode [confundir um painel `px30_evb` com um Sonoff](/pt-pt/hardware/panels/tuya/t6e/#panel-assistant-profile). A versão 1.1 ainda o faz se a versão do produto começar por `s6_android_`.

<a id="owner-reports"></a>

## Relatos de proprietários

- Um proprietário que suspeitava que o seu painel usava uma placa S6E [relatou os identificadores `px30_evb` e `s6_android_1.0.2`](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736) depois de gravar uma imagem de firmware.
- Um proprietário de um S6E [relatou a presença de linhas de relé](https://github.com/seaky/nspanel_pro_tools_apk/issues/95) em `gpio114` e `gpio115`.
