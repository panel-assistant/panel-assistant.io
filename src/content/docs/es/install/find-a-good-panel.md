---
title: Qué panel comprar
description: Qué comprobar antes de comprar un panel de pared y qué paneles pueden ejecutar Panel Assistant con su firmware de fábrica.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

**Busca un panel de pared con Android 8.0 o posterior en ARM que permita activar la depuración.** Algunas pantallas inteligentes de grandes marcas vienen bloqueadas.

<a id="check-before-you-buy"></a>

## Qué comprobar antes de comprar

1. **Búscalo en [¿Es compatible mi panel?](/es/install/supported-panels/)** por cualquiera de sus nombres. Consulta en su página de hardware con qué firmware se comprobó. Una actualización posterior puede cambiar lo que permite el panel.
   - En los paneles de la sección **Requieren Android preparado por el propietario** no se puede instalar Panel Assistant con el firmware de fábrica.
2. **Comprueba que el anuncio indique Android 8.0 o posterior en ARM.**
3. **Si el panel no está en la lista, pregunta al vendedor por la depuración.** ¿Se puede activar la depuración por USB o por red (ADB) con el firmware de fábrica?
   - No basta con que aparezcan las Opciones de desarrollador en Ajustes. El fabricante puede restringir la depuración.
4. **Comprueba la caja empotrada.** Las medidas, como 86 mm y 120 mm, varían según el país. Comprueba que la parte trasera del panel encaje en tu caja.
5. **Comprueba la alimentación.** Un mismo modelo puede tener versiones para la red eléctrica, alimentación a través de Ethernet (PoE) y baja tensión.
6. **Comprueba la capacidad de los relés si vas a controlar una carga.** El [NSPanel Pro Gen2 86](/es/hardware/panels/sonoff/nspanel-pro-gen2-86/) anuncia 5 A por relé y 10 A en total para cargas resistivas.
   - Otros tipos de carga pueden requerir un límite más bajo. Los relés necesitan que el panel esté conectado a la red eléctrica.
7. **Elige en función de tu panel de control.** Una pantalla cuadrada pequeña sirve para unos pocos controles. Con 2 GB de RAM, un panel de control exigente tiene poco margen.

Cuando te llegue, [prepara el panel](/es/install/prepare-a-panel/).

<a id="panels-that-run-on-their-own-firmware"></a>

## Paneles que funcionan con su firmware de fábrica

