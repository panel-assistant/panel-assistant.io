---
title: Atualizações e recuperação
description: Saiba como manter a aplicação do painel atualizada e o que pode recuperar se algo correr mal.
---

## Atualizar um painel

**A partir do Home Assistant.** Cada painel tem uma entidade de atualização. Quando é publicada uma versão mais recente, a entidade disponibiliza-a. Basta carregar num botão para iniciar a instalação. O Panel Assistant instala a atualização e confirma que o painel voltou a funcionar corretamente. Use este método. Consulte as [notas de versão](/pt-pt/release-notes/) para saber o que mudou em cada versão.

Uma atualização começa quando o Panel Assistant ou o utilizador a pede expressamente. A aplicação do painel não instala atualizações agendadas. Atualize a aplicação do painel através do Home Assistant. O separador **Install** do painel deixou de ter um seletor de versões para a aplicação.

Uma atualização da aplicação do painel iniciada no Home Assistant também pode instalar um WebView do sistema compatível e verificado nos painéis que o suportam. Se a etapa do motor do navegador não terminar, use a ação **Try again** na Reparação da atualização. A ação verifica o que já foi feito antes de pedir uma nova tentativa. Não há novas tentativas agendadas. Os restantes painéis continuam a depender da Play Store, do firmware do fabricante ou do método manual descrito em [Atualizar o WebView do sistema](/pt-pt/hardware/guides/update-the-webview/).

A partir da versão 1.0.5 da aplicação do painel, num painel compatível com acesso root, a aplicação deixa o ADB pela rede tal como vem configurado no firmware. O proprietário pode ativar **Keep ADB off** nas definições do próprio painel para o manter desligado. Em ambos os casos, o Panel Assistant gere o painel através da ligação autenticada da aplicação. As atualizações da aplicação e a manutenção suportada usam essa ligação e o instalador privilegiado do painel. O serviço local de recuperação pode voltar a abrir o ADB pela rede se a ligação da aplicação deixar de ser renovada ou se for necessário para a recuperação.

### Painéis que precisam de ADB

Ao instalar uma atualização a partir do Home Assistant, o Panel Assistant usa ADB automaticamente nos painéis que não conseguem instalar a atualização por si próprios. Se o painel aceitar a ligação sem ser preciso tocar no ecrã, a autorização inicial para instalar o Panel Assistant também abrange a criação e o armazenamento de uma chave ADB para futuras atualizações. Se o painel exigir aprovação no ecrã, o Home Assistant apresenta uma Reparação que identifica o painel e inicia a autorização. Siga as instruções da Reparação para aprovar o pedido nesse painel.

<a id="a-panel-that-cannot-be-updated"></a>

### Um painel que não pode ser atualizado

Alguns painéis só podem ser atualizados por ADB porque não conseguem instalar aplicações por si próprios. Nesses painéis, o ADB é a única forma de atualizar. Se deixar de funcionar, o painel continua a funcionar normalmente com a versão que já tem. Nesse caso, o Home Assistant apresenta uma Reparação que identifica o painel.

A causa mais comum é uma alteração no painel, não no Home Assistant. Uma atualização do firmware do fabricante, uma reposição de fábrica ou uma opção que restaure o software original podem voltar a desligar as opções de programador no Android. Isso também desliga o ADB. Não aparece nenhum aviso nessa altura, porque o painel não deteta qualquer problema.

