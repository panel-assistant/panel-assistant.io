---
title: Meta Portal Mini
description: Configura Panel Assistant en el Meta Portal Mini de 8 pulgadas, aún sin probar, y consulta sus características de hardware.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 pulgadas, 1280 × 800
support: Sin probar
root: No requiere acceso root. Se espera que baste con el interruptor de ADB de Meta
webview_ships_with: 'Sin determinar para este modelo'
webview_can_reach: 'Sin determinar. El firmware solo acepta la WebView de Meta, por lo que solo Meta puede actualizarla a una versión superior. Esto se deduce del firmware y aún no se ha comprobado en un dispositivo'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Sin probar.** Aún no se ha ejecutado Panel Assistant en ningún Portal Mini.

Sigue los pasos del [Portal de 10 pulgadas (2.ª gen.)](/es/hardware/panels/meta/portal-10-gen2/). Se espera que también funcionen en este modelo.

<a id="set-it-up"></a>

## Configuración

1. Lee [Antes de comprar](/es/hardware/panels/meta/portal-10-gen2/#before-you-buy). Mantén iniciada la sesión de Facebook. Si la cierras, es posible que no puedas volver a activar ADB.
2. [Activa ADB](/es/hardware/panels/meta/portal-10-gen2/#enabling-adb) (depuración USB). De forma predeterminada, se desactiva al reiniciar.
3. [Instala Panel Assistant](/es/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). En el Portal Mini, el valor inicial de **Zoom (%)** es 100, no 85. Cámbialo solo si el panel de control no se ve bien.
4. Opcional: activa el ajuste **Mantener ADB por USB activado** en la aplicación del panel. Tras reiniciar, puede restablecer la depuración USB, pero no la depuración por red.

Las [actualizaciones](/es/hardware/panels/meta/portal-10-gen2/#updates) normales no requieren depuración USB ni por red.

Después, consulta [qué funciona](/es/hardware/panels/meta/portal-10-gen2/#what-works), las [limitaciones actuales](/es/hardware/panels/meta/portal-10-gen2/#current-limitations) y la información sobre [privacidad](/es/hardware/panels/meta/portal-10-gen2/#privacy).

Usa el [restablecimiento de fábrica](/es/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) solo como último recurso. Borra todo, incluidos la aplicación del panel y sus ajustes. Para volver a configurarlo, tendrás que iniciar sesión en Meta.

Un propietario indica que el Portal Mini se identifica como `omni`, por lo que recibe el [perfil de la familia Meta Portal](/es/hardware/panels/meta/#how-to-tell-which-model-you-have). Si tienes uno, [envíanos el nombre en clave del dispositivo](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md).

## Hardware

|                | Portal Mini                                                    |
| -------------- | -------------------------------------------------------------- |
| Pantalla       | 8 pulgadas, 1280×800                                           |
| SoC            | Qualcomm QCS605                                                |
| RAM            | 3 GB LPDDR4X                                                   |
| Almacenamiento | 8 GB                                                           |
| Android        | 10                                                             |
| Audio          | Altavoz, micrófonos sin confirmar                              |
| Conectividad   | Wi-Fi 5, Bluetooth 5.0, USB-C detrás de la rejilla del altavoz |
| Lanzamiento    | 2019                                                           |

## Firmware

Consulta las compilaciones en el [catálogo de firmware del Portal Mini](/es/hardware/firmware/builds/meta-portal-mini-8/).

Según las investigaciones de la comunidad, se ha probado [CVE-2026-43499](/es/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) en el firmware `3051355900018050`. Panel Assistant no necesita este exploit ni lo ha probado.

<a id="sources"></a>

## Fuentes

- [TechInsights, desmontaje del Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804): el procesador QCS605.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal): pantalla, memoria, almacenamiento, versión de Android, conectividad y lanzamiento.
