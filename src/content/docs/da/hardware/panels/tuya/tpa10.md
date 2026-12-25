---
title: Tuya TPA10
description: Åbn ADB, udskift den gamle WebView på Tuya TPA10, et vægpanel på 10,1 tommer med Rockchip rk3566, og se, hvad der virker med hver firmwareversion.
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10,1 tommer, 1920 × 1200
support: Fuld
root: 'Afhænger af firmwaren. Fuld kontrol over hardwaren er bekræftet med root-hjælpetjenesten på 2.6.8-beta.33.'
webview_ships_with: 'Chromium 83 på den testede version 2.6.8-beta.33'
webview_can_reach: 'Chromium 156.0.8078.47 er bekræftet på 2.6.8-beta.33 efter udskiftning med root-adgang og en opdatering med samme underskriver. Den øvre grænse er ikke fastlagt.'
released: '2023-08 (est.)'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: 'Navnet i Tuyas katalog'
  - brand: Tuya
    name: 'Control Panel MAX'
    note: 'Navnet i butikker og i FCC-registret'
  - brand: Tuya
    name: 'T2E'
    note: 'Modelnavnet hos grossister og på markedspladser'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'Sælges af MOES med varenummer CCP-TY10. En ejer oplyser, at enheden i pakken er en TPA10-M2E'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Tjek panelets firmwareversion, før du går i gang. Disse trin er testet på en Android 11-enhed med [root-adgang](/da/hardware/guides/root-access/) og `2.6.8-beta.33`.

