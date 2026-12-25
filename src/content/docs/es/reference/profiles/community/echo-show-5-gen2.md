---
title: Echo Show 5 Gen 2 (informe de un propietario sobre LineageOS)
description: Lo que comunicó un propietario sobre un Echo Show 5 de 2021 con LineageOS 18.1 y qué queda por verificar.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Si vas a comprar un panel de control para Home Assistant, elige otro modelo de la [guía de paneles](/es/install/supported-panels/). Comprueba el modelo y el firmware exactos antes de comprar. Los paneles de pared también pueden necesitar una caja de montaje, cableado de la red eléctrica y un instalador.

Precios del Reino Unido comprobados el 22 de noviembre de 2026:

- Echo Show 5 de 2021 de segunda mano: [44,98 £](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681) con envío incluido, en buen estado.
- [Sonoff NSPanel Pro 86P](/es/hardware/panels/sonoff/nspanel-pro-86p/) nuevo, un panel de pared compacto para unos pocos controles: [75 £](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/), con envío estándar incluido.
- [Shelly Wall Display X2i](/es/hardware/panels/shelly/wall-display-x2i/) nuevo, un panel de pared más grande: [159,99 £](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/), con envío estándar gratuito según las condiciones del vendedor.

Si ya tienes un Echo Show 5 de 2021 (segunda generación, `cronos`), comprueba qué sistema operativo usa:

- **Fire OS (el software propio de Amazon):** no es compatible, así que usa el dispositivo como Echo. El proyecto no ofrece soporte para instalar LineageOS, mantener ROM comunitarias ni recuperar el dispositivo.
- **LineageOS 18.1 (una versión comunitaria de Android 11):** puedes probar un perfil en borrador, que es un archivo de configuración. Un propietario informó de que la aplicación del panel (ha-paneld) funcionaba bien. El proyecto aún no lo ha confirmado en un dispositivo.

<a id="try-the-draft-profile"></a>

## Prueba el perfil en borrador

1. Descarga el borrador de `cronos` para tu versión de la aplicación del panel:
   - **1.1.0-rc1 o posterior:** este [archivo enlazado](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) es el borrador para la versión 1.1. La versión 1.0 de la aplicación del panel lo rechaza.
   - **1.0:** el [borrador anterior para la versión 1.0](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml) también usa `brightness-zero` para apagar la pantalla. No comprueba si el dispositivo usa LineageOS y presupone que las aplicaciones tienen acceso root. Solo coincide si Android indica que el modelo es `AMZN Echo Show 5 (2nd Generation)`, incluido `AMZN`.
2. Sigue los [pasos de importación manual](/es/reference/profiles/community/#trying-a-community-profile-safely).
3. Cuando se reinicie la aplicación del panel, comprueba el perfil activo y la conexión con Home Assistant. Prueba cada función de pantalla que necesites antes de dejar el panel sin supervisión.

<a id="what-is-unverified"></a>

## Qué queda por verificar

Los informes de julio de 2026 abarcan una sola unidad. La aplicación funcionó con el perfil Generic y un perfil preliminar incorporado más adelante reconoció el dispositivo. Quedan por verificar:

- La conexión con Home Assistant, el panel de control y la respuesta táctil
- La atenuación, la suspensión y la reactivación
- Las lecturas de luz ambiental
- El perfil en borrador actual
- Otros modelos Echo Show y la edición Kids

Los valores de retroiluminación del informe no demuestran que haya un controlador de brillo compatible ni establecen límites seguros para el hardware. La unidad descrita tiene una pantalla de 5,5 pulgadas y 1 GB de RAM.

Lee el [primer informe](https://github.com/panel-assistant/android/issues/28), el [diagnóstico posterior](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919) y las [observaciones originales](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989) del propietario.

<a id="profiles-in-panel-assistant-11"></a>

## Perfiles de Panel Assistant 1.1

Tres perfiles disponibles solo mediante importación cubren la familia MT8163. Descarga los dos últimos de la [carpeta de perfiles](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial) y sigue los mismos pasos de importación:

| Perfil                                        | Revisión | Modelos                                                                                         | Notas                                                                                                           |
| --------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `community-cronos-lineageos18.yaml`           | `1.2.0`  | `cronos`                                                                                        | `setting_defaults.dashboard_zoom: 85` para la pantalla de 960×480                                               |
| `community-amazon-echo-show-lineageos18.yaml` | `1.1.0`  | Echo Show 5: `checkers` (1.ª generación), `cronos` (2.ª); Echo Show 8: `crown` (1.ª generación) | Sensor Solteam `JSA1214`                                                                                        |
| `community-amazon-echo-spot-lineageos18.yaml` | `1.0.0`  | Echo Spot de 1.ª generación `rook`, pantalla circular de 2,5 pulgadas y 480×480                 | Sensor TI `OPT3001` solo para luz ambiental, `sensors.proximity: false`, sin servicio de obturador de la cámara |

`rook` no es el Echo Show 8 de 2.ª generación. Los tres perfiles comparten estas reglas:

- **Coincidencia:** deben coincidir tanto `ro.product.system.device` como un identificador de compilación de LineageOS (`ro.build.display.id` o `ro.lineage.device`). Fire OS de fábrica nunca coincide.
- **Control:** funcionan sin acceso root, un modo denominado «zero-root» (`platform.su_form: none`, `platform.app_can_su: false`). `AccessibilityService` de Android gestiona los toques remotos, las capturas de pantalla y el control de la barra de navegación.
- **Apagado de la pantalla:** el método predeterminado es `brightness-zero`. No se ha probado si `accessibility-lock` permite reactivar la pantalla con un toque o requiere pulsar un botón de volumen.
- **Obturador de la cámara:** la aplicación puede leer el estado del interruptor físico de privacidad de los Show 5/8, pero nunca puede cambiarlo.
