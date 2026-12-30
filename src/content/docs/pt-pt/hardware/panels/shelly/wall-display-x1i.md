---
title: Shelly Wall Display X1i
description: Características do Shelly Wall Display X1i, um painel de 4 pol. com RK3326-S e Android 11, com o nome de código Cally.
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 pol., 720 × 720
support: Não testado
root: Por verificar neste modelo
webview_ships_with: 'Por verificar'
webview_can_reach: 'Por verificar — nenhuma via verificada para atualizar a aplicação que fornece o WebView neste modelo'
released: '2026-07 (estimativa)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Mantenha o firmware na versão 2.8.5 ou anterior]
**Ainda não atualize para a versão 2.8.6 ou posterior do firmware.**

As versões 2.8.6 e 2.8.7 substituem o Panel Assistant pelo ecrã inicial da Shelly. Isto acontece sempre que o iniciador da Shelly é executado ou a aplicação do ecrã inicial muda. Também eliminam a opção **Desinstalar todas as atualizações**, pelo que não é possível voltar à versão anterior nas definições da Shelly.

Consulte [Firmware atual e compatibilidade](/pt-pt/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

**Nenhuma unidade deste modelo foi testada.**

<a id="initial-debugging-access"></a>

## Acesso inicial à depuração

Ainda não se verificou como ativar a depuração USB no X1i.

1. Pergunte à Shelly como ativar a depuração USB no seu modelo e versão de firmware. O [procedimento de desbloqueio do X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) foi confirmado apenas no X2i.
2. Assim que a depuração USB e a ligação de dados por USB funcionarem, use o [instalador por USB](/pt-pt/install/install-over-usb/).

**ADB pela rede na porta TCP 5555 sem computador: por verificar.**

<a id="what-to-expect"></a>

## O que esperar

Desde a versão 1.0.10 da aplicação do painel, o X1i tem um perfil próprio baseado no [X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/). Nada disto foi confirmado num X1i:

- É possível desligar totalmente o ecrã sem acesso root.
- Os botões Voltar e Início funcionam. Não há botão Recentes.
- Estão disponíveis até dois relés (saídas comutadas) quando a aplicação consegue ler e escrever nos ficheiros dos relés sem acesso root. Caso contrário, use a [integração Shelly do Home Assistant](/pt-pt/hardware/panels/shelly/#built-in-sensors-and-relay).

## Hardware

|                            |                                                                                                                                                                        |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nome de código do firmware | **Cally**                                                                                                                                                              |
| SoC                        | Rockchip **RK3326-S**, Cortex-A35                                                                                                                                      |
| Ecrã                       | **Quadrado de 720×720**, 4 pol.                                                                                                                                        |
| Android                    | 11                                                                                                                                                                     |
| ABI                        | arm64-v8a                                                                                                                                                              |
| Canal de firmware          | **WallDisplayV2**, com a AppStore integrada                                                                                                                            |
| Áudio                      | **Microfone** e **altifalante** de 1 W documentados. Voz não testada                                                                                                   |
| Sensores                   | Sensores de luz ambiente e proximidade documentados. Está por verificar se as aplicações conseguem ler os dados destes sensores. Sem sensor de temperatura ou humidade |
| Relé                       | Base intermutável com 1 saída de série. Base opcional com 2 saídas                                                                                                     |
| Acesso root                | Por verificar                                                                                                                                                          |

<a id="source"></a>

## Fonte

[Base de conhecimento do Shelly Wall Display X1i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
