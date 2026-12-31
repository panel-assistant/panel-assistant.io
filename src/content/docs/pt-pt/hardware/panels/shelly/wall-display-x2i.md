---
title: Shelly Wall Display X2i
description: Configure o Shelly Wall Display X2i com o Panel Assistant e veja o que funciona neste painel de 6,9 polegadas com Android 11.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 polegadas, 1440 × 720
support: Completo
root: 'Não é necessário root; a configuração exige depuração USB, cujo desbloqueio depende do firmware'
webview_ships_with: 'Chromium 131.0.6778.200 no firmware 2.5.4'
webview_can_reach: 'Chromium 131 — apenas do fabricante, conforme medido antes do firmware 2.8.5; não havia fornecedor mais recente assinado pela Shelly. A versão 2.8.5 acrescenta um WebView selecionável pelo proprietário; os respetivos fornecedores não foram verificados neste X2i. O Chromium 131 já não recebe correções de segurança do projeto Chromium'
released: '2025-12 (estimativa)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

:::danger[Mantenha o firmware na versão 2.8.5 ou anterior]
**Por enquanto, não atualize o X2i para o firmware 2.8.6 ou posterior.** Nas versões 2.8.6 e 2.8.7, o iniciador da Shelly, a aplicação de ecrã inicial da própria Shelly, substitui o Panel Assistant como ecrã inicial. Não é possível reverter estas atualizações nas Definições e o X2i recusa a instalação de versões anteriores.

