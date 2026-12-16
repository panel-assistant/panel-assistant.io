---
title: Echo Show 5 Gen 2 (informe de un propietario con LineageOS)
description: Lo que comunicó un propietario sobre un Echo Show 5 de 2021 con LineageOS 18.1, qué queda por verificar y qué paneles considerar para Home Assistant.
sourceCommit: faf4749b709b6d8fed83947ab1c421315c48c77d
---

:::caution
Un colaborador informó de que ha-paneld funcionaba bien en su Echo Show 5 de 2021 (segunda generación, `cronos`) con una imagen comunitaria de LineageOS 18.1. Panel Assistant aún no lo ha confirmado en un dispositivo. Fire OS de fábrica no es compatible. Si vas a comprar un panel de control para Home Assistant, recomendamos elegir otro modelo. [Informe del colaborador](https://github.com/panel-assistant/android/issues/28).
:::

<a id="alcance-del-perfil"></a>
<a id="limitaciones"></a>
<a id="if-you-already-own-one"></a>

## Si ya tienes uno

El informe abarca una unidad que ya ejecutaba LineageOS 18.1 (Android 11). Los informes de julio de 2026 indican que ha-paneld funcionó con el perfil Generic y que un perfil preliminar incorporado más adelante reconoció el dispositivo. Quedan por verificar la conexión con Home Assistant, el funcionamiento del panel de control y de la pantalla táctil, la atenuación, la suspensión y la reactivación, las lecturas de luz ambiental y el perfil en borrador actual. El informe tampoco confirma otros modelos Echo Show ni la edición Kids. [Primer informe](https://github.com/panel-assistant/android/issues/28), [diagnóstico posterior](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919), [observaciones originales](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

Si tu panel ya ejecuta LineageOS 18.1, puedes probar el [borrador YAML](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) de `cronos` siguiendo el [procedimiento de importación manual](/es/reference/profiles/community/). El borrador enlazado para 1.0 ya usa `brightness-zero` para apagar la pantalla, pero es anterior a las comprobaciones de identidad de LineageOS y al funcionamiento sin root de 1.1.0. A partir de 1.1.0, tres perfiles disponibles solo mediante importación cubren la familia MT8163: `community-cronos-lineageos18.yaml` (revisión `1.2.0`, que añade `setting_defaults.dashboard_zoom: 85` para el área visible de `960×480` de `cronos`), `community-amazon-echo-show-lineageos18.yaml` (revisión `1.1.0`, para los tres Echo Show 5/8 `checkers`, `cronos` y `crown` con Solteam `JSA1214`) y `community-amazon-echo-spot-lineageos18.yaml` (revisión `1.0.0`, para el Echo Spot de 1.ª generación `rook`, con pantalla circular de 2,5 pulgadas y 480×480, sin servicio de obturador y con sensor TI `OPT3001` solo para luz ambiental y `sensors.proximity: false`). Los tres requieren `ro.product.system.device` junto con una identidad de compilación de LineageOS coincidente (`ro.build.display.id` o `ro.lineage.device`), por lo que Fire OS de fábrica nunca coincide. Se ejecutan sin root (`platform.su_form: none`, `platform.app_can_su: false`), mediante `AccessibilityService` de Android para los toques remotos, las capturas de pantalla y el control de la barra de navegación sin `su` desde la aplicación. El método de apagado predeterminado es `brightness-zero` hasta que se confirme en hardware real si `accessibility-lock` permite activar la pantalla con un toque o necesita un botón de volumen. El interruptor físico del obturador de privacidad de la cámara en los Show 5/8 es estrictamente de solo lectura. El nombre clave `rook` designa el Echo Spot de 1.ª generación, y no el Echo Show 8 de 2.ª generación. Tras reiniciar, comprueba el perfil activo, la conexión con Home Assistant y cada función de pantalla que necesites antes de confiar en su funcionamiento sin supervisión.

El nodo de retroiluminación y los valores del informe no demuestran que haya un controlador de brillo compatible ni establecen límites seguros para el hardware.

Con Fire OS de fábrica, usa el dispositivo como Echo o elige otro panel para Home Assistant. El proyecto no ofrece una vía compatible para pasar de Fire OS de fábrica a LineageOS. El mantenimiento de ROM comunitarias y la recuperación del dispositivo quedan fuera del soporte del proyecto.

<a id="amazons-platform"></a>

## La plataforma de Amazon

<a id="verified-facts"></a>

### Hechos verificados

Amazon indica que el Echo Show 5 de 2021 recibirá actualizaciones de seguridad hasta al menos el 31 de diciembre de 2029. También incluye el modelo en su lista de dispositivos compatibles con el control domótico mediante Matter. Al diseñar un panel de control con muchos elementos, conviene tener en cuenta la pantalla de 5,5 pulgadas y el 1 GB de RAM de la unidad descrita. [Lista de actualizaciones de seguridad de Amazon](https://digprjsurvey.amazon.com/csad/help/node/GMZQWNQRVENX4GTQ), [compatibilidad con Matter según Amazon](https://developer.amazon.com/docs/alexaplus/smarthome/matter-support), [informe del dispositivo](https://github.com/panel-assistant/android/issues/28).

Amazon vende espacios patrocinados en las pantallas de inicio de Echo Show. Su ayuda indica que los propietarios pueden desactivar la personalización de anuncios y que los anuncios patrocinados pueden seguir apareciendo. [Anuncio de Amazon Ads](https://advertising.amazon.com/en-gb/resources/whats-new/managed-service-ads-on-new-alexa-homescreen), [ajustes de anuncios de Amazon](https://digprjsurvey.amazon.com/csad/help/node/TqC5ruU7Qjys2SnYt8).

<a id="community-views"></a>

### Opiniones de la comunidad

Algunos propietarios de Echo cuestionan que aparezcan anuncios de pago en dispositivos que ya compraron y lo consideran una forma de monetización continua. Algunos aficionados ven las restricciones para reutilizar el hardware de Echo como una forma de dependencia del fabricante. [Conversación entre propietarios de Echo](https://www.reddit.com/r/alexa/comments/1rp7ple/echo_show_is_now_showing_interestbased_ads_on_my/), [conversación entre aficionados](https://www.reddit.com/r/homelab/comments/1xyusbs/anyone_successfully_unlocking_echo_dot_4th_gen_or/).

<a id="panel-assistants-view"></a>

### La postura de Panel Assistant

Preferimos los dispositivos que ofrecen a sus propietarios una vía documentada para instalar y ejecutar su propio software. Consideramos excesivos los cambios unilaterales de las condiciones después de la compra y la recopilación amplia de datos del hogar. Para un panel de control de Home Assistant, damos más peso a una vía de instalación documentada y al funcionamiento confirmado con el firmware que realmente puedes usar.

<a id="better-options-for-a-home-assistant-dashboard"></a>

## Mejores opciones para un panel de control de Home Assistant

Consulta la [guía de paneles](/es/install/supported-panels/) para comparar las pruebas que respaldan cada modelo. Comprueba el modelo y el firmware exactos antes de comprar. El Echo es una pantalla de sobremesa. Los paneles de pared pueden necesitar una caja de montaje adecuada, cableado de red eléctrica y un instalador. Incluye esos costes en la comparación.

Estas ofertas del Reino Unido se comprobaron el 22 de noviembre de 2026. El Echo Show 5 de 2021 de segunda mano, en buen estado, costaba **44,98 £ con envío**. Un Echo Show 5 Gen 3 **nuevo** costaba **69,99 £**, con envío estándar según el código postal. El precio de la tercera generación sirve como referencia aparte y no indica nada sobre la compatibilidad de la segunda. Ninguno de los paneles de pared nuevos con precio indicado a continuación era más barato que el Echo de segunda mano. [Oferta del Gen 2 de segunda mano](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681), [oferta del Gen 3 nuevo](https://www.currys.co.uk/products/amazon-echo-show-5-3rd-gen-smart-display-with-alexa-charcoal-10251251.html).

| Panel                                                                                                                               | Cuándo considerarlo                                                                                                                                                                                                          | Precio comprobado                                                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/es/hardware/panels/sonoff/nspanel-pro-86p/)                                                               | Panel de pared compacto para unos pocos controles. Comprueba el acceso de depuración del firmware y ten en cuenta la pantalla más pequeña. Es el 86P original.                                                               | **75 £ nuevo**, con envío estándar incluido en la oferta. [Tienda de SONOFF](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/)                                            |
| [Shelly Wall Display X2i](/es/hardware/panels/shelly/wall-display-x2i/)                                                             | Panel de pared más grande con una vía sin root probada en firmware específico. Comprueba el acceso inicial de depuración de la compilación que recibirás. El X2i cuenta con sus propias pruebas dentro de la familia Shelly. | **159,99 £ nuevo**, IVA incluido y con derecho a envío estándar gratuito en el Reino Unido según las condiciones del vendedor. [Tienda de Shelly](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/) |
| [Tuya TPA10](/es/hardware/panels/tuya/tpa10/)                                                                                       | Panel de pared de 10,1 pulgadas para un panel de control más grande. Comprueba los requisitos del firmware con root y de WebView antes de pedirlo.                                                                           | No se verificó ningún precio con envío al Reino Unido para una unidad en existencias.                                                                                                                               |
| [Sonoff NSPanel Pro 120P](/es/hardware/panels/sonoff/nspanel-pro-120p/) y [Electron WF1589T](/es/hardware/panels/electron/wf1589t/) | Otros dos modelos que ha probado el proyecto. Compara el formato y la vía de instalación para el firmware de cada uno en su página de hardware.                                                                              | Sin precio indicado.                                                                                                                                                                                                |
