---
title: Impacto no arranque
description: Quanto tempo o Panel Assistant acrescenta ao arranque do Home Assistant, como se limita esse tempo e como foi medido.
---

O Home Assistant espera que todas as integrações terminem a configuração antes de indicar que arrancou. Esta página mostra, com medições feitas no Panel Assistant 1.1, quanto tempo dessa espera corresponde ao Panel Assistant e como se limita esse tempo.

<a id="what-it-costs"></a>

## Quanto tempo demora

| Painéis | Todos os painéis respondem | Painéis desligados | Painéis que aceitam uma ligação e nunca respondem |
| ------- | -------------------------- | ------------------ | ------------------------------------------------- |
| 1       | 0,3 s                      | 0,1 s              | 2,6 s (11,7 s na versão 1.0)                      |
| 10      | 0,3 s                      | 0,1 s              | 2,6 s (11,7 s na versão 1.0)                      |
| 30      | 0,4 s                      | 0,2 s              | 2,6 s (11,7 s na versão 1.0)                      |

Cada valor é a mediana do tempo total de configuração do Panel Assistant, tal como registado pelo Home Assistant, em três arranques de uma instalação nova. Cerca de 0,14 s correspondem a trabalho partilhado, realizado uma única vez, independentemente do número de painéis. O painel mais lento determina o tempo restante, uma vez que os painéis são configurados em paralelo. Se os painéis responderem, quase todo esse tempo corresponde à resposta do próprio painel. Por isso, acrescentar painéis quase não aumenta o tempo. Com 30 painéis, o tempo foi apenas 0,06 s superior ao de um único painel.

Nas mesmas medições, durante a configuração, o trabalho do próprio Panel Assistant nunca bloqueou o ciclo de eventos do Home Assistant por mais de 0,03 s de cada vez. Assim, as outras integrações que arrancavam ao mesmo tempo puderam prosseguir.

Numa instalação de produção de grande dimensão do Home Assistant, com cerca de 200 integrações e dez painéis, o Home Assistant registou 8,3 s para uma compilação de desenvolvimento do Panel Assistant 1.1 anterior a estas melhorias. Nesse arranque, um dos painéis também estava a reiniciar. Ao longo de 29 reinícios numa semana, o Panel Assistant ultrapassou uma vez o limiar de 10 segundos a partir do qual o Home Assistant emite um aviso.

<a id="how-it-is-kept-down"></a>

## Como se limita o tempo de arranque

- **As primeiras leituras decorrem em paralelo.** Em todos os painéis, a primeira leitura do estado de funcionamento e a primeira leitura do estado das atualizações decorrem em simultâneo. As duas leituras de cada painel também são feitas em paralelo.
- **Um painel que não responde só pode atrasar o arranque até ao limite de espera.** A configuração espera no máximo 2,5 s pela primeira resposta de um painel, cerca do dobro do tempo da primeira resposta mais lenta medida entre o anfitrião do Home Assistant e um painel real. Na versão 1.0, um painel que aceitava a ligação e nunca respondia atrasava o arranque do Home Assistant por 11,7 s. A leitura continua em segundo plano e as entidades do painel são atualizadas assim que este responde.
- **Um painel com ligação ao Home Assistant nunca aparece como indisponível.** Se um painel estabelecer ligação ao Home Assistant enquanto a primeira leitura aguarda resposta, aparece imediatamente como ligado.
- **As verificações de novas versões decorrem em segundo plano.** A procura de novas versões corre fora da configuração.
- **Um teste verifica estes limites.** A bateria de testes do Panel Assistant configura 30 painéis e falha se um painel que nunca responde bloquear a configuração ou se a configuração atingir os 10 segundos a partir dos quais o Home Assistant avisa que está a demorar. O teste cobre tanto os painéis que respondem como os que nunca respondem.

Sempre que o Home Assistant arranca, o Panel Assistant escreve uma linha no registo com o nível informativo. A mensagem inclui o tempo de configuração do próprio Panel Assistant, o número de painéis, o tempo do painel mais lento e quantos painéis não responderam dentro do tempo de espera. Por predefinição, o Home Assistant oculta as mensagens de nível informativo. Para ver esta mensagem, acrescente o seguinte a `configuration.yaml`.

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

<a id="how-it-was-measured"></a>

## Como foi medido

- **Em produção, apenas leituras.** Foram recolhidos os tempos de configuração que o próprio Home Assistant disponibiliza na sua API WebSocket (`integration/setup_info`), o registo do núcleo relativo a 29 reinícios numa semana e os tempos de resposta da API local de cada painel. O tempo de resposta de cada painel foi medido três vezes a partir do anfitrião do Home Assistant.
- **Em desenvolvimento.** Foi usada uma instalação nova do Home Assistant com a mesma versão usada na bateria de testes. Para cada configuração, o Home Assistant arrancou três vezes com 1, 10 ou 30 entradas do Panel Assistant, ligadas a painéis simulados na mesma máquina. Os painéis simulados reproduziam o tempo de resposta medido a partir do anfitrião de produção, recusavam a ligação para simular um painel desligado ou aceitavam a ligação sem nunca responder para simular um painel bloqueado. Uma pequena integração auxiliar registou as fases de configuração do Panel Assistant, os atrasos do ciclo de eventos e todos os pedidos recebidos pelos painéis simulados. Numa execução em modo de depuração, foram registadas todas as chamadas de retorno do ciclo de eventos que demoraram mais de 0,02 s.
- **Importação do código.** Carregar o código do Panel Assistant demora cerca de 0,45 s. A maior parte desse tempo corresponde à biblioteca de transmissão de áudio usada pelas funções de voz. O Home Assistant carrega-a numa thread de trabalho separada do ciclo de eventos. A biblioteca continua a ser carregada durante a configuração. O Home Assistant aceita ligações de painéis antes de terminar o arranque e um painel que se ligue antes de o servidor de voz estar disponível não recebe transmissão de voz nessa ligação.
