---
title: Substituir um painel avariado
description: Substitua um painel de parede que deixou de funcionar e mantenha os IDs das entidades, o histórico e a maioria das automatizações.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

O novo painel pode usar os IDs das entidades do antigo. Assim, os painéis de controlo e a maioria das automatizações continuam a funcionar e mantém o histórico.

:::caution
Ainda não elimine o painel antigo. No Panel Assistant 1.0, ao eliminar o painel, elimina também as respetivas cópias de segurança.
:::

Não tem a certeza de que o painel deixou de funcionar? Experimente primeiro [Recuperar um painel bloqueado](/pt-pt/hardware/guides/rescue-a-stuck-panel/).

<a id="let-the-new-panel-take-over"></a>

## Substituir o painel antigo pelo novo

A partir do Panel Assistant 1.1.0-rc2, um novo painel pode herdar o nome, a área, as entidades, o histórico e as automatizações do painel antigo.

1. Desligue o painel antigo. Se estiver ligado diretamente à rede elétrica, desligue o disjuntor antes de trocar os painéis.
2. Aguarde até que o painel antigo apareça como indisponível no Home Assistant.
3. [Adicione o novo painel](/pt-pt/install/installing-ha-paneld/) pela rede. Em **Este painel vai substituir outro?**, escolha o painel antigo e confirme.
4. Na barra lateral do Panel Assistant, abra **Todos os painéis**, **Cópias de segurança**. No cartão do painel, restaure uma cópia de segurança anterior à troca. O [passo 6](#6-restore-the-settings) indica quando pode ignorar este passo.

Se o Home Assistant não fizer essa pergunta ou se fizer a instalação por USB, siga as secções numeradas abaixo.

<a id="1-write-down-its-details"></a>

## 1. Anote os dados do painel

Na página do dispositivo do painel antigo no Home Assistant, anote:

- o nome, a área e os IDs das entidades que utiliza, que pode consultar nas definições de cada entidade
- as automatizações, os scripts e as cenas que constam dessa página
- as entidades cujo nome alterou, que ocultou ou ativou, os relés apresentados como luz, fechadura ou ventoinha e os auxiliares

Já eliminou o painel? Edite as automatizações, os scripts e os cartões dos painéis de controlo para encontrar os IDs das entidades. Anote os que indicam um dispositivo desconhecido.

<a id="2-save-its-last-backup"></a>

## 2. Guarde a última cópia de segurança

No Panel Assistant 1.1, ignore este passo. As cópias de segurança são mantidas durante 30 dias após eliminar o painel.

Na versão 1.0, copie a pasta `panel_assistant/backups` da pasta de configuração do Home Assistant para o computador. Pode fazê-lo com uma aplicação de partilha de ficheiros disponível em **Definições**, **Aplicações**. Mantenha a cópia em privado, pois contém dados de início de sessão.

Não tem uma cópia de segurança? Pode voltar a escolher as definições manualmente.

<a id="3-delete-the-old-panel"></a>

## 3. Elimine o painel antigo

Aceda a **Definições**, **Dispositivos e serviços**, **Panel Assistant**. Abra o menu de três pontos do painel antigo e escolha **Eliminar**.

<a id="4-add-the-new-panel"></a>

## 4. Adicione o novo painel

Se o painel estiver ligado diretamente à rede elétrica, desligue o disjuntor antes de trocar os painéis. Depois, [adicione o novo painel](/pt-pt/install/installing-ha-paneld/). No assistente de configuração:

- **Nome amigável:** use o nome que consta dos IDs das entidades antigas. Em `sensor.hallway_wall_panel_temperature`, a área é Hallway e o nome é Wall Panel.
- **Área:** escolha a área antiga apenas se esta aparecer antes do nome completo nos IDs antigos. Em `sensor.porch_panel_temperature`, o nome é Porch Panel e não há área. Se os IDs antigos não incluírem a área antes do nome completo, deixe o campo em branco aqui e na janela final do Home Assistant e defina a área após o passo 6.

<a id="5-check-the-entity-ids"></a>

## 5. Verifique os IDs das entidades

Se forem diferentes dos que anotou, abra a página do dispositivo do novo painel:

1. Defina a área se estiver em falta, exceto se o passo 4 indicar que deve deixar o campo em branco.
2. Abra o menu de três pontos e escolha **Recriar IDs das entidades**. Pode ver os novos IDs antes de qualquer alteração.
3. Se assim recuperar mais IDs antigos, escolha **Atualizar**. Caso contrário, escolha **Cancelar**.
4. Altere os IDs que ainda forem diferentes nas definições de cada entidade.

<a id="6-restore-the-settings"></a>

## 6. Restaure as definições

Ignore este passo se o novo painel for de outro modelo e tiver escolhido manualmente o perfil de hardware do painel antigo.

- **1.1:** na barra lateral do Panel Assistant, abra **Todos os painéis**, **Cópias de segurança**. No cartão do novo painel, escolha **Restaurar a partir de outro painel**. Se esta opção ou o painel antigo não aparecer, escolha as definições manualmente.
- **1.0:** selecione o novo painel na barra lateral do Panel Assistant e depois **Instalar**. Em **Cópia de segurança e restauro**, escolha o ficheiro mais recente cuja pré-visualização mostre o painel antigo e depois **Restaurar este pacote agora**.

<a id="7-redo-the-rest"></a>

## 7. Volte a configurar o restante

Ao eliminar o painel antigo, o Home Assistant elimina também:

- os nomes, os ícones e as etiquetas que atribuiu às entidades, bem como a indicação de quais ocultou ou ativou
- a seleção do que o Assist pode usar, pelo que deve verificar se algo privado voltou a ficar exposto
- a configuração dos relés apresentados como luz, fechadura ou ventoinha e alguns auxiliares

As automatizações e os scripts que usam o painel como dispositivo também deixam de funcionar, alguns **sem aviso**. Abra cada um, escolha o novo painel e guarde.
