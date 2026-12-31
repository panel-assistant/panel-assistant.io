---
title: Tuya TPA10
description: Schakel ADB in en vervang de oude WebView op de Tuya TPA10, een 10,1-inch wandpaneel met een Rockchip rk3566. Bekijk wat er per firmwareversie werkt.
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10,1 inch, 1920 × 1200
support: Volledig
root: 'Afhankelijk van de firmware. Volledige hardwarebesturing is geverifieerd met de roothelper op 2.6.8-beta.33. Eigenaren melden dat 3.6.023 geen roottoegang biedt en dat de app zonder root werkt.'
webview_ships_with: 'Chromium 83 op de geteste build 2.6.8-beta.33; 141.0.7390.111 op 3.6.023 (volgens een eigenaar)'
webview_can_reach: 'Chromium 156.0.8078.47 geverifieerd op 2.6.8-beta.33 na vervanging met root en een update van dezelfde ondertekenaar. De bovengrens is nog niet vastgesteld.'
released: '2023-08 (geschat)'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: 'Naam in de Tuya-catalogus'
  - brand: Tuya
    name: 'Control Panel MAX'
    note: 'Naam in winkels en FCC-vermelding'
  - brand: Tuya
    name: 'T2E'
    note: 'Modelnaam bij groothandels en op online marktplaatsen'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'Verkoopnaam bij MOES, SKU CCP-TY10. Volgens een eigenaar zit er een TPA10-M2E in de verpakking.'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Controleer de firmwareversie van het paneel voordat je begint. Deze stappen zijn getest op een [geroot](/nl/hardware/guides/root-access/) Android 11-paneel met `2.6.8-beta.33`.