Panel Assistant ha funcionado en todos estos paneles. La página de hardware explica los [niveles de soporte](/es/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Configuración con el firmware de fábrica y pasos documentados

| Panel                                                                                                                        | Soporte                       | Qué comprobar primero                                                                                                                                                                                                                 |
| ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/es/hardware/panels/sonoff/nspanel-pro-86p/) y [120P](/es/hardware/panels/sonoff/nspanel-pro-120p/) | Completo                      | Prueba el modo desarrollador en la aplicación móvil eWeLink. Si no aparece, los [pasos alternativos](/es/hardware/panels/sonoff/#gaining-adb-and-root-access) requieren un ordenador y un cable USB.                                  |
| [Tuya TPA10](/es/hardware/panels/tuya/tpa10/)                                                                                | Completo                      | El acceso a la depuración y el motor del navegador dependen de la versión del firmware. Su página indica las versiones notificadas.                                                                                                   |
| [Shelly Wall Display X2i](/es/hardware/panels/shelly/wall-display-x2i/)                                                      | Completo                      | La posibilidad de desbloquear el modo desarrollador [depende del firmware](/es/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Los relés no funcionan si el panel se alimenta por USB.                            |
| [Meta Portal 10" (2.ª generación)](/es/hardware/panels/meta/portal-10-gen2/)                                                 | Preliminar                    | Lee la advertencia sobre Meta Portal más abajo.                                                                                                                                                                                       |
| [Smatek S9E](/es/hardware/panels/smatek/s9e/)                                                                                | Probado por la comunidad      | La depuración por red (puerto 5555) está activa al arrancar en las dos compilaciones examinadas. Comprueba qué variante vas a comprar: la de red eléctrica o la de PoE/CC.                                                            |
| [Electron WF2489T](/es/hardware/panels/electron/wf2489t/), también vendido como Apolosign WF2489T y ZHICAI SMT1019           | Probado por la comunidad      | Firmware de fábrica V1.0A: Opciones de desarrollador de Android 14. Con el V2.0 del proveedor, la depuración por USB y por el puerto 5555 está activa al arrancar. Las dos compilaciones difieren en el acceso root.                  |
| [Sunworld YC-SM55P](/es/hardware/panels/sunworld/yc-sm55p/)                                                                  | Probado por la comunidad      | La depuración por USB y por el puerto 5555 está activa al arrancar en la compilación de Android 14 examinada. Los anuncios también ofrecen Android 11 o 13. Comprueba qué versión estás comprando.                                    |
| [Sonoff NSPanel Pro Gen2 86](/es/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                | Solo informes de propietarios | En las versiones de firmware examinadas (4.8.0–4.9.6) se siguen los mismos pasos para activar el modo desarrollador de eWeLink. Los informes de uso real corresponden a dos unidades de propietarios con las versiones 4.6.0 y 4.7.0. |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Funcionan, pero el primer paso aún no está documentado

Pregunta al vendedor cómo activar la depuración por USB con el firmware de fábrica y si el puerto USB permite transferir datos.

| Panel                                                                                                 | Soporte                       | Qué comprobar primero                                                            |
| ----------------------------------------------------------------------------------------------------- | ----------------------------- | -------------------------------------------------------------------------------- |
| [Electron WF1589T](/es/hardware/panels/electron/wf1589t/)                                             | Completo                      | Cómo activar la depuración. Los demás pasos están documentados.                  |
| [Electron SMT156](/es/hardware/panels/electron/smt156/)                                               | Probado por la comunidad      | Cómo activar la depuración.                                                      |
| [Portworld YC-SM10P](/es/hardware/panels/portworld/yc-sm10p/), también vendido como Sunworld YC-SM10P | Probado por la comunidad      | Hay dos variantes. Los informes corresponden a la que lleva RK3566 y Android 11. |
| [Electron SMT97T](/es/hardware/panels/electron/smt97t/)                                               | Solo informes de propietarios | El informe de un propietario.                                                    |

<a id="think-twice-about-these"></a>

## Piénsatelo dos veces antes de comprar estos modelos

- **Paneles Tuya de 4 pulgadas.** Los modelos con Linux de aspecto idéntico no pueden ejecutar aplicaciones Android. Comprueba que el anuncio concreto especifique Android 8.1 o posterior, PX30 y al menos 1 GB de RAM y 8 GB de almacenamiento.
  - Entre los modelos con Android están el [Tuya T6E](/es/hardware/panels/tuya/t6e/), el [Smatek S6E](/es/hardware/panels/smatek/s6e/) y el Sznaner 86M. Aún no se ha confirmado que Panel Assistant funcione en ninguno de ellos.
  - Evita los modelos con Linux `TPP01-Z` y Smatek `P6EL` (RK3308, 256 MB de RAM, 256 MB de almacenamiento).
- **Pantallas inteligentes bloqueadas.** El [Aqara Panel Hub S1 Plus](/es/hardware/panels/aqara/panel-hub-s1-plus/), el [Echo Show](/es/hardware/panels/amazon/echo-show-5-gen2/) con Fire OS y el [Lenovo ThinkSmart View](/es/hardware/panels/lenovo/thinksmart-view/) requieren que el propietario prepare Android.
- **En un [Meta Portal](/es/hardware/panels/meta/) debe permanecer abierta la sesión de una cuenta de Meta.** La depuración se desactiva en cada reinicio. El ajuste **Mantener ADB por USB activado** de la aplicación del panel puede volver a activar la depuración por USB, pero no la depuración por red.
  - Meta no publica cómo volver a una versión anterior tras una actualización, así que [rechaza la descarga durante la configuración](/es/hardware/panels/meta/portal-10-gen2/#enabling-adb) si puedes.
- **Terminales de punto de venta (EPOS).** Pueden parecer paneles de pared, pero casi con toda seguridad vienen bloqueados y son los que menos probabilidades tienen de ejecutar Panel Assistant.
- **Paneles con Android 8 y 9.** Su motor de navegador se queda en Chromium 138, que ya no recibe correcciones de seguridad. El Portal 10" (2.ª generación) también usa Chromium 138 y solo Meta puede actualizarlo.
- **Tabletas.** Desaconsejamos montar una en la pared. Una batería de litio conectada a la corriente durante años puede suponer un riesgo de incendio.

<a id="common-worries"></a>

## Dudas frecuentes

- **El panel de control está en blanco o aparece «El navegador no es compatible».** La causa suele ser que la WebView del sistema está desactualizada. Durante la configuración, Panel Assistant puede instalar una WebView verificada en los paneles compatibles. En muchos otros modelos puedes [actualizarla tú mismo](/es/hardware/guides/update-the-webview/).
- **Mi modelo no aparece en la lista.** Panel Assistant también funciona en él si cumple [los requisitos](/es/install/supported-panels/#what-a-panel-needs).
- **Acceso root.** No hace falta para instalar Panel Assistant. En algunos modelos, [unas pocas funciones adicionales](/es/hardware/guides/root-access/) sí lo necesitan.
