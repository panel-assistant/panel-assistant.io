---
title: Primeros pasos
description: Configura tu panel de pared Android desde cero y accede a tu panel de control de Home Assistant en minutos. Home Assistant te guía paso a paso.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Necesitas Home Assistant 2026.8.3 o posterior y un panel de pared ARM con Android 8.0 o posterior y acceso a la depuración. Consulta primero tu modelo en la [guía de paneles](/es/install/supported-panels/).

<a id="1-install-the-integration"></a>

## 1. Instala la integración

- **2026.11 o posterior:** abre **Configuración**, **Marketplace** e instala Panel Assistant. Si se te pide que reinicies, sigue las indicaciones.
- **De 2026.8.3 a 2026.10:** [instálalo mediante HACS](/es/home-assistant/custom-integration/) y después reinicia Home Assistant.

<a id="2-switch-on-debugging"></a>

## 2. Activa la depuración

1. En la mayoría de los paneles, abre **Ajustes**, luego **Información** y toca **Número de compilación** siete veces.
2. En **Ajustes**, abre **Opciones para desarrolladores**.
3. Para usar USB, activa **Depuración USB**. Para instalar por red, activa en su lugar **ADB por red en el puerto TCP 5555**.
4. Si tienes un Sonoff NSPanel Pro nuevo, abre la aplicación eWeLink integrada en el panel al menos una vez antes de instalar.

No todos los paneles tienen un interruptor de ADB por red. Consulta la [página de hardware](/es/hardware/) de tu modelo para encontrar otra forma de activarlo. Si el acceso por red no está disponible, usa USB tras confirmar que tu modelo admite la depuración USB y dispone de un puerto USB de datos. Consulta [Preparar el panel](/es/install/prepare-a-panel/).

<a id="3-add-the-panel"></a>

## 3. Añade el panel

En Home Assistant, ve a **Configuración**, **Dispositivos y servicios**, **Añadir integración** y elige **Panel Assistant**.

<a id="over-usb"></a>

### Por USB

Puedes configurar un panel nuevo antes de ponerlo en la pared. Si el panel está conectado a la red eléctrica, corta la corriente con el interruptor automático antes de quitarlo de la pared. Mantén el interruptor apagado mientras el panel esté conectado a un ordenador.

