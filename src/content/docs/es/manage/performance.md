---
title: Rendimiento
description: Acelera un panel de pared lento filtrando sus entidades y averigua qué sigue funcionando con lentitud.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Si el panel va lento, activa primero **Filtrado de entidades**. Home Assistant enviará al panel solo las entidades que haya identificado como utilizadas por el panel de control. Si prefieres medir primero, ve a [Averigua qué sigue funcionando con lentitud](#find-what-is-still-slow).

<a id="1-filter-the-entities"></a>

## 1. Filtra las entidades

El filtro solo funciona con el [renderizador integrado](/es/manage/built-in-renderer/). Conserva tu otra app de panel de control si necesitas las notificaciones push de Companion para Android.

El aprendizaje automático puede pasar por alto una entidad que necesite una tarjeta personalizada o una plantilla dinámica. Si la tarjeta deja de actualizarse o aparece como no disponible, [ancla su entidad](#if-a-card-stops-updating). Si tienes varios paneles, empieza por uno del que no dependas.

Selecciona **Visitar** en la página del dispositivo del panel en Home Assistant y busca la pestaña **Entidades**. Si no aparece, [Panel Assistant 1.1 gestiona el filtro](#if-panel-assistant-manages-the-filter).

Si aparece, sigue estos pasos. Si la pestaña desaparece durante el proceso, Panel Assistant 1.1 ya se encarga del filtro, así que omite los pasos restantes.

1. Si el panel usa otra app de panel de control, abre **Configurar** y muestra los ajustes avanzados de la tarjeta **Panel de control**. En **Aplicación del panel de control**, selecciona **Renderizador integrado (Panel Assistant)**.
2. En la tarjeta **Renderizador integrado** de la página **Configurar**, activa **Filtrado de entidades** y déjalo activado.
3. Abre la pestaña **Entidades** y selecciona **Analizar el panel de control ahora**. Si el botón indica **Analizando…**, espera a que termine el análisis.
4. Visita todas las pestañas del panel de control y usa sus controles, ventanas emergentes y contenido condicional.
5. Revisa las listas de entidades actuales, sugeridas y obsoletas o con demasiadas actualizaciones. Marca como **Anclada** cualquier entidad que [necesite una tarjeta personalizada o una plantilla](/es/manage/built-in-renderer/#templates-and-manual-pins) y que no aparezca en las listas.
6. Resuelve las comprobaciones del filtro de entidades que aparezcan encima de las listas. Acota las reglas amplias o dinámicas del panel de control, o elige una opción explícitamente y acepta el aviso.
7. Si el botón junto a **Analizar el panel de control ahora** indica **Aplicar conjunto de políticas** o **Activar actualizaciones automáticas**, selecciónalo y confirma. Si indica **Suscripción al día**, el filtro ya está en uso.

<a id="if-a-card-stops-updating"></a>

### Si una tarjeta deja de actualizarse

Deja el filtro activado. Busca la entidad de la tarjeta en la pestaña **Entidades** y márcala como **Anclada**. Si no aparece esa pestaña, [ánclala en Panel Assistant](#if-panel-assistant-manages-the-filter).

Para volver a recibir todas las entidades, desactiva **Filtrado de entidades** en la página **Configurar**, si aparece esa opción, y recarga el panel de control. Si Panel Assistant 1.1 gestiona el filtro, en vez de desactivarlo, ancla la entidad que falta.

Si las listas ya no coinciden con el panel de control, [restablece los datos aprendidos](/es/manage/built-in-renderer/#reset-learned-data). Esta acción también elimina los anclajes.

<a id="if-panel-assistant-manages-the-filter"></a>

### Si Panel Assistant gestiona el filtro

Se necesitan Panel Assistant 1.1 y la versión 1.1 de la app del panel. Panel Assistant solo asume la gestión cuando **Filtrado de entidades** está activado. Entonces desaparecen la pestaña **Entidades** y el ajuste **Filtrado de entidades** del propio panel.

1. Si en la página **Configurar** del panel aún aparece **Filtrado de entidades** desactivado, actívalo.
2. Abre **Panel Assistant** en la barra lateral de Home Assistant, ve a **Todos los paneles → Filtro de entidades** y elige el panel de control.
3. Si una tarjeta deja de actualizarse, ancla ahí su entidad. El cambio se aplica a todos los paneles que usan ese panel de control y puede tardar unos minutos.

<a id="2-lighten-the-dashboard"></a>

## 2. Aligera el panel de control

- Si el panel de control tiene mucho contenido, divídelo en vistas específicas y elimina las tarjetas que el panel nunca necesita.
- Da preferencia a las tarjetas integradas frente a las personalizadas que muestran animaciones constantes o ejecutan mucho JavaScript.
- Prueba las tarjetas de cámara y de gráficas por separado. Pueden ir lentas aunque el filtro funcione.
- Simplifica cualquier vista que vaya mucho más lenta que las demás. **Recargar panel de control**, en la página del dispositivo del panel, es una solución temporal.

<a id="3-slow-down-noisy-entities"></a>

## 3. Reduce la frecuencia de actualización de las entidades más activas

El filtro no reduce la frecuencia de actualización de las entidades que muestra el panel de control. Los medidores de potencia, los sensores de distancia Bluetooth y las plantillas que cambian rápidamente pueden actualizarse muy a menudo.

Reduce la frecuencia cuando la integración lo permita. Usa los filtros throttle y delta de ESPHome, los intervalos de informes de Zigbee, `scan_interval` o actualizaciones menos frecuentes de las plantillas. Comprueba que las automatizaciones y las vistas del historial sigan funcionando antes de hacer más cambios.

<a id="4-match-the-dashboard-to-the-hardware"></a>

## 4. Adapta el panel de control al hardware

Los paneles PX30 y RK3566 pueden mostrar bien un panel de control centrado en unas pocas funciones, pero suelen tener solo 2 GB de RAM. Evita las transmisiones de cámara de gran tamaño, las animaciones complejas y las gráficas de historial muy grandes. Las [páginas de hardware](/es/hardware/) comparan los paneles compatibles.

<a id="find-what-is-still-slow"></a>

## Averigua qué sigue funcionando con lentitud

Selecciona **Visitar** y abre la pestaña **Panel de control** de la app del panel. Antes y después de cada cambio, usa la misma vista del panel de control durante un tiempo similar. Después compara las cifras.

Usa siempre **Visitar** una vez que Panel Assistant 1.1 gestione el panel. Si accedes a la dirección del propio panel, las tres primeras entradas de la lista siguiente no muestran datos en tiempo real a menos que esté activada la **API REST**.

- **Fluidez del panel de control**: tiempo de carga, recargas inesperadas y latencia al tocar, cuando WebView permite medirlos.
- **Flujo de estados de Home Assistant**: actualizaciones por segundo y número de entidades. También puede mostrar hasta tres de las entidades con más tráfico.
- **Rendimiento** y **Procesos principales**: CPU, RAM, temperatura y procesos más ocupados, según los datos disponibles.
- **Transmisión de la cámara**, si el panel ofrece cámara: espectadores, tasa de bits y fotogramas por segundo.

Con otra app de panel de control, la app del panel no puede medir la latencia al tocar. Solo muestra el uso de CPU del renderizador y las cifras de renderizado de Android si dispone de acceso root o del auxiliar.

Con el renderizador integrado, **Causa probable**, en **Fluidez del panel de control**, indica la causa y el grado de confianza cuando una causa destaca sobre las demás.

| Qué observas                                                                                                               | Causa probable                                                                 |
| -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Los toques responden con retraso o el desplazamiento va a tirones cuando hay muchas actualizaciones por segundo            | Un gran flujo de entidades, a veces también con tarjetas pesadas               |
| Los toques responden con retraso o el desplazamiento va a tirones cuando hay pocas actualizaciones                         | Tarjetas pesadas                                                               |
| Una vista va mucho peor que las demás                                                                                      | Tarjetas pesadas, cámaras o gráficas de historial                              |
| La vista se queda en blanco o el renderizador se recarga repetidamente                                                     | Presión de memoria de WebView o fallo del renderizador                         |
| Las entidades dejan de actualizarse y luego las actualizaciones llegan en ráfaga                                           | Una interrupción de la conexión o un renderizador que no puede seguir el ritmo |
| Un NSPanel Pro con firmware original se ralentiza unas diez horas después de arrancar y `guard_process.sh` ocupa un núcleo | [El fallo del supervisor Zigbee](#nspanel-pro-check-the-zigbee-watchdog)       |

Si las cifras dejan de cambiar porque el panel de control está sobrecargado, [mide desde un ordenador](/es/reference/development-environment/#measuring-dashboard-performance-from-a-computer). Si la causa sigue sin estar clara, copia el **Informe de diagnóstico** (`/diag`) de la tarjeta **Capacidades** en un informe de error.

<a id="nspanel-pro-check-the-zigbee-watchdog"></a>

## NSPanel Pro: comprueba el supervisor Zigbee

Las versiones antiguas del firmware original de Sonoff NSPanel Pro pueden tener un fallo en el script `guard_process.sh` del fabricante. Busca estos indicios en un panel que, por lo demás, esté inactivo:

- `guard_process.sh` se mantiene cerca del 100 % de un núcleo de CPU. El proceso consume mucha más memoria de lo normal (unos 9 MB).
- Falta `zgateway` o ya no se recupera, lo que deja Zigbee fuera de servicio.
- Reiniciar ayuda, pero la carga vuelve unas diez horas después.

El script defectuoso ejecuta `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` cada cinco segundos.

Una [investigación de la comunidad](https://github.com/panel-assistant/android/issues/34) confirmó el fallo en un NSPanel Pro 120 con firmware original 3.8.0.

Otras versiones del firmware de la 1.x a la 3.x podrían estar afectadas, pero no se ha verificado. La comunidad no encontró el fallo al inspeccionar las versiones 4.0.12 y 4.6.0 del firmware.

El [sensor de salud de Zigbee](/es/hardware/panels/sonoff/#zigbee-gateway) del panel avisa de la presencia de esa línea exacta.

:::caution
En la incidencia enlazada, quien informó del fallo propone una solución provisional que usa root y ADB para modificar el script del fabricante. El proyecto no la ha validado de forma independiente. No la apliques salvo que esa línea exacta aparezca una sola vez en el script.
:::

Si decides reparar el script:

1. Verifica primero la copia de seguridad y comprueba que no esté vacía. Detente antes de cambiar nada si la coincidencia no es la esperada.
2. Conserva el propietario, el grupo, el modo y los metadatos de SELinux del archivo.
3. Revierte los cambios si falla el reinicio o la verificación.
4. Devuelve `/vendor` al modo de solo lectura.
5. Comprueba `zgateway` y su disponibilidad en Home Assistant.

Una actualización del firmware que reescriba `/vendor` elimina la reparación. El fallo solo vuelve si el nuevo firmware aún contiene esa línea.

<a id="remote-webview-debugging"></a>

## Depuración remota de WebView

Usa la tarjeta **Depuración remota de WebView** solo para inspeccionar el código fuente de la página. El relé de red necesita acceso root. Con cualquiera de los dos tipos de panel de control, pulsa **Detener** en la tarjeta cuando termines.

Si usas otra app de panel de control, activa primero su propio ajuste de depuración remota de WebView y vuelve a abrir el panel de control.

Con el renderizador integrado, el relé necesita **ADB por red**. Mientras esté activado, cualquier persona de tu red podría controlar el panel.

1. En la página **Configurar** del panel, activa **ADB por red**, un ajuste avanzado de **Sistema**.
2. Reinicia el panel.
3. Cuando termines, vuelve a desactivar **ADB por red**.
