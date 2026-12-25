---
title: Problemas conocidos
description: Limitaciones conocidas de Panel Assistant y la aplicación del panel, y qué hacer en cada caso.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Informa de cualquier otro problema en el [seguimiento de incidencias](https://github.com/panel-assistant/ha-integration/issues), indicando el modelo del panel y qué has observado.

<a id="voice-can-start-switched-on"></a>

## La voz puede estar activada al iniciar

Si no quieres que el panel escuche una palabra de activación, abre su [página **Configurar**](/es/manage/voice-assistant/#turn-it-on) y desactiva **Asistente de voz** en **Voz**. La voz se activa al iniciar si Panel Assistant ya sabe que el panel tiene micrófono, salvo que ya la hubieras desactivado.

<a id="the-panel-may-ask-for-its-pin-when-it-wakes"></a>

## El panel puede pedir el PIN al activarse

Elimina el PIN de bloqueo de pantalla si quieres que el panel muestre directamente el panel de control al activarse. Algunos paneles pueden bloquearse cuando se apaga la pantalla.

<a id="a-panel-without-root-can-skip-restored-settings"></a>

## Un panel sin root puede omitir ajustes al restaurar una copia de seguridad

Comprueba el resultado de la restauración para detectar ajustes omitidos o fallos. La copia de seguridad de un panel con root puede contener ajustes que un [panel sin root](/es/hardware/guides/root-access/#routes-by-panel) no puede aplicar. La restauración enumera los ajustes que omite y aplica los compatibles.
