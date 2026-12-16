---
title: JBL Link View (opal)
description: Notas de hardware y configuración del perfil de la comunidad, solo importable, para unidades JBL Link View (opal) con Android Things 8.1 preparadas por el propietario.
sourceCommit: 66c7a14ae012829528501ef8de96124fd96344d9
---

:::caution
Este perfil de la comunidad, disponible solo por importación, se basa en el análisis estático del firmware de JBL Link View (`opal`, Android Things 8.1.0 `OIMK.211005.001`) preparado por el propietario. El proyecto no lo incluye, selecciona automáticamente ni ha validado en hardware. Panel Assistant no incluye herramientas para desbloquear el gestor de arranque, usar EDL ni flashear el dispositivo.
:::

El JBL Link View (`opal`) es una pantalla inteligente de sobremesa de 8,0 pulgadas con dos altavoces estéreo de 10 W y una cámara frontal de 5 MP con obturador físico deslizante. Ejecuta Android Things 8.1.0 (`OIMK.211005.001`) en un Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`) con un espacio de usuario exclusivamente de 32 bits `armeabi-v7a`.

|                            |                                                                                                                                                                             |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identificación del perfil  | Modelo `iot_msm8x53_som`, dispositivo `msm8x53_som` y `ro.oem.product.brand` `jbl`                                                                                          |
| SoC                        | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), ocho núcleos Cortex-A53                                                                                                    |
| Android                    | Android Things 8.1.0 (API 27, `OIMK.211005.001`)                                                                                                                            |
| ABI del espacio de usuario | Solo `armeabi-v7a` de 32 bits (`ro.product.cpu.abilist64` está vacío)                                                                                                       |
| Pantalla                   | MIPI-DSI horizontal de 800×1280 y 8,0 pulgadas, `ro.sf.lcd_density=200` (`ro.display.defaultrotation=270`)                                                                  |
| Root                       | No es necesario (`su_form: none`, `app_can_su: false`)                                                                                                                      |
| Sensores                   | Luz ambiental de Android (`TYPE_LIGHT`) mediante `ro.hardware.sensors=iot` (`com.google.android.things.sparrow.oem`)                                                        |
| Cámara y audio             | Cámara frontal de 5 MP con obturador en el marco, dos micrófonos digitales y dos altavoces estéreo de 10 W (la captura queda sin declarar hasta probarla en el dispositivo) |
| Relés y radios             | Sin relés integrados ni radio Zigbee o Thread                                                                                                                               |
| Apagado de pantalla        | `brightness-zero` (brillo `0` y superposición negra a pantalla completa que permite reactivar con un toque)                                                                 |

<a id="brand-disambiguation-on-iot_msm8x53_som"></a>

## Cómo distinguir la marca en `iot_msm8x53_som`

El JBL Link View comparte `ro.product.model=iot_msm8x53_som` y `ro.product.device=msm8x53_som` con los Lenovo Smart Display 8 y 10 (`amber` / `blueberry`). El perfil exige además `ro.oem.product.brand=JBL` para evitar coincidencias con un Lenovo Smart Display o con una placa `iot_msm8x53_som` sin marca.

<a id="android-things-oimk-quirks-and-keep-list"></a>

## Particularidades de Android Things `OIMK` y componentes que conviene conservar

- **Apagado de pantalla:** `OIMK.211005.001` rechaza las llamadas estándar de Android `PowerManager.goToSleep()` y `lockNow()`. El método `brightness-zero` deja la retroiluminación en `0` y muestra una superposición negra a pantalla completa que permite reactivar con un toque.
- **Conserva `com.google.android.things.sparrow.oem`.** El paquete aloja el controlador PIO de Android Things en el espacio de usuario para el sensor de luz ambiental y los botones físicos. Mantén activado `sparrow.oem` para que funcione el sensor.
- **Ganancia de los dos micrófonos digitales en `mixer_paths.xml`.** El archivo original `/system/etc/mixer_paths.xml` omite `DEC1 Volume` y `DEC2 Volume` para `speaker-dmic-endfire-TERT_MI2S_TX`. La captura queda a 0 dB, un nivel insuficiente para la palabra de activación o el control por voz de Assist. Las instalaciones `userdebug` preparadas por el propietario necesitan `DEC1 Volume=108` y `DEC2 Volume=108` para recuperar una ganancia útil.
- **`tzdata` de 2021.** El archivo original `/system/usr/share/zoneinfo/tzdata` usa reglas de 2021. La hora puede desviarse una hora en regiones que hayan cambiado sus reglas de horario de verano desde entonces, salvo que el propietario lo actualice.

<a id="webview-and-tls-trust"></a>

## WebView y confianza TLS

El espacio de usuario solo admite `armeabi-v7a` de 32 bits y `config_webview_packages.xml` solo permite `com.android.webview` en API 27. El `com.android.webview` original de AOSP está obsoleto. El almacén de CA del sistema incluye `ISRG Root X1` (`6187b673.0`) y carece de `ISRG Root X2` (`8794b4e3.0`). Actualiza `com.android.webview` para API 27 y `armeabi-v7a`, hasta Chromium 138, o usa el motor de renderizado integrado para `armeabi-v7a`.

<a id="first-activation"></a>

## Primera activación

Sigue el [procedimiento del catálogo de la comunidad](/es/reference/profiles/community/) para importar `docs/profiles/unofficial/community-jbl-link-view.yaml` (en Panel Assistant 1.1), validarlo y activarlo con alguien presente que pueda ver y tocar la pantalla. Tras reiniciar:

1. Comprueba que la página Perfiles muestra `Unofficial JBL Link View (opal)` como perfil activo y que no vuelve al perfil Genérico.
2. Prueba la atenuación del brillo, el apagado mediante brightness-zero y la reactivación por toque, tanto desde la interfaz del panel como desde Home Assistant.
3. Comprueba que las lecturas de luz ambiental responden a los cambios de iluminación y que `com.google.android.things.sparrow.oem` sigue habilitado.
4. Prueba **Revertir** antes de usar el perfil sin supervisión.
