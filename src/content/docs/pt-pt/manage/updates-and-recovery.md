---
title: Atualizações e recuperação
description: Saiba como manter a aplicação do painel atualizada e o que pode recuperar se algo correr mal.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="updating-a-panel"></a>

## Atualizar um painel

1. Para ter a certeza de que dispõe de uma cópia de segurança, [faça uma](#make-a-backup) primeiro.
2. No Home Assistant, abra **Configuração → Sistema → Atualizações** e procure a entidade de atualização do painel.
3. Se estiver disponível uma versão mais recente, instale-a. O Panel Assistant confirma que o painel voltou a funcionar corretamente.

Nos painéis que o permitem, a atualização também pode instalar uma versão compatível do WebView do sistema, que apresenta o painel de controlo. Se esta etapa ficar por concluir, escolha **Tentar novamente** na [Reparação](/pt-pt/home-assistant/repairs/) da atualização do painel. Para os restantes painéis, consulte [Atualizar o WebView do sistema](/pt-pt/hardware/guides/update-the-webview/).

<a id="automatic-updates"></a>

### Atualizações automáticas

O Panel Assistant 1.0 só atualiza um painel quando o solicitar. No Panel Assistant 1.1, abra **Todos os painéis → Definições** e procure **Atualizar painéis automaticamente** em **Sistema**.

- **Ativada:** ao atualizar o Panel Assistant, também instala a versão correspondente da aplicação em todos os painéis, um de cada vez. Se um painel estiver desligado, recebe a atualização quando voltar a ligar-se.
- **Desativada:** as atualizações só começam quando as solicitar.

Esta opção está ativada por predefinição nas novas instalações e desativada se já tinha painéis antes da versão 1.1.

<a id="panels-that-need-adb"></a>

### Painéis que precisam de ADB

Alguns painéis não conseguem instalar atualizações da aplicação por si próprios. O Panel Assistant atualiza esses painéis através do ADB, a ligação de depuração do Android.

Se um painel precisar de autorização, o Home Assistant apresenta uma Reparação que identifica o painel. Siga as instruções da Reparação e aprove o pedido nesse painel.

Pode [revogar a autorização](/pt-pt/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) mais tarde.

<a id="a-panel-that-cannot-be-updated"></a>

### Um painel que não pode ser atualizado

Se o ADB deixar de funcionar num painel que precisa dele, o painel continua a funcionar com a versão atual. Quando deteta o problema, o Home Assistant apresenta uma Reparação que identifica o painel. No Panel Assistant 1.1, se o painel estiver ligado ao Home Assistant, isto acontece geralmente após uma falha na atualização.

Uma atualização do firmware do fabricante, uma reposição de fábrica ou uma opção do fabricante que restaure o software original podem desativar o ADB. Na maioria dos painéis, basta voltar a ativar as opções de programador e a depuração USB para voltar a receber atualizações. Consulte [Preparar um painel](/pt-pt/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Use um cabo USB se a Reparação continuar a aparecer ou se o painel desativar a depuração de rede por si próprio. Isto pode acontecer, por exemplo, após reiniciar um Meta Portal ou repor as definições de um Shelly Wall Display.

Num Sonoff NSPanel Pro 120P, a ligação USB pode apagar as aplicações e as definições do painel, por isso [tente primeiro pela rede](/pt-pt/hardware/panels/sonoff/nspanel-pro-120p/#turn-on-debugging).

1. Se o painel estiver ligado diretamente à rede elétrica, desligue o disjuntor antes de retirar o painel da parede. Mantenha o disjuntor desligado enquanto o painel estiver ligado a um computador.
2. Ligue o painel ao computador por USB.
3. Inicie o instalador USB a partir do Home Assistant, conforme descrito em [Instalar por USB](/pt-pt/install/install-over-usb/#it-starts-inside-home-assistant). Não precisa de remover a aplicação primeiro.
4. Se o painel pedir autorização, assinale **Permitir sempre a partir deste computador** e toque em **Permitir**. Aguarde até o instalador indicar que o Panel Assistant já consegue contactar o painel.
5. Instale a atualização do painel a partir do Home Assistant. As definições e o histórico do painel são mantidos.

Se o Home Assistant também mostrar **Permitir atualizações em …**, o painel ainda não autorizou esta instância do Home Assistant:

1. Abra essa Reparação. Em alternativa, aceda a **Configuração**, **Dispositivos e serviços**, **Panel Assistant**, selecione **Configurar** para o painel e escolha **Permitir atualizações**.
2. Quando o painel pedir autorização, assinale **Permitir sempre a partir deste computador** e toque em **Permitir**.

<a id="what-an-update-protects"></a>

## O que uma atualização protege

Antes de atualizar a aplicação do painel a partir do Home Assistant, o Panel Assistant tenta criar e verificar uma cópia de segurança das definições do painel. Se a cópia de segurança falhar:

- **Panel Assistant 1.0** interrompe a atualização.
- **Panel Assistant 1.1** interrompe a atualização se o painel continuar ocupado. Na maioria dos outros casos, prossegue sem uma nova cópia de segurança e apresenta a notificação **Falha na cópia de segurança antes da atualização**.

Consulte [o que incluem as cópias de segurança e como restaurar uma](/pt-pt/manage/install-safety/#backed-up-before-app-updates).

<a id="make-a-backup"></a>

### Fazer uma cópia de segurança

Faça uma cópia de segurança antes de qualquer alteração sobre a qual tenha dúvidas.

1. Na barra lateral do Panel Assistant, escolha o painel e abra **Instalar**.
2. Em **Cópia de segurança e restauro**, escolha **Descarregar cópia de segurança**. Introduza uma frase-passe para obter um ficheiro `.hpb` cifrado ou escolha um ficheiro `.zip` sem cifragem. Guarde o ficheiro transferido.

Para usar uma cópia de segurança noutro painel, consulte [Substituir um painel avariado](/pt-pt/manage/replace-a-panel/).

<a id="if-a-restore-does-not-complete"></a>

### Se um restauro não for concluído

No Panel Assistant 1.1, se um restauro falhar, ficar incompleto ou for interrompido, a opção **API REST** do painel é ativada. Assim, continua a poder aceder ao painel pela rede para voltar a tentar.

Após uma interrupção, a opção é ativada da próxima vez que a aplicação for iniciada. Se o painel não conseguir guardar a alteração, o resultado do restauro indica essa falha. A aplicação volta a tentar no arranque seguinte.

Para desativar a opção, abra **Configurar** no próprio painel ou na página do painel na barra lateral do Panel Assistant. A opção **API REST** encontra-se em **Sistema**, nas definições avançadas. Não pode alterá-la numa página aberta noutro dispositivo através do endereço do painel.

<a id="recovery"></a>

## Recuperação

- **O painel de controlo não carrega após uma atualização:** consulte [Resolução de problemas](/pt-pt/manage/troubleshooting/).
- **Ecrã preto, iniciador bloqueado ou ciclo de arranque num painel de parede sem botões:** consulte [Recuperar um painel bloqueado](/pt-pt/hardware/guides/rescue-a-stuck-panel/).
- **Firmware:** o Panel Assistant nunca altera o firmware. Em alguns painéis com acesso root, pode [fazer uma cópia de segurança do firmware e restaurá-lo](/pt-pt/hardware/guides/firmware-backup-and-restore/) manualmente.

:::danger
O restauro do firmware é experimental e não foi testado num dispositivo inutilizado. Trabalhar diretamente nas partições pode deixar o painel inutilizável. Leia todo o guia antes de começar.
:::
