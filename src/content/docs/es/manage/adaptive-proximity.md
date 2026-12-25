---
title: Proximidad adaptativa y activación al pasar la mano
description: Configura el sensor de proximidad del panel, activa la pantalla al pasar la mano y elige cuándo se apaga.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Para activar la pantalla al pasar la mano, abre **Configurar** en la [interfaz web del panel](/es/home-assistant/custom-integration/). Abre **Comportamiento** y habilita la opción **Activar al pasar la mano**. Esta opción está desactivada por defecto.

Necesitas un sensor de proximidad que funcione y que el panel haya aprendido a interpretar. Si la interfaz web no indica que está listo, inicia la configuración guiada.

Algunos paneles se activan al acercar una mano. Otros necesitan que pases la mano dos veces. El perfil del sensor o la configuración guiada determina qué gesto se usa.

<a id="guided-setup"></a>

## Configuración guiada

1. Abre **Configurar** y luego **Presencia y activación**.
2. Si aparece la opción, elige **Configurar la proximidad en el panel**.
3. Sigue las instrucciones en la propia pantalla del panel.
4. Revisa el resultado y guárdalo en el panel.

![Paso 3 de 7 de la configuración guiada de proximidad. Durante la cuenta atrás, el panel te pide que te acerques caminando como lo haces normalmente](/screenshots/proximity-setup-screen-480.gif)

La configuración es opcional cuando **Presencia** está en **Automática** y el sensor indica la distancia. Un sensor que solo indica cerca o lejos necesita configuración, salvo que su perfil tenga valores predeterminados.

**Restaurar valores predeterminados del perfil** sustituye la calibración que hayas guardado por los valores predeterminados del perfil del sensor, cuando estén disponibles.

<a id="screen-sleep"></a>

## Apagado de pantalla

En **Configurar**, busca la tarjeta **Suspensión automática**. Con **Suspensión automática** activada, el panel apaga la pantalla cuando no hay nadie cerca. **Presencia** determina cómo se detecta:

- **Automática** aprende a interpretar un sensor de distancia a partir de tus toques. Para otros sensores, usa los valores predeterminados del perfil o la configuración guiada.
- **Dispositivo de Home Assistant** utiliza los dispositivos de presencia del área del panel.
- **Manual** usa las lecturas de la configuración guiada.
- **Híbrida** parte de esas lecturas y sigue aprendiendo.

Cuando usa un sensor de presencia, el panel espera al menos 10 minutos desde la última detección de presencia o el último toque. Puede aprender a esperar más tiempo, hasta una hora.

Si Presencia está en **Desactivada** o no hay ningún dispositivo utilizable en el modo **Dispositivo de Home Assistant**, la pantalla se apaga una vez transcurrida la **Espera por inactividad táctil**. El valor predeterminado es de 30 segundos sin tocar la pantalla.

<a id="room-lights"></a>

### Luces de la habitación

La opción **Las luces de la habitación cuentan como presencia** requiere Panel Assistant 1.1 y la versión 1.1 de la app del panel. Esta opción está desactivada por defecto. Funciona en todos los modos de Presencia, solo cuando la Suspensión automática está activada.

Se tienen en cuenta las luces del área del panel o las que elijas. Cuando se enciende una de esas luces, la pantalla se activa. Si alguna permanece encendida, se considera que hay alguien.

Cuando se apagan todas y no se detecta a nadie, la pantalla se apaga una vez transcurrido el tiempo de espera indicado arriba.

<a id="home-assistant-entities"></a>

## Entidades de Home Assistant

Si el sensor de proximidad funciona y el panel ha aprendido a interpretarlo, el panel añade:

- `binary_sensor.<panel>_proximity`: cerca o lejos.
- `sensor.<panel>_proximity_level`: de 0 (lejos) a 100 (cerca). Un sensor que solo indica cerca o lejos da únicamente 0 o 100.

Mientras el panel está conectado, ambas entidades muestran **Desconocido** si no hay suficientes datos o el sensor no funciona correctamente.

Panel Assistant 1.1 también añade la entidad numérica Espera por inactividad táctil, que se crea deshabilitada.
