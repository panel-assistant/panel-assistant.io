---
title: Meta Portal+ (2.ª gen.)
description: Datos de hardware y enlaces de configuración del Meta Portal+ (2.ª gen.), el Portal de 14 pulgadas de 2021, aún sin probar con Panel Assistant.
vendor: Meta
model: Portal+ (2.ª gen.)
soc: No publicado
android: '10'
screen: 14 pulgadas, 2160 × 1440
support: Sin probar
root: No requiere acceso root. Se espera que baste con el interruptor de ADB de Meta
webview_ships_with: 'Sin determinar para este modelo'
webview_can_reach: 'Sin determinar. El firmware solo acepta la WebView de Meta, así que solo Meta puede actualizarla a una versión superior. Esta información se ha extraído del firmware y aún no se ha comprobado en un dispositivo'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal+ (2.ª gen.)
  order: 3
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Sin probar con Panel Assistant.**

Sigue los pasos del [Portal de 10 pulgadas (2.ª gen.)](/es/hardware/panels/meta/portal-10-gen2/), que sí se ha probado. Se espera que también sirvan para este modelo, ya que ambos usan el mismo software de Meta sobre Android 10.

<a id="setup-and-use"></a>

## Configuración y uso

1. Lee [Antes de comprar](/es/hardware/panels/meta/portal-10-gen2/#before-you-buy). La sesión de la cuenta de Meta debe permanecer abierta y, de forma predeterminada, se pierde el acceso a ADB al reiniciar.
2. [Activa ADB](/es/hardware/panels/meta/portal-10-gen2/#enabling-adb).
3. [Instala Panel Assistant](/es/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Opcional, con el perfil de la familia Meta Portal: en los ajustes avanzados de **Sistema**, abre **Configurar** y activa **Mantener ADB por USB activado**. Tras reiniciar, esta opción puede volver a activar la depuración por USB, pero no la depuración por red.
5. [Envíanos el nombre en clave del dispositivo](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) que comunica tu Portal. Aún no hemos recibido ninguno de este modelo.

La app [elige el perfil](/es/hardware/panels/meta/#how-to-tell-which-model-you-have) automáticamente. Si tu Portal+ comunica `cipher` u `omni`, usa el perfil de la familia Meta Portal. En los demás casos, usa el perfil genérico.

Según las investigaciones de la comunidad, el nombre en clave de este modelo es `cipher`. En versiones anteriores a 1.1.0-rc2, Panel Assistant no desactiva la comprobación de aplicaciones de Meta en `cipher`, por lo que es posible que se rechacen las actualizaciones de la app.

Como último recurso, se espera que el [restablecimiento de fábrica](/es/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset) del modelo de 10 pulgadas también funcione en este modelo. Se borra todo y, para volver a configurarlo, hay que iniciar sesión en Meta.

## Hardware

|            | Portal+ (2.ª gen.)                                                       |
| ---------- | ------------------------------------------------------------------------ |
| Pantalla   | 14 pulgadas, 2160×1440, orientación horizontal, soporte inclinable       |
| SoC        | No publicado                                                             |
| Cámara     | 12 MP, campo de visión de 131°                                           |
| Audio      | Cuatro micrófonos, dos altavoces y un subwoofer                          |
| Privacidad | Botón para desactivar la cámara y el micrófono, tapa de cámara integrada |
| Red        | Wi-Fi de doble banda, Bluetooth 5.1                                      |

Para comparar, consulta las [especificaciones del modelo de 10 pulgadas](/es/hardware/panels/meta/portal-10-gen2/#specifications). El modelo con pantalla giratoria de 15,6 pulgadas es el [Portal+ (1.ª gen.)](/es/hardware/panels/meta/portal-gen1/).

## Firmware

El [catálogo de firmware](/es/hardware/firmware/builds/meta-portal-plus-gen2/) recoge las compilaciones y los enlaces de descarga.

Según las investigaciones de la comunidad, se ha probado CVE-2026-43499 en el firmware `4051355900018050` con el kernel `4.9.227-perf+`. Panel Assistant no necesita este método y no lo hemos probado. Consulta [sus limitaciones y la fuente](/es/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Fuentes

- [Reviewed](https://www.reviewed.com/smarthome/content/facebook-portal-plus-review) y [Stuff](https://www.stuff.tv/review/facebook-portal-review-brilliant-at-the-basics): pantalla, cámara, controles de privacidad y conectividad inalámbrica.
- [Meta for Developers: configuración de Portal para aplicaciones de Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): versión de Android y procedimiento para activar ADB.
