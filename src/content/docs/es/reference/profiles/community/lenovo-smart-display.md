---
title: Lenovo Smart Display 7, 8 y 10
description: Notas sobre la evidencia de los perfiles separados de la comunidad para unidades Lenovo Smart Display 7 (ivy), 8 (amber) y 10 (blueberry) preparadas por el propietario.
sourceCommit: 7ecc99a0a7fea1356f88108b00aede55206eacf4
---

:::caution
Estos perfiles de la comunidad, disponibles solo por importación, se basan en el análisis estático de firmware `userdebug` de Android Things 8.1 (`OIMK` / `OIMC`) preparado por el propietario. Pertenecen exclusivamente al catálogo separado de la comunidad. El proyecto no los incluye, selecciona automáticamente ni ha validado en hardware. Panel Assistant no incluye herramientas para desbloquear el gestor de arranque, usar EDL ni flashear el dispositivo. La preparación, la recuperación y el mantenimiento de la ROM quedan fuera del proyecto.
:::

Las pantallas inteligentes Lenovo con Android Things cuyo servicio en la nube dejó de funcionar se dividen en dos familias de hardware. Comparten Android 8.1 (API 27) con espacio de usuario exclusivamente de 32 bits `armeabi-v7a` y el comportamiento de los periféricos de Android Things. Los modelos de 8 y 10 pulgadas (`amber` y `blueberry`) usan Qualcomm Snapdragon 624 y el de 7 pulgadas (`ivy`), MediaTek MT8167S.

