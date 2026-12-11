---
title: Brilho adaptativo
description: O painel aprende a iluminação da divisão e ajusta o brilho do próprio ecrã sem precisar de uma automação do Home Assistant.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

O brilho adaptativo é uma função opcional do painel que aprende o padrão habitual de luz ambiente e ajusta o ecrã sem precisar de uma automação do Home Assistant. Está desativado por predefinição. Tanto o controlo manual como o controlo pelo Home Assistant continuam disponíveis, esteja a função ativa ou não.

![O separador Configurar da interface web do painel, com o cartão Ecrã a mostrar a fonte de luz ambiente, o brilho automático, o nível mínimo, a sensibilidade e o gráfico diário de aprendizagem da luz ambiente](/screenshots/ui-configure-dark.png)

<a id="choose-the-light-source"></a>

## Escolher a fonte de luz

Abra **Configurar**, depois **Ecrã**, e escolha a **Fonte de luz ambiente**:

- Deixe o campo em branco para utilizar o sensor de luz do painel, se tanto o perfil de hardware ativo como a verificação de capacidades do painel em funcionamento o disponibilizarem.
- Selecione uma entidade de iluminância do Home Assistant se o painel não tiver um sensor adequado ou se um sensor noutro ponto da divisão refletir melhor a luz que as pessoas veem.

Para uma fonte do Home Assistant, o painel subscreve apenas essa entidade, sem receber o fluxo completo de estados. Se nenhuma das fontes estiver disponível, a aplicação do painel mantém o controlo adaptativo indisponível e não tenta estimar a luz pela hora do dia.

Quando a fonte é uma entidade de iluminância do Home Assistant, o painel pode usar até sete dias do histórico dessa entidade para iniciar a aprendizagem. Assim, o brilho automático tem um ponto de partida sem ter de esperar por novas leituras. Para tal, a entidade tem de estar a ser registada e o serviço de histórico do Home Assistant tem de estar disponível. Se não receber histórico utilizável, o painel começa a aprender a partir das novas leituras.

<a id="turn-it-on-and-tune-it"></a>

## Ativar e ajustar

Ative o **Brilho automático** no mesmo cartão Ecrã. O controlador guarda até sete dias de histórico de luz ambiente no painel e aprende o padrão habitual para cada hora do dia. Um aumento breve acima desse padrão, como quando se acende uma luz na divisão, pode elevar o nível proposto acima do valor de referência.

O **Nível mínimo** define o valor mais baixo que o controlo automático propõe e reajusta o intervalo aprendido entre o **Nível mínimo** e o **Nível máximo**. Pode variar entre 4% e 99%. O limite de 4% corresponde ao mínimo da própria retroiluminação, que nunca se apaga. Abaixo desse valor, o controlo mudaria sem efeito no ecrã. O mínimo não se aplica ao brilho manual, que pode ser definido abaixo desse valor.

O **Nível máximo** limita o brilho automático a um valor entre 5% e 100%, acima do mínimo escolhido. Não limita o brilho manual.

A **Sensibilidade** determina quanto da diferença em relação ao padrão aprendido se aplica ao ecrã, depois de o controlador concluir que a diferença é real. A 0%, ignora a diferença e usa apenas o padrão aprendido. Valores mais baixos dão uma resposta mais estável. O valor predefinido de 50% deixa a mesma margem para ajustar em ambos os sentidos. O controlo só reage a um aumento breve de luz depois de este durar tempo suficiente ou de subir com rapidez suficiente. Durante a fase inicial, o brilho segue as leituras de luz suavizadas, independentemente da Sensibilidade. A definição começa a produzir efeito enquanto o modelo continua a aprender.

O gráfico de sete dias mostra o intervalo observado, a referência aprendida e o nível proposto, antes ou durante a utilização do controlo automático. As alterações não guardadas ao Nível mínimo, ao Nível máximo e à Sensibilidade aparecem na pré-visualização sem reescrever o histórico guardado.

O histórico está associado à fonte escolhida e a um contexto aproximado de local e hora, com base na localização e no fuso horário do Home Assistant. Uma alteração significativa da localização, do fuso horário ou da fonte inicia um histórico separado para que o painel não aplique o que aprendeu noutro contexto.

<a id="manual-changes-and-recovery"></a>

## Alterações manuais e reposição

O ajuste manual do brilho regista uma preferência temporária durante quatro horas, para que o controlador não contrarie imediatamente quem fez a alteração. Os ajustes automáticos começam com 20% de influência e recuperam todo o controlo de forma gradual ao longo de quatro horas. Selecione **Retomar o modo totalmente automático** para terminar logo a preferência.

Selecione **Limpar o histórico aprendido** se mudar o painel de sítio, alterar a fonte de luz ou se a última semana já não for representativa da divisão. Após confirmação, esta opção apaga os sete dias de histórico de luz ambiente para a fonte e o contexto atuais e reinicia a aprendizagem. A fonte escolhida e a definição do Brilho automático mantêm-se.

O brilho adaptativo usa a definição normal de brilho do ecrã do Android e dispensa acesso root. A leitura do sensor de luz depende ainda da forma como se acede ao sensor no hardware em questão. O perfil ativo e a verificação de capacidades do painel em funcionamento determinam se o sensor está disponível.

<a id="home-assistant-control"></a>

## Controlo pelo Home Assistant

Nos painéis em que está disponível, `switch.<panel>_auto_brightness` ativa ou desativa o mesmo controlador. O brilho do ecrã continua em `light.<panel>_screen`, pelo que uma alteração de brilho feita no Home Assistant cria a mesma preferência temporária que uma alteração no painel. Use **Retomar o modo totalmente automático** na página Configurar para voltar diretamente ao nível aprendido.
