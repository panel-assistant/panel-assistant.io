---
title: Shelly Wall Display XL
description: Características do Shelly Wall Display XL, um painel de 10,1 pol. com RK3566 e Android 11, com o nome de código Blake.
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10,1 pol.
support: Não testado
root: Por verificar neste modelo
webview_ships_with: 'Google WebView 131.0.6778.105 no firmware indicado pelo proprietário'
webview_can_reach: 'Por verificar — o signatário do WebView instalado e a via de atualização continuam por confirmar'
released: '2025-09 (estimativa)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Mantenha o firmware na versão 2.8.5 ou anterior]
**Não atualize ainda para o firmware 2.8.6 ou posterior.** As versões 2.8.6 e 2.8.7 substituem o ecrã inicial que escolheu pelo da Shelly. Isto acontece sempre que a aplicação da Shelly é executada ou a aplicação do ecrã inicial muda.

Não pode reverter a atualização no menu Definições da Shelly porque a opção **Desinstalar todas as atualizações** deixou de existir. Consulte o [aviso sobre o firmware](/pt-pt/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Instalar o Panel Assistant

<a id="initial-debugging-access"></a>

### Acesso inicial à depuração

A instalação requer depuração USB e ainda não foi confirmado nenhum método para a ativar no XL. Também está por verificar se é possível usar ADB pela rede na porta TCP 5555 sem computador.

1. Pergunte à Shelly como ativar a depuração USB no seu modelo e na sua versão de firmware. O [procedimento do X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode), um painel mais pequeno da Shelly, foi confirmado apenas nesse modelo.
2. Assim que a depuração USB funcionar através de uma ligação de dados por USB, use o [instalador por USB](/pt-pt/install/install-over-usb/).

<a id="what-to-expect"></a>

## O que esperar

Ainda ninguém confirmou num XL o funcionamento das ações dos botões, da ativação por proximidade ou da comutação do relé.

- **Botões e ativação por proximidade:** a aplicação do painel inclui suporte a partir da versão 1.0.1. Requer o [serviço de Acessibilidade](/pt-pt/install/installing-ha-paneld/#on-the-panel), que a aplicação ativa ao iniciar.
- **Relé (o interruptor integrado):** requer a versão 1.1 da aplicação do painel. A aplicação só disponibiliza o relé quando consegue ler e escrever no respetivo ficheiro sem acesso root. O relé fica inativo enquanto o painel recebe alimentação por USB.
- **Ecrã:** os [resultados dos testes ao X2i](/pt-pt/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) mostram que é possível desligar totalmente o ecrã sem acesso root e usar os botões Voltar e Início, sem Recentes. Estas funções estão por verificar num XL.
- **Reinício:** ainda não foi confirmado que o Panel Assistant possa reiniciar o painel sem acesso root nem um auxiliar com privilégios.
- **Navegador integrado da Shelly para o Home Assistant:** apresentou [problemas de visualização](https://github.com/home-assistant/frontend/issues/28755) com a versão 2025.12 do frontend do Home Assistant e uma versão preliminar de 2026.1. Uma aplicação que usava o WebView do sistema apresentou o conteúdo corretamente.

<a id="specifications"></a>

## Especificações

[Base de conhecimento da Shelly](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)

|                   |                                                                                                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC               | Rockchip **RK3566**, Cortex-A55                                                                                                                             |
| Ecrã              | 10,1 pol., 1280×800                                                                                                                                         |
| Android           | 11                                                                                                                                                          |
| ABI               | arm64-v8a                                                                                                                                                   |
| WebView           | Google WebView 131.0.6778.105 no firmware indicado pelo proprietário                                                                                        |
| Canal de firmware | **WallDisplayV2**, com a AppStore integrada                                                                                                                 |
| Áudio             | A documentação indica **quatro microfones** e dois **altifalantes** de 2 W. Não há registo de testes de voz                                                 |
| Sensores          | Luz e proximidade para ativação                                                                                                                             |
| Relé              | 1 saída                                                                                                                                                     |
| Acesso root       | Por verificar                                                                                                                                               |
| Lançamento        | [Lançamento na Europa por volta de 10 de setembro de 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html) |

<a id="owner-reported-hardware"></a>

## Hardware descrito pelos proprietários

Dados dos [diagnósticos e registos de eventos de entrada dos proprietários](https://github.com/panel-assistant/android/issues/165). O painel identifica-se como **Shelly Blake**.

| Dispositivo de entrada | Eventos comunicados | O que se sabe                                                                 |
| ---------------------- | ------------------- | ----------------------------------------------------------------------------- |
| `adc-keys`             | `KEY_F1`–`KEY_F4`   | Quatro botões frontais, por ordem de cima para baixo                          |
| `rk805 pwrkey`         | `KEY_F10`           | Botão de ligar e desligar o ecrã                                              |
| `gpio_keys`            | `KEY_F5`, `KEY_F6`  | Eventos de movimento. A associação de F5 a perto e de F6 a longe foi inferida |

- **Sensor de luz:** fornece leituras sem precisar de permissão.
- **Sensor de proximidade:** consta da lista de sensores e não requer permissão. As leituras calibradas e o comportamento da ativação estão por verificar.
- **Ficheiro de dados brutos de proximidade:** o ficheiro `/sys/class/st_psensor/psensor_value` não existia.
- **Ficheiro do relé:** `/sys/class/strelay/relay1`, com lógica invertida (`0` liga o relé).
