---
title: Paquetes del fabricante
description: Impide que una aplicación del fabricante vuelva a iniciarse al arrancar y se superponga al panel de control. El cambio es reversible y solo afecta a los paquetes que elijas.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Si una aplicación del fabricante se inicia al arrancar o muestra un widget flotante sobre el panel de control, puedes controlarla. Un ejemplo es `com.eWeLinkControlPanel` en el Sonoff NSPanel Pro 120 tras una actualización de firmware.

El panel necesita **root o el [auxiliar root](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Sin ese acceso, la tarjeta **Paquetes del fabricante** permanece bloqueada y explica qué acceso falta.

<a id="tame-a-package"></a>

## Controlar un paquete

:::caution
Controla solo el software del fabricante que reconozcas. En caso de duda, déjalo como está. Desactivar un lanzador del fabricante (aplicación de pantalla de inicio) que uses puede dificultar la navegación por el panel.

Si esto ocurre y aún puedes abrir la tarjeta **Paquetes del fabricante**, pulsa **Volver a habilitar** en ella.
:::

En un Tuya TPA10, [primero haz que adb funcione y sustituye los botones físicos](/es/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) o podrías perder el acceso al panel.

1. En Home Assistant, abre **Panel Assistant** en la barra lateral y elige el panel.
2. Abre **Instalar** y busca la tarjeta **Paquetes del fabricante**.
3. Pulsa **Buscar un paquete…** y mira primero en **Recomendadas para este panel**. Una breve nota en cada aplicación explica por qué figura en la lista.
4. Si la aplicación no aparece ahí, busca en **Otras aplicaciones** o **Mayor uso de CPU**, o escribe el nombre del paquete.
5. Pulsa **Controlar** junto a la aplicación. Si aparece **Controlar todas las recomendadas**, esta opción solo controla las aplicaciones que cumplen los requisitos y llevan la etiqueta **recomendada**.

Tu selección se aplica cuando termina la configuración inicial. Cada vez que se inicia, la app del panel vuelve a aplicarla a las aplicaciones que cumplen los requisitos.

Al controlar una aplicación, esta se detiene y se impide que se inicie al arrancar y que se superponga al panel de control. La aplicación y sus datos permanecen en el panel.

No puedes controlar la interfaz del sistema, Ajustes, la telefonía, el framework de Android ni el propio Panel Assistant.

<a id="undo-it"></a>

## Deshacer el cambio

Pulsa **Volver a habilitar** junto a la aplicación en la tarjeta **Paquetes del fabricante**. Esta acción también intenta restaurar el permiso de superposición sobre el panel de control si la aplicación lo tenía antes de que la controlaras.

<a id="open-the-panels-address-directly"></a>

## Abrir directamente la dirección del panel

Con la versión 1.0 de la app del panel, también puedes usar `http://<panel-ip>:8888/install` (puerto predeterminado). Si el modo reforzado está activo y usas otro dispositivo, aprueba cada cambio en el panel.

Cuando Panel Assistant 1.1 gestione un panel con la versión 1.1 de la app, usa la barra lateral en su lugar. Desde otro dispositivo, esa dirección no permite ver la lista de paquetes, controlarlos ni volver a habilitarlos a menos que el ajuste **API REST** del panel esté activado.
