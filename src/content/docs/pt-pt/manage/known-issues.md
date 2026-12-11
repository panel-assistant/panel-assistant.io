---
title: Problemas conhecidos
description: Limitações conhecidas do Panel Assistant e da aplicação de painel correspondente, e o que fazer em cada caso.
---

Esta página reúne as limitações conhecidas e indica o que fazer em cada caso. Comunique outros problemas no [registo de problemas](https://github.com/panel-assistant/ha-integration/issues), indicando o modelo do painel e o que observou.

<a id="voice-starts-on-where-the-device-profile-declares-a-microphone"></a>

## A função de voz está ativa por defeito quando o perfil do dispositivo declara um microfone

A função de voz está ativa por defeito quando o perfil do dispositivo declara um microfone, exceto se já a tiver desativado. Se não quiser que o painel fique à escuta da palavra de ativação, desative **Assistente de voz** na secção **Voz** da página **Configurar** do painel.

<a id="a-screen-lock-pin-may-be-needed-after-a-full-screen-off"></a>

## Pode ser necessário o PIN de bloqueio depois de o ecrã se desligar por completo

Nos painéis que desligam o ecrã através do tempo limite do ecrã ou da administração do dispositivo no Android, o PIN de bloqueio, se estiver configurado, pode ser pedido ao reativar o ecrã. Remova o PIN se quiser que o painel apresente diretamente o painel de controlo ao reativar o ecrã.

<a id="two-entities-are-gone"></a>

## Duas entidades foram removidas

A entidade de imagem separada para instantâneos da câmara foi removida. Use a entidade de câmara do painel. Nos painéis com altifalante, a entidade numérica de volume separada foi removida. Use o volume do leitor multimédia, com `media_player.volume_set`. Uma Reparação identifica as automatizações e os scripts que ainda usam a entidade numérica de volume. Não há uma Reparação equivalente para a entidade de imagem de instantâneos removida. Verifique onde ela ainda é usada.

<a id="restoring-a-backup-onto-a-panel-without-root-can-skip-settings"></a>

## Restaurar uma cópia de segurança num painel sem root pode ignorar algumas definições

Uma cópia de segurança das definições feita num painel com acesso root pode conter definições que um painel sem root não consegue aplicar. O restauro indica as definições indisponíveis que ignorou e aplica as definições suportadas. Consulte o resultado do restauro para verificar se houve definições ignoradas ou falhas.
