---
title: Få igång en panel som har fastnat
description: Steg för att återställa Android-väggpaneler utan knappar. Börja med elsäkerhet och åtgärder som bevarar data innan du använder tillverkarens återställningsmetoder.
sidebar:
  label: Få igång en panel som har fastnat
  order: 4
---

De flesta guider för Android-återställning börjar med ”håll ned volymsänkning och strömknappen”. Väggpaneler har sällan de knapparna. När skärmen blir svart, startappen låser sig eller en uppdatering stannar är det lätt att tro att panelen har gått sönder.

Oftast fungerar hårdvaran fortfarande. Börja med säkerhetskontrollerna nedan och prova först åtgärderna som bevarar dina data. Ta bara bort en app med dess data eller använd en av tillverkarens återställningsmetoder om det inte går att nå panelen på något annat sätt.

:::caution
Guiden beskriver hur du som ägare kan få igång panelen med vanliga Android-verktyg, ett USB-tangentbord och tillverkarens egna återställningslägen. Den omfattar inte upplåsning av starthanteraren, att skaffa root-åtkomst eller att kringgå tillverkarens säkerhetsskydd.
:::

## Kontrollera ström och kablar först

Kontrollera elsäkerheten och USB-kabeln innan du använder något återställningsverktyg.

:::danger
**Bryt nätströmmen i elcentralen** och ta ut panelen ur väggdosan innan du öppnar någon lucka på baksidan eller ansluter en USB-kabel till en dator. Anslut aldrig nätström och datorns USB samtidigt om panelens USB-port sitter bakom den nätanslutna bakplattan.
:::

- **Använd en USB-kabel som kan överföra data.** Kablar som bara kan ladda är den vanligaste orsaken till att datorn inte hittar panelen. Om du är osäker, prova kabeln med en telefon först och kontrollera att den kan överföra data.
- **Använd OTG-porten.** Många väggpaneler har en USB-port för tillbehör (enbart värdläge) och en separat **OTG**-port (ofta USB-C eller en försänkt micro-USB-port) för anslutning till en dator. Anslut datorn till OTG-porten.

## Steg 1 – Få igång panelen utan att radera data

När en väggpanel har fastnat ligger felet oftast i programvaran. Det kan vara en låst startapp från tredje part, en trasig WebView-uppdatering, en inaktiverad startapp eller en felaktig inställning av skärmstorleken. Android kör ofta fortfarande i bakgrunden. Prova först de här åtgärderna som går att ångra, utan att radera appdata eller flasha fast programvara.

### Alternativ A – Anslut ett USB-tangentbord utan dator

Om pekskärmen har fastnat eller ADB är avstängt kan du ansluta ett vanligt USB-tangentbord till panelens USB- eller OTG-port. Använd vid behov en adapter från USB-A till USB-C.

- **`Win + I`** öppnar Androids inställningar direkt (Android 10 och senare).
- **`Win + N`** drar ned aviseringspanelen så att du kan öppna inställningarna via kugghjulet.
- **`Alt + Tab`** växlar bort från en app som har fastnat i förgrunden.
- **`Esc`** och **`Win + Enter`** motsvarar Tillbaka respektive Hem.
- **I Androids återställningsläge** använder du **upp- och nedpilarna** och **Enter** för att gå igenom menyerna om panelen saknar volymknappar eller strömknapp.

### Alternativ B – Återställ via ADB från en dator

Installera Googles kostnadsfria Android Platform Tools (`adb`) på datorn.