Consulte o [aviso sobre o firmware](/pt-pt/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Instalar o Panel Assistant

1. [Desbloqueie o modo de programador](#unlocking-developer-mode) e ative a depuração USB. Se tiver o painel sobre uma mesa, o cabo USB do passo 2 pode alimentá-lo, pelo que não precisa de o ligar à rede elétrica.
2. Ligue o painel ao computador com um cabo **USB-A para USB-C** que transmita dados. Um cabo USB-C para USB-C não funciona.
3. Execute o [instalador por USB](/pt-pt/install/install-over-usb/) a partir do Home Assistant. Se o painel pedir que aceite uma chave do computador, aceite-a.
4. Ligue-se à rede Wi-Fi quando o instalador abrir as definições de Wi-Fi no painel. Se o instalador não as abrir ou se ignorar este passo, use mais tarde as **Definições de rede** no painel.
5. Se o painel pedir que escolha uma aplicação de ecrã inicial, siga a instrução no ecrã.
6. Faça os movimentos da mão pedidos durante a configuração. Estes ensinam o painel a detetar quando alguém está por perto.

Se o instalador não encontrar o painel, [experimente outro cabo](/pt-pt/hardware/panels/shelly/#connecting-a-panel-to-a-computer).

A partir da versão 1.0, o Panel Assistant define o tamanho da apresentação e do texto. Também desativa o pequeno controlo da Shelly que aparece sobre todas as aplicações.

Para abrir a aplicação da Shelly, mostre a barra de navegação e, em **Configurar**, mantenha a seleção automática em **Aplicação de ecrã inicial**. Depois, abra o **Iniciador** e selecione a aplicação da Shelly se aparecer na lista.

<a id="unlocking-developer-mode"></a>

## Desbloquear o modo de programador

Este método oculto de desbloqueio funcionava em versões anteriores do firmware, incluindo a 2.5.4. Um [proprietário relata que já não funciona na versão 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125).

1. Abra **Definições → Geral → Acerca do dispositivo**.
2. Toque nos **valores** à direita nestas duas linhas, pela ordem indicada abaixo. Mantenha um ritmo constante, pois o ecrã regressa à vista inicial após alguns segundos sem toques.

   > **Versão do firmware:**, **Revisão do hardware:**, **Versão do firmware:**, **Versão do firmware:**, **Revisão do hardware:**, **Versão do firmware:**, **Revisão do hardware:**, **Revisão do hardware:**

   ![O ecrã Acerca do dispositivo do X2i. O cartão Informações de hardware apresenta o número de série, o ID do dispositivo, o ID numérico do dispositivo e a revisão do hardware. Os três primeiros valores estão ocultos nesta captura. Por baixo, o cartão Informações de software apresenta a versão do firmware, a data do firmware, o WebView e a versão do WebView. Na linha Revisão do hardware do cartão superior e na linha Versão do firmware do cartão inferior, o valor à direita tem um contorno contínuo e a etiqueta à esquerda tem um contorno tracejado. Por baixo dos cartões estão um interruptor de relatórios de falhas e o botão Procurar atualizações.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

3. Se nada se abrir, repita a mesma sequência nas duas **etiquetas** com contorno tracejado.
4. Ative a depuração USB em **Opções de programador**, agora disponíveis nas Definições.

Se o desbloqueio não funcionar, peça à Shelly o procedimento para ativar o modo de programador no seu modelo e versão de firmware exatos. Não conhecemos nenhum método para ativar o ADB em rede sem computador, pelo que a primeira instalação exige uma ligação USB.

<a id="screen-off-and-waking"></a>

## Desligar e reativar o ecrã

A partir do Panel Assistant 1.0, a aplicação do painel pode desligar totalmente a retroiluminação sem root. Para reativar o ecrã:

- **Toque:** toque uma vez no ecrã.
- **Aproximação:** acene com a mão ou aproxime-se do painel. Para isso, tem de ter feito os movimentos da mão durante a configuração.
- **Home Assistant:** ligue o ecrã manualmente ou através de uma automatização.

A partir da versão 1.1.0-rc2, se a proteção por palavra-passe da Shelly estiver ativa, o painel passa a usar o tempo limite do ecrã ou o bloqueio de ecrã do Android. Se nenhum dos dois funcionar, o painel só consegue reduzir o brilho do ecrã.

Com uma palavra-passe da Shelly definida, um toque simulado não reativou o nosso painel. Não testámos um toque físico. Depois de removermos a palavra-passe, o Home Assistant voltou a ligar o ecrã.

<a id="relays"></a>

## Relés

A partir da versão 1.0.1 da aplicação do painel, o Panel Assistant pode comutar os relés da base de alimentação sem root. A comutação funcionou no X2i que testámos. Os controlos aparecem no Home Assistant quando o perfil do painel e o firmware os suportam.

- **Os relés não funcionam enquanto o painel recebe alimentação por USB.** Precisam de alimentação da rede elétrica através da base.
- Uma atualização de firmware da Shelly pode bloquear o controlo dos relés.
- A partir da versão 1.1.0-rc2, um botão de pressão ligado ao terminal SW liga ou desliga o Relé 1, mesmo sem o Home Assistant. Com o firmware 2.8.6 da Shelly ou posterior, o botão só funciona enquanto o ecrã estiver ligado. Não é possível desativar esta função.

<a id="what-this-panel-does-not-have"></a>

## O que este painel não tem

- **Recentes:** o firmware não tem um seletor de tarefas.
- **Hardware:** não há câmara, sensores de temperatura ou humidade nem botões físicos.
- **Root:** o firmware de origem não oferece nenhum método suportado para obter root. Reiniciar a partir da aplicação do painel exige root.

As capturas de ecrã e os toques remotos podem funcionar sem root através do serviço de acessibilidade. Os toques remotos também dependem das definições de segurança.

O método de root da comunidade altera a partição de arranque e não temos uma imagem verificada para a restaurar. Nunca grave a partição `security` ou `trust` de outra unidade. Leia as [notas sobre cópias de segurança do firmware da Shelly](/pt-pt/hardware/guides/firmware-backup-and-restore/#per-panel-notes) antes de copiar qualquer partição.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Firmware e importância da versão de fábrica

Estes resultados provêm de um único X2i, que veio de fábrica com a versão 2.5.4.

| Firmware                  | O que verificámos nesse painel                                                                                                                                                                                                    |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.5.4                     | Sem proprietário nem administrador do dispositivo                                                                                                                                                                                 |
| 2.7.4                     | O iniciador da Shelly assume a função de «proprietário do dispositivo» do Android e já não pode ser desativado. Não impôs restrições às outras aplicações. O Panel Assistant manteve-se como ecrã inicial e continuou em execução |
| 2.8.2                     | Uma atualização da aplicação através do Home Assistant preservou as definições e o ecrã inicial                                                                                                                                   |
| 2.8.3                     | Uma nova instalação pela rede foi concluída. Não testámos atualizações da aplicação através do Home Assistant nesta versão                                                                                                        |
| 2.8.2 e 2.8.3             | O restauro das definições, o brilho após um reinício e a desativação do ecrã (sem palavra-passe da Shelly definida) funcionaram. O restauro ignora as definições para silenciar o som de arranque e para o ADB em rede            |
| 2.8.4 e 2.8.5             | Parcialmente testadas. Consulte a [página da família](/pt-pt/hardware/panels/shelly/#current-firmware-and-compatibility)                                                                                                          |
| Pacote de segurança 2.8.5 | Foi este pacote, transferido à parte, e não a atualização normal 2.8.5, que fez o painel pedir a aceitação da chave do computador no ecrã                                                                                         |

Nas versões 2.8.2 e 2.8.3, não testámos a reativação com um toque do dedo nem fizemos medições dos sensores de proximidade e de luz.

As versões de firmware 2.8.0 a 2.8.5 incluem a opção **Desinstalar todas as atualizações**, que repõe a versão de fábrica da aplicação da Shelly. **Se o painel veio de fábrica com uma versão de firmware anterior à 2.6.2, esta operação também repõe as definições de fábrica do painel.** Não verificámos se o Panel Assistant se mantém instalado após esta operação.

Primeiro, guarde cópias de segurança separadas das definições do Panel Assistant e da Shelly. Nenhuma delas é uma cópia de segurança completa do Android. Depois, leia as [notas de recuperação](/pt-pt/hardware/panels/shelly/#returning-to-the-shipped-version).

<a id="specifications"></a>

## Especificações

O firmware tem o nome de código **Jenna** e usa o canal de atualizações **WallDisplayV2**. Pode usar a AppStore integrada da Shelly.

|             |                                                                                                                                                                                                                                                                                                                        |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC         | RK3326-S segundo a especificação da Shelly. O chip indica a família RK3326, com quatro Cortex-A35                                                                                                                                                                                                                      |
| Ecrã        | **1440×720**, 6,9 polegadas, 240 dpi                                                                                                                                                                                                                                                                                   |
| Android     | 11 (API 30), arm64-v8a, compilação `user`                                                                                                                                                                                                                                                                              |
| WebView     | Chromium **131.0.6778.200** fornecido de origem com a versão 2.5.4, acima do mínimo do Panel Assistant. Antes da versão 2.8.5, apenas o do fabricante. O firmware 2.8.5 acrescentou um WebView selecionável, que não foi verificado neste X2i. O Chromium 131 já não recebe correções de segurança do projeto Chromium |
| Sensores    | Proximidade e luz ambiente (Sensortek STK3A5x). Nenhum dos dois precisa de permissão                                                                                                                                                                                                                                   |
| Microfone   | Integrado. A captação de voz funciona bem perto do painel, mas é fraca do outro lado da divisão                                                                                                                                                                                                                        |
| Altifalante | Integrado                                                                                                                                                                                                                                                                                                              |
| Relé        | Base substituível: 1 saída de série, base opcional com 2 saídas                                                                                                                                                                                                                                                        |
| Lançamento  | Por volta de 22 de dezembro de 2025 na Europa (estimativa, [Notebookcheck](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                                                                   |

Fonte: [Base de conhecimento do Shelly Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
