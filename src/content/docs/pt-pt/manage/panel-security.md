---
title: Segurança da conta do painel e da rede
description: Escolha a conta do Home Assistant que o painel usa e planeie o acesso do painel à rede.
---

<a id="which-home-assistant-account-does-the-panel-use"></a>

## Que conta do Home Assistant usa o painel?

Ao adicionar um painel novo através do Panel Assistant, o início de sessão no navegador começa normalmente com a conta do Home Assistant que já tem sessão iniciada no computador. Essa conta pode carregar painéis de controlo e comunicar com o Home Assistant de acordo com as suas permissões.

Numa primeira instalação pela rede com o Panel Assistant 1.1 e uma aplicação do painel compatível, o painel pode passar a usar a conta partilhada do Panel Assistant, que só pode ser usada na rede local. Para isso, tem de configurar o painel como administrador do Home Assistant e o painel tem de aceder ao Home Assistant por HTTPS de confiança. O Panel Assistant cria este utilizador sem privilégios de administrador quando é preciso. As instalações por USB e os painéis que usam HTTP mantêm a sessão usada na configuração. Os painéis existentes mantêm a sessão atual até decidir alterá-la. Pode usar outro utilizador já existente sem privilégios de administrador se quiser ter acesso aos painéis de controlo sem acesso às definições do Home Assistant.

O Home Assistant também guarda um painel de controlo predefinido e um tema para cada utilizador. O utilizador do painel pode ter um painel de controlo e uma aparência próprios para o painel de parede, sem alterar as suas escolhas no telemóvel ou no computador. O renderizador integrado usa esse painel de controlo predefinido quando **Painel de controlo inicial** (**Home dashboard**) está definido como **Automático** (**Auto**). Um painel de controlo escolhido nas definições do painel tem prioridade. Na opção **Tema do painel de controlo** (**Dashboard theme**), pode escolher **Seguir o Home Assistant** (**Follow Home Assistant**), **Claro** (**Light**) ou **Escuro** (**Dark**) para este painel sem alterar o modo claro ou escuro guardado no perfil do Home Assistant. Um tema do Home Assistant identificado pelo nome e com um único modo continua a usar o seu próprio modo.

Em **Home Assistant → Perfil do utilizador → Geral**, pode definir, para o utilizador do painel, os elementos da barra lateral e a respetiva ordem, o idioma, o fuso horário e os formatos de números, datas e horas. As preferências da barra lateral aplicam-se quando esta está visível. Na primeira execução, o renderizador integrado oculta a barra lateral fixa. Ocultar um elemento da barra lateral não restringe o acesso a esse elemento. Consulte o [guia do perfil de utilizador do Home Assistant](https://www.home-assistant.io/docs/configuration/user-configuration/) para saber mais sobre estas definições da conta.

<a id="change-the-panels-sign-in"></a>

### Alterar a conta usada pelo painel

No Home Assistant, abra o **Panel Assistant**, selecione o painel e abra o separador **Configurar** (**Configure**). Em **Iniciar sessão no navegador** (**Browser sign-in**), escolha **Voltar a ligar** (**Reconnect**) e **Copiar ligação** (**Copy link**). Abra a ligação numa janela privada do navegador, inicie sessão no Home Assistant com a conta existente que quer usar no painel e deixe o navegador regressar ao painel. Uma janela privada ajuda se já tiver sessão iniciada como administrador no navegador habitual. Também pode abrir **Configurar** (**Configure**) diretamente no painel e iniciar sessão no navegador a partir daí. Se o Home Assistant indicar em **Configuração → Reparações** que o utilizador do painel é diferente do esperado, confirme que o novo utilizador indicado é o que escolheu.

Para concluir o início de sessão, o navegador tem de conseguir aceder ao Home Assistant e ao endereço local do painel. O painel também tem de conseguir aceder ao Home Assistant. Se abriu **Configurar** remotamente através do Home Assistant, mas o navegador não consegue aceder ao endereço local do painel, conclua o início de sessão enquanto estiver ligado à rede do painel ou diretamente no próprio painel.

<a id="put-the-panel-on-a-separate-network"></a>

## Colocar o painel numa rede separada

O painel pode usar uma VLAN sem acesso à Internet se a firewall permitir que o painel e o Home Assistant comuniquem entre si e que um navegador na sua rede aceda ao painel quando for preciso iniciar sessão. O painel usa o endereço local do Home Assistant para iniciar sessão e carregar o painel de controlo. O Home Assistant também precisa de aceder ao painel para o gerir e atualizar.

O Panel Assistant pode descarregar uma atualização verificada da aplicação do painel na máquina onde corre o Home Assistant e enviá-la para o painel pela rede local. O Home Assistant continua a precisar de acesso à origem da atualização. Nos painéis suportados, o Panel Assistant também pode descarregar uma atualização verificada do WebView e enviá-la através da ligação autenticada do painel, inclusive durante uma atualização da aplicação do painel. Este método funciona mesmo que o painel não tenha acesso à Internet. Se o Home Assistant não conseguir fornecer o ficheiro do WebView, o painel tenta descarregá-lo diretamente. Numa primeira instalação pela rede, a etapa de instalação gerida do WebView também descarrega o ficheiro diretamente no painel. Estas transferências diretas exigem que o painel tenha acesso à Internet. Tenha também em conta o [método de atualização do WebView](/pt-pt/hardware/guides/update-the-webview/) suportado pelo seu painel.

Separar as redes limita os dispositivos que conseguem aceder à interface web e à API do painel. Isso não reduz os privilégios de uma conta do Home Assistant que já tenha sessão iniciada no painel. Se o painel usar uma conta de administrador, a sessão mantém os privilégios de administrador mesmo numa VLAN isolada. Escolha a conta e as regras da firewall em função do acesso que considera adequado no painel de parede e na rede local.

A interface web e os controlos habituais do painel pressupõem uma rede local de confiança. Consulte a [referência de segurança](/pt-pt/reference/security/) para saber mais sobre o acesso pela rede e o modelo de confiança do painel.
