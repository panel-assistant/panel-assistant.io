---
title: Dimensionamento do ecrã
description: Ajuste a densidade e o tamanho do texto para que o painel de controlo do Home Assistant tenha as mesmas dimensões no painel e no navegador do computador.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Se os cartões no painel forem demasiado grandes, aparecerem cortados ou forem demasiado pequenos, altere a densidade e o tamanho do texto.

1. Abra o mesmo painel de controlo no navegador do computador.
2. No Home Assistant, escolha o painel na barra lateral do Panel Assistant. Abra **Instalar** e depois **Dimensionamento do ecrã**.
3. Altere a **Densidade lógica (dpi)** até a disposição corresponder à do computador. Uma densidade mais alta aumenta tudo e uma mais baixa reduz tudo.
4. Ajuste o **Tamanho do texto** até o texto ter o mesmo tamanho que no computador. Este controlo altera o texto do painel de controlo, enquanto a densidade altera toda a disposição.

As alterações aplicam-se de imediato e mantêm-se após reiniciar. **Repor** restaura a densidade de base de fábrica do Android e repõe o tamanho do texto em 1.0.

<a id="if-display-sizing-is-locked"></a>

## Se o dimensionamento do ecrã estiver bloqueado

De momento, a aplicação não consegue alterar estas definições neste painel. Se o painel usar o [motor de renderização integrado](/pt-pt/manage/built-in-renderer/), em alternativa, altere o **Zoom (%)** no separador **Configurar**.

O dimensionamento do ecrã normalmente requer o acesso root do fabricante (`su`) ou o [auxiliar com acesso root](https://github.com/panel-assistant/android/blob/main/helper/README.md). Mesmo sem nenhum dos dois, pode funcionar se o firmware do painel o permitir.

<a id="recommended-values"></a>

## Valores recomendados

Alguns modelos suportados têm uma densidade recomendada e a maioria desses modelos tem também um tamanho de texto recomendado. Se um painel sem `su` nem o auxiliar com acesso root comunicar esses valores, o Panel Assistant tenta aplicá-los durante a configuração por ADB. Ao [remover a aplicação](/pt-pt/manage/removal-risks/), tenta repor os valores anteriores.
