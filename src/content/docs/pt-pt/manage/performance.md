---
title: Desempenho
description: Acelere um painel de parede lento filtrando as entidades e descubra o que continua lento.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Se o painel estiver lento, comece por ativar a **Filtragem de entidades**. O Home Assistant passa a enviar para o painel apenas as entidades que a aprendizagem automática identificou como utilizadas pelo painel de controlo. Se preferir medir primeiro o desempenho, consulte [Descobrir o que continua lento](#find-what-is-still-slow).

<a id="1-filter-the-entities"></a>

## 1. Filtrar as entidades

O filtro só funciona com o [renderizador integrado](/pt-pt/manage/built-in-renderer/). Mantenha a outra aplicação de painel de controlo se precisar das notificações push do Companion no Android.

A aprendizagem automática pode não detetar uma entidade de que um cartão personalizado ou um modelo dinâmico precise. Se esse cartão deixar de se atualizar ou aparecer como indisponível, [fixe a respetiva entidade](#if-a-card-stops-updating). Se tiver vários painéis, comece por um de que não dependa.

Selecione **Aceder** na página do dispositivo do painel no Home Assistant e procure o separador **Entidades**. Se não existir, [o Panel Assistant 1.1 gere o filtro](#if-panel-assistant-manages-the-filter).

Se o separador existir, siga estes passos. Se desaparecer a meio do processo, o Panel Assistant 1.1 assumiu a gestão do filtro e pode ignorar os passos restantes.

1. Se o painel usar outra aplicação de painel de controlo, abra **Configurar** e mostre as definições avançadas no cartão **Painel de controlo**. Em **App do painel de controlo**, selecione **Motor de visualização integrado (Panel Assistant)**.
2. No cartão **Motor de visualização integrado** da página **Configurar**, ative a **Filtragem de entidades** e mantenha-a ativa.
3. Abra o separador **Entidades** e selecione **Analisar painel de controlo agora**. Se o botão indicar **A analisar…**, aguarde que a análise termine.
4. Abra todos os separadores do painel de controlo e use os controlos, as janelas sobrepostas e o conteúdo condicional de cada um.
5. Reveja as listas de entidades atuais, sugeridas e desatualizadas ou com demasiadas atualizações. Marque como **Fixada** qualquer entidade de que [um cartão personalizado ou modelo precise](/pt-pt/manage/built-in-renderer/#templates-and-manual-pins) e que não apareça nas listas.
6. Resolva os problemas indicados pelas verificações do filtro de entidades acima das listas. Restrinja o alcance de uma regra abrangente ou dinâmica do painel de controlo ou faça uma escolha explícita e aceite o aviso.
7. Se o botão junto a **Analisar painel de controlo agora** indicar **Aplicar conjunto de políticas** ou **Ativar atualizações automáticas**, selecione-o e confirme. Se indicar **Subscrição atualizada**, o filtro já está em uso.

<a id="if-a-card-stops-updating"></a>

### Se um cartão deixar de se atualizar

Mantenha o filtro ativo. Procure a entidade do cartão no separador **Entidades** e marque-a como **Fixada**. Se o separador não existir, [fixe a entidade no Panel Assistant](#if-panel-assistant-manages-the-filter).

Para voltar a receber todas as entidades, desative a **Filtragem de entidades** na página **Configurar**, se a opção estiver visível, e recarregue o painel de controlo. Se o Panel Assistant 1.1 gerir o filtro, fixe a entidade em falta em vez de desativar o filtro.

Se as listas já não corresponderem ao painel de controlo, [limpe os dados aprendidos](/pt-pt/manage/built-in-renderer/#reset-learned-data). Esta ação também remove todas as fixações.

<a id="if-panel-assistant-manages-the-filter"></a>

### Se o Panel Assistant gerir o filtro

São necessários o Panel Assistant 1.1 e a versão 1.1 da aplicação do painel. O Panel Assistant só assume a gestão do filtro depois de ativar a **Filtragem de entidades**. Nessa altura, o separador **Entidades** e a definição **Filtragem de entidades** desaparecem da interface do próprio painel.

1. Se a página **Configurar** do painel ainda mostrar a **Filtragem de entidades** desativada, ative-a.
2. Abra o **Panel Assistant** na barra lateral do Home Assistant, selecione **Todos os painéis → Filtro de entidades** e escolha o painel de controlo.
3. Se um cartão deixar de se atualizar, fixe aí a respetiva entidade. A alteração aplica-se a todos os painéis que usam esse painel de controlo e pode demorar alguns minutos.

<a id="2-lighten-the-dashboard"></a>

## 2. Simplificar o painel de controlo

- Divida um painel de controlo muito preenchido em vistas dedicadas e remova os cartões de que o painel nunca precisa.
- Prefira cartões integrados a cartões personalizados com animações constantes ou que executem muito JavaScript.
- Teste os cartões de câmaras e de gráficos em separado. Podem ser lentos mesmo com o filtro a funcionar.
- Simplifique qualquer vista que seja muito mais lenta do que as restantes. A opção **Recarregar painel de controlo** na página do dispositivo do painel é uma solução temporária.

<a id="3-slow-down-noisy-entities"></a>

## 3. Reduzir a frequência das atualizações das entidades com demasiada atividade

O filtro não reduz a frequência das atualizações das entidades que o painel de controlo apresenta. Os medidores de potência, os sensores de distância Bluetooth e os modelos que mudam rapidamente podem atualizar-se com muita frequência.

Reduza essa frequência quando a integração o permitir. Use os filtros throttle e delta do ESPHome, os intervalos de comunicação Zigbee, a definição `scan_interval` ou atualizações menos frequentes dos modelos. Antes de fazer mais alterações, verifique se as automatizações e as vistas de histórico continuam a funcionar.

<a id="4-match-the-dashboard-to-the-hardware"></a>

## 4. Adaptar o painel de controlo ao hardware

Os painéis PX30 e RK3566 conseguem executar bem um painel de controlo focado, mas normalmente têm apenas 2 GB de RAM. Evite fluxos de câmara de grande volume, animações complexas e gráficos com históricos muito extensos. As [páginas de hardware](/pt-pt/hardware/) comparam os painéis suportados.

<a id="find-what-is-still-slow"></a>

## Descobrir o que continua lento

Selecione **Aceder** e abra o separador **Painel de controlo** da aplicação do painel. Antes e depois de cada alteração, use a mesma vista do painel de controlo durante períodos semelhantes. Depois, compare os valores.

Assim que o Panel Assistant 1.1 passar a gerir o painel, use sempre **Aceder**. No endereço do próprio painel, as três primeiras entradas abaixo só mostram valores em tempo real se a **API REST** estiver ativa.

- **Capacidade de resposta do painel de controlo**: tempo de carregamento, recarregamentos inesperados e latência dos toques, quando o WebView disponibiliza essas medições.
- **Fluxo de estados do Home Assistant**: atualizações por segundo e número de entidades. Também pode mostrar até três das entidades com mais tráfego.
- **Desempenho** e **Processos principais**: CPU, RAM, temperatura e processos mais ativos, consoante os dados disponíveis.
- **Fluxo da câmara**, num painel que disponibilize uma câmara: número de espectadores, débito e taxa de fotogramas.

Se usar uma aplicação de painel de controlo separada, a aplicação do painel não consegue medir a latência dos toques. Só mostra os dados de utilização da CPU pelo renderizador e de renderização do Android com acesso root ou com o auxiliar.

Com o renderizador integrado, quando uma causa se destaca, a linha **Causa provável** em **Capacidade de resposta do painel de controlo** indica essa causa e o grau de confiança.

| O que observa                                                                                                                 | Causa provável                                                       |
| ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Toques com atraso ou deslocamento aos solavancos quando há muitas atualizações por segundo                                    | Um fluxo grande de entidades, por vezes também com cartões exigentes |
| Toques com atraso ou deslocamento aos solavancos quando há poucas atualizações                                                | Cartões exigentes                                                    |
| Uma vista é muito mais lenta do que as outras                                                                                 | Cartões exigentes, câmaras ou gráficos de histórico                  |
| A vista fica em branco ou o renderizador recarrega repetidamente                                                              | Pressão na memória do WebView ou falha do renderizador               |
| As entidades deixam de se atualizar e depois chegam muitas atualizações de uma vez                                            | Interrupção da ligação ou renderizador que não acompanha o fluxo     |
| Um NSPanel Pro com firmware de origem fica lento cerca de dez horas depois de arrancar e o `guard_process.sh` ocupa um núcleo | [A falha do watchdog Zigbee](#nspanel-pro-check-the-zigbee-watchdog) |

Se os valores deixarem de mudar por sobrecarga do painel de controlo, [faça as medições a partir de um computador](/pt-pt/reference/development-environment/#measuring-dashboard-performance-from-a-computer). Se a causa continuar incerta, copie o **Relatório de diagnóstico** (`/diag`) do cartão **Capacidades** para uma comunicação de erro.

<a id="nspanel-pro-check-the-zigbee-watchdog"></a>

## NSPanel Pro: verificar o watchdog Zigbee

As versões antigas do firmware de origem do Sonoff NSPanel Pro podem ter uma falha no script `guard_process.sh` do fabricante. Procure estes sinais num painel sem outra atividade:

- O `guard_process.sh` mantém-se perto dos 100% de um núcleo de CPU. O tamanho do processo cresce muito acima do valor normal de cerca de 9 MB.
- O `zgateway` está ausente ou deixou de recuperar, o que torna o Zigbee indisponível.
- Reiniciar ajuda, mas a carga regressa cerca de dez horas depois.

O script com a falha executa `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` a cada cinco segundos.

Uma [investigação da comunidade](https://github.com/panel-assistant/android/issues/34) confirmou a falha num NSPanel Pro 120 com o firmware de origem 3.8.0.

Outras versões do firmware de 1.x a 3.x podem estar afetadas, mas isso ainda não foi verificado. A comunidade não encontrou a falha ao inspecionar as versões 4.0.12 e 4.6.0 do firmware.

O [sensor de estado do Zigbee](/pt-pt/hardware/panels/sonoff/#zigbee-gateway) do painel avisa se encontrar esta linha exata.

:::caution
Na discussão indicada, a pessoa que comunicou a falha propõe uma solução alternativa que usa root e ADB para alterar o script do fabricante. O projeto não a validou de forma independente. Não a aplique a menos que a linha exata apareça uma única vez nesse script.
:::

Se decidir corrigir o script:

1. Verifique primeiro se tem uma cópia de segurança não vazia. Se a correspondência não for a esperada, pare antes de alterar qualquer coisa.
2. Preserve o proprietário, o grupo, o modo de acesso e os metadados SELinux do ficheiro.
3. Reverta a alteração se o reinício ou a verificação falharem.
4. Volte a pôr `/vendor` em modo só de leitura.
5. Verifique o `zgateway` e a sua disponibilidade no Home Assistant.

Uma atualização do firmware que reescreva `/vendor` elimina a correção. A falha só regressa se o novo firmware ainda contiver essa linha.

<a id="remote-webview-debugging"></a>

## Depuração remota do WebView

Use o cartão **Depuração remota do WebView** apenas para examinar o código-fonte da página. O retransmissor de rede exige acesso root. Com qualquer dos dois tipos de painel de controlo, prima **Parar** no cartão quando terminar.

Se usar uma aplicação de painel de controlo separada, ative primeiro a depuração remota do WebView nessa aplicação e volte a abrir o painel de controlo.

Com o renderizador integrado, o retransmissor precisa de **ADB pela rede**. Enquanto esta opção estiver ativa, qualquer pessoa na sua rede poderá conseguir controlar o painel.

1. Na página **Configurar** do painel, ative **ADB pela rede**, uma definição avançada em **Sistema**.
2. Reinicie o painel.
3. Quando terminar, volte a desativar **ADB pela rede**.
