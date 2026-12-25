---
title: Lenovo Smart Display 7, 8 y 10
description: Perfiles de la comunidad para unidades Lenovo Smart Display 7 (ivy), 8 (amber) y 10 (blueberry) preparadas por el propietario.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Estos perfiles solo funcionan en pantallas cuyo propietario ya ha instalado una compilación `userdebug` de Android Things 8.1. El software de fábrica bloqueado no es compatible y ninguno de los dos perfiles coincide con él. Panel Assistant no desbloquea ni flashea estas pantallas.

Los perfiles se basan en el análisis del firmware y no se han probado en dispositivos físicos. La aplicación del panel nunca los selecciona automáticamente.

<a id="import-the-profile"></a>

## Importar el perfil

Ambos perfiles requieren Panel Assistant 1.1.

1. Compara los datos del dispositivo de tu panel con la fila **Todos deben coincidir** de la tabla siguiente, sin distinguir entre mayúsculas y minúsculas. El botón **Comprobar** del paso 3 no verifica estos datos.

   La [página de la comunidad](/es/reference/profiles/community/#trying-a-community-profile-safely) indica dónde encontrar los principales datos. Para consultar `oem_product_name`, ejecuta `adb shell getprop ro.oem.product.name`.

2. Descarga el archivo de tu modelo de [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial).
3. Sigue los [pasos para importar un perfil de la comunidad](/es/reference/profiles/community/#trying-a-community-profile-safely).
4. Actívalo solo mientras puedas ver y tocar el panel.

<a id="models-and-match-rules"></a>

## Modelos y reglas de coincidencia

|                       | Smart Display 8 (`amber`) y 10 (`blueberry`)                                                                                                                                                                      | Smart Display 7 (`ivy`)                                                                                                                                   |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Archivo de perfil     | `community-lenovo-smart-display-8-10.yaml`                                                                                                                                                                        | `community-lenovo-smart-display-7.yaml`                                                                                                                   |
| Números de modelo     | `SD-8501F` (8″), `SD-X701B` / `SD-X701F` (10″)                                                                                                                                                                    | `CD-17302F` (7″)                                                                                                                                          |
| Todos deben coincidir | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo` + `oem_product_name: sd-8501f`, `sd-x701b` o `sd-x701f` + `build_display` que empieza por `oimk` + `build_type: userdebug` o `eng` | `model: iot_mt8167s_xl` + `device: mt8167s_xl` + `oem_product_name: cd-17302f` + `build_display` que empieza por `oimc` + `build_type: userdebug` o `eng` |
| Chip                  | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                                                    | MediaTek `MT8167S` (placa `mt8516`)                                                                                                                       |
| Android               | Android Things 8.1 (`OIMK`, API 27)                                                                                                                                                                               | Android Things 8.1 (`OIMC`, API 27)                                                                                                                       |
| Pantalla              | 800×1280 (8,0″) o 1200×1920 (10,1″)                                                                                                                                                                               | 600×1024 (7,0″)                                                                                                                                           |

En los tres modelos:

- **Aplicaciones:** solo `armeabi-v7a` de 32 bits.
- **Sensor de luz:** `TYPE_LIGHT` mediante `com.google.android.things.sparrow.oem` (VCNL4200 en el 7).
- **Apagado de pantalla:** el firmware rechaza la suspensión normal, por lo que el perfil usa `brightness-zero`. La retroiluminación se apaga por completo. Toca la pantalla para reactivarla. En los modelos 8 y 10, si cortas la alimentación de la pantalla, también se desactiva la reactivación táctil.
- **WebView:** solo `com.android.webview`, hasta Chromium 138.

Una unidad de 8 pulgadas puede identificarse como `Lenovo Smart Display 10`. El mismo perfil cubre ambos tamaños.

Dos versiones no coinciden con los perfiles:

- **M10 de Japón (`SD-X501F`):** no puede reproducir sonido por un altavoz.
- **Smart Display 7 con `ivy-aosp81`:** necesitas tu propia copia del perfil. Adapta las reglas de coincidencia, el método de apagado de pantalla, las recomendaciones sobre paquetes y el límite de versión de WebView. Esta compilación admite la suspensión estándar de Android.

<a id="packages-you-can-disable"></a>

## Paquetes que puedes desactivar

Nunca desactives `com.google.android.things.sparrow.oem`. Sin este paquete, el sensor de luz y los botones de volumen dejan de funcionar. En los modelos 8 y 10, mantén también activado `com.google.assistant.gallium.client.androidthingshost`.

Puedes desactivar estos paquetes sin riesgo en los tres modelos:

- `com.google.android.apps.mediashell`
- `com.google.android.things.checkin`
- `com.google.android.things.customcheckin`

Estos paquetes solo se pueden desactivar sin riesgo en determinados modelos:

- **Smart Display 8 y 10:** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`
- **Smart Display 7:** `com.google.android.apps.quartz` y `com.google.assistant.core`

<a id="known-problems"></a>

## Problemas conocidos

- **WebView antiguo:** [actualiza el WebView](/es/hardware/guides/update-the-webview/). El motor de renderizado integrado de la aplicación también lo usa. La guía no incluye ninguna compilación confirmada para estas pantallas.
- **Certificados de Let's Encrypt:** el sistema carece de `ISRG Root X2`. El proxy inverso debería servir el certificado predeterminado con la cadena de confianza de `ISRG Root X1`.
- **Volumen del micrófono demasiado bajo para el control por voz en los modelos 8 y 10:** edita `/system/etc/mixer_paths.xml`. Añade `DEC1 Volume=108` y `DEC2 Volume=108` a `speaker-dmic-endfire-TERT_MI2S_TX`.
- **No aparece el teclado en pantalla:** puede que el teclado de Lenovo no aparezca en el `SD-X701B` de 10 pulgadas con `OIMK`. Usa otra aplicación de teclado o configura el Wi-Fi mediante ADB.
- **Desfase de una hora en el reloj:** el horario de verano puede ser incorrecto hasta que actualices `/system/usr/share/zoneinfo/tzdata`.
