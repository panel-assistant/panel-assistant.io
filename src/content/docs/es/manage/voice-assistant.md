---
title: Asistente de voz
description: Activa el asistente de voz del panel para Assist de Home Assistant, elige palabras de activación y flujos, y resuelve problemas habituales.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Un panel con micrófono puede recibir órdenes de voz para [Assist](https://www.home-assistant.io/voice_control/) de Home Assistant y responder en voz alta.

<a id="turn-it-on"></a>

## Cómo activarlo

Necesitas un flujo de Assist con conversión de voz a texto y de texto a voz. Home Assistant llama asistente a cada flujo y puede que el que crea para ti no tenga ninguna de las dos funciones. Para añadirlas, sigue la [documentación de Assist de Home Assistant](https://www.home-assistant.io/voice_control/).

1. Utiliza **Visitar** en la página del dispositivo del panel en Home Assistant y abre **Configurar**.
2. En la tarjeta **Voz**, activa **Asistente de voz**. Puede que ya esté activado tras una instalación nueva.
3. Elige las palabras de activación:
   - **Si la tarjeta Voz muestra Cambiar en Todos los paneles**, abre **Todos los paneles → Ajustes** en la barra lateral de Panel Assistant. Marca las palabras de activación en la tarjeta **Asistente de voz**.
   - **En caso contrario**, márcalas en **Palabras de activación** en la tarjeta **Voz** del panel.
4. Para asignar a una palabra de activación su propio flujo, por ejemplo en otro idioma, despliega los ajustes avanzados de esa tarjeta. En la tarjeta **Voz** del panel, utiliza **Flujos por palabra de activación**.

Si no aparece el interruptor **Asistente de voz**, el panel no informa de que tenga micrófono. Puede que la [página de hardware](/es/hardware/) de tu panel indique qué micrófono y altavoz tiene.

Desactiva **Asistente de voz** para que el panel deje de escuchar la palabra de activación. Otra función, como el audio ambiental de la cámara, puede seguir utilizando el micrófono.

Para que el panel deje de escuchar por completo, utiliza [**Silenciar micrófono**](#settings) (Panel Assistant 1.1 con la app del panel 1.1). Con la app del panel 1.0, desactiva **Asistente de voz** y, si aparece, **Cámara** en la página **Configurar**.

<a id="wake-words-and-pipelines"></a>

## Palabras de activación y flujos

El panel incluye **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** y **Alexa**. Puedes utilizar varias a la vez o añadir y [ajustar](/es/manage/custom-wake-words/#testing-and-tuning) [palabras de activación personalizadas](/es/manage/custom-wake-words/). Cada palabra de activación utiliza el flujo preferido de Home Assistant salvo que elijas otro.

- **Panel Assistant 1.1 con la app del panel 1.1:** los paneles con micrófono comparten una lista de palabras de activación y flujos. La lista inicial reúne las palabras que ya utilizan esos paneles, por lo que un panel puede empezar a escuchar una palabra nueva. Una vez creada la lista, ya no puedes cambiar las palabras de activación desde los ajustes de la entidad Assist.
- **App del panel 1.0:** cada panel conserva sus propias palabras de activación y flujos en su página Configurar.
- **Panel Assistant 1.0:** también puedes cambiar las palabras de activación, pero no sus flujos, en **Configuración > Asistentes de voz**.

El propio panel detecta las palabras de activación. Mientras el asistente de voz espera a oír una, no envía audio a Home Assistant.

Tras la activación, envía audio hasta que terminas de dar la orden. Si está activada la opción [**Guardar clips de activación**](#wake-clips), también envía los 3 segundos previos a la activación.

A partir de 1.1.0-rc2, **Voz de nueva generación** en Home Assistant Labs también hace que el panel envíe esos 3 segundos. En ese caso, di la palabra de activación y el comando sin hacer una pausa entre ambos. El panel no reproduce ningún sonido de activación.

Las preguntas de seguimiento, las conversaciones iniciadas por una automatización y el botón Assist del panel de control no necesitan palabra de activación. La grabación desde el panel de control y el audio ambiental de la cámara también pueden utilizar el micrófono.

<a id="during-a-conversation"></a>

## Durante una conversación

El panel emite un breve tono y muestra una onda cuando oye una palabra de activación. Los bordes de la pantalla emiten pulsos de luz de un color que identifica el flujo. Si el agente hace una pregunta de seguimiento, el panel vuelve a escuchar sin necesidad de repetir la palabra de activación. Una luz naranja fija en los bordes de la pantalla indica que se está reproduciendo un anuncio o que está sonando una llamada.

En Panel Assistant 1.1, los reproductores multimedia que estén reproduciendo contenido en el área del panel bajan de volumen o se silencian y después recuperan su estado anterior. Para evitarlo, abre el paso **Voz** de las opciones del panel en Home Assistant. Desactiva **Bajar el volumen de otros reproductores de esta área mientras el panel escucha**.

Si dos dispositivos notifican la misma palabra de activación en un intervalo de dos segundos, solo uno responde, aunque estén en áreas distintas. Entre los paneles de una misma área con la versión 1.1.0-rc2 de la aplicación del panel, responde el que mejor la haya oído.

Para elegir cuál responde, asigna a cada uno una palabra de activación diferente. Si comparten la lista de **Todos los paneles**, desactiva **Asistente de voz** en el que no deba responder.

<a id="announcements-and-starting-a-conversation"></a>

## Anuncios e inicio de conversaciones

Estas acciones requieren que **Asistente de voz** esté activado:

- **`assist_satellite.announce`** reproduce un mensaje hablado, opcionalmente precedido de un breve tono.
- **`assist_satellite.start_conversation`** pronuncia un mensaje inicial y después escucha la respuesta. El agente de conversación debe admitir esta función y el agente integrado de Home Assistant no la admite.

Si el panel no tiene micrófono o el asistente de voz está desactivado, utiliza la [conversión de texto a voz](/es/manage/text-to-speech/#use-a-text-to-speech-voice).

A partir de 1.1.0-rc2, la tarjeta **Panel Assistant Anuncio** permite enviar anuncios a tus paneles o llamarlos. Para hacerlo desde un teléfono u ordenador, debes abrir Home Assistant mediante HTTPS, incluso en casa. El panel de control del propio panel no necesita HTTPS.

<a id="the-dashboards-own-assist-button"></a>

## El botón Assist del panel de control

A partir de la versión 1.1 de la app del panel, el propio botón Assist de Home Assistant puede iniciar el asistente de voz del panel tanto por HTTP como por HTTPS. **Asistente de voz** debe estar activado y el micrófono debe poder utilizarse. En caso contrario, Home Assistant abre su propio cuadro de diálogo de Assist. Si el micrófono está silenciado, el panel indica que no puede escuchar.

A partir de la versión 1.1 de la app del panel, una página del panel de control puede grabar si Home Assistant se carga mediante HTTPS. Mientras una página graba, se pausa la detección de la palabra de activación. Para impedir que el panel de control grabe, desactiva **Micrófono del panel de control** en Configurar → Panel de control.

<a id="settings"></a>

## Ajustes

Despliega los ajustes avanzados de la tarjeta **Voz** para ver estas opciones:

- **Sensibilidad de activación:** Baja, Normal o Alta. Con Alta, el panel se activa con más facilidad, pero también se activa por error con más frecuencia.
- **Ganancia del micrófono (dB):** auméntala si el panel se activa pero entiende mal las órdenes desde el otro lado de la habitación.
- **Fuente de audio:** déjala en **Reconocimiento de voz** salvo que te indiquen lo contrario.

Panel Assistant 1.1 y la app del panel 1.1 añaden estos ajustes a la tarjeta Voz:

- **Silenciar micrófono:** impide que el panel use el micrófono para detectar la palabra de activación, para Assist, para el audio ambiental de la cámara o para las páginas del panel de control. También aparece como interruptor en el dispositivo del panel en Home Assistant.
- **Sensor de ruido ambiental** (desactivado por defecto): muestra el sensor Nivel de ruido de la sala, que indica cuántos decibelios supera el ruido ambiental el nivel de referencia del propio panel en silencio. No se graba ni se envía audio. El sensor utiliza el micrófono incluso con el asistente de voz desactivado.
- **Volumen de voz adaptativo** (desactivado por defecto): reproduce las respuestas y los anuncios a menor volumen cuando hay poco ruido en la habitación. Requiere que el sensor de ruido ambiental esté activado. **Volumen adaptativo con poco ruido (%)** fija ese volumen, que por defecto es el 70 % del volumen del panel.

<a id="wake-clips"></a>

## Clips de activación

**Guardar clips de activación** te permite oír qué activó el panel. Envía a Home Assistant los 3 segundos de audio previos a cada activación que inicia una conversación.

Requiere Panel Assistant 1.1 y la app del panel 1.1. La opción solo aparece mientras el panel está conectado a Panel Assistant.

1. En el propio panel o en su página Configurar en Panel Assistant, despliega los ajustes avanzados de la tarjeta **Voz**.
2. Elige si quieres guardar clips durante 1 hora, 1 día o 7 días. Pasado ese plazo, la recopilación se detiene automáticamente.
3. En la página Configurar de Panel Assistant, reproduce, descarga o elimina los clips.

Home Assistant elimina cada clip unos 30 días después de recibirlo. Los clips no se incluyen en las copias de seguridad de Home Assistant.

<a id="troubleshooting"></a>

## Resolución de problemas

**El panel nunca se activa.** Comprueba que **Asistente de voz** esté activado y que tu palabra de activación esté marcada. Después, establece [**Sensibilidad de activación**](#settings) en Alta.

**Se activa, pero no entiende la orden o muestra «No te he entendido».** Comprueba que el flujo de la palabra de activación tenga conversión de voz a texto y de texto a voz. Después, aumenta un poco la [**Ganancia del micrófono (dB)**](#settings).

**La entidad Assist no está disponible o está deshabilitada.** Comprueba que el panel esté conectado a Home Assistant y que **Asistente de voz** esté activado. Panel Assistant deshabilita la entidad cuando un panel compatible y conectado informa de que la voz está desactivada.
