---
title: Rendimiento
description: Por qué un panel de pared puede ir lento con un panel de control que funciona bien en un teléfono, cómo medirlo y las soluciones por orden de impacto.
sourceCommit: 396e908e6370b88a9fd555abcb67b0816c4cd6f4
---

Un panel Android económico puede responder lentamente, dar tirones al desplazarse, quedarse en blanco o dejar de actualizarse aunque el mismo panel de control funcione bien en un teléfono u ordenador. Empieza por el trabajo que Home Assistant envía al panel y después mide lo que queda del panel de control y los límites del hardware antes de suponer que hay que sustituirlo.

:::tip
Una causa habitual es la cantidad de estados y actualizaciones de entidades que recibe el panel de control. [La carrera](/es/manage/drag-race/) compara dos paneles idénticos con distintos renderizadores, motores WebView y suscripciones a entidades, filmados lado a lado. Una instalación grande puede obligar a un panel poco potente a procesar miles de entidades que nunca muestra. Con el [renderizador integrado](/es/manage/built-in-renderer/), la primera solución que conviene probar es el filtrado de entidades.
:::

## Mide antes de cambiar nada

**Visitar**, en la página del dispositivo del panel en Home Assistant, normalmente abre el panel en la barra lateral de Panel Assistant. Si puedes acceder directamente al panel, también puedes abrir su interfaz web en la dirección configurada (por ejemplo, `http://<panel-ip>:8888/` con el puerto predeterminado). Abre la pestaña **Panel de control** de la app del panel y registra la misma vista durante un periodo similar antes y después de cada cambio para que la comparación tenga sentido.

- **Fluidez del panel de control**: tiempo hasta poder interactuar y recargas inesperadas del renderizador. Si WebView permite medirlos, también muestra la latencia al tocar, el desglose de la interacción más lenta medida en entrada, procesamiento y presentación, y el bloqueo del hilo principal.
- **Flujo de estados de Home Assistant**: actualizaciones de estado por segundo, tasa de datos JSON sin comprimir, recuento de la carga inicial y estimación del retraso del hilo principal a partir de muestras. Si el aprendizaje automático de entidades ha recopilado tráfico por entidad, la tarjeta también muestra hasta tres entidades con el mayor volumen total de datos de estado observado durante aproximadamente la última hora, con su número de actualizaciones en ese periodo.
- **Rendimiento** y **Procesos principales**: CPU, RAM, GPU, velocidad de reloj, temperatura y procesos más ocupados, según los datos disponibles en el panel.
- **Transmisión de la cámara**, si el panel ofrece cámara: suscriptores que mantienen abierta la sesión, codificador usado, frecuencia solicitada junto a la entregada y tasa de bits entregada junto al límite del codificador. Se informa si la frecuencia es mucho menor que la solicitada, sin atribuir causa: el ritmo de captura con poca luz, la vía de codificación y la competencia por el hardware de vídeo son posibilidades entre las que la tarjeta no adivina. Nunca se reduce la solicitud silenciosamente: si la sesión no puede dar la frecuencia pedida, muestra la solicitud junto a la frecuencia asignada al codificador. La tarjeta no indica CPU deliberadamente: la codificación por hardware trabaja en el códec y el compositor además de en la app, y ningún proceso representa todo su coste. Consulta la carga total en Rendimiento y Procesos principales.
- **Página Entidades**, en paneles con controles locales de filtrado de entidades: suscripción actual del renderizador integrado, lo encontrado por el aprendizaje automático y reglas pendientes de decisión.
- **Informe de diagnóstico** (`/diag`): informe que puedes copiar en un reporte de error si la causa sigue sin estar clara.

El renderizador integrado recoge directamente estas mediciones del navegador sin root ni depuración WebView. Con otra app, la app del panel puede mostrar CPU del renderizador y métricas de dibujo Android si hay root o auxiliar, pero no medir su latencia real de interacción.

La cifra del hilo principal de eventos de estado estima el tiempo desde que un receptor recibe un mensaje relevante de Home Assistant hasta que se ejecuta una función programada para una tarea posterior. Puede incluir el observador de la app del panel, otros manejadores y microtareas y la espera hasta que se ejecuta esa función. La tasa de datos mide el JSON sin comprimir de los mensajes WebSocket observados.

