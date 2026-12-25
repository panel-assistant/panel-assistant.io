---
title: Corrida lado a lado
description: Dois painéis de parede idênticos, o mesmo painel de controlo e os mesmos toques em simultâneo. Um corre a aplicação Home Assistant Companion no motor Web do firmware dos painéis. O outro corre o Panel Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

O Panel Assistant completou os sete toques em cerca de metade do tempo que a aplicação Home Assistant Companion demorou. O teste usou dois painéis Sonoff NSPanel Pro 86. Para medir o desempenho do seu painel depois de instalar o Panel Assistant, siga as instruções em [Desempenho](/pt-pt/manage/performance/).

<a id="rendering"></a>

## Renderização

![Filmagem A: o primeiro painel com a aplicação Companion e o segundo com o Panel Assistant, a competir em simultâneo](/screenshots/drag-race-film-a.gif)

Os sete toques correspondem a três mudanças de página, um regresso à página inicial e três toques num cartão de luz. Cada filmagem mostra o resultado intermédio de três ensaios.

|                                                     | Aplicação Companion, motor Web do firmware | Panel Assistant, motor Web próprio |
| --------------------------------------------------- | ------------------------------------------ | ---------------------------------- |
| Sete toques, mediana de três ensaios                | 11,7 s                                     | 6,4 s                              |
| Sete toques, com os painéis trocados                | 14,3 s                                     | 6,1 s                              |
| Processador usado pelos processos de desenho        | 1,3 a 1,5 núcleos                          | 0,4 a 0,6 núcleos                  |
| Taxa de fotogramas do painel de controlo em repouso | 5 fotogramas por segundo                   | 59 fotogramas por segundo          |
| Entidades acompanhadas pela página                  | 4 118                                      | 54                                 |

O [filtro de entidades](/pt-pt/manage/performance/) do Panel Assistant estava ativo, pelo que a página só acompanhava as entidades que apresentava. O motor Web e o renderizador do painel de controlo também eram diferentes, pelo que os tempos comparam as configurações no seu conjunto e não apenas as aplicações.

Na segunda filmagem, os painéis trocaram de funções.

![Filmagem B: com os painéis trocados, o segundo corre a aplicação Companion e o primeiro corre o Panel Assistant](/screenshots/drag-race-film-b.gif)

<a id="the-first-tap"></a>

## O primeiro toque

Quando um painel demora a reagir, pensa que falhou o toque e volta a tocar. Os dois toques contam, pelo que a luz se acende e se apaga logo a seguir. No Panel Assistant, a luz apareceu acesa 0,3 s após um único toque nos três ensaios.

![Toque duplo: o mesmo toque na mesma luz em ambos os painéis, seguindo a tendência natural de voltar a tocar após um segundo sem reação](/screenshots/drag-race-double-press.gif)

Toca-se na mesma luz em ambos os painéis. Se nada mudar ao fim de um segundo, volta-se a tocar, até um total de três toques.

| Tempo até a luz aparecer acesa | Aplicação Companion                                                   | Panel Assistant      |
| ------------------------------ | --------------------------------------------------------------------- | -------------------- |
| Ensaio filmado                 | 15,2 s, após três toques                                              | 0,3 s, após um toque |
| Outro ensaio                   | 7 s, após um toque                                                    | 0,3 s, após um toque |
| Outro ensaio                   | Não apareceu acesa após três toques. A página ainda estava a carregar | 0,3 s, após um toque |

<a id="how-it-was-measured"></a>

## Como foram feitas as medições

- **Data:** 25 de outubro de 2026.
- **Painéis:** dois Sonoff NSPanel Pro 86, com um Rockchip PX30 de quatro núcleos e um ecrã de 480 por 480.
- **Home Assistant:** um sistema em produção com cerca de 4 100 entidades e aproximadamente 20 mudanças de estado por segundo.
- **Painel de controlo:** duas cópias idênticas, salvo a luz associada a um cartão.
- **Aplicação Companion:** versão 2026.6.5 no motor Web do firmware, Chromium 107.
- **Panel Assistant:** um motor Web compatível, Chromium 138.
- **Cronometragem:** desde o toque simultâneo nos dois painéis até o ecrã deixar de mudar.
- **Ficaram de fora:** um cartão de música que obtinha letras pela Internet e a página da câmara em direto.
