---
title: Brillo adaptativo
description: Deja que el panel aprenda la iluminación de su habitación y ajuste por sí mismo el brillo de la pantalla, sin ninguna automatización de Home Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

El brillo adaptativo aprende el patrón habitual de luz ambiental alrededor del panel y ajusta la pantalla en consecuencia. Está desactivado de forma predeterminada.

<a id="turn-it-on"></a>

## Actívalo

1. Selecciona **Visitar** en la página del dispositivo del panel en Home Assistant y abre **Configurar**.
2. Busca la tarjeta **Pantalla**. Si no aparece **Fuente de luz ambiental**, selecciona **Avanzado** en la parte superior de la página.
3. Deja **Fuente de luz ambiental** en blanco para usar el sensor de luz del propio panel. Si el panel no tiene sensor, el sensor no es adecuado o hay otro mejor situado, selecciona la entidad de iluminancia de otro sensor de Home Assistant.
4. Activa **Brillo automático**.

Sin una fuente de luz que funcione, el brillo adaptativo no está disponible. Cambiar el brillo de la pantalla no requiere root, pero la posibilidad de leer el sensor de luz del propio panel puede depender del modelo.

![La pestaña Configurar de la interfaz web del panel, con la tarjeta Pantalla que muestra la fuente de luz ambiental, Brillo automático, Nivel mínimo, Nivel máximo, Sensibilidad y el gráfico diario de aprendizaje de luz ambiental](/screenshots/ui-configure-dark.png)

El panel aprende la iluminación habitual de cada momento del día a partir de las lecturas de hasta siete días. Con una entidad de Home Assistant, puede empezar con hasta siete días del historial registrado de esa entidad.

<a id="tune-it"></a>

## Ajústalo

Estos ajustes avanzados aparecen al activar **Brillo automático**. Si no aparecen, selecciona **Avanzado** en la parte superior de la página.

- **Nivel mínimo** establece el nivel más bajo que elegirá el control automático, del 4% al 99%. Súbelo si la pantalla queda demasiado oscura.
- **Nivel máximo** limita el brillo automático, del 5% al 100%, por encima del mínimo seleccionado. Bájalo si la pantalla brilla demasiado.
- **Sensibilidad**, con un valor predeterminado del 50%, determina cuánto se ajusta el brillo de la pantalla ante un cambio duradero o brusco respecto a la iluminación habitual. Bájala si el brillo cambia de golpe al encender una lámpara. Al 0%, la pantalla sigue únicamente el patrón aprendido.

Ninguno de los dos niveles limita el brillo manual. Durante la fase inicial de aprendizaje, la pantalla se ajusta a la luz medida independientemente del valor de **Sensibilidad**.

El gráfico de siete días muestra el rango observado, el nivel de referencia aprendido y el nivel propuesto.

<a id="change-brightness-by-hand"></a>

## Cambia el brillo manualmente

Tras un cambio manual, el control automático apenas influye al principio y recupera el control total de forma gradual a lo largo de cuatro horas. Selecciona **Reanudar modo totalmente automático** en **Configurar** para recuperarlo de inmediato.

<a id="start-learning-again"></a>

## Reinicia el aprendizaje

Después de mover el panel, selecciona **Restablecer historial aprendido**, junto a **Reanudar modo totalmente automático**. Haz lo mismo cuando la iluminación de la última semana ya no refleje la habitual de la habitación.

Tras la confirmación, se eliminan los siete días de historial de luz ambiental correspondientes a la fuente de luz, la ubicación y la zona horaria actuales. La fuente de luz y el ajuste de **Brillo automático** se mantienen sin cambios.

Al cambiar la fuente de luz, se inicia un historial independiente. Lo mismo ocurre si la ubicación o la zona horaria cambian de forma significativa en Home Assistant.

<a id="use-it-from-home-assistant"></a>

## Úsalo desde Home Assistant

Si está disponible en tu panel, `switch.<panel>_auto_brightness` activa y desactiva el brillo adaptativo. Cambiar `light.<panel>_screen` cuenta como un cambio manual.
