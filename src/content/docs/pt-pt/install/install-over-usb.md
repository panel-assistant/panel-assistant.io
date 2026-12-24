---
title: Instalar por USB
description: Ponha um painel novo a funcionar no navegador com um cabo USB, antes de o montar na parede.
---

Use a instalação por USB se o painel ainda estiver na caixa ou se o software do fabricante dificultar o acesso pela rede. Ligue o painel ao computador que está a usar. O navegador instala a aplicação do painel diretamente pelo cabo. O painel não precisa de ADB pela rede. Mantenha o navegador ligado ao Home Assistant, que fornece a versão verificada. A maioria das pessoas só usa este método uma vez, antes de montar o painel.

<a id="it-starts-inside-home-assistant"></a>

## Comece no Home Assistant

Um administrador inicia o instalador USB no Home Assistant. Abra **Configuração** → **Dispositivos e serviços** → **Adicionar integração**, escolha **Panel Assistant** e depois **Instalar por USB neste computador** (Install using USB on this computer). A ligação **Adicionar painel** (Add panel), na página do Panel Assistant na barra lateral, abre a mesma opção. O Home Assistant verifica a versão e entrega-a ao instalador, que abre numa janela segura própria. Por isso, este site não tem um botão de instalação. A página do instalador só aceita uma versão fornecida pelo seu próprio Home Assistant, para que este verifique tudo o que é instalado no painel.

## O que é necessário

- A [integração](/pt-pt/home-assistant/custom-integration/) instalada e uma conta de administrador.
- Um navegador baseado em Chromium, como o Chrome ou o Edge. O Firefox e o Safari não conseguem comunicar com dispositivos USB.
- Um cabo USB de dados entre o painel e o computador onde o navegador está aberto. Não ligue o cabo ao servidor do Home Assistant.
- Acesso à porta USB do painel. Num painel de parede, a porta pode ficar na parte de trás ou dentro da caixa. Consulte primeiro a [página de hardware](/pt-pt/hardware/) do seu modelo. Se a página não indicar onde fica a porta, pergunte ao vendedor. Se o painel estiver ligado diretamente à rede elétrica, desligue o disjuntor correspondente antes de retirar o painel da parede e mantenha o disjuntor desligado enquanto o painel estiver ligado a um computador.
- A depuração USB ativa nas opções de programador do painel. Se o painel mostrar um pedido de autorização quando o ligar, alguém junto ao painel tem de o aceitar. Alguns painéis nunca o pedem. As [páginas de hardware](/pt-pt/hardware/) indicam os procedimentos de depuração conhecidos e identificam os modelos cujo acesso inicial por USB ainda não foi verificado.

## Como funciona a instalação

1. Selecione **Abrir o instalador USB** (Open the USB installer). Na página que se abre, mantenha a versão recomendada e selecione **Continuar**. O Home Assistant propõe as versões compatíveis mais recentes que consegue verificar. As versões de teste estão assinaladas e só são propostas se a integração em execução o permitir.
2. O instalador abre numa nova janela e verifica a versão. Selecione **Encontrar o meu painel** (Find my panel) e escolha o painel na lista do navegador.
3. Se o painel pedir autorização para a depuração USB, assinale **Permitir sempre a partir deste computador** (Always allow from this computer) e autorize-a no ecrã do painel. Alguns painéis não pedem confirmação e o instalador prossegue logo.
4. Numa instalação nova, confirme antes de a aplicação ser copiada ou instalada. Se já estiver instalada exatamente a compilação selecionada, **Continuar** (Continue) conclui a configuração dessa compilação. Se estiver instalada outra compilação da aplicação, o instalador volta a ligá-la ao Panel Assistant, ativando o ADB pela rede quando necessário. Não instala uma atualização.
5. Mantenha o cabo ligado e a janela do instalador aberta até este indicar que a instalação foi concluída. Se o painel ainda não estiver ligado ao Wi-Fi, o instalador abre as definições de Wi-Fi no painel através do cabo USB, aguarda enquanto o liga aí e prossegue automaticamente para a configuração no mesmo separador assim que o painel obtiver um endereço na sua rede. Também pode ignorar esse passo e ligar ao Wi-Fi mais tarde a partir do ecrã do painel. Quando o computador está na mesma rede, o instalador abre automaticamente o assistente de configuração do painel; se indicar que deve concluir a configuração no ecrã do painel ou que o painel tem sessão iniciada noutra instância do Home Assistant, siga as instruções apresentadas.

Se o painel não aparecer na lista do navegador, verifique se a depuração USB está ativada e experimente outro cabo. Alguns cabos fornecem energia ao painel, mas não transmitem dados. No Windows, a falta de um controlador USB também pode impedir que o painel apareça na lista. Os computadores Mac e Linux normalmente não precisam de um controlador adicional.

Se o cabo se desligar a meio, volte a ligá-lo e aguarde que o painel arranque. Se a mensagem de erro indicar que deve tentar novamente, selecione **Tentar novamente** (Try again) e, depois, **Encontrar o meu painel** (Find my panel). Se tiver fechado a janela do instalador, volte a abri-la a partir do Home Assistant no mesmo navegador e escolha a mesma versão. O instalador USB pode retomar o progresso guardado para o mesmo painel e a mesma versão se as verificações forem bem-sucedidas. Se o instalador parar, siga as instruções no ecrã.

## Depois da instalação

O painel já está a executar a aplicação. Se ignorou a ligação ao Wi-Fi durante a instalação, utilize **Definições de rede** no ecrã do painel (ou a aplicação Definições do próprio painel) para o ligar à sua rede: tanto o assistente de configuração como a ligação ao Home Assistant precisam dessa rede. Se o painel não aparecer no Home Assistant depois de concluir a configuração, abra **Configuração** → **Dispositivos e serviços** → **Adicionar integração**, escolha **Panel Assistant** e depois **Adicionar um painel na sua rede** (Add a panel on your network). Introduza o endereço do painel. Para atualizar um painel que já tem a aplicação, consulte [Atualizações e recuperação](/pt-pt/manage/updates-and-recovery/). O instalador USB não faz essa atualização.
