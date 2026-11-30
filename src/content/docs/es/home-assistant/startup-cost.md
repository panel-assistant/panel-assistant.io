---
title: Tiempo añadido al arranque
description: Cuánto tiempo añade Panel Assistant al arranque de Home Assistant, cómo se mantiene bajo y cómo se midió.
sourceCommit: ec50b43619228092bc96b7b7df20595761b2a78c
---

Home Assistant espera a que todas las integraciones terminen de configurarse antes de indicar que ha arrancado. Las mediciones de esta página muestran qué parte de esa espera corresponde a Panel Assistant 1.1 y cómo se mantiene al mínimo.

## Cuánto tiempo añade

| Paneles | Todos los paneles responden | Paneles apagados | Paneles que aceptan una conexión y nunca responden |
| ------- | --------------------------- | ---------------- | -------------------------------------------------- |
| 1       | 0.3 s                       | 0.1 s            | 2.6 s (11.7 s en 1.0)                              |
| 10      | 0.3 s                       | 0.1 s            | 2.6 s (11.7 s en 1.0)                              |
| 30      | 0.4 s                       | 0.2 s            | 2.6 s (11.7 s en 1.0)                              |

Cada cifra corresponde al tiempo total de configuración de Panel Assistant que indica Home Assistant y es la mediana de tres arranques de una instalación nueva. Unos 0,14 s corresponden a tareas comunes que se realizan una sola vez, con independencia del número de paneles. El resto depende del panel más lento, porque los paneles se configuran en paralelo. Con paneles que responden, casi todo el tiempo restante es el tiempo de respuesta del propio panel. Añadir paneles apenas alarga la espera. Con 30 paneles, la configuración tardó 0,06 s más que con uno.

En las mismas mediciones, ninguna tarea propia de Panel Assistant bloqueó el bucle de eventos de Home Assistant durante más de 0,03 s seguidos durante la configuración. Así, las demás integraciones que arrancan al mismo tiempo no tienen que esperar.

En una instalación grande de Home Assistant en producción, con unas 200 integraciones y diez paneles, Home Assistant indicó 8,3 s para una compilación de desarrollo de Panel Assistant 1.1 anterior a estos cambios, en un arranque durante el cual se estaba reiniciando uno de los paneles. En 29 reinicios a lo largo de una semana, Panel Assistant superó una vez el umbral de aviso de 10 segundos de Home Assistant.

## Cómo se reduce la espera

- **Los paneles se consultan en paralelo.** Las primeras consultas del estado de funcionamiento y de las actualizaciones de cada panel se ejecutan al mismo tiempo que las de los demás paneles. Las dos consultas de un mismo panel también se ejecutan en paralelo.
- **Un panel que no responde no puede retener el arranque.** La configuración espera como máximo 2,5 s por la primera respuesta de un panel, aproximadamente el doble del mayor tiempo de primera respuesta medido desde un equipo de Home Assistant hasta un panel real. En 1.0, un panel que aceptaba la conexión y nunca respondía retrasaba el arranque de Home Assistant 11,7 s. La consulta continúa en segundo plano y las entidades del panel se actualizan en cuanto responde.
- **Un panel conectado nunca aparece como no disponible.** Si un panel abre su conexión con Home Assistant mientras aún se espera la respuesta de la primera consulta, aparece como conectado inmediatamente.
- **La búsqueda de nuevas versiones no retrasa el arranque.** Se realiza en segundo plano, fuera de la configuración.
- **Una prueba comprueba que este comportamiento se mantiene.** La suite de pruebas de Panel Assistant configura 30 paneles. La prueba falla si un panel que nunca responde retiene la configuración o si esta alcanza el umbral de 10 segundos que activa el aviso de configuración lenta de Home Assistant. El límite se comprueba tanto con paneles que responden como con paneles que nunca responden.

Cada vez que Home Assistant arranca, Panel Assistant escribe una línea de nivel info en el registro con su tiempo de configuración, el número de paneles, el panel más lento y cuántos paneles seguían sin responder al terminar la espera. Home Assistant oculta por defecto las líneas de este nivel. Para verla, añade este bloque a `configuration.yaml`.

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

## Cómo se midió

- **Producción, solo lectura.** Se consultaron los tiempos de configuración de Home Assistant a través de su API WebSocket (`integration/setup_info`) y el registro de Core de 29 reinicios a lo largo de una semana. El tiempo de respuesta de la API local de cada panel se midió tres veces desde el equipo de Home Assistant.
- **Desarrollo.** Se usó una instalación nueva de Home Assistant con la misma versión que la suite de pruebas. Se inició tres veces por cada cantidad de entradas de Panel Assistant (1, 10 y 30), con paneles simulados en la misma máquina. Los paneles simulados respondían con el retardo medido desde el equipo de producción, rechazaban la conexión (panel apagado) o la aceptaban y nunca respondían (panel bloqueado). Una pequeña integración auxiliar registró las fases de configuración de Panel Assistant, los retrasos del bucle de eventos y todas las solicitudes que recibieron los paneles simulados. Una ejecución de depuración registró cada callback del bucle de eventos que tardó más de 0,02 s.
- **Importaciones.** Cargar el código de Panel Assistant tarda unos 0,45 s. La mayor parte corresponde a la biblioteca de transmisión de audio que usan las funciones de voz. Home Assistant carga el código en un hilo de trabajo, fuera del bucle de eventos. La carga sigue realizándose durante la configuración. Home Assistant acepta conexiones de paneles antes de terminar de arrancar. Si un panel se conecta antes de que el servidor de voz esté disponible, esa conexión se queda sin transmisión de voz.
