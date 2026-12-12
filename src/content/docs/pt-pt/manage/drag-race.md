---
title: Corrida lado a lado
description: Dois painéis de parede idênticos, o mesmo painel de controlo e os mesmos toques em simultâneo. Um corre a aplicação Home Assistant Companion no motor Web do firmware. O outro corre o Panel Assistant. Veja as medições, as filmagens e por que razão a latência conta mais do que o cronómetro.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

Em 25 de outubro de 2026, dois Sonoff NSPanel Pro 86 funcionaram lado a lado no mesmo Home Assistant, cada um com uma cópia idêntica do mesmo painel de controlo. Um script toca nos dois ecrãs em simultâneo, página após página, e o cronómetro por baixo de cada painel para quando esse ecrã acaba de responder. O painel da esquerda corre a aplicação Home Assistant Companion no motor Web incluído no seu firmware. O da direita corre o Panel Assistant num WebView compatível com Chromium 138. A seguir, os painéis trocam de funções e a corrida repete-se, para que a velocidade de cada unidade não favoreça nenhum dos lados.

<a id="rendering-about-twice-as-fast"></a>

## Renderização cerca de duas vezes mais rápida

![Filmagem A: o primeiro painel com a aplicação Companion e o segundo com o Panel Assistant, em simultâneo](/screenshots/drag-race-film-a.gif)

Sete toques: três mudanças de página, um regresso à página inicial e três toques num cartão de luz. Três ensaios em cada disposição. Cada filmagem mostra o ensaio mediano e os painéis trocam de funções entre as duas.

|                                              | Aplicação Companion, motor Web do firmware | Panel Assistant, motor Web próprio |
| -------------------------------------------- | ------------------------------------------ | ---------------------------------- |
| Primeira disposição, mediana de três ensaios | 11,7 s                                     | 6,4 s                              |
| Segunda disposição, com os painéis trocados  | 14,3 s                                     | 6,1 s                              |
| Processador usado pelos processos de desenho | 1,3 a 1,5 núcleos                          | 0,4 a 0,6 núcleos                  |
| Taxa de fotogramas da página em repouso      | 5 fotogramas por segundo                   | 59 fotogramas por segundo          |
| Entidades acompanhadas pela página           | 4 118                                      | 54                                 |

Nestes ensaios, a página do Panel Assistant só acompanhava as entidades que apresentava. Na aplicação Companion, recebia mudanças de estado de milhares de entidades. A comparação também mudou o renderizador e o motor WebView. As medições mostram, por isso, a diferença entre as duas configurações no seu conjunto.

![Filmagem B: com os painéis trocados, o segundo corre a aplicação Companion e o primeiro corre o Panel Assistant](/screenshots/drag-race-film-b.gif)

<a id="latency-the-real-killer"></a>

## O impacto da latência

Duplicar a velocidade no cronómetro é uma melhoria modesta. Na parede, o que se nota é o momento em que se carrega num botão e nada acontece.

Carrega no botão e espera que algo mude. Após mais de meio segundo sem reação, parece que falhou o toque e carrega outra vez. Agora chegam os dois toques: a luz acende e apaga-se logo a seguir, ou a página pedida aparece e é substituída pela que o segundo toque pediu. Fez tudo bem e obteve o oposto do que queria. Um painel assim torna-se inutilizável e, ao fim de uma semana, ninguém em casa confia nele.

![Toque repetido: o mesmo toque na mesma luz em ambos os painéis, repetido após um segundo sem reação](/screenshots/drag-race-double-press.gif)

Os mesmos dois painéis, o mesmo cartão de luz, a luz apagada nos dois. Um dedo toca na luz e segue a regra que qualquer pessoa seguiria: se nada mudar ao fim de um segundo, volta a tocar, até três vezes.

|                                              | Aplicação Companion, motor Web do firmware                                                             | Panel Assistant, motor Web próprio |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ---------------------------------- |
| Luz visivelmente acesa após o primeiro toque | 15,2 s, após três toques                                                                               | 0,3 s, após um toque               |
| Os outros dois ensaios                       | 7 s após um toque. No outro ensaio, a página continuava a carregar e três toques não produziram efeito | 0,3 s após um toque, em ambos      |

Quinze segundos é tempo suficiente para desistir do painel e ir embora, só para a luz se acender atrás de si. No ensaio filmado, a configuração com a aplicação Companion respondeu visivelmente depois dos toques repetidos. Na configuração com o Panel Assistant, o primeiro toque produziu uma resposta visível em 0,3 s.

<a id="how-it-was-measured"></a>

## Como foram feitas as medições

- Dois Sonoff NSPanel Pro 86 (Rockchip PX30 de quatro núcleos, ecrãs de 480 por 480) num Home Assistant em produção, com cerca de 4 100 entidades e aproximadamente 20 mudanças de estado por segundo.
- Duas cópias do mesmo painel de controlo, idênticas salvo a luz associada a um cartão, para que os dois painéis nunca disputassem a mesma entidade.
- Aplicação Companion 2026.6.5 no motor Web do firmware dos painéis testados, Chromium 107. Panel Assistant no Chromium 138, o motor Web compatível utilizado nestes ensaios.
- Toques injetados como eventos de ecrã em bruto no mesmo instante nos dois painéis. Cada painel registou os seus passos. O cronómetro vai do toque até o ecrã deixar de mudar. Se no fim do clipe ainda houver mudanças num passo, o ensaio é inválido.
- Três ensaios em cada disposição, com filmagem do ensaio mediano. Foi retirado um cartão de música que obtinha letras pela Internet, pois nenhuma aplicação do painel consegue acelerar um serviço externo. A página de câmaras em direto ficou de fora porque aí o tempo é gasto a estabelecer o fluxo de vídeo.

Pode consultar o uso do processador, a capacidade de resposta do painel de controlo e o fluxo de estados do Home Assistant em **Desempenho** (<span lang="en">**Performance**</span> na versão 1.0) na interface Web do painel. Veja [Desempenho](/pt-pt/manage/performance/) para saber ler as medições.
