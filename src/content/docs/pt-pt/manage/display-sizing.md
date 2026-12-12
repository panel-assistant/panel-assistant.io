---
title: Dimensionamento do ecrã
description: Como ajustar a densidade e o tamanho do texto para que um painel de controlo do Home Assistant tenha no painel dimensões semelhantes às do navegador no computador.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Um painel de controlo do Home Assistant concebido num navegador de computador aparece muitas vezes com dimensões erradas num painel de parede Android. Os cartões podem ser demasiado grandes, com as extremidades cortadas, ou demasiado pequenos. Os telemóveis costumam mostrar dimensões semelhantes às do computador, mas nos painéis isso falha com frequência, porque a densidade do sistema e a escala do texto definidas pelo fabricante nem sempre se adequam ao ecrã físico. Na aplicação do painel, abra **Instalar** e depois **Dimensionamento do ecrã** para ajustar a **Densidade lógica (dpi)** e o **Tamanho do texto**. Normalmente, é preciso ajustar ambos.

:::caution[Experimental]
Os controlos funcionam, mas os valores adequados para cada painel ainda estão por determinar. Experimente ajustar a densidade e o tamanho do texto. A funcionalidade ainda está em desenvolvimento. São bem-vindas indicações de valores que funcionem bem num painel específico.
:::

<a id="using-it"></a>

## Utilização

O cartão **Dimensionamento do ecrã**, no separador **Instalar** do painel, permite definir uma densidade lógica e um tamanho de texto personalizados, aplicá-los de imediato ou repor a densidade de base de fábrica do Android. Ambos os valores mantêm-se após reiniciar, pois são definições do sistema Android.

:::note
É necessária uma via privilegiada aprovada, normalmente o `su` do fabricante ou o [auxiliar com acesso root](https://github.com/panel-assistant/android/blob/main/helper/README.md). Um painel compatível sem root também pode efetuar precisamente estas alterações se o acesso avançado opcional já tiver sido aprovado no próprio painel. Se nenhuma via suportada estiver pronta, o cartão fica visível, mas bloqueado.
:::

Para fazer o ajuste, abra o mesmo painel de controlo num navegador de computador, como referência. Reduza a densidade até obter uma disposição semelhante, com espaço para mais cartões, e depois ajuste ligeiramente o tamanho do texto até corresponder ao do computador. Os valores adequados dependem da instalação e do modelo, incluindo a resolução do painel, a distância a que costuma ser visto e a disposição do painel de controlo.

Alguns modelos suportados têm uma densidade recomendada e a maioria desses modelos tem também um tamanho de texto recomendado. Se um painel sem uma via privilegiada comunicar valores recomendados durante a configuração por ADB, o Panel Assistant tenta aplicá-los através de ADB. Regista os valores anteriores antes de os alterar e tenta repô-los ao remover a aplicação. Se a reposição falhar, a falha é registada e a remoção ainda pode ser concluída.

<a id="the-two-controls"></a>

## Os dois controlos

| Controlo                   | O que altera                                                                                                                                                                                                                                                   | Mecanismo                            |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| **Densidade lógica (dpi)** | Toda a disposição. A área de visualização efetiva em dp é `physical px ÷ (density / 160)`. Uma densidade mais baixa deixa mais espaço, aproximando-se da área mais larga de um navegador no computador. Uma densidade mais alta faz o conteúdo aparecer maior. | `wm density <n>`                     |
| **Tamanho do texto**       | O texto do painel de controlo. A escala do texto do sistema Android passa a ser o `textZoom` do WebView (`textZoom = scale × 100`).                                                                                                                            | `settings put system font_scale <f>` |

O comando `wm density` do Android apresenta o valor de base de fábrica como `Physical density`. A designação é enganadora, pois indica a densidade que o Android usa para a disposição quando se elimina a substituição da densidade, e não uma medição dos píxeis por polegada do ecrã. A aplicação do painel mostra esta densidade como **valor de fábrica** e só indica o PPI físico nos perfis de hardware cujas dimensões de ecrã tenham sido verificadas de forma independente.

Alterar apenas a densidade muda a escala da disposição, mas pode deixar o texto com um tamanho diferente do que tem no computador. A escala do texto corrige essa diferença. Ajustar os dois valores permite aproximar o resultado no painel da apresentação no navegador em que o painel de controlo foi concebido.
