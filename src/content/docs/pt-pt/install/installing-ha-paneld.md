---
title: Adicionar um painel
description: Adicione um painel a partir do Home Assistant, pela rede ou com um cabo USB.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Vai substituir um painel avariado? Leia primeiro [Substituir um painel avariado](/pt-pt/manage/replace-a-panel/).

Primeiro, [prepare o painel](/pt-pt/install/prepare-a-panel/). Num Sonoff NSPanel Pro novo, abra também a aplicação eWeLink integrada no painel pelo menos uma vez.

Se o painel ainda estiver na caixa ou se o software do fabricante dificultar o acesso pela rede, [instale por USB](/pt-pt/install/install-over-usb/).

<a id="over-the-network"></a>

## Pela rede

1. No Home Assistant, abra **Definições**, **Dispositivos e serviços** e adicione o **Panel Assistant**.
2. Introduza o endereço do painel. Pode encontrá-lo na lista de dispositivos ligados ao router.
3. Se o painel pedir autorização para a depuração, marque **Permitir sempre a partir deste computador** e toque em **Permitir**.
4. Confirme a instalação no Home Assistant.
5. Conclua o assistente de configuração no ecrã do painel ou leia o código QR para terminar a partir de um telemóvel. Neste passo, dá um nome ao painel e escolhe o painel de controlo.

O Home Assistant adiciona então o painel como dispositivo.

