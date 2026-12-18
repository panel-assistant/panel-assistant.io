---
title: Asistente de voz
description: Convertir el micrófono del panel en un asistente de voz para Assist en Home Assistant, palabras de activación, flujos, anuncios y resolución de problemas.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Un panel con micrófono puede actuar como asistente de voz para [Assist](https://www.home-assistant.io/voice_control/) en Home Assistant. Escucha una palabra de activación, transmite tu orden a Home Assistant y reproduce la respuesta por el altavoz del panel. No hay que añadir otro dispositivo: el asistente de voz es una entidad `assist_satellite.<panel>` en el dispositivo que ya tiene el panel en Home Assistant y el audio viaja por la misma conexión que ya utiliza el panel.

:::note
La tarjeta Voz se ofrece cuando el perfil del dispositivo declara un micrófono o cuando Android detecta un micrófono integrado en un panel cuyo perfil no lo especifica. Un micrófono sin verificar debe superar la comprobación de captura del panel antes de empezar a escuchar. Un perfil que declare explícitamente que no hay micrófono no ofrece Voz.
:::

## Activarlo

La voz está activada de forma predeterminada en una instalación nueva cuando el perfil del dispositivo declara un micrófono. Se conservan los ajustes ya guardados. En los demás paneles donde se ofrece la tarjeta Voz, activa **Asistente de voz** para utilizarla. Desactívalo si no quieres que el panel escuche una palabra de activación.

1. Utiliza **Visitar** en la página del dispositivo del panel en Home Assistant y abre **Configurar** (por ejemplo, `http://<panel>:8888/` con el puerto predeterminado).
2. En la tarjeta **Voz**, activa **Asistente de voz**.
3. Marca cada palabra que quieras que escuche el panel en **Palabras de activación**.
4. En **Flujos de palabra de activación**, elige qué flujo de Assist debe utilizar cada palabra marcada.

Con el asistente de voz desactivado, se liberan sus reservas de micrófono. Cuando un panel compatible y conectado informa de que la voz está desactivada, la integración Panel Assistant deshabilita su entidad Assist en Home Assistant. Otra función activada, como el audio ambiental de la cámara, puede seguir utilizando el micrófono.

## Palabras de activación y flujos

El panel incluye cuatro palabras de activación: **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** y **Alexa**. Puedes activar varias a la vez y asignar a cada una un flujo de Assist diferente, para que una responda en otro idioma o recurra a otro agente de conversación. Dejar una palabra en su opción predeterminada utiliza el flujo que Home Assistant considere preferido en ese momento. Si más adelante se elimina un flujo asignado, esa palabra también vuelve al flujo preferido.

También puedes cambiar las palabras activas desde el propio Home Assistant: los ajustes de la entidad Assist, en **Configuración > Asistentes de voz** o en la página del dispositivo del panel, muestran la misma lista y envían los cambios al panel. El flujo de cada palabra se establece en la página Configurar del panel.

La detección de palabras de activación se ejecuta en el panel, no en la nube ni en el servidor de Home Assistant. El panel solo empieza a enviar audio a Home Assistant cuando oye una palabra de activación y únicamente mientras la conversión de voz a texto sigue recibiendo tu orden; deja de enviar en cuanto Home Assistant informa de que la orden ha terminado. La excepción es **Guardar clips de activación**. Mientras esté activada esta opción, el panel también envía los 3 segundos de audio previos a cada activación que inicia una conversación, para que puedas oír qué la desencadenó. Consulta [Clips de activación](#clips-de-activación).

¿Quieres una palabra que no aparece en esta lista? Consulta [Palabras de activación personalizadas](/es/manage/custom-wake-words/).

## Qué muestra el panel

Un breve tono y una onda indican el momento en que el panel oye una palabra de activación. Mientras escucha, piensa o responde, los bordes de la pantalla adquieren un tono suave que pulsa lentamente. El color identifica qué flujo está respondiendo: Panel Assistant asigna un color a cada flujo la primera vez que lo utiliza algún panel y conserva esa asociación, de modo que el mismo flujo tiene el mismo aspecto en todos los paneles de la casa. Aquí no hay nada que configurar.

Si el agente de conversación del flujo hace una pregunta de seguimiento, el panel vuelve a escuchar por sí solo, sin necesidad de repetir la palabra de activación.

En Panel Assistant 1.1, si Home Assistant transmite la respuesta hablada en continuo, el panel puede empezar a hablar en cuanto recibe el primer audio. Si el agente hace una pregunta de seguimiento, el panel vuelve a escuchar al terminar la respuesta.

## Anuncios e inicio de conversaciones

Una vez activado el asistente de voz, `assist_satellite.announce` pronuncia un mensaje en el panel desde cualquier automatización o script, opcionalmente precedido de un breve tono. `assist_satellite.start_conversation` pronuncia un mensaje inicial y después escucha la respuesta; Home Assistant solo lo permite con un agente de conversación que admita iniciar una conversación por sí mismo, lo que no admite el agente integrado de Home Assistant. Ambos servicios requieren que el asistente de voz esté activado. Si el panel no tiene micrófono o el asistente de voz está desactivado, usa el reproductor multimedia del panel con cualquier voz de texto a voz. Consulta [Texto a voz](/es/manage/text-to-speech/#usar-una-voz-de-texto-a-voz).

## Otros reproductores de la habitación

En Panel Assistant 1.1, el paso **Voz** de las opciones del panel en Home Assistant incluye **Bajar el volumen de otros reproductores de esta área mientras el panel escucha**, activado por defecto. Se baja el volumen o se silencian los reproductores de cualquier integración que estén reproduciendo en el área del panel durante la conversación y después se restablece su estado anterior. Solo el panel que gana la detección de la palabra de activación baja el volumen de la habitación.

## Varios asistentes en una habitación

Si dos dispositivos notifican la misma palabra de activación a Assist en la misma instancia de Home Assistant en un intervalo de dos segundos, Assist ignora la segunda notificación. Esto se aplica aunque estén en áreas distintas. Asigna una palabra de activación diferente a cada dispositivo para elegir con la voz cuál responde.

<a id="the-dashboards-own-assist-button"></a>

## El botón Assist del panel de control

A partir de la versión 1.1 de la app del panel, al tocar el propio botón Assist de Home Assistant puedes iniciar el asistente de voz del panel tanto por HTTP como por HTTPS, si **Asistente de voz** está activado y se puede usar el micrófono. Si el panel no ofrece Assist de forma nativa, Home Assistant abre su propio cuadro de diálogo de Assist.

Para grabar desde el navegador, Home Assistant debe cargarse mediante HTTPS. Solo las páginas del mismo origen que Home Assistant pueden usar el micrófono. Los sitios de otros orígenes no pueden grabar aunque estén incrustados en el panel de control. Mientras una página graba, se pausa la detección de la palabra de activación y se reanuda al terminar la grabación.

Para impedir que el navegador grabe, desactiva **Micrófono del panel de control** en Configurar → Panel de control. Este ajuste solo controla la grabación desde el navegador.

## Ajustes

La tarjeta Voz incluye algunas opciones de ajuste además de la lista de palabras:

- **Sensibilidad de activación:** Baja, Normal o Alta. Alta reduce el umbral del modelo, de modo que el panel se activa con más facilidad, pero también aumenta la probabilidad de activaciones falsas; Baja requiere una coincidencia más clara antes de activarse.
- **Ganancia del micrófono (dB):** amplifica únicamente el audio enviado a Home Assistant para transcribirlo, nunca el que analiza el detector de la palabra de activación. Auméntala si la palabra activa el panel de forma fiable pero las órdenes desde el otro lado de la habitación se pierden o se entienden mal.
- **Fuente de audio:** la fuente de audio de Android utilizada para capturar el micrófono. Déjala en su valor predeterminado (`voice_recognition`) salvo que te indiquen lo contrario.

Panel Assistant 1.1 y la app del panel 1.1 añaden estos ajustes a la tarjeta Voz.

- **Silenciar micrófono** detiene toda la escucha en el panel, incluida la detección de la palabra de activación, Assist, el audio ambiental de la cámara y las páginas del panel de control. Las llamadas en el panel de control, por ejemplo desde una tarjeta de intercomunicador, siguen conectadas y solo envían silencio, así que Android puede seguir indicando que el micrófono está en uso. También aparece como interruptor en el dispositivo del panel en Home Assistant y se puede usar en una automatización. El control de silencio del propio Android es independiente en los paneles que lo tienen.
- **Sensor de ruido ambiental** (desactivado por defecto) indica en Home Assistant el nivel sonoro de la habitación mediante un sensor **Nivel de ruido de la sala**, en decibelios por encima del nivel de silencio del propio panel. El panel solo envía el valor numérico, sin grabar ni enviar audio. Si el asistente de voz está desactivado, el micrófono se abre únicamente para medir el ruido.
- **Volumen de voz adaptativo** (desactivado por defecto) usa la medición del ruido ambiental para reproducir las respuestas habladas y los anuncios a menor volumen cuando la habitación está en silencio y subir al volumen del panel cuando hay ruido. Requiere activar el sensor de ruido ambiental. La música y otros contenidos multimedia mantienen el volumen del panel. **Volumen adaptativo en una habitación silenciosa (%)** fija el volumen en silencio, que por defecto es el 40 % del volumen del panel.

## Clips de activación

**Guardar clips de activación** guarda los 3 segundos de audio previos a cada activación que inicia una conversación y los envía a Home Assistant, para que puedas oír qué la desencadenó, por ejemplo cuando el panel se activa por error o cuando estás [entrenando una palabra de activación](/es/manage/custom-wake-words/#pruebas-y-ajustes). Requiere Panel Assistant 1.1 y la app del panel 1.1. La opción solo está disponible mientras el panel esté conectado a Panel Assistant.

En la tarjeta Voz, fija la hora de finalización de la recopilación eligiendo un plazo de 1 hora, 1 día o 7 días. La recopilación termina automáticamente cuando vence el plazo. Home Assistant elimina cada clip 30 días después de grabarlo. Los clips quedan fuera de las copias de seguridad de Home Assistant. En la página Configurar del panel en Panel Assistant, puedes reproducir o eliminar cada clip, o descargarlos o eliminarlos todos. Cada clip indica la palabra de activación, su puntuación y si a continuación hubo una orden. Solo el propietario del panel puede activar esta función. Panel Assistant, los perfiles y los ajustes importados no pueden activarla.

## Resolución de problemas

**El panel nunca se activa.** Confirma que **Asistente de voz** esté activado y que la palabra que pronuncias esté marcada en **Palabras de activación**. Prueba **Sensibilidad de activación: Alta** y habla desde donde utilizarías normalmente el panel, no justo al lado del micrófono.

**Se activa, pero no entiende la orden.** Aumenta un poco la **Ganancia del micrófono (dB)** y vuelve a probar; esto solo afecta al audio enviado para transcripción, así que no hará que el panel se active con más facilidad. Si entrenas tu propia palabra, el registro del panel también muestra las detecciones cercanas al umbral con su puntuación, la forma más directa de saber si una palabra no detectada estuvo cerca de activarlo o muy lejos. Consulta [Palabras de activación personalizadas](/es/manage/custom-wake-words/#pruebas-y-ajustes).

**La entidad Assist no está disponible o está deshabilitada.** Comprueba que el panel esté conectado a Home Assistant y que **Asistente de voz** esté activado. Con la versión 1.0.0 o posterior tanto de la app del panel como de la integración, volver a habilitar la entidad Assist en Home Assistant puede activar la voz en un panel compatible y conectado. Esto funciona si la integración deshabilitó la entidad porque la voz estaba desactivada. También puedes activar **Asistente de voz** desde la página **Configurar** del panel si la opción está disponible.
