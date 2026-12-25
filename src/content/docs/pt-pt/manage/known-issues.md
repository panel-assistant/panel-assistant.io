---
title: Problemas conhecidos
description: Limitações conhecidas do Panel Assistant e da aplicação do painel, e o que fazer em cada caso.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Comunique outros problemas no [registo de problemas](https://github.com/panel-assistant/ha-integration/issues), indicando o modelo do painel e o que observou.

<a id="voice-can-start-switched-on"></a>

## A função de voz pode estar ativa por defeito

Para que o painel deixe de estar à escuta da palavra de ativação, abra a [página **Configurar**](/pt-pt/manage/voice-assistant/#turn-it-on) do painel e desative **Assistente de voz** na secção **Voz**. A função de voz está ativa por defeito se o Panel Assistant já souber que o painel tem um microfone, exceto se já a tiver desativado.

<a id="the-panel-may-ask-for-its-pin-when-it-wakes"></a>

## O painel pode pedir o PIN ao reativar o ecrã

Remova o PIN de bloqueio do ecrã se quiser que o painel apresente diretamente o painel de controlo ao reativar o ecrã. Alguns painéis podem bloquear quando o ecrã se desliga.

<a id="a-panel-without-root-can-skip-restored-settings"></a>

## Um painel sem root pode ignorar algumas definições durante o restauro

Consulte o resultado do restauro para verificar se houve definições ignoradas ou falhas. Uma cópia de segurança de um painel com acesso root pode conter definições que um [painel sem root](/pt-pt/hardware/guides/root-access/#routes-by-panel) não consegue aplicar. O restauro indica as definições que ignorou e aplica as definições suportadas.
