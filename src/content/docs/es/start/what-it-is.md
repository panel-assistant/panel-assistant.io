---
title: Cómo funciona
description: Qué pone Panel Assistant en un panel y qué se queda en Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

Panel Assistant tiene dos partes: una integración en Home Assistant y una app en cada panel. La integración instala la app por ti. Para empezar, sigue la guía [Primeros pasos](/es/start/getting-started/).

<a id="in-home-assistant-the-integration"></a>

## En Home Assistant: la integración

En Home Assistant 2026.11 o posterior, instala la integración desde Marketplace. Desde la versión 2026.8.3 hasta la 2026.10, [usa HACS](/es/home-assistant/custom-integration/).

Dale la dirección de red de un panel nuevo o conecta el panel a tu portátil. La integración comprueba el panel, instala la app, la inicia y luego crea el dispositivo.

Si el panel ya ejecuta la app, la integración lo añade sin volver a instalarla.

Cada panel aparece como un dispositivo con su propio estado y diagnóstico. Los administradores también pueden abrir la interfaz web de cada panel desde la barra lateral de Panel Assistant.

<a id="on-the-panel-the-app"></a>

## En el panel: la app

- **Muestra el panel de control que ya tienes en Home Assistant.** Con el filtrado de entidades, una opción que puede aparecer durante la configuración, solo solicita las entidades que utiliza el panel de control. En un panel económico, de eso depende en gran medida que haya retrasos o no.
- **Controla el hardware.** La pantalla, los LED, los botones, los relés y los sensores de tu modelo aparecen en Home Assistant como entidades. Si falta una función, se omite o se muestra como no disponible y se indica el motivo.
- **Gestiona la pantalla de inicio.** La app sustituye la pantalla de inicio del fabricante, que se intenta restaurar durante la [desinstalación](/es/manage/removal-risks/#what-removal-does). Añade navegación en pantalla a los paneles sin botones y ofrece una página de estado en tu red.
- **Se recupera por sí sola** cuando algo va mal.

Algunos modelos tienen su propio [perfil de hardware](/es/reference/profiles/), un archivo de texto sin formato que puedes editar en el navegador.

Un [panel compatible](/es/install/supported-panels/#what-a-panel-needs) sin perfil propio empieza con el perfil Generic. Este cubre el panel de control, el brillo, el audio, la navegación y los sensores estándar de Android, como los de luz y proximidad. Los LED, los botones y los relés necesitan un perfil para tu modelo, que puedes [solicitar o escribir](/es/install/supported-panels/#every-other-android-panel).

En algunas páginas de este sitio, la app se llama ha-paneld. Es la misma app, así que no tienes que instalar nada más.

<a id="where-the-pieces-live"></a>

## Dónde encontrar los componentes

La [integración](https://github.com/panel-assistant/ha-integration) y la [app](https://github.com/panel-assistant/android) son gratuitas y de código abierto, y no contienen código del fabricante.

<a id="what-it-is-not"></a>

## Qué no es

Panel Assistant está pensado para paneles de pared dedicados y alimentados por la red eléctrica. Las tabletas y los teléfonos pueden ejecutarlo, pero no está diseñado para ellos. Muestra los paneles de control que ya tienes y no crea otros nuevos.

Panel Assistant aún no está terminado y el soporte de hardware varía según el modelo. Consulta el tuyo en [¿Es compatible mi panel?](/es/install/supported-panels/)