Busca correlaciones en la gráfica alineada. Picos de interacción junto a tráfico intenso y ocupación por eventos de estado apuntan al tamaño del flujo. Procesamiento lento con poco tráfico apunta al JavaScript del panel de control. Retrasos de presentación y fotogramas de dibujo largos apuntan a distribución, animación, cámaras o medios. Recargas repetidas apuntan a memoria o inestabilidad. Lee las mediciones juntas: una captura de CPU aislada no identifica la causa.

**Causa probable** aplica estas reglas con prudencia e indica su confianza. Si las pruebas no respaldan una causa dominante, lo dice.

### Comparar con y sin filtro desde fuera del panel

Si el panel de control sin filtrar sobrecarga su WebView, sus cifras pueden dejar de actualizarse. Quienes contribuyan y quieran registrar una comparación lado a lado de ambos estados, medida desde fuera del panel, pueden utilizar el script recolector descrito en [Entorno de desarrollo](/es/reference/development-environment/#medir-el-rendimiento-del-panel-de-control-desde-un-ordenador).

### Depuración remota opcional de WebView

Las tarjetas de rendimiento integradas no necesitan DevTools. Usa **Depuración remota de WebView** solo para inspeccionar a fondo el código de la página.

Con otra app de panel de control, activa primero su propio ajuste de depuración remota WebView y vuelve a abrirla; sin él, el relé no encuentra su WebView. El relé de red necesita root.

### Descarta el defecto del supervisor Zigbee original del NSPanel Pro

El firmware original antiguo de Sonoff NSPanel Pro que contiene la asignación recursiva `export LD_LIBRARY_PATH=/vendor/bin/siliconlabs_host/:${LD_LIBRARY_PATH}` puede convertir `guard_process.sh` del fabricante en el propio problema de rendimiento. Una [investigación comunitaria](https://github.com/panel-assistant/android/issues/34) lo confirmó en un NSPanel Pro 120 con firmware original 3.8.0 y lo comunicó en los 16 paneles de esa persona. El script antepone su directorio cada cinco segundos. Tras unas diez horas, la cadena del entorno supera el límite Linux por cadena para iniciar programas; los comandos externos fallan con `E2BIG`, `sleep` deja de pausar el bucle y el supervisor puede ocupar un núcleo. También puede no reiniciar un `zgateway` muerto y dejar Zigbee indisponible. El firmware 1.x a 3.x podría estar afectado donde exista la misma línea, pero no se ha verificado independientemente.

Busca este patrón si un NSPanel Pro original muestra carga periódica estando inactivo:

- `guard_process.sh` permanece cerca del 100 % de un núcleo y su tamaño crece muy por encima de los aproximadamente 9 MB normales;
- falta `zgateway` o ya no se recupera; y
- reiniciar ayuda, pero la carga vuelve unas diez horas después.

Reiniciar solo restablece temporalmente el entorno acumulado. El enlace contiene una solución con root y ADB aportada por quien informó, que el proyecto no ha validado independientemente. No la apliques salvo que la asignación recursiva exacta aparezca una sola vez en el script. Cualquier reparación debe verificar primero una copia no vacía y conservar propietario, modo y metadatos SELinux. Detente antes de cambiar nada si la coincidencia no es la esperada; después del cambio revierte si falla el reinicio o la verificación, devuelve `/vendor` a solo lectura y comprueba `zgateway` y su disponibilidad en Home Assistant. Una actualización que reescriba `/vendor` elimina el parche; el defecto vuelve solo si conserva la asignación. La inspección comunitaria de 4.0.12 y 4.6.0 no la encontró.

Este defecto es distinto de un `zgateway` estable que entra en un bucle ocupado al no recibir respuesta de la radio. El sensor de salud Zigbee distingue el uso de CPU del supervisor y del gateway, las pruebas de unión a la red y el historial de reinicios. Avisa de la asignación recursiva exacta sin editar los scripts del fabricante. Tras un periodo de gracia de 15 minutos, la app puede intentar contener el problema si está configurada para ejecutar el gateway, reconoce su estructura y conoce su estado de unión a la red. En un gateway no unido, el intento se activa si cinco muestras consecutivas del supervisor o del gateway superan el 50 % de un núcleo. Las muestras suelen tomarse con un minuto de intervalo. Por sí solo, un uso elevado y sostenido de CPU genera un aviso en un router unido. Los reinicios repetidos del gateway pueden activar un intento de contención incluso si ya está unido. El sensor indica si la contención funcionó.

## Soluciones por orden de impacto

### 1. Filtra la suscripción de entidades del renderizador integrado

El frontend de Home Assistant normalmente se suscribe al estado de todas las entidades visibles para el usuario. El panel debe recibirlas y procesarlas aunque solo use unas pocas. El renderizador integrado añade el conjunto aprendido a la suscripción para que Home Assistant filtre antes de serializar y enviar. Conserva la conexión autenticada normal, sin proxy ni servidor adicional.

El filtro solo afecta al renderizador integrado. En los paneles con controles locales de filtrado de entidades, la configuración guiada pregunta si quieres activarlo antes de la primera carga. Si el panel ya está configurado y todavía tiene esos controles:

1. Abre la página **Configurar** del panel y busca la sección **Panel de control**. En **Aplicación del panel de control**, selecciona **Renderizador integrado (Panel Assistant)** y activa **Filtrado de entidades**.
2. Abre **Entidades** y selecciona **Analizar el panel de control ahora**.
3. Visita todas las pestañas y usa controles, ventanas emergentes y contenido condicional para permitir observar las dependencias en ejecución.
4. Revisa entidades actuales, sugeridas y excluidas. Ancla las necesarias indirectamente por tarjetas o plantillas.
5. Resuelve las comprobaciones del filtro. Acota las reglas amplias o dinámicas cuando puedas, o elige explícitamente y acepta el aviso.
6. Aplica el conjunto, deja que recargue y compara las mismas vistas con las tarjetas de rendimiento de Panel de control.

El aprendizaje automático no demuestra todas las dependencias de tarjetas o plantillas. Una entidad ausente puede dejar una tarjeta obsoleta o indisponible: revisa primero en un panel del que no dependas y mantén desactivado el filtrado hasta que el candidato sea creíble. La suscripción sin filtrar sigue siendo la salida: desactiva **Filtrado de entidades** y recarga.

Si los datos aprendidos o decisiones manuales antiguos ya no describen el panel de control, usa **Restablecer datos aprendidos** en Entidades. Tras confirmar, borra pertenencia aprendida, fijaciones, exclusiones y decisiones de seguridad ignoradas, conserva el filtro activo correcto y empieza otro análisis. El filtro permanece como alternativa mientras se reconstruye el candidato.

En las versiones de desarrollo de la integración Panel Assistant 1.1 que ofrecen **Todos los paneles → Filtro de entidades**, usa esa sección para revisar los resultados del análisis del panel de control y guardar las decisiones en el servidor. Guardar una decisión ahí no la aplica al filtro activo de un panel.

### 2. Aligera el propio panel de control

- Divide uno denso en vistas enfocadas y evita cargar tarjetas innecesarias.
- Prefiere tarjetas integradas si una personalizada anima constantemente, crea un árbol documental grande o ejecuta JavaScript frecuente.
- Observa el procesamiento de interacciones, los fotogramas de animación largos y las recargas del renderizador. Si una vista concentra esos problemas, simplifícala o utiliza el botón de recarga del panel para recuperarte temporalmente mientras localizas la tarjeta que carga más el sistema. Si la entidad nativa de recarga está disponible en Home Assistant, su ID puede tener la forma `button.<panel>_reload`.
- Prueba cámaras y gráficas por separado. Decodificación, consultas históricas y dibujo pueden dominar aunque el filtro funcione correctamente.

### 3. Reduce actualizaciones innecesarias en origen

El filtro protege de entidades no mostradas, pero no abarata una necesaria. Si realmente muestras un medidor de potencia, sensor de distancia Bluetooth, plantilla rápida o entidad diagnóstica ruidosa, reduce su frecuencia donde lo permita su integración. También puede reducir trabajo del registrador y base de datos de toda la instalación.

Sirven los filtros throttle y delta de ESPHome, intervalos de informes Zigbee, ajustes `scan_interval` y actualizaciones de plantillas menos frecuentes. Comprueba que no resten utilidad a una automatización o vista histórica antes de aplicarlos en todas partes.

### 4. Ajusta lo restante al hardware

Los paneles PX30 y RK3566 pueden mostrar bien un panel de control enfocado, pero su rendimiento de un solo hilo es limitado y suelen tener solo 2 GB de RAM. Filtrar elimina trabajo innecesario de estados; no hace gratuitas una cámara enorme, animación compleja o gráfica histórica muy grande. Diseña para el tamaño lógico de pantalla y prueba la vista más pesada, no solo la pestaña inicial. Las [páginas de hardware](/es/hardware/) comparan los paneles compatibles.

## Lista de comprobación

- [ ] El renderizador cubre las necesidades del panel de control, incluidas las notificaciones push de Android de Companion si hacen falta
- [ ] En los paneles con filtrado local, el filtrado automático de entidades está activo, se ha analizado y revisado, y se ha aplicado explícitamente
- [ ] Durante el aprendizaje se usaron todas las pestañas, ventanas emergentes y rutas condicionales
- [ ] Se anclaron o tuvieron en cuenta las dependencias de tarjetas y plantillas
- [ ] Las comprobaciones se resolvieron deliberadamente y no se ignoraron por accidente
- [ ] Se compararon las mismas vistas antes y después con las tarjetas de rendimiento de Panel de control
- [ ] Si la página se bloquea sin filtrar, ambas ejecuciones se recogieron y validaron con el script
- [ ] Se probaron por separado tarjetas pesadas, cámaras y gráficas
- [ ] Se ajustaron en origen las entidades necesarias de alta frecuencia cuando procedía
- [ ] En un NSPanel Pro con Zigbee original se comprobó `guard_process.sh`
- [ ] Se ha probado a recargar y, donde existen controles locales, a desactivar el filtro

## Referencia

### Por qué una instalación grande de Home Assistant puede ralentizar el panel

El frontend mantiene una suscripción WebSocket al estado actual y a cada actualización posterior de las entidades disponibles para el usuario. Sin restringir el conjunto, el renderizador recibe mucho más de lo que usa un panel de pared enfocado. Su hilo principal JavaScript debe analizar mensajes, actualizar el modelo de estados y determinar si cambió algo visible.

Los paneles económicos son especialmente sensibles porque JavaScript, distribución y dibujo dependen mucho de un hilo. Otros núcleos ayudan en otras tareas, pero no eliminan ese retraso. La RAM limitada hace más perturbadora la recolección de basura al crecer la memoria de WebView.

### Síntomas habituales

| Síntoma                                                                                                     | Causa probable                                                                          |
| ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Toques tardíos, navegación lenta o desplazamiento a tirones                                                 | Trabajo del hilo principal por muchos estados, tarjetas pesadas o ambos                 |
| Una vista mucho peor que las demás                                                                          | Tarjetas costosas, decodificación de cámara, datos históricos o árbol documental grande |
| Toda la vista queda en blanco pero permanece la interfaz alrededor                                          | Presión de memoria de WebView o fallo del renderizador                                  |
| Deterioro gradual durante días                                                                              | Crecimiento de memoria, fragmentación o una tarjeta que acumula trabajo                 |
| Las entidades dejan de actualizarse y llegan en ráfaga                                                      | Interrupción WebSocket, reconexión o renderizador incapaz de seguir el ritmo            |
| Paneles similares se comportan distinto                                                                     | Diferencias de contenido, suscripción, WebView, tiempo de actividad o calor             |
| Un NSPanel Pro original da tirones unas diez horas después de arrancar y `guard_process.sh` ocupa un núcleo | Asignación recursiva del supervisor Zigbee que provoca `E2BIG`                          |

La recolección de basura pausa JavaScript periódicamente para recuperar memoria sin uso. Cerca del límite esas pausas se alargan y repiten más, pudiendo privar de tiempo al dibujo aunque el proceso Android no haya fallado.
