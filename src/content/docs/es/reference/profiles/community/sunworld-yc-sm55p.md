---
title: Sunworld YC-SM55P
description: Cómo elegir un perfil para el Sunworld YC-SM55P de 5,5 pulgadas con placa Portworld P76S01 y qué queda por confirmar.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

En el panel, abre **Ajustes → Información de la tablet** y consulta el **Número de compilación**. Si empieza por `P76S01-`, la app del panel 1.0.10 o posterior reconoce el panel sin necesidad de importar nada. El perfil incluido es `sunworld-p76s01` y sirve para el YC-SM55P y el YC-SM08P de 8 pulgadas.

El perfil de la comunidad que se muestra a continuación se importa manualmente y el proyecto no lo ha validado. Se basa en el informe de un propietario y en una imagen de firmware del fabricante aportada en GitHub [#129](https://github.com/panel-assistant/android/issues/129).

<a id="try-the-community-profile"></a>

## Probar el perfil de la comunidad

Prueba primero el perfil incluido. Antes de importar el perfil de la comunidad, confirma que tu panel sea el YC-SM55P de 5,5 pulgadas. Este perfil también puede coincidir con otro panel P76S01.

1. Descarga el archivo correspondiente a tu versión:
   - App del panel 1.1: [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
   - App del panel 1.0: [revisión `0.1.0`](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml).
2. Con alguien junto al panel que pueda verlo y tocarlo, sigue los [pasos para probar un perfil de la comunidad](/es/reference/profiles/community/#trying-a-community-profile-safely).
3. Cuando vuelva la app del panel, confirma que esté ejecutando `Unofficial Sunworld YC-SM55P (P76S01)` en la revisión que has probado.
4. Comprueba el brillo, el apagado de pantalla y la activación al tocar tanto desde el panel como desde Home Assistant.
5. Comprueba las teclas de volumen, el audio y el micrófono, si lo hay.
6. Antes de dejar el panel sin supervisión, prueba a volver al perfil anterior.
   - App del panel 1.0: usa **Revertir** en la pestaña **Perfil** cuando esté disponible.
   - Panel Assistant 1.1 con la app del panel 1.1: busca el panel en **Tus paneles**. Elige **Automático** o el perfil que usaba antes.

<a id="motion-sensor"></a>

## Sensor de movimiento

En Panel Assistant 1.1, el perfil incluido lee la entrada de movimiento. El perfil de la comunidad no lo hace. Las lecturas en tiempo real proceden de un YC-SM08P.

Para elegir cuándo se suspende la pantalla, consulta [Suspensión de la pantalla](/es/manage/adaptive-proximity/#screen-sleep).

La app `com.portworld.humansensor` de Portworld también puede controlar la pantalla. Con `persist.sys.humansensor.switch=true`, suspende la pantalla 30 segundos después de que deje de detectarse movimiento. Cuando Panel Assistant controle la pantalla, mantén esa propiedad en `false` o deshabilita la app.

<a id="hardware-not-confirmed"></a>

## Hardware pendiente de confirmar

El propietario afirma que el panel no tiene cámara ni sensor de proximidad. El firmware del fabricante enumera los siguientes componentes, que no se han confirmado ni se incluyen en el perfil de la comunidad:

- Sensor de temperatura y humedad AHT20
- Sensor de luz y proximidad EM3071x
- Cámara GC2145

<a id="panel-facts"></a>

## Datos del panel

|                                                      |                                                                                                                                                                   |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Criterios de coincidencia del perfil de la comunidad | Modelo `rk3576s_u`, dispositivo `rk3576s_u` y versión del producto `1.0.0`                                                                                        |
| Placa                                                | Portworld YC-P76S01                                                                                                                                               |
| Variantes                                            | `YC-SM55P` de 5,5 pulgadas (`P76S01-…-55P-…`) y `YC-SM08P` de 8 pulgadas (`P76S01-…-SM08P-…`)                                                                     |
| YC-SM08P también comercializado como                 | Wiren Board «Wall panel 8 inches Portworld», ALLNET «Touch Display Tablet 8 Zoll» y herry-24 «Android Panel 8 Zoll POR-Serie»                                     |
| SoC                                                  | Rockchip RK3576S, cuatro núcleos Cortex-A72 más cuatro Cortex-A53                                                                                                 |
| Android                                              | Android 14 (API 34), userdebug, solo `arm64-v8a`                                                                                                                  |
| WebView                                              | Solo `com.google.android.webview`                                                                                                                                 |
| Firmware indicado en el informe                      | `P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01`                                                                                                                 |
| Imagen del fabricante inspeccionada                  | `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`                                                                                                                     |
| Pantalla                                             | 720×1280, 5,5 pulgadas; densidad lógica de 240 dpi en el panel descrito en el informe                                                                             |
| RAM / almacenamiento                                 | 3,8 GB / 62,5 GB en el panel descrito en el informe                                                                                                               |
| Acceso root                                          | Magisk instalado por el propietario; según el informe, estaban activos tanto `su`, accesible para las aplicaciones, como el asistente de acceso root de ha-paneld |
| Control táctil / teclas                              | Control táctil capacitivo CHSC y teclas de volumen estándar de Android                                                                                            |
| Entrada de movimiento                                | `/sys/ex_ctl/human`: `"0"` = movimiento, `"1"` = sin movimiento. Las lecturas sin procesar terminan en `\n\0`; elimina ambos caracteres                           |
| LED                                                  | Sin LED RGB en el panel                                                                                                                                           |
| Apagado de pantalla                                  | Perfil de la comunidad: `brightness-zero`. Retroiluminación PWM confirmada. No se ha probado el corte de alimentación del panel                                   |

Para comunicar tus resultados, sigue las indicaciones de [Qué registrar](/es/reference/profiles/testing/#what-to-record).
