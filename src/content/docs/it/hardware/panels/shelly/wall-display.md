---
title: Shelly Wall Display (originale)
description: Dati hardware del primo Shelly Wall Display, un pannello MT6580 da 4 pollici con Android 7, nome in codice Stargate.
vendor: Shelly
model: Wall Display (originale)
soc: MT6580
android: '7.0'
screen: 4 pollici, 480 × 480
support: Ricerca
root: Non accertato; build di base userdebug, non confermato
webview_ships_with: 'Versione di fabbrica non accertata'
webview_can_reach: 'Chromium 119.0.6045.194 tramite lo ZIP ufficiale di Shelly per WebView; versione principale massima per Android 7'
released: '2023-09 (stima)'
evidence: [firmware, documented]
sidebar:
  label: Wall Display (originale)
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Panel Assistant non può essere installato su questo modello.** Il pannello usa Android 7.0, una versione inferiore alla minima richiesta, Android 8.0. Con il firmware 2.3.0 o successivo, puoi comunque usare il [browser integrato di Shelly per Home Assistant](/it/hardware/panels/shelly/#home-assistant-dashboards-on-the-vendor-firmware).

Nessuna unità di questo modello è stata testata. Trovi il firmware e gli aggiornamenti nella [pagina della famiglia Wall Display](/it/hardware/panels/shelly/).

<a id="initial-debugging-access"></a>

## Accesso iniziale al debug

Su questo modello non è stato confermato alcun metodo per attivare il debug USB. Non è stata accertata neanche la possibilità di usare ADB in rete sulla porta TCP 5555 senza computer.

La [procedura per X2i](/it/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode) è confermata solo su X2i. Il firmware condiviso non dimostra che funzioni anche su questo modello. Chiedi a Shelly la procedura per il tuo modello e firmware.

<a id="specification"></a>

## Specifiche

|                              |                                                                                                                                                                                                                                        |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modello                      | SAWD-0A1XX10EU1                                                                                                                                                                                                                        |
| Firmware                     | Nome in codice **Stargate**, ID dispositivo `k400_mt6580_32_n`, canale OTA legacy **WallDisplay**, condiviso con [X2](/it/hardware/panels/shelly/wall-display-x2/)                                                                     |
| SoC                          | MediaTek **MT6580**                                                                                                                                                                                                                    |
| Schermo                      | **Quadrato, 480×480**, 4 pollici                                                                                                                                                                                                       |
| Android                      | 7.0                                                                                                                                                                                                                                    |
| ABI                          | armeabi-v7a                                                                                                                                                                                                                            |
| Audio                        | Non è accertata la presenza di un **microfono** o di un **altoparlante**                                                                                                                                                               |
| Sensori                      | Sono documentati i sensori di temperatura, umidità e luce ambientale. L'accesso tramite le API Android non è stato verificato                                                                                                          |
| Relè                         | 1 uscita                                                                                                                                                                                                                               |
| WebView (motore del browser) | Non incluso nell'OTA standard. Lo [ZIP separato di Shelly](/it/hardware/panels/shelly/#webview) installa `com.google.android.webview` **119.0.6045.194**, la versione più recente per Android 7                                        |
| Root (controllo completo)    | Non accertato. L'OTA dichiara una build di base `userdebug` (`alps/full_k400_mt6580_32_n/...:7.0/.../userdebug/test-keys`), quindi `adb root` potrebbe funzionare **se** adb riesce a connettersi. Non è stato confermato su un'unità. |
| Uscita                       | Settembre 2023 (stima). Presentato per la prima volta a IFA Berlin nello stesso mese ([Maison et Objet Domotique](https://www.maison-et-domotique.com/en/157856-shelly-11-new-products-in-wi-fi-bluetooth-and-zwave-ifa2023/))         |

<a id="source"></a>

## Fonte

[Base di conoscenze di Shelly Wall Display](https://kb.shelly.cloud/knowledge-base/shelly-wall-display).
