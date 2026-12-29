---
title: O renderizador integrado
description: Configure o renderizador da aplicação do painel, filtre as entidades do painel de controlo e saiba como recuperar de falhas.
sourceCommit: 66b4ebf9ce957be3eed6b683657d90175f0bbaff
---

A própria aplicação do painel apresenta o painel de controlo do Home Assistant, pelo que não precisa de outra aplicação de painel de controlo. A configuração guiada escolhe este renderizador integrado por si.

<a id="setting-it-up"></a>

## Configurar o renderizador

Num painel novo ou reposto:

1. Selecione **Configurar** no painel ou abra a página de configuração num computador portátil ou telemóvel. Com a porta predefinida, o endereço é `http://<panel>:8888/setup`.
2. Inicie sessão no Home Assistant no ecrã do painel ou no navegador do computador portátil ou telemóvel.
3. Escolha a predefinição da conta, um painel de controlo ou um separador específico do painel de controlo.
4. Se a configuração perguntar pela filtragem de entidades, escolha se quer usar o [filtro de entidades](#entity-filter).

Num painel já configurado:

1. Selecione **Aceder** na página do dispositivo do painel no Home Assistant e abra **Configurar**.
2. Em **Ligação ao Home Assistant**, introduza o URL do Home Assistant e escolha **Iniciar sessão no navegador**. Esta opção funciona sem acesso root.
3. Mostre as definições avançadas no cartão **Painel de controlo**.
4. Em **App do painel de controlo**, selecione **Renderizador integrado (Panel Assistant)**.

Se o painel de controlo não tiver o tamanho certo, altere **Zoom (%)**, uma definição avançada com o valor inicial de 100%, ou consulte [Tamanho dos elementos no ecrã](/pt-pt/manage/display-sizing/).

Para voltar ao **Painel de controlo inicial** quando ninguém toca no painel, defina **Regresso ao início após inatividade (min)** no cartão **Renderizador integrado**. O valor `0` desativa esta função. A opção **Painel de controlo inicial**, no cartão **Painel de controlo**, determina para onde regressa.

<a id="show-a-page-you-built-yourself"></a>

## Mostrar uma página criada por si

O painel pode mostrar uma página Web criada por si num painel de controlo normal do Home Assistant. Basta usar o cartão **Página Web** do próprio Home Assistant, sem instalar mais nada.

1. Coloque a página na pasta `www` da configuração do Home Assistant, por exemplo, como `www/hallway.html`. Se tiver de criar a pasta, reinicie o Home Assistant.
2. No Home Assistant, adicione uma vista a um painel de controlo e defina o **Esquema** como **Painel (cartão único)**.
3. Adicione à vista um cartão **Página Web** com o endereço `/local/hallway.html`.
4. Na página Configurar do painel, selecione esse painel de controlo em **Painel de controlo inicial**. Se necessário, indique a respetiva vista através da opção de caminho personalizado.

A página ocupa todo o painel de controlo abaixo da barra superior do Home Assistant e as [notificações do painel](/pt-pt/manage/notifications/) continuam a aparecer sobre a página.

Qualquer pessoa com acesso ao seu Home Assistant pode abrir ficheiros em `www` sem iniciar sessão, por isso não inclua palavras-passe nem tokens de acesso na página. Se a página consultar entidades do Home Assistant através do painel de controlo e o [filtro de entidades](#entity-filter) estiver ativo, fixe essas entidades.

<a id="entity-filter"></a>

## Filtro de entidades

Com o filtro, o Home Assistant envia ao painel apenas as entidades que o painel de controlo usa. Esta costuma ser a [melhoria mais significativa num painel lento](/pt-pt/manage/performance/). O filtro só funciona com o renderizador integrado.

O filtro pode deixar de fora entidades necessárias a cartões personalizados ou modelos, o que pode deixar cartões em falta ou desatualizados. Para voltar a receber todas as entidades, desative **Filtragem de entidades** na página Configurar, se a opção estiver disponível, e recarregue o painel de controlo. Se o Panel Assistant 1.1 gerir o filtro, fixe antes a entidade em falta.

<a id="automatic-workflow"></a>

### Fluxo automático

1. Selecione **Aceder** na página do dispositivo do painel e abra **Configurar**. No cartão **Renderizador integrado**, ative **Filtragem de entidades**. Se a opção não aparecer, siga os passos abaixo para o Panel Assistant 1.1.
2. Abra o separador **Entidades** e selecione **Analisar painel de controlo agora**. Se o separador não existir, siga os mesmos passos para a versão 1.1.
3. Abra todos os separadores do painel de controlo e use os controlos, as janelas sobrepostas e o conteúdo condicional de cada um.
4. Reveja as listas de entidades atuais, sugeridas e desatualizadas ou com demasiadas atualizações. Resolva os problemas indicados nas verificações do filtro de entidades acima das tabelas.
5. Procure cada entidade que os cartões personalizados ou modelos usam indiretamente e marque-a como **Fixada**.
6. Se o botão junto a **Analisar painel de controlo agora** indicar **Ativar atualizações automáticas** ou **Aplicar conjunto de políticas**, selecione-o e confirme. **Subscrição atualizada** significa que o filtro já está em uso.
7. Teste todos os separadores do painel de controlo e fixe a entidade de cada elemento em falta. Volte a rever as listas sempre que alterar o painel de controlo.

![O separador Entidades da interface Web do painel mostra o filtro da subscrição de entidades, as entidades já subscritas e as entidades sugeridas](/screenshots/ui-entities-dark.png)

Com o Panel Assistant 1.1 e a aplicação do painel 1.1, o Panel Assistant pode assumir a gestão do filtro assim que ativar **Filtragem de entidades**. Nesse caso, o separador **Entidades** e a definição **Filtragem de entidades** deixam de aparecer.

Abra **Panel Assistant** na barra lateral, depois **Todos os painéis → Filtro de entidades** e escolha o painel de controlo. Se um cartão desaparecer ou deixar de se atualizar, [fixe aí a respetiva entidade](/pt-pt/manage/performance/#if-panel-assistant-manages-the-filter).

<a id="templates-and-manual-pins"></a>

### Modelos e entidades fixadas manualmente

Fixe todas as entidades que um modelo devolve como cartões. O painel não consegue detetá-las por si só e prosseguir após uma verificação do filtro de entidades não as acrescenta. Não precisa de fixar as entidades que um modelo apenas lê.

<a id="when-the-panel-holds-the-dashboard"></a>

### Quando o painel adia a abertura do painel de controlo

O painel pode mostrar um ecrã de espera enquanto o filtro não estiver pronto. Após cerca de 90 segundos, pode abrir o painel de controlo sem filtro e continuar a verificar o filtro em segundo plano.

O painel pode pedir-lhe que tome uma decisão. Pode ignorar as regras elegíveis e prosseguir, desativar a filtragem ou rever as regras. Para as rever, selecione **Abrir definições de entidades** ou abra `http://<panel>:8888/entities` noutro dispositivo.

Pode voltar a ativar as regras ignoradas na página Entidades. Após uma atualização da aplicação do painel, o próprio painel pode ignorar algumas regras.

<a id="reset-learned-data"></a>

### Limpar dados aprendidos

Se as sugestões induzirem em erro, use **Limpar dados aprendidos** na página Entidades. Esta opção limpa as entidades fixadas e excluídas manualmente, as decisões de ignorar verificações de segurança e tudo o que o painel aprendeu sobre o painel de controlo. O filtro ativo mantém-se.

<a id="startup-and-recovery"></a>

## Arranque e recuperação

Deslize para baixo a partir da margem superior do ecrã para recarregar o painel de controlo. Na versão 1.0 da aplicação do painel, faça o gesto duas vezes seguidas, rapidamente, para um recarregamento completo.

| O que vê                                                                                                         | O que fazer                                                                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A restabelecer a ligação ao Home Assistant…** ou um aviso de que o Home Assistant está a parar ou está offline | Aguarde. O painel continua a tentar estabelecer a ligação.                                                                                                                               |
| Instruções para iniciar sessão                                                                                   | O Home Assistant rejeitou o início de sessão. Siga as instruções.                                                                                                                        |
| **É necessário atualizar o Home Assistant**                                                                      | Atualize o Home Assistant para a versão 2026.4.2 ou posterior e selecione **Tentar novamente**.                                                                                          |
| **O visualizador Web deste painel é demasiado antigo**                                                           | [Atualize o WebView](/pt-pt/hardware/guides/update-the-webview/). Se a mensagem persistir, reinicie o painel. Selecionar apenas **Tentar novamente** não permite detetar o novo WebView. |
| O iniciador de administração em vez do painel de controlo                                                        | A página do painel de controlo falhou repetidamente. Consulte [Resolução de problemas](/pt-pt/manage/troubleshooting/#the-dashboard-is-blank-half-drawn-or-full-of-script-errors).       |

<a id="dashboard-appearance-and-the-android-lock"></a>

## Aspeto do painel de controlo e bloqueio do Android

Estes controlos encontram-se nas definições avançadas da página Configurar:

| Opção da página Configurar                                                     | Efeito                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ocultar navegação do Home Assistant (nativa)** (desativada por predefinição) | Pede ao Home Assistant para ocultar a navegação. Só funciona com o renderizador integrado. Não bloqueia o Android.                                                                                                                                                                                                                                                                 |
| **Ocultar barras do sistema Android** (ativada por predefinição)               | Oculta as barras de estado e de navegação do Android. Deslize a partir de uma margem para as mostrar. Só funciona com o renderizador integrado. Não impede que alguém saia da aplicação.                                                                                                                                                                                           |
| **Bloquear o Android no painel de controlo** (desativada por predefinição)     | Oculta as barras do sistema Android e volta ao painel de controlo em cerca de três segundos se alguém abrir outra aplicação ou as aplicações recentes. Requer [acesso root e depuração pela rede](/pt-pt/hardware/guides/root-access/) e não tem efeito sem acesso root. Desencoraja o uso ocasional de outras aplicações, mas não oferece proteção contra uma pessoa determinada. |

Ative **Ocultar navegação do Home Assistant (nativa)** apenas quando já ninguém precisar dessa navegação no painel.

Antes de ativar **Bloquear o Android no painel de controlo**, teste as formas de sair:

- a página Configurar;
- o interruptor **Bloqueio do Android no painel de controlo** no dispositivo do painel no Home Assistant, que é criado desativado, pelo que deve ativá-lo primeiro;
- `adb`;
- sete toques rápidos no canto superior esquerdo, que desativam o bloqueio;
- o período de 60 segundos sem bloqueio após reiniciar, antes de o bloqueio voltar a aplicar-se.

Com a versão 1.1 da aplicação do painel e da integração, **Todos os painéis → Definições → Renderizador integrado** permite definir valores partilhados para o tema do painel de controlo, o regresso após inatividade, as barras do sistema Android e a navegação do Home Assistant. Cada painel pode manter um valor próprio.

<a id="gestures"></a>

## Gestos

No Panel Assistant 1.1, com a aplicação do painel 1.1, use o cartão **Gestos** em **Todos os painéis → Definições**. Este cartão permite escolher o que cada gesto faz em todos os painéis. Para alterar um só painel, use **Definir para este painel** no cartão **Gestos** da respetiva página Configurar.

Por predefinição, só o deslize a partir da margem superior tem uma ação atribuída. Pode configurar:

- um deslize para baixo a partir da margem superior ou para dentro a partir da margem esquerda ou direita;
- um deslize com dois dedos em qualquer direção ou um duplo toque com dois dedos;
- uma pressão prolongada em qualquer canto;
- um aceno.

Um gesto pode mudar a vista do painel de controlo, abrir ou recarregar um painel de controlo, controlar o ecrã ou o brilho ou iniciar o Assist. Também pode ligar ou desligar as luzes da área do painel, executar um script ou uma automatização do Home Assistant ou enviar um evento de gesto.

Não é possível alterar o deslize para cima a partir da margem inferior, os sete toques no canto superior esquerdo nem o toque para ligar o ecrã.

<a id="theming"></a>

## Tema

Defina o **Tema do painel de controlo** na página Configurar, em **Renderizador integrado**:

- **Seguir o Home Assistant** (opção predefinida) deixa o Home Assistant escolher entre o modo claro e o escuro.
- **Ambiente** acompanha a luminosidade da divisão e requer o brilho automático ativo. A mudança exige um minuto completo de luz ou escuridão contínua.
- **Escuro** e **Claro** mantêm o aspeto fixo.

Com **Seguir o Home Assistant**, o modo inicial depende da versão do Android:

- **Android 13 e posterior:** acompanha em tempo real a definição do sistema.
- **Android 10 a 12:** usa a definição do sistema quando o painel de controlo carrega.
- **Android 9 e anterior:** segue o interruptor **Modo escuro** na página Configurar, em **Ecrã**.

O Home Assistant pode ainda sobrepor-se à escolha do painel, por exemplo, com um tema que só tenha um modo.

<a id="limits"></a>

## Limitações

- Requer o **Home Assistant 2026.4.2 ou posterior**.
- Requer o [Android System WebView atualizado](/pt-pt/hardware/guides/update-the-webview/) com suporte para o recetor de mensagens WebMessage e para a execução de scripts no início do documento.
- Apresenta um servidor Home Assistant por painel de controlo.
- Não recebe as notificações push da aplicação Companion no Android. Com a versão 1.1 da aplicação do painel e da integração, suporta [cartões de notificação do painel](/pt-pt/manage/notifications/).
- Não tem seletor de ficheiros nem reprodução do tipo casting. A reprodução de vídeo do painel de controlo em ecrã inteiro funciona.
- O HTTPS com uma autoridade de certificação privada funciona assim que instalar essa autoridade no painel.

O [controlo por voz Assist](/pt-pt/manage/voice-assistant/) funciona com qualquer aplicação de painel de controlo num painel com microfone.

<a id="using-a-separate-dashboard-app-instead"></a>

## Usar outra aplicação de painel de controlo

Use outra aplicação se precisar de vários servidores Home Assistant ou de notificações push da aplicação Companion.

1. Abra a página Configurar e mostre as definições avançadas no cartão **Painel de controlo**.
2. Em **App do painel de controlo**, selecione a outra aplicação instalada. A alteração tem efeito imediato. Não escolha **Auto**, que usa o renderizador integrado sempre que este estiver pronto.
