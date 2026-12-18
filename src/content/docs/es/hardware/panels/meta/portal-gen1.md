---
title: Meta Portal (1.ª generación) y Portal+ (1.ª generación)
description: Datos de hardware de los Facebook Portal y Portal+ de 2018, los primeros Portal con la plataforma Android 9 de Meta, sus diferencias y lo que se sabe sobre el uso de Panel Assistant en ambos modelos.
vendor: Meta
model: Portal (1st gen), Portal+ (1st gen)
soc: No publicado
android: '9'
screen: 10,1 pulgadas, 1280 × 800; Portal+ 15,6 pulgadas, 1920 × 1080
support: Sin probar
root: No hay root documentado; Meta documenta un interruptor ADB y la instalación no se ha probado
webview_ships_with: 'Sin determinar para este modelo'
webview_can_reach: 'Sin determinar. La restricción del firmware original al WebView de Meta se ha verificado en el Portal de 10 pulgadas (2.ª generación), no en este modelo'
released: '2018'
sold_as_note: 'Pantalla horizontal de 10,1 pulgadas, 1280×800; dos altavoces de rango completo'
covers:
  - name: 'Portal+ (1.ª generación)'
    note: 'Pantalla de 15,6 pulgadas, 1920×1080, que gira entre horizontal y vertical; dos altavoces de agudos y uno de graves de 4 pulgadas'
evidence: [documented]
sidebar:
  label: Portal (1.ª generación)
  order: 5
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::note
**Sin probar.** Aún no se ha probado ningún Portal de primera generación con Panel Assistant. Los propietarios indican que ambos modelos se identifican como `aloha`, la plataforma Android 9 de Meta. En Panel Assistant 1.1, cada modelo tiene un perfil propio, pendiente de confirmar en una unidad física. La app del panel elige el perfil del Portal (1.ª generación) cuando Android comunica `ohana` como hardware y el del Portal+ (1.ª generación) cuando comunica `aloha` como dispositivo y hardware. Un Portal de 1.ª generación que no coincide con ninguno de los dos recibe el perfil de la familia Meta Portal. Todavía hay que probar la instalación y los controles de hardware en estos modelos. El [Portal de 10 pulgadas (2.ª generación)](/es/hardware/panels/meta/portal-10-gen2/) usa una plataforma diferente.
:::

Facebook anunció juntos el Portal y el Portal+ en octubre de 2018 como sus primeras pantallas inteligentes para videollamadas. Salieron a la venta en Estados Unidos en noviembre por 199 y 349 dólares. Comparten cámara, micrófonos y controles de privacidad, y ejecutan el mismo software de Meta basado en Android. Sus pantallas y sonido difieren. Los vendedores suelen anunciar todas las generaciones simplemente como «Portal», así que comprueba el año de lanzamiento y la pantalla antes de comprar.

<a id="how-the-two-differ"></a>

## Diferencias entre ambos modelos

| Característica        | Portal (1.ª generación)                                                                  | Portal+ (1.ª generación)                                           |
| --------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Pantalla              | 10,1 pulgadas, 1280×800, horizontal                                                      | 15,6 pulgadas, 1920×1080 (1080p), gira entre horizontal y vertical |
| Altavoces             | Dos altavoces de rango completo, 10 W                                                    | Dos altavoces de agudos y uno de graves de 4 pulgadas              |
| Cámara                | 12 MP, campo de visión de 140°, encuadre y zoom automáticos                              | Igual                                                              |
| Micrófonos            | Cuatro                                                                                   | Igual                                                              |
| Privacidad            | Un botón que desconecta la cámara y los micrófonos y una tapa de encaje para el objetivo | Igual                                                              |
| Radios                | Wi-Fi y Bluetooth                                                                        | Igual                                                              |
| Android               | 9                                                                                        | 9                                                                  |
| Procesador            | No publicado                                                                             | No publicado                                                       |
| Precio de lanzamiento | 199 dólares                                                                              | 349 dólares                                                        |

<a id="what-this-means-for-a-panel"></a>

## Qué implica para el uso como panel

- **ADB.** La documentación para desarrolladores de Meta incluye los modelos de primera generación junto con los posteriores para su interruptor **<span lang="en">Settings › Debug › ADB Enabled</span>**. El interruptor está documentado para estos modelos, y la instalación de la app del panel en ellos sigue sin probarse. Consulta [Habilitar ADB](/es/hardware/panels/meta/portal-10-gen2/#habilitar-adb) para ver los pasos comprobados en una unidad de segunda generación.
- **Android 9** supera el mínimo de Android 8.0 que requiere Panel Assistant.
- **Sensores.** Los propietarios indican que hay un sensor de luz ambiental y que no hay sensor de movimiento, así que no se espera que la pantalla se active al detectar movimiento, como hace el software de Meta en la segunda generación.
- **El soporte del Portal+.** La pantalla del Portal+ gira sobre una base fija, pensada para colocar el dispositivo sobre una mesa o estantería en vez de montarlo en la pared.
- **La cuenta Meta, ADB después de reiniciar y el restablecimiento de fábrica.** Las observaciones de [Antes de comprar](/es/hardware/panels/meta/portal-10-gen2/#antes-de-comprar) proceden del modelo de 10 pulgadas de segunda generación. Comprueba esos comportamientos por separado en una unidad de primera generación.

Si tienes uno de estos modelos, los datos más útiles que puedes [enviar](https://github.com/panel-assistant/android/issues) son el nombre en clave del dispositivo y la versión de Android que figuran en el diagnóstico de la app del panel.

<a id="firmware"></a>

## Catálogos de firmware

Según la investigación de la comunidad, la vulnerabilidad CVE-2026-43499 se ha probado en ambos modelos de primera generación con la plataforma `aloha`, el firmware `1041515800015050` y el kernel `4.4.153+`. Consulta la [nota de seguridad y aprovisionamiento de la familia](/es/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) para conocer los posibles beneficios, los límites y la fuente. Panel Assistant no ha probado este exploit de forma independiente.

Cada modelo tiene un catálogo de firmware con compilaciones indexadas, las URL de descarga originales de Meta y copias en Internet Archive:

- [Firmware del Portal (1.ª generación)](/es/hardware/firmware/builds/meta-portal-10-gen1/).
- [Firmware del Portal+ (1.ª generación)](/es/hardware/firmware/builds/meta-portal-plus-gen1/).

<a id="sources"></a>

## Fuentes

- [TechCrunch, octubre de 2018](https://techcrunch.com/2018/10/08/facebook-portal/): lanzamiento, precios, cámara, micrófonos, pantalla giratoria y altavoz de graves del Portal+, botón y tapa de privacidad, y base de Android.
- [Análisis de GearBrain](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html): tamaños y resoluciones de pantalla, cámara, altavoces y Bluetooth.
- [Meta for Developers: configuración de Portal para aplicaciones Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): procedimiento de ADB y versión de Android de cada modelo.