1. På denne version skal du [åbne ADB via USB](#gaining-adb-and-root-access).
2. [Udskift WebView](#webview-update-this-first), den browsermotor, der viser dit dashboard. Den medfølgende version er for gammel til et aktuelt Home Assistant-dashboard.
3. [Installer panelappen](/da/install/installing-ha-paneld/).

Har du en anden version, skal du først læse [Firmware og root-adgang](#firmware-and-root-access). Nyere versioner giver muligvis ikke root-adgang, som er nødvendig for at udskifte WebView.

Har du ikke planer om at skaffe root-adgang? Se [hvad der virker uden root](#using-panel-assistant-without-root), før du køber eller installerer.

TPA10 sælges også som TPA10-M2 (M2A, M2E, M2U, M2X), Panel MAX og SmartOS Xinch. Panelets FCC ID er [2A789-TPA10](https://fccid.io/2A789-TPA10), registreret som "Control Panel MAX". Pakkenavnene på producentens apps begynder med `com.smartos.xinch`.

<a id="gaining-adb-and-root-access"></a>

## Sådan får du adgang til adb og root

Disse trin er bekræftet på `2.6.8-beta.33`. Du skal bruge en computer med [`adb`](/da/hardware/tools/) og et USB-kabel. USB-C-porten kan forsyne panelet med strøm, mens det er taget af bagpladen på væggen.

**1. Slå udviklerindstillinger til.** Åbn Indstillinger, vælg _Om_, og tryk syv gange på build- eller versionsnummeret.

**2. Åbn Tuyas diagnosticeringsapp** fra udviklerindstillingerne (teksten er kun på kinesisk). Mens appen er åben, virker ADB via USB uden panelets ADB-adgangskode.

**3. Tilslut USB-kablet, og tjek root-adgangen.** Tryk ikke på den forsænkede knap i det lille hul ved siden af USB-C-porten.

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

Stop her, hvis den anden kommando ikke viser `uid=0`.

**4. Sørg for, at ADB forbliver slået til efter en genstart.** Gem scriptet nedenfor som `persist-adb.sh`.

Erstat linjen med `PASTE` med indholdet af `~/.android/adbkey.pub` fra hver computer, du vil bruge, med én nøgle pr. linje.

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

Hold diagnosticeringsappen åben, og kør scriptet:

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. Opret forbindelse via Wi-Fi.** Når panelet er på Wi-Fi, skal du køre `adb connect <panel-ip>:5555` fra en af disse computere.

En nulstilling til fabriksindstillingerne sletter denne opsætning, så kør scriptet igen bagefter.

Fællesskabets metode til at finde adgangskoden til "Aktivér ADB" [virkede ikke](https://github.com/seaky/nspanel_pro_tools_apk/issues/123) på den testede enhed.

:::danger
Hvis du deaktiverer producentens `com.smartos.xinch.*`-pakker for tidligt, kan du miste adgangen til panelet. Gør det til sidst, når ADB virker stabilt, og du har en erstatning for de fysiske knapper. Panelappen har handlingerne **Tilbage** og **Dashboard** samt entiteter til knappernes baggrundsbelysning og LED'en.
:::

Hvis ADB stadig virker, kan du [aktivere en deaktiveret pakke igen](/da/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) med `pm enable`.

<a id="webview-update-this-first"></a>

## WebView: Opdater den først

Den medfølgende WebView på `2.6.8-beta.33` er **Chrome 83**. Disse trin erstatter den med **LineageOS System WebView 150** og kræver root-adgang. Det er ikke bekræftet, at WebView kan udskiftes uden root, og Panel Assistant kan ikke foretage denne første udskiftning for dig.

En almindelig `adb install -r` mislykkes første gang med `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. En version af `com.google.android.webview` kan installeres, men bliver aldrig valgt.

Før du går i gang, skal du [sikkerhedskopiere firmwaren](/da/hardware/guides/firmware-backup-and-restore/).

**1. Download WebView** til din computer:

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. Opret forbindelse, og tjek root-adgangen.** Hold denne terminal åben under alle trinnene.

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. Slå verity fra** én gang, hvis panelets system aldrig er blevet ændret.

Tilslut først USB-kablet. `adb root` virker mere stabilt via USB end via netværket. Kommandoen nedenfor genstarter panelet, så gentag trin 2 bagefter.

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. Kopiér den nye WebView til panelet, og sikkerhedskopiér de gamle filer.** Fortsæt kun, hvis begge sikkerhedskopier er oprettet uden fejl.

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. Udskift WebView-filen.**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. Fjern posten for den gamle WebView fra `packages.xml`.** Rediger ikke filen manuelt, og stop, hvis scriptet melder en fejl.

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

**7. Læg filen tilbage, og genstart.**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. Tjek browsermotoren.** Åbn en side på panelet, der viser browserens brugeragent, og se efter `Chrome/150.0.7871.63`.

Androids egne WebView-indstillinger kan stadig vise `83.0.4103.120`, selvom udskiftningen er lykkedes.

**Hvis noget går galt**, skal du kopiere sikkerhedskopierne fra trin 4 tilbage til deres oprindelige placeringer og derefter genstarte:

- `/data/local/tmp/webview.bak` til `/product/app/webview/webview.apk`
- `/data/local/tmp/packages.xml.bak` til `/data/system/packages.xml`

Brug de samme `mount`-, `chown`-, `chmod`- og `restorecon`-kommandoer som i trin 5 og 7. Hvis panelet ikke svarer, kan du se [Få et fastlåst panel i gang igen](/da/hardware/guides/rescue-a-stuck-panel/).

Nyere LineageOS-versioner kan installeres med `adb install -r`. Opdateringen til **156.0.8078.47** virkede på den testede firmwareversion. [Cromite 147](/da/hardware/tools/) er et alternativ, men så skal du trykke for at starte kamerastreams.

Flere kamerakort med livevideo i 720p kan få billeder til at falde ud. Brug streams med lavere opløsning eller færre kort med automatisk afspilning.

<a id="firmware-and-root-access"></a>

## Firmware og root-adgang

Der blev ikke fundet nogen udgivelsesnoter fra producenten til panelets firmware. Bortset fra `2.6.8-beta.33` bygger tabellen på oplysninger fra ejere.

| Firmware        | Root-adgang og WebView                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2.6.8-beta.33` | Testet. `userdebug`-version med `su` i shellen.                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `2.8.0beta9`    | [En ejer](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861) bruger denne version på et panel med root-adgang. [En anden](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352) beskriver en `userdebug`-firmware til TPA10 med `su`, som apps ikke får lov til at bruge.                                                                                                                                |
| `2.9.604`       | [Producentens opdatering](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222) fjernede `su`, deaktiverede `adb root` og gendannede den ældre, medfølgende WebView. Resultaterne med Magisk varierer. [Root-adgangen blev gendannet](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346), [root-adgangen gik tabt ved anden opstart](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250). |
| `3.0.605`       | [En ejer af en TPA10-M3](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355) oplyser, at `su` mangler, at `adb disable-verity` blev afvist, og at WebView-signaturerne ikke stemmer overens.                                                                                                                                                                                                                                                           |
| Andre `3.x`     | [En ejer af en TPA10-M2A](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464) oplyser, at ADB-adgangskoden virkede, men ikke gav root-adgang.                                                                                                                                                                                                                                                                                                          |

Hvis du er afhængig af root-adgang eller en anden WebView end den medfølgende, skal du [springe producentens opdatering over](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540), medmindre du kan bekræfte, at opdateringen bevarer dem.

Læs [bemærkningerne om sikkerhedskopiering og gendannelse af TPA10](/da/hardware/guides/firmware-backup-and-restore/#per-panel-notes), før du skifter firmware. Slet aldrig `vendor_storage`, og bland aldrig `boot`-, `dtbo`- og `vbmeta`-filer fra forskellige hardwareversioner som M2E og M3.

En leverandør angiver, at TPA10-M2E og TPA10-M2U er [kompatible med dørtelefonanlæg](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007). En ejer oplyser, at den videodørtelefon, der fulgte med panelet, [holder op med at virke efter et firmwareskift eller en nulstilling](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695).

<a id="using-panel-assistant-without-root"></a>

### Brug af Panel Assistant uden root

Firmwaren skal tillade installation af apps.

**Dashboardet:** Den testede, medfølgende WebView er [for gammel til et aktuelt dashboard](/da/hardware/guides/home-assistant-frontend-floor/), og det er ikke bekræftet, at den kan udskiftes uden root. Tabellen dækker resten. Nyere versioner giver muligvis ikke adgang til alle sensorer eller tilladelser nedenfor.

| Funktion                                                          | Uden root                                          |
| ----------------------------------------------------------------- | -------------------------------------------------- |
| Nærhed og omgivende lys                                           | Virker                                             |
| Rumtemperatur og luftfugtighed                                    | Virker fra version 1.1 af panelappen               |
| Skærmens lysstyrke                                                | Kræver tilladelsen **Rediger systemindstillinger** |
| Fire sideknapper og Tilbage                                       | Kræver, at Tilgængelighed er slået til             |
| Kamera og mikrofoner                                              | Kræver Android-tilladelser                         |
| Sluk skærmen helt                                                 | Skærmen dæmpes kun                                 |
| RGB-LED og knappernes baggrundsbelysning                          | Kræver root-hjælpetjenesten                        |
| Hændelse fra den orange kontakt (`KEYCODE_MUTE`) i Home Assistant | Kræver root-hjælpetjenesten                        |

Root-hjælpetjenesten er [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md), en lille tjeneste, der kører som root.

## Hardware

| Del                         | Detaljer                                                                                                                                                                                                                                        |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Processor                   | Rockchip **rk3566**, 32-bit-apps (`armeabi-v7a`)                                                                                                                                                                                                |
| Skærm                       | 10,1 tommer, **1920×1200** i liggende format, 56 Hz. Androids pixeltæthed er **240 dpi**. 212 anbefales                                                                                                                                         |
| Lyd                         | **Mikrofoner** og **højttaler**. Virker med [stemmeassistenten](/da/manage/voice-assistant/) på kort afstand. Det er ikke bekræftet, at mikrofonerne opfanger tale på lang afstand eller under musikafspilning                                  |
| Trådløse forbindelser       | Wi-Fi, Bluetooth og BLE. **Ingen NFC, IR eller mobilforbindelse.** En ejer oplyser, at der er [Zigbee på en MOES TPA10-M2E](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695). Panel Assistant bruger det ikke |
| Kablet netværk              | Ethernet med PoE via producentens `com.smartos.xinch.platform.ethernet`                                                                                                                                                                         |
| Nærhed                      | Evisionics **VI5300** med flyvetidsmåling                                                                                                                                                                                                       |
| Temperatur og luftfugtighed | **CHT8305**                                                                                                                                                                                                                                     |
| Omgivende lys               | **CG5256**                                                                                                                                                                                                                                      |
| Kamera                      | GalaxyCore **GC05A2 / GC5035**, 2592×1944, uden blitz eller autofokus. Hardwareencoder til H.264, ingen hardwareencoder til HEVC                                                                                                                |
| Udgivet                     | Omkring august 2023 (anslået) ud fra [godkendelsen af FCC ID 2A789-TPA10](https://fccid.io/2A789-TPA10)                                                                                                                                         |

## LED

RGB-LED'en på forsiden findes under `/sys/class/leds/avs-pwm-led/`. Skriv til den med `avsux_animation`. Hvis du skriver `custom_animation` til `avsux_select`, kan **panelet genstarte**.

<a id="sensors"></a>

## Sensorer

For at kompensere for panelets egen varme skal du indstille **Korrektion af rumtemperatur** under Konfigurer, Sensorer i den avancerede visning.

Kør den guidede opsætning på panelet for at konfigurere nærhedssensoren.

<a id="buttons"></a>

## Knapper

- **Fire sideknapper:** Sender `F1` til `F4`.
- **Orange knap:** En kontakt, der fysisk slår mikrofonerne fra.
- **Knap i det lille hul:** Tryk ikke på den. Dens funktion er ikke bekræftet, så regn ikke med at kunne bruge den til at gendanne panelet.

<a id="camera"></a>

## Kamera

Kameraet er **slået fra som standard**. Slå **Kamera** til på kortet Kamera under Konfigurer. Det starter med 720p, 15 fps og 2000 kbps.

Streamen sendes i H.264 på `rtsp://<panel>:8554/live` med lyd fra rummet, hvis mikrofonen er tilgængelig, og der er givet tilladelse til at bruge den.

Et rødt lys blinker øverst på skærmen, når kameraet aktiveres. Efterhånden blinker det kun cirka én gang i minuttet, så selvom du ikke ser noget lys, kan kameraet stadig være aktivt.

Når skærmen er slukket, lyser RGB-LED'en rødt i stedet, og kameraet stopper, hvis LED'en ikke kan lyse.

Vis ikke billedet fra panelets kamera på panelets eget dashboard.
