---
title: Meta Portal Go
description: Qué cabe esperar al usar Panel Assistant en el Meta Portal Go, el Portal de 2021 con batería y pantalla de 10,1 pulgadas. Aún no se ha probado.
vendor: Meta
model: Portal Go
soc: No publicado
android: '10'
screen: 10,1 pulgadas, 1280 × 800
support: Sin probar
root: No requiere acceso root. Se espera que baste con el interruptor de ADB de Meta
webview_ships_with: 'Sin determinar para este modelo'
webview_can_reach: 'Sin determinar. El firmware solo admite la WebView de Meta, por lo que solo Meta puede subir la versión. Esto se deduce del firmware y aún no se ha comprobado en una unidad física'
released: '2021'
evidence: [documented, platform]
sidebar:
  label: Portal Go
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

**Sin probar:** aún no se ha ejecutado Panel Assistant en ningún Portal Go. Los enlaces siguientes llevan a las instrucciones para el [Portal de 10 pulgadas (2.ª gen.)](/es/hardware/panels/meta/portal-10-gen2/), el modelo que hemos probado. La mayoría deberían servir también para este modelo, ya que ambos usan el mismo software de Meta en Android 10.

Hay dos cosas que podrían ser distintas en el Portal Go:

- **En versiones anteriores a 1.1.0-rc2, es posible que se rechacen las actualizaciones de la app.** Esas versiones no desactivan la comprobación de apps de Meta, el salvapantallas ni la barra para deslizar hacia arriba en los dispositivos con el nombre en clave `terry`. Las investigaciones de la comunidad atribuyen ese nombre en clave a este modelo.
- **Es posible que el restablecimiento de fábrica no funcione.** El primer paso es desconectar la alimentación y este modelo tiene batería. El restablecimiento borra todo y, para volver a configurar el dispositivo, hay que iniciar sesión en Meta.

<a id="setup"></a>

## Configuración

1. Lee [Antes de comprar](/es/hardware/panels/meta/portal-10-gen2/#before-you-buy). Mantén abierta la sesión de la cuenta de Meta o puede que no puedas volver a activar ADB.
2. [Activa ADB](/es/hardware/panels/meta/portal-10-gen2/#enabling-adb) para que tu ordenador pueda instalar la app mediante un cable de datos USB-C. El puerto USB-C está detrás de una tapa de goma.
3. [Instala Panel Assistant](/es/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant).
4. Opcional: activa **Mantener ADB por USB activado** en los ajustes avanzados de **Sistema** de la página **Configurar** del panel. Tras un reinicio, esta opción puede volver a activar la depuración por USB, pero no la depuración por red.

Consulta también [qué funciona](/es/hardware/panels/meta/portal-10-gen2/#what-works), las [limitaciones actuales](/es/hardware/panels/meta/portal-10-gen2/#current-limitations), las [actualizaciones](/es/hardware/panels/meta/portal-10-gen2/#updates), la [privacidad](/es/hardware/panels/meta/portal-10-gen2/#privacy) y el [restablecimiento de fábrica](/es/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset).

<a id="camera-voice-and-battery"></a>

## Cámara, voz y batería

Nada de esto se ha comprobado en un Portal Go.

- **Cámara y asistente de voz:** ambos están desactivados inicialmente. Puedes activarlos en **Configurar** si Android indica que hay una cámara y un micrófono.
- **Batería:** Home Assistant debería recibir sensores de nivel, estado de carga, temperatura y salud de la batería, y un sensor binario **Alimentación externa conectada**. Para ello se necesitan Panel Assistant 1.1 y un panel que indique `terry` como nombre en clave.

Si tienes uno, [envíanos](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) el [nombre en clave que comunica](/es/hardware/panels/meta/#how-to-tell-which-model-you-have).

## Hardware

|              | Portal Go                                               |
| ------------ | ------------------------------------------------------- |
| Pantalla     | 10,1 pulgadas, 1280×800                                 |
| SoC          | No publicado                                            |
| Cámara       | 12 MP, ultra gran angular                               |
| Audio        | Cuatro micrófonos, dos altavoces y un altavoz de graves |
| Alimentación | Batería de 44 Wh, base de carga                         |
| Android      | 10                                                      |
| Lanzamiento  | 2021                                                    |

## Firmware

[Compilaciones y descargas del Portal Go](/es/hardware/firmware/builds/meta-portal-go/).

Según las investigaciones de la comunidad, se ha probado CVE-2026-43499 en `terry` con el firmware `5051355900018050` y el kernel `4.9.227-perf+`. Panel Assistant no necesita ni utiliza esta vulnerabilidad y tampoco la ha probado. Consulta [la nota de seguridad](/es/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Fuentes

- [Tech Advisor](https://www.techadvisor.com/article/744754/portal-go-everything-you-need-to-know-about-the-portable-portal.html) y [especificaciones técnicas de Meta](https://www.meta.com/gb/portal/products/portal-go/tech-specs/): pantalla, cámara, audio y batería.
- [Meta for Developers](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): versión de Android, ADB y puerto USB-C.
