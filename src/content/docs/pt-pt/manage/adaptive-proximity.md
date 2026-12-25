---
title: Proximidade adaptativa e ativação por aceno
description: Configure o sensor de proximidade do painel, ative o ecrã com um aceno e escolha quando o ecrã se desliga.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Para ativar o ecrã com um aceno, abra **Configurar** na [interface web do painel](/pt-pt/home-assistant/custom-integration/). Abra **Comportamento** e ative **Ativar por aceno**. Esta opção está desativada por predefinição.

É necessário um sensor de proximidade em funcionamento que o painel já tenha aprendido a interpretar. Se a interface web não indicar que o sensor está pronto, execute a configuração guiada.

Alguns painéis ativam o ecrã quando aproxima uma mão. Outros exigem dois acenos. O perfil do sensor ou a configuração guiada determina qual dos gestos usar.

<a id="guided-setup"></a>

## Configuração guiada

1. Abra **Configurar** e depois **Presença e ativação do ecrã**.
2. Se a opção estiver disponível, selecione **Configurar a proximidade no painel**.
3. Siga as instruções no ecrã do próprio painel.
4. Reveja o resultado e guarde-o no painel.

![O passo 3 de 7 da configuração guiada de proximidade pede-lhe que se aproxime do painel como habitualmente, enquanto decorre uma contagem decrescente](/screenshots/proximity-setup-screen-480.gif)

A configuração é opcional quando **Presença** está definida como **Automática** e o sensor indica a distância. Um sensor que só indica se está perto ou longe precisa de configuração, a menos que o perfil tenha valores predefinidos.

**Repor valores predefinidos do perfil** substitui a calibração guardada pelas predefinições do perfil do sensor, quando disponíveis.

<a id="screen-sleep"></a>

## Suspensão do ecrã

Em **Configurar**, procure o cartão **Suspensão automática**. Com **Suspensão automática** ativa, o painel desliga o ecrã quando não está ninguém por perto. **Presença** determina como o painel verifica se há alguém:

- **Automática** aprende a interpretar um sensor de distância a partir dos toques no ecrã. Os outros sensores usam as predefinições do perfil ou a configuração guiada.
- **Dispositivo do Home Assistant** usa os dispositivos de presença na área do painel.
- **Manual** usa as leituras da configuração guiada.
- **Híbrida** parte dessas leituras e continua a aprender.

Quando usa um sensor de presença, o painel espera pelo menos 10 minutos após a última deteção de presença ou o último toque. Pode aprender a esperar mais tempo, até uma hora.

Quando a presença está **Desativada** ou não existe um dispositivo utilizável no modo **Dispositivo do Home Assistant**, o ecrã desliga-se após o **Tempo de inatividade tátil**. Por predefinição, são 30 segundos sem toques.

<a id="room-lights"></a>

### Luzes da divisão

A opção **As luzes da divisão contam como presença** requer o Panel Assistant 1.1 e a versão 1.1 da aplicação do painel. Está desativada por predefinição. Funciona em todos os modos de presença, mas apenas com a suspensão automática ativa.

São tidas em conta as luzes da área do painel ou as que escolher. Quando uma dessas luzes se acende, o ecrã liga-se. Se uma luz ficar acesa, o painel considera que está alguém na divisão.

Quando todas as luzes estão apagadas e não é detetada a presença de ninguém, o ecrã desliga-se assim que termina o tempo de espera indicado acima.

<a id="home-assistant-entities"></a>

## Entidades do Home Assistant

Se o sensor de proximidade estiver a funcionar e o painel já tiver aprendido a interpretá-lo, o painel adiciona as seguintes entidades:

- `binary_sensor.<panel>_proximity`: perto ou longe.
- `sensor.<panel>_proximity_level`: de 0 (longe) a 100 (perto). Um sensor que só indica se está perto ou longe devolve apenas 0 ou 100.

Enquanto o painel estiver ligado ao Home Assistant, ambas as entidades mostram o estado **Desconhecido** quando os dados são insuficientes ou o sensor não está a funcionar corretamente.

O Panel Assistant 1.1 também adiciona a entidade numérica Tempo de inatividade tátil, que é criada desativada.
