---
title: Sonoff NSPanel Pro
description: Hårdvarufakta om de ursprungliga Sonoff NSPanel Pro 86P och 120P, paneler med Rockchip PX30 och inbyggd Zigbee-radio.
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
vendor: Sonoff
panelIndex: true
sidebar:
  label: Översikt
  order: 0
---

De ursprungliga NSPanel Pro-panelerna finns i två fysiskt olika varianter, **[86P](/sv/hardware/panels/sonoff/nspanel-pro-86p/)** och **[120P](/sv/hardware/panels/sonoff/nspanel-pro-120p/)**, som är uppkallade efter de europeiska väggdosorna på 86 mm och 120 mm. Båda har en inbyggd **Zigbee 3.0-koordinator**, saknar NFC och IR och har den minst kraftfulla processorn bland panelerna med fullt stöd. Nästan allt på den här sidan gäller båda modellerna, däribland rootåtkomst, WebView, lysdioder, sensorer och Zigbee-gateway. Varje variant har en egen sida med dess specifikation och de få uppgifter som skiljer sig åt. Uppgifterna här togs främst fram genom att undersöka en **86P** i drift (Android 8.1, med rootåtkomst och toolbox-`su`). Där det anges har uppgifterna även verifierats på en 120P i drift.

**[NSPanel Pro Gen2 86](/sv/hardware/panels/sonoff/nspanel-pro-gen2-86/)** är modellen med två reläer på samma plattform och firmwaregren (RK3326-**S**, två reläer, EFR32**MG24**). Den kör Android 11 i stället för 8.1. Från panelapp 1.0.5 har den en egen NSPanel Pro Gen2-profil som styr de båda reläerna. Ägaren fxsml rapporterade hårdvaruuppgifter för två exemplar. Tack, fxsml.

<a id="also-sold-as"></a>

## Säljs även som

Sonoff NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro 86P, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, px30_evb, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro, nspanel-pro-ver120. [NSPanel Pro Gen2 86](/sv/hardware/panels/sonoff/nspanel-pro-gen2-86/) har en egen sida. Tuya S6E och T6E är kretskort med annan hårdvara.

