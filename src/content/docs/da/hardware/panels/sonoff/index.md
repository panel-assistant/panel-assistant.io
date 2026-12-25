---
title: Sonoff NSPanel Pro
description: Hardwareoplysninger om de oprindelige Sonoff NSPanel Pro 86P og 120P, to paneler med Rockchip PX30-platform og indbygget Zigbee-radio.
vendor: Sonoff
panelIndex: true
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Oversigt
  order: 0
---

[Slå adb til](#gaining-adb-and-root-access) i eWeLink-appen på din telefon, og [installér derefter panelappen](/da/install/installing-ha-paneld/).

Denne side handler om **[86P](/da/hardware/panels/sonoff/nspanel-pro-86p/)** og **[120P](/da/hardware/panels/sonoff/nspanel-pro-120p/)**, ikke om **[NSPanel Pro Gen2 86](/da/hardware/panels/sonoff/nspanel-pro-gen2-86/)** med to relæer.

<a id="gaining-adb-and-root-access"></a>

## Få adgang via adb og root

:::caution
**På én 120P udløste strøm via USB-porten en fabriksopdatering, der slettede panelets apps og indstillinger.** Prøv først via eWeLink på en 120P. Brug kun USB, hvis du er klar til at sætte panelet op igen.
:::

Med adb kan en computer eller Home Assistant installere apps på panelet. Der er **ingen adgangskode til adb**. Før du udfører et trin med en `adb`-kommando, skal du [installere adb på din computer](/da/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="1-turn-on-adb"></a>

### 1. Slå adb til

**Firmware 1.3.2 og senere, eller hvis du ikke kender din version:**

1. Knyt panelet til din eWeLink-konto.
2. Åbn panelets _Enhedsindstillinger_ i **eWeLink-appen** på din telefon, ikke på panelet.
3. Tryk på **Enheds-id** otte gange, eller indtil _Udviklertilstand_ vises.
4. Slå adb til der.

På nogle firmwareversioner slår dette også adb over netværket til, så kabinettet kan forblive lukket.

Kør `adb connect <panel-ip>:5555` på din computer for at kontrollere forbindelsen. Du finder panelets adresse på routerens liste over tilsluttede enheder.

Hvis forbindelsen oprettes, kan du springe kommandoerne i trin 2 over. Ellers skal du følge USB-vejledningen til ældre firmware. På en 120P kan det slette panelets apps og indstillinger.

**Ældre firmware:** Brug USB-porten inde i kabinettet.

1. Afbryd netstrømmen på eltavlen. Lad den være afbrudt, mens panelet er tilsluttet en computer.
2. På 86P skal du fjerne skruerne på bagsiden og frakoble touchstikket. Porten sidder bag bagdækslet og printkortet.
3. Tilslut computeren via USB. På en 120P kan det slette panelets apps og indstillinger.

På 120P sidder porten også inde i kabinettet, men trin 2 beskriver kun 86P.

**Kun hvis eWeLink-appen ikke tilbyder udviklertilstand** (rapporteret på nogle firmwareversioner fra 1.4): Tving panelet til at starte i gendannelsestilstand. **Dette sletter panelets apps og indstillinger.** Det gendanner også firmwaren fra gendannelsespartitionen, ofte den ældre version, som panelet blev leveret med.

1. Download [Ultra Small Launcher](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) til din computer.
2. Afbryd netstrømmen på eltavlen, åbn derefter kabinettet, og tilslut en computer via USB. Lad netstrømmen være afbrudt, mens computeren er tilsluttet.
3. Afbryd og tilslut strømmen til panelet **fem gange** under Sonoffs opstartsanimation. Brug aldrig afbryderen på eltavlen til dette, mens kabinettet er åbent.
4. Kør `adb install ultra-small-launcher.apk`, mens panelet starter i gendannelsestilstand.
5. Efter genstart skal du vælge den installerede app som standardapp til startskærmen.
6. Gå til _Indstillinger, System, Om tabletten, Buildnummer_, tryk på buildnummeret syv gange, og slå derefter USB-fejlfinding til.

<a id="2-switch-to-network-adb"></a>

### 2. Skift til adb over netværket

Kør disse kommandoer på computeren, mens adb virker via USB:

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # keep network adb on after a restart
```

Hvis du vil installere din egen app, skal du køre `adb -s <panel-ip>:5555 install your-app.apk`.

### 3. Root

Root er valgfrit. Panelappen [kan installeres og køre uden root](/da/hardware/guides/root-access/#what-root-is-for). På dette panel giver root appen mulighed for at slukke baggrundsbelysningen helt.

Root er permanent, selv efter en nulstilling til fabriksindstillingerne. Rootede paneler, der er registreret hos eWeLink, [mister også nogle cloudfunktioner permanent](/da/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

For at få root-adgang skal panelappen bruge en permanent installation af `su`, det program, der giver apps root-adgang. Den testede udgave er **SuperSU `su` 2.76**:

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

Deaktivér først eWeLink-appene (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`), når både adb og `su` virker pålideligt. Du skal også have en anden måde at gå til startskærmen og gå tilbage på, f.eks. panelappens navigationshandlinger. På firmware 4.x kan Zigbee-gatewayen forblive slukket, hvis du deaktiverer `com.eWeLinkControlPanel`, medmindre [kontakten til Zigbee-routeren](#zigbee-gateway) er slået til.

Kilder: blakadders vejledninger om [manuel appinstallation](https://blakadder.com/nspanel-pro-sideload/) og [skjulte funktioner](https://blakadder.com/nspanel-pro-secrets/).

<a id="webview-update-this-first"></a>

## Opdatér WebView først

Systemets WebView viser dit betjeningspanel. Når du installerer eller opdaterer panelappen fra Home Assistant, kan der samtidig installeres en WebView, hvis kompatibilitet er bekræftet.

Hvis opdateringen ikke bliver færdig, skal du vælge **Prøv igen** under Reparationer for panelets opdatering. Den [manuelle løsning](/da/hardware/guides/update-the-webview/#manual-fallback) er at opdatere via adb.

En 86P med firmware 3.5.1 blev leveret med Chromium 107 (`107.0.5304.105`), som er for gammel til et aktuelt Home Assistant-betjeningspanel. Efter en opdatering via adb kører den Chromium 138. Kontrollér først den installerede version.

<a id="variants-86p-and-120p"></a>

## Varianter: 86P og 120P

|                          | 86P                                                         | 120P                                                                     |
| ------------------------ | ----------------------------------------------------------- | ------------------------------------------------------------------------ |
| Skærm                    | **480×480**, kvadratisk, ca. 4 tommer, 160 dpi, kun stående | **750×1334**, stående, 240 dpi (tilsidesat til 250), kan bruges liggende |
| Chip                     | Rockchip **PX30**                                           | Rockchip **RK3326-S**, samme familie                                     |
| `ro.product.version`     | `NSPanel86P_x.y.z` eller `s6_android_x.y.z`                 | `NSPanel120P_x.y.z`                                                      |
| Komplette firmwareimages | Til og med **3.0.0** samt **4.0.12**                        | Kun **4.0.12**                                                           |

Begge har:

- Android 8.1 (API 27), arm64-v8a, 2 GB RAM og ca. 3,5 GB lagerplads til `/data`
- Zigbee 3.0, Wi-Fi og Bluetooth, men ingen NFC, IR, Ethernet eller mobilforbindelse
- en mikrofon og en højttaler, der virker med [stemmeassistenten](/da/manage/voice-assistant/)

Begge angiver modellen som `px30_evb`. Du kan skelne dem fra hinanden på skærmstørrelsen eller ved at køre `adb shell getprop ro.product.version`.

<a id="firmware-quirks-by-version"></a>

### Forskelle mellem firmwareversioner

På begge modeller er det forsigtige valg at blive på **4.0.12**. Prøv først en nyere version på ét panel. Flashning er kun testet på fysisk hardware til og med **4.4.0**.

Tabellen bruger versionsnumrene fra eWeLink-appen, ikke `ro.product.version`.

| Firmware           | Hvad ændrer sig?                                                                                                                                                                                                                           | Sådan gør du                                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| **1.4 og senere**  | Der var meldinger om, at udviklertilstand var fjernet, men ejere melder, at den virker på 1.7.0 og 3.4.0. De undersøgte 4.x-versioner har den stadig                                                                                       | [Prøv først eWeLink-appen](#gaining-adb-and-root-access). Alternativet **sletter panelets apps og indstillinger**. |
| **4.0.0**          | Indeholder appbutikken F-Droid                                                                                                                                                                                                             | Kontrollér, at både **APP** og **OS** viser 4.0.0 eller senere.                                                    |
| **4.5.1 og 4.5.2** | Mange ejere rapporterer gentagne genstarter med ca. 10 til 60 minutters mellemrum på begge modeller. Problemet er ikke genskabt her                                                                                                        | Brug 4.0.12, eller test en nyere version på ét panel.                                                              |
| **4.5.3**          | Automatisk registrering med Matter. Opdaterer systemfirmwaren på 120P, men kun apps på 86P                                                                                                                                                 | Der er ingen dokumentation for gentagne genstarter specifikt på denne version.                                     |
| **4.6.0**          | Lokal webportal på `nspanelpro.local`. Den omfatter både eksport via MQTT Discovery til Home Assistant og Matter Bridge, som begge [kom i 4.1.0](/da/hardware/firmware/nspanel-pro/)                                                       | 4.6.2 opdaterer kun apps.                                                                                          |
| **4.7.0**          | Styring af BASIC-1GS-kontakten fra skærmen. [Ejere rapporterer](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) problemer med forbindelsen til underenheder. Det er ikke verificeret                                         | En genstart løste problemet for nogle ejere, men ikke alle.                                                        |
| **4.8.0**          | Skærmrotation, flere Zigbee-enheder og styring af Smart Security fra Home Assistant. Medarbejdere hos eWeLink [beskrev en mulighed for automatisk opdatering](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) | Stabiliteten er ukendt. Kontrollér indstillingen for automatisk opdatering, ellers kan panelet opdatere sig selv.  |
| **4.9.x**          | `com.eWeLinkControlPanel` tilføjer en BTHome Bluetooth-gateway                                                                                                                                                                             | Hvis panelet kører en Bluetooth-proxy, skal du deaktivere den app. Læs først, [hvornår det er sikkert](#3-root).   |

Se [Sonoffs ændringslog](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) for udgivelsesnoter og [Firmware til NSPanel Pro](/da/hardware/firmware/nspanel-pro/) for download og flashning. Læs [Sikkerhedskopiering og gendannelse af firmware](/da/hardware/guides/firmware-backup-and-restore/#per-panel-notes), før du skifter firmware. Brug ikke `rkdeveloptool` på dette panel.

Brug firmware til præcis din model. Tuya S6E og T6E har anden hardware, og kompatibiliteten med dem er ikke verificeret. Seaky advarer om, at en Sonoff-opdatering [kan forhindre en anden T6E-variant i at starte](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643). Rapporter fra ejere: [S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852) og [S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944).

## Zigbee-gateway

Med panelappen installeret kan panelet fungere som Zigbee-**router** og udvide dit eksisterende ZHA- eller Zigbee2MQTT-netværk. Det kræver firmware **2.2.0 eller senere**, som indeholder Sonoffs egen software til Zigbee-gatewayen. Uden den vises kontakten nedenfor ikke.

1. Tillad tilslutning i ZHA eller Zigbee2MQTT.
2. Slå `switch.<panel>_zigbee_router` til.
3. På firmware 4.x skal du også vælge **Anmod om tilslutning** på fanen Konfigurér i panelappen. På disse versioner er det ikke nok at slå kontakten til for at søge efter et netværk.

Panelet vises derefter som router i ZHA eller Zigbee2MQTT. Hvis det ikke er tilsluttet efter 15 minutter, skal du prøve igen eller slå kontakten fra. Gentagne tilslutningsforsøg kan belaste CPU'en kraftigt.

På firmware 3.x og tidligere kan panelappen slå kontakten fra, hvis gatewayen ikke fungerer korrekt. Sensoren `sensor.<panel>_zigbee_gateway_health` viser gatewayens tilstand. Hvis appen ikke genkender gatewayens opbygning på 4.x, vises `unknown`.

Panelappen understøtter gatewayens opbygning i 4.0.12. En nyere 4.x-version kan kræve en opdatering af appen. Kilder fra brugerne: rapport [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) og [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255) om seakys værktøjer.

Der er ikke dokumenteret nogen Thread Border Router til dette panel.

**Højt CPU-forbrug med fabriksfirmware 3.8.0:** En ejer [bekræftede en fejl i producentens Zigbee-watchdog](https://github.com/panel-assistant/android/issues/34) på en 120P. Fejlen kan lægge beslag på en hel CPU-kerne og forhindre Zigbee i at komme i gang igen. En genstart hjælper kun midlertidigt.

Brugere, der undersøgte 4.0.12 og 4.6.0, fandt ikke fejlen. Panelappen kan advare dig, når den finder fejlen. Se [Justér ydelsen](/da/manage/performance/), før du forsøger en reparation.

**Skifter du fra NSPanelTools:** Fjern det, før du aktiverer Panel Assistants skærm- og sensorstyring. Hvis NSPanelTools har installeret en gateway i `/vendor`, bliver den liggende, og Panel Assistant kan bruge den.

Hvis du i stedet vil køre en fuldt fungerende Zigbee2MQTT- eller ZHA-koordinator på panelet, kan du se [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee). Den erstatter producentens gateway.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Sensorer: Appen aflæser lys og nærhed direkte

Panelappen aflæser lys og nærhed uden root. Der er også et accelerometer, men ingen temperatur- eller fugtsensor.

Brug den vejledte opsætning af nærhedssensoren, da målingerne varierer mellem enheder, modeller og firmwareversioner. En høj værdi i hvile er normal.

- **Ældre firmware:** Målinger med flere mulige værdier.
- **Fra en version mellem ca. 3.0.0 og 3.4 (rapporterne varierer) og frem til 4.0.12:** For det meste kun nær eller fjern. En 86P-ejer fik stadig målinger med flere mulige værdier på 3.7.0.
- **4.0.12:** På 86P har målingerne igen flere mulige værdier. På 120P er der stadig kun nær eller fjern.

Kilder: rapport [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) og [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262) om seakys værktøjer.

## LED

Der er ikke fundet nogen RGB-lysdiode, som kan styres.

<a id="performance-expectations"></a>

## Forventet ydelse

Dette panel har [den laveste ydelse](/da/hardware/#performance-comparison) blandt de fuldt understøttede paneler. Store betjeningspaneler med mange kort, store billeder eller lange historikgrafer kan hakke og genindlæses. Begynd med det automatiske entitetsfilter til betjeningspanelet under [Justér ydelsen](/da/manage/performance/).

<a id="also-sold-as"></a>

## Sælges også som

NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro Gen1, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro-ver120.
