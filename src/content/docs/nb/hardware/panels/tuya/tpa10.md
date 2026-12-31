---
title: Tuya TPA10
description: Åpne ADB og bytt ut den gamle WebView-versjonen på Tuya TPA10, et 10,1-tommers veggpanel med Rockchip rk3566, og sjekk hva som fungerer med hver fastvareversjon.
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10,1 tommer, 1920 × 1200
support: Full
root: 'Avhenger av fastvaren. Full maskinvarekontroll ble bekreftet med root-hjelperen på 2.6.8-beta.33. Eiere melder at 3.6.023 mangler root-tilgang, og at appen kjører uten.'
webview_ships_with: 'Chromium 83 på den testede versjonen 2.6.8-beta.33, 141.0.7390.111 på 3.6.023 (ifølge en eier)'
webview_can_reach: 'Chromium 156.0.8078.47 er bekreftet på 2.6.8-beta.33 etter utskifting med root-tilgang og en oppdatering signert av samme utgiver. Ingen øvre grense er fastslått.'
released: '2023-08 (anslått)'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: 'Navnet i Tuyas katalog'
  - brand: Tuya
    name: 'Control Panel MAX'
    note: 'Navnet i butikker og i FCC-registeret'
  - brand: Tuya
    name: 'T2E'
    note: 'Modellnavnet hos grossister og på markedsplasser'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'Selges av MOES med SKU CCP-TY10. En eier oppgir at enheten i esken er en TPA10-M2E'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Sjekk fastvareversjonen på panelet før du begynner. Disse trinnene ble testet på en Android 11-enhet med [root-tilgang](/nb/hardware/guides/root-access/) og fastvare `2.6.8-beta.33`.