:::tip
Panelen levereras med **`userdebug` utan adb-lösenord**, så `adb root` fungerar direkt. **Lysdioden har inte kartlagts** (ingen styrbar RGB-nod har hittats). Appen läser ljus och närhet **direkt**. Den inbyggda **EFR32 Zigbee-radion** styrs via en lokal broker och behöver inte flashas om. Installation och uppdatering av panelappen via Home Assistant kan installera den verifierade versionen av WebView. Se [Uppdatera WebView först](#webview-update-this-first).
:::

|         |                                                                                                                                     |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| SoC     | Rockchip **PX30 / rk3326**                                                                                                          |
| CPU     | 4× **Cortex-A35** upp till **1.512 GHz** (408 MHz i vila)                                                                           |
| GPU     | **Mali-G31** (bekräftat på panelen)                                                                                                 |
| Skärm   | **Kvadratisk 480×480** (1:1), cirka 4 tum, 160 dpi (mdpi, nära de cirka 170 fysiska ppi), 60 Hz, en visningsyta på **480×480 dp**   |
| RAM     | **2 GB** (cirka 1960 MB användbart)                                                                                                 |
| Lagring | eMMC, cirka 3.5 GB i `/data`                                                                                                        |
| Android | 8.1 (API 27)                                                                                                                        |
| ABI     | arm64-v8a                                                                                                                           |
| Radio   | **Zigbee 3.0** (Silicon Labs EFR32-koordinator på UART `ttyS5`, se nedan), Wi-Fi, Bluetooth. Saknar NFC, IR, Ethernet och mobilnät. |

:::note
Cortex-A35 är en energieffektiv kärna som klarar märkbart mindre arbete per klockcykel än A55 (TPA10) och A72 (WF1589T). Med 2 GB RAM har NSPanel Pro **lägst prestanda** bland panelerna med fullt stöd. Se [prestandajämförelsen](/sv/hardware/#performance-comparison).
:::

:::tip
Ska du byta firmware på en panel utan knappar? Läs [Säkerhetskopiera och återställ firmware](/sv/hardware/guides/firmware-backup-and-restore/) först. NSPanel Pro använder [seakys modellspecifika verktyg](/sv/hardware/guides/firmware-backup-and-restore/#per-panel-notes) i stället för `rkdeveloptool`.
:::

<a id="variants-86p-and-120p"></a>

## Varianterna 86P och 120P

Tabellen ovan och merparten av sidan bygger på en **86P**. **120P** har ett annat kretskort. På sidorna för [86P](/sv/hardware/panels/sonoff/nspanel-pro-86p/) och [120P](/sv/hardware/panels/sonoff/nspanel-pro-120p/) finns respektive variants specifikation och foto.

|                             | NSPanel Pro **86P**                                                                                                                                                                                   | NSPanel Pro **120P**                                                                                                             |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| SoC                         | Rockchip **PX30**                                                                                                                                                                                     | Rockchip **RK3326-S** (samma PX30/RK3326-familj, `ro.board.platform=rk3326`, enhetsträd `rockchip,px30`)                         |
| Skärm                       | Kvadratisk **480×480**, cirka 160 dpi, enbart stående läge                                                                                                                                            | **750×1334** i stående läge, **240 dpi** (250 dpi med åsidosättning). Liggande läge finns. Cirka 1 cm smalare och längre än 86P. |
| Bygg-ID                     | Båda rapporterar `ro.product.model/device/name = px30_evb`, ett gemensamt namn på Rockchip-kretskortet som inte skiljer varianterna åt på ett tillförlitligt sätt                                     | Samma som 86P                                                                                                                    |
| `ro.product.version`        | Formatet `NSPanel86P_x.y.z` eller `s6_android_x.y.z`                                                                                                                                                  | `NSPanel120P_x.y.z` (OTA-kanal `nspanel-pro-ver120`, fullständig ROM-avbildning `SN_3326S_750X1334_…`)                           |
| OTA-format                  | Fullständig ROM-avbildning till och med **4.0.12**. Senare indexerade versioner levereras som differensuppdateringar eller appuppdateringar (se [firmwaresidan](/sv/hardware/firmware/nspanel-pro/)). | Samma som 86P                                                                                                                    |
| Firmware för närhetssensorn | **4.0.12 återställde graderade** mätvärden                                                                                                                                                            | Förblev **binär** i 4.x (modellerna har olika kärnor, se [Sensorer](#sensors-light-and-proximity-are-app-direct))                |

Båda har EFR32 Zigbee-radio, Android 8.1 (AOSP), arm64-v8a och samma förutsättningar för rootåtkomst och återställning enligt nedan. Verifierat på en 120P i drift (firmware `NSPanel120P_3.7.1`): `wm size` 750×1334, densitet 240, `ro.board.platform=rk3326`.

:::note
<span lang="en">This page does not recommend a firmware version in prose;</span> det genererade [firmwareindexet](/sv/hardware/firmware/) är den vägledande källan för firmwareversioner. Flashningsförfarandet har verifierats på hårdvara till och med **4.4.0**. Senare indexerade utgåvor har bara verifierats mot CDN och har aldrig flashats på en panel. Den 2026-08-14 täckte [Sonoffs offentliga ändringslogg](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) utgåvor till och med **4.6.0**. 4.6.2 och 4.8.0 hittades bara genom sökning på CDN, och 4.7.0 nämns bara i en [återkopplingstråd för eWeLink-användare](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789). Tråden är en diskussion och utgör inget utgivningsbesked. **4.5.3** är en ROM-differensuppdatering för 120P men bara en appuppdatering för 86P. **4.6.2** är en appuppdatering utan ROM-differens på någon av kanalerna. En uppgradering kan därför kräva flera steg. Om en version saknas i indexet hittades den inte vid sökningen. Eftersom CDN inte kan listas går det inte att dra slutsatsen att versionen saknas.

**Användare beskriver omstartsloopar på 4.5.1 och 4.5.2**, med cirka 10 till 60 minuter mellan omstarterna på båda modellerna. För 4.7.0 finns det rapporter i återkopplingstråden om anslutningsproblem för underenheter efter uppdatering. I vissa fall hjälpte en omstart, medan andra användare uppgav att problemen kvarstod. Problemen har varken reproducerats eller kvantifierats. Betrakta uppgifterna som obekräftade användarrapporter. Verifiera varje nyare utgåva på en panel innan du installerar den på flera. **4.0.12** är fortfarande det försiktiga valet om du vill låsa versionen vid en fullständig ROM-avbildning.
:::

<a id="firmware-quirks-by-version"></a>

### Avvikelser per firmwareversion

Beteendet skiljer sig mellan eWeLinks firmwareversioner. Den äldsta står först. `ro.product.version` är det **interna** ID:t (`NSPanel86P_x.y.z` eller `s6_android_x.y.z` på 86P och `NSPanel120P_x.y.z` på 120P). Versionsnumret som visas i eWeLink-appen (4.0.12, 4.5.x) är marknadsförings- eller OTA-numret. Identifiering och versionsberoende logik måste läsa `ro.product.version`.

| Firmware                                   | Beteende och avvikelser                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Åtgärd                                                                                                                                                                                                                                                                                               |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Äldre (före 1.3.2)**                     | Inget adb-reglage i appen, utvecklaralternativen går inte att nå från gränssnittet                                                                                                                                                                                                                                                                                                                                                                                                                                | Aktivera adb via den interna **OTG-porten** (öppna höljet). Se [Få adb- och rootåtkomst](#gaining-adb-and-root-access).                                                                                                                                                                              |
| **1.3.2 <span lang="en">and later</span>** | Aktiveringen av adb flyttades till eWeLink-appen                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Öppna _Device Settings_ i eWeLink, tryck på **Device ID** åtta gånger och använd utvecklarläget för adb.                                                                                                                                                                                             |
| **1.4 och senare**                         | Utvecklarläget **togs bort** från gränssnittet                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Aktivera adb genom att **bryta och återansluta strömmen fem gånger** under Sonoffs startanimering. Se [Få adb- och rootåtkomst](#gaining-adb-and-root-access).                                                                                                                                       |
| **3.5.1 (86P, verifierat)**                | Systemets förinstallerade WebView är **Chromium 107.0.5304.105**, för gammal för en modern Home Assistant-instrumentpanel. Andra firmwareversioner kan skilja sig åt.                                                                                                                                                                                                                                                                                                                                             | Använd den hanterade WebView-uppdateringen eller uppdatera manuellt med adb. Se [Uppdatera WebView först](#webview-update-this-first). Panelappen visar också en statusvarning för WebView-versioner före Chromium 110.                                                                              |
| **3.7.1 (120P, i drift)**                  | Referensversion                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | `wm size` 750×1334, densitet 240, `ro.board.platform=rk3326`.                                                                                                                                                                                                                                        |
| **4.0.0** (utrullning från 2025-09-19)     | Originalfirmwaren innehåller appbutiken F-Droid. Gränssnittet är märkbart snabbare.                                                                                                                                                                                                                                                                                                                                                                                                                               | Kontrollera att både **APP** och **OS** visar 4.0.0 eller senare.                                                                                                                                                                                                                                    |
| **4.0.12**                                 | Graderade närhetsvärden återställdes på **86P**. **120P förblir binär** (modellerna har olika kärnor).                                                                                                                                                                                                                                                                                                                                                                                                            | Det försiktiga valet för en låst version. Råvärdenas format beror på modell och firmware. Den guidade närhetsinställningen kalibrerar och normaliserar båda formerna. Se [Sensorer](#sensors-light-and-proximity-are-app-direct).                                                                    |
| **4.5.1 och 4.5.2**                        | **Många användarrapporter om omstartsloopar** (cirka 10 till 60 minuter, båda modellerna). 4.5.2 är bara en appuppdatering ovanpå 4.5.1.                                                                                                                                                                                                                                                                                                                                                                          | Senare utgåvor har ersatt dem. Lås till **4.0.12** <span lang="en">for maximum stability</span> eller testa en nyare utgåva på en panel först.                                                                                                                                                       |
| **4.5.3**                                  | Automatisk Matter-upptäckt och optimerad skärmhantering. ROM-differens för 120P, bara en appuppdatering för 86P.                                                                                                                                                                                                                                                                                                                                                                                                  | Inga belägg för omstartsloopar specifikt i 4.5.3. Senare utgåvor har ersatt den.                                                                                                                                                                                                                     |
| **4.6.0** (juni 2026)                      | **Local Web Portal** (`nspanelpro.local`, LAN-konfiguration, export till Home Assistant via MQTT Discovery och Matter Bridge). Vid granskning av CDN hittades differenser från 4.0.12, 4.4.0 och 4.5.1.                                                                                                                                                                                                                                                                                                           | Dokumenterad i Sonoffs offentliga ändringslogg. **4.6.2** är indexerad som en appuppdatering utan ROM-differens på någon av kanalerna. Någon 4.6.1 har inte hittats.                                                                                                                                 |
| **4.7.0** (juli 2026)                      | Diskuteras i eWeLinks återkopplingstråd men **saknas i Sonoffs offentliga ändringslogg**. Gäller paneler av Gen1 och Gen2. Användare rapporterar stöd för reläet Basic gen-5 (BASIC-1GS). På CDN hittades differenser från 4.0.12, 4.4.0, 4.5.1 och 4.6.0 för båda modellerna samt från 4.5.3 enbart för 120P.                                                                                                                                                                                                    | Användare rapporterar anslutningsproblem för underenheter. I vissa fall hjälpte en omstart, medan problemen i andra fall uppgavs kvarstå. Rapporterna är obekräftade. Verifiera på en panel före bredare utrullning.                                                                                 |
| **4.8.0** (augusti 2026)                   | **Inget utgivningsbesked och ingen ändringslogg har hittats**. Utgåvan hittades genom sökning på CDN. En eWeLink-medarbetare skrev i [tråden om färdplanen](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) 2026-07-16 att utgåvan planerades till augusti och bekräftade en funktion, ett alternativ för automatisk paneluppdatering via eWeLink-appen. På CDN hittades differenser från 4.0.12, 4.4.0, 4.5.1, 4.6.0 och 4.7.0 för båda modellerna samt från 4.5.3 enbart för 120P. | Resten av innehållet är okänt och ingen återkopplingstråd har hittats. Stabiliteten är därför ännu inte bedömd. **Om alternativet för automatisk uppdatering levereras aktiverat kan panelen installera firmware utan tillsyn**. Kontrollera inställningen innan du förlitar dig på en låst version. |
| **4.9.x** (`4.9.0` / `4.9.5` / `4.9.6`)    | `com.eWeLinkControlPanel` lägger till en inbyggd **BTHome BLE-gateway** (`BTHomeService` / `BTHomeBleHandler` med Androids `BluetoothLeScanner` och en brygga via `127.0.0.1:1884`), utöver Matter-styrenheten (`ChipDeviceController`) och uppgraderad Zigbee2MQTT i Termux (`ember`-adapter, EmberZNet `8.0.2.0` / EZSP v14).                                                                                                                                                                                   | **Samtidig BLE-användning:** Om du kör en Bluetooth-proxy eller en annan BLE-skanner på panelen, inaktivera `com.eWeLinkControlPanel` så att BTHome-skannern, Matter-styrenheten och Termux Zigbee-övervakning med 60 sekunders intervall inte konkurrerar om BLE-skanningsplatser.                  |

:::note
Avvikelserna gäller de ursprungliga 86P och 120P. [NSPanel Pro Gen2 86](/sv/hardware/panels/sonoff/nspanel-pro-gen2-86/) (RK3326-**S**, två reläer, EFR32**MG24**) har en egen sida. Sonoff använder samma serie firmwareversioner för Gen1 och Gen2 (4.7.0 gäller båda). Uppgifterna om den ursprungliga modellen behöver ändå kontrolleras för Gen2.
:::

En ägare som misstänkte att panelen hade ett **S6E**-kort rapporterade skalprompten `px30_evb` och produktversionen `s6_android_1.0.2` efter att ha flashat en firmwareavbildning. Värdena beskriver avbildningen som flashades. Seaky hittade motsvarande SystemUI-kod, tjänstekod och SELinux-inställningar i en jämförelse mellan en **T6E** med 3.3.5 och en NSPanel Pro 86P med 3.7.0. ([S6E-rapport](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852), [produktversion](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [T6E-jämförelse](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918))

En ägare som identifierade sin panel som en **S6** rapporterade att samma firmwareversion för Zigbee-radion visades efter flashning med NSPanel Pro 3.0 OTA. Kompatibiliteten på S6E och T6E är fortfarande obekräftad. Seaky varnar för att det kan bli fel när en Sonoff-uppdatering installeras, eller att en annan T6E-variant kan bli omöjlig att starta. Använd firmware för exakt den modell du har. ([Rapport om flashning av S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944), [diskussion om T6E-firmware](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

[**Smatek S9E**](/sv/hardware/panels/smatek/s9e/) och [**Tuya TPA10**](/sv/hardware/panels/tuya/tpa10/) (RK3566, Cortex-A55, Android 11) har annan hårdvara.

:::danger
Identifieringen får inte förlita sig på `ro.product.model`, eftersom båda varianterna rapporterar `px30_evb`. Använd `ro.product.version`, uppgifter om skärmen <span lang="en">or `ro.board.platform`</span> för att skilja 86P från 120P. Även närhetssensorns beteende varierar med modell och firmware. Den guidade närhetsinställningen kalibrerar därför de aktuella värdena och sparar resultatet utan att välja en firmwarespecifik klassificerare.
:::

<a id="gaining-adb-and-root-access"></a>

## Få adb- och rootåtkomst

NSPanel Pro har **inget adb-lösenord**, till skillnad från TPA10. Den levereras med ett `userdebug`-bygge med testnycklar (`ro.debuggable=1`), så `adb root` fungerar och `/system` kan monteras om. Det svåra är att _komma åt_ utvecklaralternativen, eftersom eWeLinks firmware döljer dem på olika sätt beroende på version. Anvisningarna bygger på blakadders guider ([manuell appinstallation](https://blakadder.com/nspanel-pro-sideload/), [dolda funktioner](https://blakadder.com/nspanel-pro-secrets/)).

**Första anslutningen (86P och 120P).** Firmwaren avgör om nätverks-ADB på TCP-port 5555 går att aktivera utan dator. Inget allmängiltigt reglage på panelen har bekräftats. Vägen via utvecklarläget i eWeLink nedan är dokumenterad för de angivna versionerna, men visar inte att TCP5555 kan användas på alla senare versioner. Om nätverks-ADB saknas använder du den dokumenterade USB-vägen för din firmware. Rootkommandon ger inte den första åtkomsten.

**1. Aktivera adb.** Välj tillvägagångssätt efter firmwareversion:

- **Äldre firmware:** öppna höljet (ta bort skruvarna på baksidan och koppla loss pekskärmens kontakt) för att komma åt OTG-porten och anslut en dator. adb fungerar direkt via USB.
- **Firmware 1.3.2 <span lang="en">and later</span>:** öppna panelens _Device Settings_ i **eWeLink-appen**. Tryck på **Device ID** åtta gånger för att aktivera utvecklarläget, vilket återställer adb.
- **Firmware 1.4 och senare** (utvecklarläget borttaget): bryt och återanslut strömmen **fem gånger** under Sonoffs startanimering för att tvinga fram en start i återställningsläget. Kör `adb install ultra-small-launcher.apk` medan det läget är tillgängligt. Efter omstarten ställer du in den startappen som standard. Öppna sedan _Settings, System, About tablet, Build number_ och tryck sju gånger på byggnumret för att aktivera utvecklaralternativen igen och slå på USB-felsökning.

**2. Byt till adb via nätverket** så att höljet kan vara stängt:

<div lang="en">

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # survive reboot (service prop resets)
```

</div>

**3. Aktivera rootåtkomst.** Eftersom bygget är `userdebug` ger `adb root` direkt ett adbd-skal med rootåtkomst. Panelappen anropar `su` från sin sandlåda, så installera en beständig `su` i `/system`. Den testade versionen är **SuperSU `su` 2.76** i `/system/xbin/su`:

<div lang="en">

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

</div>

:::danger
Inaktivera eWeLink-apparna (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`) först **när** adb och `su` fungerar tillförlitligt och du kan gå till startskärmen och navigera bakåt på ett annat sätt. Panelappens navigeringsåtgärder täcker det. eWeLinks **Zigbee-gateway** är oberoende av apparna och fortsätter att köras. Hantera den med [reglaget för Zigbee-routern](#zigbee-gateway) i stället för att ta bort den.
:::

<a id="webview-update-this-first"></a>

## Uppdatera WebView först

På en 86P som nyligen hade flashats med firmware `3.5.1` (bygge `164637`) verifierades `com.android.webview` **107.0.5304.105** (Chromium 107). Den versionen är för gammal för att återge en aktuell Home Assistant-instrumentpanel. Andra firmwareversioner och modeller kan skilja sig åt. Kontrollera därför vilken WebView-leverantör som är installerad innan du avgör om en uppdatering behövs. De arkiverade OTA-differenspaketen innehåller ingen WebView-APK, så versionen lästes av med `dumpsys webviewupdate` på panelen i drift. Efter uppdatering via adb kör det exemplaret Chromium **138**. Installation och uppdatering av panelappen via Home Assistant kan installera en verifierad, kompatibel WebView. Om försöket inte slutförs väljer du **Try again** i panelens reparationsärende för att fortsätta. Som manuell reservväg kan du uppdatera via adb. Se [Uppdatera systemets WebView](/sv/hardware/guides/update-the-webview/#manual-fallback).

<a id="led"></a>

## Lysdiod

På det här exemplaret hittades ingen RGB-nod under `/sys/class/leds` och ingen `/dev/ledjni`. Därmed har **ingen RGB-lysdiod som kan styras av en app eller via sysfs kartlagts** på NSPanel Pro (jämför TPA10:s `avsux`-nod och WF1589T:s `/dev/ledjni`). Ljusstyrkan och bakgrundsbelysningen använder Androids standardgränssnitt.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Appen läser ljus och närhet direkt

På TPA10 kräver temperatur och luftfuktighet rootåtkomst. NSPanel Pro exponerar sin kombinationssensor från Sensortek genom standardgränssnittet `SensorManager`: `android.sensor.light`, `android.sensor.proximity` och `android.sensor.accelerometer`. En vanlig app kan läsa alla tre utan rootåtkomst. Panelappen läser ljus och närhet direkt. Panelen saknar temperatur- och luftfuktighetssensor.

:::note
**Närhetsvärdena beror både på firmware och modell.** Sensortek STK3A5x sitter i ett urtag i det övre kretskortet bakom täckglaset. Basnivån i vila skiljer sig mycket mellan exemplar (cirka 1000 på ett och cirka 4000 på ett annat). Det är den _relativa_ förändringen som spelar roll, så en hög basnivå i vila är normal. Fram till ungefär firmware **3.3** rapporterar sensorn ett graderat värde med cirka 50 ms mellanrum. Från omkring **3.3 till 3.4** gick kärndrivrutinen över till binära värden, 0 eller 1. **4.0.12 återställde graderade värden enbart på 86P**. **120P förblev binär**. Den guidade närhetsinställningen kalibrerar båda signaltyperna och sparar resultatet. Panelen normaliserar sedan det användbara intervallet mellan panelerna, så profilerna behöver inga firmwarespecifika tröskelvärden eller klassificerare för graderade och binära signaler. (Källor bland ärendena för seakys verktyg: [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) och [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262).)
:::

<a id="bound-ic-devices"></a>

### Anslutna I²C-enheter

| I²C-adress          | Drivrutin eller namn          | Funktion                                                               |
| ------------------- | ----------------------------- | ---------------------------------------------------------------------- |
| `0-0020`            | `rk809`                       | PMIC                                                                   |
| `1-001a` / `1-005a` | `CST226` / `CST226SE`         | Kapacitiv pekskärmsstyrenhet från Hynitron                             |
| `2-003c`            | `tp`                          | Pekskärm                                                               |
| `2-0046`            | `ls_stk3a5x` och `ps_stk3a5x` | Kombinerad sensor för omgivningsljus och närhet, Sensortek **STK3A5x** |
| `2-0047`            | `ls_stk3x3x` och `ps_stk3x3x` | Ljus- och närhetssensor, Sensortek **STK3x3x** (alternativ komponent)  |

En ägare rapporterar följande skillnader på två exemplar av [NSPanel Pro Gen2 86](/sv/hardware/panels/sonoff/nspanel-pro-gen2-86/): ljus och närhet är `ls_stk3acx` och `ps_stk3acx` på `2-0048`, och pekskärmen är `chsc_cap_touch` på `1-002e`.

## Zigbee-gateway

NSPanel Pro har en inbyggd **Silicon Labs EFR32 Zigbee 3.0-radio** på UART `/dev/ttyS5`. Tillverkarens värdstack (`/vendor/bin/siliconlabs_host/zgateway`) styr den via en lokal MQTT-broker. eWeLink-apparna använder samma stack, vilket gör att panelen levereras som en Zigbee-hubb för eWeLink.

Panelappen hanterar gatewayen direkt. `switch.<panel>_zigbee_router` gör panelen till en Zigbee-**router** som utökar ditt befintliga mesh-nät (den startar gatewayen och säkerställer rollen Repeater). När du stänger av reglaget igen stoppas gatewayen och radion frigörs. <span lang="en">It works over the local broker, with no credentials and no direct `ttyS5` handling.</span> Panelen visas då som en vanlig router hos din ZHA- eller Zigbee2MQTT-koordinator.

:::note
Rollbyte **är ingen omflashning**. Det finns inget steg med `.gbl` eller bootloader, <span lang="en">it only sets the EZSP node type.</span> Se [Säkerhetskopiera och återställ firmware](/sv/hardware/guides/firmware-backup-and-restore/) för firmwarearbete på partitionsnivå.
:::

:::note
**Ingen Thread Border Router är dokumenterad eller kartlagd.** Tillverkarens installerade stack använder EFR32 som en Zigbee-NCP. Kretsen EFR32MG21 stöder flera protokoll, men det visar inte att panelen har Thread-firmware eller en gränsrouter. Sonoff dokumenterar en Matter Bridge.

**I firmware 4.x gjordes Zigbee-stacken om.** En granskning från användare hittade en avknoppning av Zigbee2MQTT, ett ändrat lokalt MQTT-lösenord och en annan startsekvens. [Sonoff dokumenterar hur man växlar mellan koordinator och router](https://sonoff.tech/blogs/news/nspanel-pro-v4-3-0-central-heating-redefining-whole-home-temperature-automation) i aktuell firmware. Panelappens styrning via den lokala brokern byggdes för 3.x och tidigare och **kan behöva anpassas för 4.x**. (Källor: ärendena [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) och [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255) för seakys verktyg samt [ärende 3 för roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3).)
:::

:::caution
**En användare har bekräftat ett fel i tillverkarens äldre Zigbee-övervakare på NSPanel Pro 120 med originalfirmware 3.8.0.** Firmware med den rekursiva tilldelningen till `LD_LIBRARY_PATH` som beskrivs i [användarens ärende](https://github.com/panel-assistant/android/issues/34) kan göra att alla externa kommandon som övervakaren startar till slut misslyckas med `E2BIG`. Då kan övervakaren förbruka en hel CPU-kärna och sluta återstarta en `zgateway` som har stannat. En omstart löser problemet tillfälligt. Se [Prestandajustering](/sv/manage/performance/) för underlaget och kraven på en säker åtgärd. Användarens lösning har inte verifierats oberoende. Vid användarnas granskning av 4.0.12 och 4.6.0 hittades inte den felaktiga tilldelningen.
:::

<a id="requirements-firmware-220-or-later"></a>

### Krav på firmware 2.2.0 eller senare

Värdstacken är **tillverkarens egen** gateway från eWeLink och Sonoff. Versionen motsvarar panelens firmware (till exempel `sonoff-v3.5.4`). Zigbee-**routerläget** kom med **NSPanel Pro firmware 2.2.0** (2023, i eWeLink-appen under _Device Settings, Pilot Features, Zigbee Mode_). Den lokala värdstacken fick stöd för repeaterrollen i gatewaypaket 1.1.9. I praktiken gäller följande.

- **Gatewayen finns** (firmware 2.2.0 eller senare, eller manuellt installerad). Panelappen identifierar den och publicerar `switch.<panel>_zigbee_router`. <span lang="en">Turn it on and the panel joins your coordinator as a router.</span>
- **Gatewayen saknas** (mycket gammal firmware som aldrig har konfigurerats). Reglaget **visas inte**, eftersom det kräver gatewayens startskript. Uppdatera till firmware 2.2.0 eller senare.

Panelappen **styr** gatewayen. Det är eWeLinks programfil och panelappen varken levererar eller installerar den. Firmware 4.x lägger till en Matter-brygga och kan exportera Zigbee-enheter till Home Assistant via MQTT Discovery, som alternativ till routerrollen.

<a id="gateway-health-and-automatic-containment"></a>

### Gatewayens hälsa och automatisk begränsning vid fel

På en panel med Zigbee rapporterar `sensor.<panel>_zigbee_gateway_health` tillverkarstackens status oberoende av routerreglaget. En okonfigurerad originalgateway syns därför även när panelappen saknar tillåtelse att stoppa den.

När du uttryckligen slår på routerreglaget ger panelappen gatewayen 15 minuter för att starta och parkoppla. Därefter kontrollerar appen en gång per minut om något av två felmönster uppstår. Det första är ett uttryckligen ogiltigt eller oanslutet nätverk i kombination med mer än 50 % av en CPU-kärna vid fem mätningar i följd. Det andra är minst tre byten av gatewayens process-ID inom tio minuter. En ansluten router med ihållande hög CPU-användning utlöser bara en varning och fortsätter att köras. Okända 4.x-varianter eller avsaknad av firmwarespecifika belägg för nätverksanslutning ger det säkra tillståndet `unknown`.

När du slår på Zigbee-routerreglaget begärs Repeater-läget uttryckligen, även om tillverkarens gateway redan körs. <span lang="en">so turning it on while your ZHA or Zigbee2MQTT coordinator permits joining acts as a fresh join attempt without starting a second gateway supervisor.</span>

På fliken **Konfigurera** finns åtgärden **Begär anslutning** direkt under Zigbee-routerreglaget. Bara reglaget slår på eller av routern. Tillåt anslutningar i ZHA eller Zigbee2MQTT, begär sedan anslutning och bekräfta att koordinatorn tar emot anslutningar. Åtgärden begär Repeater-läget på nytt, startar en ny tidsfrist på 15 minuter och frågar efter hälsostatusen. Panelen startas inte om. I Panel Assistant 1.1 med firmware 4.x ber åtgärden även gatewayen att söka efter ditt nätverk, något routerreglaget inte gör. Använd **Begär anslutning** för att ansluta en panel med 4.x. Knappen är otillgänglig när routern är avstängd, redan ansluten eller väntar efter en nyligen gjord begäran.

Om en aktiverad gateway fortfarande saknar anslutning efter tidsfristen visas en ihållande varning på instrumentpanelen och fliken **Installera**, med länk till åtgärden på fliken **Konfigurera**. Lämna den inte i det läget, eftersom upprepade anslutningsförsök kan belasta processorn kraftigt. Anslut panelen som router eller slå av Zigbee-routerreglaget.

Om en konfigurerad äldre gateway uppfyller ett av felvillkoren stänger panelappen av routerreglaget beständigt och gör ett avgränsat försök att begränsa felet. Åtgärden för tillverkarens stack får bara rikta sig mot Sonoffs övervakare, `zgateway` och den tillhörande lokala brokern. Om en process inte går att stoppa tas funktionen som startar om den bort där det går. Kvarvarande gatewayprocesser får lägre prioritet med nice 19 och flyttas till Androids cpuset för bakgrundsprocesser. Om du slår på routerreglaget senare får gatewayen en ny tidsfrist och ett nytt försök.

Hälsoattributen innehåller firmware- och produktversion, gatewayens uppbyggnad och paketversion, nätverksanslutning och roll, avrundad CPU-användning för gatewayen och övervakaren, antalet omstarter på senare tid och resultatet av begränsningen. De innehåller aldrig Zigbee-nätverksnyckeln, den lokala brokerns råa inloggningsuppgifter, radions MAC-adress eller gatewayens råa `netinfo`.

<a id="migrating-from-nspaneltools"></a>

### Byt från NSPanelTools

Om NSPanelTools installerade Sonoff-gatewayen på en äldre panel finns värdstacken i `/vendor` kvar även när du tar bort NSPanelTools. Ta bort NSPanelTools innan du aktiverar skärm- och sensorstyrning i Panel Assistant för att undvika dubbla åtgärder. Panel Assistant kan styra den befintliga gatewayen. Om Zigbee-routerreglaget är på startar Panel Assistant gatewayen vid uppstart även om det tidigare startkommandot har tagits bort.

<a id="ezsp-host-stack-internals"></a>

### Så fungerar EZSP-värdstacken

I tillverkarens äldre stack (3.x och tidigare) kör radion **EZSP NCP-firmware** (EFR32MG21, EZSP v8). `zgateway` är EZSP-_värdprogrammet_ i `/vendor/bin/siliconlabs_host/`. Dess egen övervakare `guard_process.sh` håller igång programmet (en loop var femte sekund, startad vid uppstart). En **lokal mosquitto-broker** på `127.0.0.1:1883` förmedlar styrningen. Brokern tillåter anonym åtkomst eftersom raden `password_file` är bortkommenterad i `mosquitto.conf`. 4.x-stacken skiljer sig enligt beskrivningen ovan.

- Rollstatus: `zigbee/system/network-role/information` returnerar `{"role":"Repeater"|"Coordinator"}`
- Rollbyte: publicera `{"role":"Repeater"}` till `zigbee/system/network-role/switch`

"Repeater" är routerläget som utökar ett befintligt mesh-nät. Rollen finns kvar i NCP:ns icke-flyktiga minne. Tillverkarens `zgateway` finns kvar om eWeLink-_apparna_ tas bort, eftersom den ligger i `/vendor` utanför APK-paketen.

För att köra en självständig Zigbee2MQTT- eller ZHA-koordinator _på själva panelen_, se [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee), som ersätter värdstacken. Den kräver mer resurser och använder en annan metod än panelappen.

<a id="access-model-summary"></a>

## Så nås hårdvaran

- **Ljus, närhet och accelerometer:** appen läser dem direkt (`SensorManager`).
- **Ljusstyrka, viloläge, navigering och talsyntes:** Androids standardgränssnitt (`su` för att släcka bakgrundsbelysningen helt).
- **Lysdiod:** ingen kartlagd.
- **Zigbee:** EFR32-radion styrs via gatewayens lokala broker på enheten (`switch.<panel>_zigbee_router`).
- **Radio:** Zigbee 3.0, Wi-Fi och Bluetooth.

<a id="performance-expectations"></a>

## Förväntad prestanda

NSPanel Pro har **begränsad CPU-kapacitet och RAM** för avancerade instrumentpaneler.

- I vila körs den på 408 MHz och använder cirka 500 MB RAM. En tung instrumentpanel belastar både processor och minne hårt.
- **2 GB RAM är den främsta begränsningen.** Instrumentpanelens WebView, Android och bakgrundsapparna konkurrerar om minnet. Stora instrumentpaneler med många kort, stora bilder, långa historikdiagram eller resurskrävande anpassade kort gör att WebView laddas om och att gränssnittet hackar.
- Med A35-kärnorna går sidbyten och animeringar märkbart långsammare än på paneler med A55 eller A72.

Med den inbyggda renderaren börjar du med det automatiska filtret för instrumentpanelens entiteter enligt [Prestandajustering](/sv/manage/performance/). Då slipper panelen bearbeta tillstånd som aldrig visas. Använd sedan prestandakorten på fliken **Kontrollpanel** för att hitta återstående tunga vyer, minnesbrist eller temperaturbegränsningar innan du förenklar instrumentpanelen.
