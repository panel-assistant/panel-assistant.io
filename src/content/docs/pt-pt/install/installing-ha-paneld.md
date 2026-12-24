---
title: Adicionar um painel
description: Adicione um painel a partir do Home Assistant, pela rede ou com um cabo USB.
---

Pode adicionar um painel no Home Assistant sem recorrer à linha de comandos. Há dois métodos e, em ambos, o painel acaba por aparecer como dispositivo.

Qualquer que seja o método, siga primeiro os passos em [Preparar o painel](/pt-pt/install/prepare-a-panel/).

Num Sonoff NSPanel Pro novo, abra a aplicação eWeLink integrada no painel pelo menos uma vez antes de iniciar qualquer um dos instaladores.

## Pela rede

Use este método para um painel que já está na sua rede. Abra **Configuração** → **Dispositivos e serviços**, adicione o **Panel Assistant** e indique o endereço do painel. A integração verifica o que está no painel, pede que autorize a depuração no ecrã do próprio painel se for necessário, pede a confirmação da instalação, instala a aplicação, inicia-a e só então cria o dispositivo. Se o painel já estiver a executar a aplicação, a integração adota-o, o que é mais rápido.

## Por USB

Use este método para um painel que ainda está na caixa ou cujo software de fábrica dificulta o acesso pela rede. Ligue-o ao portátil e instale a partir do navegador pelo cabo USB. O navegador mantém-se ligado ao Home Assistant, que fornece a versão verificada. O painel não precisa de ADB pela rede. Abra **Configuração** → **Dispositivos e serviços** → **Adicionar integração** → **Panel Assistant** → **Instalar por USB neste computador** (Install using USB on this computer). Precisa de um navegador baseado em Chromium. Consulte [Instalar por USB](/pt-pt/install/install-over-usb/).

Nos painéis suportados, qualquer um dos instaladores pode pedir uma atualização verificada e compatível do motor do navegador. Se a atualização não terminar, continua a ser possível configurar e emparelhar o painel. Consulte [Preparar o painel](/pt-pt/install/prepare-a-panel/) para saber como retomar a atualização.

## O que o instalador protege

Ambos os métodos verificam o painel antes de fazer qualquer alteração. A instalação pela rede adota a aplicação existente sem a reinstalar. A instalação por USB não substitui uma instalação existente diferente. Se já estiver instalada exatamente a compilação selecionada, conclui a configuração dessa compilação. O instalador USB pode retomar o progresso guardado para o mesmo painel e a mesma versão se as verificações forem bem-sucedidas. Para informações sobre cópias de segurança antes de atualizar a aplicação, consulte [Atualizações e recuperação](/pt-pt/manage/updates-and-recovery/).

## O que muda durante a instalação

### No painel

O Panel Assistant só faz estas alterações durante uma instalação ou atualização que tenha iniciado, ou quando confirma a Reparação que a conclui. As verificações de rotina do Home Assistant, uma nova ligação ou um reinício não voltam a fazer estas alterações, salvo para concluir uma instalação que iniciou. Assim, se repuser uma definição no painel, esta fica como a deixou até à próxima atualização. O serviço de acessibilidade e a depuração pela rede em painéis com root são as exceções, descritas abaixo.

- **Ecrã inicial.** A aplicação passa a ser o ecrã inicial do painel. Cada instalação ou atualização volta a defini-la como tal.
- **Permissões.** Acesso à câmara e ao microfone, quando o painel os tem, notificações no Android 13 ou posterior e permissões para modificar as definições do sistema, apresentar conteúdo sobre outras aplicações, instalar as próprias atualizações e alterar definições protegidas. Uma permissão que tenha desativado continua desativada.
- **Depuração pela rede.** O Panel Assistant atualiza a aplicação pela depuração de rede (ADB na porta 5555). Uma instalação nova por USB tenta ativá-la. A depuração pela rede pode continuar ativa após um reinício, dependendo do firmware do painel e da forma como foi ativada. A partir da versão 1.0.5 da aplicação do painel, num painel com root a depuração pela rede fica como o firmware a deixa. Se ativar a opção **Manter o ADB desligado** (Keep ADB off) no painel, desativada por defeito, a porta fecha assim que o painel se liga ao Home Assistant e fica fechada, porque o Panel Assistant usa a ligação da própria aplicação.
- **Administrador do dispositivo.** Após a configuração, o Panel Assistant pode dar à aplicação do painel permissão para bloquear o ecrã. A aplicação só precisa desta permissão se o painel puder usar o bloqueio de ecrã do Android para desligar o ecrã, mesmo que apenas como recurso alternativo.
- **Serviço de acessibilidade.** É ativado e volta a ser ativado sempre que a aplicação arranca. A aplicação usa-o para:
  - enviar ao Home Assistant os eventos de pressão dos botões físicos
  - mostrar Voltar e Recentes em painéis sem teclas de navegação
  - fazer capturas de ecrã (no Android 11 ou posterior) e simular toques iniciados na página do painel, nos painéis sem acesso root
  - escolher-se a si própria quando o Android pergunta que aplicação deve usar como ecrã inicial
  - selecionar Instalar quando o Android pede confirmação da atualização da própria aplicação
  - num Meta Portal, fechar o pedido da Meta para apresentar conteúdo sobre outras aplicações ao arrancar e definir o nome do dispositivo
