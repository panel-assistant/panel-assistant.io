---
title: Smatek S9E
description: Hårdvarufakta om Smatek S9E, en 10,1-tums Rockchip RK3566-panel för infällning med två nätspänningsreläer, fyra LED-belysta knappar, radarnärhet, Zigbee, Ethernet och RS485.
vendor: Smatek
model: S9E
soc: Rockchip RK3566
android: '11'
screen: 10,1 tum, 1920 × 1200
support: Testad av användare
root: Reläer, knapplysdioder, närhet (su från appen rapporteras fungera)
webview_ships_with: 'Chromium 83 i fast programvara från 2024-07; 131 i versionen från 2025-12'
webview_can_reach: 'Inte fastställt — root och userdebug verifierar inte i sig ett byte'
released: 'tidigast 2021 (uppskattning utifrån RK3566 SoC)'
sold_as_note: 'Zigbee-version (Tuya) med två nätspänningsreläer, AC 100–240 V'
sold_as:
  - brand: Smatek
    name: 'S9E-NZ'
    note: 'Android-version utan Zigbee-gateway: RS485, fyra knappar, AC 100–240 V'
  - brand: Smatek
    name: 'S9PE-NZ'
    note: 'Som S9E-NZ, men drivs via Ethernet (PoE) eller DC 9–24 V i stället för nätspänning'
evidence: [firmware, documented, platform, owners]
sidebar:
  label: S9E
sourceCommit: db41accf6e7b61442c2e01e028d7caf4ddc77cef
---

Inga versionsanteckningar från tillverkaren hittades för de två versionerna som dokumenteras här. Jämförelsen bygger på dessa avbildningar.

