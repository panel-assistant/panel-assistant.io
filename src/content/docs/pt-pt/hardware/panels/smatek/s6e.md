---
sourceCommit: 1ddd2df0491776360f321a6752a9b1bf87393b88
title: Smatek S6E
description: Dados de hardware do Smatek S6E e das variantes S6EPro-NZ e S6PE-NZ.
vendor: Smatek
model: S6E
soc: Rockchip PX30
android: '8.1'
screen: 4 in, 480 × 480
support: Untested
sold_as_note: Gateway Zigbee da Tuya e dois relés com fios
sold_as:
  - brand: Smatek
    name: S6EPro-NZ
    note: Android 11, alimentação pela rede elétrica, Ethernet, RS485 e dois relés
  - brand: Smatek
    name: S6PE-NZ
    note: Android 11 e alimentação por Ethernet
evidence: [documented]
---

A Smatek apresenta o S6E como um painel de 4 polegadas com Android 8.1, 2 GB de RAM, 8 GB de armazenamento, um gateway Zigbee da Tuya e dois relés com fios. [Página do Smatek S6E](https://smatek.com/product/4-inch-smart-control-panel-s6e/).

<a id="related-models"></a>

## Modelos relacionados

O S6EPro-NZ é um painel com PX30, Android 11, alimentação pela rede elétrica, Ethernet, RS485 e dois relés. [Página do Smatek S6EPro-NZ](https://smatek.com/product/4-inch-android-panel-s6epro-nz/).

A Smatek apresenta o S6PE-NZ com Android 11 para instalações com alimentação por Ethernet. [Página do Smatek S6PE-NZ](https://smatek.com/product/4-inch-poe-android-wall-panel-s6pe-nz/).

<a id="owner-reports"></a>

## Relatos de proprietários

Um proprietário suspeitou que o seu painel usava uma placa S6E e relatou os identificadores Android `px30_evb` e `s6_android_1.0.2` depois de gravar uma imagem de firmware. Outro proprietário de um S6E relata duas linhas de relé em `gpio114` e `gpio115`. O controlo dos relés e a instalação com o Panel Assistant continuam por verificar. A [página da família T6E](/pt-pt/hardware/panels/tuya/t6e/#panel-assistant-profile) explica como os identificadores Android partilhados `px30_evb` podem selecionar o perfil da Sonoff nas versões atuais, descreve o perfil `smatek-t6e-s6e` previsto para o Panel Assistant 1.1 e alerta para dispositivos semelhantes `TPP01-Z` com RK3308 e Linux, sem Android. [Relato sobre a imagem gravada](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [relato sobre os relés](https://github.com/seaky/nspanel_pro_tools_apk/issues/95).
