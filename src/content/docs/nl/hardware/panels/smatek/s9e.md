---
title: Smatek S9E
description: Hardwaregegevens van de Smatek S9E, een 10,1-inch Rockchip RK3566-inbouwpaneel met twee netspanningsrelais, vier knoppen met ledverlichting, radarnabijheid, Zigbee, Ethernet en RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10.1 in, 1920 × 1200
support: Getest door de gemeenschap
root: Relais, knopleds, nabijheid (werkende app-su gemeld)
webview: Chromium 83 op 2024-07; 131 op 2025-12
released: 'niet vóór 2021 (schatting, RK3566-SoC)'
sold_as_note: 'Zigbee-versie (Tuya) met twee netspanningsrelais, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Android-versie zonder Zigbee-gateway: RS485, vier knoppen, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Als de S9E-NZ, gevoed via Ethernet (PoE) of DC 9-24 V in plaats van netspanning'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: db41accf6e7b61442c2e01e028d7caf4ddc77cef
webview_ships_with: 'Chromium 83 op firmware 2024-07; 131 op firmware 2025-12'
webview_can_reach: 'Niet vastgesteld — root en userdebug alleen bewijzen niet dat een vervanging werkt'
---

Voor de twee hier gedocumenteerde versies zijn geen firmwareversienotities van de leverancier gevonden. De vergelijking is op die images gebaseerd.