Na maioria dos painéis, voltar a ativar as opções de programador e a depuração USB restabelece a possibilidade de atualizar. Os passos são os mesmos da preparação inicial do painel. Consulte [Preparar o painel](/pt-pt/install/prepare-a-panel/#1-developer-options-and-debugging-are-on). Os passos para chegar a estas definições variam consoante o painel. Alguns fabricantes só as mostram depois de uma série de toques num ecrã de informações sobre o dispositivo.

Se a Reparação continuar a aparecer ou se o painel desativar a depuração de rede por si próprio, ligue o painel ao computador por USB. Isto pode acontecer, por exemplo, após reiniciar um Meta Portal ou repor as definições de um Shelly Wall Display. Inicie o instalador USB a partir do Home Assistant, conforme descrito em [Instalar por USB](/pt-pt/install/install-over-usb/#it-starts-inside-home-assistant). Não precisa de remover nada primeiro. Se o painel já tiver a aplicação, o instalador não instala nada. Se o painel pedir autorização, assinale **Always allow from this computer** e toque em **Allow**. O instalador volta a ativar a depuração de rede e indica que o Panel Assistant já consegue contactar o painel. O Home Assistant passa então a disponibilizar a atualização do painel. A atualização mantém as definições e o histórico do painel.

Se o Home Assistant também mostrar **Allow updates on …** para esse painel, consegue contactá-lo, mas o painel ainda não autorizou esta instância do Home Assistant. Abra a Reparação ou vá a **Configuração** → **Dispositivos & serviços** → **Panel Assistant**. Selecione **Configurar** no painel em causa e escolha **Allow updates**. Quando aparecer o pedido no painel, toque em **Allow**.

## O que uma atualização protege

O Panel Assistant verifica o painel antes de fazer qualquer alteração. Antes de atualizar a aplicação do painel a partir do Home Assistant, o Panel Assistant verifica uma cópia de segurança das definições do painel. No Panel Assistant 1.0.3, são guardadas até cinco cópias de segurança por painel. No Panel Assistant 1.1, as cópias de segurança são conservadas consoante a sua antiguidade. Também são conservados até cinco dos instantâneos mais recentes criados antes de atualizar a aplicação, por painel.

Antes de uma alteração sobre a qual tenha dúvidas, faça uma cópia de segurança. Na interface web do painel, abra **Instalar** (**Install**). Em **Cópia de segurança e restauro** (**Backup & restore**), escolha **Descarregar cópia de segurança** (**Download backup**) e guarde o ficheiro transferido. Com uma frase-passe, é criado um ficheiro cifrado `.hpb`. Se escolher explicitamente uma cópia de segurança sem cifragem, é criado um ficheiro `.zip`.

No Panel Assistant 1.1, se um restauro não for concluído, a opção **REST API** do painel é ativada. Assim, o painel continua acessível através da rede enquanto verifica o resultado e volta a tentar. Isto aplica-se quando o restauro falha ou apenas parte da cópia de segurança é restaurada. Se o restauro for interrompido, a aplicação do painel ativa a opção da próxima vez que iniciar. Para a voltar a desativar, abra a página de definições do painel e aceda a **Configurar** → **Sistema** → **REST API**. Um restauro concluído mantém a definição atual da API REST. Se o painel não conseguir guardar a alteração, o resultado do restauro indica essa falha e a aplicação do painel volta a tentar da próxima vez que iniciar.

## Recuperação

Se um painel de controlo não carregar depois de uma atualização, a causa é geralmente o WebView do sistema ou o próprio painel de controlo. Para essa situação, o painel tem o seu próprio mecanismo de [arranque e recuperação](/pt-pt/manage/built-in-renderer/#startup-and-recovery). Consulte [Resolução de problemas](/pt-pt/manage/troubleshooting/) para conhecer as causas mais comuns.

Se um painel de parede sem botões ficar com o ecrã preto, com o iniciador bloqueado ou num ciclo de arranque, comece por [Recuperar um painel bloqueado](/pt-pt/hardware/guides/rescue-a-stuck-panel/). O guia inclui verificações de segurança, a recuperação sem perda de dados e o método de recuperação do fabricante para cada painel.

Recuperar o sistema abaixo do nível da aplicação é uma operação diferente. O Panel Assistant nunca altera o firmware do painel. Em alguns painéis com acesso root, pode criar cópias de segurança das partições do firmware e restaurá-las manualmente. Consulte [Cópia de segurança e restauro do firmware](/pt-pt/hardware/guides/firmware-backup-and-restore/).

:::danger
O restauro do firmware é experimental e não foi testado num dispositivo inutilizado. Trabalhar diretamente nas partições pode deixar o painel inutilizável. Leia todo o guia antes de começar.
:::
