---
title: Conectar un panel
description: Cómo mostrar el panel de control en la pantalla y cómo aparece el hardware del panel en Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

<a id="choose-the-dashboard"></a>

## Elegir el panel de control

Para cambiar el panel de control que elegiste durante la configuración:

1. En Home Assistant, abre **Ajustes → Dispositivos y servicios → Panel Assistant** y elige el dispositivo del panel.
2. Selecciona **Visitar**.
3. Abre la pestaña **Configurar**.
4. Elige otro panel de control en **Panel de control de inicio**.

Si el panel de control no se carga, consulta [Inicio y recuperación](/es/manage/built-in-renderer/#startup-and-recovery). Si va lento, consulta la página sobre [rendimiento](/es/manage/performance/). Para cambiar la cuenta de Home Assistant que usa el panel, consulta [Cuenta del panel](/es/manage/panel-security/).

<a id="use-the-panels-hardware"></a>

## Usar el hardware del panel

La pantalla, los LED, los botones, los sensores y los relés de tu modelo aparecen como entidades del dispositivo del panel. Puedes usarlos en automatizaciones. Las [páginas de hardware](/es/hardware/) indican qué incluye cada panel.

<a id="open-the-status-page"></a>

## Abrir la página de estado

**Visitar** abre la página de estado en la barra lateral de Panel Assistant. Allí puedes ver qué está haciendo el panel, su informe de diagnóstico y la pestaña **Configurar**.

Cada panel también sirve esta página en tu red local, de forma predeterminada en `http://<panel>:8888/`. Sustituye `<panel>` por la dirección del panel que aparece en la lista de dispositivos de tu router. Cuando Home Assistant no puede comunicarse con el panel, **Visitar** te lleva a esta página local.

La página está diseñada para una [red doméstica de confianza](/es/reference/security/). Trata el acceso a ella igual que el acceso al propio panel.