1. [Schakel op die build ADB via USB in](#gaining-adb-and-root-access).
2. [Vervang de WebView](#webview-update-this-first), de browserengine die je dashboard weergeeft. De standaardversie is te oud voor een actueel Home Assistant-dashboard.
3. [Installeer de paneelapp](/nl/install/installing-ha-paneld/).

Op firmware `3.6.023` is de WebView nieuw genoeg en heb je geen roottoegang nodig, maar het paneel weigert apps via ADB te installeren. Vanaf 1.1.0-rc2 [installeert Panel Assistant de app via de app Bestanden op het paneel](#install-on-firmware-36023) en geeft het aan waarop je moet tikken.

Lees bij andere builds eerst [Firmware en roottoegang](#firmware-and-root-access). Mogelijk ontbreekt de roottoegang die nodig is voor de WebView-stappen.

Wil je het paneel niet rooten? Bekijk dan vóór aankoop of installatie [wat er zonder root werkt](#using-panel-assistant-without-root).

De TPA10 wordt ook verkocht als TPA10-M2 (M2A, M2E, M2U, M2X), Panel MAX en SmartOS Xinch. De FCC-ID is [2A789-TPA10](https://fccid.io/2A789-TPA10), geregistreerd onder de naam "Control Panel MAX". De pakketnamen van de apps van de fabrikant beginnen met `com.smartos.xinch`.

<a id="gaining-adb-and-root-access"></a>

## adb- en roottoegang verkrijgen

Deze stappen zijn geverifieerd op `2.6.8-beta.33`. Je hebt een computer met [`adb`](/nl/hardware/tools/) en een USB-kabel nodig. Via de USB-C-poort kun je het paneel van stroom voorzien als het van de wandplaat is gehaald.

**1. Schakel Ontwikkelaarsopties in.** Open Instellingen, ga naar _Over_ en tik zeven keer op het build- of versienummer.

**2. Open de diagnoseapp van Tuya** via Ontwikkelaarsopties (de tekst is alleen in het Chinees). Zolang de app open is, werkt ADB via USB zonder het ADB-wachtwoord van het paneel.

**3. Sluit de USB-kabel aan en controleer de roottoegang.** Druk niet op de verzonken knop in het gaatje naast de USB-C-poort.

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

Stop hier als de tweede opdracht geen `uid=0` toont.

**4. Zorg dat ADB na een herstart ingeschakeld blijft.** Sla het onderstaande script op als `persist-adb.sh`.

Vervang de regel met `PASTE` door de inhoud van `~/.android/adbkey.pub` van elke computer die je gaat gebruiken, met één sleutel per regel.

```bash
settings put global adb_enabled 1                   # USB debugging
settings put global development_settings_enabled 1  # keep Developer options visible
setprop persist.adb.tcp.port 5555                   # network adb on :5555

mkdir -p /data/misc/adb
cat >> /data/misc/adb/adb_keys <<'KEYS'
PASTE-EACH-adbkey.pub-LINE-HERE
KEYS
chmod 640 /data/misc/adb/adb_keys
chown system:shell /data/misc/adb/adb_keys 2>/dev/null
restorecon /data/misc/adb/adb_keys 2>/dev/null

setprop ctl.restart adbd                            # apply now
echo "adb persisted: adb_enabled=$(settings get global adb_enabled) tcp=$(getprop persist.adb.tcp.port)"
```

Houd de diagnoseapp open en voer het script uit:

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. Maak verbinding via wifi.** Verbind het paneel met wifi en voer op een van die computers `adb connect <panel-ip>:5555` uit.

Bij een fabrieksreset worden deze instellingen gewist. Voer het script daarna opnieuw uit.

De methode van de community om het wachtwoord voor "Enable ADB" te bepalen [werkte niet](https://github.com/seaky/nspanel_pro_tools_apk/issues/123) op het geteste exemplaar.

:::danger
Als je de pakketten `com.smartos.xinch.*` van de fabrikant te vroeg uitschakelt, kun je de toegang tot het paneel verliezen. Doe dit als laatste, zodra ADB betrouwbaar werkt en je een vervanging voor de hardwareknoppen hebt. De paneelapp biedt de acties **Terug** en **Dashboard** en entiteiten voor de knopverlichting en de led.
:::

Als ADB nog werkt, kun je met `pm enable` [een uitgeschakeld pakket weer inschakelen](/nl/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="webview-update-this-first"></a>

## WebView: werk deze eerst bij

De standaard-WebView op `2.6.8-beta.33` is **Chrome 83**. Met deze stappen vervang je die door **LineageOS System WebView 150**. Hiervoor heb je roottoegang nodig. Vervanging zonder roottoegang is niet geverifieerd en Panel Assistant kan deze eerste vervanging niet voor je uitvoeren. Op firmware `3.6.023` zijn deze stappen niet nodig. Volgens eigenaren wordt die geleverd met WebView 141.

Een gewone `adb install -r` mislukt de eerste keer met `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. Een build van `com.google.android.webview` wordt wel geïnstalleerd, maar nooit geselecteerd.

[Maak een back-up van de firmware](/nl/hardware/guides/firmware-backup-and-restore/) voordat je begint.

**1. Download de WebView** naar je computer:

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. Maak verbinding en controleer de roottoegang.** Houd dit terminalvenster tijdens alle stappen open.

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. Schakel verity uit** als het systeem van het paneel nog nooit is gewijzigd. Dit hoeft maar één keer.

Sluit eerst de USB-kabel aan. `adb root` werkt betrouwbaarder via USB dan via het netwerk. De onderstaande opdracht start het paneel opnieuw op. Herhaal daarna stap 2.

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. Kopieer de nieuwe WebView naar het paneel en maak een back-up van de oude bestanden.** Ga alleen verder als beide back-ups zijn gelukt.

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. Vervang het WebView-bestand.**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. Verwijder de vermelding van de oude WebView uit `packages.xml`.** Bewerk het bestand niet handmatig en stop als het script een fout meldt.

```bash
adb -s $IP shell "su root sh -c 'cp /data/system/packages.xml /data/local/tmp/pkgs.xml; chmod 644 /data/local/tmp/pkgs.xml'"
adb -s $IP pull /data/local/tmp/pkgs.xml packages.xml
python3 - <<'PY'
import xml.etree.ElementTree as ET
d = open('packages.xml', encoding='utf-8').read()
m = '<package name="com.android.webview"'
assert d.count(m) == 1, 'expected exactly one com.android.webview package'
s  = d.find(m); ls = d.rfind('\n', 0, s) + 1                      # start of that line
e  = d.find('</package>', s) + len('</package>'); le = d.find('\n', e) + 1  # end of its closing line
new = d[:ls] + d[le:]
ET.fromstring(new)                                                # abort if the result isn't valid XML
open('packages.xml', 'w', encoding='utf-8').write(new)
print('removed com.android.webview; XML still valid')
PY
```

**7. Zet het bestand terug en start het paneel opnieuw op.**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. Controleer de browserengine.** Open op het paneel een willekeurige pagina die je user-agent toont en zoek naar `Chrome/150.0.7871.63`.

De WebView-instellingen van Android kunnen na een geslaagde vervanging nog steeds `83.0.4103.120` tonen.

**Als er iets misgaat**, kopieer dan de back-ups uit stap 4 terug naar hun oorspronkelijke locaties en start het paneel opnieuw op:

- `/data/local/tmp/webview.bak` naar `/product/app/webview/webview.apk`
- `/data/local/tmp/packages.xml.bak` naar `/data/system/packages.xml`

Gebruik dezelfde opdrachten `mount`, `chown`, `chmod` en `restorecon` als in stap 5 en 7. Reageert het paneel niet? Zie [Een vastgelopen paneel herstellen](/nl/hardware/guides/rescue-a-stuck-panel/).

Latere LineageOS-versies kun je installeren met `adb install -r`. De update naar **156.0.8078.47** werkte op de geteste build. [Cromite 147](/nl/hardware/tools/) is een alternatief, maar dan moet je tikken om camerastreams te starten.

Bij meerdere livecamerakaarten op 720p kunnen er frames wegvallen. Gebruik streams met een lagere resolutie of minder kaarten die automatisch afspelen.

<a id="firmware-and-root-access"></a>

## Firmware en roottoegang

Er zijn geen toelichtingen van de fabrikant bij de firmwareversies voor dit paneel gevonden. De gegevens in deze tabel zijn afkomstig van eigenaren, behalve die voor `2.6.8-beta.33`.

| Firmware              | Roottoegang en WebView                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2.6.8-beta.33`       | Getest. `userdebug`-build met `su` in de shell.                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `2.8.0beta9`          | [Een eigenaar](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861) gebruikt deze versie op een geroot paneel. [Een andere eigenaar](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352) beschrijft `userdebug`-firmware voor de TPA10 waarin `su` aanwezig is, maar apps het niet mogen gebruiken.                                                                                                             |
| `2.9.604`             | [De update van de fabrikant](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222) verwijderde `su`, schakelde `adb root` uit en zette de oudere standaard-WebView terug. De resultaten met Magisk wisselen. [Roottoegang hersteld](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346), [roottoegang verloren bij de tweede keer opstarten](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250). |
| `3.0.605`             | [Een eigenaar van een TPA10-M3](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355) meldt dat `su` ontbreekt, `adb disable-verity` wordt geweigerd en de WebView-handtekeningen niet overeenkomen.                                                                                                                                                                                                                                                            |
| Overige `3.x`-versies | [Een eigenaar van een TPA10-M2A](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464) meldt dat het ADB-wachtwoord werkte, maar geen roottoegang gaf.                                                                                                                                                                                                                                                                                                          |
| `3.6.023`             | [Twee TPA10-M2E-eigenaren](https://github.com/panel-assistant/android/issues/249) melden dat roottoegang ontbreekt, dat WebView 141.0.7390.111 aanwezig is en dat ADB-installaties mislukken met de foutmelding `SHELL Not Allowed`. De app [kan via de app Bestanden worden geïnstalleerd](#install-on-firmware-36023).                                                                                                                                                                     |

Ben je afhankelijk van roottoegang of een vervangende WebView? [Sla de update van de fabrikant dan over](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540), tenzij je kunt bevestigen dat deze behouden blijven.

Lees voordat je de firmware wijzigt de [aanwijzingen voor back-up en herstel van de TPA10](/nl/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Wis nooit `vendor_storage` en combineer nooit `boot`-, `dtbo`- en `vbmeta`-bestanden van verschillende hardwareversies, zoals M2E en M3.

Volgens een leverancier zijn de TPA10-M2E en TPA10-M2U [compatibel met intercomsystemen in gebouwen](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007). Een eigenaar meldt dat de meegeleverde video-intercom [na een firmwarewijziging of reset niet meer werkt](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695).

<a id="install-on-firmware-36023"></a>

### Installeren op firmware 3.6.023

Deze firmware weigert elke app-installatie via ADB met de foutmelding `SHELL Not Allowed`. Via de ingebouwde app Bestanden kun je wel apps installeren zonder roottoegang. spsneo ontdekte deze methode en Jonnyboyraver installeerde er Panel Assistant 1.0.11 mee, elk op hun eigen TPA10-M2E ([android #249](https://github.com/panel-assistant/android/issues/249)). We hebben dit zelf niet getest.

[De handleiding van spsneo](https://diy.spsneo.com/tpa10-home-assistant/) laat zien hoe je ADB op deze firmware inschakelt en vermeldt ook het wachtwoord. Vanaf 1.1.0-rc2 [installeer je de app zoals gebruikelijk](/nl/install/installing-ha-paneld/) zodra ADB is ingeschakeld. Volg de aanwijzingen in de melding over de app Bestanden.

Gebruik je een eerdere versie of kan Panel Assistant de app Bestanden niet openen, installeer de app dan handmatig. Je hebt een computer met [`adb`](/nl/hardware/tools/) en een USB-kabel nodig.

1. Download het `.apk`-bestand van de paneelapp uit de [nieuwste release](https://github.com/panel-assistant/android/releases/latest) en hernoem het naar `panel-assistant.apk`.
2. Haal het paneel uit de slaapstand, kopieer het bestand ernaartoe, geef de app Bestanden toestemming om apps te installeren en open die app:

   ```bash
   adb push panel-assistant.apk /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES allow
   adb shell am start -n com.android.documentsui/.files.FilesActivity
   ```

3. Tik op het paneel achtereenvolgens op **☰**, **TPA10**, **Download**, het bestand, **Installeren** en **Openen**. Gebruik de snelkoppeling **Downloads** niet. Als je daar op het bestand tikt, gebeurt er niets. Ontbreekt **TPA10**? Tik dan op **⋮** en vervolgens op **Interne opslag tonen**.
4. Geef de app de benodigde rechten, waaronder toestemming om eigen updates te installeren:

   ```bash
   adb shell appops set io.panelassistant.android WRITE_SETTINGS allow
   adb shell appops set io.panelassistant.android REQUEST_INSTALL_PACKAGES allow
   adb shell cmd deviceidle whitelist +io.panelassistant.android
   adb shell pm grant io.panelassistant.android android.permission.CAMERA
   ```

5. Geef de app in de Android-instellingen van het paneel toestemming voor **Weergeven over andere apps**, zodat het scherm helemaal zwart kan worden. Schakel de toegankelijkheidsservice van de app in voor de zijknoppen.
6. Verwijder de kopie en trek de installatietoestemming van de app Bestanden weer in om alles op te ruimen. Deze stap hebben we zelf toegevoegd en komt niet uit de meldingen van eigenaren:

   ```bash
   adb shell rm /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES default
   ```

7. [Voeg het paneel toe](/nl/install/installing-ha-paneld/#over-the-network) in Home Assistant.

Voor updates zou je daarna maar één keer op het paneel hoeven te tikken. Nog niemand heeft een update op deze firmware gemeld. [Laat ons weten hoe die van jou verloopt](https://github.com/panel-assistant/android/issues/249).

Volgens Jonnyboyraver werken het in- en uitschakelen van het scherm, de helderheidsregeling, de vier zijknoppen, de nabijheidssensor, de lichtmeting en camerafoto's. De app kan op deze firmware de led en de knopverlichting niet bedienen. De firmware van Tuya wijzigt ook nog steeds de helderheid en het volume als je op een zijknop drukt. Nadat de stroom volledig was uitgeschakeld, verscheen het dashboard vanzelf weer bij het inschakelen.

<a id="using-panel-assistant-without-root"></a>

### Panel Assistant gebruiken zonder root

De firmware moet de installatie van apps toestaan of dit via de app Bestanden mogelijk maken, zoals op [`3.6.023`](#install-on-firmware-36023).

**Het dashboard:** de standaard-WebView op `2.6.8-beta.33` is [te oud voor een modern dashboard](/nl/hardware/guides/home-assistant-frontend-floor/) en vervanging zonder roottoegang is niet geverifieerd. Volgens eigenaren is de WebView op `3.6.023` nieuw genoeg. De tabel behandelt de overige functies. Nieuwere builds bieden mogelijk niet alle onderstaande sensoren of rechten.

| Functie                                                                 | Zonder root                                                                                                |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Nabijheid en omgevingslicht                                             | Werkt                                                                                                      |
| Kamertemperatuur en luchtvochtigheid                                    | Werkt vanaf versie 1.1 van de paneelapp                                                                    |
| Schermhelderheid                                                        | Vereist het recht **Systeeminstellingen wijzigen**                                                         |
| Vier zijknoppen en Terug                                                | Vereisen dat Toegankelijkheid is ingeschakeld                                                              |
| Camera en microfoons                                                    | Vereisen Android-rechten                                                                                   |
| Het scherm volledig uitschakelen                                        | Vereist **Weergeven over andere apps** (volgens een eigenaar met `3.6.023`); anders dimt het scherm alleen |
| RGB-led en knopverlichting                                              | Vereisen de root-helper                                                                                    |
| Gebeurtenis van de oranje schakelaar (`KEYCODE_MUTE`) in Home Assistant | Vereist de root-helper                                                                                     |

De root-helper is [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md), een kleine service die als root draait.

## Hardware

| Onderdeel                       | Details                                                                                                                                                                                                                             |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Processor                       | Rockchip **rk3566**, 32-bits apps (`armeabi-v7a`)                                                                                                                                                                                   |
| Scherm                          | 10,1 inch, **1920×1200** liggend, 56 Hz. De schermdichtheid in Android is **240 dpi**. De aanbevolen waarde is 212                                                                                                                  |
| Audio                           | **Microfoons** en **luidspreker**. Werkt van dichtbij met de [spraakassistent](/nl/manage/voice-assistant/). Spraakopname op afstand en luisteren terwijl er muziek speelt zijn niet geverifieerd                                   |
| Draadloze verbindingen          | Wifi, Bluetooth en BLE. **Geen NFC, IR of mobiel netwerk.** Een eigenaar meldt [Zigbee op een MOES TPA10-M2E](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695). Panel Assistant gebruikt dit niet |
| Bekabeld netwerk                | Ethernet met PoE via `com.smartos.xinch.platform.ethernet` van de fabrikant                                                                                                                                                         |
| Nabijheid                       | Evisionics **VI5300**, time-of-flight                                                                                                                                                                                               |
| Temperatuur en luchtvochtigheid | **CHT8305**                                                                                                                                                                                                                         |
| Omgevingslicht                  | **CG5256**                                                                                                                                                                                                                          |
| Camera                          | GalaxyCore **GC05A2 / GC5035**, 2592×1944, geen flitser of autofocus. Hardware-encoder voor H.264, geen hardware-encoder voor HEVC                                                                                                  |
| Uitgebracht                     | Rond augustus 2023 (geschat), op basis van de [toekenning van FCC-ID 2A789-TPA10](https://fccid.io/2A789-TPA10)                                                                                                                     |

## LED

De RGB-led aan de voorkant is bereikbaar via `/sys/class/leds/avs-pwm-led/`. Gebruik `avsux_animation` om naar de led te schrijven. Als je `custom_animation` naar `avsux_select` schrijft, kan **het paneel opnieuw opstarten**.

<a id="sensors"></a>

## Sensoren

Stel **Correctie kamertemperatuur** in om de eigen warmte van het paneel te compenseren. Je vindt deze instelling onder Configureren, Sensoren, in de weergave Geavanceerd.

Volg de stappen op het paneel om de nabijheidssensor in te stellen.

<a id="buttons"></a>

## Knoppen

- **Vier zijknoppen:** sturen `F1` tot en met `F4`.
- **Oranje knop:** een schakelaar die de microfoons fysiek dempt.
- **Verzonken knop in het gaatje:** druk er niet op. De functie is niet bevestigd. Vertrouw er dus niet op om het paneel te herstellen.

## Camera

De camera staat **standaard uit**. Schakel **Camera** in op de camerakaart onder Configureren. De camera start met 720p, 15 fps en 2000 kbps.

De H.264-stream is beschikbaar op `rtsp://<panel>:8554/live`, met geluid uit de ruimte als de microfoon beschikbaar is en je toestemming hebt gegeven voor het gebruik ervan.

Boven aan het scherm knippert een rood lampje zodra de camera wordt geopend. Het knipperen vertraagt tot ongeveer één keer per minuut. Als je geen lampje ziet, betekent dat dus niet dat de camera uitstaat.

Als het scherm uitstaat, brandt in plaats daarvan de RGB-led rood. De camera stopt als de led niet kan oplichten.

Toon de camera van dit paneel niet op het eigen dashboard.