|                           | Smart Display 8 (`amber`) y 10 (`blueberry`)                                                                                                                                           | Smart Display 7 (`ivy`)                                                                                                                                                             |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Archivo de perfil         | `community-lenovo-smart-display-8-10.yaml` (en Panel Assistant 1.1, bajo [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) | `community-lenovo-smart-display-7.yaml` (en Panel Assistant 1.1, bajo [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial)) |
| Números de modelo         | `SD-8501F` (8″), `SD-X701B` / `SD-X701F` (10″), `SD-X501F` (M10 de Japón, sin amplificador del altavoz)                                                                                | `CD-17302F` (7″)                                                                                                                                                                    |
| Identificación del perfil | `model: iot_msm8x53_som` + `device: msm8x53_som` + `oem_product_brand: lenovo`                                                                                                         | `model: iot_mt8167s_xl` + `device: mt8167s_xl`, o `oem_product_name: cd-17302f`, o `model: cd-17302f`                                                                               |
| SoC                       | Qualcomm Snapdragon 624 (`APQ8053` / `MSM8953`), 8× Cortex-A53                                                                                                                         | MediaTek `MT8167S` (placa `mt8516`)                                                                                                                                                 |
| Android / ABI             | Android Things 8.1 (`OIMK`, API 27, `userdebug`), solo `armeabi-v7a`                                                                                                                   | Android Things 8.1 (`OIMC`, API 27, `userdebug`) o `ivy-aosp81` de la comunidad, solo `armeabi-v7a`                                                                                 |
| Pantalla                  | 800×1280 (8,0″, `amber`) o 1200×1920 (10,1″, `blueberry`)                                                                                                                              | 600×1024 (7,0″, `ivy`)                                                                                                                                                              |
| Luz ambiental             | `TYPE_LIGHT` de Android mediante `com.google.android.things.sparrow.oem`                                                                                                               | `TYPE_LIGHT` del VCNL4200 mediante `com.google.android.things.sparrow.oem` (`OIMC`) o el controlador de `ivy-aosp81`                                                                |
| Apagado de pantalla       | `brightness-zero` (retroiluminación a 0 y superposición negra que permite reactivar con un toque)                                                                                      | `brightness-zero` en `OIMC`. `ivy-aosp81` admite la suspensión estándar de Android                                                                                                  |
| WebView / TLS             | Solo `com.android.webview` (`armeabi-v7a`, hasta Chromium 138) o el motor de renderizado integrado. Incluye `ISRG Root X1` y carece de `ISRG Root X2`                                  | Solo `com.android.webview` (`armeabi-v7a`, hasta Chromium 138) o el motor de renderizado integrado. Incluye `ISRG Root X1` y carece de `ISRG Root X2`                               |

<a id="scope-and-owner-provisioned-boundary"></a>

## Alcance y preparación por el propietario

Panel Assistant no desbloquea gestores de arranque, ejecuta cargadores EDL ni flashea particiones del sistema. Estos perfiles solo se aplican si el propietario ya ha instalado en su propio equipo Android Things 8.1 `userdebug` (`OIMK` / `OIMC`) o el AOSP completo de la comunidad (`ivy-aosp81`). El firmware comercial bloqueado no es compatible.

<a id="screen-off-and-wake-behaviour"></a>

## Comportamiento al apagar y reactivar la pantalla

En las versiones de Android Things `OIMK` y `OIMC`, `PowerManagerService` rechaza las solicitudes de suspensión (`goToSleep()` y `lockNow()`). Apagar el panel Himax MIPI-DSI de `amber` y `blueberry` también desactiva la reactivación táctil. Los dos perfiles de la comunidad usan por ello `brightness-zero`. Bajar el brillo de la retroiluminación a `0` la apaga por completo y una superposición negra a pantalla completa conserva la respuesta táctil para reactivar con un toque. En el modelo de 7 pulgadas con AOSP completo de la comunidad (`ivy-aosp81`), el propietario puede optar por la suspensión estándar de Android mediante un ajuste local.

<a id="keep-list-and-package-disable-recommendations"></a>

## Paquetes que se pueden desactivar y cuáles conviene conservar

Los dos perfiles sugieren desactivar algunos paquetes de interfaz y telemetría de Google y Android Things que no se usan. Incluyen entradas opcionales y recomendadas, y mantienen el servicio de periféricos del fabricante.

- **Conserva siempre `com.google.android.things.sparrow.oem`.** En Android Things `OIMK` y `OIMC`, `sparrow.oem` aloja el controlador PIO de Android Things en el espacio de usuario para el sensor de luz ambiental, incluido el VCNL4200 de `ivy`, y los botones físicos de volumen. Si lo desactivas, ambos dejan de funcionar. En `OIMK`, mantén también activado `com.google.assistant.gallium.client.androidthingshost`.
- **Se pueden desactivar en `amber` / `blueberry` (`OIMK`)** `com.google.assistant.gallium.dragonglass.platform.androidthings.system`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` y `com.google.android.things.customcheckin`.
- **Se pueden desactivar en `ivy` (`OIMC`)** `com.google.android.apps.quartz`, `com.google.assistant.core`, `com.google.android.apps.mediashell`, `com.google.android.things.checkin` y `com.google.android.things.customcheckin`.

<a id="hardware-notes-and-known-quirks"></a>

## Notas de hardware y particularidades conocidas

- **Cómo distinguir 8 pulgadas (`amber`) de 10 pulgadas (`blueberry`).** Es habitual instalar la imagen `OIMK` de `blueberry` de 10 pulgadas en unidades `amber` de 8 pulgadas. Por eso `ro.oem.product.model` informa `Lenovo Smart Display 10` en ambos casos. El perfil exige `ro.product.model=iot_msm8x53_som`, `ro.product.device=msm8x53_som` y `ro.oem.product.brand=Lenovo` para excluir dispositivos `iot_msm8x53_som` de otras marcas. Distingue la geometría de 8 y 10 pulgadas por la resolución física (`800×1280` o `1200×1920`).
- **Variante M10 de Japón sin reproducción por altavoz.** El `SD-X501F` (M10 de Japón) combina la placa `blueberry` con un panel de 8 pulgadas y carece de amplificador para el altavoz.
- **Ganancia del micrófono en `amber` / `blueberry` (`mixer_paths.xml`).** El archivo de fábrica `/system/etc/mixer_paths.xml` deja sin configurar `DEC1 Volume` y `DEC2 Volume` para `speaker-dmic-endfire-TERT_MI2S_TX`. El valor predeterminado de 0 dB resulta insuficiente para la palabra de activación o la captura de voz de Assist. Para capturar voz en versiones `userdebug`, el propietario debe añadir `DEC1 Volume=108` y `DEC2 Volume=108` a `/system/etc/mixer_paths.xml`.
- **Espacio de usuario solo de 32 bits `armeabi-v7a` y confianza TLS.** `ro.product.cpu.abilist64` está vacío en los tres modelos. Los APK y paquetes nativos `arm64-v8a` de 64 bits no se pueden ejecutar. En Android 8.1 (API 27), las actualizaciones del WebView del sistema se limitan a `com.android.webview` para `armeabi-v7a` hasta Chromium 138. También puedes usar el motor de renderizado integrado para `armeabi-v7a`. El almacén de CA del sistema incluye `ISRG Root X1` (`6187b673.0`) y carece de `ISRG Root X2` (`8794b4e3.0`). Los proxies inversos que sirvan certificados de Let's Encrypt deben usar la cadena predeterminada con `ISRG Root X1`.
- **IME y base de datos de zonas horarias.** Puede que el teclado en pantalla de Lenovo no aparezca en unidades `SD-X701B` de 10 pulgadas con `OIMK`. Usa otro IME o configura el Wi-Fi mediante ADB. Las versiones de fábrica `OIMK` (2021) y `OIMC` (2019) llevan archivos `/system/usr/share/zoneinfo/tzdata` sin actualizar que pueden provocar un desfase de una hora con el horario de verano, salvo que el propietario los actualice.

<a id="first-activation"></a>

## Primera activación

Sigue el [procedimiento del catálogo de la comunidad](/es/reference/profiles/community/) para importar `community-lenovo-smart-display-8-10.yaml` o `community-lenovo-smart-display-7.yaml` desde [`docs/profiles/unofficial/`](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) (disponibles en Panel Assistant 1.1). Comprueba que la vista previa coincide con las características de tu dispositivo y activa el perfil mientras puedas ver y tocar el panel.