:::note
Specifikationerna kommer från Smateks produktannons. Styrvägarna kommer från [seaky/nspanel_pro_tools_apk ärende 98](https://github.com/seaky/nspanel_pro_tools_apk/issues/98), Home Assistant-forumtråden och ägarrapporter. En ägare har växlat reläer och knapplysdioder från Home Assistant med fast programvara 1.1.0 ([ärende 93](https://github.com/panel-assistant/android/issues/93)). Den medföljande S9E-profilen är experimentell. Avbildningarna och ägarrapporterna bekräftar enskilda vägar på de versioner som anges nedan; de fastställer inte fullt stöd för alla S9E-enheter.
:::

En 10,1-tums RK3566-panel för infällning med **1920×1200**, samma SoC-familj som TPA10, med **två inbyggda nätspänningsreläer**, fyra LED-belysta knappar, en radarnärhetssensor samt **Zigbee, Ethernet och RS485**.

<a id="initial-debugging-access"></a>

## Första åtkomsten för felsökning

Båda de undersökta originalversionerna (`S9_Android_1.0.2` / `20240712` och `S9_Android_1.1.0` / `20251202`) levereras med standard-Android 11 (`Launcher3QuickStep` och Androids vanliga inställningar, utan tillverkarens kiosklåsning) och startar **nätverks-ADB på TCP-port 5555 automatiskt vid varje uppstart**. Anslut panelen till wifi eller Ethernet, läs av dess IP-adress i Android-inställningarna och ange `<ip>:5555` i Panel Assistant.

Om du föredrar USB fungerar också standardvägen i Android 11. Öppna **Inställningar → Om surfplattan → Versionsnummer** (tryck sju gånger) och sedan **System → Utvecklaralternativ → USB-felsökning**. Använd en USB-kabel som kan överföra data och [USB-installationsprogrammet](/sv/install/install-over-usb/). Root-åtkomst och första åtkomst för felsökning är två skilda saker. Om panelen har fastnat, se [Få igång en panel som har fastnat](/sv/hardware/guides/rescue-a-stuck-panel/).

<a id="also-sold-as"></a>

## Säljs även som

Smatek S9E, Smatek S9, S9E-NZ (utan Zigbee-gateway), S9PE, S9PE-NZ (PoE-variant), `Build.MODEL` S9, `Build.DEVICE` rk3566_r, `ro.product.version` S9_Android_1.0.2 och S9_Android_1.1.0.

:::tip
**Reläerna kopplar nätspänningslaster** (root-sysfs, rapporterat fungerande av en ägare på fast programvara 1.1.0). Den medföljande [S9E-profilen](#buttons-f1-to-f4-keyevents-app-direct) fångar de fyra knapparna **F1 till F4** genom root-hjälpprogrammet. Kontrollera WebView först: den fasta programvaran från 2024-07 levereras med **Chromium 83**.
:::

|                 |                                                                                                                                                                                                                                                                                                    |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC             | Rockchip **RK3566** (fyra Cortex-A55), samma SoC-familj som TPA10                                                                                                                                                                                                                                  |
| RAM och lagring | **2 GB** RAM, **16 GB** eMMC                                                                                                                                                                                                                                                                       |
| Skärm           | **10,1 tum**, **1920×1200**, flertrycksstöd                                                                                                                                                                                                                                                        |
| Android         | 11                                                                                                                                                                                                                                                                                                 |
| Anslutningar    | Wi-Fi, Bluetooth, **Zigbee**, **RJ45 Ethernet**, **RS485** (en PoE-variant, **S9PE**, finns också)                                                                                                                                                                                                 |
| Sensorer        | närhets**radar**, omgivnings**ljus**, **temperatur och luftfuktighet**                                                                                                                                                                                                                             |
| Ingångar        | **4 fysiska knappar** med egna lysdioder                                                                                                                                                                                                                                                           |
| Reläer          | **2 inbyggda nätspänningsreläer**                                                                                                                                                                                                                                                                  |
| Root            | tillverkarappen innehåller en väg för root-kommandon (`execRootCmd`). En ägare rapporterar att `su` fungerade från appens sandlåda på fast programvara 1.1.0. Root-åtkomst från appen och hjälpprogramsvägen är inte verifierade på andra versioner.                                               |
| Lansering       | Inte säkert daterad; SoC-familjen RK3566 nådde marknaden först omkring 2021, den bästa nedre tidsgräns som hittats för panelen ([artikel om RK3566-datablad, CNX Software, december 2020](https://www.cnx-software.com/2020/12/16/rockchip-rk3566-and-rk3568-datasheets-and-features-comparison/)) |

:::danger
Kontrollerna nedan **skriver till sysfs med rootbehörighet**, och reläerna kopplar **laster med nätspänning**. En ägare rapporterar att reläerna och knapparnas lysdioder fungerar på 1.1.0. Granskning av fabriksavbildningarna visar att 1.0.2 och 1.1.0 har samma Linux 4.19.232-drivrutin, `st_relay`/`st-relay-timer`, i `boot.img` och samma återställning av relätillstånd vid uppstart via `ralaysave` i `vendor_storage` i U-Boot i `uboot.img`. Driften med 1.0.2 har ännu inte bekräftats på fysisk hårdvara. Kontrollera därför funktionerna på din S9E innan du förlitar dig på dem.
:::

:::tip
Den äldre fasta programvaran levereras med **Chromium 83**. Versionen från 2025-12 levereras med Chromium 131. Inget WebView-byte har verifierats på denna modell. Root och en userdebug-version bevisar inte i sig att ett byte är kompatibelt. Se [Uppdatera systemets WebView](/sv/hardware/guides/update-the-webview/).
:::

:::tip
S9E har fyra funktionsknappar på framsidan och ingen dokumenterad kombination av ström- och volymknappar för återställning. Nätverks-ADB på TCP-port 5555 aktiveras vid uppstart på både 1.0.2 och 1.1.0. **U-Boot i 1.1.0 tar bort `smatekrepair`/`user_reboot_count`**, som utlöser återställning efter fem avbrutna uppstarter i U-Boot i 1.0.2. 1.1.0 lägger till `storage_detection.sh`, som utlöser radering av `/data` i återställningsläge om det lediga utrymmet på `/data` sjunker under 100 MB och uppstarten inte slutförs inom 180 s. Se [Säkerhetskopiering och återställning av fast programvara](/sv/hardware/guides/firmware-backup-and-restore/#per-panel-notes) innan du arbetar med partitionerna.
:::

<a id="firmware-versions"></a>

## Versioner av fast programvara

Två originalavbildningar har analyserats. De är blockbaserade OTA-`.zip`-filer i AOSP:s format för dynamiska partitioner: packa upp `.new.dat.br` med `brotli -d`, packa upp superavbildningen med `lpunpack` och sök sedan i `build.prop` och init-filerna `.rc` med `strings`. Båda rapporterar `Build.MODEL` **`S9`** och `Build.DEVICE` **`rk3566_r`**, Android 11; tillverkarens byggkod finns i **`ro.product.version`**:

| Avbildning                         | `ro.product.version` | Bygge                        | Reläklass             |
| ---------------------------------- | -------------------- | ---------------------------- | --------------------- |
| `S9_1920x1200_20240712_Android_US` | `S9_Android_1.0.2`   | `eng.*.20240712`             | `/sys/class/st_relay` |
| `S9_1920x1200_20251202_Android_US` | `S9_Android_1.1.0`   | `eng.xiaolp.20251202.160404` | `/sys/class/strelay`  |

:::caution
**Reläernas sysfs-klass ändrades mellan de två dokumenterade avbildningarna.** 1.0.2 använder `/sys/class/st_relay`, och 1.1.0 använder `/sys/class/strelay`. Det senare förekommer även i [en ägarrapport](https://github.com/panel-assistant/android/issues/3). Panelappen provar båda klassnamnen och använder det panelen exponerar. Se [Reläer](#relays-strelay-or-st_relay-class-root).
:::

Båda avbildningarna delades av rapportören från Smatek: `S9_1920x1200_20240712_Android_US` (**1.0.2**) och `S9_1920x1200_20251202_Android_US` (**1.1.0**). Smateks ursprungliga nedladdningslänkar på `docs.smatek.store:10001` går inte längre att nå; kontakta Smateks support eller rapportören för en kopia.

Båda avbildningarna har en produktversion med prefixet S9. Den medföljande profilen använder det prefixet som en matchningsregel. Att profilen matchar verifierar inte hårdvaruvägarna på annan fast programvara.

<a id="relays-strelay-or-st_relay-class-root"></a>

## Reläer: klassen `strelay` eller `st_relay` (root)

Panelappen exponerar de två nätspänningsreläerna som `switch.<panel>_relay1` och `switch.<panel>_relay2`, endast på en panel som har reläernas sysfs-klass.

:::note
**Klassnamnet beror på den fasta programvaran** (se [Firmwareversioner](#firmware-versions)): `st_relay` i den dokumenterade 1.0.2-avbildningen och `strelay` i den dokumenterade 1.1.0-avbildningen. Granskning av fabriksavbildningarna bekräftar att båda har samma Linux 4.19.232-drivrutin, `st_relay`/`st-relay-timer`, i `boot.img` och samma återställning av relätillstånd vid uppstart via `ralaysave` i `vendor_storage` i U-Boot i `uboot.img`. Panelappen söker efter **båda** namnen. Driften med 1.0.2 har ännu inte bekräftats på fysisk hårdvara.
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

## Knappar: `F1` till `F4` genom root-hjälpprogrammet

Med den medföljande experimentella S9E-profilen i panelapp 1.0.8 och utvecklingsversionen 1.1 läser root-hjälpprogrammet de fyra knapparna via evdev. Home Assistant tar emot `KEYCODE_F1` till `KEYCODE_F4` på `event.<panel>_button`, med motsvarande `_RELEASED`-händelse när varje knapp släpps. Profilen tar exklusivt kontroll över knapparna så att varje tryck inte också rapporteras genom Androids tillgänglighet.

<a id="led-per-button-gpio-backlight"></a>

## Lysdioder: GPIO-belysning per knapp

Varje knapp har en lysdiod på `/sys/class/gpio/gpio<16+keycode>/value`, vilket är GPIO **147 till 150** för F1 till F4. Varje lysdiod är enfärgad och kan vara på eller av. Panelappen exponerar dem som `light.<panel>_button_led1` till `light.<panel>_button_led4` (växlade via `su`), räknat från profilens `hardware.button_led_gpio_base`. Lysdioderna finns **inte** under `/sys/class/leds`, som på S9E endast innehåller SD-kortets lysdiod `mmc2::`; de är råa GPIO:er.

:::note
**Analys av fast programvara:** init-skripten exporterar **bara `gpio113`**. Knapplysdiodernas stift **gpio147 till gpio150 exporteras inte vid start**, så deras noder `/sys/class/gpio/gpioNNN/value` finns inte förrän de har exporterats. Panelappen exporterar varje stift vid behov och ställer det som utgång före första skrivningen. Därför fungerar lysdioderna trots att de inte exporteras vid start.
:::

```bash
echo 147 > /sys/class/gpio/export        # one-time, if the node is absent
echo 1 > /sys/class/gpio/gpio147/value   # button F1 LED on
```

:::tip
Den fasta programvaran har också en **RGB-statuslysdiod** (`led_r`, `led_g`, `led_b`), en **vibrationsmotor** och **aktivitetslysdioder för Ethernet**. Panelappen exponerar ingen av dem.
:::

<a id="sensors-proximity-comes-from-gpio-18-not-sensormanager"></a>

## Sensorer: närhet kommer från GPIO 18, inte `SensorManager`

:::caution
En närhetssensor är registrerad i `SensorManager` med `Proximity=yes · Binary · 0/1 cm`. På rapportörens S9E levererade den inga händelser, medan ljussensorn fungerade (cirka 46 lx). Rapportören bekräftade närhet genom `gpio18`. [Uppföljningsrapport](https://github.com/panel-assistant/android/issues/5).
:::

Appens S9E-profil läser närhet från GPIO 18 genom root-hjälpprogrammet.

```bash
cat /sys/class/gpio/gpio18/value   # 1 = near, 0 = far  (no export needed — reporter-confirmed)
```

S9E-profilen deklarerar `sensors.proximity_gpio: 18`. Root-hjälpprogrammet håller värdets fildeskriptor öppen och strömmar ändringar omedelbart där kärnan stöder GPIO-flanker. Annars kontrollerar det samma deskriptor två gånger per sekund. Förlust av deskriptorn rapporteras uttryckligen, så Home Assistant visar sensorn som otillgänglig tills den återställda hjälpströmmen ger aktuellt värde. Signalen använder samma guidade inställning och sparade kalibrering som Android-sensorer. Kalibrerad närvaro och gestutmatning blir tillgängliga när inställningen lyckas. En rapportör bekräftade att GPIO 18 läser **0 långt borta, 1 nära**, och den guidade inställningen mäter ändpunkterna. Omgivningsljus använder `SensorManager`. I den medföljande profilen använder rumstemperatur och luftfuktighet root-hjälpprogrammets direkta I²C-sensorväg.

<a id="access-model-summary"></a>

## Sammanfattning av åtkomstmodellen

- **Reläer:** `switch.<panel>_relay1` och `switch.<panel>_relay2` genom reläernas sysfs-klass (root); både `strelay` och `st_relay` provas.
- **Knappar:** `event.<panel>_button` med `KEYCODE_F1` till `KEYCODE_F4` och motsvarande `_RELEASED`-händelser genom root-hjälpprogrammet.
- **Knapplysdioder:** `light.<panel>_button_led1` till `light.<panel>_button_led4` genom `su` (GPIO 147 till 150, exporterade vid behov).
- **Närhet:** kalibrerad `binary_sensor.<panel>_proximity` och normaliserad `sensor.<panel>_proximity_level` från root-hjälpprogrammets öppethållna `gpio18`-händelseström.
- **Ljus:** `sensor.<panel>_illuminance` genom `SensorManager`, rapporterat fungerande.
- **Rumstemperatur och luftfuktighet:** läses av root-hjälpprogrammet genom profilens direkta I²C-väg.
- **Skärmsläckning:** den medföljande profilen väljer `su-blpower` för att släcka bakgrundsbelysningen medan Android förblir interaktivt. Appen provar root-hjälpprogrammet först och kan använda `su` från appen om hjälpprogrammet inte svarar.

<a id="sources"></a>

## Källor

- [Smatek S9E-rapporten på GitHub](https://github.com/panel-assistant/android/issues/3): rapportörens `/diag` (identifieringssträngar, närhet i `SensorManager`), reläklassens namnbyte från `st_relay` till `strelay` och de två avbildningarna.
- Smatek S9E:s originalprogramvara delad av rapportören: 1.0.2 (20240712) och 1.1.0 (20251202), de två analyserade avbildningarna. Smateks ursprungliga nedladdningslänkar (`docs.smatek.store:10001`) går inte längre att nå.
- [seaky/nspanel_pro_tools_apk ärende 98, <span lang="en">”Add Smatek S9E Support”</span>](https://github.com/seaky/nspanel_pro_tools_apk/issues/98): styrvägarna för reläer (`st_relay`), knappar (tangentkoder 131 till 134), knapplysdioder (GPIO 147 till 150) och närhet (GPIO 18).
- [Home Assistant-forumet: <span lang="en">”Smatek S9E Touch Panel”</span>](https://community.home-assistant.io/t/smatek-s9e-touch-panel/828244): WebView-uppdatering, skript för GPIO 18-närhet, integrationsnoteringar.
- [Smatek S9E:s produktsida](https://smatek.com/product/10-1-inch-smart-control-panel-s9e/).
- [Smatek S9E-NZ med nätspänning](https://smatek.com/product/10-1-inch-android-panel-s9e-nz/).
- [Smatek S9PE-NZ med PoE](https://smatek.com/product/10-inch-poe-android-smart-control-panel-s9pe-nz/).
- [Smatek S9E:s specifikationsblad (PDF)](https://smatek.com/wp-content/uploads/2025/03/Smatek-S9E-10-Super-Smart-Control-Panelin-wall-SPEC.pdf): en skanning med enbart bilder som inte kan textextraheras, men det ursprungliga databladet.
