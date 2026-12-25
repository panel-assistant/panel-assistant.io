---
title: Tiempo añadido al arranque
description: Cuánto tiempo añade Panel Assistant al arranque de Home Assistant y cómo verlo en tu sistema.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

En las pruebas en las que todos los paneles respondieron, Panel Assistant 1.1 añadió entre 0,3 y 0,4 s al arranque de Home Assistant. Un panel bloqueado puede retrasar la configuración unos 2,6 s, o 11,7 s en la versión 1.0. Añadir paneles apenas alarga la espera.

<a id="see-your-own-setup-time"></a>

## Cómo ver el tiempo de configuración en tu sistema

Necesitas Panel Assistant 1.1. Añade este bloque a `configuration.yaml`:

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

Reinicia Home Assistant. Abre **Ajustes → Sistema → Registros** y elige **Mostrar registros sin procesar** en el menú. La línea que contiene `Panel Assistant set up in` muestra:

- El tiempo de configuración de Panel Assistant
- El número de paneles
- El tiempo de configuración del panel más lento
- Cuántos paneles no respondieron a tiempo

<a id="what-it-costs"></a>

## Cuánto tiempo añade

| Paneles | Todos los paneles responden | Los paneles están encendidos, pero la aplicación no está en ejecución | Los paneles están bloqueados |
| ------- | --------------------------- | --------------------------------------------------------------------- | ---------------------------- |
| 1       | 0,3 s                       | 0,1 s                                                                 | 2,6 s                        |
| 10      | 0,3 s                       | 0,1 s                                                                 | 2,6 s                        |
| 30      | 0,4 s                       | 0,2 s                                                                 | 2,6 s                        |

Estas cifras corresponden a Panel Assistant 1.1 con paneles simulados. Cada cifra es la mediana de tres arranques de una instalación nueva de Home Assistant.

No se midieron los tiempos con los paneles apagados. En ese caso, la espera puede ser de hasta 2,5 s, como con un panel bloqueado.

En una instalación grande de Home Assistant, con unas 200 integraciones y diez paneles, se registraron 8,3 s mientras se reiniciaba uno de los paneles. Se usó una compilación de desarrollo de la versión 1.1 anterior a los cambios para acortar el tiempo de configuración.

<a id="when-a-panel-does-not-answer"></a>

## Cuando un panel no responde

Panel Assistant 1.1 espera como máximo 2,5 s a que un panel responda por primera vez y después continúa sin esa respuesta. Las entidades del panel se actualizan en cuanto responde.
