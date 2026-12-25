---
title: Firmware och flashning av Sonoff NSPanel Pro
description: Vilken firmware du ska välja för Sonoff NSPanel Pro som Home Assistant-panel och hur du flashar den.
sidebar:
  label: NSPanel Pro
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Använd bara [firmwarefiler](/sv/hardware/firmware/builds/) för din modell. **86P** har en kvadratisk skärm på 480×480 pixlar och **120P** har en hög skärm på 750×1334 pixlar.

Den kvadratiska [Gen2 86](/sv/hardware/panels/sonoff/nspanel-pro-gen2-86/) med två reläer är en annan modell som inte behandlas här. [Lär dig skilja modellerna åt](/sv/hardware/panels/sonoff/#variants-86p-and-120p) innan du laddar ner något.

<a id="choosing-a-build-for-a-home-assistant-panel"></a>

## Välj version för en Home Assistant-panel

- **Sena 3.x-versioner** passar en panel som bara visar en instrumentpanel och har kvar Web Shortcut. En modern instrumentpanel kan kräva en [uppdatering av WebView](/sv/hardware/panels/sonoff/#webview-update-this-first).
- **4.0.12** är det försiktiga valet för direktinstallerade appar. Om du vill behålla versionen väljer du **Inställningar → Om → Blockera firmwareuppdateringar** på panelen.
- **Nyare versioner** ger fler funktioner från tillverkaren. Läs om [rapporterade problem](#what-changes-by-version) och börja med att testa på en panel som du kan återställa. Ingen version efter 4.4.0 har flashats här.

<a id="flashing-a-panel-hardware-verified-through-440"></a>

## Flasha en panel (verifierat på hårdvara till och med 4.4.0)

Metoden fungerar via nätverket och bevarar appar, inställningar, ADB och en uppdaterad WebView. Med den uppdaterades en 120P från 3.7.1 till 4.0.12 och sedan till 4.4.0.

Du behöver en dator med `adb` och en [rootad panel](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access). Innan du kör kommandona anger du `DEV=<panel-ip>:5555` med panelens adress.

<a id="pick-your-files"></a>

### Välj filer

En fullständig ROM innehåller hela firmwarepaketet. En diff uppdaterar från en specifik version till en annan.

- **Från 3.x eller en tidig 4.0.x-version:** Flasha först den fullständiga ROM-filen för 4.0.12. Om du vill ha en nyare version flashar du sedan diffen från 4.0.12 till den versionen.
- **Till en annan 3.x-version:** Använd diffar. Ingen fullständig ROM hittades för 3.x-versioner efter 3.0.0.
- **Från 4.0.12 eller senare:** Leta i [versionslistan](/sv/hardware/firmware/builds/) efter en diff från din installerade version till den du vill ha.
- **Versioner som bara uppdaterar appar** har ingen ROM-diff. Det gäller till exempel 4.5.3 på 86P och 4.6.2 på båda modellerna.

<a id="flash"></a>

### Flasha

:::danger
Använd aldrig firmware för den andra modellen. Nedgradera aldrig från 3.5.0 eller senare till en version före 3.0.0 ([varning från seaky, en av dem som underhåller projektet i communityn](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)). Säkerhetskopiera innan du flashar.
:::

1. **Kontrollera panelen.** Kör följande med `adb -s $DEV shell`:

   - `getprop ro.product.version` börjar med `NSPanel120P` på en 120P. På en 86P börjar det med `NSPanel86P` eller `s6_android`. Numret som följer är inte firmwareversionen.
   - `getprop ro.build.display.id` visar firmwareversionen.
   - `getprop ro.crypto.state` måste returnera `unsupported`.
   - `su` ska fungera.

2. **Säkerhetskopiera alla partitioner utom `userdata`.** Ta med `STSN`, `keypart` och `smatek`, som innehåller panelens identitetsuppgifter.

   - Kör `dd if=/dev/block/by-name/<p> of=/sdcard/_bk.img` som root på panelen. Ersätt `<p>` med partitionens namn. Kopiera sedan filen med `adb pull`.
   - Kontrollera att filstorleken stämmer överens med resultatet från `blockdev --getsize64`.
   - Strömma inte en partition via `adb exec-out` eller `adb shell ... dd`. Då skadas säkerhetskopian utan att du får någon varning.

3. **Kopiera ZIP-filen med firmware till panelen.** Avbryt om kontrollsumman skiljer sig från den för kopian på datorn.

   ```bash
   adb -s $DEV shell su -c 'rm -f /data/local/tmp/update.zip /cache/recovery/block.map /cache/recovery/command'
   adb -s $DEV push <firmware.zip> /data/local/tmp/update.zip
   adb -s $DEV shell su -c 'sha256sum /data/local/tmp/update.zip'   # must match the host file
   ```

4. **Installera uppdateringen.** Kontrollera att resultatet från `head` stämmer med kommentaren innan du fortsätter.

   ```bash
   adb -s $DEV shell su -c 'uncrypt /data/local/tmp/update.zip /cache/recovery/block.map'
   adb -s $DEV shell su -c 'head -2 /cache/recovery/block.map'   # line1=/dev/block/by-name/userdata, line2=<size> 4096
   printf -- '--update_package=@/cache/recovery/block.map\n--locale=en_US\n' > rcmd
   adb -s $DEV push rcmd /sdcard/rcmd
   adb -s $DEV shell "su -c 'cp /sdcard/rcmd /cache/recovery/command && chmod 644 /cache/recovery/command && rm -f /sdcard/rcmd'"
   adb -s $DEV shell "su -c 'sync; reboot recovery'"
   ```

   Panelen startar om och visar hur långt uppdateringen har kommit. En fullständig ROM tar cirka 5 minuter och en diff cirka 13 minuter. Sedan startar panelen om automatiskt.

5. **Anslut igen och kontrollera versionen** med `getprop ro.build.display.id`.

6. **Flasha diffen om det behövs** genom att upprepa steg 3 till 5. Diffar till versioner efter 4.4.0 är experimentella.

<a id="what-changes-by-version"></a>

## Ändringar per version

”Rapporterat” betyder att panelägare har rapporterat det. Många av problemen har inte återskapats här. Ett streck betyder att modellen inte har angetts. Utgå från versionen som visas i eWeLink.

[Sonoffs ändringslogg](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) beskriver tillverkarens funktioner.

| Firmware                                                                                                                    | Modell    | Vad du kan märka                                                                                                                                                                                                                                                                                                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5.6 och senare 1.x-versioner                                                                                              | 86P       | Rapporterat: Det förinstallerade kommandoskalet har [färre kommandon](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-1518628048). Kontrollera vilka kommandon du har innan du förlitar dig på skript eller instruktioner för säkerhetskopiering. ([Om BusyBox](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel))           |
| 1.10.0 och senare                                                                                                           | 86P       | Rapporterat: [En beröring väcker skärmen](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel). Appar [tar inte emot några pekgester](https://github.com/seaky/nspanel_pro_tools_apk/issues/91#issuecomment-2143552470) när skärmen är släckt.                                                                                                          |
| Cirka 3.0.0 till 3.4 (rapporterna skiljer sig åt)                                                                           | 86P       | Rapporterat: Närhetssensorn går från att visa flera avståndsnivåer, som i 1.11.0, till att [bara visa nära/långt bort](https://github.com/seaky/nspanel_pro_tools_apk/issues/171#issuecomment-2592840352).                                                                                                                                                                                                |
| 3.5 till 3.7                                                                                                                | –         | Rapporterat: En [misslyckad uppdatering](https://github.com/seaky/nspanel_pro_roottool_apk/issues/11) slutade i en återställningsmeny som uppmanade användaren att trycka på volym- och strömknapparna.                                                                                                                                                                                                   |
| [4.0.0](https://sonoff.tech/en-us/blogs/news/nspanel-pro-v4-0-0-update-now-supports-f-droid-and-home-assistant-app-install) | –         | Installerar appar direkt, stöder F-Droid och levereras med Termux. Web Shortcut fasas ut, så en instrumentpanel kräver en installerad app.                                                                                                                                                                                                                                                                |
| Tidiga 4.x-versioner                                                                                                        | –         | Rapporterat: Med en annan hemskärmsapp [förblev Zigbee-gatewayen offline](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3693102958) tills den förinstallerade appen kördes eller [tillverkarens startskript](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3510612164) kördes som root. Panel Assistant använder det skriptet.                          |
| [4.0.7](https://forum.ewelink.cc/t/nspanel-pro-v4-0-7-optimized-version-released/205842)                                    | –         | Rapporterat: Slumpmässiga omstarter, problem med att slå på panelen, en skärmsläckare som inte fungerar när Home Assistant Companion-appen körs, en [flytande knapp](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3899818924) som inte går att dölja och ett [överlägg för pektest](https://github.com/seaky/nspanel_pro_roottool_apk/issues/16) som försvinner efter testerna. |
| 4.0.12                                                                                                                      | 86P, 120P | På 86P visar närhetssensorn åter [flera avståndsnivåer](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4114068984). Rapporterat: 120P visar fortfarande [bara nära/långt bort](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4126078182).                                                                                                                |
| [4.1.0](https://forum.ewelink.cc/t/nspanel-pro-v4-1-0-release-new-features-enhancements/206443)                             | –         | Lägger till Matter Bridge och delar Zigbee-enheter med Home Assistant via MQTT. Rapporterat: Efter en omstart av MQTT-brokern visas entiteterna utan värden tills de ändras nästa gång.                                                                                                                                                                                                                   |
| [4.2.0](https://forum.ewelink.cc/t/nspanel-pro-v4-2-0-officially-released-new-features-enhancements/206900)                 | –         | Lägger till App Switcher, val av hemskärmsapp och automatisk start. Rapporterat: Panelen låser sig eller startar om och det tar längre tid att bygga upp Zigbee-nätverket igen.                                                                                                                                                                                                                           |
| [4.3.0](https://forum.ewelink.cc/t/nspanel-pro-v4-3-0-officially-released-new-features-enhancements/207281)                 | –         | Lägger till entiteter för skärm, högtalare och ljusnivå via MQTT. Rapporterat: Det är svårt att trycka rätt och värmescheman återställs när konfigurationen ändras.                                                                                                                                                                                                                                       |
| [4.4.0](https://forum.ewelink.cc/t/nspanel-pro-v4-4-0-officially-released-new-features-enhancements/207640)                 | –         | Lägger till väckning via närhetssensorn samt inspelning med mikrofonen och uppspelning via högtalaren över MQTT. 120P rapporterar fortfarande bara nära/långt bort. Rapporterat: Värmen stängs inte av vid inställd temperatur och närhetssensorn ger ifrån sig ett tickande ljud. Ljudet kan försvinna om du stänger av pekljuden eller närhetssensorn.                                                  |
| 4.5.1 och 4.5.2                                                                                                             | 86P, 120P | Rapporterat: Panelen startar om gång på gång med cirka 10 till 60 minuters mellanrum.                                                                                                                                                                                                                                                                                                                     |
| 4.6.0                                                                                                                       | –         | Lägger till en lokal webbportal.                                                                                                                                                                                                                                                                                                                                                                          |
| 4.7.0                                                                                                                       | –         | Rapporterat: [Underenheter tappar anslutningen](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) efter uppdateringen. En omstart löste problemet för vissa enheter, men inte alla.                                                                                                                                                                                                           |
| 4.8.0                                                                                                                       | –         | Ingen återkoppling hittades. Stabiliteten är okänd.                                                                                                                                                                                                                                                                                                                                                       |

Om närhetssensorn beter sig annorlunda efter en uppdatering kör du den guidade inställningen av närhetssensorn i Panel Assistant.

För Ethernet via USB fick [en ägare](https://github.com/seaky/nspanel_pro_tools_apk/discussions/170) två adaptrar att fungera på en 120P. Firmwareversionen angavs inte. En Ugreen-adapter fungerade inte på ägarens 86P med 2.2 och 3.5.

<a id="cdn-url-scheme"></a>

## URL-format för CDN

Det här behöver du bara om du själv vill kontrollera en nedladdningsadress.

```text
Full ROM:  https://global-otadl2bsy.coolkit.cc/<channel>/rom/<INDEX>/<full-rom>
Diff:      https://global-otadl2bsy.coolkit.cc/<channel>/rom-diff/<INDEX>/<diff>
```

| Modell   | SoC      | `<channel>`          | Diffens filnamn                 |
| -------- | -------- | -------------------- | ------------------------------- |
| **86P**  | PX30     | `nspanel-pro`        | `CK_<from>_<to>-diff.zip`       |
| **120P** | rk3326-S | `nspanel-pro-ver120` | `CK_<from>_<to>V<apk>-diff.zip` |

`<INDEX>` är ett löpnummer för varje bygge och kan inte härledas från versionsnumret. Alla diffar till samma målversion har samma index.

Kontrollera en adress:

```bash
curl -sS -o /dev/null -D - -r 0-0 -L "<url>"  # 206 + Content-Range total = exists
curl -sS -r 0-3 -L "<url>" | od -An -tx1      # 50 4b 03 04 = real ZIP
```

Även om du får **403** kan versionen finnas på en annan adress.
