---
title: Tuya TPA10
description: Öppna ADB och byt ut den gamla WebView-versionen på Tuya TPA10, en 10,1-tums väggpanel med Rockchip rk3566, och se vad som fungerar med olika firmwareversioner.
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10,1 tum, 1920 × 1200
support: Fullständigt
root: 'Beror på firmwareversionen. Full kontroll över hårdvaran verifierades med root-hjälpprogrammet på 2.6.8-beta.33. Ägare rapporterar att 3.6.023 saknar root och att appen fungerar utan det.'
webview_ships_with: 'Chromium 83 på den testade versionen 2.6.8-beta.33 och 141.0.7390.111 på 3.6.023 (enligt en ägare)'
webview_can_reach: 'Chromium 156.0.8078.47 har verifierats på 2.6.8-beta.33 efter ett byte med root och en uppdatering signerad med samma nyckel. Ingen övre versionsgräns har fastställts.'
released: '2023-08 (uppskattat)'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: 'Namnet i Tuyas katalog'
  - brand: Tuya
    name: 'Control Panel MAX'
    note: 'Namnet i handeln och i FCC-registret'
  - brand: Tuya
    name: 'T2E'
    note: 'Modellnamnet hos grossister och på marknadsplatser'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'Säljs av MOES med artikelnummer CCP-TY10. En ägare uppger att enheten i förpackningen är en TPA10-M2E.'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Kontrollera panelens firmwareversion innan du börjar. Stegen har testats på en [rootad](/sv/hardware/guides/root-access/) enhet med Android 11 och `2.6.8-beta.33`.

