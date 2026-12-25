---
title: Segurança da instalação
description: Saiba como fazer uma cópia de segurança de um painel, o que é guardado antes de uma atualização e o que fazer se uma instalação parar a meio.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Cópias de segurança antes das atualizações da aplicação

Faça sempre uma cópia de segurança completa antes de remover a aplicação ou apagar os seus dados. Faça também uma antes de atualizar a aplicação, pois a cópia de segurança automática pode falhar.

1. No Home Assistant, escolha o painel na barra lateral do Panel Assistant.
2. Abra **Instalar**. Em **Cópia de segurança e restauro**, escolha **Descarregar cópia de segurança**.
3. Defina uma frase-passe para obter um ficheiro cifrado `.hpb`. Se perder a frase-passe, não poderá recuperá-la. Uma cópia de segurança sem cifragem é um ficheiro `.zip`.
4. Confirme que o ficheiro descarregado não está vazio e guarde-o num local seguro. Ambos os formatos podem conter credenciais.

Para restaurar a cópia de segurança, abra **Instalar** e depois **Restaurar**. O resultado aparece no mesmo cartão.

No Panel Assistant 1.1, também pode restaurar uma cópia de segurança automática em **Todos os painéis → Cópias de segurança** na barra lateral.

A cópia de segurança inclui as definições, o estado guardado do painel e o catálogo de perfis. Também inclui os dados de início de sessão no Home Assistant Companion se a opção **Incluir início de sessão no Home Assistant Companion** estiver disponível e selecionada. Após o restauro, o painel volta a aprender o catálogo de entidades e a criar os históricos de proximidade e luz ambiente.

O Panel Assistant tenta fazer uma cópia de segurança das definições antes de cada atualização da aplicação a partir do Home Assistant. Se essa cópia de segurança falhar:

- O **Panel Assistant 1.0** interrompe a atualização. Guarda até cinco cópias de segurança por painel.
- O **Panel Assistant 1.1** interrompe a atualização se o painel continuar ocupado. Na maioria dos outros casos, atualiza a aplicação sem uma nova cópia de segurança e apresenta a notificação **Falha na cópia de segurança antes da atualização**. Conserva as cópias de segurança consoante a sua antiguidade e, por painel, até cinco dos instantâneos mais recentes criados antes das atualizações.

<a id="if-an-install-stops-part-way"></a>

## Se uma instalação parar a meio

Pode voltar a executar a instalação, mas verifique primeiro se há alguma mensagem.

- **Pela rede:** se o Home Assistant apresentar uma mensagem, [procure-a em Resolução de problemas](/pt-pt/manage/troubleshooting/#a-network-install-stopped-partway) e siga os passos indicados. Caso contrário, volte a adicionar o painel com o mesmo endereço. O Home Assistant verifica o painel antes de fazer qualquer alteração.
- **Por USB:** siga as instruções que o instalador apresentar. Se o fechou, volte a abri-lo a partir do Home Assistant no mesmo navegador. O instalador verifica o passo em que houve a interrupção e retoma a instalação.

<a id="if-the-panel-app-is-already-installed"></a>

## Se a aplicação do painel já estiver instalada

- **Pela rede:** o Home Assistant liga o painel sem instalar nada.
- **Por USB:** se o painel tiver exatamente a versão que selecionou, o instalador conclui a configuração. Se tiver outra versão, o instalador volta a ligar o painel sem [atualizar a aplicação](/pt-pt/manage/updates-and-recovery/).

<a id="what-panel-assistant-leaves-alone"></a>

## O que o Panel Assistant deixa intacto

A instalação define a aplicação como ecrã principal do painel e altera algumas definições do Android. Antes de começar, consulte [o que muda durante a configuração](/pt-pt/install/installing-ha-paneld/#on-the-panel).

O Panel Assistant nunca dá acesso root a um painel nem altera o seu firmware. Em alguns painéis com acesso root, pode [fazer uma cópia de segurança do firmware por conta própria](/pt-pt/hardware/guides/firmware-backup-and-restore/).
