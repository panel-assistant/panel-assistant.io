---
title: Ligar um painel
description: Apresente o painel de controlo no ecrã e veja como o hardware do painel aparece no Home Assistant.
---

Depois de adicionar o painel ao Home Assistant, os dois comunicam de duas formas. Uma apresenta o painel de controlo no ecrã. A outra disponibiliza o hardware do painel como entidades.

## O painel de controlo no ecrã

Escolha o painel de controlo no assistente de configuração enquanto adiciona o painel. Para mudar mais tarde, selecione **Visitar** (Visit) na página do dispositivo no Home Assistant. Abre-se a página de estado, onde pode escolher outro painel de controlo. O próprio painel carrega esse painel de controlo. Com o [filtro de entidades ativo](/pt-pt/manage/performance/), aprende a identificar as entidades usadas pelo painel de controlo e só pede essas entidades ao Home Assistant. A página sobre o [motor de apresentação integrado](/pt-pt/manage/built-in-renderer/) explica como é carregado o painel de controlo e o que o painel faz se o carregamento falhar.

## O hardware do painel no Home Assistant

O ecrã, os LED, os botões, os sensores e os relés do seu modelo aparecem no Home Assistant como entidades do dispositivo do painel. Assim, um botão físico pode acionar uma automação e um LED pode indicar qualquer estado. As entidades disponíveis dependem do perfil de hardware do modelo. As [páginas de hardware](/pt-pt/hardware/) indicam o que cada painel disponibiliza.

## A página de estado do painel

Selecione **Visitar** (Visit) na página do dispositivo no Home Assistant para abrir a página de estado. Cada painel aloja esta página na rede local, na porta **8888** por defeito, por exemplo em `http://<panel>:8888/`. Nesta página pode escolher o painel de controlo, acompanhar o que o painel está a fazer e ler o relatório de diagnóstico. A página foi concebida para uma rede doméstica de confiança. Trate o acesso à página da mesma forma que o acesso ao próprio painel. As referências da [API](/pt-pt/reference/api/) e da [segurança](/pt-pt/reference/security/) descrevem o que a página disponibiliza e o modelo de confiança.
