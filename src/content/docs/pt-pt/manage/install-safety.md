---
title: Segurança da instalação
description: Saiba o que o Panel Assistant verifica antes de alterar um painel, por que motivo pode retomar uma instalação interrompida em segurança e o que é guardado antes de uma atualização.
---

O Panel Assistant instala e atualiza painéis a partir do Home Assistant. A instalação foi concebida para dar o mesmo resultado quer seja executada uma vez, quer seja repetida após uma interrupção. Esta página explica o que é verificado e o que é guardado.

<a id="checked-before-anything-changes"></a>

## Verificações antes de qualquer alteração

Os dois instaladores verificam o painel antes de o alterar. O instalador de rede verifica o que já se encontra no painel e pede-lhe que confirme a instalação. Se a aplicação do painel já estiver a funcionar, o painel existente é integrado sem reinstalação. O instalador USB não substitui uma instalação existente de outra compilação. Se a compilação instalada corresponder exatamente à selecionada, o instalador termina a sua configuração. Se estiver instalada outra compilação, volta a ligá-la ao Panel Assistant sem instalar uma atualização.

A versão vem do seu próprio Home Assistant, que a verifica antes de a entregar ao instalador. Assim, tudo o que chega ao painel foi verificado pelo Home Assistant. Consulte [Instalar por USB](/pt-pt/install/install-over-usb/) e [Adicionar um painel](/pt-pt/install/installing-ha-paneld/) para conhecer os dois métodos.

<a id="safe-to-run-again"></a>

## Pode voltar a executar a instalação em segurança

Pode voltar a executar uma instalação que tenha parado a meio. Por USB, o instalador guarda o progresso no navegador e começa por verificar o passo em que houve a interrupção. A instalação prossegue a partir daí. Pela rede, se voltar a adicionar o painel com o mesmo endereço, o Home Assistant verifica-o novamente antes de fazer alterações. Se a aplicação do painel já estiver instalada, o Home Assistant liga-a sem instalar nada.

Se não conseguir determinar até onde avançou a instalação, o Home Assistant para e indica isso na mensagem. A página de [resolução de problemas](/pt-pt/manage/troubleshooting/#a-network-install-stopped-partway) explica cada mensagem e o que fazer a seguir.

<span id="backed-up-before-every-update"></span>
<a id="backed-up-before-app-updates"></a>

## Cópias de segurança antes das atualizações da aplicação

Antes de atualizar a aplicação do painel a partir do Home Assistant, o Panel Assistant verifica uma cópia de segurança das definições do painel. No Panel Assistant 1.0.3, são guardadas até cinco cópias de segurança por painel. No Panel Assistant 1.1, as cópias de segurança são conservadas consoante a sua antiguidade. Também são conservados até cinco dos instantâneos mais recentes criados antes de atualizar a aplicação, por painel. Depois de atualizar a aplicação, confirma que o painel voltou a funcionar corretamente.

Antes de uma alteração sobre a qual tenha dúvidas e sempre antes de remover a aplicação ou apagar os seus dados, faça uma cópia de segurança completa. Na interface web do painel, abra **Instalar** (**Install**). Em **Cópia de segurança e restauro** (**Backup & restore**), escolha **Descarregar cópia de segurança** (**Download backup**) e confirme que o ficheiro transferido não está vazio. Com uma frase-passe, é criado um ficheiro cifrado `.hpb`. Se escolher explicitamente uma cópia de segurança sem cifragem, é criado um ficheiro `.zip`. A cópia inclui as definições, o estado persistente do painel e o catálogo de perfis. Se a opção **Com sessão do Home Assistant Companion** (**Include Home Assistant Companion login**) estiver disponível e selecionada, também inclui essa sessão. Ambos os formatos podem conter credenciais, pelo que deve guardar a cópia num local seguro. O painel volta a aprender o catálogo de entidades e a recolher os históricos de proximidade e luz ambiente, que não são restaurados a partir da cópia. Para recuperar a cópia, use **Restauro** (**Restore**) na mesma página, em **Instalar** (**Install**).

<a id="what-panel-assistant-leaves-alone"></a>

## O que o Panel Assistant deixa intacto

O Panel Assistant não volta a gravar o firmware do painel, não lhe dá acesso root e nunca altera o firmware. Em alguns painéis com acesso root, pode fazer uma cópia de segurança do firmware e restaurá-lo manualmente, conforme descrito no guia de [cópia de segurança e restauro do firmware](/pt-pt/hardware/guides/firmware-backup-and-restore/). A página de [atualizações e recuperação](/pt-pt/manage/updates-and-recovery/) explica o que pode recuperar quando algo corre mal.
