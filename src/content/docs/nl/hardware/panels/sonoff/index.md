---
title: Sonoff NSPanel Pro
description: Hardwaregegevens van de oorspronkelijke Sonoff NSPanel Pro 86P en 120P, Rockchip PX30-panelen met een ingebouwde Zigbee-radio.
vendor: Sonoff
panelIndex: true
sidebar:
  label: Overzicht
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

[Schakel adb in](#gaining-adb-and-root-access) via de eWeLink-app op je telefoon en [installeer daarna de paneel-app](/nl/install/installing-ha-paneld/).

Deze pagina gaat over de **[86P](/nl/hardware/panels/sonoff/nspanel-pro-86p/)** en de **[120P](/nl/hardware/panels/sonoff/nspanel-pro-120p/)**, niet over de **[NSPanel Pro Gen2 86](/nl/hardware/panels/sonoff/nspanel-pro-gen2-86/)** met twee relais.

<a id="gaining-adb-and-root-access"></a>

## adb- en roottoegang verkrijgen

:::caution
**Bij één 120P startte de stroomtoevoer via de USB-poort een fabrieksupdate die alle apps en instellingen van het paneel wiste.** Probeer bij een 120P eerst de methode via eWeLink. Gebruik USB alleen als je bereid bent het paneel opnieuw in te stellen.
:::

Met adb kan een computer of Home Assistant apps op het paneel installeren. Er is **geen adb-wachtwoord**. [Installeer eerst adb op je computer](/nl/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) voordat je een stap met een `adb`-opdracht uitvoert.

<a id="1-turn-on-adb"></a>

### 1. adb inschakelen

**Bij firmware 1.3.2 en later, of als je je versie niet weet:**

1. Koppel het paneel aan je eWeLink-account.
2. Open de _Apparaatinstellingen_ van het paneel in de **eWeLink-app** op je telefoon, niet op het paneel.
3. Tik acht keer op **Apparaat-ID** of totdat _Ontwikkelaarsmodus_ verschijnt.
4. Schakel daar adb in.

Bij sommige firmwareversies schakel je hiermee ook adb via het netwerk in, zodat de behuizing dicht kan blijven.

Voer ter controle `adb connect <panel-ip>:5555` uit op je computer. Je vindt het adres van het paneel in de lijst met verbonden apparaten op je router.

Lukt het verbinden, sla dan de opdrachten in stap 2 over. Zo niet, volg dan de USB-stappen voor oudere firmware. Op een 120P kunnen die stappen de apps en instellingen wissen.

**Oudere firmware:** gebruik de USB-poort in de behuizing.

1. Schakel de netspanning uit met de installatieautomaat in de meterkast. Laat de netspanning uitgeschakeld zolang het paneel op een computer is aangesloten.
2. Verwijder bij de 86P de schroeven aan de achterkant en maak de connector van het aanraakscherm los. De poort zit achter de achterklep en de printplaat.
3. Sluit de computer via USB aan. Op een 120P kan dit de apps en instellingen van het paneel wissen.

Ook bij de 120P zit de poort in de behuizing, maar stap 2 geldt alleen voor de 86P.

**Alleen als de eWeLink-app geen ontwikkelaarsmodus biedt** (gemeld bij sommige firmwareversies vanaf 1.4): forceer een start in de herstelmodus. **Hierdoor worden de apps en instellingen van het paneel gewist.** Ook wordt de firmware van de herstelpartitie teruggezet, vaak de oudere versie waarmee het paneel is geleverd.

1. Download [Ultra Small Launcher](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) naar je computer.
2. Schakel de netspanning uit met de installatieautomaat in de meterkast, open de behuizing en sluit een computer via USB aan. Laat de netspanning uitgeschakeld zolang de computer is aangesloten.
3. Schakel het paneel tijdens de Sonoff-opstartanimatie **vijf keer** uit en weer in. Gebruik hiervoor nooit de installatieautomaat zolang de behuizing open is.
4. Voer tijdens het opstarten in de herstelmodus `adb install ultra-small-launcher.apk` uit.
5. Stel na de herstart die launcher (app voor het startscherm) als standaard in.
6. Ga naar _Instellingen, Systeem, Over tablet, Buildnummer_, tik zeven keer op het buildnummer en schakel USB-foutopsporing in.

<a id="2-switch-to-network-adb"></a>

### 2. Overschakelen naar adb via het netwerk

Voer deze opdrachten uit op de computer terwijl adb via USB werkt:

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # keep network adb on after a restart
```

Voer `adb -s <panel-ip>:5555 install your-app.apk` uit om een eigen app te installeren.

### 3. Root

Root is optioneel. Je kunt de paneel-app [zonder root installeren en gebruiken](/nl/hardware/guides/root-access/#what-root-is-for). Op dit paneel kan de app met root de achtergrondverlichting volledig uitschakelen.

Root is permanent, zelfs na het terugzetten naar de fabrieksinstellingen. Gerootе panelen die bij eWeLink zijn geregistreerd, [verliezen ook voorgoed enkele cloudfuncties](/nl/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

Voor roottoegang heeft de paneel-app een permanente installatie van `su` nodig, het programma dat apps roottoegang geeft. De geteste versie is **SuperSU `su` 2.76**:

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

Schakel de eWeLink-apps (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`) pas uit als zowel adb als `su` betrouwbaar werken. Je hebt ook een andere manier nodig om naar het startscherm en terug te gaan, zoals de navigatieacties van de paneel-app. Bij firmware 4.x kan de Zigbee-gateway uitgeschakeld blijven als je `com.eWeLinkControlPanel` uitschakelt, tenzij de [Zigbee-routerschakelaar](#zigbee-gateway) aanstaat.

Bronnen: de handleidingen van blakadder over [sideloaden](https://blakadder.com/nspanel-pro-sideload/) en [verborgen functies](https://blakadder.com/nspanel-pro-secrets/).

<a id="webview-update-this-first"></a>

## WebView: werk deze eerst bij

De systeem-WebView geeft je dashboard weer. Bij installaties en updates van de paneel-app die je vanuit Home Assistant start, kan een WebView worden geïnstalleerd waarvan de compatibiliteit is geverifieerd.

Als die update onvoltooid blijft, kies je **Opnieuw proberen** in de reparatiemelding voor de paneelupdate. Het [handmatige alternatief](/nl/hardware/guides/update-the-webview/#manual-fallback) is een update via adb.

Een 86P met firmware 3.5.1 werd geleverd met Chromium 107 (`107.0.5304.105`), te oud voor een actueel Home Assistant-dashboard. Na een update via adb draait dit paneel op Chromium 138. Controleer eerst de geïnstalleerde versie.

<a id="variants-86p-and-120p"></a>

## Varianten: 86P en 120P

|                           | 86P                                                           | 120P                                                                 |
| ------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------- |
| Scherm                    | **480×480** vierkant, ongeveer 4 inch, 160 dpi, alleen staand | **750×1334** staand, 240 dpi (ingesteld op 250), liggend beschikbaar |
| Chip                      | Rockchip **PX30**                                             | Rockchip **RK3326-S**, dezelfde familie                              |
| `ro.product.version`      | `NSPanel86P_x.y.z` of `s6_android_x.y.z`                      | `NSPanel120P_x.y.z`                                                  |
| Volledige firmware-images | Tot en met **3.0.0**, en **4.0.12**                           | Alleen **4.0.12**                                                    |

Beide hebben:

- Android 8.1 (API 27), arm64-v8a, 2 GB RAM en ongeveer 3,5 GB opslagruimte op `/data`
- Zigbee 3.0, Wi-Fi en Bluetooth, maar geen NFC, IR, Ethernet of mobiel netwerk
- een microfoon en luidspreker die werken met de [spraakassistent](/nl/manage/voice-assistant/)

Beide melden `px30_evb` als model. Je kunt ze onderscheiden aan de schermgrootte of met de opdracht `adb shell getprop ro.product.version`.

<a id="firmware-quirks-by-version"></a>

### Firmware-eigenaardigheden per versie

Voor beide modellen is het verstandig om op **4.0.12** te blijven. Probeer een nieuwere versie eerst op één paneel. Het flashen is op hardware alleen getest tot en met **4.4.0**.

Deze tabel gebruikt de versienummers uit de eWeLink-app, niet die van `ro.product.version`.

| Firmware           | Wat er verandert                                                                                                                                                                                                                                  | Wat je moet doen                                                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **1.4 en later**   | Volgens meldingen was de ontwikkelaarsmodus verwijderd, maar eigenaren melden dat deze werkt op 1.7.0 en 3.4.0. De onderzochte 4.x-firmware bevat de modus nog steeds                                                                             | [Probeer eerst de eWeLink-app](#gaining-adb-and-root-access). De alternatieve methode **wist de apps en instellingen van het paneel**. |
| **4.0.0**          | Bevat de F-Droid-appwinkel                                                                                                                                                                                                                        | Controleer of zowel **APP** als **OS** versie 4.0.0 of later aangeven.                                                                 |
| **4.5.1 en 4.5.2** | Veel eigenaren melden dat beide modellen om de 10 tot 60 minuten blijven herstarten. Dit is hier niet gereproduceerd                                                                                                                              | Gebruik 4.0.12 of test een nieuwere versie op één paneel.                                                                              |
| **4.5.3**          | Automatische Matter-detectie. Werkt de systeemfirmware bij op de 120P, maar alleen de apps op de 86P                                                                                                                                              | Er zijn geen aanwijzingen voor herstartlussen specifiek bij deze versie.                                                               |
| **4.6.0**          | Lokaal webportaal op `nspanelpro.local`. Het biedt toegang tot de MQTT Discovery-export naar Home Assistant en de Matter Bridge, die beide [in 4.1.0 zijn toegevoegd](/nl/hardware/firmware/nspanel-pro/)                                         | 4.6.2 werkt alleen de apps bij.                                                                                                        |
| **4.7.0**          | Bediening van de BASIC-1GS-schakelaar via het scherm. [Eigenaren melden](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) verbindingsproblemen met subapparaten. Dit is niet geverifieerd                                            | Een herstart hielp sommige eigenaren, maar niet iedereen.                                                                              |
| **4.8.0**          | Schermrotatie, meer Zigbee-apparaten en bediening van Smart Security vanuit Home Assistant. Medewerkers van eWeLink [beschreven een optie voor automatische updates](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) | De stabiliteit is onbekend. Controleer de instelling voor automatische updates, anders kan het paneel zichzelf bijwerken.              |
| **4.9.x**          | `com.eWeLinkControlPanel` voegt een BTHome Bluetooth-gateway toe                                                                                                                                                                                  | Schakel die app uit als er een Bluetooth-proxy op het paneel draait. Lees eerst [wanneer dat veilig is](#3-root).                      |

Zie [het wijzigingslogboek van Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) voor de releaseopmerkingen en [NSPanel Pro-firmware](/nl/hardware/firmware/nspanel-pro/) voor downloads en instructies voor het flashen. Lees [Firmwareback-up en -herstel](/nl/hardware/guides/firmware-backup-and-restore/#per-panel-notes) voordat je de firmware wijzigt. Gebruik `rkdeveloptool` niet op dit paneel.

Gebruik firmware voor het exacte model. De Tuya S6E en T6E hebben andere hardware en de compatibiliteit is niet geverifieerd. Seaky waarschuwt dat een andere T6E-variant [na een Sonoff-update mogelijk niet meer opstart](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643). Meldingen van eigenaren: [S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852) en [S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944).

## Zigbee-gateway

Met de paneel-app geïnstalleerd kan het paneel als Zigbee-**router** je bestaande ZHA- of Zigbee2MQTT-netwerk uitbreiden. Hiervoor heb je firmware **2.2.0 of later** nodig, met de eigen Zigbee-gatewaysoftware van Sonoff. Zonder die software verschijnt de onderstaande schakelaar niet.

1. Sta het koppelen van apparaten toe in ZHA of Zigbee2MQTT.
2. Zet `switch.<panel>_zigbee_router` aan.
3. Kies bij firmware 4.x ook **Koppelen aanvragen** op het tabblad Configureren van de paneel-app. Bij deze firmware zoekt het paneel niet naar een netwerk als je alleen de schakelaar aanzet.

Het paneel verschijnt dan als router in ZHA of Zigbee2MQTT. Als het na 15 minuten nog niet is gekoppeld, probeer het dan opnieuw of zet de schakelaar uit. Herhaalde koppelpogingen kunnen veel CPU-capaciteit verbruiken.

Bij firmware 3.x en eerder kan de paneel-app de schakelaar uitzetten als de gateway niet goed werkt. De sensor `sensor.<panel>_zigbee_gateway_health` toont de status van de gateway. Bij een onbekende gateway-indeling van 4.x geeft de sensor `unknown` aan.

De paneel-app ondersteunt de gateway-indeling van 4.0.12. Voor een latere 4.x-versie is mogelijk een app-update nodig. Communitybronnen: issues [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) en [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255) van seaky's tools.

Voor dit paneel is geen Thread Border Router gedocumenteerd.

**Hoog CPU-gebruik bij standaardfirmware 3.8.0:** een eigenaar [bevestigde een fout in de Zigbee-watchdog van de fabrikant](https://github.com/panel-assistant/android/issues/34) op een 120P. Deze fout kan een volledige CPU-kern belasten en het herstel van Zigbee verhinderen. Een herstart helpt slechts tijdelijk.

Bij controles door de community is de fout niet aangetroffen in 4.0.12 of 4.6.0. De paneel-app kan je waarschuwen als die deze fout detecteert. Lees [Prestaties afstemmen](/nl/manage/performance/) voordat je een reparatie probeert.

**Overstappen vanaf NSPanelTools:** verwijder NSPanelTools voordat je de scherm- en sensorbediening van Panel Assistant inschakelt. Een gateway die NSPanelTools in `/vendor` heeft geïnstalleerd, blijft daar staan en kan door Panel Assistant worden gebruikt.

Wil je in plaats daarvan een volwaardige Zigbee2MQTT- of ZHA-coördinator op het paneel draaien, zie dan [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee). Dit vervangt de gateway van de fabrikant.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Sensoren: de app leest licht en nabijheid rechtstreeks uit

De paneel-app leest licht en nabijheid zonder root uit. Er is ook een versnellingsmeter, maar geen temperatuur- of vochtigheidssensor.

Volg de stappen om de nabijheidssensor in te stellen, want de meetwaarden verschillen per exemplaar, model en firmwareversie. Een hoge meetwaarde in rust is normaal.

- **Oudere firmware:** meetwaarden op een schaal.
- **Vanaf een versie tussen ongeveer 3.0.0 en 3.4 (meldingen verschillen) tot aan 4.0.12:** meestal alleen dichtbij of ver weg. Eén eigenaar van een 86P kreeg op 3.7.0 nog meetwaarden op een schaal.
- **4.0.12:** op de 86P weer meetwaarden op een schaal. De 120P geeft nog steeds alleen dichtbij of ver weg aan.

Bronnen: issues [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) en [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262) van seaky's tools.

## LED

Er is geen bedienbare RGB-led gevonden.

<a id="performance-expectations"></a>

## Verwachte prestaties

Van de volledig ondersteunde panelen biedt dit model [prestaties op instapniveau](/nl/hardware/#performance-comparison). Grote dashboards met veel kaarten, grote afbeeldingen of lange geschiedenisgrafieken kunnen haperen en opnieuw laden. Begin met het automatische entiteitsfilter voor dashboards uit [Prestaties afstemmen](/nl/manage/performance/).

<a id="also-sold-as"></a>

## Ook verkocht als

NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro Gen1, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro-ver120.
