---
title: Familia Meta Portal
description: Qué modelos de Meta Portal funcionan con Panel Assistant y con qué limitaciones, cómo los reconoce la aplicación del panel y qué conviene saber antes de comprar un Portal usado o sin abrir como panel de pared para Home Assistant.
sourceCommit: 08db8a47ec8dc9404eb3d23533cd5779916c3d63
vendor: Meta
panelIndex: true
sidebar:
  label: Resumen
  order: 0
---

No se han encontrado notas de versión del fabricante que coincidan con los números de compilación de Portal incluidos en el índice. El catálogo de firmware recoge metadatos de los paquetes y copias de los archivos de descarga. Los anuncios de producto de Meta no permiten saber qué cambió en una compilación concreta.

:::note
**Se ha examinado un modelo en una unidad física, el [Portal 10" (2.ª generación)](/es/hardware/panels/meta/portal-10-gen2/).** Su página recoge las mediciones, qué funciona, qué limitaciones se observaron y qué pasos de configuración importan. La compatibilidad con Portal, incluidos sus dos perfiles, está disponible desde la versión 1.0 de la aplicación del panel. Las versiones anteriores usan el perfil genérico en un Portal. Panel Assistant 1.1 añade perfiles propios para el Portal (1.ª generación), el Portal+ (1.ª generación) y el Portal Go. La información sobre los demás modelos de esta página procede de la documentación de Meta para desarrolladores y de informes públicos de propietarios, y queda pendiente de comprobar en unidades físicas.
:::

Meta (antes Facebook) vendió Portal como pantalla inteligente para videollamadas desde 2018 hasta que dejó de comercializar los modelos de consumo en 2022 ([MobileSyrup, junio de 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)). Todos los Portal funcionan con Android bajo la interfaz de Meta. La documentación de Meta para desarrolladores describe el interruptor **ADB Enabled**, en **Ajustes › Depuración (Settings › Debug)**, para todos los modelos ([Meta, configuración de Portal para aplicaciones Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)). Ese interruptor permite a Panel Assistant instalar la aplicación del panel y convierte a Portal en una de las pocas pantallas inteligentes económicas y fáciles de encontrar que pueden usarse como panel de Home Assistant sin acceso root.

Es una opción atractiva de segunda mano. Por lo general, cuesta poco y ofrece una pantalla de 10 pulgadas bien construida, con cámara, micrófonos, altavoz y deslizador de privacidad. También tiene condiciones poco habituales en un panel de pared dedicado. Las principales son que la sesión de la cuenta de Meta debe permanecer iniciada y que la conexión de depuración se pierde al reiniciar. Consulta la [página del modelo de 10 pulgadas de 2.ª generación](/es/hardware/panels/meta/portal-10-gen2/#antes-de-comprar) antes de comprarlo.

<a id="also-sold-as"></a>

## También se vende como

Facebook Portal, Meta Portal, Portal (2nd gen), Portal 10", Portal Mini, Portal+, Portal Plus, Portal Go, modelo WD50JM (10 pulgadas, 2.ª generación). Los nombres en clave de dispositivo incluyen `omni`, `aloha`, `ohana`, `cipher` y `terry`, y el prefijo de paquetes de software de Meta es `com.facebook.aloha`.

<a id="models-and-support"></a>

## Modelos y compatibilidad

| Modelo                                                                 | Lanzamiento | Pantalla                                | Android | Nombre en clave del dispositivo     | Compatibilidad con Panel Assistant                                                                                                                                                                                                           |
| ---------------------------------------------------------------------- | ----------- | --------------------------------------- | ------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Portal (2.ª generación)**                                            | 2019        | 10,1 pulgadas, 1280×800, horizontal     | 10      | `omni` (medido)                     | **[Preliminar](/es/hardware/panels/meta/portal-10-gen2/)**. Una unidad probada, con perfil de hardware propio                                                                                                                                |
| [Portal Mini](/es/hardware/panels/meta/portal-mini/)                   | 2019        | 8 pulgadas, 1280×800                    | 10      | `omni` (informe de un propietario)  | Perfil de la familia, pendiente de probar                                                                                                                                                                                                    |
| [Portal+ (2.ª generación)](/es/hardware/panels/meta/portal-plus-gen2/) | 2021        | 14 pulgadas, 2160×1440                  | 10      | `cipher` (informe de la comunidad)  | Pendiente de probar. Perfil de la familia                                                                                                                                                                                                    |
| [Portal Go](/es/hardware/panels/meta/portal-go/)                       | 2021        | 10,1 pulgadas, 1280×800, con batería    | 10      | `terry` (informe de la comunidad)   | Pendiente de probar. Perfil propio en Panel Assistant 1.1, pendiente de confirmar en una unidad física                                                                                                                                       |
| [Portal (1.ª generación)](/es/hardware/panels/meta/portal-gen1/)       | 2018        | 10,1 pulgadas, 1280×800                 | 9       | `aloha` (informes de propietarios)  | Pendiente de probar. Perfil propio en Panel Assistant 1.1, pendiente de confirmar en una unidad física. Es una plataforma más antigua con menos sensores. Según los informes, tiene sensor de luz ambiental y carece de sensor de movimiento |
| [Portal+ (1.ª generación)](/es/hardware/panels/meta/portal-gen1/)      | 2018        | 15,6 pulgadas, 1920×1080, giratoria     | 9       | `aloha` (informes de propietarios)  | Pendiente de probar. Perfil propio en Panel Assistant 1.1, pendiente de confirmar en una unidad física                                                                                                                                       |
| Portal TV                                                              | 2019        | Sin pantalla, se conecta a un televisor | 9       | `ripley` (informes de propietarios) | **Sin compatibilidad**. Carece de pantalla y de entrada táctil propias                                                                                                                                                                       |

Las versiones de Android se indican según la documentación de Meta para desarrolladores, que sitúa a la gama de 2.ª generación, Mini y Go en Android 10 y a los modelos de 1.ª generación en Android 9. Ambas versiones superan el mínimo de Panel Assistant, Android 8.0.

<a id="how-to-tell-which-model-you-have"></a>

## Cómo identificar tu modelo

El modelo de **10 pulgadas (2.ª generación)** lleva el número **WD50JM** en la etiqueta. Busca ese número en los anuncios de segunda mano. Los vendedores suelen anunciar todas las generaciones simplemente como «Portal» y la de 1.ª generación corresponde a una plataforma distinta y más antigua.

Cuando la selección de perfil es automática, la aplicación del panel identifica el Portal a partir de los datos que comunica Android, con independencia del nombre impreso en la caja por Meta.

- Si un Portal comunica el modelo **Portal** y el nombre en clave **`omni`**, la aplicación lo identifica como el modelo de 10 pulgadas (2.ª generación) y le asigna su [perfil propio](/es/hardware/panels/meta/portal-10-gen2/), con la cámara, los micrófonos y el sensor de luz habilitados según lo observado en las pruebas.
- En Panel Assistant 1.1, si un Portal comunica **`terry`**, recibe el perfil propio del Portal Go. En los Portal de 1.ª generación, si Android comunica **`ohana`** como hardware, se aplica el perfil del Portal (1.ª generación). Si comunica **`aloha`** como dispositivo y hardware, se aplica el perfil del Portal+ (1.ª generación). Los tres perfiles están pendientes de confirmar en una unidad física.
- Cualquier otro Portal que comunique **`omni`** (la plataforma de Android 10, que según los informes comparte el Mini), **`aloha`** o **`ohana`** (la plataforma de Android 9 de los Portal y Portal+ de 1.ª generación) o **`cipher`** (según los informes sobre el Portal+ de 2.ª generación) recibe el **perfil de la familia Meta Portal**. Este perfil conserva el apagado real de la pantalla y la gestión del lanzador de Meta. Deja a la aplicación del panel comprobar si hay cámara y micrófono y no declara un sensor de luz ni una densidad de pantalla, porque nada de eso se ha medido en esos modelos.
- Un Portal que comunique cualquier otro nombre en clave, incluido `ripley` en Portal TV, usa el [perfil genérico](/es/install/supported-panels/#todos-los-demás-paneles-android).

Los diagnósticos de la aplicación del panel muestran el perfil seleccionado. Si tienes un Portal Mini, Portal+ o Portal Go, puedes [enviar](https://github.com/panel-assistant/android/issues) el nombre en clave del dispositivo y el perfil seleccionado para ayudar a verificar la entrada de ese modelo en la [lista de paneles](/es/install/supported-panels/).

<a id="what-applies-to-the-whole-family"></a>

## Qué se aplica a toda la familia

Estos puntos proceden de la documentación de Meta o describen propiedades del software común de Meta. Se confirmaron en el modelo de 10 pulgadas (2.ª generación). Es de esperar que también se apliquen a los demás modelos, donde siguen pendientes de confirmación.

- **ADB se activa en los ajustes de Meta, fuera de las opciones de desarrollador de Android.** Está en **Settings › Debug › ADB Enabled** (Ajustes › Depuración). La documentación de Meta indica que introduzcas el PIN si se solicita. En la unidad probada, era el PIN de la cuenta de Meta establecido durante la configuración.
- **Para acceder a los ajustes, primero hay que iniciar sesión con Meta durante la configuración.** Meta ofrece iniciar sesión con Facebook o WhatsApp. En nuestra prueba solo funcionó Facebook. Mantén la sesión iniciada mientras uses el Portal como panel. La [página del modelo de 10 pulgadas de 2.ª generación](/es/hardware/panels/meta/portal-10-gen2/#antes-de-comprar) explica por qué.
- **El firmware original carece de acceso root.** Los Portal comerciales traen compilaciones de producción bloqueadas, sin `su`, y no se conoce una forma de desbloquear el cargador de arranque. La investigación de la comunidad informa de que es posible realizar un aprovisionamiento con privilegios temporales en compilaciones concretas. Consulta [CVE-2026-43499](#cve-2026-43499-and-community-provisioning). Panel Assistant funciona sin root en un Portal. La actualización autónoma de la aplicación y el control remoto mediante capturas de pantalla, que dependen de root en este dispositivo, no están disponibles. El Portal probado funciona con Android 10 y la función de accesibilidad para hacer capturas sin root requiere Android 11.
- **Durante la configuración, Panel Assistant intenta desactivar el verificador de paquetes en los Portal que comunican `omni` o `aloha`.** Cuando el verificador está desactivado, el instalador de Android omite la comprobación de la firma de Meta en aplicaciones y actualizaciones, incluidas las actualizaciones de la aplicación del panel. Durante la configuración se guarda el estado del verificador que debe restaurarse. Si el verificador ya está desactivado cuando se guarda por primera vez, se registra el estado original del firmware, con el verificador activado. La opción **Quitar de este panel** de Panel Assistant intenta restaurar el estado guardado mediante ADB por red. Si el intento falla, la aplicación puede desinstalarse igualmente.
- **WebView propio de Meta.** El firmware original verificado solo admite el proveedor de Meta, así que solo Meta puede actualizarlo. El Portal de 10 pulgadas de 2.ª generación probado salió de fábrica con Chromium **131**. En noviembre de 2026, el actualizador de Meta instaló WebView 16.0.1, basado en Chromium **138**. Chromium 138 ya no recibe correcciones de seguridad de Chromium, aunque no se le ha atribuido ningún fallo del panel de control. La investigación comunitaria de aprovisionamiento descrita más abajo todavía no ha establecido una vía validada para actualizar WebView. Las versiones y los límites de actualización de otros modelos Portal siguen sin verificarse.
- **Meta está retirando Portal.** Meta dejó de vender estos dispositivos en 2022 y ha ido retirando funciones desde entonces. Cabe esperar que más servicios propios de Meta, y posiblemente algunos métodos de inicio de sesión, dejen de funcionar con el tiempo. La aplicación del panel funciona con independencia de esos servicios. Solo Meta controla la cuenta y el interruptor ADB cuyo acceso depende de ella.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 y aprovisionamiento de la comunidad

**A 29 de octubre de 2026**, [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499), publicada el 21 de mayo de 2026, es una vulnerabilidad en el mecanismo de bloqueo rtmutex/futex del kernel de Linux que puede permitir que código que ya se ejecuta localmente obtenga mayores privilegios. El [registro oficial de la CVE](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) le asigna gravedad alta y una puntuación CVSS 3.1 de **7.8**. El código local no fiable, como una aplicación maliciosa, podría aprovecharla para tomar el control del dispositivo. También abre la posibilidad de que los propietarios cambien ajustes que normalmente están restringidos.

Una investigación de la comunidad describe el aprovisionamiento con privilegios temporales en compilaciones concretas de Portal. Panel Assistant no ha verificado de forma independiente los resultados que comunica el autor. El proyecto de investigación también incluye Portal TV, que sigue sin ser compatible con Panel Assistant.

La [versión en inglés de esta sección](https://panel-assistant.io/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) recoge más detalles sobre la investigación.

Panel Assistant sigue usando la [instalación por USB en firmware original](/es/hardware/panels/meta/portal-10-gen2/#instalar-panel-assistant) y carece de integración con este exploit. Los intentos de explotación pueden bloquear o reiniciar el dispositivo. Los cambios persistentes de aprovisionamiento dejan la vulnerabilidad sin corregir. Las mediciones con firmware original y los niveles de compatibilidad indicados en estas páginas siguen vigentes.

## Firmware

Estos catálogos recogen las compilaciones indexadas, las URL de descarga originales de Meta y las copias de Internet Archive. Las URL originales son enlaces firmados de la CDN y pueden caducar.

- [Portal (1.ª generación)](/es/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1.ª generación)](/es/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2.ª generación)](/es/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/es/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2.ª generación)](/es/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/es/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/es/hardware/firmware/builds/meta-portal-tv/), que no es compatible como panel de Panel Assistant.

<a id="sources"></a>

## Fuentes

- La [documentación de Meta para desarrolladores sobre la configuración de Portal para aplicaciones Android](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) explica cómo activar **ADB Enabled** en **Settings › Debug** y recoge los modelos compatibles y la versión de Android de cada uno.
- [MobileSyrup, junio de 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/), sobre el fin de la comercialización de los modelos Portal de consumo por parte de Meta.
