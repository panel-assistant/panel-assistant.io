---
title: Proximidade adaptativa e ativação por aceno
description: Como o painel aprende a interpretar o sensor de proximidade, que dados envia ao Home Assistant e como um gesto ativa o ecrã.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Os sensores de proximidade dos painéis de parede Android não têm uma escala comum útil. Alguns indicam uma distância, outros devolvem apenas dois valores, a polaridade pode estar invertida e as leituras em repouso podem variar entre unidades e versões de firmware. A aplicação do painel usa o modelo calibrado do perfil de sensor ativo ou um modelo guardado através da configuração guiada para interpretar o valor de referência em repouso, a referência de proximidade e a polaridade.

![O passo 3 de 7 da configuração guiada de proximidade pede-lhe que se aproxime do painel como habitualmente, enquanto decorre uma contagem decrescente](/screenshots/proximity-setup-screen-480.gif)

<a id="guided-setup"></a>

## Configuração guiada

Abra **Configurar** e depois **Presença e ativação do ecrã** para ver se o perfil de sensor ativo tem um modelo utilizável. Se a opção estiver disponível, selecione aí **Configurar a proximidade no painel** e siga as instruções no ecrã do painel. A configuração mede o sinal sem obstáculos e os movimentos intencionais da mão. Reveja o resultado e guarde-o no painel.

**Repor valores predefinidos do perfil** substitui a calibração guardada pelas predefinições do perfil de sensor, quando disponíveis. Um sensor sem um modelo utilizável precisa da configuração guiada para poder ativar o ecrã por proximidade. A ativação por toque continua disponível nos painéis com um mecanismo validado para esse fim.

<a id="home-assistant-entities"></a>

## Entidades do Home Assistant

Quando o modelo aprendido é fiável e o perfil de hardware ativo disponibiliza uma fonte de proximidade utilizável, o dispositivo do painel no Home Assistant recebe:

- `binary_sensor.<panel>_proximity`, que indica a presença perto ou longe segundo o modelo aprendido.
- `sensor.<panel>_proximity_level`, um valor normalizado entre 0 (longe) e 100 (perto) na mesma escala para todos os painéis.

Ambas as entidades ficam indisponíveis enquanto os dados forem insuficientes ou o sensor não estiver a funcionar corretamente. O painel só comunica valores de um modelo que considera fiável. Um sensor que só devolva dois valores pode ainda indicar presença e detetar gestos de ativação. O nível de proximidade só é comunicado se o sinal permitir calculá-lo.

<a id="wake-on-wave"></a>

## Ativação por aceno

A opção **Ativar por aceno** usa o padrão de aproximação ou de movimento da mão validado pelo perfil do sensor ou pela configuração guiada. Um padrão de aproximação com uma só mão ativa o ecrã quando a mão se aproxima. Um padrão de dois acenos verifica os dois movimentos antes de ativar o ecrã. A configuração e as breves oscilações do sinal em repouso não geram pedidos de ativação.

É necessária uma fonte de proximidade em funcionamento e um modelo aprendido pronto a utilizar. A fonte pode ser um sensor Android normal ou uma via escolhida pelo perfil de hardware. A interface web e os diagnósticos do painel mostram a via em uso e se está pronta. A mera declaração de um sensor no perfil não o torna disponível.

## Suspensão do ecrã

Com **Suspensão automática** ativa, o painel desliga o ecrã quando não está ninguém por perto. **Presença** determina como o painel verifica se há alguém. **Automática** aprende a interpretar o sensor de proximidade a partir dos toques no ecrã, **Dispositivo do Home Assistant** usa os dispositivos de presença na área do painel, **Manual** usa as leituras da configuração guiada e **Híbrida** parte dessas leituras e continua a aprender. Tocar no ecrã conta sempre como presença. Quando a presença está **Desativada** ou não existe um dispositivo utilizável no modo **Dispositivo do Home Assistant**, o ecrã desliga-se após o **Tempo de inatividade tátil** sem toques (30 segundos por predefinição).

No Panel Assistant 1.1, com a aplicação do painel 1.1, **As luzes da divisão contam como presença** (desativada por predefinição) considera que há alguém se uma das luzes incluídas estiver acesa, em qualquer modo de presença. São tidas em conta as luzes da área do painel ou as que escolher. Quando uma dessas luzes se acende, o ecrã liga-se. Quando todas estão apagadas e nenhuma outra fonte deteta alguém, o ecrã desliga-se assim que tiver passado o tempo de inatividade desde o último toque. A opção só tem efeito com a suspensão automática ativa. No Panel Assistant 1.1, o **Tempo de inatividade tátil** também aparece como entidade numérica no dispositivo do painel no Home Assistant e é criado desativado.