Usa un ordenador con Chrome, Edge u otro navegador basado en Chromium y un cable USB de datos. En un Sonoff NSPanel Pro 120P, la instalación por USB puede borrar las aplicaciones y los ajustes del panel, así que [prueba primero por red](/es/hardware/panels/sonoff/#gaining-adb-and-root-access).

Antes o después de la instalación, conecta el panel a la red Wi-Fi desde su aplicación Ajustes. Si necesitas ayuda, consulta [Instalar por USB](/es/install/install-over-usb/).

Elige **Instalar por USB en este ordenador** y después **Abrir el instalador USB**. Mantén la versión recomendada y pulsa **Continuar**.

<div class="pa-steps" role="region" aria-label="Instalación por USB, paso a paso" tabindex="0">
<figure>
<figcaption><span>1</span> Elige Instalar por USB</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="El paso Configurar un panel en Home Assistant, con las opciones Añadir un panel de tu red o Instalar por USB en este ordenador">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="El paso Configurar un panel en Home Assistant, con las opciones Añadir un panel de tu red o Instalar por USB en este ordenador">
</figure>
<figure>
<figcaption><span>2</span> Conecta el panel, pulsa Buscar mi panel y selecciónalo en la lista del navegador</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-connect-dark.png" width="520" height="375" alt="El instalador por USB pide que conectes el panel y pulses Buscar mi panel">
<img class="dark:sl-hidden" src="/screenshots/usb-connect-light.png" width="520" height="375" alt="El instalador por USB pide que conectes el panel y pulses Buscar mi panel">
</figure>
<figure>
<figcaption><span>3</span> Permite la depuración en el panel si se te pide</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-allow-dark.png" width="520" height="263" alt="El instalador por USB espera mientras tocas Permitir en la pantalla del panel">
<img class="dark:sl-hidden" src="/screenshots/usb-allow-light.png" width="520" height="263" alt="El instalador por USB espera mientras tocas Permitir en la pantalla del panel">
</figure>
<figure>
<figcaption><span>4</span> Pulsa Instalar</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-confirm-dark.png" width="520" height="323" alt="El instalador por USB listo para instalar, con un único botón Instalar">
<img class="dark:sl-hidden" src="/screenshots/usb-confirm-light.png" width="520" height="323" alt="El instalador por USB listo para instalar, con un único botón Instalar">
</figure>
<figure>
<figcaption><span>5</span> Listo</figcaption>
<img class="light:sl-hidden" src="/screenshots/usb-done-dark.png" width="520" height="308" alt="El instalador por USB confirma la instalación y abre la configuración del panel">
<img class="dark:sl-hidden" src="/screenshots/usb-done-light.png" width="520" height="308" alt="El instalador por USB confirma la instalación y abre la configuración del panel">
</figure>
</div>

<a id="on-your-network"></a>

### En tu red

Usa esta opción si el panel ya está en la pared. Conéctalo a tu red desde su aplicación Ajustes. Busca su dirección allí, si se muestra, o en la lista de dispositivos conectados de tu router.

<div class="pa-steps" role="region" aria-label="Añadir un panel de tu red, paso a paso" tabindex="0">
<figure>
<figcaption><span>1</span> Elige Añadir un panel de tu red</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-menu-dark.png" width="580" height="330" alt="El paso Configurar un panel en Home Assistant, con las opciones Añadir un panel de tu red o Instalar por USB en este ordenador">
<img class="dark:sl-hidden" src="/screenshots/ha-menu-light.png" width="580" height="330" alt="El paso Configurar un panel en Home Assistant, con las opciones Añadir un panel de tu red o Instalar por USB en este ordenador">
</figure>
<figure>
<figcaption><span>2</span> Introduce la dirección del panel</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-address-dark.png" width="580" height="377" alt="El paso Añadir un panel, con la dirección IP del panel introducida">
<img class="dark:sl-hidden" src="/screenshots/ha-address-light.png" width="580" height="377" alt="El paso Añadir un panel, con la dirección IP del panel introducida">
</figure>
<figure>
<figcaption><span>3</span> Elige una versión si se te pide</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-version-dark.png" width="580" height="304" alt="El paso Elige una versión, con la versión más reciente al principio de la lista">
<img class="dark:sl-hidden" src="/screenshots/ha-version-light.png" width="580" height="304" alt="El paso Elige una versión, con la versión más reciente al principio de la lista">
</figure>
<figure>
<figcaption><span>4</span> Permite la depuración si se te pide</figcaption>
<img class="light:sl-hidden" src="/screenshots/ha-authorize-dark.png" width="580" height="354" alt="Home Assistant espera a que marques Permitir siempre desde este ordenador y toques Permitir en el panel. Después continúa automáticamente">
<img class="dark:sl-hidden" src="/screenshots/ha-authorize-light.png" width="580" height="354" alt="Home Assistant espera a que marques Permitir siempre desde este ordenador y toques Permitir en el panel. Después continúa automáticamente">
</figure>
</div>

Si el panel te pregunta si quieres permitir la depuración, marca **Permitir siempre desde este ordenador** y toca **Permitir**. Después confirma la instalación.

<a id="4-finish-the-setup-wizard"></a>

## 4. Completa el asistente de configuración

Tras una instalación por red, termina la configuración en el panel o abre el enlace de configuración que ofrece Home Assistant. Para abrir el enlace, usa un navegador conectado a la misma red que el panel. Si Home Assistant te pide que vuelvas a comprobarlo, termina la configuración y después selecciona allí **Enviar**.

Tras una instalación por USB, sigue las instrucciones de la ventana del instalador.

El panel se conecta con la cuenta de Home Assistant con la que inicies sesión. Si ya has iniciado sesión en el navegador con tu cuenta, el panel puede conectarse con ella. Para que el panel utilice su propia cuenta, inicia sesión con esa cuenta.

<div class="pa-steps pa-steps--panel" role="region" aria-label="El asistente de configuración del panel, paso a paso" tabindex="0">
<figure>
<figcaption><span>1</span> Ponle nombre al panel</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-name-dark.png" width="524" height="662" alt="El paso Ponle un nombre a este panel, con los campos ID del panel y Nombre descriptivo y ejemplos de ID de entidades">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-name-light.png" width="524" height="662" alt="El paso Ponle un nombre a este panel, con los campos ID del panel y Nombre descriptivo y ejemplos de ID de entidades">
</figure>
<figure>
<figcaption><span>2</span> Inicia sesión en Home Assistant</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-sign-in-dark.png" width="524" height="688" alt="El asistente ofrece iniciar sesión desde este navegador o en el panel, con la cuenta de Home Assistant con la que debe conectarse el panel">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-sign-in-light.png" width="524" height="688" alt="El asistente ofrece iniciar sesión desde este navegador o en el panel, con la cuenta de Home Assistant con la que debe conectarse el panel">
</figure>
<figure>
<figcaption><span>3</span> Elige el panel de control y el área</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-dashboard-dark.png" width="524" height="485" alt="El asistente con un panel de control y un área de Home Assistant seleccionados para el panel">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-dashboard-light.png" width="524" height="485" alt="El asistente con un panel de control y un área de Home Assistant seleccionados para el panel">
</figure>
<figure>
<figcaption><span>4</span> Activa el filtro de entidades si se te pide</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-filter-dark.png" width="524" height="636" alt="El asistente recomienda el filtro de entidades para este panel y muestra el número de entidades de Home Assistant">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-filter-light.png" width="524" height="636" alt="El asistente recomienda el filtro de entidades para este panel y muestra el número de entidades de Home Assistant">
</figure>
<figure>
<figcaption><span>5</span> Todo listo</figcaption>
<img class="light:sl-hidden" src="/screenshots/panel-setup-done-dark.png" width="524" height="526" alt="El asistente confirma que el panel está configurado y muestra el panel de control">
<img class="dark:sl-hidden" src="/screenshots/panel-setup-done-light.png" width="524" height="526" alt="El asistente confirma que el panel está configurado y muestra el panel de control">
</figure>
</div>

Si el asistente muestra un aviso sobre el motor del navegador del panel, sigue la [guía de WebView](/es/hardware/guides/update-the-webview/). Puedes completar el asistente, pero Home Assistant esperará hasta que el panel pueda mostrar tu panel de control.
