---
title: O renderizador integrado
description: Como a aplicação do painel apresenta o seu painel de controlo do Home Assistant, recupera de falhas e filtra as entidades que recebe.
---

A aplicação apresenta o painel de controlo do Home Assistant no seu próprio WebView, sem recorrer a outra aplicação de painel de controlo. Assim, consegue voltar rapidamente ao painel de controlo depois de reiniciar. Pode reabrir o último que o Home Assistant verificou para a mesma combinação de servidor, conta e definição de painel de controlo inicial enquanto atualiza a lista em segundo plano. Se o Home Assistant indicar que o painel de controlo foi removido ou que a predefinição da conta mudou, a aplicação passa para a opção atual.

Quando o painel de controlo está a funcionar, a aplicação consegue detetar uma ligação bloqueada, libertar memória acumulada pelo WebView e limitar o impacto de falhas do renderizador. A ligação integrada também permite filtrar as entidades do painel de controlo. O equipamento continua a precisar de uma só aplicação para instalar e atualizar.

O renderizador integrado é a opção recomendada para apresentar o painel de controlo e é a que a configuração guiada escolhe. Também pode usar outra aplicação, por exemplo, se o painel precisar de aceder a mais do que um servidor Home Assistant ou de receber notificações push da aplicação Companion no Android (consulte [Limitações](#limits)). O controlo por voz Assist funciona independentemente da aplicação de painel de controlo em uso. Num painel com microfone, é assegurado pelo [assistente de voz](/pt-pt/manage/voice-assistant/) do próprio painel.

Os nomes dos controlos em português europeu correspondem à aplicação do painel 1.1. Na versão 1.0.7, procure os nomes ingleses indicados entre parênteses.

<a id="startup-and-recovery"></a>

## Arranque e recuperação

O renderizador usa a interface documentada `?external_auth=1` do Home Assistant. Assim, a aplicação consegue saber quando o painel de controlo se ligou. O renderizador:

- Reabre o último painel de controlo verificado após reiniciar a aplicação, enquanto atualiza a lista do Home Assistant em segundo plano. Primeiro, faz uma breve verificação de compatibilidade. O painel de controlo guardado está associado ao servidor Home Assistant, à conta e à configuração do painel de controlo. Se estiver disponível, usa o painel de controlo ou separador escolhido explicitamente.
- Põe o painel de controlo em pausa quando o ecrã se desliga e retoma-o quando o ecrã volta a ligar. Se a página ainda estiver a carregar quando o ecrã se desliga, deixa-a continuar brevemente antes da pausa.
- Recarrega um painel de controlo que abriu mas não chegou a ligar-se. Se as falhas se repetirem, aumenta o intervalo entre tentativas e apresenta **A restabelecer a ligação ao Home Assistant…** (<span lang="en">**Reconnecting to Home Assistant…**</span>) em vez da página de erro do navegador.
- Repete as verificações que admitem nova tentativa, com intervalos cada vez maiores. Se o início de sessão for rejeitado em definitivo, interrompe as tentativas e mostra instruções para iniciar sessão no navegador. Se a versão do Home Assistant não for suportada ou se o WebView for incompatível, indica qual é a atualização necessária e aguarda.
- Liberta memória acumulada com recarregamentos impercetíveis enquanto o ecrã está desligado.
- Limita o impacto das falhas do renderizador e o ritmo das novas tentativas. Uma página que continue a falhar dá lugar ao iniciador de administração, evitando reinícios sucessivos durante a noite.
- Quando o Home Assistant anuncia que vai parar ou fica offline, mostra um aviso nativo no painel. Só o retira depois de verificar que o Home Assistant voltou a funcionar.

Com o gesto predefinido, deslize para baixo a partir da margem superior do ecrã para atualizar a página. Repita rapidamente o gesto para fazer um recarregamento completo. O renderizador também pode voltar ao painel de controlo inicial após um período de inatividade, reproduzir automaticamente fluxos de câmaras e usar HTTPS com uma autoridade de certificação privada instalada pelo utilizador. **Ocultar barras do sistema Android** (<span lang="en">**Hide Android system bars**</span>) permite ocupar o ecrã de uma margem à outra. Deslize a partir de uma margem para voltar a ver as barras. Nos painéis que usam a barra de navegação da aplicação, **Painel de controlo** (<span lang="en">**Dashboard**</span>) traz o renderizador para primeiro plano sem recarregar. **Recarregar** (<span lang="en">**Reload**</span>) é uma ação de recuperação independente.

No Panel Assistant 1.1, com a aplicação do painel 1.1, o cartão **Gestos** em **Todos os painéis → Definições** permite escolher o que cada gesto faz em todos os painéis. Pode configurar o deslize para baixo a partir da margem superior, o deslize da margem esquerda ou direita para dentro, o deslize com dois dedos em qualquer direção, o duplo toque com dois dedos, a pressão prolongada em qualquer canto e o aceno. Entre as ações possíveis estão voltar atrás, passar à vista seguinte ou anterior, abrir um painel de controlo, recarregar, ligar ou desligar o ecrã, ajustar o brilho e iniciar o Assist. Outras ações são executadas no Home Assistant, como ligar ou desligar as luzes da área do painel, executar um script ou automatização ou enviar um evento de gesto. O Panel Assistant usa o nome e a área do painel para executar estas ações, pelo que a mesma opção funciona em todas as divisões. Os gestos que executam uma destas ações também aparecem na entidade de eventos **Gesto** do painel, podendo acionar uma automatização. Por predefinição, só o deslize a partir da margem superior tem uma ação atribuída. Em **Gestos neste painel**, na página Configurar de cada painel, pode escolher uma ação própria para qualquer gesto. Os restantes seguem a definição de **Todos os painéis**. O deslize para cima a partir da margem inferior, os sete toques no canto superior esquerdo e o toque para ligar o ecrã funcionam da mesma forma em todos os painéis.

**Zoom (%)** ajusta a escala do painel de controlo, que é de 100% por predefinição. O renderizador acrescenta a opção **Configuração da aplicação** (<span lang="en">**App settings**</span>) à barra lateral do Home Assistant para abrir a página de configuração do painel. Na primeira utilização, oculta a barra lateral fixa e mantém a ligação ativa durante períodos de inatividade. Pode abrir a barra lateral ou alterar estas predefinições mais tarde. A opção **Ocultar navegação do Home Assistant (nativo)** (<span lang="en">**Hide Home Assistant navigation (native)**</span>) pede à interface do Home Assistant para ocultar a sua navegação enquanto o modo quiosque nativo estiver ativo. Se apenas precisar de mudar o tamanho dos elementos, consulte [Tamanho dos elementos no ecrã](/pt-pt/manage/display-sizing/).

<a id="requirements-and-compatibility"></a>

## Requisitos e compatibilidade

O renderizador integrado precisa de ambos:

- **Home Assistant 2026.4.2 ou posterior**.
- Android System WebView com suporte para o recetor de mensagens WebMessage e para a execução de scripts no início do documento, necessários à interface nativa do Home Assistant.

Na maioria dos casos, basta ter o Android System WebView atualizado. A aplicação verifica essas capacidades do WebView e consulta a versão do Home Assistant antes de carregar o painel de controlo. Se o Home Assistant estiver temporariamente inacessível, pode usar uma versão compatível que já tenha verificado no mesmo endereço.

Se o painel mostrar **É necessário atualizar o Home Assistant** (<span lang="en">**Home Assistant upgrade required**</span>), atualize o Home Assistant e escolha **Tentar novamente** (<span lang="en">**Retry**</span>). É preciso atualizar o servidor para cumprir este requisito.

Se aparecer <span lang="en">**This panel’s web viewer is too old**</span>, siga as instruções para [atualizar o WebView](/pt-pt/hardware/guides/update-the-webview/). Uma atualização da aplicação iniciada no Home Assistant também pode instalar um WebView compatível e verificado se o painel o permitir. Nos restantes painéis, siga o método indicado no guia. Depois de atualizar o WebView, escolha **Tentar novamente**.

O renderizador integrado mantém a mesma ponte isolada quando uma verificação de compatibilidade falha. Se não puder atualizar o próprio Home Assistant, poderá usar outra aplicação de painel de controlo. As aplicações que usam o mesmo WebView do sistema continuam a depender das capacidades desse WebView.

<a id="setting-it-up"></a>

## Configurar o renderizador

Num painel novo ou reposto, selecione **Configurar** (<span lang="en">**Set up**</span>) no próprio painel ou abra a página de configuração num computador ou telemóvel, por exemplo em `http://<panel>:8888/setup` com a porta predefinida. A configuração guiada escolhe o renderizador, inicia sessão no Home Assistant e seleciona a predefinição da conta, um painel de controlo ou um separador específico. Nos painéis com controlos locais de filtragem de entidades, também pergunta se quer usar o filtro antes de carregar o primeiro painel de controlo. A autorização é feita no navegador do administrador, sem ter de introduzir credenciais no painel.

Num painel já configurado, escolha **Aceder** na página do dispositivo no Home Assistant e abra **Configurar** (<span lang="en">**Configure**</span>). Em **Ligação ao Home Assistant** (<span lang="en">**Home Assistant connection**</span>), introduza o URL do Home Assistant e escolha **Iniciar sessão no navegador** (<span lang="en">**Browser sign-in**</span>). Depois selecione **Motor de visualização integrado (Panel Assistant)** (<span lang="en">**Built-in renderer (Panel Assistant)**</span>) em **App do painel de controlo** (<span lang="en">**Dashboard app**</span>).

<a id="dashboard-appearance-and-the-android-lock"></a>

## Aspeto do painel de controlo e bloqueio do Android

As definições avançadas de **Configurar** incluem três controlos independentes.

| Opção                                                                                                                            | Efeito                                                                                                                                                                                                                                                                                                         | Limites                                                                                                                                                                                                             |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ocultar navegação do Home Assistant (nativo)** (desativada por predefinição)                                                   | Depois de o Home Assistant se ligar, pede à sua interface para ocultar a navegação. Só funciona com o renderizador integrado.                                                                                                                                                                                  | O bloqueio do Android, as barras do sistema e o CSS do painel de controlo ficam como estão. Se o Home Assistant rejeitar o pedido ou não o suportar, a apresentação mantém-se.                                      |
| **Ocultar barras do sistema Android** (ativada por predefinição)                                                                 | Oculta as barras de estado e de navegação do Android e passa a ocupar todo o ecrã. Deslize a partir de uma margem para as mostrar. Só funciona com o renderizador integrado.                                                                                                                                   | Continua a ser possível sair da aplicação, e os menus e a navegação próprios do Home Assistant continuam disponíveis.                                                                                               |
| **Bloquear o Android no painel de controlo** (<span lang="en">**Lock Android to dashboard**</span>, desativada por predefinição) | Com acesso root e depuração pela rede disponíveis, oculta as barras do sistema Android. Se alguém abrir outra aplicação ou as aplicações recentes, volta ao painel de controlo selecionado em cerca de três segundos. Dificulta saídas ocasionais da aplicação, mas não impede uma pessoa determinada de sair. | O aspeto do painel de controlo mantém-se. Sem acesso root, o bloqueio não tem efeito. Após reiniciar, há 60 segundos sem bloqueio para recuperação. Terminado esse período, volta a aplicar-se o bloqueio guardado. |

Para simplificar o aspeto, ative **Ocultar navegação do Home Assistant (nativo)** quando já ninguém precisar da navegação do Home Assistant no painel. **Ocultar barras do sistema Android** já está ativa. Ative **Bloquear o Android no painel de controlo** apenas se precisar de desencorajar saídas ocasionais da aplicação. Antes disso, teste as formas de sair, através da página **Configurar**, do interruptor no Home Assistant, de `adb`, de sete toques rápidos no canto superior esquerdo ou do período sem bloqueio após reiniciar.

Com a aplicação do painel e a integração 1.1, **Todos os painéis → Definições → Renderizador integrado** no Panel Assistant define valores partilhados para o tema do painel de controlo, o regresso após inatividade, as barras do sistema Android e a navegação do Home Assistant. Cada painel pode manter um valor próprio para qualquer destas opções e repor o valor partilhado quando quiser. No Panel Assistant 1.1, **Ocultar barras do sistema Android** também aparece como entidade de configuração no dispositivo do painel no Home Assistant e é criada desativada.

<a id="entity-filter"></a>

## Filtro de entidades

:::caution
A aprendizagem automática não consegue verificar todas as dependências de um cartão personalizado ou de um modelo dinâmico. Um conjunto incompleto pode deixar cartões em falta ou desatualizados. Reveja o conjunto aprendido quando alterar um painel de controlo e tenha à mão a forma de desativar o filtro.
:::

O filtro aplica-se apenas ao renderizador integrado. Altera a subscrição que a interface faz no Home Assistant, para que o Home Assistant filtre os estados antes de os serializar e enviar para o painel. As outras aplicações de painel de controlo ficam como estão. Consulte [Desempenho](/pt-pt/manage/performance/) para saber por que razão esta costuma ser a melhoria mais significativa num painel lento.

<a id="automatic-workflow"></a>

### Fluxo automático

Nos painéis que gerem localmente a filtragem de entidades:

1. Na página do dispositivo no Home Assistant, escolha **Aceder**. Abra **Configurar**, depois **Painel de controlo** (<span lang="en">**Dashboard**</span>), selecione **Motor de visualização integrado (Panel Assistant)** e ative **Filtragem de entidades** (<span lang="en">**Entity filtering**</span>).
2. Abra o separador **Entidades** (<span lang="en">**Entities**</span>) e escolha **Analisar painel de controlo** (<span lang="en">**Scan dashboard now**</span>).
3. Abra todos os separadores do painel de controlo e use os controlos, as janelas sobrepostas e o conteúdo condicional para que o painel possa observar as dependências em funcionamento.
4. Reveja as listas de entidades atuais, sugeridas e excluídas. Fixe as entidades usadas indiretamente por cartões personalizados ou modelos e resolva os problemas de filtragem indicados nas verificações acima das tabelas.
5. Quando o conjunto proposto estiver pronto, selecione **Aplicar o conjunto da política** (<span lang="en">**Apply policy set**</span>). Antes de pedir confirmação, o painel mostra as contagens de entidades anterior e nova. Depois recarrega o painel de controlo com a subscrição filtrada.

![O separador Entidades da interface Web do painel mostra o filtro da subscrição e as entidades já subscritas e sugeridas](/screenshots/ui-entities-dark.png)

A página **Entidades** explica por que foi encontrada cada entidade, regista as entidades fixadas ou excluídas manualmente e mantém visíveis as regras abrangentes ou dinâmicas que reconhece até as corrigir ou decidir explicitamente como prosseguir. Também pode haver comportamentos que o painel não reconhece. Teste todos os separadores do painel de controlo depois de ligar o filtro. Se faltar algo, desative **Filtragem de entidades** em **Configurar** e recarregue antes de rever o conjunto proposto.

<a id="when-the-panel-holds-the-dashboard"></a>

### Quando o painel adia a abertura do painel de controlo

Quando a filtragem automática está ligada e o filtro ainda não está pronto, o renderizador integrado pode mostrar um ecrã de espera nativo antes de abrir o painel de controlo. Se a espera continuar após cerca de 90 segundos, o renderizador pode abrir o painel de controlo sem filtro enquanto o verifica em segundo plano. Os requisitos de início de sessão e de compatibilidade do Home Assistant continuam a aplicar-se. Nos painéis com filtragem local, uma análise inicial que não terminou ou falhou é repetida com intervalos cada vez maiores. Se o Home Assistant rejeitar as credenciais do painel, este mostra instruções para iniciar sessão. Se uma análise encontrar uma regra cujo alcance não consegue determinar, como um painel de controlo gerado por uma estratégia ou um seletor sem limites, o painel pode pedir que ignore as regras elegíveis e prossiga, desative a filtragem ou reveja as regras na página **Entidades**. Pode decidir no painel ou em qualquer dispositivo na rede. Na página do dispositivo no Home Assistant, escolha **Aceder** e abra **Entidades**, por exemplo em `http://<panel>:8888/entities` com a porta predefinida. O ecrã de espera também mostra o endereço.

Enquanto a análise aguarda uma decisão, o painel evita analisar repetidamente o catálogo. Primeiro, verifica se o painel de controlo mudou ao fim de cinco minutos. Depois aumenta o intervalo até uma hora. Pode repetir a análise se a configuração do painel de controlo ou a predefinição da conta mudar, quando tomar a decisão ou se as definições do Home Assistant no painel mudarem.

Uma atualização da aplicação pode exigir uma nova análise de um painel de controlo que já usa um filtro. Se a análise encontrar regras que possam ser ignoradas, o painel pode registá-las como ignoradas e retomar a apresentação filtrada, desde que consiga manter todas as entidades do conjunto aceite anteriormente e não reste nenhuma regra impeditiva. As regras ignoradas continuam visíveis na página **Entidades** e podem voltar a ser ativadas aí. Esta recuperação só se aplica a análises exigidas pela atualização. As regras que não podem ser ignoradas, por exemplo quando o painel de controlo é demasiado grande para analisar, ainda podem provocar a espera descrita acima.

<a id="templates-and-manual-pins"></a>

### Modelos e entidades fixadas manualmente

A aplicação do painel não executa os modelos do painel de controlo que são processados pelo servidor Home Assistant. Por isso, não tenta adivinhar que entidades um modelo devolve. Trata de forma diferente as duas formas como um modelo pode usar uma entidade.

As entidades que um modelo apenas **lê**, como um estado verificado numa condição, não exigem ação. O Home Assistant processa o modelo e envia o resultado ao painel por uma subscrição separada, à qual o filtro não se aplica. É normal que essas entidades não apareçam nas listas da página **Entidades**. Acrescentá-las só aumentaria o tamanho da subscrição, sem benefício.

As entidades que um modelo **devolve** tornam-se cartões no painel de controlo. Os cartões leem o estado dessas entidades pela subscrição filtrada, pelo que precisam de estar incluídas nela. O painel não consegue descobri-las sem executar o modelo. Optar por prosseguir apesar de um aviso de descoberta de entidades também não as acrescenta. Essa decisão apenas permite que as atualizações automáticas continuem sem elas.

Para acrescentar uma entidade, escreva parte do nome ou do ID na caixa de pesquisa no topo da página **Entidades**. A pesquisa abrange todo o catálogo do Home Assistant sincronizado com o painel, incluindo entidades que ainda não foram encontradas, e mostra quantas correspondências existem em cada tabela. Marque cada entidade de que precisa como **Fixada** (<span lang="en">**Pinned**</span>). A seleção manual mantém-se após alterações ao painel de controlo e novas análises, até a remover.

<a id="reset-learned-data"></a>

### Limpar dados aprendidos

Use **Limpar dados aprendidos** (<span lang="en">**Reset learned data**</span>) na página **Entidades** quando as observações anteriores do painel de controlo ou as decisões manuais tornarem o conjunto proposto pouco fiável. Após confirmação, a aplicação limpa a lista de entidades associadas ao painel de controlo pela aprendizagem e os dados que sustentam essa associação, as entidades fixadas e excluídas manualmente e as decisões de ignorar verificações de segurança. Mantém o filtro ativo que já funciona e o catálogo do Home Assistant usado para obter os nomes das entidades propostas. Se a aprendizagem estiver ligada, inicia nova análise. A limpeza reconstrói o conjunto proposto sem voltar imediatamente a subscrever todos os estados do Home Assistant.

<a id="theming"></a>

## Tema

**Tema do painel de controlo** (<span lang="en">**Dashboard theme**</span>), em **Configurar → Renderizador integrado** (<span lang="en">**Configure → Built-in renderer**</span>), determina quem escolhe entre claro e escuro.

- **Seguir o Home Assistant** (<span lang="en">**Follow Home Assistant**</span>, valor predefinido) deixa a escolha para o Home Assistant. O painel só fornece um valor inicial. No Android 13 e posterior, acompanha em tempo real a definição do sistema. No Android 10 a 12, usa a definição do sistema quando o painel de controlo carrega. No Android 9 e anterior, usa **Modo escuro** (<span lang="en">**Dark mode**</span>) em **Configurar → Ecrã** (<span lang="en">**Configure → Display**</span>). Um tema escolhido dentro do Home Assistant prevalece sobre esse valor.
- **Ambiente** (<span lang="en">**Ambient**</span>) escolhe o modo claro ou escuro a partir do modelo de luminosidade da divisão usado pelo brilho automático. É preciso ativar o brilho automático. Enquanto não houver medições utilizáveis, segue o Home Assistant. A mudança exige um minuto completo de luz ou escuridão contínua.
- **Escuro** (<span lang="en">**Dark**</span>) e **Claro** (<span lang="en">**Light**</span>) deixam a escolha a cargo do painel. Pode usá-los para manter um aspeto fixo num painel de parede.

Forçar um tema altera o modo claro ou escuro, mantendo o nome do tema escolhido e as cores personalizadas. Voltar a **Seguir o Home Assistant** repõe o modo anterior ou o automático se não estiver definido nenhum modo. O painel nunca guarda o modo forçado na conta do Home Assistant.

Um tema com nome definido no Home Assistant que só disponibilize um modo ainda pode determinar o aspeto. Se o Home Assistant se sobrepuser ao modo pedido pelo painel, o cartão **Diagnóstico em execução** (<span lang="en">**Runtime diagnostics**</span>) da interface Web do painel indica a substituição e o relatório `/diag` inclui na linha `[renderer]` `theme_overridden=true`.

A interface Web do próprio painel é independente destas definições e segue sempre o navegador em que a abre.

<a id="using-a-separate-dashboard-app-instead"></a>

## Usar outra aplicação de painel de controlo

Se o painel precisar de alguma das funcionalidades indicadas em [Limitações](#limits), abra **Configurar** e, em **App do painel de controlo**, selecione a outra aplicação instalada. Guarde a alteração para mudar de aplicação. Evite a opção **auto**, que usa o renderizador integrado sempre que este estiver pronto.

<a id="limits"></a>

## Limitações

- **Um servidor Home Assistant por painel de controlo.** O renderizador integrado não recebe as notificações push da aplicação Companion no Android. Com a aplicação do painel e a integração 1.1, aceita [cartões de notificação do painel](/pt-pt/manage/notifications/), com um sinal sonoro local em painéis compatíveis. Para vários servidores ou notificações push do Companion, use outra aplicação de painel de controlo que os suporte. O controlo por voz Assist é assegurado pelo [assistente de voz](/pt-pt/manage/voice-assistant/) do painel, desde que este tenha microfone, seja qual for a aplicação de painel de controlo ativa.
- **Sem seletor de ficheiros nem reprodução do tipo casting.** O renderizador integrado suporta vídeo do painel de controlo em ecrã inteiro.
- Continua a ser necessário um **WebView do sistema compatível** para apresentar a interface do Home Assistant. Um WebView obsoleto gera um aviso de estado na interface Web. Atualize-o pelo [método indicado para o seu painel](/pt-pt/hardware/guides/update-the-webview/).
- O início de sessão no navegador e a instalação avançada não interativa funcionam sem acesso root.
