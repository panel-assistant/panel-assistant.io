---
title: Smatek S9E
description: Hardwareoplysninger om Smatek S9E, et indbygget 10,1 tommer Rockchip RK3566-panel med to netspændingsrelæer, fire LED-belyste knapper, radarnærhed, Zigbee, Ethernet og RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 tommer, 1920 × 1200
support: Testet af fællesskabet
root: Relæer, knap-LED'er, nærhed (appens su rapporteret som fungerende)
webview_ships_with: 'Chromium 83 i firmware fra 2024-07; 131 i firmware fra 2025-12'
webview_can_reach: 'Ikke fastslået — root og userdebug alene verificerer ikke en erstatning'
released: 'tidligst 2021 (anslået ud fra RK3566-SoC)'
sold_as_note: 'Zigbee-version (Tuya) med to netspændingsrelæer, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Android-version uden Zigbee-gateway: RS485, fire knapper, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Som S9E-NZ, men strømforsynet via Ethernet (PoE) eller DC 9-24 V i stedet for netspænding'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: db41accf6e7b61442c2e01e028d7caf4ddc77cef
---

Der blev ikke fundet udgivelsesnoter fra producenten til de to versioner, der dokumenteres her. Sammenligningen bygger på disse firmwarebilleder.

:::note
Specifikationerne kommer fra Smateks salgsopslag. Styringsmetoderne kommer fra [seaky/nspanel_pro_tools_apk issue 98](https://github.com/seaky/nspanel_pro_tools_apk/issues/98), Home Assistant-fællesskabstråden og ejerrapporter. En ejer har styret relæerne og knap-LED'erne fra Home Assistant på firmware 1.1.0 ([issue 93](https://github.com/panel-assistant/android/issues/93)). Den medfølgende S9E-profil er eksperimentel. Firmwarebillederne og ejerrapporterne bekræfter enkelte metoder på den firmware, der angives nedenfor; de fastslår ikke fuld understøttelse af alle S9E-enheder.
:::

Et indbygget 10,1 tommer **1920×1200** RK3566-panel i samme SoC-familie som TPA10 med **to indbyggede netspændingsrelæer**, fire LED-belyste knapper, en radarnærhedssensor samt **Zigbee, Ethernet og RS485**.

<a id="initial-debugging-access"></a>

## Første adgang til fejlfinding

Begge undersøgte fabriksbuilds (`S9_Android_1.0.2` / `20240712` og `S9_Android_1.1.0` / `20251202`) leveres med standard-Android 11 (`Launcher3QuickStep` og standardindstillingerne, uden producentens kiosklås) og starter **automatisk netværks-ADB på TCP-port 5555 ved hver opstart**. Slut panelet til Wi-Fi eller Ethernet, find IP-adressen i Androids indstillinger, og angiv `<ip>:5555` i Panel Assistant.

Hvis du foretrækker USB, kan du også følge standardtrinnene på Android 11. Gå til **Indstillinger → Om tablet → Buildnummer** (tryk syv gange) og derefter **System → Udviklerindstillinger → USB-fejlfinding**. Brug et USB-kabel med dataoverførsel og [USB-installationsprogrammet](/da/install/install-over-usb/). Rootadgang og den første adgang til fejlfinding er to forskellige ting. Hvis panelet låser sig, så se [Få et fastlåst panel i gang igen](/da/hardware/guides/rescue-a-stuck-panel/).

<a id="also-sold-as"></a>

## Sælges også som

Smatek S9E, Smatek S9, S9E-NZ (uden Zigbee-gateway), S9PE, S9PE-NZ (PoE-variant), `Build.MODEL` S9, `Build.DEVICE` rk3566_r, `ro.product.version` S9_Android_1.0.2 og S9_Android_1.1.0.

:::tip
**Relæerne kobler netspændingsbelastninger** (root-sysfs, rapporteret som fungerende af en ejer på firmware 1.1.0). Den medfølgende [S9E-profil](#buttons-f1-to-f4-keyevents-app-direct) opfanger de fire **F1 til F4**-knapper gennem roothjælperen. Kontroller WebView først: firmwaren fra 2024-07 leveres med **Chromium 83**.
:::

|              |                                                                                                                                                                                                                                                                                               |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC          | Rockchip **RK3566** (fire Cortex-A55-kerner), samme SoC-familie som TPA10                                                                                                                                                                                                                     |
| RAM og lager | **2 GB** RAM, **16 GB** eMMC                                                                                                                                                                                                                                                                  |
| Skærm        | **10,1 tommer**, **1920×1200** multitouch                                                                                                                                                                                                                                                     |
| Forbindelser | Wi-Fi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485** (en PoE-variant, **S9PE**, findes også)                                                                                                                                                                                            |
| Sensorer     | nærheds**radar**, omgivelses**lys**, **temperatur og luftfugtighed**                                                                                                                                                                                                                          |
| Indgange     | **4 fysiske knapper** med individuelle LED'er                                                                                                                                                                                                                                                 |
| Relæer       | **2 indbyggede netspændingsrelæer**                                                                                                                                                                                                                                                           |
| Root         | producentappen indeholder en metode til rootkommandoer (`execRootCmd`). En ejer rapporterer, at `su` virkede fra appens sandkasse på firmware 1.1.0. Rootadgang fra appen og hjælpermetoden er ikke verificeret på anden firmware.                                                            |
| Udgivet      | Ikke sikkert dateret; RK3566-familien kom først på markedet omkring 2021, den bedste fundne nedre tidsgrænse for panelet ([omtale af RK3566-databladet, CNX Software, december 2020](https://www.cnx-software.com/2020/12/16/rockchip-rk3566-and-rk3568-datasheets-and-features-comparison/)) |

:::danger
Styring som beskrevet nedenfor kræver **rootadgang til skrivning i sysfs**, og relæerne kobler **netspændingsbelastninger**. En ejer rapporterer, at relæer og knap-LED'er virker på 1.1.0. Gennemgang af fabriksimages bekræfter, at 1.0.2 og 1.1.0 bruger samme Linux 4.19.232-driver `st_relay`/`st-relay-timer` i `boot.img` og samme gendannelse af relætilstanden ved opstart i U-Boot via `ralaysave` i `vendor_storage` (`uboot.img`). Drift på en fysisk enhed med 1.0.2 er stadig ikke verificeret. Afprøv det på din S9E, før du tager styringen i brug.
:::

:::tip
Den ældre firmware leveres med **Chromium 83**. Firmwaren fra 2025-12 leveres med Chromium 131. Ingen WebView-erstatning er verificeret på denne model. Root og et userdebug-build beviser ikke i sig selv kompatibilitet med en erstatning. Se [Opdatering af systemets WebView](/da/hardware/guides/update-the-webview/).
:::

:::tip
S9E har fire funktionsknapper på forsiden, men ingen dokumenteret kombination af strøm- og lydstyrkeknapper til gendannelse. Netværks-ADB på TCP-port 5555 aktiveres ved opstart på både 1.0.2 og 1.1.0. **U-Boot i 1.1.0 fjerner gendannelse via `smatekrepair`/`user_reboot_count` efter fem afbrudte opstarter**. Den findes i U-Boot i 1.0.2. Version 1.1.0 tilføjer også `storage_detection.sh`, der udløser sletning af `/data` i gendannelsestilstand, hvis der er under 100 MB ledigt på `/data`, og opstarten ikke er færdig inden for 180 s. Se [Sikkerhedskopiering og gendannelse af firmware](/da/hardware/guides/firmware-backup-and-restore/#per-panel-notes), før du arbejder med partitionerne.
:::

<a id="firmware-versions"></a>

## Firmwareversioner

To fabriksbilleder er analyseret. De er blokbaserede OTA-`.zip`-filer i AOSP-format med dynamiske partitioner: dekomprimer `.new.dat.br` med `brotli -d`, pak super-billedet ud med `lpunpack`, og søg derefter i `build.prop` og init-`.rc`-filerne med `strings`. Begge rapporterer `Build.MODEL` **`S9`** og `Build.DEVICE` **`rk3566_r`**, Android 11; producentens buildkode findes i **`ro.product.version`**:

| Billede                            | `ro.product.version` | Build                        | Relæklasse            |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

:::caution
**Relæernes sysfs-klasse ændrede sig mellem de to dokumenterede firmwarebilleder.** 1.0.2-billedet bruger `/sys/class/st_relay`, og 1.1.0-billedet bruger `/sys/class/strelay`. Sidstnævnte findes også i [en ejerrapport](https://github.com/panel-assistant/android/issues/3). Panelappen undersøger begge klassenavne og bruger det, panelet udstiller. Se [Relæer](#relays-strelay-or-st_relay-class-root).
:::

Begge billeder blev delt af rapportøren fra Smatek: `S9_1920x1200_20240712_Android_US` (**1.0.2**) og `S9_1920x1200_20251202_Android_US` (**1.1.0**). De oprindelige Smatek-downloadlinks på `docs.smatek.store:10001` er ikke længere tilgængelige; kontakt Smatek-support eller rapportøren for en kopi.

Begge billeder har en produktversion med S9-præfiks. Den medfølgende profil bruger dette præfiks som en af sine matchregler. Et profilmatch verificerer ikke hardwarestierne på en anden firmware.

<a id="relays-strelay-or-st_relay-class-root"></a>

## Relæer: klassen `strelay` eller `st_relay` (root)

Panelappen udstiller de to netspændingsrelæer som `switch.<panel>_relay1` og `switch.<panel>_relay2`, kun på et panel med relæernes sysfs-klasse.

:::note
**Klassenavnet afhænger af firmwaren** (se [Firmwareversioner](#firmware-versions)): `st_relay` i det dokumenterede 1.0.2-billede og `strelay` i det dokumenterede 1.1.0-billede. Gennemgang af fabriksimages bekræfter, at 1.0.2 og 1.1.0 bruger samme Linux 4.19.232-driver `st_relay`/`st-relay-timer` i `boot.img` og samme gendannelse af relætilstanden ved opstart i U-Boot via `ralaysave` i `vendor_storage` (`uboot.img`). Panelappen undersøger **begge** navne. Drift på fysisk hardware med 1.0.2 er fortsat ikke verificeret.
:::

```bash
# firmware 1.1.0 (owner-reported)
echo 1 > /sys/class/strelay/relay1    # on
echo 0 > /sys/class/strelay/relay1    # off
echo 1 > /sys/class/strelay/relay2

# firmware 1.0.2 (documented image; relay path unverified on live hardware)
echo 1 > /sys/class/st_relay/relay1
```

<a id="buttons-f1-to-f4-keyevents-app-direct"></a>

<a id="buttons-f1-to-f4-through-the-root-helper"></a>

## Knapper: `F1` til `F4` gennem roothjælperen

Med den medfølgende eksperimentelle S9E-profil i panelappen 1.0.8 og udviklingsappen 1.1 læser roothjælperen de fire knapper via evdev. Home Assistant modtager `KEYCODE_F1` til `KEYCODE_F4` på `event.<panel>_button` med en tilsvarende `_RELEASED`-hændelse, når hver knap slippes. Profilen overtager knapperne for at undgå at rapportere hvert tryk to gange via Androids tilgængelighedstjeneste.

<a id="led-per-button-gpio-backlight"></a>

## LED: GPIO-belysning for hver knap

Hver knap har en LED på `/sys/class/gpio/gpio<16+keycode>/value`, hvilket svarer til GPIO **147 til 150** for knapperne F1 til F4. Hver er tændt eller slukket og ensfarvet. Panelappen udstiller dem som `light.<panel>_button_led1` til `light.<panel>_button_led4` (koblet via `su`), beregnet fra profilens `hardware.button_led_gpio_base`. LED'erne findes **ikke** under `/sys/class/leds`, der kun indeholder SD-kort-LED'en `mmc2::` på S9E; de er rå GPIO'er.

:::note
**Firmwareanalyse:** init-scriptene eksporterer **kun `gpio113`**. Knap-LED-benene **gpio147 til gpio150 eksporteres ikke ved opstart**, så deres `/sys/class/gpio/gpioNNN/value`-noder findes ikke, før de eksporteres. Panelappen eksporterer hvert ben efter behov og sætter det til udgang før første skrivning. Derfor virker LED'erne, selv om de ikke eksporteres ved opstart.
:::

```bash
echo 147 > /sys/class/gpio/export        # one-time, if the node is absent
echo 1 > /sys/class/gpio/gpio147/value   # button F1 LED on
```

:::tip
Firmwaren har også en **RGB-status-LED** (`led_r`, `led_g`, `led_b`), en **vibrationsmotor** og **Ethernet-aktivitets-LED'er**. Panelappen udstiller ingen af dem.
:::

<a id="sensors-proximity-comes-from-gpio-18-not-sensormanager"></a>

## Sensorer: nærhed kommer fra GPIO 18, ikke `SensorManager`

:::caution
En nærhedssensor er registreret i `SensorManager` med `Proximity=yes · Binary · 0/1 cm`. På rapportørens S9E gav den ingen hændelser, mens lyssensoren virkede (cirka 46 lx). Rapportøren bekræftede nærhed via `gpio18`. [Opfølgende rapport](https://github.com/panel-assistant/android/issues/5).
:::

Appens S9E-profil læser nærhed fra GPIO 18 gennem roothjælperen.

```bash
cat /sys/class/gpio/gpio18/value   # 1 = near, 0 = far  (no export needed — reporter-confirmed)
```

S9E-profilen angiver `sensors.proximity_gpio: 18`. Roothjælperen holder værdideskriptoren åben og streamer ændringer straks, hvor kernen understøtter GPIO-flanker. Ellers genlæser den samme deskriptor to gange i sekundet. Tab af deskriptoren rapporteres udtrykkeligt, så Home Assistant viser sensoren som utilgængelig, indtil den gendannede hjælperstrøm leverer den aktuelle værdi. Signalet bruger samme guidede opsætning og gemte kalibrering som Android-sensorer. Kalibreret tilstedeværelse og gestusoutput bliver tilgængelige, når opsætningen lykkes. En rapportør bekræftede, at GPIO 18 læser **0 ved fjern, 1 ved nær**, og den guidede opsætning måler endepunkterne. Omgivelseslys bruger `SensorManager`. I den medfølgende profil bruger rumtemperatur og luftfugtighed roothjælperens direkte I²C-sensormetode.

<a id="access-model-summary"></a>

## Oversigt over adgangsmodellen

- **Relæer:** `switch.<panel>_relay1` og `switch.<panel>_relay2` gennem relæernes sysfs-klasse (root); både `strelay` og `st_relay` undersøges.
- **Knapper:** `event.<panel>_button` med `KEYCODE_F1` til `KEYCODE_F4` og tilsvarende `_RELEASED`-hændelser gennem roothjælperen.
- **Knap-LED'er:** `light.<panel>_button_led1` til `light.<panel>_button_led4` gennem `su` (GPIO 147 til 150, eksporteret efter behov).
- **Nærhed:** en kalibreret `binary_sensor.<panel>_proximity` og en normaliseret `sensor.<panel>_proximity_level` fra roothjælperens holdte `gpio18`-hændelsesstrøm.
- **Lys:** `sensor.<panel>_illuminance` via `SensorManager`, rapporteret som fungerende.
- **Rumtemperatur og luftfugtighed:** læses af roothjælperen via den profilerede direkte I²C-metode.
- **Skærmslukning:** den medfølgende profil vælger `su-blpower` for at slukke bagbelysningen, mens Android forbliver interaktiv. Appen forsøger roothjælperen først og kan bruge appens `su`, hvis hjælperen ikke svarer.

<a id="sources"></a>

## Kilder

- [Smatek S9E-rapporten på GitHub](https://github.com/panel-assistant/android/issues/3): rapportørens `/diag` (registreringsstrenge, `SensorManager`-nærhed), relæklassens navneskift fra `st_relay` til `strelay` og de to firmwarebilleder.
- Smatek S9E-fabriksfirmware delt af rapportøren: 1.0.2 (20240712) og 1.1.0 (20251202), de to analyserede billeder. De oprindelige Smatek-downloadlinks (`docs.smatek.store:10001`) er ikke længere tilgængelige.
- [seaky/nspanel_pro_tools_apk issue 98, tilføj understøttelse af Smatek S9E](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): styringsmetoderne for relæer (`st_relay`), knapper (knapkoder 131 til 134), knap-LED'er (GPIO 147 til 150) og nærhed (GPIO 18).
- [Home Assistant-fællesskabet: Smatek S9E-berøringspanel](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244): WebView-opdatering, GPIO 18-nærhedsscripts og integrationsnoter.
- [Smatek S9E-produktside](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Smatek S9E-NZ-netspændingsvariant](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Smatek S9PE-NZ-PoE-variant](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Smatek S9E-specifikationsblad (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf): en scanning med kun billeder, som ikke kan tekstudtrækkes, men det oprindelige datablad.
