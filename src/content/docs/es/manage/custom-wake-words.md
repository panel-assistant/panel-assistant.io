---
title: Palabras de activación personalizadas
description: Cómo entrenar un modelo microWakeWord, importarlo en un panel o a través de Panel Assistant y ajustarlo.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Las cuatro palabras de activación incluidas son modelos [microWakeWord](https://github.com/kahrendt/microWakeWord). El [asistente de voz](/es/manage/voice-assistant/) del panel también puede usar modelos microWakeWord cuantizados y de procesamiento continuo que sean compatibles. Aquí se explica cómo entrenar el modelo, preparar el manifiesto, importar los archivos y probar el resultado.

## Entrenar un modelo

microWakeWord es un proyecto independiente de código abierto con licencia Apache-2.0, creado por Kevin Ahrendt; su [cuaderno de entrenamiento](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) explica todo el proceso y es la referencia canónica. En líneas generales:

1. **Elige una frase y genera muestras sintéticas.** Define la frase objetivo y el cuaderno utiliza [piper-sample-generator](https://github.com/rhasspy/piper-sample-generator) para sintetizar hasta 1000 ejemplos hablados con distintas voces.
2. **Amplía las muestras.** El cuaderno aplica al audio sintético ecualización, distorsión, cambios de tono y convolución con respuestas impulsionales de salas, y añade ruido de fondo y música de conjuntos de audio de ejemplo. Así el modelo aprende a reconocer la frase aunque la grabación no sea limpia.
3. **Entrena.** El modelo se entrena durante un número configurable de pasos y después se convierte de un modelo sin procesamiento continuo al formato continuo que ejecuta el panel. El propio cuaderno indica que entrenar en Google Colab es viable, pero sensiblemente más lento que con una GPU local.
4. **Exporta.** El modelo entrenado se exporta como un archivo TensorFlow Lite cuantizado y de procesamiento continuo. Este es el archivo `.tflite` que importarás.

Si ya existe un modelo para tu frase, descarga su manifiesto JSON y el modelo correspondiente de una fuente de confianza. El [repositorio de modelos de activación de ESPHome](https://github.com/esphome/micro-wake-word-models), con licencia Apache-2.0, publica pares de archivos en `models/v2/`. El panel comprueba si su motor puede ejecutar el modelo. El cuaderno indica que los modelos entrenados con sus conjuntos de datos de ejemplo son adecuados para uso personal y no comercial.

## Escribir el manifiesto

Cada palabra de activación necesita un pequeño manifiesto JSON junto a su archivo `.tflite`. Toma como punto de partida el formato microWakeWord versión 2 de ESPHome. El manifiesto también debe respetar los límites del panel.

- `"type"` es `"micro"`.
- `"model"` es el nombre del archivo `.tflite`, sin ruta de directorio.
- `"micro"` contiene `probability_cutoff` (de 0 a 1), `feature_step_size` (un entero positivo en milisegundos) y `sliding_window_size` (un entero positivo). La app del panel 1.1 y la integración 1.1 limitan los dos últimos a 1–30 ms y 1–1000 puntuaciones, respectivamente. Los modelos incluidos usan un paso de 10 ms.

Los campos opcionales incluyen `wake_word` (la etiqueta de la interfaz, que por defecto es el ID de la palabra de activación), `author`, `website`, `trained_languages`, `version` y `micro.tensor_arena_size` (hasta 1 MiB). `minimum_esphome_version` es un dato de ESPHome en el ejemplo.

Este es el manifiesto incluido de Hey Jarvis, como ejemplo de la estructura:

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

### Elegir `probability_cutoff` y `sliding_window_size`

Ambos equilibran las activaciones falsas y las no detectadas; ninguno tiene un único valor correcto para todos los modelos:

- **`probability_cutoff`** es el umbral de confianza que el modelo debe superar para comunicar una detección. Al aumentarlo, el panel se activa menos con sonidos parecidos a tu frase, pero también es más probable que no detecte una pronunciación real más baja o informal. Reducirlo produce el efecto contrario. Los modelos incluidos utilizan valores cercanos a `0.97`; el propio cuaderno recomienda ajustar el umbral tras observar el comportamiento real del modelo entrenado, en lugar de suponer que un número determinado le servirá.
- **`sliding_window_size`** indica cuántas puntuaciones consecutivas del modelo se promedian antes de activar el panel. Una ventana más pequeña responde antes, pero es más sensible a un pico de ruido. Una mayor suaviza esos picos a cambio de cierto retraso.

Empieza por los valores que sugieran la documentación de tu modelo o la ejecución del cuaderno, impórtalo y ajústalo con el registro de detecciones cercanas al umbral descrito en [Pruebas y ajustes](#pruebas-y-ajustes).

## Importar el modelo

### Desde la página Configurar del panel

Usa este método en un panel con micrófono cuyas palabras de activación gestiones localmente. En **Configurar**, busca **Importar palabra de activación entrenada** en la tarjeta **Voz**. Si los ajustes avanzados están plegados, despliégalos. Si **Configurar** muestra **Cambiar en «All panels»**, importa desde **Todos los paneles → Ajustes**. Selecciona juntos el manifiesto `.json` y el archivo `.tflite`, y pulsa **Importar**. En la app 1.0.7, una importación remota desde la interfaz del propio panel en modo reforzado requiere aprobación en ese panel. El panel valida el modelo con su propio motor. Si falla la validación, conserva cualquier copia anterior que se haya importado con el mismo ID. Los límites son 16 KiB para el manifiesto y 2 MiB para el modelo.

Este método toma el ID del nombre del archivo `.tflite`. Convierte el nombre sin extensión a minúsculas, sustituye los grupos de caracteres ajenos a a–z y 0–9 por guiones bajos, elimina los guiones bajos iniciales y finales y usa hasta 64 caracteres. El ID debe empezar por una letra. No se puede usar un ID incluido de fábrica. Una importación correcta con el mismo ID sustituye la copia importada anteriormente en ese panel.

La importación local deja la palabra disponible para seleccionarla. Para usarla, márcala en **Palabras de activación** y elige su flujo en **Flujos de palabra de activación**. Cuando Home Assistant recibe la configuración de voz actualizada del panel, el modelo también aparece en el selector de palabras de activación de la entidad Assist del panel.

### En varios paneles

**Con la integración 1.1 y apps de panel compatibles.** En la barra lateral de Panel Assistant, abre **Todos los paneles → Ajustes** y busca la tarjeta **Asistente de voz**. Despliega sus ajustes avanzados. En **Añadir una palabra de activación**, elige **Importar una palabra de activación ya entrenada…**, pulsa **Añadir** y selecciona juntos los archivos `.json` y `.tflite`. El ID se obtiene del nombre del archivo `.json`. Si también utilizas la importación local, usa el mismo nombre sin extensión en ambos archivos.

Panel Assistant comprueba la carga y guarda la copia compartida en Home Assistant. Envía el modelo a los paneles compatibles con micrófono que siguen los ajustes de voz compartidos a medida que se conectan. Cada panel valida el modelo con su propio motor. Panel Assistant también selecciona la palabra de activación de forma centralizada si queda sitio entre las ya seleccionadas. Comprueba que está marcada en **Palabras de activación** y elige su flujo en esa misma tarjeta. Si Panel Assistant ya guarda otros archivos con ese ID, elimina primero la palabra de activación compartida o importa un par con un ID nuevo.

**Con la app del panel y la integración 1.0.7.** Una importación directa en un panel se queda en ese panel. Para compartirla, selecciona un panel en la barra lateral de Panel Assistant y abre **Configurar** allí. Cuando el panel valida el modelo, Panel Assistant conserva una copia compartida y la envía a los demás paneles compatibles con micrófono. Una importación posterior desde la barra lateral con el mismo ID puede sustituir una copia compartida anterior. Para usarla, selecciona la palabra y su flujo por separado en cada panel.

Si Panel Assistant encuentra otro modelo con el ID compartido y no lo reconoce como una copia compartida anterior, lo conserva y genera [Palabra de activación conservada](/es/home-assistant/repairs/#wake-word-kept). Si el panel rechaza el modelo al instalarlo, busca [Palabra de activación rechazada](/es/home-assistant/repairs/#wake-word-refused) y lee el motivo. La falta de conexión o un comando de instalación incompatible pueden generar solo una advertencia.

## Pruebas y ajustes

Pulsa **Visitar** en la página del dispositivo del panel en Home Assistant y abre **Registros**. Si puedes acceder directamente al panel por el puerto predeterminado, usa `http://<panel>:8888/logs`. En Panel Assistant 1.1 también puedes abrir **Todos los paneles → Registros** y filtrar por la fuente **Aplicación** del panel. Comprueba que se muestran los mensajes de nivel **Información**. Di una palabra de activación seleccionada mientras escucha el asistente de voz. La app puede registrar un intento cercano al umbral con una línea como `wake word my_wake_word heard at 0.86, short of its cutoff`, que muestra la puntuación media más alta del intento. Si la puntuación queda reiteradamente justo por debajo del umbral, prueba a reducir un poco `probability_cutoff` en el manifiesto o aumentar **Sensibilidad de activación** en la tarjeta **Voz** del panel. Si no aparece ningún intento cercano, comprueba que el micrófono funciona y que la palabra está seleccionada. Las puntuaciones por debajo del umbral de diagnóstico no generan esa línea. Si sigue costando reconocerla, prueba con muestras de entrenamiento más variadas. En Panel Assistant 1.1, los [clips de activación](/es/manage/voice-assistant/#clips-de-activación) guardan el audio previo a cada activación que inicia una conversación. Puedes oír qué activó el panel y descargar los clips en formato WAV con sus palabras de activación y puntuaciones.