- **Motor do navegador.** Nos painéis que precisam dele, uma instalação ou atualização pode atualizar o WebView do Android, o motor que apresenta o painel de controlo, como descrito acima.
- **Tamanho da apresentação e do texto.** São definidos uma vez nos modelos em que é necessário.
- **Meta Portal.** A proteção de ecrã da Meta é desativada, o centro de controlo da Meta deixa de mostrar a barra de deslizar para cima sobre outras aplicações e o verificador de pacotes do Android é desativado para que a aplicação se possa atualizar. Esta última é uma alteração de segurança. O Portal deixa de verificar se as novas aplicações foram assinadas pela Meta antes de as instalar.
- **Shelly Wall Display.** O iniciador da Shelly deixa de mostrar o elemento do canto sobre outras aplicações.

Duas ações são automáticas. Quando um painel com root reinicia, o Home Assistant volta a iniciar o auxiliar root da aplicação se tiver parado. O auxiliar gere a depuração pela rede. Sempre que um Shelly Wall Display volta a ligar-se, o Home Assistant verifica o painel pela depuração de rede. Se o firmware da Shelly tiver interrompido a aplicação, o Home Assistant carrega uma vez em Início para voltar a abri-la.

No primeiro arranque, a aplicação também silencia o toque e as notificações, o que elimina o som de arranque, e define o tempo limite do ecrã do Android para o máximo, para o firmware não reduzir o brilho. Pode desativar ambas as ações nas definições da aplicação.

Para reverter a instalação, escolha **Remover deste painel** (Remove from this panel) nas opções do Panel Assistant para esse painel. O processo repõe o ecrã inicial, o tamanho da apresentação e do texto e as definições do fabricante que alterou. A depuração pela rede e o motor atualizado do navegador ficam como estão.

### Na rede local e na Internet

- **Dispositivos que anunciam a depuração pela rede.** Qualquer dispositivo Android que a anuncie é apresentado como um painel onde pode instalar a aplicação.
- **Painéis conhecidos de outras aplicações.** O Panel Assistant procura painéis já conhecidos do Fully Kiosk, da Shelly, do ESPHome ou da aplicação Companion apenas quando abre **Adicionar painel** (Add panel). Nessa altura, verifica brevemente as portas de depuração pela rede e da aplicação.
  - No Panel Assistant 1.1, pode também ativar _Procurar depois de o Home Assistant arrancar_ (Look for them after Home Assistant starts). Na barra lateral, escolha **Todos os painéis** → **Definições**, em _Painéis conhecidos de outras aplicações_. A opção está desativada por defeito. Quando ativa, o Panel Assistant faz uma vez a mesma verificação em segundo plano:
    - pelo menos 15 minutos depois de o Home Assistant arrancar e apenas quando deixar de estar ocupado. Se continuar ocupado durante mais uma hora, a verificação fica para o próximo arranque
    - quatro dispositivos de cada vez, durante até sete segundos por dispositivo
    - sem contactar endereços que já tenha adicionado
    - apresenta os painéis encontrados em Descobertos (Discovered) e para quando o Home Assistant para ou quando desativa a opção
- **Na Internet.** A página do instalador USB é carregada a partir de install.panel-assistant.io. De seis em seis horas, o Home Assistant procura novas versões da aplicação do painel em panel-assistant.io, ou no GitHub se essa lista estiver indisponível. As atualizações do WebView são descarregadas de panel-assistant.io.

## Após a instalação

O painel aparece como dispositivo, com um sensor de estado e diagnósticos, e na página do Panel Assistant na barra lateral. A seguir, conclua a configuração no assistente do próprio painel, onde lhe dá um nome e escolhe o painel de controlo. Até concluir a configuração, o ecrã do painel mostra um código QR e um botão **Configurar** (Set up), por isso também pode terminar a partir de um telemóvel ou no próprio painel. Para mudar de painel de controlo mais tarde, abra a página do dispositivo no Home Assistant e selecione **Visitar** (Visit). Se abrir diretamente o endereço do painel, use a porta HTTP indicada pelo painel. A porta por defeito é a 8888.

Continue em [Ligar um painel](/pt-pt/home-assistant/connect-a-panel/).