1. Om du har den versionen, [öppna ADB via USB](#gaining-adb-and-root-access).
2. [Byt ut WebView](#webview-update-this-first), webbläsarmotorn som visar din kontrollpanel. Den förinstallerade versionen är för gammal för en aktuell kontrollpanel i Home Assistant.
3. [Installera panelappen](/sv/install/installing-ha-paneld/).

På firmware `3.6.023` är WebView tillräckligt ny och du behöver inte root, men panelen tillåter inte installation av appar via ADB. Från och med 1.1.0-rc2 [installerar Panel Assistant appen via panelens app Filer](#install-on-firmware-36023) och talar om vad du ska trycka på.

För alla andra versioner bör du först läsa [Firmware och rootåtkomst](#firmware-and-root-access). Root kan saknas och krävs för WebView-stegen.

Tänker du inte roota panelen? Kontrollera [vad som fungerar utan root](#using-panel-assistant-without-root) innan du köper eller installerar den.

TPA10 säljs även som TPA10-M2 (M2A, M2E, M2U, M2X), Panel MAX och SmartOS Xinch. Dess FCC-ID är [2A789-TPA10](https://fccid.io/2A789-TPA10), registrerat under namnet ”Control Panel MAX”. Tillverkarens appar har paketnamn som börjar med `com.smartos.xinch`.

<a id="gaining-adb-and-root-access"></a>

## Få åtkomst till adb och root

Stegen har verifierats på `2.6.8-beta.33`. Du behöver en dator med [`adb`](/sv/hardware/tools/) och en USB-kabel. USB-C-porten kan strömförsörja panelen när den är lossad från väggfästet.

**1. Aktivera utvecklaralternativen.** Öppna Inställningar, välj _Om_ och tryck sju gånger på versionsnumret eller byggnumret.

**2. Öppna Tuyas diagnostikapp** från utvecklaralternativen (texten är bara på kinesiska). Så länge appen är öppen fungerar ADB via USB utan panelens ADB-lösenord.

**3. Anslut USB-kabeln och kontrollera rootåtkomsten.** Tryck inte på den försänkta knappen i det lilla hålet bredvid USB-C-porten.

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

Stanna här om det andra kommandot inte visar `uid=0`.

**4. Håll ADB aktiverat efter omstart.** Spara skriptet nedan som `persist-adb.sh`.

Ersätt raden med `PASTE` med innehållet i `~/.android/adbkey.pub` från varje dator du tänker använda, en nyckel per rad.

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

Låt diagnostikappen vara öppen och kör skriptet:

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. Anslut via Wi-Fi.** När panelen är ansluten till Wi-Fi kör du `adb connect <panel-ip>:5555` från en av datorerna.

En fabriksåterställning raderar inställningarna, så kör skriptet igen efteråt.

Användarnas metod för att beräkna lösenordet till ”Enable ADB” [fungerade inte](https://github.com/seaky/nspanel_pro_tools_apk/issues/123) på den testade enheten.

:::danger
Om du inaktiverar tillverkarens `com.smartos.xinch.*`-paket för tidigt kan du förlora åtkomsten till panelen. Gör det sist, när ADB fungerar tillförlitligt och du har en ersättning för de fysiska knapparna. Panelappen har åtgärderna **Tillbaka** och **Kontrollpanel** samt entiteter för knapparnas bakgrundsbelysning och lysdioden.
:::

Om ADB fortfarande fungerar kan du [aktivera ett inaktiverat paket igen](/sv/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) med `pm enable`.

<a id="webview-update-this-first"></a>

## Uppdatera WebView först

Den förinstallerade WebView-versionen på `2.6.8-beta.33` är **Chrome 83**. De här stegen ersätter den med **LineageOS System WebView 150** och kräver root. Inget byte utan root har verifierats, och Panel Assistant kan inte göra det första bytet åt dig. På firmware `3.6.023` behövs inte stegen eftersom ägare rapporterar att WebView 141 ingår.

Ett vanligt `adb install -r` misslyckas första gången med `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. En version av `com.google.android.webview` går att installera men väljs aldrig.

[Säkerhetskopiera firmware](/sv/hardware/guides/firmware-backup-and-restore/) innan du börjar.

**1. Hämta WebView** till datorn:

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. Anslut och kontrollera rootåtkomsten.** Låt terminalen vara öppen under alla steg.

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. Inaktivera verity** en gång om panelens system aldrig har ändrats.

Anslut USB-kabeln först. `adb root` fungerar mer tillförlitligt via USB än via nätverket. Kommandot nedan startar om panelen, så upprepa steg 2 efteråt.

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. Kopiera över den nya WebView-versionen och säkerhetskopiera de gamla filerna.** Fortsätt bara om båda säkerhetskopieringarna lyckas.

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. Byt ut WebView-filen.**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. Ta bort posten för den gamla WebView-versionen ur `packages.xml`.** Redigera inte filen för hand. Avbryt om skriptet rapporterar ett fel.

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

**7. Lägg tillbaka filen och starta om.**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. Kontrollera webbläsarmotorn.** Öppna valfri sida som visar webbläsarens användaragent på panelen och leta efter `Chrome/150.0.7871.63`.

Androids egna WebView-inställningar kan fortfarande visa `83.0.4103.120` även om bytet lyckades.

**Om något går fel**, kopiera tillbaka säkerhetskopiorna från steg 4 till deras ursprungliga platser och starta sedan om:

- `/data/local/tmp/webview.bak` till `/product/app/webview/webview.apk`
- `/data/local/tmp/packages.xml.bak` till `/data/system/packages.xml`

Använd samma kommandon för `mount`, `chown`, `chmod` och `restorecon` som i steg 5 och 7. Om panelen inte svarar, se [Rädda en panel som har hängt sig](/sv/hardware/guides/rescue-a-stuck-panel/).

Senare versioner av LineageOS System WebView kan installeras med `adb install -r`. Uppdateringen till **156.0.8078.47** fungerade på den testade firmwareversionen. [Cromite 147](/sv/hardware/tools/) är ett alternativ, men då måste du trycka på kameraströmmarna för att starta dem.

Om flera kamerakort visar direktsänd video i 720p kan bildrutor gå förlorade. Använd strömmar med lägre upplösning eller färre kort med automatisk uppspelning.

<a id="firmware-and-root-access"></a>

## Firmware och rootåtkomst

Inga versionsanteckningar från tillverkaren hittades för panelens firmware. Förutom uppgifterna om `2.6.8-beta.33` bygger tabellen på rapporter från ägare.

| Firmware        | Rootåtkomst och WebView                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2.6.8-beta.33` | Testad. `userdebug`-version med `su` i kommandoskalet.                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `2.8.0beta9`    | [En ägare](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861) använder den här versionen på en rootad panel. [En annan](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352) beskriver en `userdebug`-firmware för TPA10 som har `su` men hindrar appar från att använda det.                                                                                                                                                     |
| `2.9.604`       | [Tillverkarens uppdatering](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222) tog bort `su`, inaktiverade `adb root` och återställde den äldre förinstallerade WebView-versionen. Resultaten med Magisk varierar. [En ägare fick tillbaka rootåtkomsten](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346), [en annan förlorade den vid andra uppstarten](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250). |
| `3.0.605`       | [En ägare av en TPA10-M3](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355) uppger att `su` saknas, att `adb disable-verity` avvisas och att WebView-signaturen inte stämmer.                                                                                                                                                                                                                                                                                                  |
| Övriga `3.x`    | [En ägare av en TPA10-M2A](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464) uppger att ADB-lösenordet fungerade men inte gav rootåtkomst.                                                                                                                                                                                                                                                                                                                                     |
| `3.6.023`       | [Två TPA10-M2E-ägare](https://github.com/panel-assistant/android/issues/249) rapporterar att root saknas, att WebView-versionen är 141.0.7390.111 och att ADB-installationer misslyckas med felet `SHELL Not Allowed`. Appen [kan installeras via filappen](#install-on-firmware-36023).                                                                                                                                                                                                                        |

Om du är beroende av rootåtkomst eller en utbytt WebView, [hoppa över tillverkarens uppdatering](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540) om du inte kan bekräfta att du får behålla dem.

Läs [anvisningarna för säkerhetskopiering och återställning av TPA10](/sv/hardware/guides/firmware-backup-and-restore/#per-panel-notes) innan du byter firmware. Radera aldrig `vendor_storage` och blanda aldrig filer för `boot`, `dtbo` och `vbmeta` från olika hårdvaruversioner, till exempel M2E och M3.

En leverantör anger att TPA10-M2E och TPA10-M2U är [kompatibla med porttelefoner](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007). En ägare uppger att videoporttelefonen som följde med panelen [slutar fungera efter ett firmwarebyte eller en återställning](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695).

<a id="install-on-firmware-36023"></a>

### Installera på firmware 3.6.023

Den här firmwareversionen avvisar alla försök att installera appar via ADB med felet `SHELL Not Allowed`. Panelens egen filapp kan ändå installera appar utan root. spsneo hittade metoden och Jonnyboyraver använde den för att installera Panel Assistant 1.0.11, båda på varsin TPA10-M2E ([android #249](https://github.com/panel-assistant/android/issues/249)). Vi har inte testat metoden själva.

[Guiden från spsneo](https://diy.spsneo.com/tpa10-home-assistant/) visar hur du aktiverar ADB på den här firmwareversionen och innehåller även lösenordet för ADB. Från och med 1.1.0-rc2 [installerar du som vanligt](/sv/install/installing-ha-paneld/) när ADB är aktiverat och följer anvisningarna i meddelandet om appen Filer.

Om du har en tidigare version eller om Panel Assistant inte kan öppna appen Filer installerar du appen manuellt. Du behöver en dator med [`adb`](/sv/hardware/tools/) och en USB-kabel.

1. Ladda ner panelappens `.apk` från den [senaste utgåvan](https://github.com/panel-assistant/android/releases/latest) och döp om filen till `panel-assistant.apk`.
2. Väck panelen, kopiera filen till den, ge filappen behörighet att installera appar och öppna sedan filappen:

   ```bash
   adb push panel-assistant.apk /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES allow
   adb shell am start -n com.android.documentsui/.files.FilesActivity
   ```

3. Tryck på **☰**, **TPA10**, **Download** på panelen, sedan på filen, **Installera** och **Öppna**. Använd inte genvägen **Downloads**. Där händer inget när du trycker på filen. Om **TPA10** saknas trycker du på **⋮** och sedan på **Visa internminne**.
4. Ge appen de behörigheter den behöver, inklusive att installera sina egna uppdateringar:

   ```bash
   adb shell appops set io.panelassistant.android WRITE_SETTINGS allow
   adb shell appops set io.panelassistant.android REQUEST_INSTALL_PACKAGES allow
   adb shell cmd deviceidle whitelist +io.panelassistant.android
   adb shell pm grant io.panelassistant.android android.permission.CAMERA
   ```

5. Ge appen behörigheten **Visa ovanpå andra appar** i panelens Android-inställningar så att skärmen kan bli helt svart. Aktivera appens tillgänglighetstjänst för sidoknapparna.
6. Radera kopian och återkalla filappens behörighet för att städa upp. Det här steget är vårt eget tillägg och kommer inte från ägarnas rapporter:

   ```bash
   adb shell rm /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES default
   ```

7. [Lägg till panelen](/sv/install/installing-ha-paneld/#over-the-network) i Home Assistant.

Därefter bör det räcka med ett tryck på panelen för att uppdatera. Ingen har ännu rapporterat om en uppdatering på den här firmwareversionen, så [berätta gärna hur det går för dig](https://github.com/panel-assistant/android/issues/249).

Jonnyboyraver rapporterar att det går att slå på och av skärmen och justera ljusstyrkan. Även de fyra sidoknapparna, närhetssensorn, ljusnivån och ögonblicksbilder från kameran fungerar. Appen kan inte styra lysdioden eller knapparnas bakgrundsbelysning på den här versionen. Tuyas firmware ändrar fortfarande ljusstyrkan och volymen när du trycker på en sidoknapp. Instrumentpanelen kom tillbaka av sig själv efter att strömmen brutits helt.

<a id="using-panel-assistant-without-root"></a>

### Använda Panel Assistant utan root

Den fasta programvaran måste tillåta installation av appar eller låta filappen installera dem, som på [`3.6.023`](#install-on-firmware-36023).

**Instrumentpanelen:** Den förinstallerade WebView-versionen på `2.6.8-beta.33` är [för gammal för en modern instrumentpanel](/sv/hardware/guides/home-assistant-frontend-floor/), och inget byte utan root har verifierats. Ägare rapporterar att versionen på `3.6.023` är tillräckligt ny. Tabellen täcker resten. Nyare versioner kanske saknar vissa sensorer eller behörigheter nedan.

| Funktion                                                            | Utan root                                                                                          |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Närhet och omgivningsljus                                           | Fungerar                                                                                           |
| Rumstemperatur och luftfuktighet                                    | Fungerar från version 1.1 av panelappen                                                            |
| Skärmens ljusstyrka                                                 | Kräver behörigheten **Ändra systeminställningar**                                                  |
| Fyra sidoknappar och Tillbaka                                       | Kräver att Tillgänglighet är aktiverat                                                             |
| Kamera och mikrofoner                                               | Kräver Android-behörigheter                                                                        |
| Stänga av skärmen helt                                              | Kräver **Visa ovanpå andra appar** (enligt en ägare med `3.6.023`). Annars dämpas bara ljusstyrkan |
| RGB-lysdiod och knapparnas bakgrundsbelysning                       | Kräver root-hjälptjänsten                                                                          |
| Händelse från det orange reglaget (`KEYCODE_MUTE`) i Home Assistant | Kräver root-hjälptjänsten                                                                          |

Root-hjälptjänsten är [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md), en liten tjänst som körs som root.

<a id="hardware"></a>

## Hårdvara

| Del                          | Detaljer                                                                                                                                                                                                                                      |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Processor                    | Rockchip **rk3566**, 32-bitarsappar (`armeabi-v7a`)                                                                                                                                                                                           |
| Skärm                        | 10,1 tum, **1920×1200** i liggande läge, 56 Hz. Skärmtätheten i Android är **240 dpi**. Rekommenderat värde är 212                                                                                                                            |
| Ljud                         | **Mikrofoner** och **högtalare**. Fungerar med [röstassistenten](/sv/manage/voice-assistant/) på nära håll. Ljudupptagning på långt håll och lyssning medan musik spelas har inte verifierats                                                 |
| Trådlös kommunikation        | Wi-Fi, Bluetooth och BLE. **Saknar NFC, IR och mobilanslutning.** En ägare rapporterar [Zigbee på en MOES TPA10-M2E](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695). Panel Assistant använder inte Zigbee |
| Trådbundet nätverk           | Ethernet med PoE via tillverkarens `com.smartos.xinch.platform.ethernet`                                                                                                                                                                      |
| Närhet                       | Evisionics **VI5300** med flygtidsmätning                                                                                                                                                                                                     |
| Temperatur och luftfuktighet | **CHT8305**                                                                                                                                                                                                                                   |
| Omgivningsljus               | **CG5256**                                                                                                                                                                                                                                    |
| Kamera                       | GalaxyCore **GC05A2 / GC5035**, 2592×1944, utan blixt eller autofokus. Hårdvarukodare för H.264 men ingen för HEVC                                                                                                                            |
| Lansering                    | Omkring augusti 2023 (uppskattat), baserat på [FCC-godkännandet för ID 2A789-TPA10](https://fccid.io/2A789-TPA10)                                                                                                                             |

## LED

RGB-lysdioden på framsidan finns under `/sys/class/leds/avs-pwm-led/`. Skriv till den med `avsux_animation`. Om du skriver `custom_animation` till `avsux_select` kan **panelen starta om**.

<a id="sensors"></a>

## Sensorer

För att kompensera för panelens egen värme ställer du in **Korrigering av rumstemperatur** under Konfigurera, Sensorer i den avancerade vyn.

För närhetssensorn kör du den guidade konfigurationen på panelen.

<a id="buttons"></a>

## Knappar

- **Fyra sidoknappar:** skickar `F1` till `F4`.
- **Orange knapp:** ett reglage som fysiskt stänger av mikrofonerna.
- **Försänkt knapp i det lilla hålet:** tryck inte på den. Funktionen är inte bekräftad, så räkna inte med att kunna använda den för att återställa panelen.

<a id="camera"></a>

## Kamera

Kameran är **avstängd som standard**. Aktivera **Kamera** på kortet Kamera under Konfigurera. Kameran startar med 720p, 15 bilder/s och 2000 kbit/s.

Strömmen använder H.264 och finns på `rtsp://<panel>:8554/live`. Ljud från rummet ingår om mikrofonen är tillgänglig och appen har behörighet att använda den.

En röd lampa blinkar högst upp på skärmen när kameran öppnas. Blinkningarna avtar till ungefär en per minut, så även om du inte ser något ljus kan kameran fortfarande vara igång.

När skärmen är avstängd lyser RGB-lysdioden rött i stället. Kameran stängs av om lysdioden inte kan tändas.

Visa inte panelens kamera på dess egen kontrollpanel.
