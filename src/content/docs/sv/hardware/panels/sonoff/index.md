---
title: Sonoff NSPanel Pro
description: Hårdvarufakta om de ursprungliga Sonoff NSPanel Pro 86P och 120P, paneler med Rockchip PX30 och inbyggd Zigbee-radio.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
vendor: Sonoff
panelIndex: true
sidebar:
  label: Översikt
  order: 0
---

[Aktivera adb](#gaining-adb-and-root-access) i eWeLink-appen på telefonen och [installera sedan panelappen](/sv/install/installing-ha-paneld/).

Den här sidan gäller **[86P](/sv/hardware/panels/sonoff/nspanel-pro-86p/)** och **[120P](/sv/hardware/panels/sonoff/nspanel-pro-120p/)**, men inte **[NSPanel Pro Gen2 86](/sv/hardware/panels/sonoff/nspanel-pro-gen2-86/)** med två reläer.

<a id="gaining-adb-and-root-access"></a>

## Få adb- och rootåtkomst

:::caution
**På ett exemplar av 120P startade en fabriksuppdatering när panelen fick ström via USB-porten. Uppdateringen raderade panelens appar och inställningar.** Prova först via eWeLink på en 120P. Använd bara USB om du är beredd att konfigurera panelen på nytt.
:::

Med adb kan en dator eller Home Assistant installera appar på panelen. Det finns **inget adb-lösenord**. Innan du utför ett steg med ett `adb`-kommando behöver du [installera adb på datorn](/sv/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="1-turn-on-adb"></a>

### 1. Aktivera adb

**Om du har firmware 1.3.2 eller senare eller inte vet vilken version du har:**

1. Koppla panelen till ditt eWeLink-konto.
2. Öppna panelens _Enhetsinställningar_ i **eWeLink-appen** på telefonen, inte på panelen.
3. Tryck på **Enhets-ID** åtta gånger eller tills _Utvecklarläge_ visas.
4. Aktivera adb där.

I vissa firmwareversioner aktiveras även adb via nätverket, så att höljet kan vara stängt.

Kontrollera genom att köra `adb connect <panel-ip>:5555` på datorn. Panelens adress finns i routerns lista över anslutna enheter.

Om anslutningen lyckas hoppar du över kommandona i steg 2. Annars följer du USB-anvisningarna för äldre firmware. På en 120P kan de stegen radera panelens appar och inställningar.

**Äldre firmware:** använd USB-porten inuti höljet.

1. Bryt nätströmmen med säkringen i elcentralen. Låt nätströmmen vara avstängd så länge panelen är ansluten till en dator.
2. På 86P tar du bort skruvarna på baksidan och kopplar loss pekskärmens kontakt. Porten sitter bakom bakstycket och kretskortet.
3. Anslut datorn via USB. På en 120P kan det radera panelens appar och inställningar.

Även på 120P sitter porten inuti höljet, men steg 2 beskriver bara 86P.

**Bara om utvecklarläget saknas i eWeLink-appen** (rapporterat för vissa firmwareversioner från 1.4) behöver du tvinga panelen att starta i återställningsläge. **Detta raderar panelens appar och inställningar.** Panelens firmware återställs också till versionen på återställningspartitionen, ofta den äldre version som panelen levererades med.

1. Hämta [Ultra Small Launcher](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) till datorn.
2. Bryt nätströmmen med säkringen i elcentralen, öppna sedan höljet och anslut en dator via USB. Låt nätströmmen vara avstängd så länge datorn är ansluten.
3. Bryt och återanslut strömmen till panelen **fem gånger** under Sonoffs startanimering. Använd aldrig säkringen i elcentralen för detta medan höljet är öppet.
4. Kör `adb install ultra-small-launcher.apk` medan panelen startar i återställningsläge.
5. Efter omstarten väljer du den appen som standardapp för startskärmen.
6. Gå till _Inställningar, System, Om surfplattan, Versionsnummer_ och tryck sju gånger på versionsnumret. Aktivera sedan USB-felsökning.

<a id="2-switch-to-network-adb"></a>

### 2. Byt till adb via nätverket

Kör följande kommandon på datorn medan adb fungerar via USB:

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # keep network adb on after a restart
```

Om du vill installera en egen app kör du `adb -s <panel-ip>:5555 install your-app.apk`.

<a id="3-root"></a>

### 3. Rootåtkomst

Rootåtkomst är valfri. Panelappen [kan installeras och köras utan rootåtkomst](/sv/hardware/guides/root-access/#what-root-is-for). På den här panelen kan appen med rootåtkomst släcka bakgrundsbelysningen helt.

Rootåtkomsten är permanent och finns kvar även efter en fabriksåterställning. Paneler med rootåtkomst som är registrerade hos eWeLink [förlorar också vissa molnfunktioner för gott](/sv/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

För att få rootåtkomst behöver panelappen en permanent installation av `su`, programmet som ger appar rootåtkomst. Den testade versionen är **SuperSU `su` 2.76**:

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

Inaktivera inte eWeLink-apparna (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`) förrän både adb och `su` fungerar tillförlitligt. Du behöver också ett annat sätt att gå till startskärmen och navigera bakåt, till exempel panelappens navigeringsåtgärder. Med firmware 4.x kan Zigbee-gatewayen förbli avstängd om du inaktiverar `com.eWeLinkControlPanel` utan att [reglaget för Zigbee-routern](#zigbee-gateway) är på.

Källor är blakadders guider om [manuell appinstallation](https://blakadder.com/nspanel-pro-sideload/) och [dolda funktioner](https://blakadder.com/nspanel-pro-secrets/).

<a id="webview-update-this-first"></a>

## Uppdatera WebView först

Systemets WebView visar din instrumentpanel. Installation och uppdatering av panelappen via Home Assistant kan installera en verifierad, kompatibel version av WebView.

Om uppdateringen inte slutförs väljer du **Försök igen** i panelens reparationsärende för uppdateringen. Som [manuell reservlösning](/sv/hardware/guides/update-the-webview/#manual-fallback) kan du uppdatera via adb.

En 86P med firmware 3.5.1 levererades med Chromium 107 (`107.0.5304.105`), som är för gammal för en aktuell Home Assistant-instrumentpanel. Efter en uppdatering via adb kör den Chromium 138. Kontrollera först vilken version som är installerad.

<a id="variants-86p-and-120p"></a>

## Varianterna 86P och 120P

|                                   | 86P                                                               | 120P                                                                          |
| --------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Skärm                             | Kvadratisk **480×480**, cirka 4 tum, 160 dpi, enbart stående läge | **750×1334** i stående läge, 240 dpi (åsidosatt till 250), även liggande läge |
| Krets                             | Rockchip **PX30**                                                 | Rockchip **RK3326-S**, samma familj                                           |
| `ro.product.version`              | `NSPanel86P_x.y.z` eller `s6_android_x.y.z`                       | `NSPanel120P_x.y.z`                                                           |
| Fullständiga firmwareavbildningar | Till och med **3.0.0** samt **4.0.12**                            | Endast **4.0.12**                                                             |

Båda har följande:

- Android 8.1 (API 27), arm64-v8a, 2 GB RAM och cirka 3,5 GB lagringsutrymme i `/data`
- Zigbee 3.0, Wi-Fi och Bluetooth, men varken NFC, IR, Ethernet eller mobilnät
- mikrofon och högtalare som fungerar med [röstassistenten](/sv/manage/voice-assistant/)

Båda anger `px30_evb` som modell. Skilj dem åt med hjälp av skärmstorleken eller kör `adb shell getprop ro.product.version`.

<a id="firmware-quirks-by-version"></a>

### Avvikelser per firmwareversion

För båda modellerna är det försiktiga valet att stanna på **4.0.12**. Prova nyare versioner på en panel först. Flashning har bara testats på hårdvara till och med **4.4.0**.

Tabellen använder versionsnumren i eWeLink-appen, inte `ro.product.version`.

| Firmware            | Ändringar                                                                                                                                                                                                                                   | Åtgärd                                                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **1.4 och senare**  | Enligt rapporter togs utvecklarläget bort, men ägare uppger att det fungerar på 1.7.0 och 3.4.0. Det finns kvar i de 4.x-versioner som har granskats                                                                                        | [Prova eWeLink-appen först](#gaining-adb-and-root-access). Reservlösningen **raderar panelens appar och inställningar**. |
| **4.0.0**           | Innehåller appbutiken F-Droid                                                                                                                                                                                                               | Kontrollera att både **APP** och **OS** visar 4.0.0 eller senare.                                                        |
| **4.5.1 och 4.5.2** | Många ägare rapporterar omstartsloopar på båda modellerna, med cirka 10 till 60 minuter mellan omstarterna. Problemet har inte kunnat återskapas här                                                                                        | Använd 4.0.12 eller testa en senare version på en panel.                                                                 |
| **4.5.3**           | Automatisk upptäckt av Matter-enheter. Uppdaterar systemets firmware på 120P men bara apparna på 86P                                                                                                                                        | Inga belägg för omstartsloopar specifikt i den här versionen.                                                            |
| **4.6.0**           | Lokal webbportal på `nspanelpro.local`. Där finns både export via MQTT Discovery till Home Assistant och Matter Bridge, som båda [infördes i 4.1.0](/sv/hardware/firmware/nspanel-pro/)                                                     | 4.6.2 uppdaterar bara apparna.                                                                                           |
| **4.7.0**           | Styrning av strömbrytaren BASIC-1GS från skärmen. [Ägare rapporterar](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) anslutningsproblem för underenheter. Uppgifterna är obekräftade                                         | En omstart löste problemet för vissa ägare, men inte för alla.                                                           |
| **4.8.0**           | Skärmrotation, fler Zigbee-enheter och styrning av Smart Security från Home Assistant. Personal på eWeLink [beskrev ett alternativ för automatisk uppdatering](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) | Stabiliteten är okänd. Kontrollera inställningen för automatisk uppdatering, annars kan panelen uppdatera sig själv.     |
| **4.9.x**           | `com.eWeLinkControlPanel` lägger till en Bluetooth-gateway för BTHome                                                                                                                                                                       | Om panelen kör en Bluetooth-proxy ska du inaktivera den appen. Läs först [när det är säkert att göra det](#3-root).      |

Se [Sonoffs ändringslogg](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) för versionsinformation och [Firmware för NSPanel Pro](/sv/hardware/firmware/nspanel-pro/) för nedladdningar och flashning. Läs [Säkerhetskopiera och återställ firmware](/sv/hardware/guides/firmware-backup-and-restore/#per-panel-notes) innan du byter firmware. Använd inte `rkdeveloptool` på den här panelen.

Använd firmware för exakt den modell du har. Tuya S6E och T6E har annan hårdvara och kompatibiliteten med dem är obekräftad. Seaky varnar för att en Sonoff-uppdatering [kan göra en annan T6E-variant omöjlig att starta](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643). Se ägarnas rapporter om [S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852) och [S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944).

## Zigbee-gateway

Med panelappen installerad kan panelen fungera som Zigbee-**router** och utöka ditt befintliga ZHA- eller Zigbee2MQTT-nätverk. Det kräver firmware **2.2.0 eller senare**, som innehåller Sonoffs egen programvara för Zigbee-gatewayen. Utan den visas inte reglaget nedan.

1. Tillåt anslutningar i ZHA eller Zigbee2MQTT.
2. Slå på `switch.<panel>_zigbee_router`.
3. Med firmware 4.x väljer du även **Begär anslutning** på fliken Konfigurera i panelappen. I de versionerna räcker det inte att slå på reglaget för att söka efter ett nätverk.

Panelen visas sedan som router i ZHA eller Zigbee2MQTT. Om den inte har anslutit efter 15 minuter försöker du igen eller slår av reglaget. Upprepade anslutningsförsök kan belasta processorn kraftigt.

Med firmware 3.x och tidigare kan panelappen slå av reglaget om gatewayen inte fungerar som den ska. Sensorn `sensor.<panel>_zigbee_gateway_health` visar gatewayens status. Om appen inte känner igen gatewayens uppbyggnad i 4.x visas `unknown`.

Panelappen stöder gatewayens uppbyggnad i 4.0.12. En senare 4.x-version kan kräva en uppdatering av appen. Användarrapporter finns i ärendena [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) och [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255) för seakys verktyg.

Ingen Thread Border Router är dokumenterad för den här panelen.

**Hög CPU-användning med originalfirmware 3.8.0:** en ägare [bekräftade ett fel i tillverkarens Zigbee-övervakare](https://github.com/panel-assistant/android/issues/34) på en 120P. Felet kan belasta en hel CPU-kärna och hindra Zigbee från att återhämta sig. En omstart hjälper bara tillfälligt.

När användare granskade 4.0.12 och 4.6.0 hittade de inte felet. Panelappen kan varna dig när den upptäcker felet. Läs [Prestandajustering](/sv/manage/performance/) innan du försöker åtgärda det.

**Om du byter från NSPanelTools:** ta bort NSPanelTools innan du aktiverar skärm- och sensorstyrning i Panel Assistant. Om NSPanelTools installerade en gateway i `/vendor` finns den kvar och kan användas av Panel Assistant.

Om du i stället vill köra en fullständig Zigbee2MQTT- eller ZHA-koordinator på panelen, se [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee). Den ersätter tillverkarens gateway.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Sensorer: appen läser av ljus och närhet direkt

Panelappen läser av ljus och närhet utan rootåtkomst. Panelen har även en accelerometer men saknar temperatur- och luftfuktighetssensor.

Kör den guidade närhetsinställningen eftersom mätvärdena skiljer sig mellan exemplar, modeller och firmwareversioner. Ett högt värde i vila är normalt.

- **Äldre firmware:** graderade mätvärden.
- **Från någon gång kring 3.0.0–3.4 (uppgifterna går isär) fram till 4.0.12:** oftast bara nära eller långt borta. En 86P-ägare fick fortfarande graderade mätvärden med 3.7.0.
- **4.0.12:** återigen graderade mätvärden på 86P. På 120P visas fortfarande bara nära eller långt borta.

Källor är ärendena [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) och [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262) för seakys verktyg.

<a id="led"></a>

## Lysdiod

Ingen styrbar RGB-lysdiod har hittats.

<a id="performance-expectations"></a>

## Förväntad prestanda

Den här panelen har [lägst prestanda](/sv/hardware/#performance-comparison) bland panelerna med fullt stöd. Stora instrumentpaneler med många kort, stora bilder eller långa historikdiagram kan hacka och laddas om. Börja med det automatiska filtret för instrumentpanelens entiteter enligt [Prestandajustering](/sv/manage/performance/).

<a id="also-sold-as"></a>

## Säljs även som

NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro Gen1, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro-ver120.
