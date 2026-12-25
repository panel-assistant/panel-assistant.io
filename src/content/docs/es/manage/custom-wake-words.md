---
title: Palabras de activación personalizadas
description: Importa un modelo microWakeWord en tus paneles, pruébalo, ajústalo o entrena el tuyo.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Necesitas dos archivos. Uno es el manifiesto, un pequeño archivo `.json` que describe el modelo. El otro es el modelo [microWakeWord](https://github.com/kahrendt/microWakeWord) cuantizado y de procesamiento continuo, un archivo `.tflite`.

Descarga los dos archivos del mismo modelo de una fuente de confianza, como `models/v2/` en el [repositorio de modelos de activación de ESPHome](https://github.com/esphome/micro-wake-word-models). O [entrena tu propio modelo](#training-a-model).

<a id="importing-the-model"></a>

## Importar el modelo

En un panel con micrófono, abre **Configurar**. Si la tarjeta **Voz** muestra **Cambiar en «Todos los paneles»**, importa el modelo para todos los paneles. De lo contrario, impórtalo en un solo panel.

<a id="on-all-panels-panel-assistant-11"></a>

### En todos los paneles (Panel Assistant 1.1)

1. En la barra lateral de Panel Assistant, abre **Todos los paneles → Ajustes**.
2. Despliega los ajustes avanzados de la tarjeta **Asistente de voz**. En **Añadir una palabra de activación**, elige **Importar una palabra de activación ya entrenada…** y pulsa **Añadir**.
3. Selecciona juntos los archivos `.json` y `.tflite`.
4. Comprueba que la nueva palabra esté marcada en **Palabras de activación** y elige su [flujo](/es/manage/voice-assistant/#wake-words-and-pipelines) en **Inicia** en esa misma tarjeta.

Panel Assistant envía el modelo a los paneles compatibles con micrófono que siguen los ajustes de voz compartidos a medida que se conectan.

El ID de la palabra de activación se obtiene del nombre del archivo `.json`. Si ya hay otros archivos con ese ID, sigue los pasos de [Sustituir una palabra de activación compartida](#replacing-a-shared-wake-word).

<a id="on-one-panel"></a>

### En un solo panel

Si importas el modelo desde la barra lateral de Panel Assistant, también se comparte con otros paneles compatibles con micrófono. La importación puede sustituir un modelo compartido con el mismo ID. Para importarlo solo en este panel, abre el panel directamente en `http://<panel>:8888`.

1. En la página **Configurar** del panel, busca **Importar palabra de activación entrenada** en los ajustes avanzados de la tarjeta **Voz**.
2. Selecciona juntos los archivos `.json` y `.tflite` y pulsa **Importar**. Si has abierto directamente desde otro dispositivo un panel en modo reforzado, aprueba la importación en ese panel.
3. Marca la palabra de activación en **Palabras de activación** y elige su flujo en **Flujos de palabra de activación**. En la versión 1.0, hazlo en cada panel que deba usarla.

Aquí el ID se obtiene del nombre del archivo `.tflite`. Debe empezar por una letra y no puede coincidir con el ID de una palabra de activación incluida de fábrica. Si vuelves a importar el mismo ID, se sustituye la copia anterior, salvo que el panel no pueda ejecutar el nuevo modelo.

El manifiesto puede ocupar hasta 16 KiB y el modelo hasta 2 MiB.

<a id="if-a-panel-does-not-take-the-model"></a>

### Si un panel no acepta el modelo

En Reparaciones de Home Assistant, busca [Palabra de activación conservada](/es/home-assistant/repairs/#wake-word-kept) o [Palabra de activación rechazada](/es/home-assistant/repairs/#wake-word-refused). Si el panel no está conectado, puede que no aparezca ninguna reparación.

<a id="replacing-a-shared-wake-word"></a>

### Sustituir una palabra de activación compartida

En Panel Assistant 1.1:

1. Cambia el nombre del archivo `.json`. No basta con cambiar el del archivo `.tflite`.
2. Abre **Todos los paneles → Ajustes** e importa ambos archivos en los ajustes avanzados de la tarjeta **Asistente de voz**.
3. En **Inicia**, elige para la nueva palabra la misma opción que para la anterior y desmarca la anterior. Si ambas tienen el mismo nombre, la anterior aparece encima de la nueva.
4. Cuando la nueva palabra funcione en tus paneles, selecciona **Eliminar** para la anterior. Esto la elimina de todos los paneles. Si la nueva no funciona, vuelve a marcar la anterior y a elegir su opción en **Inicia**.

<a id="testing-and-tuning"></a>

## Pruebas y ajustes

1. En Panel Assistant 1.1, abre **Todos los paneles → Registros** y filtra por el registro **Aplicación** del panel. En la versión 1.0, abre `http://<panel>:8888/logs`.
2. Muestra los mensajes de nivel **Información** y di la palabra de activación mientras el asistente de voz escucha.
3. Busca un intento cercano al umbral, es decir, una puntuación que se quede por debajo de él. Un ejemplo es `wake word my_wake_word heard at 0.86, short of its cutoff`.

**Las puntuaciones suelen quedarse justo por debajo del umbral:** aumenta la **Sensibilidad de activación** en la tarjeta **Voz**. También puedes reducir un poco `probability_cutoff` en el manifiesto.

**El asistente se activa por error:** reduce la **Sensibilidad de activación** o aumenta `probability_cutoff`. En Panel Assistant 1.1, usa los [clips de activación](/es/manage/voice-assistant/#wake-clips) para oír qué lo activó.

**No aparece ningún intento cercano al umbral:** comprueba que el micrófono funciona y que la palabra de activación está seleccionada. Las puntuaciones muy bajas no se registran.

**El reconocimiento sigue siendo deficiente:** vuelve a entrenar el modelo con muestras más variadas.

Si cambias el manifiesto o el modelo, vuelve a importar ambos archivos. Para una palabra de activación compartida en la versión 1.1, sigue los pasos de [Sustituir una palabra de activación compartida](#replacing-a-shared-wake-word).

<a id="training-a-model"></a>

## Entrenar un modelo

Sigue el [cuaderno de entrenamiento de microWakeWord](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) de Kevin Ahrendt. Tú defines la frase y el cuaderno genera muestras habladas, entrena el modelo y exporta un archivo `.tflite`. Después, [escribe el manifiesto](#writing-the-manifest).

El cuaderno indica que los modelos entrenados con sus conjuntos de datos de ejemplo son adecuados para uso personal y no comercial.

<a id="writing-the-manifest"></a>

## Escribir el manifiesto

Adapta a tu modelo este ejemplo, el manifiesto incluido de Hey Jarvis:

```json
{
  "type": "micro",
  "wake_word": "Hey Jarvis",
  "author": "Kevin Ahrendt",
  "website": "https://www.kevinahrendt.com/",
  "model": "hey_jarvis.tflite",
  "trained_languages": ["en"],
  "version": 2,
  "micro": {
    "probability_cutoff": 0.97,
    "feature_step_size": 10,
    "sliding_window_size": 5,
    "tensor_arena_size": 22860,
    "minimum_esphome_version": "2024.7.0"
  }
}
```

| Campo                 | Valor                                                                                                                                                                   |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`                | `micro`                                                                                                                                                                 |
| `model`               | El nombre del archivo `.tflite`, sin ruta de directorio                                                                                                                 |
| `probability_cutoff`  | De 0 a 1. Cuanto mayor sea el valor, menos activaciones falsas habrá, pero más activaciones pasarán inadvertidas. Los modelos incluidos usan valores de `0.9` a `0.97`. |
| `feature_step_size`   | Un número entero de milisegundos, de 1 a 30 en la versión 1.1. Los modelos incluidos usan 10.                                                                           |
| `sliding_window_size` | Número de puntuaciones que se promedian, de 1 a 1000 en la versión 1.1. Un valor menor permite responder antes y uno mayor ayuda a ignorar los ruidos breves.           |
| `wake_word`           | Opcional. El nombre que aparece en los ajustes. Por defecto se usa el ID.                                                                                               |
| `tensor_arena_size`   | Opcional, hasta 1 MiB                                                                                                                                                   |

`author`, `website`, `trained_languages` y `version` también son opcionales. `minimum_esphome_version` es un metadato de ESPHome. Empieza por los valores de umbral y tamaño de ventana que sugieran la documentación del modelo o la ejecución del cuaderno.
