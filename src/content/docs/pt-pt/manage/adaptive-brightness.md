---
title: Brilho adaptativo
description: O painel aprende a iluminação da divisão e ajusta o brilho do próprio ecrã sem precisar de uma automação do Home Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

O brilho adaptativo aprende o padrão habitual de luz ambiente à volta do painel e ajusta o brilho do ecrã em conformidade. Está desativado por predefinição.

<a id="turn-it-on"></a>

## Ativar o brilho adaptativo

1. Selecione **Visitar** na página do dispositivo do painel no Home Assistant e abra **Configurar**.
2. Procure o cartão **Ecrã**. Se a **Fonte de luz ambiente** não aparecer, selecione **Avançado** no topo da página.
3. Deixe a **Fonte de luz ambiente** em branco para utilizar o sensor de luz do próprio painel. Se o painel não tiver esse sensor, se este não for adequado ou se outro estiver mais bem posicionado, selecione a entidade de iluminância de outro sensor no Home Assistant.
4. Ative o **Brilho automático**.

Sem uma fonte de luz a funcionar, o brilho adaptativo fica indisponível. Alterar o brilho do ecrã não requer acesso root, mas a possibilidade de ler o sensor de luz do próprio painel pode depender do modelo.

![O separador Configurar da interface web do painel, com o cartão Ecrã a mostrar a fonte de luz ambiente, o brilho automático, o nível mínimo, o nível máximo, a sensibilidade e o gráfico diário de aprendizagem da luz ambiente](/screenshots/ui-configure-dark.png)

O painel aprende o padrão habitual de luz para cada hora do dia com base em até sete dias de leituras. Com uma entidade do Home Assistant, pode começar por usar até sete dias do histórico registado dessa entidade.

<a id="tune-it"></a>

## Ajustar o brilho adaptativo

Estas definições avançadas aparecem assim que ativa o **Brilho automático**. Se não aparecerem, selecione **Avançado** no topo da página.

- O **Nível mínimo** define o valor mais baixo que o controlo automático pode escolher, entre 4% e 99%. Aumente-o se o ecrã ficar demasiado escuro.
- O **Nível máximo** limita o brilho automático a um valor entre 5% e 100%, acima do mínimo escolhido. Reduza-o se o ecrã ficar demasiado claro.
- A **Sensibilidade**, com um valor predefinido de 50%, determina a intensidade com que o ecrã reage a uma alteração duradoura ou brusca da luz habitual. Reduza-a se o brilho do ecrã mudar bruscamente quando acende um candeeiro. A 0%, o brilho segue apenas o padrão aprendido.

Nenhum dos níveis limita o brilho manual. Durante a fase inicial de aprendizagem, o brilho do ecrã segue a luz medida, independentemente da **Sensibilidade**.

O gráfico de sete dias mostra o intervalo observado, o valor de referência aprendido e o nível proposto.

<a id="change-brightness-by-hand"></a>

## Alterar o brilho manualmente

Após uma alteração manual, o controlo automático tem pouca influência no início e recupera gradualmente o controlo total ao longo de quatro horas. Selecione **Retomar o modo totalmente automático** em **Configurar** para voltar de imediato ao controlo automático total.

<a id="start-learning-again"></a>

## Reiniciar a aprendizagem

Depois de mudar o painel de sítio, selecione **Limpar o histórico aprendido**, junto a **Retomar o modo totalmente automático**. Faça o mesmo quando a última semana já não for representativa da iluminação da divisão.

Após a confirmação, o painel apaga os sete dias de histórico de luz ambiente correspondentes à fonte de luz, à localização e ao fuso horário atuais. A fonte de luz e a definição de **Brilho automático** mantêm-se.

Mudar a fonte de luz inicia um histórico separado. O mesmo acontece se a localização ou o fuso horário mudar significativamente no Home Assistant.

<a id="use-it-from-home-assistant"></a>

## Utilizar o brilho adaptativo no Home Assistant

Se estiver disponível no seu painel, `switch.<panel>_auto_brightness` ativa ou desativa o brilho adaptativo. Alterar `light.<panel>_screen` conta como uma alteração manual.
