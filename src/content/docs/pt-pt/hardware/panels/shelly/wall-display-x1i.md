---
title: Shelly Wall Display X1i
description: Características do Shelly Wall Display X1i, um painel de 4 pol. com RK3326-S e Android 11, com o nome de código Cally.
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 pol., 720 × 720
support: Untested
root: Por verificar neste modelo
webview_ships_with: 'Por verificar'
webview_can_reach: 'Por verificar — nenhuma via verificada para atualizar a aplicação que fornece o WebView neste modelo'
released: '2026-07 (est.)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

:::danger[Mantenha o firmware na versão 2.8.5 ou anterior]
**Não atualize o Shelly Wall Display X1i para o firmware 2.8.6 ou 2.8.7 até que a compatibilidade dessas versões seja validada.** As versões 2.8.6 e 2.8.7 eliminam a verificação que permitia dispensar o bloqueio imposto pelo proprietário do dispositivo conforme o modelo. Acrescentam um mecanismo de vigilância `ACTION_PREFERRED_ACTIVITY_CHANGED` que volta a fixar incondicionalmente o iniciador Stargate da Shelly como aplicação HOME preferencial persistente sempre que a atividade principal do Stargate é executada ou a aplicação HOME muda. Também eliminam a opção **Uninstall all updates** (Desinstalar todas as atualizações). Consulte o [aviso de firmware da família](/pt-pt/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Nenhuma unidade deste modelo foi testada.** Consulte a [página da família Wall Display](/pt-pt/hardware/panels/shelly/) para ver as fontes, o mecanismo de atualização OTA do firmware, o modelo de acesso e as notas de segurança comuns à gama.
:::

O Wall Display X1i, com o nome de código de firmware **Cally**, é um painel de 4 pol. com 720×720, Rockchip RK3326-S (Cortex-A35) e Android 11. Segue o canal OTA moderno **WallDisplayV2** (arm64-v8a), tal como o [X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/), o [XL](/pt-pt/hardware/panels/shelly/wall-display-xl/), o Maverick e o Dayna. Tem acesso à AppStore integrada.

<a id="initial-debugging-access"></a>

## Acesso inicial à depuração

**ADB pela rede na porta TCP 5555 sem computador: por verificar neste modelo.** A depuração inicial por USB e o desbloqueio pelo menu do fabricante também estão por verificar neste modelo. O [procedimento do X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) foi confirmado apenas no X2i. O firmware partilhado não comprova que funcione neste modelo. Peça à Shelly o procedimento para o seu modelo e firmware. Use o [instalador por USB](/pt-pt/install/install-over-usb/) apenas quando estiverem disponíveis a depuração USB e uma ligação de dados por USB. Uma compilação que permita acesso root não ativa por si só a depuração.

<a id="also-sold-as"></a>

## Também vendido como

Shelly Wall Display X1i, nome de código de firmware Cally.

|             |                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC         | Rockchip **RK3326-S**, Cortex-A35                                                                                                                                                                                                                                                                                                                                                                      |
| Ecrã        | **Quadrado de 720×720**, 4 pol.                                                                                                                                                                                                                                                                                                                                                                        |
| Android     | 11                                                                                                                                                                                                                                                                                                                                                                                                     |
| ABI         | arm64-v8a                                                                                                                                                                                                                                                                                                                                                                                              |
| Sensores    | Luz ambiente e proximidade documentadas. Sem sensor de temperatura ou humidade. A disponibilidade na API Android ainda não foi verificada.                                                                                                                                                                                                                                                             |
| Relé        | Base intermutável. Uma saída de série, com uma base opcional de duas saídas.                                                                                                                                                                                                                                                                                                                           |
| Acesso root | Por verificar neste modelo. A atualização OTA moderna não declara o tipo de compilação. Num [Wall Display X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/) testado com firmware de fábrica 2.5.4, é possível desbloquear as opções de programador e a depuração USB na aplicação Definições. O ADB consegue então ligar-se, ainda sem acesso root. Falta testar se o mesmo acontece neste modelo. |
| Lançamento  | Por volta de julho de 2026 (estimativa). A Shelly anunciou o X1i a 15 de julho de 2026 ([notícia do lançamento, TechBuzz Ireland, julho de 2026](https://techbuzzireland.com/2026/07/15/shelly-expands-its-smart-home-portfolio-with-wall-display-x1i-and-blu-motion-zb/)).                                                                                                                            |

A partir do Panel Assistant 1.0, o X1i usa o perfil partilhado da Shelly, que incorpora o que se observou no firmware do [X2i](/pt-pt/hardware/panels/shelly/wall-display-x2i/): desligar totalmente o ecrã sem acesso root e usar Voltar e Início, sem Recentes. Quando o Panel Assistant arranca, verifica os sensores no próprio painel. Ainda não houve confirmação num X1i. São bem-vindos relatos de proprietários. Consulte [O que o X2i indica sobre o resto da gama](/pt-pt/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line).

Consulte a [página da família Wall Display](/pt-pt/hardware/panels/shelly/) para conhecer a fundamentação do modelo de acesso, ver os pontos de acesso das atualizações OTA (canal `WallDisplayV2`) e consultar o histórico de versões do firmware.

<a id="source"></a>

## Fonte

[Base de conhecimento do Wall Display X1i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
