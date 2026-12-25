---
title: Recursos de marca
description: El logotipo y el icono de Panel Assistant en todos los formatos y tamaños habituales.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Cualquier servicio, página o aplicación puede usar estos archivos. Puedes enlazarlos o descargarlos desde `https://panel-assistant.io/brand/`. Las rutas de los archivos son fijas.

![El logotipo de Panel Assistant sobre una superficie blanca](/brand/wordmark-on-light-96.jpg)

![El logotipo de Panel Assistant sobre una superficie oscura](/brand/wordmark-on-dark-96.jpg)

<a id="files"></a>

## Archivos

Añade un nombre de archivo a `/brand/`, por ejemplo `/brand/icon-square-256.png`.

El logotipo es el icono con el nombre a su lado. `N` es la anchura de un icono o la altura del marco del dispositivo en un logotipo. Usa 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 o 1024.

El fondo oscuro de los JPEG es `#0F1113`.

| Recurso                                              | Transparente                                                                   | Sobre fondo blanco u oscuro                               |
| ---------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Icono recortado al ras, 4:3                          | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Icono cuadrado con un pequeño margen                 | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Icono de avatar con espacio para un recorte circular | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Logotipo para fondo oscuro                           | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (sobre fondo oscuro)             |
| Logotipo para fondo claro                            | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (sobre blanco)                  |

El logotipo tiene una anchura aproximada de `6.67 N`.

<a id="the-icon"></a>

## El icono

No cambies los colores del icono, no le añadas un contorno ni le añadas una forma con relleno como fondo.

El marco del dispositivo es de color `#607D8B` con una línea fina de color `#CFD8DC`. La pantalla es de color `#10284A`, con la casa sobre ella.

<a id="setting-the-name-yourself"></a>

## Cómo componer el nombre por tu cuenta

Los archivos del logotipo ya siguen estas reglas. Para componer el nombre por tu cuenta, usa [Sora](https://fonts.google.com/specimen/Sora) con un peso de 500 y un espaciado entre letras de -1.5 px a un tamaño de 40 px. Coloca el nombre a la derecha del símbolo (el marco del dispositivo), con la línea de base en el borde inferior de la casa.

Mantén estas proporciones para un símbolo de altura `H`:

- **Tamaño de la fuente:** `0.71 H`. Así, las mayúsculas tienen una altura aproximada de `0.53 H`.
- **Separación entre el símbolo y el nombre:** `0.18 H`.
- **Parte del símbolo por debajo de la línea de base:** `0.233 H`. En CSS, `vertical-align: -0.233 × H`.

<a id="pinning-a-version"></a>

## Cómo fijar una versión

Los archivos se vuelven a generar en cada compilación del sitio. Para fijar la versión de una copia, anota el commit que indica [/build.json](https://panel-assistant.io/build.json) cuando la descargues. Puedes generar los mismos archivos a partir de ese commit del [repositorio](https://github.com/panel-assistant/panel-assistant.io).

Los archivos originales son `src/brand/icon.svg` y `src/brand/name.svg`.

<a id="licences"></a>

## Licencias

El icono incluye el símbolo de Home Assistant, que sigue siendo propiedad del proyecto Home Assistant. La [licencia Apache 2.0](https://github.com/panel-assistant/panel-assistant.io/blob/main/LICENSE) de este proyecto no cubre ese símbolo.

Sora se publica bajo la SIL Open Font Licence 1.1. Los archivos del logotipo contienen los contornos vectoriales del nombre, no la fuente.