1. På denne versjonen kan du [åpne ADB via USB](#gaining-adb-and-root-access).
2. [Bytt ut WebView](#webview-update-this-first), nettlesermotoren som viser dashbordet. Den medfølgende versjonen er for gammel for dagens Home Assistant-dashbord.
3. [Installer panelappen](/nb/install/installing-ha-paneld/).

På fastvare `3.6.023` er WebView ny nok, og du trenger ikke root-tilgang, men panelet avviser installasjon av apper via ADB. Fra 1.1.0-rc2 [installerer Panel Assistant appen via Filer-appen på panelet](#install-on-firmware-36023) og forteller deg hva du skal trykke på.

Har du en annen versjon, bør du først lese [Fastvare og root-tilgang](#firmware-and-root-access). Versjonen kan mangle root-tilgang, som kreves for WebView-trinnene.

Har du ikke tenkt å skaffe deg root-tilgang? Sjekk [hva som fungerer uten root-tilgang](#using-panel-assistant-without-root) før du kjøper eller installerer.

TPA10 selges også som TPA10-M2 (M2A, M2E, M2U, M2X), Panel MAX og SmartOS Xinch. Panelet har FCC-ID [2A789-TPA10](https://fccid.io/2A789-TPA10) og er registrert som «Control Panel MAX». Pakkenavnene til produsentens apper begynner med `com.smartos.xinch`.

<a id="gaining-adb-and-root-access"></a>

## Få tilgang til adb og root

Disse trinnene er bekreftet på `2.6.8-beta.33`. Du trenger en datamaskin med [`adb`](/nb/hardware/tools/) og en USB-kabel. USB-C-porten kan gi panelet strøm når det er tatt av veggfestet.

**1. Slå på utvikleralternativer.** Åpne Innstillinger, velg _Om_ og trykk sju ganger på delversjonsnummeret eller versjonsnummeret.

**2. Åpne Tuyas diagnoseapp** fra utvikleralternativene (teksten er bare på kinesisk). Mens appen er åpen, fungerer ADB via USB uten panelets ADB-passord.

**3. Koble til USB og sjekk root-tilgangen.** Ikke trykk på den innfelte knappen i det lille hullet ved siden av USB-C-porten.

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

Stopp her hvis den andre kommandoen ikke viser `uid=0`.

**4. Sørg for at ADB forblir aktivert etter omstart.** Lagre skriptet nedenfor som `persist-adb.sh`.

Erstatt linjen med `PASTE` med innholdet i `~/.android/adbkey.pub` fra hver datamaskin du skal bruke, én nøkkel per linje.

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

La diagnoseappen stå åpen og kjør skriptet:

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. Koble til via Wi-Fi.** Når panelet er koblet til Wi-Fi, kjører du `adb connect <panel-ip>:5555` fra en av disse datamaskinene.

En tilbakestilling til fabrikkinnstillingene sletter dette oppsettet, så kjør skriptet på nytt etterpå.

Fremgangsmåten fra brukermiljøet for å finne passordet til «Enable ADB» [fungerte ikke](https://github.com/seaky/nspanel_pro_tools_apk/issues/123) på enheten som ble testet.

:::danger
Hvis du deaktiverer produsentens `com.smartos.xinch.*`-pakker for tidlig, kan du miste tilgangen til panelet. Gjør dette til slutt, når ADB fungerer stabilt og du har en erstatning for de fysiske knappene. Panelappen har handlingene **Tilbake** og **Dashbord**, samt entiteter for knappebelysningen og LED-lyset.
:::

Hvis ADB fortsatt fungerer, kan du [aktivere en deaktivert pakke igjen](/nb/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) med `pm enable`.

<a id="webview-update-this-first"></a>

## WebView – oppdater denne først

Den medfølgende WebView på `2.6.8-beta.33` er **Chrome 83**. Disse trinnene erstatter den med **LineageOS System WebView 150** og krever root-tilgang. Ingen har bekreftet at det er mulig å bytte uten root-tilgang, og Panel Assistant kan ikke gjøre dette første byttet for deg. På fastvare `3.6.023` er trinnene unødvendige. Eiere melder at den leveres med WebView 141.

En vanlig `adb install -r` mislykkes første gang med `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. En versjon av `com.google.android.webview` lar seg installere, men blir aldri valgt.

[Ta en sikkerhetskopi av fastvaren](/nb/hardware/guides/firmware-backup-and-restore/) før du begynner.

**1. Last ned WebView** til datamaskinen:

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. Koble til og sjekk root-tilgangen.** La dette terminalvinduet stå åpent gjennom alle trinnene.

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. Slå av verity** én gang hvis systemet på panelet aldri har blitt endret.

Koble til USB-kabelen først. `adb root` er mer pålitelig via USB enn via nettverket. Kommandoen nedenfor starter panelet på nytt, så gjenta trinn 2 etterpå.

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. Kopier den nye WebView-versjonen til panelet og sikkerhetskopier de gamle filene.** Ikke fortsett før begge sikkerhetskopiene er opprettet.

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. Bytt ut WebView-filen.**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. Fjern oppføringen for den gamle WebView-versjonen fra `packages.xml`.** Ikke rediger filen manuelt, og stopp hvis skriptet melder om en feil.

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

**7. Legg filen tilbake og start panelet på nytt.**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. Sjekk nettlesermotoren.** Åpne en nettside som viser nettleserens brukeragent på panelet, og se etter `Chrome/150.0.7871.63`.

WebView-innstillingene i Android kan fortsatt vise `83.0.4103.120` selv om utskiftingen var vellykket.

**Hvis noe går galt**, kopierer du sikkerhetskopiene fra trinn 4 tilbake til de opprinnelige plasseringene og starter panelet på nytt:

- `/data/local/tmp/webview.bak` til `/product/app/webview/webview.apk`
- `/data/local/tmp/packages.xml.bak` til `/data/system/packages.xml`

Bruk de samme kommandoene for `mount`, `chown`, `chmod` og `restorecon` som i trinn 5 og 7. Hvis panelet ikke svarer, kan du se [Få liv i et panel som har låst seg](/nb/hardware/guides/rescue-a-stuck-panel/).

Nyere LineageOS-versjoner kan installeres med `adb install -r`. Oppdateringen til **156.0.8078.47** fungerte på den testede fastvareversjonen. [Cromite 147](/nb/hardware/tools/) er et alternativ, men da må du trykke for å starte kamerastrømmene.

Når flere kamerakort viser direktesendinger i 720p, kan bilder falle ut. Bruk strømmer med lavere oppløsning eller færre kort med automatisk avspilling.

<a id="firmware-and-root-access"></a>

## Fastvare og root-tilgang

Det ble ikke funnet noen versjonsmerknader fra produsenten for fastvaren til dette panelet. Med unntak av `2.6.8-beta.33` bygger tabellen på opplysninger fra eiere.

| Fastvare        | Root-tilgang og WebView                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2.6.8-beta.33` | Testet. `userdebug`-versjon med `su` i kommandoskallet.                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `2.8.0beta9`    | [Én eier](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861) bruker denne versjonen på et panel med root-tilgang. [En annen](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352) beskriver en `userdebug`-fastvare for TPA10 som har `su`, men som hindrer apper i å bruke den.                                                                                                                                              |
| `2.9.604`       | [Oppdateringen fra produsenten](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222) fjernet `su`, deaktiverte `adb root` og gjenopprettet den eldre WebView-versjonen som fulgte med panelet. Resultatene med Magisk varierer. [Root-tilgangen ble gjenopprettet](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346), [men gikk tapt ved andre oppstart](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250). |
| `3.0.605`       | [En eier av TPA10-M3](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355) oppgir at `su` mangler, at `adb disable-verity` ble avvist, og at WebView-signaturene ikke samsvarte.                                                                                                                                                                                                                                                                                              |
| Andre `3.x`     | [En eier av TPA10-M2A](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464) oppgir at ADB-passordet fungerte, men ikke ga root-tilgang.                                                                                                                                                                                                                                                                                                                                       |
| `3.6.023`       | [To TPA10-M2E-eiere](https://github.com/panel-assistant/android/issues/249) melder at root-tilgang mangler, at WebView-versjonen er 141.0.7390.111, og at ADB-installasjoner mislykkes med `SHELL Not Allowed`. Appen [kan installeres fra Filer-appen](#install-on-firmware-36023).                                                                                                                                                                                                                        |

Hvis du er avhengig av root-tilgang eller en annen WebView-versjon enn den medfølgende, skal du [hoppe over oppdateringen fra produsenten](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540) med mindre du kan bekrefte at du beholder dem.

Les [merknadene om sikkerhetskopiering og gjenoppretting av TPA10](/nb/hardware/guides/firmware-backup-and-restore/#per-panel-notes) før du bytter fastvare. Slett aldri `vendor_storage`, og bland aldri filer for `boot`, `dtbo` og `vbmeta` fra ulike maskinvareversjoner, som M2E og M3.

En leverandør oppgir at TPA10-M2E og TPA10-M2U er [kompatible med porttelefonanlegg](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007). En eier oppgir at videoporttelefonen som fulgte med panelet, [slutter å fungere etter bytte av fastvare eller tilbakestilling](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695).

<a id="install-on-firmware-36023"></a>

### Installer på fastvare 3.6.023

Denne fastvaren avviser all installasjon av apper via ADB med feilmeldingen `SHELL Not Allowed`. Panelets egen Filer-app kan likevel installere apper uten root-tilgang. spsneo fant denne metoden, og Jonnyboyraver brukte den til å installere Panel Assistant 1.0.11, begge på hver sin TPA10-M2E ([android #249](https://github.com/panel-assistant/android/issues/249)). Vi har ikke testet metoden selv.

[Veiledningen til spsneo](https://diy.spsneo.com/tpa10-home-assistant/) viser hvordan du aktiverer ADB på denne fastvaren, og oppgir passordet. Fra 1.1.0-rc2 [installerer du som vanlig](/nb/install/installing-ha-paneld/) når ADB er aktivert, og følger instruksjonene i meldingen om Filer-appen.

Hvis du bruker en tidligere versjon, eller hvis Panel Assistant ikke kan åpne Filer-appen, må du installere manuelt. Du trenger en datamaskin med [`adb`](/nb/hardware/tools/) og en USB-kabel.

1. Last ned panelappens `.apk` fra [den nyeste utgivelsen](https://github.com/panel-assistant/android/releases/latest) og gi filen navnet `panel-assistant.apk`.
2. Vekk panelet, kopier filen til det, gi Filer-appen tillatelse til å installere apper og åpne Filer-appen:

   ```bash
   adb push panel-assistant.apk /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES allow
   adb shell am start -n com.android.documentsui/.files.FilesActivity
   ```

3. Trykk på **☰**, **TPA10**, **Download**, filen, **Installer** og til slutt **Åpne** på panelet. Ikke bruk snarveien **Downloads**. Det skjer ingenting når du trykker på filen der. Hvis **TPA10** mangler, trykker du på **⋮** og deretter **Vis intern lagring**.
4. Gi appen tillatelsene den trenger, blant annet til å installere egne oppdateringer:

   ```bash
   adb shell appops set io.panelassistant.android WRITE_SETTINGS allow
   adb shell appops set io.panelassistant.android REQUEST_INSTALL_PACKAGES allow
   adb shell cmd deviceidle whitelist +io.panelassistant.android
   adb shell pm grant io.panelassistant.android android.permission.CAMERA
   ```

5. Gi appen tillatelsen **Vis over andre apper** i Android-innstillingene på panelet, slik at skjermen kan bli helt svart. Aktiver appens tilgjengelighetstjeneste for sideknappene.
6. Rydd opp ved å slette kopien og trekke tilbake tillatelsen til Filer-appen. Vi har lagt til dette trinnet selv. Det kommer ikke fra eiernes rapporter:

   ```bash
   adb shell rm /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES default
   ```

7. [Legg til panelet](/nb/install/installing-ha-paneld/#over-the-network) i Home Assistant.

Deretter bør ett trykk på panelet være nok til å oppdatere appen. Ingen har ennå rapportert om en oppdatering på denne fastvaren, så [fortell oss gjerne hvordan det går](https://github.com/panel-assistant/android/issues/249).

Jonnyboyraver melder at det fungerer å slå skjermen av og på og justere lysstyrken. De fire sideknappene, nærhetsregistrering, lysmåling og øyeblikksbilder fra kameraet fungerer også. Appen kan ikke styre LED-en eller bakgrunnsbelysningen på knappene på denne fastvaren. Tuyas fastvare endrer fortsatt lysstyrken og volumet når du trykker på en sideknapp. Dashbordet kom tilbake av seg selv etter at strømmen hadde vært helt frakoblet.

<a id="using-panel-assistant-without-root"></a>

### Bruke Panel Assistant uten root-tilgang

Fastvaren må tillate installasjon av apper eller la Filer-appen installere dem, slik som på [`3.6.023`](#install-on-firmware-36023).

**Dashbordet:** Den medfølgende WebView på `2.6.8-beta.33` er [for gammel for et moderne dashbord](/nb/hardware/guides/home-assistant-frontend-floor/), og ingen har bekreftet at den kan byttes ut uten root-tilgang. Eiere melder at versjonen på `3.6.023` er ny nok. Tabellen dekker resten. Nyere versjoner har kanskje ikke alle sensorene eller tillatelsene nedenfor.

| Funksjon                                                            | Uten root-tilgang                                                                             |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Nærhet og omgivelseslys                                             | Fungerer                                                                                      |
| Romtemperatur og luftfuktighet                                      | Fungerer fra versjon 1.1 av panelappen                                                        |
| Lysstyrke på skjermen                                               | Krever tillatelsen **Endre systeminnstillinger**                                              |
| Fire sideknapper og Tilbake                                         | Krever at tilgjengelighet er slått på                                                         |
| Kamera og mikrofoner                                                | Krever Android-tillatelser                                                                    |
| Slå skjermen helt av                                                | Krever **Vis over andre apper** (ifølge en eier med `3.6.023`), ellers dempes bare lysstyrken |
| RGB-LED og knappebelysning                                          | Krever root-hjelperen                                                                         |
| Hendelse fra den oransje bryteren (`KEYCODE_MUTE`) i Home Assistant | Krever root-hjelperen                                                                         |

Root-hjelperen er [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md), en liten tjeneste som kjører som root.

<a id="hardware"></a>

## Maskinvare

| Del                         | Detaljer                                                                                                                                                                                                                         |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Prosessor                   | Rockchip **rk3566**, 32-bits apper (`armeabi-v7a`)                                                                                                                                                                               |
| Skjerm                      | 10,1 tommer, **1920×1200** i liggende format, 56 Hz. Skjermtettheten i Android er **240 dpi**. 212 anbefales                                                                                                                     |
| Lyd                         | **Mikrofoner** og **høyttaler**. Fungerer med [stemmeassistenten](/nb/manage/voice-assistant/) på nært hold. Det er ikke bekreftet at mikrofonene fanger opp tale på avstand eller mens musikk spilles                           |
| Trådløs kommunikasjon       | Wi-Fi, Bluetooth og BLE. **Ingen NFC, IR eller mobilnett.** En eier oppgir at [MOES TPA10-M2E har Zigbee](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695). Panel Assistant bruker ikke Zigbee |
| Kablet nettverk             | Ethernet med PoE via produsentens `com.smartos.xinch.platform.ethernet`                                                                                                                                                          |
| Nærhet                      | Evisionics **VI5300** med flytidsmåling                                                                                                                                                                                          |
| Temperatur og luftfuktighet | **CHT8305**                                                                                                                                                                                                                      |
| Omgivelseslys               | **CG5256**                                                                                                                                                                                                                       |
| Kamera                      | GalaxyCore **GC05A2 / GC5035**, 2592×1944, uten blits eller autofokus. Maskinvarekoder for H.264, ingen maskinvarekoder for HEVC                                                                                                 |
| Lansert                     | Rundt august 2023 (anslag), basert på [godkjenningen for FCC-ID 2A789-TPA10](https://fccid.io/2A789-TPA10)                                                                                                                       |

## LED

RGB-LED-en på forsiden finner du under `/sys/class/leds/avs-pwm-led/`. Skriv til den med `avsux_animation`. Hvis du skriver `custom_animation` til `avsux_select`, kan **panelet starte på nytt**.

<a id="sensors"></a>

## Sensorer

For å kompensere for varmen fra selve panelet justerer du **Korrigering av romtemperatur** under Konfigurer, Sensorer i avansert visning.

Kjør det veiledede oppsettet på panelet for å konfigurere nærhetssensoren.

<a id="buttons"></a>

## Knapper

- **Fire sideknapper:** Sender `F1` til `F4`.
- **Oransje knapp:** En bryter som fysisk kobler ut mikrofonene.
- **Knapp i det lille hullet:** Ikke trykk på den. Funksjonen er ikke bekreftet, så ikke stol på at du kan bruke den til å gjenopprette panelet.

<a id="camera"></a>

## Kamera

Kameraet er **slått av som standard**. Slå på **Kamera** på kamerakortet under Konfigurer. Kameraet starter med 720p, 15 bilder/s og 2000 kbps.

Strømmen bruker H.264 og er tilgjengelig på `rtsp://<panel>:8554/live`, med lyd fra rommet hvis mikrofonen er tilgjengelig og appen har tillatelse til å bruke den.

Et rødt lys blinker øverst på skjermen når kameraet åpnes. Etter hvert blinker lyset bare omtrent én gang i minuttet, så selv om du ikke ser noe lys, kan kameraet fortsatt være i bruk.

Når skjermen er av, lyser RGB-LED-en rødt i stedet. Kameraet stopper hvis LED-en ikke kan lyse.

Ikke vis kameraet på dette panelets eget dashbord.
