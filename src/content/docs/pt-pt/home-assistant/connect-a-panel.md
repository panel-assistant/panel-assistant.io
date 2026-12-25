---
title: Ligar um painel
description: Apresente o painel de controlo no ecrã e veja como o hardware do painel aparece no Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

<a id="choose-the-dashboard"></a>

## Escolher o painel de controlo

Para mudar o painel de controlo que escolheu durante a configuração:

1. No Home Assistant, abra **Definições → Dispositivos e serviços → Panel Assistant** e escolha o dispositivo do painel.
2. Selecione **Visitar**.
3. Abra o separador **Configurar**.
4. Escolha outro painel de controlo em **Painel de controlo inicial**.

Se o painel de controlo não carregar, consulte [Arranque e recuperação](/pt-pt/manage/built-in-renderer/#startup-and-recovery). Se estiver lento, consulte a página sobre o [desempenho](/pt-pt/manage/performance/). Para mudar a conta do Home Assistant que o painel utiliza, consulte [Conta do painel](/pt-pt/manage/panel-security/).

<a id="use-the-panels-hardware"></a>

## Utilizar o hardware do painel

O ecrã, os LED, os botões, os sensores e os relés do seu modelo aparecem como entidades do dispositivo do painel. Pode utilizar estas entidades em automações. As [páginas de hardware](/pt-pt/hardware/) indicam o que cada painel disponibiliza.

<a id="open-the-status-page"></a>

## Abrir a página de estado

**Visitar** abre a página de estado na barra lateral do Panel Assistant. Esta página mostra o que o painel está a fazer, o relatório de diagnóstico e o separador **Configurar**.

Cada painel também aloja esta página na rede local, por predefinição em `http://<panel>:8888/`. Substitua `<panel>` pelo endereço do painel que consta da lista de dispositivos do router. Quando o Home Assistant não consegue comunicar com o painel, **Visitar** passa a abrir esta página local.

A página foi concebida para uma [rede doméstica de confiança](/pt-pt/reference/security/). Trate o acesso à página da mesma forma que o acesso ao próprio painel.
