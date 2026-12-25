---
title: Firmware voor de Sonoff NSPanel Pro kiezen en flashen
description: Welke firmware je voor een Sonoff NSPanel Pro als Home Assistant-paneel kiest en hoe je die flasht.
sidebar:
  label: NSPanel Pro
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Gebruik alleen [firmwarebestanden](/nl/hardware/firmware/builds/) voor jouw model. De **86P** heeft een vierkant scherm van 480×480 pixels en de **120P** een staand scherm van 750×1334 pixels.

De vierkante [Gen2 86](/nl/hardware/panels/sonoff/nspanel-pro-gen2-86/) met twee relais is een ander model en valt buiten deze handleiding. [Bekijk de verschillen tussen de modellen](/nl/hardware/panels/sonoff/#variants-86p-and-120p) voordat je iets downloadt.

<a id="choosing-a-build-for-a-home-assistant-panel"></a>

## Een build kiezen voor een Home Assistant-paneel

- **Latere 3.x-versies** zijn geschikt als je het paneel alleen voor een dashboard gebruikt en Web Shortcut wilt behouden. Voor een modern dashboard moet je mogelijk [WebView bijwerken](/nl/hardware/panels/sonoff/#webview-update-this-first).
- **4.0.12** is een behoudende keuze voor rechtstreeks geïnstalleerde apps. Wil je deze versie blijven gebruiken, kies dan op het paneel **Instellingen → Over → Firmware-updates blokkeren**.
- **Nieuwere builds** voegen functies van de fabrikant toe. Bekijk de [gemelde problemen](#what-changes-by-version) en probeer de build eerst op één paneel dat je kunt herstellen. Hier zijn geen versies na 4.4.0 geflasht.

<a id="flashing-a-panel-hardware-verified-through-440"></a>

## Een paneel flashen (op hardware getest tot en met 4.4.0)

Dit werkt via het netwerk. Je behoudt je apps, instellingen, ADB en de bijgewerkte WebView. Zo is een 120P bijgewerkt van 3.7.1 naar 4.0.12 en vervolgens naar 4.4.0.

Je hebt een computer met `adb` en een [paneel met roottoegang](/nl/hardware/panels/sonoff/#gaining-adb-and-root-access) nodig. Stel voordat je de opdrachten uitvoert `DEV=<panel-ip>:5555` in met het adres van je paneel.

<a id="pick-your-files"></a>

### De bestanden kiezen

Een volledige ROM bevat de complete firmware. Een diff werkt één specifieke versie bij naar een andere specifieke versie.

- **Vanaf 3.x of een vroege 4.0.x-versie:** flash eerst de volledige ROM van 4.0.12. Wil je een nieuwere build, flash dan de diff van 4.0.12 naar die build.
- **Naar een andere 3.x-build:** gebruik diffs. Voor 3.x-builds na 3.0.0 is geen volledige ROM gevonden.
- **Vanaf 4.0.12 of hoger:** zoek in het [buildoverzicht](/nl/hardware/firmware/builds/) een diff van je geïnstalleerde versie naar de gewenste versie.
- **Releases met alleen app-updates** hebben geen ROM-diff. Dat geldt bijvoorbeeld voor 4.5.3 op de 86P en 4.6.2 op beide modellen.

<a id="flash"></a>

### Flashen

:::danger
Gebruik nooit firmware voor het andere model. Ga nooit van 3.5.0 of hoger terug naar een versie lager dan 3.0.0 ([waarschuwing van seaky, een beheerder uit de community](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)). Maak een back-up voordat je gaat flashen.
:::

1. **Controleer het paneel.** Voer deze opdrachten uit met `adb -s $DEV shell`:

   - De uitvoer van `getprop ro.product.version` begint op een 120P met `NSPanel120P`. Op een 86P begint die met `NSPanel86P` of `s6_android`. Het getal erachter is niet de firmwareversie.
   - `getprop ro.build.display.id` toont de firmwareversie.
   - `getprop ro.crypto.state` moet `unsupported` teruggeven.
   - `su` werkt.

2. **Maak een back-up van elke partitie behalve `userdata`.** Neem ook `STSN`, `keypart` en `smatek` mee. Die bevatten de identificatiegegevens van het paneel.

   - Voer op het paneel als root `dd if=/dev/block/by-name/<p> of=/sdcard/_bk.img` uit. Vul voor `<p>` de naam van de partitie in. Kopieer het bestand vervolgens met `adb pull`.
   - Controleer of de bestandsgrootte overeenkomt met de uitvoer van `blockdev --getsize64`.
   - Stream een partitie niet via `adb exec-out` of `adb shell ... dd`. Daardoor raakt de back-up beschadigd zonder dat je een foutmelding krijgt.

3. **Kopieer het ZIP-bestand met de firmware naar het paneel.** Stop als de controlesom afwijkt van die van het bestand op je computer.

   ```bash
   adb -s $DEV shell su -c 'rm -f /data/local/tmp/update.zip /cache/recovery/block.map /cache/recovery/command'
   adb -s $DEV push <firmware.zip> /data/local/tmp/update.zip
   adb -s $DEV shell su -c 'sha256sum /data/local/tmp/update.zip'   # must match the host file
   ```

4. **Installeer de firmware:** controleer voordat je verdergaat of de uitvoer van `head` overeenkomt met de opmerking bij die opdracht.

   ```bash
   adb -s $DEV shell su -c 'uncrypt /data/local/tmp/update.zip /cache/recovery/block.map'
   adb -s $DEV shell su -c 'head -2 /cache/recovery/block.map'   # line1=/dev/block/by-name/userdata, line2=<size> 4096
   printf -- '--update_package=@/cache/recovery/block.map\n--locale=en_US\n' > rcmd
   adb -s $DEV push rcmd /sdcard/rcmd
   adb -s $DEV shell "su -c 'cp /sdcard/rcmd /cache/recovery/command && chmod 644 /cache/recovery/command && rm -f /sdcard/rcmd'"
   adb -s $DEV shell "su -c 'sync; reboot recovery'"
   ```

   Het paneel start opnieuw op en toont de voortgang. Het flashen van een volledige ROM duurt ongeveer 5 minuten en dat van een diff ongeveer 13 minuten. Daarna start het paneel vanzelf opnieuw op.

5. **Maak opnieuw verbinding en controleer de versie** met `getprop ro.build.display.id`.

6. **Flash de diff als je die nodig hebt** door stap 3 tot en met 5 te herhalen. Diffs naar versies na 4.4.0 zijn experimenteel.

<a id="what-changes-by-version"></a>

## Wat er per versie verandert

‘Gemeld’ betekent dat eigenaren dit hebben gemeld. Veel van de gemelde problemen zijn hier niet gereproduceerd. Een streepje betekent dat het model niet is vermeld. Ga uit van de versie die eWeLink toont.

In het [wijzigingsoverzicht van Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) staan de functies van de fabrikant.

| Firmware                                                                                                                    | Model     | Wat je kunt merken                                                                                                                                                                                                                                                                                                                                                                                                  |
| --------------------------------------------------------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5.6 en latere 1.x-versies                                                                                                 | 86P       | Gemeld: de standaardshell heeft [minder opdrachten](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-1518628048). Controleer welke opdrachten jouw shell ondersteunt voordat je op scripts of back-upinstructies vertrouwt. ([Opmerkingen over BusyBox](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel))                              |
| 1.10.0 en hoger                                                                                                             | 86P       | Gemeld: [één aanraking schakelt het scherm in](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel). Zolang het scherm uit is, [ontvangen apps geen aanraakgebaren](https://github.com/seaky/nspanel_pro_tools_apk/issues/91#issuecomment-2143552470).                                                                                                            |
| Rond 3.0.0 tot 3.4 (meldingen verschillen)                                                                                  | 86P       | Gemeld: de nabijheidssensor geeft [alleen nog dichtbij/veraf](https://github.com/seaky/nspanel_pro_tools_apk/issues/171#issuecomment-2592840352) door. Bij 1.11.0 gaf de sensor nog meerdere afstandsniveaus door.                                                                                                                                                                                                  |
| 3.5 tot 3.7                                                                                                                 | –         | Gemeld: na één [mislukte update](https://github.com/seaky/nspanel_pro_roottool_apk/issues/11) verscheen een herstelmenu dat vroeg om de volume- en aan-uitknoppen te gebruiken.                                                                                                                                                                                                                                     |
| [4.0.0](https://sonoff.tech/en-us/blogs/news/nspanel-pro-v4-0-0-update-now-supports-f-droid-and-home-assistant-app-install) | –         | Installeert apps rechtstreeks, ondersteunt F-Droid en bevat Termux. Web Shortcut verdwijnt geleidelijk. Voor een dashboard heb je daarom een geïnstalleerde app nodig.                                                                                                                                                                                                                                              |
| Vroege 4.x-versies                                                                                                          | –         | Gemeld: bij gebruik van een andere startschermapp [bleef de Zigbee-gateway offline](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3693102958) totdat de standaardapp werd gestart of het [opstartscript van de fabrikant](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3510612164) als root werd uitgevoerd. Panel Assistant gebruikt dat script.                |
| [4.0.7](https://forum.ewelink.cc/t/nspanel-pro-v4-0-7-optimized-version-released/205842)                                    | –         | Gemeld: spontaan opnieuw opstarten, problemen bij het inschakelen, een schermbeveiliging die niet werkt als de Home Assistant Companion-app actief is, een [zwevende knop](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3899818924) die je niet kunt verbergen en een [overlay voor aanraaktests](https://github.com/seaky/nspanel_pro_roottool_apk/issues/16) die na de tests verdwijnt. |
| 4.0.12                                                                                                                      | 86P, 120P | De 86P geeft weer [meerdere afstandsniveaus](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4114068984) door. Gemeld: de 120P geeft nog steeds [alleen dichtbij/veraf](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4126078182) door.                                                                                                                             |
| [4.1.0](https://forum.ewelink.cc/t/nspanel-pro-v4-1-0-release-new-features-enhancements/206443)                             | –         | Voegt Matter Bridge toe en deelt Zigbee-apparaten via MQTT met Home Assistant. Gemeld: na een herstart van de broker blijven entiteiten leeg tot hun eerstvolgende wijziging.                                                                                                                                                                                                                                       |
| [4.2.0](https://forum.ewelink.cc/t/nspanel-pro-v4-2-0-officially-released-new-features-enhancements/206900)                 | –         | Voegt App Switcher, de mogelijkheid om de startschermapp te kiezen en automatisch opstarten toe. Gemeld: vastlopen, opnieuw opstarten en langzamere heropbouw van het Zigbee-netwerk.                                                                                                                                                                                                                               |
| [4.3.0](https://forum.ewelink.cc/t/nspanel-pro-v4-3-0-officially-released-new-features-enhancements/207281)                 | –         | Voegt via MQTT entiteiten toe voor het scherm, de luidspreker en het lichtniveau. Gemeld: tikken gaat moeizaam en wijzigingen in de configuratie resetten de verwarmingsschema's.                                                                                                                                                                                                                                   |
| [4.4.0](https://forum.ewelink.cc/t/nspanel-pro-v4-4-0-officially-released-new-features-enhancements/207640)                 | –         | Het scherm kan nu aangaan als je in de buurt komt. Via MQTT kun je met de microfoon opnemen en geluid via de luidspreker afspelen. De 120P geeft nog steeds alleen dichtbij/veraf door. Gemeld: de verwarming gaat niet uit bij de ingestelde temperatuur en de nabijheidssensor veroorzaakt een tikkend geluid. Het tikken kan stoppen als je aanraakgeluiden of nabijheidsdetectie uitschakelt.                   |
| 4.5.1 en 4.5.2                                                                                                              | 86P, 120P | Gemeld: het paneel blijft ongeveer elke 10 tot 60 minuten opnieuw opstarten.                                                                                                                                                                                                                                                                                                                                        |
| 4.6.0                                                                                                                       | –         | Voegt een lokaal webportaal toe.                                                                                                                                                                                                                                                                                                                                                                                    |
| 4.7.0                                                                                                                       | –         | Gemeld: [onderliggende apparaten verliezen de verbinding](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) na de update. Opnieuw opstarten hielp bij sommige apparaten, maar niet bij allemaal.                                                                                                                                                                                                        |
| 4.8.0                                                                                                                       | –         | Geen feedback gevonden. De stabiliteit is onbekend.                                                                                                                                                                                                                                                                                                                                                                 |

Werkt de nabijheidsdetectie na een update anders, stel de nabijheidsdetectie dan opnieuw in met de stapsgewijze instructies in Panel Assistant.

Voor ethernet via USB kreeg [één eigenaar](https://github.com/seaky/nspanel_pro_tools_apk/discussions/170) twee adapters aan de praat op een 120P. De firmwareversie is niet vermeld. Een Ugreen-adapter werkte op de 86P van die eigenaar niet met 2.2 en 3.5.

<a id="cdn-url-scheme"></a>

## Opbouw van CDN-URL's

Dit heb je alleen nodig als je zelf een downloadadres wilt controleren.

```text
Full ROM:  https://global-otadl2bsy.coolkit.cc/<channel>/rom/<INDEX>/<full-rom>
Diff:      https://global-otadl2bsy.coolkit.cc/<channel>/rom-diff/<INDEX>/<diff>
```

| Model    | SoC      | `<channel>`          | Bestandsnaam van de diff        |
| -------- | -------- | -------------------- | ------------------------------- |
| **86P**  | PX30     | `nspanel-pro`        | `CK_<from>_<to>-diff.zip`       |
| **120P** | rk3326-S | `nspanel-pro-ver120` | `CK_<from>_<to>V<apk>-diff.zip` |

`<INDEX>` is een volgnummer per build dat je niet uit de versie kunt afleiden. Alle diffs naar dezelfde doelversie hebben dezelfde index.

Een adres controleren:

```bash
curl -sS -o /dev/null -D - -r 0-0 -L "<url>"  # 206 + Content-Range total = exists
curl -sS -r 0-3 -L "<url>" | od -An -tx1      # 50 4b 03 04 = real ZIP
```

Na een **403** kan de build nog steeds op een ander adres beschikbaar zijn.
