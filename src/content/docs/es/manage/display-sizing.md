---
title: Ajuste de tamaño de pantalla
description: Ajusta la densidad y el tamaño del texto para que el panel de control de Home Assistant se vea del mismo tamaño en el panel que en un navegador de escritorio.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Si las tarjetas del panel se ven demasiado grandes, recortadas o demasiado pequeñas, cambia la densidad y el tamaño del texto.

1. Abre el mismo panel de control en un navegador de escritorio.
2. En Home Assistant, selecciona el panel en la barra lateral de Panel Assistant. Abre **Instalar** y después **Ajuste de tamaño de pantalla**.
3. Cambia la **Densidad lógica (dpi)** hasta que el diseño coincida. Una densidad mayor hace que todo se vea más grande y una menor, más pequeño.
4. Ajusta el **Tamaño del texto** hasta que el texto se vea del mismo tamaño. Este control cambia el texto del panel de control, mientras que la densidad cambia todo el diseño.

Los cambios se aplican en tiempo real y se conservan tras un reinicio. **Restablecer** devuelve la densidad al valor base de fábrica de Android y el tamaño del texto a 1.0.

<a id="if-display-sizing-is-locked"></a>

## Si el ajuste de tamaño de pantalla está bloqueado

La aplicación no puede cambiar estos ajustes en este panel por el momento. Si el panel usa el [motor de renderizado integrado](/es/manage/built-in-renderer/), ajusta en su lugar el **Zoom (%)** en la pestaña **Configurar**.

El ajuste de tamaño de pantalla suele requerir el acceso root del fabricante (`su`) o el [asistente root](https://github.com/panel-assistant/android/blob/main/helper/README.md). Sin ninguno de los dos, puede seguir funcionando si el firmware del panel lo permite.

<a id="recommended-values"></a>

## Valores recomendados

Algunos modelos compatibles tienen una densidad recomendada y la mayoría de ellos también tienen un tamaño de texto recomendado. Panel Assistant intenta aplicar estos valores durante la configuración por ADB si los comunica un panel que no dispone de `su` ni del asistente root. Intenta restaurar los valores anteriores al [quitar la aplicación](/es/manage/removal-risks/).
