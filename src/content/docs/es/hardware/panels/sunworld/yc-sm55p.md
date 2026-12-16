---
title: Sunworld YC-SM55P
description: Compatibilidad con el panel de control según un propietario y resultados de pruebas de alcance limitado para el Sunworld YC-SM55P.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5.5 in, 1280 × 720
support: Community-tested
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
        notes: El propietario indicó que el panel de control funcionaba con el perfil Generic. El renderizador integrado informó de que se había renderizado. La interacción táctil no se confirmó por separado.
      - behavior: proximity
        outcome: not-fitted
        notes: El propietario confirmó que el equipo no tenía hardware de proximidad.
      - behavior: leds
        outcome: not-fitted
        notes: El propietario indicó que no había LED de colores.
    limitations:
      - El informe se hizo con el perfil Generic. La publicación posterior de un perfil comunitario no demuestra que se haya activado ni que sea compatible con el hardware.
      - Se vende como Sunworld YC-SM55P con una placa Portworld P76S01. El identificador de modelo bruto de Android es rk3576s_u.
      - El propietario confirmó que no había ninguna cámara instalada. Las declaraciones del firmware por sí solas no demuestran que exista el hardware físico.
sourceCommit: d4bc441d28602654b5d4238abf58e5892392d3e6
---

Un propietario indicó que las funciones básicas del panel de control eran compatibles con el perfil Generic. Más abajo se recogen por separado los resultados de cada control y sensor. Estos datos no proceden de una inspección en banco de pruebas ni avalan la compatibilidad con todas las versiones de firmware.

## Acceso inicial de depuración

En la compilación de Android 14 examinada (`P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`), el panel trae Android 14 estándar (`Launcher3QuickStep` y Ajustes de serie, sin bloqueo en un modo quiosco del fabricante) con **la depuración por USB y ADB por red en el puerto TCP 5555 activados de fábrica**. Conecta el panel por Wi-Fi o Ethernet, consulta su dirección IP en Ajustes e introduce `<ip>:5555` en Panel Assistant. También puedes conectar un cable USB de datos y usar el [instalador por USB](/es/install/install-over-usb/). La ruta estándar de Android 14 también está disponible. Ve a **Ajustes → Información de la tablet**, toca siete veces **Número de compilación** y ve a **Sistema → Opciones para desarrolladores**.

Los vendedores también anuncian variantes con Android 11 o 13 cuyo firmware no se ha verificado. Confirma qué versión de Android estás comprando antes de hacer el pedido. Si el panel se bloquea, consulta [Recuperar un panel bloqueado](/es/hardware/guides/rescue-a-stuck-panel/).

## Especificaciones publicadas

Un anuncio de AliExpress que indica Sunworld como marca describe una pantalla IPS de 5.5 pulgadas con una resolución de 1280 × 720, dos micrófonos, un altavoz de 1 W, ninguna cámara y una conexión RJ45, con alimentación de 12 V DC o por Ethernet. En el título también se menciona RS485. Los vendedores anuncian el panel con Android 11 o 13. El informe del propietario que aparece arriba corresponde a una unidad con Android 14. Estos datos se limitan a lo indicado por el vendedor en el anuncio consultado en noviembre de 2026. No se aportan mediciones. [Anuncio](https://www.aliexpress.com/item/1005012430488902.html).