:::note
Specificaties komen uit Smateks vermelding. Bedieningspaden komen uit [seaky/nspanel_pro_tools_apk issue 98](https://github.com/seaky/nspanel_pro_tools_apk/issues/98), het Home Assistant-communityonderwerp en eigenaarsrapporten. Een eigenaar heeft de relais en knopleds vanuit Home Assistant geschakeld op firmware 1.1.0 ([issue 93](https://github.com/panel-assistant/android/issues/93)). Het meegeleverde S9E-profiel is experimenteel. De firmware-images en eigenaarsrapporten bevestigen afzonderlijke paden op de hieronder genoemde firmware; ze bewijzen geen volledige ondersteuning voor alle S9E-exemplaren.
:::

Een 10,1-inch **1920×1200** RK3566-inbouwpaneel, dezelfde SoC-familie als de TPA10, met **twee ingebouwde netspanningsrelais**, vier knoppen met ledverlichting, een radarnabijheidssensor en **Zigbee, Ethernet en RS485**.

## Eerste toegang voor foutopsporing

Beide onderzochte fabrieksbuilds (`S9_Android_1.0.2` / `20240712` en `S9_Android_1.1.0` / `20251202`) leveren standaard-Android 11 (`Launcher3QuickStep` en de standaardinstellingen, zonder kioskvergrendeling van de fabrikant) en schakelen **bij elke start automatisch netwerk-ADB op TCP-poort 5555 in**. Verbind het paneel met wifi of ethernet, lees het IP-adres af in de Android-instellingen en voer `<ip>:5555` in bij Panel Assistant.

Gebruik je liever USB, dan werkt ook de standaardroute van Android 11. Open **Instellingen → Over tablet → Buildnummer**, tik zeven keer op het buildnummer en zet **USB-foutopsporing** aan onder **Systeem → Ontwikkelaarsopties**. Gebruik een USB-datakabel en het [USB-installatieprogramma](/nl/install/install-over-usb/). Roottoegang staat los van de eerste toegang voor foutopsporing. Loopt het paneel vast, zie dan [Een vastgelopen paneel herstellen](/nl/hardware/guides/rescue-a-stuck-panel/).

## Ook verkocht als

Smatek S9E, Smatek S9, S9E-NZ (zonder Zigbee-gateway), S9PE, S9PE-NZ (PoE-variant), `Build.MODEL` S9, `Build.DEVICE` rk3566_r, `ro.product.version` S9_Android_1.0.2 en S9_Android_1.1.0.

:::tip
De **relais schakelen netspanningsbelastingen** (root-sysfs, werkend gemeld door een eigenaar op firmware 1.1.0). Het meegeleverde [S9E-profiel](#buttons-f1-to-f4-keyevents-app-direct) vangt de vier **F1 tot F4**-knoppen via de roothelper op. Controleer eerst WebView: firmware 2024-07 bevat **Chromium 83**.
:::

|               |                                                                                                                                                                                                                                                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC           | Rockchip **RK3566** (quad Cortex-A55), dezelfde SoC-familie als de TPA10                                                                                                                                                                                                                                |
| RAM en opslag | **2 GB** RAM, **16 GB** eMMC                                                                                                                                                                                                                                                                            |
| Scherm        | **10,1 inch**, **1920×1200** multi-touch                                                                                                                                                                                                                                                                |
| Android       | 11                                                                                                                                                                                                                                                                                                      |
| Verbindingen  | Wifi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485** (er bestaat ook een PoE-variant, de **S9PE**)                                                                                                                                                                                                 |
| Sensoren      | nabijheids**radar**, omgevings**licht**, **temperatuur en luchtvochtigheid**                                                                                                                                                                                                                            |
| Invoer        | **4 fysieke knoppen** met afzonderlijke leds                                                                                                                                                                                                                                                            |
| Relais        | **2 ingebouwde netspanningsrelais**                                                                                                                                                                                                                                                                     |
| Root          | de leveranciersapp bevat een rootcommandopad (`execRootCmd`). Een eigenaar meldt dat `su` vanuit de appsandbox werkte op firmware 1.1.0. Roottoegang vanuit de app en de helperroute zijn niet geverifieerd op andere firmware.                                                                         |
| Uitgebracht   | Niet met zekerheid gedateerd; de RK3566-SoC-familie kwam pas rond 2021 op de markt, de beste gevonden ondergrens voor dit paneel ([verslag over RK3566-datasheet, CNX Software, december 2020](https://www.cnx-software.com/2020/12/16/rockchip-rk3566-and-rk3568-datasheets-and-features-comparison/)) |

:::danger
De onderstaande bediening schrijft **als root naar sysfs** en de relais schakelen **netspanningsbelastingen**. Een eigenaar meldt werkende relais en knopleds op 1.1.0. Onderzoek van de fabrieksimages bevestigt dat 1.0.2 en 1.1.0 hetzelfde Linux 4.19.232-stuurprogramma `st_relay`/`st-relay-timer` in `boot.img` hebben en dat U-Boot bij inschakelen de relaisstatus `ralaysave` uit `vendor_storage` herstelt (`uboot.img`). Dat is nog niet op echte hardware met 1.0.2 geverifieerd. Controleer de werking op je eigen S9E voor je erop vertrouwt.
:::

:::tip
De oudere firmware bevat **Chromium 83**. De firmware van 2025-12 bevat Chromium 131. Er is geen vervangende WebView geverifieerd op dit model. Root en een userdebug-build alleen bewijzen niet dat een vervanging compatibel is. Zie [De systeem-WebView bijwerken](/nl/hardware/guides/update-the-webview/).
:::

:::tip
De S9E heeft vier functieknoppen aan de voorkant en geen gedocumenteerde herstelcombinatie van aan-uit- en volumeknoppen. Netwerk-ADB op TCP-poort 5555 wordt bij het opstarten ingeschakeld op zowel 1.0.2 als 1.1.0. **U-Boot van 1.1.0 verwijdert de `smatekrepair`/`user_reboot_count`-hersteltrigger na vijf onderbroken starts** die in U-Boot van 1.0.2 zat. 1.1.0 voegt `storage_detection.sh` toe, dat `/data` via de herstelmodus wist als de vrije ruimte op `/data` onder 100 MB komt en het opstarten niet binnen 180 s is voltooid. Zie [Firmware back-uppen en herstellen](/nl/hardware/guides/firmware-backup-and-restore/#per-panel-notes) voordat je partities rechtstreeks bewerkt.
:::

## Firmwareversies

Twee standaardimages zijn geanalyseerd. Het zijn blokgebaseerde OTA-`.zip`-bestanden in AOSP-formaat met dynamische partities: pak `.new.dat.br` uit met `brotli -d`, pak het superimage uit met `lpunpack` en doorzoek daarna `build.prop` en de init-`.rc`-bestanden met `strings`. Beide melden `Build.MODEL` **`S9`** en `Build.DEVICE` **`rk3566_r`**, Android 11; de buildcode van de leverancier staat in **`ro.product.version`**:

| Image                              | `ro.product.version` | Build                        | Relaisklasse          |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

:::caution
**De sysfs-relaisklasse is tussen de twee gedocumenteerde firmware-images veranderd.** Het 1.0.2-image gebruikt `/sys/class/st_relay` en het 1.1.0-image gebruikt `/sys/class/strelay`. Die laatste verschijnt ook in [een eigenaarsrapport](https://github.com/panel-assistant/android/issues/3). De paneel-app controleert beide klassenamen en gebruikt wat het paneel aanbiedt. Zie [Relais](#relais-strelay-of-st_relay-klasse-root).
:::

Beide images zijn door de melder gedeeld vanuit Smatek: `S9_1920x1200_20240712_Android_US` (**1.0.2**) en `S9_1920x1200_20251202_Android_US` (**1.1.0**). De oorspronkelijke Smatek-downloadlinks op `docs.smatek.store:10001` zijn niet meer bereikbaar; vraag Smatek-ondersteuning of de melder om een kopie.

Beide images hebben een productversie die met S9 begint. Het meegeleverde profiel gebruikt dat voorvoegsel als een van zijn matchregels. Een overeenkomend profiel verifieert niet de hardwarepaden op andere firmware.

## Relais: `strelay` of `st_relay` klasse (root)

De paneel-app biedt de twee netspanningsrelais aan als `switch.<panel>_relay1` en `switch.<panel>_relay2`, alleen op een paneel dat de sysfs-relaisklasse heeft.

:::note
**De klassenaam hangt af van de firmware** (zie [Firmwareversies](#firmwareversies)): `st_relay` in het gedocumenteerde 1.0.2-image en `strelay` in het gedocumenteerde 1.1.0-image. Onderzoek van de fabrieksimages bevestigt dat beide versies hetzelfde Linux 4.19.232-stuurprogramma `st_relay`/`st-relay-timer` in `boot.img` hebben en dat U-Boot bij inschakelen `ralaysave` uit `vendor_storage` herstelt (`uboot.img`). De paneel-app controleert **beide** namen. Werking van het 1.0.2-pad op echte hardware is nog niet geverifieerd.
:::

```bash
# firmware 1.1.0 (owner-reported)
echo 1 > /sys/class/strelay/relay1    # on
echo 0 > /sys/class/strelay/relay1    # off
echo 1 > /sys/class/strelay/relay2

# firmware 1.0.2 (documented image; relay path unverified on live hardware)
echo 1 > /sys/class/st_relay/relay1
```

<a id="knoppen-keyevents-f1-tot-f4-rechtstreeks-naar-de-app"></a>

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

## Knoppen: `F1` tot `F4` via de roothelper

Met het meegeleverde experimentele S9E-profiel in paneel-app 1.0.8 en de 1.1-ontwikkelapp leest de roothelper de vier toetsen via evdev. Home Assistant ontvangt `KEYCODE_F1` tot `KEYCODE_F4` op `event.<panel>_button`, met een overeenkomstige `_RELEASED`-gebeurtenis wanneer elke toets wordt losgelaten. Het profiel neemt de toetsen exclusief over om te voorkomen dat elke druk tweemaal wordt gemeld via Android-toegankelijkheid.

## Led: GPIO-achtergrondverlichting per knop

Elke knop heeft een led op `/sys/class/gpio/gpio<16+keycode>/value`, dus GPIO **147 tot 150** voor knoppen F1 tot F4. Elke led is aan of uit en monochroom. De paneel-app biedt ze aan als `light.<panel>_button_led1` tot `light.<panel>_button_led4` (geschakeld via `su`), geteld vanaf `hardware.button_led_gpio_base` van het profiel. De leds staan **niet** onder `/sys/class/leds`, dat op de S9E alleen de SD-kaartled `mmc2::` bevat; het zijn ruwe GPIO's.

:::note
**Firmwareanalyse:** de init-scripts exporteren **alleen `gpio113`**. De knopledpinnen **gpio147 tot gpio150 worden niet bij het opstarten geëxporteerd**, dus de nodes `/sys/class/gpio/gpioNNN/value` bestaan pas na export. De paneel-app exporteert elke pin op verzoek en stelt deze vóór de eerste schrijfopdracht als uitgang in. Daarom werken de leds hoewel ze niet bij het opstarten worden geëxporteerd.
:::

```bash
echo 147 > /sys/class/gpio/export        # one-time, if the node is absent
echo 1 > /sys/class/gpio/gpio147/value   # button F1 LED on
```

:::tip
De firmware bevat ook een **RGB-statusled** (`led_r`, `led_g`, `led_b`), een **trilmotor** en **Ethernet-activiteitsleds**. De paneel-app biedt geen daarvan aan.
:::

## Sensoren: nabijheid komt van GPIO 18, niet van `SensorManager`

:::caution
Een nabijheidssensor is geregistreerd in `SensorManager` met `Proximity=yes · Binary · 0/1 cm`. Op het S9E-exemplaar van de melder leverde deze geen gebeurtenissen, terwijl de lichtsensor werkte (ongeveer 46 lx). De melder bevestigde nabijheid via `gpio18`. [Vervolgrapport](https://github.com/panel-assistant/android/issues/5).
:::

Het S9E-profiel van de app leest nabijheid van GPIO 18 via de roothelper.

```bash
cat /sys/class/gpio/gpio18/value   # 1 = near, 0 = far  (no export needed — reporter-confirmed)
```

Het S9E-profiel declareert `sensors.proximity_gpio: 18`. De roothelper houdt de waardedescriptor open en streamt veranderingen direct waar de kernel GPIO-flanken ondersteunt. Anders controleert deze dezelfde descriptor tweemaal per seconde. Verlies van de descriptor wordt expliciet gemeld, zodat Home Assistant de sensor als niet beschikbaar toont totdat de herstelde helperstream de actuele waarde levert. Het signaal gebruikt dezelfde begeleide instelling en opgeslagen kalibratie als Android-sensoren. Gekalibreerde aanwezigheids- en gebarenuitvoer komen beschikbaar nadat het instellen is geslaagd. Een melder bevestigde dat GPIO 18 **0 veraf, 1 dichtbij** leest en de begeleide instelling meet de eindpunten. Omgevingslicht gebruikt `SensorManager`. In het meegeleverde profiel gebruiken kamertemperatuur en luchtvochtigheid het directe I²C-sensorpad van de roothelper.

## Samenvatting van het toegangsmodel

- **Relais:** `switch.<panel>_relay1` en `switch.<panel>_relay2` via de sysfs-relaisklasse (root); zowel `strelay` als `st_relay` worden gecontroleerd.
- **Knoppen:** `event.<panel>_button` met `KEYCODE_F1` tot `KEYCODE_F4` en overeenkomstige `_RELEASED`-gebeurtenissen via de roothelper.
- **Knopleds:** `light.<panel>_button_led1` tot `light.<panel>_button_led4` via `su` (GPIO 147 tot 150, op verzoek geëxporteerd).
- **Nabijheid:** een gekalibreerde `binary_sensor.<panel>_proximity` en een genormaliseerde `sensor.<panel>_proximity_level` uit de opengehouden `gpio18`-gebeurtenisstream van de roothelper.
- **Licht:** `sensor.<panel>_illuminance` via `SensorManager`, waarvan de werking is gemeld.
- **Kamertemperatuur en luchtvochtigheid:** gelezen door de roothelper via het geprofileerde directe I²C-pad.
- **Scherm uit:** het meegeleverde profiel selecteert `su-blpower` om de achtergrondverlichting uit te schakelen terwijl Android interactief blijft. De app probeert eerst de roothelper en kan `su` vanuit de app gebruiken als de helper niet antwoordt.

## Bronnen

- [Het Smatek S9E-rapport op GitHub](https://github.com/panel-assistant/android/issues/3): de `/diag` van de melder (detectieteksten, `SensorManager`-nabijheid), de hernoeming van de relaisklasse van `st_relay` naar `strelay` en de twee firmwareimages.
- Smatek S9E-standaardfirmware gedeeld door die melder: 1.0.2 (20240712) en 1.1.0 (20251202), de twee geanalyseerde images. De oorspronkelijke Smatek-downloadlinks (`docs.smatek.store:10001`) zijn niet meer bereikbaar.
- [seaky/nspanel_pro_tools_apk issue 98, "Add Smatek S9E Support"](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): de bedieningspaden voor relais (`st_relay`), knoppen (keycodes 131 tot 134), knopleds (GPIO 147 tot 150) en nabijheid (GPIO 18).
- [Home Assistant-gemeenschap: "Smatek S9E Touch Panel"](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244): WebView-update, GPIO 18-nabijheidsscripts, integratienotities.
- [Smatek S9E-productpagina](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/) en [S9PE-NZ PoE-variant](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/): SoC, RAM en opslag, scherm, sensoren, verbindingen.
- [Smatek S9E-specificatieblad (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf): een scan met alleen afbeeldingen waaruit geen tekst kan worden gehaald, maar wel het brondatablad.
