---
title: Desempenho
description: Porque pode o mesmo painel de controlo ficar lento num painel de parede e funcionar bem num telemóvel, como medir o desempenho e quais as correções prioritárias.
---

Um painel de parede Android económico pode responder devagar, apresentar falhas de fluidez ao deslocar a página, ficar em branco ou parar de atualizar, mesmo quando o mesmo painel de controlo funciona bem num telemóvel ou computador. Comece por avaliar o volume de trabalho que o Home Assistant envia para o painel. Depois meça o que ainda depende do painel de controlo e do hardware, antes de concluir que precisa de substituir o equipamento.

:::tip
Uma causa frequente é a quantidade de estados e atualizações de entidades do Home Assistant que chegam ao painel de controlo. [A comparação lado a lado](/pt-pt/manage/drag-race/) mostra dois painéis idênticos, filmados em simultâneo, com renderizadores, motores WebView e subscrições de entidades diferentes. Numa instalação grande, um painel pouco potente pode ter de processar milhares de entidades que nunca apresenta. Com o [renderizador integrado](/pt-pt/manage/built-in-renderer/), a primeira correção a experimentar é a filtragem de entidades.
:::

<a id="measure-before-changing-anything"></a>

## Medir antes de alterar

Na página do dispositivo no Home Assistant, **Aceder** normalmente abre o painel na barra lateral do Panel Assistant. Se conseguir aceder diretamente ao painel, também pode abrir a interface Web no endereço configurado, por exemplo em `http://<panel-ip>:8888/` com a porta predefinida. Abra o separador **Painel de controlo** (<span lang="en">**Dashboard**</span>) da aplicação. Para comparar resultados, registe a mesma vista durante períodos semelhantes antes e depois de cada alteração.

Os nomes dos controlos em português europeu correspondem à aplicação do painel e à integração 1.1. Na aplicação do painel 1.0.7, procure os nomes ingleses entre parênteses.

- **Capacidade de resposta** (<span lang="en">**Dashboard responsiveness**</span>): tempo até a interface ficar interativa, recarregamentos inesperados do renderizador e latência dos toques medida. Também mostra a interação mais lenta, discriminada por tempo de entrada, do código que trata o evento e de apresentação, bem como bloqueios da thread principal quando o WebView disponibiliza essas medições.
- **Fluxo de estados do Home Assistant** (<span lang="en">**Home Assistant state stream**</span>): atualizações de estado por segundo, débito de dados JSON sem compressão, contagem de estados recebidos no carregamento inicial e uma estimativa por amostragem do atraso na thread principal. Se a aprendizagem automática tiver recolhido tráfego por entidade, o cartão também mostra até três entidades com maior volume total de dados de estado observado durante aproximadamente a última hora, com a contagem de atualizações no mesmo período.
- **Desempenho** (<span lang="en">**Performance**</span>) e **Processos principais** (<span lang="en">**Top processes**</span>): CPU, RAM, GPU, frequência de relógio, temperatura e processos mais ativos, consoante os dados disponíveis no painel.
- **Fluxo da câmara** (<span lang="en">**Camera stream**</span>), num painel que disponibilize uma câmara: mostra que subscritores mantêm a sessão aberta, o codificador em uso, a taxa de fotogramas pedida e a efetivamente fornecida, bem como o débito fornecido e o limite do codificador. Se a taxa fornecida for muito inferior à pedida, o cartão assinala a diferença sem atribuir uma causa. Pode dever-se ao ritmo de captação numa divisão pouco iluminada, ao processo de codificação ou à disputa pelo hardware de vídeo. O pedido nunca é reduzido sem indicação. Se a sessão não conseguir entregar a taxa pedida, o cartão apresenta o pedido ao lado da taxa transmitida ao codificador. O cartão não indica um valor de CPU porque a codificação por hardware envolve o hardware do codec e o compositor, além da aplicação, e nenhum processo representa sozinho o custo da câmara. Consulte **Desempenho** e **Processos principais** para avaliar a carga total do painel.
- Página **Entidades** (<span lang="en">**Entities**</span>), em painéis com controlos locais de filtragem de entidades: mostra o que o renderizador integrado subscreve atualmente, o que a aprendizagem automática encontrou e as regras do painel de controlo que ainda precisam de uma decisão.
- **Relatório de diagnóstico** (<span lang="en">**Diagnostics dump**</span>, `/diag`): relatório que pode copiar para uma comunicação de erro se a causa continuar incerta.

