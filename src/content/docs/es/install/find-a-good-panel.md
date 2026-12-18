---
title: Encontrar un buen panel
description: Una guía de compra para quienes aún no tienen un panel de pared. Por qué un panel de un fabricante poco conocido suele ser mejor compra que una pantalla inteligente de una gran marca, qué riesgos son reales y qué conviene comprobar antes de pagar.
sourceCommit: 4c4363fb17bb354237170a8254b0b35ef2cf5a01
---

**El panel que menos complicaciones da en el día a día suele ser de un fabricante del que nunca has oído hablar.** El anuncio apenas da detalles, el panel se vende con varias marcas y normalmente viene sin documentación. Pero está hecho para la pared y a menudo lleva una versión normal de Android con acceso a la depuración, que es lo que necesita Panel Assistant para instalarse.

Con una pantalla inteligente de una marca conocida ocurre al revés. El hardware está bien hecho, pero el fabricante diseña el software para conservar el control del dispositivo. Algunas permiten el acceso con ciertas condiciones. En otras, Panel Assistant no puede funcionar con el firmware de fábrica.

<a id="two-kinds-of-panel"></a>

## Dos tipos de panel

|                     | Un panel de un fabricante poco conocido                                                                                                                                                                                            | Una pantalla inteligente de una gran marca                                                                                                                                                                                                                                                        |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Antes de comprar    | Hay poca información. Nuestras [páginas de hardware](/es/hardware/) recogen qué lleva cada panel que conocemos y con qué [otros nombres](/es/install/supported-panels/#compatibilidad-de-paneles-e-informes-de-usuarios) se vende. | Hay mucha información del fabricante y en las reseñas.                                                                                                                                                                                                                                            |
| Instalación         | En la mayoría de los paneles de [Elige un panel](/es/install/supported-panels/) se puede instalar Panel Assistant con el firmware de fábrica.                                                                                      | El [Aqara Panel Hub S1 Plus](/es/hardware/panels/aqara/panel-hub-s1-plus/), el [Echo Show](/es/hardware/panels/amazon/echo-show-5-gen2/) con Fire OS y el [Lenovo ThinkSmart View](/es/hardware/panels/lenovo/thinksmart-view/) vienen bloqueados y requieren que el propietario prepare Android. |
| Condiciones         | El fabricante no impone condiciones una vez instalado Panel Assistant.                                                                                                                                                             | Se puede instalar Panel Assistant en un [Meta Portal](/es/hardware/panels/meta/), pero la sesión de una cuenta de Meta debe permanecer abierta y la conexión de depuración se pierde en cada reinicio.                                                                                            |
| Diseñado para       | La pared, con montaje en caja empotrada. Algunos modelos tienen relés, LED, botones y sensores climáticos.                                                                                                                         | Una mesa, con el asistente del fabricante y videollamadas.                                                                                                                                                                                                                                        |
| Motor del navegador | Suele venir desactualizado. En muchos modelos [se puede actualizar](/es/hardware/guides/update-the-webview/).                                                                                                                      | El que permita el fabricante. En el Portal 10" (2.ª generación) es Chromium 138, que ya no recibe correcciones de seguridad.                                                                                                                                                                      |
| Dónde comprarlo     | Nuevo, en tiendas de plataformas de venta en línea.                                                                                                                                                                                | A menudo solo de segunda mano. Meta dejó de vender el Portal en 2022.                                                                                                                                                                                                                             |

<a id="panels-that-run-on-their-own-firmware"></a>

## Paneles que funcionan con su firmware de fábrica

Panel Assistant ha funcionado en todos estos paneles con el firmware del fabricante. Están agrupados según si su página de hardware documenta el primer paso, que es activar la depuración. El nivel de soporte es el que figura en las [páginas de hardware](/es/hardware/#paneles).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Configuración con el firmware de fábrica y pasos documentados

| Panel                                                                                                                        | Soporte           | Qué comprobar primero                                                                                                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/es/hardware/panels/sonoff/nspanel-pro-86p/) y [120P](/es/hardware/panels/sonoff/nspanel-pro-120p/) | full              | A partir del firmware 1.4 se eliminó el modo desarrollador de los ajustes. La [tabla de versiones](/es/hardware/panels/sonoff/#firmware-quirks-by-version) indica qué permite cada versión.                                                                |
| [Tuya TPA10](/es/hardware/panels/tuya/tpa10/)                                                                                | full              | El acceso de depuración y el motor del navegador dependen de la versión del firmware. Su página indica las versiones que han comunicado los propietarios.                                                                                                  |
| [Shelly Wall Display X2i](/es/hardware/panels/shelly/wall-display-x2i/)                                                      | full              | La posibilidad de desbloquear el modo desarrollador [depende del firmware](/es/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).                                                                                                         |
| [Meta Portal 10" (2.ª generación)](/es/hardware/panels/meta/portal-10-gen2/)                                                 | preliminary       | La sesión de una cuenta de Meta debe permanecer abierta y hay que volver a activar la depuración después de cada reinicio. Lee [Antes de comprar](/es/hardware/panels/meta/portal-10-gen2/#antes-de-comprar).                                              |
| [Smatek S9E](/es/hardware/panels/smatek/s9e/)                                                                                | community-tested  | La depuración por red en el puerto 5555 está activa al arrancar en las dos compilaciones examinadas. Comprueba si la variante que vas a comprar se alimenta de la red eléctrica o por PoE o corriente continua.                                            |
| [Electron WF2489T](/es/hardware/panels/electron/wf2489t/), también vendido como Apolosign WF2489T y ZHICAI SMT1019           | community-tested  | Con el firmware de fábrica V1.0A, usa las opciones para desarrolladores de Android 14. Con el V2.0 del proveedor, la depuración por USB y por el puerto 5555 está activa al arrancar. Los firmwares de fábrica y del proveedor difieren en el acceso root. |
| [Sunworld YC-SM55P](/es/hardware/panels/sunworld/yc-sm55p/)                                                                  | community-tested  | La depuración por USB y por el puerto 5555 está activa al arrancar en la compilación de Android 14 examinada. Los anuncios también ofrecen Android 11 o 13. Comprueba qué versión estás comprando.                                                         |
| [Sonoff NSPanel Pro Gen2 86](/es/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                | owner report only | El firmware examinado de 4.8.0 a 4.9.6 usa el mismo procedimiento de eWeLink para activar el modo desarrollador. Los informes sobre hardware real siguen siendo de dos unidades de un propietario con las versiones 4.6.0 y 4.7.0.                         |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Funcionan, pero el primer paso aún no está documentado

Pregunta al vendedor cómo activar la depuración por USB en el firmware con el que se vende el panel y comprueba que el puerto USB permite transferir datos.

| Panel                                                                                                 | Soporte           | Qué comprobar primero                                                                           |
| ----------------------------------------------------------------------------------------------------- | ----------------- | ----------------------------------------------------------------------------------------------- |
| [Electron WF1589T](/es/hardware/panels/electron/wf1589t/)                                             | full              | Cómo activar la depuración. Los demás pasos están documentados.                                 |
| [Electron SMT156](/es/hardware/panels/electron/smt156/)                                               | community-tested  | Cómo activar la depuración.                                                                     |
| [Portworld YC-SM10P](/es/hardware/panels/portworld/yc-sm10p/), también vendido como Sunworld YC-SM10P | community-tested  | Hay dos variantes con ese nombre. Los informes corresponden a la que lleva RK3566 y Android 11. |
| [Electron SMT97T](/es/hardware/panels/electron/smt97t/)                                               | owner report only | El informe de un propietario.                                                                   |

<a id="where-you-live"></a>

## Qué depende de dónde vivas

Hay tres aspectos que dependen de dónde vivas.

- **La caja empotrada.** Las medidas de las cajas varían según el país. El [Sonoff NSPanel Pro](/es/hardware/panels/sonoff/) se vende como 86P y 120P, nombres que aluden a las cajas de 86 mm y 120 mm. El [NSPanel Pro Gen2 86](/es/hardware/panels/sonoff/nspanel-pro-gen2-86/) está hecho para la caja de 86 mm de la UE. Comprueba que la parte trasera del panel encaje en tu caja.
- **La alimentación y los relés.** Un mismo modelo puede tener versiones para la red eléctrica, alimentación a través de Ethernet y baja tensión. El [Smatek S9E](/es/hardware/panels/smatek/s9e/) se vende para 100–240 V CA y, como S9PE-NZ, para PoE o 9–24 V CC. Comprueba la capacidad de los relés para la carga que quieras controlar. El NSPanel Pro Gen2 86 anuncia 5 A por relé y 10 A en total para cargas resistivas. Otros tipos de carga pueden requerir un límite más bajo. Los relés necesitan que el panel esté conectado a la red eléctrica. En el [Shelly Wall Display X2i](/es/hardware/panels/shelly/wall-display-x2i/) no funcionan si el panel se alimenta por USB.
- **El nombre del anuncio.** El [Aqara Panel Hub S1 Plus](/es/hardware/panels/aqara/panel-hub-s1-plus/) tiene un identificador de modelo para Europa, Estados Unidos, Australia y Corea y otro para China. El [Tuya T6E](/es/hardware/panels/tuya/t6e/) también lo venden Smatek, Zemismart, Avatto y MOES. En [Elige un panel](/es/install/supported-panels/) aparecen todos los nombres que conocemos. Cada uno lleva a la misma página dedicada a ese hardware.

<a id="what-about-a-tablet"></a>

## ¿Y una tableta?

Seguimos desaconsejando montar una tableta en la pared. Hay que llevarle un cable de alimentación y cuesta ocultarlo. La batería queda conectada durante años y una batería de litio puede suponer un riesgo de incendio. Una tableta antigua parece una opción barata, pero a menudo ya no recibe actualizaciones de seguridad y le cuesta mostrar un panel de control moderno. Un panel de pared encaja en una caja empotrada, se alimenta desde la pared sin batería que cargar y queda bien integrado.

<a id="the-fears-honestly"></a>

## Qué hay de cierto en las advertencias

La mayoría de las historias alarmantes se reducen a unos pocos problemas. Algunos son reales. La mayoría ya se han resuelto.

<a id="real-so-check-before-you-buy"></a>

### Problemas reales que conviene comprobar antes de comprar

- **Los terminales de punto de venta dan el pego, pero son la peor apuesta.** Un terminal de caja o de pedidos (EPOS) puede parecer un panel de pared elegante, pero casi con toda seguridad son los dispositivos Android más restringidos que puedes comprar y los que menos probabilidades tienen de ejecutar Panel Assistant.
- **Algunos paneles Tuya de 4 pulgadas son modelos Linux de aspecto idéntico.** Los anuncios de «4-inch Tuya Smart Control Panel» mezclan paneles Rockchip PX30 con Android 8.1 (como [Tuya T6E](/es/hardware/panels/tuya/t6e/), [Smatek S6E](/es/hardware/panels/smatek/s6e/) y Sznaner 86M, FX y F7, con 1–2 GB de RAM y 8 GB de eMMC) con lotes `TPP01-Z` y Smatek `P6EL` con Linux y el mismo aspecto, basados en Rockchip RK3308 (256 MB de RAM, 256 MB de NAND SPI, Linux 5.10). Solo los paneles PX30 con Android 8.1 ejecutan Panel Assistant. Las unidades `TPP01-Z` con RK3308 y Linux no pueden ejecutar aplicaciones Android. Antes de comprar, comprueba que el anuncio concreto especifique Android 8.1, PX30 y al menos 1 GB de RAM y 8 GB de almacenamiento.
- **Algunos paneles vienen bloqueados.** Unos pocos se venden con la depuración desactivada y sin un ajuste para activarla. Aparecen en [Requieren Android preparado por el propietario](/es/install/supported-panels/) en «Elige un panel». Panel Assistant no se puede instalar en ellos con el firmware de fábrica. Los dispositivos diseñados para otra función, como el [Lenovo ThinkSmart View](/es/hardware/panels/lenovo/thinksmart-view/) para salas de reuniones, son los que más probablemente vengan bloqueados.
- **El acceso depende del firmware.** [Algunas versiones del firmware del Sonoff NSPanel Pro](/es/hardware/panels/sonoff/) ocultan el ajuste de depuración. En el Shelly Wall Display X2i, el [desbloqueo depende del firmware](/es/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Cada página de hardware indica con qué firmware se comprobó el panel.
- **El fabricante puede cambiar las condiciones más adelante.** Una actualización puede cambiar lo que permite el panel. La página del NSPanel Pro documenta [cada versión del firmware](/es/hardware/panels/sonoff/#firmware-quirks-by-version). Meta no publica cómo volver a una versión anterior después de actualizar un Portal, por lo que [su página](/es/hardware/panels/meta/portal-10-gen2/#antes-de-comprar) sugiere rechazar la descarga durante la configuración.
- **Algunos motores de navegador no se pueden actualizar.** Solo Meta puede actualizar el motor del Portal 10" (2.ª generación), que en noviembre de 2026 pasó a Chromium 138. Los paneles con Android 8 y 9 se quedan en Chromium 138, que ya no recibe correcciones de seguridad. Una versión de Android más reciente deja más margen.
- **La memoria es el límite en los paneles pequeños.** Con 2 GB de RAM, un panel de control exigente tiene poco margen. La [comparación de rendimiento](/es/hardware/#performance-comparison) pone lado a lado un modelo de entrada, uno de gama media y uno de gama alta.

<a id="mostly-solved"></a>

### En gran medida resueltos

- **«El panel de control está en blanco» o «El navegador no es compatible».** La causa suele ser una WebView del sistema antigua. Durante la configuración, Panel Assistant puede instalar una WebView verificada en los paneles compatibles. La guía [Actualizar WebView del sistema](/es/hardware/guides/update-the-webview/) cubre los demás casos.
- **«Mi modelo no aparece en ninguna lista».** Panel Assistant también funciona en paneles que no aparecen en la lista si cumplen [los requisitos](/es/install/supported-panels/#lo-que-necesita-un-panel). Necesitan Android 8.0 o posterior en ARM y acceso de depuración. El perfil Generic ofrece el panel de control, el brillo y el apagado de la pantalla, el audio y los sensores estándar.
- **«Nadie documenta estos paneles».** Las [páginas de hardware](/es/hardware/) detallan qué lleva cada panel, de dónde procede la información y todos los nombres con los que se vende.
- **«Tendré que rootearlo».** Para instalar Panel Assistant basta con el acceso de depuración de Android por USB o por la red. Solo unas pocas funciones adicionales en algunos modelos necesitan root. La página de cada modelo indica cuáles.
- **«Necesita una dirección fija en la red».** Panel Assistant sigue encontrando el panel aunque cambie de dirección.

<a id="check-before-you-buy"></a>

## Qué comprobar antes de comprar

1. **Android 8.0 o posterior en ARM.** En el anuncio suele constar la versión de Android. En los Tuya de 4 pulgadas (`T6E`, `S6E`, `86M`), comprueba también que tengan PX30, 1–2 GB de RAM y 8 GB de almacenamiento para evitar recibir un `TPP01-Z` de aspecto idéntico con RK3308 y Linux sin Android.
2. **Búscalo en [Elige un panel](/es/install/supported-panels/)** por cualquiera de sus nombres. Si aparece, lee su página de hardware y fíjate en el firmware con el que se comprobó. Si está en el grupo de modelos que requieren preparación por parte del propietario, Panel Assistant no se instalará con el firmware de fábrica.
3. **Si no está en la lista,** pregunta al vendedor si se puede activar la depuración por USB o por red (ADB) con el firmware de fábrica. Ver las Opciones de desarrollador en Ajustes no basta, porque el fabricante puede restringir la conexión de depuración que utiliza el instalador.
4. **Comprueba el montaje y la alimentación.** Revisa el tamaño de la caja empotrada, si necesita conexión a la red eléctrica, PoE o CC, y la capacidad del relé si vas a controlar una carga.
5. **Elige en función de tu panel de control.** Una pantalla cuadrada pequeña sirve para unos pocos controles. Una pantalla de 10 pulgadas con más RAM va bien para un panel de control completo.
6. **¿Vas a comprar de segunda mano una pantalla de una gran marca?** Consulta primero en su página de hardware las condiciones del fabricante. En un Meta Portal, por ejemplo, la sesión de una cuenta de Meta debe permanecer abierta.

Cuando te llegue, [Preparar el panel](/es/install/prepare-a-panel/) te guía por las dos comprobaciones previas a añadirlo.