- **Windows**. Hämta den officiella [ZIP-filen för Android SDK Platform Tools](https://developer.android.com/tools/releases/platform-tools), packa upp den i en enkel mapp som `C:\platform-tools` och öppna **PowerShell** i mappen.
- **macOS**. Kör `brew install --cask android-platform-tools` i Terminal.
- **Linux (Debian/Ubuntu)**. Kör `sudo apt install adb fastboot`.

Anslut sedan till panelen och spara dess exakta enhets-id i `TARGET` (eller `$TARGET` i PowerShell). Då skickas varje kommando bara till den panelen, även om en annan Android-enhet är ansluten. Välj **antingen** kommandoblocket för nätverket **eller** blocket för USB-OTG som passar din dator.

**macOS och Linux (Terminal) via nätverket**. Nätverks-ADB är redan på vid start på Smatek S9E, Sunworld YC-SM55P med Android 14 V0.02, ZHICAI SMT1019 V2.0 och Sonoff NSPanel Pro med Developer Mode aktiverat.

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS och Linux (Terminal) via USB-OTG**. Kör först `adb devices` för att se panelens USB-serienummer. Ange det sedan i `TARGET`.

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows (PowerShell i `C:\platform-tools`) via nätverket**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows (PowerShell i `C:\platform-tools`) via USB-OTG**. Kör först `.\adb.exe devices` för att se panelens USB-serienummer. Ange det sedan i `$TARGET`.

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Kontrollera att enheten visas som `device` och inte `unauthorized`. Om det står `unauthorized`, tryck på **Tillåt** på panelens skärm. Om listan är tom, kontrollera kabeln och OTG-porten igen.

När panelen svarar, kör bara det kommando som går att ångra och som motsvarar ditt problem. I Windows PowerShell använder du `.\adb.exe -s $TARGET` och `$VAR = "value"` i stället för `adb -s "$TARGET"` och `VAR=value`. Inget av dessa kommandon raderar appdata.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3
HOME_ACTIVITY=com.android.launcher3/.Launcher
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

## Ta bort en trasig app eller en fristående WebView-uppdatering (raderar appens data)

:::caution
`adb uninstall` **raderar appens lokala inställningar och data permanent**. Prova först `pm disable-user` ovan. Avinstallera endast en trasig app från tredje part eller en fristående WebView-uppdatering vars data du inte behöver spara. Om du vill ta bort själva Panel Assistant använder du **Ta bort från den här panelen** i Home Assistant. Se [Innan du tar bort ha-paneld](/sv/manage/removal-risks/).
:::

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## Steg 2 – Tillverkarens återställningsmetoder

Använd de här metoderna endast när du inte kan nå panelen i steg 1. En återställning till fabriksutförande eller flashning av en fullständig avbildning raderar panelens användardata.

### Installera Rockchip-verktyg (endast för Rockchip-paneler)

De flesta väggpaneler nedan har en Rockchip-processor. Du behöver verktygen bara om ADB inte når panelen och du återställer en officiell fabriksavbildning via USB-OTG.

- **Windows**. Installera Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`) och **starta om Windows**. Windows kan inte ansluta till Rockchip-enheten tillförlitligt via USB förrän efter omstarten. Starta sedan `RKDevTool` (`v3.30`) och leta efter `Found One LOADER Device` eller `Found One MASKROM Device` i statusfältet längst ned.
- **macOS och Linux**. Installera `rkdeveloptool` (`brew install rkdeveloptool` eller `sudo apt install rkdeveloptool`). Kontrollera anslutningen med `rkdeveloptool ld`, som visar `Loader` eller `Maskrom` när panelen är ansluten.

När återställningen av den fasta programvaran är klar, vänta **3 till 5 minuter** på den första Android-starten utan att bryta strömmen. Om du bryter strömmen under den första starten kan Sonoff- och Smatek-kort fastna i återställningsläget igen. Koppla ur datorns USB-kabel innan du sätter tillbaka panelen i väggdosan.

### Återställning per panel

| Panelfamilj                                                                                                                                                | Knappar eller brytare                                                                            | Starta återställning utan de vanliga knapparna                                                                                                                                                                                                                                           | Starthanterare eller fabriksåterställning                                                                                                                                                                                                                                                 | Viktiga varningar                                                                                                                                                                                                                                                                                                       |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **[Sonoff NSPanel Pro 86P, 120P och Gen2 86](/sv/hardware/panels/sonoff/)**                                                                                | Inga på frontramen                                                                               | **5 avbrutna starter.** Bryt strömmen när startlogotypen visas, innan Android hinner starta klart. Vänta 5 sekunder och slå på strömmen igen. Upprepa 5 gånger för att öppna återställningsläget.                                                                                        | Kör `adb -s "$TARGET" reboot recovery` eller `adb -s "$TARGET" reboot loader` om ADB svarar. Bryt annars nätströmmen, anslut USB-OTG och använd Rockchip-verktygen eller [informationen om fast programvara per panel](/sv/hardware/guides/firmware-backup-and-restore/#per-panel-notes). | Radera aldrig `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` eller `misc`. De lagrar serienummer, nycklar, MAC-adresser och relätillstånd som bevaras på Gen2. Flasha aldrig Gen 1 MG21-radiofiler (`.gbl`) på en Gen2 MG24-panel.                                                                  |
| **[Smatek S9E](/sv/hardware/panels/smatek/s9e/)**                                                                                                          | Fyra funktionsknappar på framsidan utan kombination av volym- och strömknappar för återställning | **Nätverks-ADB (`:5555`) är på vid varje start** i både `1.0.2` och `1.1.0`. Prova därför `adb connect "$TARGET"` först. `1.0.2` kan också starta återställningen efter fem avbrutna starter. **Den funktionen är borttagen i `1.1.0`.**                                                 | Kör `adb -s "$TARGET" reboot recovery` eller `adb -s "$TARGET" reboot loader` om ADB svarar. Bryt annars nätströmmen och återställ fabriksavbildningen (`.img`) via USB-OTG med `RKDevTool` eller `rkdeveloptool`.                                                                        | Kontrollera om din enhet använder nätspänning (`100–240 V`) eller PoE/DC (`S9PE-NZ`), och bryt nätströmmen före USB-OTG. På `1.1.0` ska du ha minst 100 MB ledigt på `/data` så att `storage_detection.sh` inte raderar `/data` automatiskt. Radera aldrig `vendor_storage`, `security`, `trust` eller `baseparameter`. |
| **[ZHICAI SMT1019, Electron WF2489T och SMT156](/sv/hardware/panels/electron/wf2489t/)**                                                                   | Försänkt **uppgraderingsknapp i ett litet hål**                                                  | Håll ned knappen med ett SIM-verktyg eller ett gem medan du ansluter USB-OTG till datorn. Släpp när `RKDevTool` visar `Found One LOADER Device` eller `rkdeveloptool ld` visar `Loader`.                                                                                                 | Flasha hela fabriksavbildningen (`.img`) i Loader-läge med `RKDevTool` (`Upgrade Firmware`) eller `rkdeveloptool`. Om ADB fortfarande svarar, klicka på **Switch** i `RKDevTool` eller kör `adb -s "$TARGET" reboot loader`.                                                              | **Radera eller formatera aldrig partitionen `updatekey`.** Den innehåller fabrikskalibreringen för närhetssensorn och mikrofonens DSP-licensfiler. Starta om Windows efter installation av `DriverAssitant_v5.1.1`.                                                                                                     |
| **[Sunworld / Portworld YC-SM55P](/sv/hardware/panels/sunworld/yc-sm55p/)**                                                                                | Brytare på kretskortet (`RECOVERY`, `MASKROM`, `RESET`)                                          | **USB-ADB och nätverks-ADB (`:5555`) är på vid start** i Android 14 `V0.02`. Prova steg 1 först.                                                                                                                                                                                         | Koppla från strömmen, öppna luckan på baksidan och håll ned brytaren `RECOVERY` på kretskortet medan du strömförsörjer panelen via USB-OTG för att komma till Loader/Recovery. Använd `MASKROM` för återställning av Rockchip på låg nivå.                                                | Android 14 `V0.02` använder enbart 64 bitar (`arm64-v8a`). Att en 32-bitars APK inte går att installera är väntat och betyder inte att panelen är förstörd.                                                                                                                                                             |
| **[Tuya TPA10](/sv/hardware/panels/tuya/tpa10/)**                                                                                                          | `vol-up` och strömknapp på sidan eller kanten                                                    | Håll ned **den fysiska knappen längst ned till höger** när du startar panelen med ström från **väggens bakplatta** för Androids återställningsläge. För Rockchip Loader-läge håller du ned samma knapp medan du ansluter **enbart ström via USB-C**, med panelen lossad från bakplattan. | När ADB svarar, använd `adb -s "$TARGET" reboot recovery` eller `adb -s "$TARGET" reboot loader`. Du kan också använda `RKDevTool` eller `rkdeveloptool` via USB-C OTG.                                                                                                                   | Radera aldrig `vendor_storage` och blanda inte inkompatibla `boot`-, `dtbo`- och `vbmeta`-avbildningar från olika hårdvarurevisioner. Tillverkarens uppdateringar `2.9.604` och `3.x` ersätter version `2.6.8`. Läs [sidan om TPA10](/sv/hardware/panels/tuya/tpa10/) innan du godkänner tillverkarens uppdateringar.   |
| **[Shelly Wall Display-familjen](/sv/hardware/panels/shelly/)**                                                                                            | Inga (utom fyra sidoknappar på XL)                                                               | Om panelen går att nå via nätverket, använd Shellys återställning på enheten eller det lokala HTTP-anropet `POST /rpc/Shelly.FactoryReset`. Om ADB svarar, inaktivera eller ta bort den trasiga appen och aktivera `com.shelly.walldisplay` igen.                                        | Shelly publicerar inga officiella, fullständiga fabriksavbildningar för Rockchip eller MediaTek. Den fasta programvaran för V2 / X2i kan **inte** starta återställning efter fem avbrutna starter.                                                                                        | **Varning för fast programvara `2.8.6` och `2.8.7`.** `Shelly.UninstallAllUpdates` är borttaget och en fabriksåterställning återställer **inte** `/system/priv-app` till `2.8.5`. Kopiera aldrig partitionerna `security` eller `trust` mellan enheter.                                                                 |
| **[Meta Portal-familjen](/sv/hardware/panels/meta/)**                                                                                                      | Fysiska knappar för höjning och sänkning av volymen samt ström/ljudavstängning                   | Om programvaran har låst sig, använd ADB via USB-C (`Settings → Debug → ADB enabled`) eller starta om fysiskt.                                                                                                                                                                           | Starthanteraren är låst. Ägaren kan inte flasha en avbildning.                                                                                                                                                                                                                            | **Fabriksåterställ inte en fungerande Meta Portal** förrän du har verifierat att Metas inloggningsservrar fortfarande kan aktivera ditt konto. En fabriksåterställning raderar konfigurationen och gör att panelen fastnar vid Metas onlineinloggning.                                                                  |
| **[Lenovo ThinkSmart View](/sv/hardware/panels/lenovo/thinksmart-view/) och [Amazon Echo Show](/sv/hardware/panels/amazon/echo-show-5-gen2/) (LineageOS)** | Fysiska knappar för volym upp och ned                                                            | Håll ned **volym upp** eller **volym ned** vid uppstart, beroende på modell, för att öppna LineageOS Recovery.                                                                                                                                                                           | Välj **Apply update → Apply from ADB** och kör `adb -s "$TARGET" sideload lineage.zip` för att reparera systemet utan att radera dina data.                                                                                                                                               | Gäller bara enheter som redan kör LineageOS förberett av ägaren. Gäller inte enheter med låst originalprogramvara.                                                                                                                                                                                                      |

## Säkerhetskopiera och återställ enskilda partitioner

Läs [Säkerhetskopiera och återställ fast programvara](/sv/hardware/guides/firmware-backup-and-restore/) först om du vill säkerhetskopiera eller återställa enskilda partitioner på en Rockchip-panel som stöds och som kan starta. Om du återställer enskilda partitioner i stället för en fullständig fabriksavbildning får du aldrig radera `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` eller `updatekey` eller flasha dem med avbildningar från andra enheter.
