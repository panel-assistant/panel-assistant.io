---
title: Shelly Wall Display XL
description: Hardwaregegevens van de Shelly Wall Display XL, een 10,1-inch RK3566-paneel met Android 11, codenaam Blake.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Shelly
model: Wall Display XL
soc: RK3566
android: '11'
screen: 10,1 inch
support: Niet getest
root: Niet vastgesteld voor dit model
webview_ships_with: 'Google WebView 131.0.6778.105 op de firmware van de melder'
webview_can_reach: 'Niet vastgesteld — de ondertekenaar van de geïnstalleerde versie en de updatemethode zijn nog niet geverifieerd'
released: '2025-09 (geschat)'
evidence: [owners, firmware, documented, platform]
sidebar:
  label: Wall Display XL
  order: 5
---

:::danger[Blijf op firmware 2.8.5 of eerder]
**Werk de firmware nog niet bij naar 2.8.6 of hoger.** Versies 2.8.6 en 2.8.7 vervangen het door jou gekozen startscherm door dat van Shelly. Dit gebeurt telkens wanneer de app van Shelly wordt uitgevoerd of de startscherm-app verandert.

Je kunt de update niet ongedaan maken via het menu Instellingen van Shelly, omdat de optie **Alle updates verwijderen** is verdwenen. Zie de [firmwarewaarschuwing](/nl/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Panel Assistant installeren

<a id="initial-debugging-access"></a>

### Eerste toegang voor foutopsporing

Voor de installatie is USB-foutopsporing nodig. Voor de XL is nog geen manier bevestigd om die in te schakelen. Ook is niet vastgesteld of ADB via het netwerk op TCP-poort 5555 zonder computer werkt.

1. Vraag Shelly hoe je USB-foutopsporing inschakelt voor jouw model en firmware. De [procedure voor de X2i](/nl/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode), een kleiner paneel van Shelly, is alleen bevestigd op dat model.
2. Gebruik het [USB-installatieprogramma](/nl/install/install-over-usb/) zodra USB-foutopsporing via een USB-dataverbinding werkt.

<a id="what-to-expect"></a>

## Wat je kunt verwachten

Nog niemand heeft bevestigd dat knopacties, het activeren van het scherm bij nadering of het schakelen van het relais op een XL werken.

- **Knoppen en scherm activeren bij nadering:** de paneel-app ondersteunt dit vanaf versie 1.0.1. Hiervoor is de [Toegankelijkheidsservice](/nl/install/installing-ha-paneld/#on-the-panel) nodig, die de app bij het opstarten inschakelt.
- **Relais (de ingebouwde schakelaar):** hiervoor is paneel-app 1.1 nodig. De app biedt het relais alleen aan als ze het relaisbestand zonder rootrechten kan lezen en ernaar kan schrijven. Het relais doet niets zolang het paneel via USB wordt gevoed.
- **Scherm:** uit de [bevindingen voor de X2i](/nl/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) blijkt dat het scherm zonder rootrechten volledig uit kan en dat er knoppen voor Terug en Home zijn, maar geen knop voor Recente apps. Dit is niet gecontroleerd op een XL.
- **Opnieuw opstarten:** het is niet vastgesteld of je vanuit Panel Assistant opnieuw kunt opstarten zonder rootrechten of een hulpprogramma met verhoogde rechten.
- **Ingebouwde Home Assistant-browser van Shelly:** deze had [weergaveproblemen](https://github.com/home-assistant/frontend/issues/28755) met Home Assistant-frontend 2025.12 en een pre-release van 2026.1. Een app die de systeem-WebView gebruikte, gaf alles correct weer.

<a id="specifications"></a>

## Specificaties

[Kennisbank van Shelly](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-xl)

|                |                                                                                                                                                |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC            | Rockchip **RK3566**, Cortex-A55                                                                                                                |
| Scherm         | 10,1 inch, 1280×800                                                                                                                            |
| Android        | 11                                                                                                                                             |
| ABI            | arm64-v8a                                                                                                                                      |
| WebView        | Google WebView 131.0.6778.105 op de gemelde firmware                                                                                           |
| Firmwarekanaal | **WallDisplayV2**, met de ingebouwde AppStore                                                                                                  |
| Audio          | **Vier microfoons** en twee **luidsprekers** van 2 W gedocumenteerd. Geen spraaktest vastgelegd                                                |
| Sensoren       | Lichtsensor en nabijheidssensor om het scherm te activeren                                                                                     |
| Relais         | 1 uitgang                                                                                                                                      |
| Root           | Niet vastgesteld                                                                                                                               |
| Uitgebracht    | [Europese introductie rond 10 september 2025](https://www.notebookcheck.net/Shelly-launches-new-Wall-Display-XL-smart-home-hub.1110802.0.html) |

<a id="owner-reported-hardware"></a>

## Door eigenaren gemelde hardware

Gebaseerd op [diagnostische gegevens en invoerregistraties van een eigenaar](https://github.com/panel-assistant/android/issues/165). Het paneel identificeert zich als **Shelly Blake**.

| Invoerapparaat | Gemelde gebeurtenissen | Wat is vastgesteld                                                              |
| -------------- | ---------------------- | ------------------------------------------------------------------------------- |
| `adc-keys`     | `KEY_F1`–`KEY_F4`      | Vier knoppen aan de voorkant, van boven naar beneden                            |
| `rk805 pwrkey` | `KEY_F10`              | Aan-uitknop van het scherm                                                      |
| `gpio_keys`    | `KEY_F5`, `KEY_F6`     | Bewegingsgebeurtenissen. Vermoedelijk staat F5 voor dichtbij en F6 voor ver weg |

- **Lichtsensor:** geeft meetwaarden zonder dat toestemming nodig is.
- **Nabijheidssensor:** staat in de lijst en vereist geen toestemming. Gekalibreerde meetwaarden en het gedrag bij het activeren van het scherm zijn niet vastgesteld.
- **Bestand met ruwe nabijheidsgegevens:** `/sys/class/st_psensor/psensor_value` ontbrak.
- **Relaisbestand:** `/sys/class/strelay/relay1`, met omgekeerde logica (`0` schakelt het relais in).