Se o Panel Assistant indicar que o painel ainda está a executar a aplicação antiga, [substitua-a primeiro](/pt-pt/home-assistant/repairs/#old-app-needs-090). Se a instalação parar a meio, consulte [Resolução de problemas](/pt-pt/manage/troubleshooting/#a-network-install-stopped-partway).

A seguir, [ligue o painel](/pt-pt/home-assistant/connect-a-panel/) para usar o respetivo hardware no Home Assistant.

<a id="what-setup-changes"></a>

## O que muda durante a configuração

<a id="on-the-panel"></a>

### No painel

O Panel Assistant só faz alterações durante uma instalação ou atualização, ou quando confirma uma Reparação para concluir uma delas. A partir da versão 1.1, as atualizações podem ser [automáticas](/pt-pt/manage/updates-and-recovery/#automatic-updates).

Se repuser uma definição, esta fica como a deixou até à próxima atualização. O serviço de acessibilidade e a depuração pela rede em painéis com root são as exceções, descritas abaixo.

- **Ecrã inicial.** Cada instalação ou atualização define a aplicação como ecrã inicial do painel, salvo se tiver escolhido outra aplicação de painel de controlo.
- **Permissões.** Uma permissão que tenha desativado continua desativada. A aplicação recebe:
  - acesso à câmara e ao microfone, quando o painel os tem; a [transmissão da câmara](/pt-pt/reference/security/#what-the-panel-opens) está desativada por defeito
  - permissão para enviar notificações, no Android 13 ou posterior
  - permissões para modificar as definições do sistema, apresentar conteúdo sobre outras aplicações, instalar as próprias atualizações e alterar definições protegidas
- **Assistente de voz.** Em muitos painéis com microfone, começa por estar ativo e fica à escuta de uma palavra de ativação. Para o desativar, desligue o [**Assistente de voz**](/pt-pt/manage/voice-assistant/#turn-it-on) no cartão **Voz** da página **Configurar** do painel.
- **Depuração pela rede.** O Panel Assistant atualiza a aplicação por ADB na porta 5555. Uma instalação nova por USB tenta ativar a depuração pela rede. Em alguns painéis, esta não se mantém ativa após um reinício.
  - A partir da versão 1.0.5 da aplicação do painel, nos painéis com root, a depuração pela rede mantém a configuração definida pelo firmware.
  - Nos painéis com root suportados, pode ativar **Manter o ADB desligado** nas definições do próprio painel. Esta opção fecha a porta enquanto o painel estiver ligado ao Home Assistant. O Panel Assistant passa então a usar a ligação da própria aplicação.
- **Administrador do dispositivo.** Quando o bloqueio de ecrã do Android permite desligar o ecrã, a aplicação pode receber permissão para o bloquear.
- **Serviço de acessibilidade.** A aplicação ativa-o sempre que arranca e, se o desativar, costuma voltar a ativá-lo em poucos segundos. A aplicação usa-o para:
  - informar o Home Assistant quando se prime um botão físico
  - mostrar Voltar e Recentes em painéis sem teclas de navegação
  - fazer capturas de ecrã (no Android 11 ou posterior) e simular toques iniciados na página do painel, nos painéis sem acesso root
  - escolher-se a si própria quando o Android pergunta que aplicação deve usar como ecrã inicial
  - selecionar Instalar quando o Android pede confirmação da atualização da própria aplicação
  - num Meta Portal, fechar o pedido da Meta para apresentar conteúdo sobre outras aplicações ao arrancar e definir o nome do dispositivo
- **Motor do navegador.** Nos painéis suportados que precisam da atualização, o WebView do Android, que apresenta o painel de controlo, pode ser atualizado. Se a atualização falhar, [continua a ser possível concluir a configuração](/pt-pt/install/prepare-a-panel/#2-the-system-webview-is-current).
- **Tamanho da apresentação e do texto.** É definido uma única vez nos modelos que o exigem.
- **Tempo limite do ecrã.** No primeiro arranque, é definido para o máximo. Para evitar que isso aconteça, desative **Impedir a redução do brilho por inatividade** nas definições da aplicação.
- **Som de arranque.** Num painel com root, no primeiro arranque, o volume do toque e das notificações é reduzido a zero. Para evitar que isso aconteça, desative **Silenciar o som de arranque**.
- **Meta Portal.**
  - A proteção de ecrã da Meta é desativada.
  - O centro de controlo da Meta deixa de mostrar a barra de deslizar para cima sobre outras aplicações.
  - O Panel Assistant tenta desativar o verificador de pacotes do Android para que a aplicação se possa atualizar. Se conseguir, o Portal deixa de verificar se as novas aplicações foram assinadas pela Meta antes de as instalar.
- **Shelly Wall Display.** O iniciador da Shelly deixa de mostrar o elemento do canto sobre outras aplicações.

O Home Assistant também executa algumas ações por iniciativa própria:

- Depois de um painel com root reiniciar, volta a iniciar o auxiliar root da aplicação se este tiver parado.
- Se o firmware da Shelly parar a aplicação num Wall Display X2i, volta a abri-la ao premir Início através da depuração pela rede.

Antes de reverter a configuração, leia [Antes de remover o ha-paneld](/pt-pt/manage/removal-risks/). A remoção elimina a aplicação e as respetivas definições. Em alguns painéis, deixa de ser possível aceder às Definições do Android.

Em seguida, abra o menu **Configurar** do painel no Home Assistant e escolha **Remover deste painel**. O processo tenta repor o ecrã inicial, o tamanho da apresentação e do texto e as definições do fabricante que alterou.

A remoção não desativa a depuração pela rede. A partir da versão 1.1.0-rc2, também reverte qualquer atualização do motor do navegador instalada com a versão 1.1.0-rc2 ou posterior da aplicação do painel. As restantes permanecem instaladas.

<a id="on-your-network-and-online"></a>

### Na rede local e na Internet

- **Dispositivos que anunciam a sua presença.** Qualquer dispositivo Android que anuncie a depuração pela rede é apresentado como painel. O mesmo acontece com qualquer Shelly Wall Display que anuncie a sua presença.
- **Painéis conhecidos por outras aplicações.** Ao abrir Adicionar painel, o Panel Assistant procura painéis conhecidos pelo Fully Kiosk, pela Shelly, pelo ESPHome ou pela aplicação Companion. Verifica brevemente as portas de depuração pela rede e da aplicação desses painéis.
- **Verificação em segundo plano.** A partir da versão 1.1, esta verificação também é executada pelo menos 15 minutos após o arranque do Home Assistant, salvo se este continuar ocupado. Os painéis encontrados aparecem em Descobertos.
  - Para a desativar, abra **Todos os painéis**, **Definições** na barra lateral. Em _Painéis conhecidos por outras aplicações_, desative _Procurá-los após o arranque do Home Assistant_.
- **Na Internet.**
  - A página do instalador USB é carregada a partir de install.panel-assistant.io.
  - De seis em seis horas, o Home Assistant procura novas versões da aplicação em panel-assistant.io ou, se a consulta falhar, no GitHub.
  - As atualizações do WebView são descarregadas de panel-assistant.io.
