---
title: Sunworld YC-SM55P
description: Conecta un Sunworld YC-SM55P a Panel Assistant y consulta qué funciona según un propietario.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5,5 pulgadas, 1280 × 720
support: Probado por la comunidad
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-129-generic
    source: https://github.com/panel-assistant/android/issues/129
    observed: '2026-08-28'
    model:
      manufacturer: Sunworld
      name: YC-SM55P
    firmware:
      build: P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01
      android: '14'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: El propietario indicó que el panel de control funcionaba con el perfil Generic. El renderizador integrado indicó el estado rendered. La interacción táctil no se confirmó por separado.
      - behavior: proximity
        outcome: not-fitted
        notes: El propietario confirmó que el equipo no tenía hardware de proximidad.
      - behavior: leds
        outcome: not-fitted
        notes: El propietario indicó que no había LED de colores.
    limitations:
      - El informe se hizo con el perfil Generic. La publicación posterior de un perfil comunitario no demuestra que se haya activado ni que sea compatible con el hardware.
      - Se vende como Sunworld YC-SM55P con una placa Portworld P76S01. El identificador de modelo que devuelve Android sin procesar es rk3576s_u.
      - El propietario confirmó que no había ninguna cámara instalada. Las declaraciones del firmware por sí solas no demuestran que exista el hardware físico.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Acceso inicial a la depuración

1. Conecta el panel por Wi-Fi o Ethernet y consulta su dirección IP en Ajustes.
2. En Panel Assistant, elige **Añadir un panel en tu red** e introduce esa dirección sin indicar el puerto. Panel Assistant prueba automáticamente el puerto 5555.

También puedes usar un cable USB de datos y el [instalador por USB](/es/install/install-over-usb/). Aquí no se indica dónde se encuentra el puerto USB en la carcasa.

La compilación examinada usa Android 14: `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`. Trae la depuración por USB y ADB por red en el puerto TCP 5555 activados de fábrica.

Si la depuración está desactivada en tu panel, ve a **Ajustes → Información de la tablet → Número de compilación** y toca siete veces esta última opción. Después, abre **Sistema → Opciones para desarrolladores** y [activa la depuración](/es/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Si el panel se bloquea, consulta [Recuperar un panel bloqueado](/es/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Qué funciona

Un propietario indicó que el panel de control funcionaba en Android 14 con el perfil Generic. En el informe del propietario que aparece arriba se enumeran los controles y sensores. Los resultados pueden variar con otras versiones del firmware.

<a id="before-you-buy"></a>

## Antes de comprar

Pregunta al vendedor qué versión de Android recibirás. Algunos anuncios ofrecen Android 11 o 13, versiones que no se han verificado.

Según [un anuncio de AliExpress](https://www.aliexpress.com/item/1005012430488902.html) consultado en noviembre de 2026, el panel tiene las siguientes características:

- Pantalla IPS, sin cámara
- Dos micrófonos y un altavoz de 1 W
- Conector de red RJ45. Solo el título menciona RS485
- Alimentación de 12 V CC o por Ethernet