O renderizador integrado recolhe diretamente estas medições do navegador, sem precisar de acesso root nem de depuração do WebView. Se usar outra aplicação de painel de controlo, a aplicação do painel pode mostrar dados de CPU do renderizador e de desenho pelo Android quando dispõe de root ou do auxiliar, mas não consegue medir a latência real das interações nessa aplicação.

A métrica de eventos de estado na thread principal estima o tempo entre o processamento de uma mensagem relevante do Home Assistant pelo respetivo recetor e uma função agendada para uma tarefa posterior. Pode incluir o observador da aplicação, outros processadores de eventos e microtarefas, bem como a espera por essa função. O débito mede os dados JSON sem compressão nas mensagens WebSocket observadas.

Use o gráfico com as medições alinhadas no tempo para procurar correlações. Picos na latência de interação que coincidam com tráfego intenso e elevada ocupação por eventos de estado apontam para o volume do fluxo de estados. Demoras no código que trata interações, com pouco tráfego, apontam para o JavaScript do painel de controlo. Atrasos na apresentação e fotogramas que demoram a ser renderizados apontam para trabalho de disposição visual, animação, câmara ou multimédia. Recarregamentos repetidos apontam para instabilidade de memória ou do renderizador. Leia as medições em conjunto. Um único valor de CPU não identifica a causa.

A linha **Causa provável** (<span lang="en">**Likely cause**</span>) aplica estas regras com prudência e indica o grau de confiança. Também indica quando os dados não sustentam uma causa predominante.

<a id="comparing-filtered-and-unfiltered-from-outside-the-panel"></a>

### Comparar com e sem filtro a partir de outro dispositivo

