---
title: Familia Meta Portal
description: Qué modelos de Meta Portal funcionan con Panel Assistant, cómo distinguirlos y qué conviene saber antes de comprar uno de segunda mano.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
vendor: Meta
panelIndex: true
sidebar:
  label: Resumen
  order: 0
---

Si vas a comprar uno, busca el **Portal 10" (2.ª generación)**, modelo **WD50JM**, el único Portal que hemos probado. Debes mantener iniciada la sesión de una cuenta de Meta. Lee primero [Antes de comprar](/es/hardware/panels/meta/portal-10-gen2/#before-you-buy). De forma predeterminada, la conexión de depuración que se usa para la configuración (ADB) se pierde al reiniciar.

<a id="models-and-support"></a>

## Modelos y compatibilidad

| Modelo                                                                      | Lanzamiento | Pantalla                                | Android | Nombre en clave del dispositivo       | Compatibilidad con Panel Assistant                                         |
| --------------------------------------------------------------------------- | ----------- | --------------------------------------- | ------- | ------------------------------------- | -------------------------------------------------------------------------- |
| **[Portal 10" (2.ª generación)](/es/hardware/panels/meta/portal-10-gen2/)** | 2019        | 10,1 pulgadas, 1280×800                 | 10      | `omni` (comprobado en el dispositivo) | **Preliminar**. Una unidad probada                                         |
| [Portal Mini](/es/hardware/panels/meta/portal-mini/)                        | 2019        | 8 pulgadas, 1280×800                    | 10      | `omni` (informe de un propietario)    | Sin probar. Perfil de la familia                                           |
| [Portal+ (2.ª generación)](/es/hardware/panels/meta/portal-plus-gen2/)      | 2021        | 14 pulgadas, 2160×1440                  | 10      | `cipher` (informe de la comunidad)    | Sin probar. Perfil de la familia                                           |
| [Portal Go](/es/hardware/panels/meta/portal-go/)                            | 2021        | 10,1 pulgadas, 1280×800, con batería    | 10      | `terry` (informe de la comunidad)     | Sin probar                                                                 |
| [Portal (1.ª generación)](/es/hardware/panels/meta/portal-gen1/)            | 2018        | 10,1 pulgadas, 1280×800                 | 9       | `aloha` (informes de propietarios)    | Sin probar. Según los informes, tiene sensor de luz, pero no de movimiento |
| [Portal+ (1.ª generación)](/es/hardware/panels/meta/portal-gen1/)           | 2018        | 15,6 pulgadas, 1920×1080, giratoria     | 9       | `aloha` (informes de propietarios)    | Sin probar                                                                 |
| Portal TV                                                                   | 2019        | Sin pantalla, se conecta a un televisor | 9       | `ripley` (informes de propietarios)   | **No compatible**. Carece de pantalla y de entrada táctil propias          |

Los perfiles de Portal requieren la versión 1.0 o posterior de la aplicación del panel. Los perfiles de la versión 1.1 aún no se han confirmado en una unidad física. Los datos de los modelos sin probar proceden de Meta y de informes públicos.

<a id="set-up-a-portal"></a>

## Cómo configurar un Portal

:::caution
**Mantén iniciada la sesión de la cuenta de Meta y no desactives la aplicación de configuración de Meta.** Al eliminar la cuenta y desactivar esa aplicación, desapareció el interruptor de ADB del Portal probado. Solo pudimos recuperarlo con un [restablecimiento por hardware](/es/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset), que borra todo.
:::

Estos pasos funcionaron en el modelo de 10" (2.ª generación) y no se ha confirmado que funcionen en otros modelos. [Meta documenta el interruptor de ADB](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) para todos los modelos.

En el paso 3, Panel Assistant intenta desactivar el verificador de paquetes de Android en los Portal que indican `omni` o `aloha` como nombre en clave. A partir de 1.1.0-rc2 también lo hace en `cipher` y `terry`. Con versiones anteriores, esos modelos pueden rechazar las actualizaciones de aplicaciones. Android omite entonces la comprobación de la firma de Meta en aplicaciones y actualizaciones.

La opción **Quitar de este panel** intenta restaurar el ajuste mediante ADB por red. Si el intento falla, la desinstalación puede continuar.

1. Durante la configuración, inicia sesión en Meta con Facebook, ya que WhatsApp no nos funcionó. Si puedes, rechaza la descarga del firmware, porque Meta no publica ningún método para volver a la versión anterior.
2. Abre **Ajustes › Depuración** y pulsa [**ADB activado**](/es/hardware/panels/meta/portal-10-gen2/#enabling-adb). Si se te solicita, introduce el PIN que estableciste para la cuenta de Meta durante la configuración.
3. Instala la aplicación del panel desde Home Assistant con el [instalador por USB](/es/install/install-over-usb/).

<a id="how-to-tell-which-model-you-have"></a>

## Cómo identificar tu modelo

Busca **WD50JM** en la etiqueta del modelo de 10" (2.ª generación). Los vendedores suelen anunciar todas las generaciones como «Portal». El Portal anterior (1.ª generación) tiene una pantalla del mismo tamaño, pero carece del interruptor deslizante de privacidad de tres posiciones.

Para cualquier otro modelo, compara la pantalla con los datos de [la tabla anterior](#models-and-support).

Una vez instalada la aplicación del panel, sus [diagnósticos](/es/manage/troubleshooting/) muestran qué perfil ha seleccionado. El nombre en clave aparece entre corchetes al final de la línea `Device=`. Según los propietarios, ambos modelos de 1.ª generación usan el nombre en clave `aloha`, por lo que la aplicación también comprueba el nombre del hardware.

| Datos que comunica Android                           | Perfil                                                                  |
| ---------------------------------------------------- | ----------------------------------------------------------------------- |
| Modelo **Portal** y dispositivo `omni`               | [Portal 10" (2.ª generación)](/es/hardware/panels/meta/portal-10-gen2/) |
| `terry`                                              | Portal Go, desde la versión 1.1                                         |
| Hardware `ohana`                                     | Portal (1.ª generación), desde la versión 1.1                           |
| Dispositivo y hardware `aloha`                       | Portal+ (1.ª generación), desde la versión 1.1                          |
| Cualquier otro `omni`, `aloha` u `ohana`, o `cipher` | Familia Meta Portal                                                     |
| Cualquier otro valor, incluido `ripley`              | [Genérico](/es/install/supported-panels/#every-other-android-panel)     |

El perfil de la familia permite apagar la pantalla por completo. La propia aplicación del panel comprueba si hay cámara, micrófono y sensor de luz.

Si tienes un modelo sin probar, [envíanos](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) su nombre en clave y su perfil.

<a id="limits-to-expect"></a>

## Limitaciones que debes tener en cuenta

- **No se necesita acceso root.** Los Portal de fábrica carecen de él. Si durante una [actualización](/es/hardware/panels/meta/portal-10-gen2/#updates) de la aplicación del panel el aviso de instalación de Android permanece en pantalla, pulsa **Instalar**.
- **Vista remota:** desde la versión 1.1, puedes ver el panel de control integrado y pulsar sus elementos desde Home Assistant mientras esté en pantalla. Las demás pantallas requieren acceso root o Android 11, y el Portal probado no dispone de ninguno de los dos.
- **Solo Meta puede actualizar WebView** en el firmware original verificado. El Portal probado salió de fábrica con Chromium **131** y Meta lo actualizó a la versión **138** en noviembre de 2026.
- **Chromium 138 ya no recibe correcciones de seguridad de Chromium.** No conocemos ningún fallo del panel de control causado por esta versión. Las versiones de WebView de los demás modelos siguen sin verificarse.
- [Meta dejó de vender los Portal en 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/). Cabe esperar que dejen de funcionar más servicios de Meta y, posiblemente, el inicio de sesión. La aplicación del panel no depende de esos servicios.
- **Solo Meta controla la cuenta**, y el interruptor de ADB depende de ella. La configuración tras un restablecimiento de fábrica también.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 y aprovisionamiento de la comunidad

Panel Assistant no necesita ni utiliza este método. Los intentos pueden bloquear o reiniciar el dispositivo.

[CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499) es una vulnerabilidad del kernel de Linux que puede permitir que una aplicación maliciosa tome el control del dispositivo. Está [clasificada como de gravedad alta](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json), con una puntuación CVSS 3.1 de **7.8**.

Una [investigación de la comunidad](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) aprovecha la vulnerabilidad para obtener acceso temporal con privilegios en los Portal. A 29 de octubre de 2026, su autor [indica que ha probado estas compilaciones](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models):

| Modelo                                   | Compilación del firmware |
| ---------------------------------------- | ------------------------ |
| Portal y Portal+ (1.ª generación)        | `1041515800015050`       |
| Portal 10" (2.ª generación), Portal Mini | `3051355900018050`       |
| Portal+ (2.ª generación)                 | `4051355900018050`       |
| Portal Go                                | `5051355900018050`       |

No hemos probado estas compilaciones. Es posible que el método no funcione en otras.

- **La configuración predefinida recomendada, `kiosk`, sustituye a Panel Assistant.** Instala otra aplicación como pantalla de inicio y como propietario del dispositivo (Device Owner), elimina las cuentas de Meta y desactiva servicios.
- **No corrige la vulnerabilidad.** La investigación no ha establecido ningún método para actualizar WebView.

## Firmware

Compilaciones, descargas de Meta y copias de Internet Archive. Los enlaces de Meta pueden caducar.

- [Portal (1.ª generación)](/es/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1.ª generación)](/es/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2.ª generación)](/es/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/es/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2.ª generación)](/es/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/es/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/es/hardware/firmware/builds/meta-portal-tv/).

<a id="also-sold-as"></a>

## También se vende como

Facebook Portal, Portal Plus.
