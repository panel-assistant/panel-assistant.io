---
title: Segurança da conta do painel e da rede
description: Escolha a conta do Home Assistant que o painel usa e planeie o acesso do painel à rede.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Para dar ao painel acesso aos painéis de controlo sem acesso às definições do Home Assistant, inicie sessão no painel com um utilizador sem privilégios de administrador. Se necessário, [crie primeiro esse utilizador](https://www.home-assistant.io/docs/configuration/user-configuration/). Ocultar um elemento da barra lateral não restringe o acesso a esse elemento.

<a id="change-the-panels-sign-in"></a>

## Alterar a conta usada pelo painel

1. No Home Assistant, abra o **Panel Assistant**, selecione o painel e abra o separador **Configurar**.
2. Em **Ligação ao Home Assistant**, escolha **Voltar a ligar** e **Copiar ligação**.
3. Abra a ligação numa janela privada do navegador.
4. Inicie sessão com a conta de utilizador existente do Home Assistant que quer usar no painel. Deixe o navegador regressar ao painel.
5. Se em **Definições → Sistema → Reparações** aparecer **Confirmar o utilizador do Home Assistant para &lt;painel&gt;**, escolha **Rever e confirmar**. Só envie a confirmação se o utilizador indicado for o que escolheu.

Se o navegador não conseguir aceder ao painel, ligue-se à rede do painel. Se o painel não estiver ligado ao Home Assistant, inicie sessão no próprio ecrã do painel. Abra **Configurar** e depois **Ligação ao Home Assistant**.

<a id="which-account-a-new-panel-uses"></a>

## Que conta usa um painel novo?

Um painel novo começa normalmente por usar a conta do Home Assistant com sessão iniciada no computador e as respetivas permissões. Nas instalações por USB e nos painéis que usam HTTP, a sessão mantém-se iniciada com a conta usada na configuração. Os painéis existentes mantêm a conta atual até a alterar.

Um painel novo pode passar a usar a conta partilhada do Panel Assistant, de uso exclusivo na rede local e sem privilégios de administrador, se todas as condições seguintes se verificarem:

- faz a instalação pela rede com o Panel Assistant 1.1 e uma aplicação do painel compatível;
- usa uma conta de administrador do Home Assistant para configurar o painel;
- o painel liga-se ao Home Assistant através de uma ligação HTTPS de confiança.

<a id="give-the-panel-its-own-dashboard"></a>

## Dar ao painel o seu próprio painel de controlo

O Home Assistant guarda um painel de controlo predefinido e um tema para cada utilizador. Se o painel tiver um utilizador próprio, pode alterar estas definições sem afetar o telemóvel.

Com o [renderizador integrado](/pt-pt/manage/built-in-renderer/), também pode definir estas opções para este painel no separador **Configurar**:

- **Painel de controlo inicial**: escolha um painel de controlo ou selecione **Automático** para usar o painel de controlo predefinido do utilizador do painel.
- **Tema do painel de controlo**: escolha **Claro**, **Escuro** ou **Seguir o Home Assistant**. Um tema com um único modo [mantém esse modo](/pt-pt/manage/built-in-renderer/#theming).

<a id="put-the-panel-on-a-separate-network"></a>

## Colocar o painel numa rede separada

O painel pode usar uma VLAN sem acesso à Internet se a firewall continuar a permitir que:

- o painel e o Home Assistant comuniquem entre si;
- um navegador na sua rede aceda ao painel para iniciar sessão;
- o Home Assistant aceda à origem das atualizações.

A referência de segurança indica as [portas que o painel pode abrir](/pt-pt/reference/security/#what-the-panel-opens).

Com este acesso, o Panel Assistant pode enviar atualizações da aplicação do painel e, nos painéis suportados, atualizações do WebView.

O painel precisa de acesso à Internet para descarregar o WebView durante uma primeira instalação pela rede ou quando o Home Assistant [não o consegue fornecer](/pt-pt/hardware/guides/update-the-webview/).

Uma rede separada não reduz os privilégios da conta do painel. A interface web e os controlos habituais do painel pressupõem uma [rede local de confiança](/pt-pt/reference/security/).
