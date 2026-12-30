---
title: Shelly Wall Display X2
description: Características do Shelly Wall Display X2, um painel de 6,9 pol. com SC7731E e Android 8.1, com o nome de código Pegasus.
vendor: Shelly
model: Wall Display X2
soc: SC7731E
android: '8.1'
screen: 6,9 pol., 1440 × 720
support: Não testado
root: Por verificar neste modelo
webview_ships_with: 'Por verificar'
webview_can_reach: 'Por verificar — nenhuma via verificada para atualizar a aplicação que fornece o WebView neste modelo'
released: '2025-01 (estimativa)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display X2
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Nenhuma unidade deste modelo foi testada.** Pergunte à Shelly como ativar a depuração USB no seu modelo e na sua versão de firmware. Depois de a ativar, use o [instalador por USB](/pt-pt/install/install-over-usb/) com um cabo de dados USB.

<a id="initial-debugging-access"></a>

## Acesso inicial à depuração

O [procedimento de desbloqueio do X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) foi confirmado apenas no X2i. A instalação sem computador, através de ADB pela rede na porta TCP 5555, está por verificar no X2.

<a id="panel-profile"></a>

## Perfil do painel

Desde a versão 1.0.10 da aplicação do painel, o X2 tem um perfil próprio, baseado no firmware da Shelly e ainda por confirmar num painel real. A aplicação seleciona o perfil pelo nome de código ou pelo número de modelo indicado abaixo. Se o painel comunicar apenas o nome da placa, `e500_7731e`, a aplicação usa o perfil antigo partilhado pelos painéis Shelly.

<a id="specifications"></a>

## Especificações

|                   |                                                                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Número de modelo  | SAWD-2A1XX10EU1                                                                                                                                  |
| Nome de código    | Pegasus                                                                                                                                          |
| ID do dispositivo | e500_7731e_32u_o                                                                                                                                 |
| SoC               | Spreadtrum/UNISOC **SC7731E**, Cortex-A7                                                                                                         |
| Ecrã              | **1440×720**, 6,9 pol.                                                                                                                           |
| Android           | 8.1                                                                                                                                              |
| ABI               | armeabi-v7a                                                                                                                                      |
| Áudio             | **Microfone** e **altifalante** de 0,8 W documentados. Funções de voz não testadas                                                               |
| Sensores          | Temperatura, humidade, luz ambiente e proximidade documentadas. Ainda não se verificou se as aplicações conseguem ler os valores destes sensores |
| Relé              | 1 saída. Consulte o [controlo do relé](/pt-pt/hardware/panels/shelly/#built-in-sensors-and-relay)                                                |
| Acesso root       | Por verificar                                                                                                                                    |
| Canal de firmware | **WallDisplay** (antigo)                                                                                                                         |
| Lançamento        | Janeiro de 2025 (estimativa)                                                                                                                     |

Atualizações de firmware e acesso: [família Wall Display](/pt-pt/hardware/panels/shelly/).

<a id="source"></a>

## Fonte

- [Base de conhecimento da Shelly sobre o X2](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2)
- [Página de imprensa da Shelly sobre a CES 2025](https://us.shelly.com/blogs/media-kit/shelly-is-set-to-launch-shelly-dimmer-gen3-and-shelly-wall-display-x2-at-ces-2025)
