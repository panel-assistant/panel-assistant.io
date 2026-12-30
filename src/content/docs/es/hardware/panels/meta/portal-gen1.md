---
title: Meta Portal (1.ª generación) y Portal+ (1.ª generación)
description: Los Facebook Portal y Portal+ de 2018 con Android 9, sus diferencias y cómo probar Panel Assistant.
vendor: Meta
model: Portal (1.ª gen.), Portal+ (1.ª gen.)
soc: Qualcomm Snapdragon 835 (MSM8998)
android: '9'
screen: 10,1 pulgadas, 1280 × 800; Portal+ 15,6 pulgadas, 1920 × 1080
support: Sin probar
root: No hay root documentado; Meta documenta un interruptor ADB y la instalación no se ha probado
webview_ships_with: 'Sin determinar para este modelo'
webview_can_reach: 'Solo el del fabricante: el firmware solo acepta el WebView de Meta. Esto se deduce del firmware y aún no se ha comprobado en una unidad física. No se ha determinado cuál es la versión más reciente que ofrece Meta para este modelo'
released: '2018'
sold_as_note: 'Pantalla horizontal de 10,1 pulgadas, 1280×800; dos altavoces de rango completo'
covers:
  - name: 'Portal+ (1st gen)'
    note: 'Pantalla de 15,6 pulgadas, 1920×1080, que gira entre horizontal y vertical; dos altavoces de agudos y uno de graves de 4 pulgadas'
evidence: [documented]
sidebar:
  label: Portal (1.ª generación)
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Sin probar.** Nadie ha ejecutado aún Panel Assistant en un Portal o Portal+ de primera generación (2018). Todavía hay que probar la instalación y los controles de hardware.

<a id="if-you-want-to-try-one"></a>

## Si quieres probar uno

1. Antes de comprar, comprueba el [año de lanzamiento y la pantalla](/es/hardware/panels/meta/#models-and-support). El modelo de 10 pulgadas (2.ª generación) tiene el mismo tamaño de pantalla, pero lleva una etiqueta **WD50JM** y un interruptor deslizante de privacidad de tres posiciones.
2. Lee [Antes de comprar](/es/hardware/panels/meta/portal-10-gen2/#before-you-buy) para informarte sobre la cuenta de Meta y ADB después de reiniciar, y consulta los pasos para el [restablecimiento de fábrica](/es/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset). Estas indicaciones se refieren al modelo de 10 pulgadas (2.ª generación), que tiene un hardware diferente, así que comprueba cada punto en el tuyo.
3. Para que tu ordenador pueda instalar la app, activa **Ajustes › Depuración › ADB habilitado**, una opción que Meta documenta para ambos modelos. Sigue los [pasos para habilitar ADB](/es/hardware/panels/meta/portal-10-gen2/#enabling-adb), comprobados en una unidad de segunda generación.
4. Prueba la [instalación por USB](/es/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant), que aún no se ha probado en estos modelos.
5. [Envía un informe de hardware](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) con el nombre en clave del dispositivo y la versión de Android que figuran en el diagnóstico de la app del panel.

<a id="how-the-two-differ"></a>

## Diferencias entre ambos modelos

|            | Portal (1.ª generación)                                                                  | Portal+ (1.ª generación)                                   |
| ---------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Pantalla   | 10,1 pulgadas, 1280×800, horizontal                                                      | 15,6 pulgadas, 1920×1080, gira entre horizontal y vertical |
| Altavoces  | Dos altavoces de rango completo, 10 W                                                    | Dos altavoces de agudos y uno de graves de 4 pulgadas      |
| Cámara     | 12 MP, campo de visión de 140°                                                           | Igual                                                      |
| Micrófonos | Cuatro                                                                                   | Igual                                                      |
| Privacidad | Un botón que desconecta la cámara y los micrófonos y una tapa de encaje para el objetivo | Igual                                                      |
| Radios     | Wi-Fi y Bluetooth                                                                        | Igual                                                      |
| Procesador | Qualcomm Snapdragon 835 (MSM8998)                                                        | Igual                                                      |

El Portal+ tiene una base fija, por lo que es adecuado para un escritorio o una estantería, no para la pared.

<a id="what-to-expect"></a>

## Qué puedes esperar

- **Android.** Ambos modelos ejecutan Android 9, que supera el mínimo de 8.0 que requiere Panel Assistant.
- **Sensores.** Los propietarios indican que hay un sensor de luz ambiental, pero no uno de movimiento, así que no esperes que la pantalla se active al detectar movimiento.
- **Perfiles.** Panel Assistant 1.1 tiene un perfil para cada modelo, aún sin confirmar en una unidad física. Los propietarios indican que ambos modelos se identifican como `aloha`, así que la app del panel también comprueba el nombre del hardware:

| Datos que comunica Android                        | Perfil                   |
| ------------------------------------------------- | ------------------------ |
| Hardware `ohana`                                  | Portal (1.ª generación)  |
| Dispositivo y hardware `aloha`                    | Portal+ (1.ª generación) |
| Ninguno de los dos en un Portal de 1.ª generación | Familia Meta Portal      |

## Firmware

Compilaciones y descargas para cada modelo:

- [Portal (1.ª generación)](/es/hardware/firmware/builds/meta-portal-10-gen1/)
- [Portal+ (1.ª generación)](/es/hardware/firmware/builds/meta-portal-plus-gen1/)

Según la investigación de la comunidad, se ha probado un exploit, CVE-2026-43499, en ambos modelos con el firmware `1041515800015050`. Panel Assistant no lo necesita ni lo usa y tampoco lo ha probado. Consulta [las compilaciones, los riesgos y la fuente](/es/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Fuentes

- [TechCrunch, octubre de 2018](https://techcrunch.com/2018/10/08/facebook-portal/)
- [Análisis de GearBrain](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)
- [Meta: configuración de Portal para aplicaciones Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)
