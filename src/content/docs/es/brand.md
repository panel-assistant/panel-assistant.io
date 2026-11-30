---
title: Recursos de marca
description: El logotipo y el icono de Panel Assistant, disponibles en rutas estables en todos los formatos y tamaños habituales, con la regla para combinarlos.
sourceCommit: fc5da1e65d428c762dfa5ce69e66941d67a8508e
---

El logotipo y el icono de Panel Assistant se sirven desde `https://panel-assistant.io/brand/` como un conjunto fijo de archivos en rutas predecibles, para que cualquier servicio, página o aplicación pueda usarlos sin dibujar los suyos. La aplicación y la integración de Home Assistant copian sus propios iconos y logotipos de este conjunto.

![El logotipo de Panel Assistant sobre una superficie blanca](/brand/wordmark-on-light-96.jpg)

![El logotipo de Panel Assistant sobre una superficie oscura](/brand/wordmark-on-dark-96.jpg)

## Archivos

Cada archivo es `/brand/` seguido de uno de estos nombres. `N` es uno de los valores 16, 24, 32, 48, 64, 96, 128, 180, 192, 256, 384, 512 y 1024: la anchura de un icono o la altura del símbolo en un logotipo. Los archivos PNG y WEBP son transparentes; un JPEG no puede serlo, por lo que se dibuja sobre blanco o sobre un fondo oscuro (`#0F1113`).

| Recurso                                                                                                      | Transparente                                                                   | Sobre una superficie                                      |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Icono recortado al ras del marco del dispositivo (4:3)                                                       | `icon-tight.svg`, `icon-tight-N.png`, `icon-tight-N.webp`                      | `icon-tight-N-on-white.jpg`, `icon-tight-N-on-dark.jpg`   |
| Icono, cuadrado: el marco en un cuadrado con un pequeño margen                                               | `icon-square.svg`, `icon-square-N.png`, `icon-square-N.webp`                   | `icon-square-N-on-white.jpg`, `icon-square-N-on-dark.jpg` |
| Icono, avatar: el marco dentro del círculo inscrito con un anillo de espacio libre, para un recorte circular | `icon-avatar.svg`, `icon-avatar-N.png`, `icon-avatar-N.webp`                   | `icon-avatar-N-on-white.jpg`, `icon-avatar-N-on-dark.jpg` |
| Logotipo para una superficie oscura: nombre claro                                                            | `wordmark-on-dark.svg`, `wordmark-on-dark-N.png`, `wordmark-on-dark-N.webp`    | `wordmark-on-dark-N.jpg` (sobre fondo oscuro)             |
| Logotipo para una superficie clara: nombre oscuro                                                            | `wordmark-on-light.svg`, `wordmark-on-light-N.png`, `wordmark-on-light-N.webp` | `wordmark-on-light-N.jpg` (sobre blanco)                  |

El icono recortado al ras del marco del dispositivo, con anchura `N`, mide `N` por `0.75 N`. El logotipo con una altura del símbolo de `N` tiene una anchura aproximada de `6.67 N`.

## La composición

El nombre se compone en [Sora](https://fonts.google.com/specimen/Sora) con un peso de 500 y un espaciado reducido entre letras (-1.5 px a 40 px), y se sitúa a la derecha del símbolo con su línea de base en el borde inferior de la casa. Junto a un símbolo de altura `H`:

- el nombre tiene una altura de `0.71 H` (40 junto a 56);
- la separación entre el símbolo y el nombre es de `0.18 H` (10 para una altura de 56);
- el símbolo sobresale `0.233 H` por debajo de la línea de base, lo que corresponde a la parte del marco situada bajo la casa, por lo que en CSS el símbolo lleva `vertical-align: -0.233 × H` junto al nombre.

Los archivos del logotipo ya tienen el nombre compuesto de esta manera. Para componer el nombre por tu cuenta, conserva estas proporciones y la tipografía; no reajustes el equilibrio entre ambos a ojo.

## El icono

El símbolo es un marco de dispositivo en `#607D8B` con una línea fina en `#CFD8DC` alrededor de una pantalla en `#10284A`, y la casa sobre ella. Úsalo tal cual: no cambies sus colores, no le añadas un contorno ni lo coloques sobre una forma rellena propia. Para un avatar circular, usa los archivos de avatar, que dejan espacio para el recorte.

## Obtener una copia

Cada archivo se genera a partir de los originales del repositorio del sitio web, `src/brand/icon.svg` y `src/brand/name.svg`, en cada compilación del sitio. Para fijar la versión de una copia, registra la compilación del sitio que la sirvió. [/build.json](https://panel-assistant.io/build.json) indica el commit. Los mismos archivos se pueden generar a partir de ese commit del [repositorio](https://github.com/panel-assistant/panel-assistant.io).

El icono incluye el símbolo de Home Assistant, que sigue siendo propiedad del proyecto Home Assistant y no está cubierto por la licencia de este proyecto. Sora se publica bajo la SIL Open Font Licence 1.1. Las letras del nombre se ofrecen como contornos vectoriales, por lo que aquí no se redistribuye la fuente.
