---
title: Smatek S9E
description: Maskinvarefakta om Smatek S9E, et 10,1-tommers Rockchip RK3566-panel for innfelling med to nettreleer, fire LED-belyste knapper, nærhetsradar, Zigbee, Ethernet og RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 tommer, 1920 × 1200
support: Testet av fellesskapet
root: Releer, knappelys, nærhet (su fra appen er rapportert å virke)
webview_ships_with: 'Chromium 83 på fastvare fra 2024-07; 131 på fastvare fra 2025-12'
webview_can_reach: 'Ikke fastslått — root og userdebug alene bekrefter ikke en erstatning'
released: 'ikke før 2021 (anslag basert på RK3566 SoC)'
sold_as_note: 'Zigbee (Tuya)-versjon med to nettreleer, AC 100-240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Android-versjon uten Zigbee-gateway: RS485, fire knapper, AC 100-240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Som S9E-NZ, med strøm over Ethernet (PoE) eller DC 9-24 V i stedet for nettspenning'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: db41accf6e7b61442c2e01e028d7caf4ddc77cef
---

Det er ikke funnet utgivelsesmerknader fra produsenten for de to versjonene dokumentert her. Sammenligningen bygger på disse bildene.

:::note
Spesifikasjonene kommer fra Smateks salgsoppføring. Kontrollveiene kommer fra [seaky/nspanel_pro_tools_apk sak 98](https://github.com/seaky/nspanel_pro_tools_apk/issues/98), Home Assistant-forumet og eierrapporter. En eier har slått releer og knappelys av og på fra Home Assistant på fastvare 1.1.0 ([sak 93](https://github.com/panel-assistant/android/issues/93)). Den medfølgende S9E-profilen er eksperimentell. Fastvarebildene og eierrapportene bekrefter enkelte veier på fastvaren angitt nedenfor; de fastslår ikke full støtte for alle S9E-enheter.
:::

Et 10,1-tommers **1920×1200** RK3566-panel for innfelling, med samme SoC-familie som TPA10, **to innebygde nettreleer**, fire LED-belyste knapper, en nærhetsradar og **Zigbee, Ethernet og RS485**.

<a id="initial-debugging-access"></a>

## Første tilgang til feilsøking

Begge de undersøkte fabrikkbyggene (`S9_Android_1.0.2` / `20240712` og `S9_Android_1.1.0` / `20251202`) leveres med standard Android 11 (`Launcher3QuickStep` og de vanlige innstillingene, uten produsentens kiosklås) og starter **nettverks-ADB på TCP-port 5555 automatisk ved hver oppstart**. Koble panelet til Wi-Fi eller Ethernet, finn IP-adressen i Android-innstillingene, og angi `<ip>:5555` i Panel Assistant.

Hvis du foretrekker USB, fungerer også standardtrinnene i Android 11. Åpne **Innstillinger → Om nettbrettet → Buildnummer** (trykk sju ganger), og gå deretter til **System → Utvikleralternativer → USB-feilsøking**. Bruk en USB-kabel som støtter dataoverføring og [USB-installasjonsprogrammet](/nb/install/install-over-usb/). Root-tilgang og første tilgang til feilsøking er to ulike ting. Hvis panelet låser seg, se [Få i gang et panel som har låst seg](/nb/hardware/guides/rescue-a-stuck-panel/).

<a id="also-sold-as"></a>

## Selges også som

Smatek S9E, Smatek S9, S9E-NZ (uten Zigbee-gateway), S9PE, S9PE-NZ (PoE-variant), `Build.MODEL` S9, `Build.DEVICE` rk3566_r, `ro.product.version` S9_Android_1.0.2 og S9_Android_1.1.0.

:::tip
**Releene kobler nettspenningslaster** (root sysfs, rapportert som fungerende av en eier på fastvare 1.1.0). Den medfølgende [S9E-profilen](#buttons-f1-to-f4-keyevents-app-direct) fanger de fire **F1–F4**-knappene gjennom root-hjelperen. Sjekk WebView først: fastvaren fra 2024-07 leveres med **Chromium 83**.
:::

|                |                                                                                                                                                                                                                                                                                                |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC            | Rockchip **RK3566** (fire Cortex-A55), samme SoC-familie som TPA10                                                                                                                                                                                                                             |
| RAM og lagring | **2 GB** RAM, **16 GB** eMMC                                                                                                                                                                                                                                                                   |
| Skjerm         | **10,1 tommer**, **1920×1200**, flerberøring                                                                                                                                                                                                                                                   |
| Android        | 11                                                                                                                                                                                                                                                                                             |
| Tilkobling     | Wi-Fi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485** (en PoE-variant, **S9PE**, finnes også)                                                                                                                                                                                             |
| Sensorer       | nærhets**radar**, omgivelses**lys**, **temperatur og luftfuktighet**                                                                                                                                                                                                                           |
| Innganger      | **4 fysiske knapper** med individuelle LED-er                                                                                                                                                                                                                                                  |
| Releer         | **2 innebygde nettreleer**                                                                                                                                                                                                                                                                     |
| Root           | produsentappen inneholder en root-kommandovei (`execRootCmd`). En eier rapporterer at `su` virket fra appens sandkasse på fastvare 1.1.0. Root-tilgang fra appen og hjelperveien er ubekreftet på annen fastvare.                                                                              |
| Utgitt         | Ikke sikkert datert; RK3566-familien kom ikke på markedet før rundt 2021, den beste nedre grensen som er funnet for panelet ([omtale av RK3566-datablad, CNX Software, desember 2020](https://www.cnx-software.com/2020/12/16/rockchip-rk3566-and-rk3568-datasheets-and-features-comparison/)) |

:::danger
Kontrollene nedenfor er **skriving til sysfs med root-tilgang**, og releene kobler **nettspenningslaster**. En eier rapporterer at releene og knappenes LED-er fungerer på 1.1.0. Analyse av fabrikkavbildningene bekrefter at 1.0.2 og 1.1.0 har samme Linux 4.19.232-driver, `st_relay`/`st-relay-timer`, i `boot.img` og samme U-Boot-gjenoppretting av relétilstand ved oppstart med `ralaysave` i `vendor_storage` i `uboot.img`. Drift med 1.0.2 er fremdeles ikke bekreftet på fysisk maskinvare. Kontroller derfor dette på din S9E før du stoler på det.
:::

:::tip
Den eldre fastvaren leveres med **Chromium 83**. Fastvaren fra 2025-12 leveres med Chromium 131. Ingen WebView-erstatning er bekreftet på denne modellen. Root og et userdebug-bygg alene beviser ikke at en erstatning er kompatibel. Se [Oppdatere systemets WebView](/nb/hardware/guides/update-the-webview/).
:::

:::tip
S9E har fire funksjonsknapper foran og ingen dokumentert kombinasjon av strøm- og volumknapper for gjenoppretting. Nettverks-ADB på TCP-port 5555 aktiveres ved oppstart på både 1.0.2 og 1.1.0. **U-Boot i 1.1.0 fjerner gjenopprettingsutløseren `smatekrepair`/`user_reboot_count` etter fem avbrutte oppstarter**, som finnes i U-Boot i 1.0.2. 1.1.0 legger til `storage_detection.sh`, som utløser sletting av `/data` i gjenopprettingsmodus hvis ledig plass på `/data` faller under 100 MB og oppstarten ikke fullføres innen 180 s. Les [Sikkerhetskopiering og gjenoppretting av fastvare](/nb/hardware/guides/firmware-backup-and-restore/#per-panel-notes) før du arbeider med partisjoner.
:::

<a id="firmware-versions"></a>

## Fastvareversjoner

To fabrikkbilder er analysert. De er blokkbaserte OTA-`.zip`-filer i AOSPs format for dynamiske partisjoner: dekomprimer `.new.dat.br` med `brotli -d`, pakk ut superbildet med `lpunpack`, og søk deretter i `build.prop` og init-`.rc`-filene med `strings`. Begge rapporterer `Build.MODEL` **`S9`**, `Build.DEVICE` **`rk3566_r`** og Android 11; produsentens byggkode finnes i **`ro.product.version`**:

| Bilde                              | `ro.product.version` | Bygg                         | Reléklasse            |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

:::caution
**Reléenes sysfs-klasse ble endret mellom de to dokumenterte fastvarebildene.** 1.0.2-bildet bruker `/sys/class/st_relay`, mens 1.1.0-bildet bruker `/sys/class/strelay`. Sistnevnte finnes også i [en eierrapport](https://github.com/panel-assistant/android/issues/3). Panelappen prøver begge klassenavnene og bruker det panelet tilbyr. Se [Releer](#relays-strelay-or-st_relay-class-root).
:::

Rapportøren delte begge bildene fra Smatek: `S9_1920x1200_20240712_Android_US` (**1.0.2**) og `S9_1920x1200_20251202_Android_US` (**1.1.0**). De opprinnelige Smatek-lenkene på `docs.smatek.store:10001` kan ikke lenger nås; kontakt Smatek-støtte eller rapportøren for en kopi.

Begge bildene har en produktversjon med S9-prefiks. Den medfølgende profilen bruker prefikset som én av samsvarsreglene. At en profil matcher, bekrefter ikke maskinvareveiene på annen fastvare.

<a id="relays-strelay-or-st_relay-class-root"></a>

## Releer: `strelay`- eller `st_relay`-klasse (root)

Panelappen tilbyr de to nettreleene som `switch.<panel>_relay1` og `switch.<panel>_relay2`, bare på paneler som har reléenes sysfs-klasse.

:::note
**Klassenavnet avhenger av fastvaren** (se [Fastvareversjoner](#firmware-versions)): `st_relay` i det dokumenterte 1.0.2-bildet og `strelay` i det dokumenterte 1.1.0-bildet. Analyse av fabrikkbildene bekrefter at begge har samme Linux 4.19.232-driver, `st_relay`/`st-relay-timer`, i `boot.img` og samme U-Boot-gjenoppretting av relétilstand ved oppstart med `ralaysave` i `vendor_storage` i `uboot.img`. Panelappen prøver **begge** navnene. Drift med 1.0.2 er fremdeles ikke bekreftet på fysisk maskinvare.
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

## Knapper: `F1` til `F4` gjennom root-hjelperen

Med den medfølgende eksperimentelle S9E-profilen i panelapp 1.0.8 og utviklingsappen 1.1 leser root-hjelperen de fire tastene gjennom evdev. Home Assistant mottar `KEYCODE_F1` til `KEYCODE_F4` på `event.<panel>_button`, med en tilsvarende `_RELEASED`-hendelse når hver tast slippes. Profilen tar eksklusivt tak i tastene for å unngå at hvert trykk også rapporteres gjennom Androids tilgjengelighetstjeneste.

<a id="led-per-button-gpio-backlight"></a>

## LED: GPIO-baklys per knapp

Hver knapp har en LED på `/sys/class/gpio/gpio<16+keycode>/value`, altså GPIO **147 til 150** for F1 til F4. Hver er ensfarget og enten på eller av. Panelappen tilbyr dem som `light.<panel>_button_led1` til `light.<panel>_button_led4` (slått av og på gjennom `su`), telt fra profilens `hardware.button_led_gpio_base`. LED-ene ligger **ikke** under `/sys/class/leds`, som bare inneholder SD-kort-LED-en `mmc2::` på S9E; de er rå GPIO-er.

:::note
**Fastvareanalyse:** init-skriptene eksporterer **bare `gpio113`**. Knappelyspinnene **gpio147 til gpio150 eksporteres ikke ved oppstart**, så nodene `/sys/class/gpio/gpioNNN/value` finnes ikke før eksport. Panelappen eksporterer hver pinne ved behov og setter den som utgang før første skriving. Derfor virker LED-ene selv om de ikke eksporteres ved oppstart.
:::

```bash
echo 147 > /sys/class/gpio/export        # one-time, if the node is absent
echo 1 > /sys/class/gpio/gpio147/value   # button F1 LED on
```

:::tip
Fastvaren har også en **RGB-status-LED** (`led_r`, `led_g`, `led_b`), en **vibrasjonsmotor** og **aktivitetslys for Ethernet**. Panelappen tilbyr ingen av dem.
:::

<a id="sensors-proximity-comes-from-gpio-18-not-sensormanager"></a>

## Sensorer: nærhet kommer fra GPIO 18, ikke `SensorManager`

:::caution
En nærhetssensor er registrert i `SensorManager` med `Proximity=yes · Binary · 0/1 cm`. På rapportørens S9E leverte den ingen hendelser, mens lyssensoren virket (omtrent 46 lx). Rapportøren bekreftet nærhet gjennom `gpio18`. [Oppfølgingsrapport](https://github.com/panel-assistant/android/issues/5).
:::

Appens S9E-profil leser nærhet fra GPIO 18 gjennom root-hjelperen.

```bash
cat /sys/class/gpio/gpio18/value   # 1 = near, 0 = far  (no export needed — reporter-confirmed)
```

S9E-profilen erklærer `sensors.proximity_gpio: 18`. Root-hjelperen holder verdideskriptoren åpen og strømmer endringer umiddelbart der kjernen støtter GPIO-flanker. Ellers sjekker den samme deskriptor to ganger i sekundet. Tap av deskriptoren rapporteres uttrykkelig, slik at Home Assistant viser sensoren som utilgjengelig til den gjenopprettede hjelperstrømmen leverer gjeldende verdi. Signalet bruker samme veiledede oppsett og lagrede kalibrering som Android-sensorer. Kalibrert tilstedeværelse og bevegelsesutdata blir tilgjengelig etter at oppsettet lykkes. En rapportør bekreftet at GPIO 18 leser **0 langt unna, 1 nær**, og det veiledede oppsettet måler endepunktene. Omgivelseslys bruker `SensorManager`. I den medfølgende profilen bruker romtemperatur og luftfuktighet root-hjelperens direkte I²C-sensorvei.

<a id="access-model-summary"></a>

## Oppsummering av tilgang

- **Releer:** `switch.<panel>_relay1` og `switch.<panel>_relay2` gjennom reléenes sysfs-klasse (root); både `strelay` og `st_relay` prøves.
- **Knapper:** `event.<panel>_button` med `KEYCODE_F1` til `KEYCODE_F4` og tilsvarende `_RELEASED`-hendelser gjennom root-hjelperen.
- **Knappelys:** `light.<panel>_button_led1` til `light.<panel>_button_led4` gjennom `su` (GPIO 147 til 150, eksportert ved behov).
- **Nærhet:** en kalibrert `binary_sensor.<panel>_proximity` og en normalisert `sensor.<panel>_proximity_level` fra root-hjelperens åpne `gpio18`-hendelsesstrøm.
- **Lys:** `sensor.<panel>_illuminance` gjennom `SensorManager`, rapportert som fungerende.
- **Romtemperatur og luftfuktighet:** leses av root-hjelperen gjennom den profilerte direkte I²C-veien.
- **Skjerm av:** den medfølgende profilen velger `su-blpower` for å slå av baklyset mens Android forblir interaktivt. Appen prøver root-hjelperen først og kan bruke `su` fra appen hvis hjelperen ikke svarer.

<a id="sources"></a>

## Kilder

- [Smatek S9E-rapporten på GitHub](https://github.com/panel-assistant/android/issues/3): rapportørens `/diag` (identifikasjonsstrenger, `SensorManager`-nærhet), endringen av reléklassen fra `st_relay` til `strelay` og de to fastvarebildene.
- Smatek S9E-fabrikkfastvare delt av rapportøren: 1.0.2 (20240712) og 1.1.0 (20251202), de to analyserte bildene. De opprinnelige Smatek-lenkene (`docs.smatek.store:10001`) kan ikke lenger nås.
- [seaky/nspanel_pro_tools_apk sak 98, «Legg til støtte for Smatek S9E»](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): kontrollveiene for releer (`st_relay`), knapper (tastekoder 131 til 134), knappelys (GPIO 147 til 150) og nærhet (GPIO 18).
- [Home Assistant-forumet: «<span lang="en">Smatek S9E Touch Panel</span>»](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244): WebView-oppdatering, GPIO 18-nærhetsskript og integrasjonsmerknader.
- [Smatek S9E-produktside](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Smatek S9E-NZ-variant med nettspenning](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Smatek S9PE-NZ PoE-variant](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Smatek S9E-spesifikasjonsark (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf): en bildeskanning der tekst ikke kan trekkes ut, men som er originaldatabladet.
