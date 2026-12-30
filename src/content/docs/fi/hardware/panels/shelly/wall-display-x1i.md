---
title: Shelly Wall Display X1i
description: Shelly Wall Display X1i:n laitetiedot. Neljän tuuman RK3326-S-paneeli, Android 11, koodinimi Cally.
vendor: Shelly
model: Wall Display X1i
soc: RK3326-S
android: '11'
screen: 4 tuumaa, 720 × 720
support: Testaamaton
root: Tämän mallin tilannetta ei ole selvitetty
webview_ships_with: 'Ei selvitetty'
webview_can_reach: 'Ei selvitetty. Mallille ei ole varmennettua tapaa päivittää WebView-toteutusta.'
released: '2026-07 (arvio)'
evidence: [firmware, documented, platform]
sidebar:
  label: Wall Display X1i
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

:::danger[Pysy laiteohjelmistoversiossa 2.8.5 tai sitä vanhemmassa]
**Älä vielä päivitä laiteohjelmistoa versioon 2.8.6 tai uudempaan.**

Versiot 2.8.6 ja 2.8.7 korvaavat Panel Assistantin Shellyn aloitusnäytöllä. Näin käy aina, kun Shellyn käynnistysohjelma suoritetaan tai aloitussovellus vaihtuu. Näistä versioista on myös poistettu toiminto **Poista kaikki päivitykset**, joten et voi palata aiempaan versioon Shellyn asetuksista.

Katso [Nykyinen laiteohjelmisto ja yhteensopivuus](/fi/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

**Yhtään tämän mallin laitetta ei ole testattu.**

<a id="initial-debugging-access"></a>

## Virheenkorjausyhteyden käyttöönotto

USB-virheenkorjauksen käyttöönottotapaa ei ole varmennettu X1i:llä.

1. Pyydä Shellyltä ohjeet USB-virheenkorjauksen käyttöönottoon omalla mallillasi ja laiteohjelmistoversiollasi. [X2i:n kehittäjätilan avaamistapa](/fi/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) on varmennettu vain X2i:llä.
2. Kun USB-virheenkorjaus ja USB-tiedonsiirtoyhteys toimivat, käytä [USB-asennusohjelmaa](/fi/install/install-over-usb/).

**Verkko-ADB:n toimivuutta TCP-portissa 5555 ilman tietokonetta ei ole selvitetty.**

<a id="what-to-expect"></a>

## Mitä voit odottaa

Paneelisovelluksen versiosta 1.0.10 alkaen X1i:llä on oma [X2i:hin](/fi/hardware/panels/shelly/wall-display-x2i/) perustuva profiili. Mitään seuraavista ei ole varmennettu X1i:llä:

- Näytön voi sammuttaa kokonaan ilman root-oikeuksia.
- Takaisin- ja Aloitusnäyttö-toiminnot toimivat. Viimeisimmät sovellukset -painiketta ei ole.
- Käytettävissä on enintään kaksi relettä (kytkettävää lähtöä), jos sovellus voi lukea ja kirjoittaa reletiedostoja ilman root-oikeuksia. Muussa tapauksessa käytä [Home Assistantin Shelly-integraatiota](/fi/hardware/panels/shelly/#built-in-sensors-and-relay).

<a id="hardware"></a>

## Laitteisto

|                            |                                                                                                                                          |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Laiteohjelmiston koodinimi | **Cally**                                                                                                                                |
| Järjestelmäpiiri           | Rockchip **RK3326-S**, Cortex-A35                                                                                                        |
| Näyttö                     | **720×720, neliö**, 4 tuumaa                                                                                                             |
| Android                    | 11                                                                                                                                       |
| ABI                        | arm64-v8a                                                                                                                                |
| Laiteohjelmistohaara       | **WallDisplayV2**, mukana sisäinen AppStore                                                                                              |
| Ääni                       | **Mikrofoni** ja 1 W:n **kaiutin** on dokumentoitu. Puhetoimintoja ei ole testattu.                                                      |
| Anturit                    | Valoisuus- ja lähestymisanturit on dokumentoitu. Ei ole varmennettu, voivatko sovellukset lukea niitä. Ei lämpötila- tai kosteusanturia. |
| Rele                       | Vaihdettava pohja. Vakiona 1 lähtö, lisävarusteena 2 lähdön pohja.                                                                       |
| Root-oikeudet              | Ei selvitetty                                                                                                                            |

<a id="source"></a>

## Lähde

[Shellyn Wall Display X1i -tietopankki](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x1i).
