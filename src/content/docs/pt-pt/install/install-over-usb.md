---
title: Instalar por USB
description: Instale a aplicação do painel a partir do navegador com um cabo USB, antes de montar o painel na parede.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Instale a aplicação do painel a partir do navegador com um cabo USB. Não precisa de ativar a depuração pela rede (ADB) no painel.

Se o painel estiver ligado diretamente à rede elétrica, desligue o disjuntor antes de retirar o painel da parede. Mantenha o disjuntor desligado enquanto o painel estiver ligado a um computador.

Num Sonoff NSPanel Pro 120P, a instalação por USB pode apagar as aplicações e as definições do painel, por isso [experimente primeiro pela rede](/pt-pt/hardware/panels/sonoff/#gaining-adb-and-root-access).

<a id="what-you-need"></a>

## O que é necessário

- A [integração do Panel Assistant](/pt-pt/home-assistant/custom-integration/) e uma conta de administrador do Home Assistant.
- O Chrome, o Edge ou outro navegador baseado em Chromium. O Firefox e o Safari não funcionam.
- Um cabo USB que transmita dados. Alguns cabos só fornecem energia.
- A [**depuração USB** ativada](/pt-pt/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) nas opções de programador do painel.
- Acesso à porta USB, que pode ficar dentro da caixa. Consulte a [página de hardware](/pt-pt/hardware/) do seu modelo ou pergunte ao vendedor. Se a página indicar que o acesso por USB ainda não foi verificado, peça instruções ao fornecedor antes de instalar.

<a id="it-starts-inside-home-assistant"></a>

## Comece no Home Assistant

1. Se o painel estiver ligado diretamente à rede elétrica, confirme que o disjuntor está desligado. Ligue o painel ao computador onde tem o navegador aberto, não ao servidor do Home Assistant.
2. No Home Assistant, abra **Definições**, **Dispositivos e serviços**, **Adicionar integração** e escolha **Panel Assistant**.
3. Escolha **Instalar por USB neste computador** e depois **Abrir o instalador USB**.
4. Mantenha a versão recomendada e selecione **Continuar**.
5. Abre-se uma nova janela. Mantenha a janela aberta, o cabo ligado e o Home Assistant acessível até o instalador indicar que a instalação foi concluída.
6. Selecione **Encontrar o meu painel** e escolha o painel na lista.
7. Se o painel pedir autorização para a depuração USB, assinale **Permitir sempre a partir deste computador** e autorize-a.
8. Confirme a instalação quando lhe for pedido.

Quando o computador e o painel estão na mesma rede, o instalador abre automaticamente o assistente de configuração do painel. Se o instalador parar ou indicar que o painel tem sessão iniciada noutra instância do Home Assistant, siga as instruções apresentadas. Se lhe for pedido, conclua a configuração no ecrã do painel.

<a id="if-something-goes-wrong"></a>

## Se algo correr mal

- **O painel não aparece na lista:** verifique se a depuração USB está ativada e experimente outro cabo. Volte a selecionar **Encontrar o meu painel**.
  - No Windows, a falta de um controlador USB também pode impedir que o painel apareça na lista. Os computadores Mac e Linux normalmente não precisam de um controlador adicional.
- **O cabo desligou-se:** volte a ligá-lo e aguarde que o painel arranque. Se lhe for pedido que tente novamente, selecione **Tentar novamente** e depois **Encontrar o meu painel**.
- **A janela do instalador fechou-se:** volte a abri-la a partir do Home Assistant no mesmo navegador e escolha a mesma versão. Se as verificações forem bem-sucedidas, o instalador retoma a instalação a partir do ponto guardado.

<a id="afterwards"></a>

## Depois da instalação

Se o painel não estiver ligado à sua rede, abra **Definições de rede** no ecrã do painel ou abra a aplicação Definições do próprio painel. Ligue-o aí à sua rede.

Se o painel não aparecer no Home Assistant depois de concluir a configuração, volte a escolher **Adicionar integração** e **Panel Assistant**. Depois, escolha **Adicionar um painel na sua rede** e introduza o [endereço do painel](/pt-pt/install/installing-ha-paneld/#over-the-network).

Pode voltar a executar o instalador USB num painel que já tenha a aplicação, mas o instalador não a atualiza. Para a atualizar, consulte [Atualizações e recuperação](/pt-pt/manage/updates-and-recovery/).
