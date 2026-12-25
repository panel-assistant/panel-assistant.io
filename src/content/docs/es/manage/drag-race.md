---
title: La carrera
description: Dos paneles de pared idénticos, el mismo panel de control y las mismas pulsaciones al mismo tiempo. Uno ejecuta la aplicación Companion de Home Assistant con el motor web del firmware de los paneles. El otro ejecuta Panel Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant completó las siete pulsaciones en aproximadamente la mitad del tiempo que tardó la aplicación Companion de Home Assistant. En la prueba se usaron dos paneles Sonoff NSPanel Pro 86. Para medir el rendimiento de tu propio panel una vez que ejecute Panel Assistant, sigue las instrucciones de [Rendimiento](/es/manage/performance/).

<a id="rendering"></a>

## Renderizado

![Vídeo A: el primer panel con la aplicación Companion y el segundo con Panel Assistant, compitiendo al mismo tiempo](/screenshots/drag-race-film-a.gif)

Las siete pulsaciones corresponden a tres cambios de página, una vuelta al inicio y tres pulsaciones en una tarjeta de luz. Cada vídeo muestra la ejecución con el tiempo intermedio de las tres realizadas.

|                                                         | Aplicación Companion, motor web del firmware | Panel Assistant, su propio motor web |
| ------------------------------------------------------- | -------------------------------------------- | ------------------------------------ |
| Siete pulsaciones, mediana de tres ejecuciones          | 11,7 s                                       | 6,4 s                                |
| Siete pulsaciones, paneles intercambiados               | 14,3 s                                       | 6,1 s                                |
| Procesador utilizado por los procesos de dibujo         | 1,3 a 1,5 núcleos                            | 0,4 a 0,6 núcleos                    |
| Frecuencia de fotogramas del panel de control en reposo | 5 fotogramas por segundo                     | 59 fotogramas por segundo            |
| Entidades que seguía la página                          | 4118                                         | 54                                   |

El [filtro de entidades](/es/manage/performance/) de Panel Assistant estaba activado, por lo que la página solo seguía las entidades que mostraba. También eran distintos el motor web y el renderizador del panel de control, así que los tiempos comparan las configuraciones completas, no solo las aplicaciones.

Para el segundo vídeo, los paneles intercambiaron sus funciones.

![Vídeo B: los paneles intercambiados, el segundo con la aplicación Companion y el primero con Panel Assistant](/screenshots/drag-race-film-b.gif)

<a id="the-first-tap"></a>

## La primera pulsación

Cuando un panel tarda en reaccionar, piensas que no has acertado y vuelves a pulsar. Entonces se registran ambas pulsaciones, así que la luz se enciende y se apaga de inmediato. Con Panel Assistant, la luz apareció encendida 0,3 s después de una sola pulsación en las tres tomas.

![La doble pulsación: se pulsa la misma luz en ambos paneles y, como haría cualquiera, se vuelve a pulsar tras un segundo sin reacción](/screenshots/drag-race-double-press.gif)

Se pulsa la misma luz en ambos paneles. Si nada ha cambiado tras un segundo, se vuelve a pulsar, hasta un máximo de tres pulsaciones.

| Tiempo hasta que la luz apareció encendida | Aplicación Companion                                                     | Panel Assistant           |
| ------------------------------------------ | ------------------------------------------------------------------------ | ------------------------- |
| Toma grabada                               | 15,2 s, tras tres pulsaciones                                            | 0,3 s, tras una pulsación |
| Otra toma                                  | 7 s, tras una pulsación                                                  | 0,3 s, tras una pulsación |
| Otra toma                                  | No apareció encendida tras tres pulsaciones. La página seguía cargándose | 0,3 s, tras una pulsación |

<a id="how-it-was-measured"></a>

## Cómo se midió

- **Fecha:** 25 de octubre de 2026.
- **Paneles:** dos Sonoff NSPanel Pro 86, con un Rockchip PX30 de cuatro núcleos y una pantalla de 480 por 480.
- **Home Assistant:** un sistema en producción con unas 4100 entidades y unos 20 cambios de estado por segundo.
- **Panel de control:** dos copias idénticas salvo por la luz que controlaba una de las tarjetas.
- **Aplicación Companion:** versión 2026.6.5 con el motor web del firmware, Chromium 107.
- **Panel Assistant:** un motor web compatible, Chromium 138.
- **Medición del tiempo:** desde la pulsación simultánea en ambos paneles hasta que la pantalla deja de cambiar.
- **Elementos excluidos:** una tarjeta de música que descargaba letras de internet y la página de la cámara en directo.
