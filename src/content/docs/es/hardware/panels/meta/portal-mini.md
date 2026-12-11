---
title: Meta Portal Mini
description: Datos de hardware del Meta Portal Mini, un Portal de segunda generación de 8 pulgadas con la misma plataforma Qualcomm QCS605 que el Portal de 10 pulgadas (2.ª gen.) medido, y qué cabe esperar al usar Panel Assistant en él.
vendor: Meta
model: Portal Mini
soc: Qualcomm QCS605
android: '10'
screen: 8 pulgadas, 1280 × 800
support: Sin probar
root: No requiere acceso root, se espera que baste con el interruptor de ADB de Meta
webview_ships_with: 'Sin determinar para este modelo'
webview_can_reach: 'Sin determinar. La restricción de fábrica que solo permite la WebView de Meta se ha verificado en el Portal de 10 pulgadas (2.ª gen.), pero no en este modelo'
released: '2019'
evidence: [documented, platform]
sidebar:
  label: Portal Mini
  order: 2
---

:::note
**Sin probar.** Aún no se ha ejecutado Panel Assistant en ningún Portal Mini. Un propietario indica que el dispositivo se identifica como `omni`, la misma plataforma Android que el [Portal de 10 pulgadas (2.ª gen.)](/es/hardware/panels/meta/portal-10-gen2/), por lo que recibe el perfil de la familia Meta Portal.
:::

El Portal Mini es el Portal de segunda generación más pequeño, con una pantalla de 8 pulgadas. Un desmontaje publicado identifica el mismo procesador Qualcomm **QCS605** que se midió en el modelo de 10 pulgadas (2.ª gen.) y la misma cantidad de memoria. Cabe esperar que se comporte como ese modelo salvo por la pantalla.

|                | Portal Mini                                                    | Portal de 10 pulgadas (2.ª gen.), medido |
| -------------- | -------------------------------------------------------------- | ---------------------------------------- |
| Pantalla       | 8 pulgadas, 1280×800                                           | 10,1 pulgadas, 1280×800                  |
| SoC            | Qualcomm QCS605 (desmontaje de TechInsights)                   | Qualcomm QCS605                          |
| RAM            | 3 GB LPDDR4X                                                   | Unos 3 GB                                |
| Almacenamiento | 8 GB                                                           | 6,7 GB para aplicaciones y datos         |
| Android        | 10                                                             | 10                                       |
| Conectividad   | Wi-Fi 5, Bluetooth 5.0, USB-C detrás de la rejilla del altavoz | Wi-Fi, Bluetooth LE, USB-C               |
| Lanzamiento    | 2019                                                           | 2019                                     |

## Configuración y uso

Todo lo que se indica a continuación se midió en el [Portal de 10 pulgadas (2.ª gen.)](/es/hardware/panels/meta/portal-10-gen2/). Cabe esperar que también se aplique aquí, ya que este modelo ejecuta el mismo software de Meta en la misma plataforma Android 10. Aún no se ha comprobado en este modelo. Consulta cada apartado de esa página:

- [Antes de comprar](/es/hardware/panels/meta/portal-10-gen2/#antes-de-comprar): la cuenta de Meta debe mantener la sesión iniciada y ADB deja de estar disponible tras reiniciar.
- [Activar ADB](/es/hardware/panels/meta/portal-10-gen2/#habilitar-adb) e [instalar Panel Assistant](/es/hardware/panels/meta/portal-10-gen2/#instalar-panel-assistant).
- [Qué funciona](/es/hardware/panels/meta/portal-10-gen2/#qué-funciona) y [limitaciones actuales](/es/hardware/panels/meta/portal-10-gen2/#limitaciones-actuales).
- [Actualizaciones](/es/hardware/panels/meta/portal-10-gen2/#actualizaciones), [privacidad](/es/hardware/panels/meta/portal-10-gen2/#privacidad) y [restablecimiento de fábrica](/es/hardware/panels/meta/portal-10-gen2/#recuperación-restablecimiento-de-fábrica).

En el primer arranque, la aplicación del panel selecciona el perfil a partir de los datos que comunica el Portal. Consulta [cómo reconoce la aplicación del panel un Portal](/es/hardware/panels/meta/#how-to-tell-which-model-you-have). El nombre en clave que comunica este modelo es el dato más útil que un propietario puede [enviar](https://github.com/panel-assistant/android/issues).

## Firmware

<div lang="en">

Community research reports Portal Mini on `omni`, firmware `3051355900018050`, kernel `4.9.227-perf+`, as a tested target for CVE-2026-43499. See [the family security and provisioning note](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for possible benefits, limits and the source; Panel Assistant has not independently tested this exploit.

</div>

Consulta el [catálogo de firmware del Portal Mini](/es/hardware/firmware/builds/meta-portal-mini-8/) para ver las compilaciones indexadas, las URL originales de descarga de Meta y las copias en Internet Archive.

## Fuentes

- [TechInsights, desmontaje del Facebook Portal Mini DT90GB](https://www.techinsights.com/products/ddt-2007-804): el procesador QCS605.
- [Wikipedia, Meta Portal](https://en.wikipedia.org/wiki/Meta_Portal): pantalla, memoria, almacenamiento, versión de Android, conectividad y lanzamiento.