Se o painel de controlo sem filtro sobrecarregar o próprio WebView, os valores na página podem deixar de se atualizar. Quem estiver a contribuir e quiser registar uma comparação lado a lado, medida a partir de outro dispositivo, pode usar o script de recolha descrito em [Ambiente de desenvolvimento](/pt-pt/reference/development-environment/#measuring-dashboard-performance-from-a-computer).

<a id="optional-remote-webview-debugging"></a>

### Depuração remota opcional do WebView

Os cartões de desempenho integrados funcionam sem o DevTools. Use **Depuração remota do WebView** (<span lang="en">**Remote WebView debugging**</span>) apenas quando precisar de examinar em detalhe o código-fonte da página.

Para outra aplicação de painel de controlo, primeiro ligue a depuração remota do WebView nessa aplicação e volte a abrir o painel de controlo. O retransmissor só encontra o WebView da aplicação com esta opção ligada. O próprio retransmissor de rede exige acesso root.

<a id="rule-out-the-stock-nspanel-pro-zigbee-watchdog-defect"></a>

### Despistar a falha do watchdog Zigbee no firmware de origem do NSPanel Pro

Algumas versões antigas do firmware de origem do Sonoff NSPanel Pro contêm a atribuição recursiva `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}`, que pode tornar o `guard_process.sh` do fabricante na própria causa do problema de desempenho. Uma [investigação da comunidade](https://github.com/panel-assistant/android/issues/34) confirmou a falha num NSPanel Pro 120 com o firmware de origem 3.8.0. A mesma pessoa relatou-a nos 16 painéis que possuía. O script antepõe a sua pasta ao valor a cada cinco segundos. Ao fim de cerca de dez horas, a cadeia de ambiente ultrapassa o limite do Linux por cadeia para iniciar um programa. Os comandos externos começam a falhar com `E2BIG`, o `sleep` deixa de atrasar o ciclo e o watchdog pode ocupar todo um núcleo de CPU. Também pode deixar de reiniciar um `zgateway` que tenha parado, tornando o Zigbee indisponível. As versões de firmware 1.x a 3.x podem ser afetadas onde exista a mesma linha. Isso ainda não foi verificado de forma independente.

Procure este padrão quando um NSPanel Pro com firmware de origem indicar carga periódica apesar de estar inativo:

- O `guard_process.sh` fica perto dos 100% de um núcleo de CPU e o tamanho do processo cresce muito acima do valor normal de cerca de 9 MB.
- O `zgateway` está ausente ou deixou de recuperar.
- Reiniciar ajuda, mas a carga regressa cerca de dez horas depois.

Reiniciar apenas repõe temporariamente a variável de ambiente que cresce. A discussão acima contém uma solução com root e ADB fornecida pela pessoa que relatou a falha. O projeto não a validou de forma independente. Aplique-a somente se a atribuição recursiva exata aparecer uma única vez no script do fabricante. Antes de qualquer reparação, verifique se tem uma cópia de segurança não vazia e preserve o proprietário, as permissões e os metadados do SELinux. Se encontrar uma correspondência inesperada, pare antes de alterar qualquer coisa. Depois da alteração, reverta-a se o reinício ou a verificação falharem, volte a pôr `/vendor` em modo só de leitura e verifique tanto o `zgateway` como a sua disponibilidade no Home Assistant. Uma atualização que reescreva `/vendor` elimina a correção local. A falha só regressa se o novo firmware ainda contiver a atribuição. A inspeção pela comunidade dos firmwares 4.0.12 e 4.6.0 não encontrou essa linha.

Esta falha é diferente de um `zgateway` estável que fica num ciclo intensivo à espera de um rádio que não responde. O sensor de estado do Zigbee no painel distingue o uso de CPU do watchdog e do gateway, os indícios de associação à rede e o histórico de reinícios. Avisa se encontrar a atribuição recursiva exata, sem editar os scripts do fabricante. Após um período de tolerância de 15 minutos, a aplicação pode tentar conter a falha, desde que esteja configurada para executar o gateway, reconheça a sua configuração e saiba se está associado à rede. Quando o gateway ainda não está associado, cinco amostras consecutivas em que o watchdog ou o gateway ultrapasse 50% de um núcleo desencadeiam a tentativa. Normalmente é recolhida uma amostra por minuto. Num router associado, um uso de CPU continuamente elevado só gera um aviso. Reinícios repetidos do gateway podem desencadear a contenção mesmo quando já está associado à rede. O sensor indica se a contenção teve êxito.

<a id="fixes-in-order-of-impact"></a>

## Correções por ordem de impacto

<a id="1-filter-the-built-in-renderers-entity-subscription"></a>

### 1. Filtrar a subscrição de entidades do renderizador integrado

O frontend do Home Assistant normalmente subscreve o estado de todas as entidades visíveis para o utilizador com sessão iniciada. O painel tem de receber e processar todos esses estados mesmo quando o painel de controlo usa apenas alguns. O renderizador integrado pode acrescentar à subscrição o conjunto de entidades aprendido para o painel de controlo. Assim, o Home Assistant filtra o fluxo antes de o serializar e enviar. O painel mantém a ligação autenticada habitual ao Home Assistant, sem proxy nem servidor adicional.

O filtro de entidades só se aplica ao renderizador integrado. Nos painéis com controlos locais de filtragem, a configuração guiada pergunta se pretende ativar o filtro antes do primeiro carregamento. Num painel já configurado que ainda tenha esses controlos:

1. Abra **Configurar** (<span lang="en">**Configure**</span>) e procure a secção **Painel de controlo**. Em **App do painel de controlo** (<span lang="en">**Dashboard app**</span>), escolha **Motor de visualização integrado (Panel Assistant)** (<span lang="en">**Built-in renderer (Panel Assistant)**</span>) e ative **Filtragem de entidades** (<span lang="en">**Entity filtering**</span>).
2. Abra o separador **Entidades** e escolha **Analisar painel de controlo** (<span lang="en">**Scan dashboard now**</span>).
3. Abra todos os separadores do painel de controlo e use os controlos, as janelas sobrepostas e o conteúdo condicional para permitir a observação das dependências em funcionamento.
4. Reveja as entidades atuais, sugeridas e excluídas. Fixe as entidades de que um cartão personalizado ou modelo precisa indiretamente.
5. Resolva os problemas indicados pelas verificações da filtragem. Se puder, reduza o alcance de uma regra abrangente ou dinâmica. Em alternativa, faça uma escolha explícita e aceite o aviso que o painel apresentar.
6. Aplique o conjunto, deixe o painel de controlo recarregar e compare as mesmas vistas com os cartões de desempenho do separador **Painel de controlo**.

A aprendizagem automática não consegue verificar todas as dependências de um cartão personalizado ou de um modelo dinâmico. Uma entidade em falta pode deixar um cartão desatualizado ou indisponível. Veja primeiro o resultado num painel de que não dependa e mantenha a filtragem desligada até que o conjunto proposto seja fiável. Para regressar à subscrição sem filtro, desative **Filtragem de entidades** e recarregue o painel de controlo.

Se as observações anteriores ou as decisões manuais já não corresponderem ao painel de controlo, use **Limpar dados aprendidos** (<span lang="en">**Reset learned data**</span>) na página **Entidades**. Depois de confirmar, são eliminadas as associações aprendidas, as entidades fixadas, as exclusões e as decisões de ignorar verificações de segurança. O painel mantém o filtro ativo que já funciona e inicia uma nova análise. Esse filtro serve de recurso enquanto o conjunto proposto é reconstruído.

Nas versões de desenvolvimento da integração Panel Assistant 1.1 que disponibilizem **Todos os painéis → Filtro de entidades**, use essa página para rever os resultados do painel de controlo e guardar as escolhas no servidor. Guardar uma escolha aí não a aplica ao filtro ativo de um painel.

<a id="2-lighten-the-dashboard-itself"></a>

### 2. Simplificar o painel de controlo

- Divida um painel de controlo muito preenchido em vistas dedicadas e evite carregar cartões que o painel nunca usa.
- Prefira cartões integrados quando um cartão personalizado estiver sempre a animar, criar uma árvore de documentos grande ou executar JavaScript com frequência.
- Observe o processamento das interações, os fotogramas de animação demorados e os recarregamentos do renderizador. Se uma vista concentrar a maior parte do trabalho, simplifique-a ou use temporariamente o botão de recarregar do painel enquanto procura o cartão mais exigente. Se a entidade nativa de recarregamento estiver disponível no Home Assistant, o respetivo ID pode ser semelhante a `button.<panel>_reload`.
- Teste os cartões de câmaras e de gráficos em separado. A descodificação, as consultas ao histórico e o desenho podem dominar o tempo de processamento mesmo com a filtragem de entidades a funcionar.

<a id="3-reduce-unnecessary-updates-at-the-source"></a>

### 3. Reduzir atualizações desnecessárias na origem

A filtragem protege o painel das entidades que não apresenta, mas não reduz o custo das que usa. Se o painel de controlo mostrar mesmo um contador de energia, um sensor de distância Bluetooth, um modelo que muda rapidamente ou uma entidade de diagnóstico com demasiadas atualizações, reduza a frequência na origem quando a respetiva integração o permitir. Isso também pode aliviar o gravador e a base de dados de toda a instalação do Home Assistant.

Pode usar, por exemplo, os filtros de frequência e de variação do ESPHome, os intervalos de comunicação Zigbee, a definição `scan_interval` das integrações ou atualizações menos frequentes dos modelos. Antes de aplicar a alteração em todo o lado, verifique se uma automatização ou uma vista de histórico não perde utilidade.

<a id="4-match-the-remaining-dashboard-to-the-hardware"></a>

### 4. Adaptar o painel de controlo ao hardware

Os painéis PX30 e RK3566 conseguem executar bem um painel de controlo focado, mas têm um desempenho limitado por thread e normalmente apenas 2 GB de RAM. A filtragem de entidades elimina o trabalho desnecessário com estados. Um fluxo de câmara demasiado grande, uma animação complexa ou um gráfico com um histórico muito extenso continuam a ter um custo. Conceba as vistas para o tamanho lógico do ecrã do painel e teste a vista mais exigente, além do separador inicial. As [páginas de hardware](/pt-pt/hardware/) comparam os painéis suportados.

<a id="checklist"></a>

## Lista de verificação

- [ ] O renderizador satisfaz os requisitos do painel de controlo, incluindo notificações push do Companion no Android, se necessárias.
- [ ] Nos painéis com controlos locais, a filtragem automática de entidades está ligada e o resultado da análise foi revisto e aplicado explicitamente.
- [ ] A aprendizagem incluiu a utilização de todos os separadores, janelas sobrepostas e percursos condicionais.
- [ ] As dependências de cartões personalizados e modelos estão fixadas ou foram incluídas de outra forma.
- [ ] Os resultados das verificações do filtro foram resolvidos de forma deliberada.
- [ ] Foram comparadas as mesmas vistas antes e depois de filtrar, com os cartões de desempenho do separador **Painel de controlo**.
- [ ] Se a própria página bloqueou sem filtro, as duas medições foram recolhidas e verificadas com o script de medição.
- [ ] Os cartões exigentes, fluxos de câmaras e gráficos foram testados separadamente.
- [ ] As entidades necessárias que se atualizam com frequência foram afinadas na origem, quando se justificava.
- [ ] No NSPanel Pro com a pilha Zigbee de origem, o `guard_process.sh` foi verificado.
- [ ] Foi testado o recarregamento e, quando existem controlos locais, também se experimentou desativar o filtro.

<a id="reference"></a>

## Referência

<a id="why-a-large-home-assistant-installation-can-slow-a-panel"></a>

### Porque pode uma instalação grande do Home Assistant tornar o painel lento

O frontend do Home Assistant mantém uma subscrição WebSocket com o estado atual e todas as atualizações posteriores das entidades a que o utilizador tem acesso. Sem limitar o conjunto de entidades, o renderizador recebe muito mais dados do que um painel de controlo de parede simples utiliza. A thread principal do JavaScript tem de analisar as mensagens, atualizar o modelo de estados do frontend e determinar se mudou algo visível.

Os painéis económicos são especialmente sensíveis. O JavaScript, a disposição e o desenho da página dependem muito de uma única thread do renderizador. Ter mais núcleos ajuda noutros trabalhos, mas não elimina esse atraso. Com pouca RAM, a recolha de lixo causa cada vez mais interrupções à medida que aumenta a memória usada pelo WebView.

<a id="common-symptoms"></a>

### Sintomas frequentes

| Sintoma                                                                                                                       | Causa provável                                                                                                          |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Toques com atraso, navegação lenta ou deslocamento aos solavancos                                                             | Trabalho na thread principal do renderizador devido a um fluxo grande de entidades, cartões exigentes ou ambos          |
| Uma vista é muito mais lenta do que as outras                                                                                 | Cartões exigentes, descodificação de vídeo da câmara, dados de histórico ou uma árvore de documentos grande nessa vista |
| A vista inteira fica em branco, mas o resto da interface permanece visível                                                    | Pressão na memória do WebView ou falha do renderizador                                                                  |
| O painel de controlo perde desempenho ao longo de vários dias                                                                 | Aumento ou fragmentação da memória, ou um cartão que acumula trabalho                                                   |
| As entidades deixam de atualizar e depois chegam muitas atualizações de uma vez                                               | Interrupção da ligação WebSocket, nova ligação ou renderizador que não acompanha o fluxo                                |
| Painéis semelhantes comportam-se de forma diferente                                                                           | Diferenças no conteúdo, na subscrição de entidades, na versão do WebView, no tempo desde o arranque ou na temperatura   |
| Um NSPanel Pro com firmware de origem fica lento cerca de dez horas depois de arrancar e o `guard_process.sh` ocupa um núcleo | Atribuição recursiva no watchdog Zigbee do fabricante, que provoca `E2BIG`                                              |

A recolha de lixo pausa periodicamente o JavaScript para recuperar memória não utilizada. Perto do limite de memória, as pausas tornam-se mais longas e frequentes e podem impedir que o renderizador acompanhe o trabalho, mesmo sem falha do processo Android.
