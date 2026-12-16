---
title: Sonoff NSPanel Pro
description: Hardwareoplysninger om de oprindelige Sonoff NSPanel Pro 86P og 120P, to paneler med Rockchip PX30-platform og indbygget Zigbee-radio.
vendor: Sonoff
panelIndex: true
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
sidebar:
  label: Oversigt
  order: 0
---

Den oprindelige NSPanel Pro-serie findes som to fysisk forskellige paneler, **[86P](/da/hardware/panels/sonoff/nspanel-pro-86p/)** og **[120P](/da/hardware/panels/sonoff/nspanel-pro-120p/)**, opkaldt efter EU-vægdåser på 86 mm og 120 mm. Begge har en indbygget **Zigbee 3.0-koordinator**, ingen NFC eller IR og den mindst kraftfulde CPU blandt de fuldt understøttede paneler. Næsten alt på denne side gælder for begge, bl.a. fremgangsmåden til root-adgang, WebView, lysdioder, sensorer og Zigbee-gateway. Hver variants egen side indeholder dens specifikationer og de få oplysninger, hvor modellerne adskiller sig. Undersøgelsen bag denne side er hovedsagelig udført på en fysisk **86P** (Android 8.1, rootet, toolbox-kommanden `su`). Hvor det er angivet, er oplysningerne også verificeret særskilt på en fysisk 120P.

**[NSPanel Pro Gen2 86](/da/hardware/panels/sonoff/nspanel-pro-gen2-86/)** er modellen med to relæer på samme platform og firmwarelinje (RK3326-**S**, to relæer, EFR32**MG24**). Den kører Android 11 i stedet for 8.1, og fra version 1.0.5 har panelappen en særlig profil til NSPanel Pro Gen2, som styrer begge relæer. Ejeren fxsml har rapporteret hardwareoplysninger fra to enheder. Tak til fxsml.

<a id="also-sold-as"></a>

## Sælges også som

Sonoff NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro 86P, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, px30_evb, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro, nspanel-pro-ver120. [NSPanel Pro Gen2 86](/da/hardware/panels/sonoff/nspanel-pro-gen2-86/) har sin egen side. Tuya S6E og T6E er andre printkort med særskilt hardware.

:::tip
Panelet leveres som **`userdebug` uden adgangskode til ADB**, så `adb root` virker direkte. **Lysdioden er ikke kortlagt**. Der er ikke fundet nogen RGB-node, som kan styres. Appen kan aflæse lys og nærhed direkte. Den indbyggede **EFR32 Zigbee-radio** styres via en lokal broker og kræver ingen ny firmware. Installation og opdateringer af panelappen, der startes fra Home Assistant, kan installere den verificerede WebView. Se [Opdatér WebView først](#webview-update-this-first).
:::

|         |                                                                                                                                                  |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC     | Rockchip **PX30 / rk3326**                                                                                                                       |
| CPU     | 4× **Cortex-A35** ved op til **1,512 GHz** (408 MHz i tomgang)                                                                                   |
| GPU     | **Mali-G31** (bekræftet på enheden)                                                                                                              |
| Skærm   | **480×480, kvadratisk** (1:1), ca. 4 tommer, 160 dpi (mdpi, tæt på ca. 170 fysiske ppi), 60 Hz, et visningsområde på **480×480 dp**              |
| RAM     | **2 GB** (ca. 1960 MB til rådighed)                                                                                                              |
| Lager   | eMMC, ca. 3,5 GB til `/data`                                                                                                                     |
| Android | 8.1 (API 27)                                                                                                                                     |
| ABI     | arm64-v8a                                                                                                                                        |
| Radioer | **Zigbee 3.0** (Silicon Labs EFR32-koordinator via UART `ttyS5`, se nedenfor), Wi-Fi, Bluetooth. Ingen NFC, IR, Ethernet eller mobilforbindelse. |

:::note
Cortex-A35 er en strømbesparende kerne, der udfører mærkbart mindre arbejde pr. clockcyklus end A55 (TPA10) og A72 (WF1589T). Med 2 GB RAM ligger NSPanel Pro i den **lave ende af ydelsesskalaen** blandt de fuldt understøttede paneler. Se [sammenligningen af ydelse](/da/hardware/#performance-comparison).
:::

:::tip
Vil du skifte firmware på et panel uden knapper? Læs først [Sikkerhedskopiering og gendannelse af firmware](/da/hardware/guides/firmware-backup-and-restore/). Brug [seakys modelspecifikke værktøjer](/da/hardware/guides/firmware-backup-and-restore/#per-panel-notes) til NSPanel Pro. `rkdeveloptool` bruges ikke her.
:::

<a id="variants-86p-and-120p"></a>

## Varianter: 86P og 120P

Specifikationerne ovenfor og hovedparten af siden bygger på målinger på en **86P**. **120P** bruger et andet printkort. På siderne om [86P](/da/hardware/panels/sonoff/nspanel-pro-86p/) og [120P](/da/hardware/panels/sonoff/nspanel-pro-120p/) har hver variant sin egen specifikationstabel og sit eget foto.

|                            | NSPanel Pro **86P**                                                                                                                                                           | NSPanel Pro **120P**                                                                                                                   |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| SoC                        | Rockchip **PX30**                                                                                                                                                             | Rockchip **RK3326-S** (samme PX30/RK3326-familie, `ro.board.platform=rk3326`, enhedstræ `rockchip,px30`)                               |
| Skærm                      | **480×480**, kvadratisk, ca. 160 dpi, kun stående                                                                                                                             | **750×1334**, stående, **240 dpi** (250 dpi ved tilsidesættelse), kan bruges liggende, ca. 1 cm smallere og længere end 86P            |
| Build-id'er                | Begge rapporterer `ro.product.model/device/name = px30_evb`. Det fælles Rockchip-kortnavn kan ikke bruges til at skelne varianterne sikkert                                   | Som 86P                                                                                                                                |
| `ro.product.version`       | Formen `NSPanel86P_x.y.z` eller `s6_android_x.y.z`                                                                                                                            | `NSPanel120P_x.y.z` (OTA-kanal `nspanel-pro-ver120`, fuld ROM `SN_3326S_750X1334_…`)                                                   |
| OTA-format                 | Fuld ROM til og med **4.0.12**. Senere indekserede udgivelser leveres som differenspakker eller rene appopdateringer (se [firmwaresiden](/da/hardware/firmware/nspanel-pro/)) | Som 86P                                                                                                                                |
| Firmware til nærhedssensor | **4.0.12 gendannede målinger med flere mulige værdier**                                                                                                                       | Målingerne forblev **binære** i 4.x (modellerne bruger forskellige kerner. Se [Sensorer](#sensors-light-and-proximity-are-app-direct)) |

Begge har EFR32 Zigbee-radio, Android 8.1 (AOSP) og arm64-v8a. Fremgangsmåderne til root og gendannelse nedenfor gælder for begge. På en fysisk 120P med firmware `NSPanel120P_3.7.1` er følgende verificeret: `wm size` 750×1334, skærmtæthed 240 og `ro.board.platform=rk3326`.

:::note
<span lang="en">This page does not recommend a firmware version in prose;</span> det genererede [firmwareindeks](/da/hardware/firmware/) er den autoritative kilde. Fremgangsmåden til at flashe er verificeret på hardware til og med **4.4.0**. Senere indekserede udgivelser er kun verificeret mod CDN'et og er aldrig flashet på en fysisk enhed. Pr. 14. august 2026 dokumenterer [Sonoffs offentlige ændringslog](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) udgivelser frem til **4.6.0**. 4.6.2 og 4.8.0 blev kun fundet ved at afsøge CDN'et, og 4.7.0 omtales kun i en [tråd med tilbagemeldinger fra brugere af eWeLink](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789). Tråden er en diskussion uden officiel udgivelsesmeddelelse. **4.5.3** er en ROM-differenspakke til 120P, men opdaterer kun appen på 86P. **4.6.2** opdaterer kun appen og har ingen ROM-differenspakke på nogen af kanalerne. En opgradering kan derfor kræve flere trin. Hvis et build mangler i indekset, blev det ikke fundet under afsøgningen. CDN'et kan ikke liste filerne, så fravær i indekset beviser ikke, at buildet ikke findes.

**Brugere har rapporteret gentagne genstarter med 4.5.1 og 4.5.2** med ca. 10 til 60 minutters mellemrum på begge modeller. I tråden om 4.7.0 melder brugere om problemer med forbindelsen til underenheder efter opdatering. For nogle løste en genstart problemet, mens andre beskriver, at det fortsætter. Rapporterne er hverken reproduceret eller kvantificeret og er derfor uverificerede. Verificér en nyere udgivelse på ét panel, før du ruller den ud på flere. **4.0.12** er fortsat det forsigtige valg, hvis du vil fastholde en fuld ROM.
:::

<a id="firmware-quirks-by-version"></a>

### Forskelle mellem firmwareversioner

Adfærden varierer på tværs af eWeLink-firmwaren. Tabellen begynder med de ældste versioner. `ro.product.version` er det **interne** id (`NSPanel86P_x.y.z` eller `s6_android_x.y.z` på 86P, `NSPanel120P_x.y.z` på 120P). eWeLink-appen viser markedsførings- eller OTA-nummeret (4.0.12, 4.5.x). Identifikation og versionsafhængig logik skal læse `ro.product.version`.

| Firmware                                    | Særlig adfærd                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Sådan gør du                                                                                                                                                                                                                                                                              |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ældre (før 1.3.2)**                       | Appen har ingen ADB-kontakt, og udviklerindstillinger kan ikke åbnes fra brugerfladen                                                                                                                                                                                                                                                                                                                                                                                                                              | Slå ADB til via den interne **OTG-port** (åbn kabinettet). Se [Få adgang via ADB og root](#gaining-adb-and-root-access).                                                                                                                                                                  |
| **1.3.2 <span lang="en">and later</span>**  | Indstillingen til ADB er flyttet til eWeLink-appen                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Åbn _Device Settings_ i eWeLink, tryk på **Device ID** otte gange, og slå udviklertilstand og ADB til.                                                                                                                                                                                    |
| **1.4 og senere**                           | Udviklertilstand er **fjernet** fra brugerfladen                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Slå ADB til med **fem strømafbrydelser** under Sonoffs opstartsanimation. Se [Få adgang via ADB og root](#gaining-adb-and-root-access).                                                                                                                                                   |
| **3.5.1 (86P, verificeret)**                | Systemets fabriks-WebView er **Chromium 107.0.5304.105**, som er for gammel til et nutidigt Home Assistant-betjeningspanel. Andre firmwareversioner kan afvige                                                                                                                                                                                                                                                                                                                                                     | Brug den administrerede WebView-opdatering eller den manuelle metode via ADB. Se [Opdatér WebView først](#webview-update-this-first). Panelappens statusbanner gør også opmærksom på WebView-versioner under Chromium 110.                                                                |
| **3.7.1 (120P, målt på enhed)**             | Referencebuild                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | `wm size` 750×1334, skærmtæthed 240, `ro.board.platform=rk3326`.                                                                                                                                                                                                                          |
| **4.0.0** (udrullet fra 19. september 2025) | Fabriksfirmwaren inkluderer appbutikken F-Droid. Brugerfladen er mærkbart hurtigere                                                                                                                                                                                                                                                                                                                                                                                                                                | Kontrollér, at både **APP** og **OS** viser 4.0.0 eller senere.                                                                                                                                                                                                                           |
| **4.0.12**                                  | Målinger med flere mulige værdier er gendannet på **86P**. **120P forbliver binær**, fordi kernerne er forskellige                                                                                                                                                                                                                                                                                                                                                                                                 | Det forsigtige valg af stabil version. Det rå signal afhænger af model og firmware. Vejledt nærhedsopsætning kalibrerer og normaliserer begge typer. Se [Sensorer](#sensors-light-and-proximity-are-app-direct).                                                                          |
| **4.5.1 og 4.5.2**                          | **Mange brugere rapporterer gentagne genstarter** med ca. 10 til 60 minutters mellemrum på begge modeller. 4.5.2 er et applag oven på 4.5.1                                                                                                                                                                                                                                                                                                                                                                        | Afløst af senere udgivelser. Fasthold **4.0.12** <span lang="en">for maximum stability</span>, eller test først en nyere udgivelse på ét panel.                                                                                                                                           |
| **4.5.3**                                   | Automatisk registrering med Matter og optimeringer af skærmstyringen. ROM-differenspakke til 120P, ren appopdatering til 86P                                                                                                                                                                                                                                                                                                                                                                                       | Der er ingen dokumentation for gentagne genstarter specifikt på 4.5.3. Afløst af senere udgivelser.                                                                                                                                                                                       |
| **4.6.0** (juni 2026)                       | **Local Web Portal** (`nspanelpro.local`, opsætning via LAN, eksport til Home Assistant via MQTT Discovery og Matter Bridge). Ved afsøgning af CDN'et blev der fundet differenspakker fra 4.0.12, 4.4.0 og 4.5.1                                                                                                                                                                                                                                                                                                   | Dokumenteret i Sonoffs offentlige ændringslog. **4.6.2** er indekseret som en ren appopdatering uden ROM-differenspakke på nogen af kanalerne. 4.6.1 er ikke fundet.                                                                                                                      |
| **4.7.0** (juli 2026)                       | Omtalt i en tråd med tilbagemeldinger fra eWeLink-brugere, men **mangler i Sonoffs offentlige ændringslog**. Dækker Gen1- og Gen2-paneler. Brugere rapporterer tilføjet understøttelse af Basic-relæet af 5. generation (BASIC-1GS). CDN'et indeholder differenspakker fra 4.0.12, 4.4.0, 4.5.1 og 4.6.0 til begge modeller og fra 4.5.3 kun til 120P                                                                                                                                                              | Brugere rapporterer forbindelsesproblemer med underenheder. For nogle hjalp en genstart, mens andre beskriver, at problemet fortsatte. Rapporterne er uverificerede. Verificér først på ét panel.                                                                                         |
| **4.8.0** (august 2026)                     | **Hverken udgivelsesmeddelelse eller ændringslog er fundet**. Udgivelsen blev fundet ved at afsøge CDN'et. En eWeLink-medarbejder skrev den 16. juli 2026 i [tråden om kommende funktioner](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240), at den var planlagt til august, og bekræftede muligheden for automatisk opdatering af panelet via eWeLink-appen. CDN'et indeholder differenspakker fra 4.0.12, 4.4.0, 4.5.1, 4.6.0 og 4.7.0 til begge modeller og fra 4.5.3 kun til 120P | Det øvrige indhold er ukendt. Der er ikke fundet en tråd med tilbagemeldinger, og stabiliteten er derfor uafklaret. **Er automatisk opdatering slået til ved levering, kan et panel installere firmware uden opsyn**. Kontrollér indstillingen, hvis du vil fastholde en bestemt version. |
| **4.9.x** (`4.9.0` / `4.9.5` / `4.9.6`)     | `com.eWeLinkControlPanel` tilføjer en indbygget **BTHome BLE-gateway** (`BTHomeService` / `BTHomeBleHandler` bruger Androids `BluetoothLeScanner` og videresender via `127.0.0.1:1884`) ved siden af sin Matter-controller (`ChipDeviceController`) og et opgraderet Zigbee2MQTT i Termux (`ember`-adapter, EmberZNet `8.0.2.0` / EZSP v14).                                                                                                                                                                       | **Samtidig brug af BLE:** Hvis du kører en Bluetooth-proxy eller en anden BLE-scanner på panelet, skal du deaktivere `com.eWeLinkControlPanel`, så dets BTHome BLE-scanner, Matter-controller og 60 s Zigbee-watchdog i Termux ikke konkurrerer om BLE-scanningspladserne.                |

:::note
Dette gælder den oprindelige 86P og 120P. [NSPanel Pro Gen2 86](/da/hardware/panels/sonoff/nspanel-pro-gen2-86/) (RK3326-**S**, to relæer, EFR32**MG24**) har sin egen side. Sonoff udgiver Gen1- og Gen2-firmware på samme versionslinje (4.7.0 omfatter begge). Udled hverken en separat firmwarelinje eller identisk adfærd på tværs af generationerne ud fra versionsnummeret.
:::

En ejer, der formodede at have et **S6E**-printkort, rapporterede shell-prompten `px30_evb` og produktversionen `s6_android_1.0.2` efter at have flashet et firmwareimage. Værdierne beskriver det flashede image. Seaky fandt tilsvarende SystemUI-kode, tjenestekode og SELinux-indstillinger ved at sammenligne en **T6E** på 3.3.5 med en NSPanel Pro 86P på 3.7.0. ([S6E-rapport](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852), [produktversion](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [sammenligning med T6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918))

En ejer, der identificerede sit panel som en **S6**, rapporterede at have flashet OTA-opdateringen til NSPanel Pro 3.0 og bagefter set den samme firmware til Zigbee-radioen. Kompatibiliteten med S6E og T6E er stadig uverificeret. Seaky advarer om, at en Sonoff-opdatering kan mislykkes eller gøre en anden T6E-variant ude af stand til at starte. Brug firmware til præcis din model. ([Rapport om flash af S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944), [diskussion om T6E-firmware](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

[**Smatek S9E**](/da/hardware/panels/smatek/s9e/) og [**Tuya TPA10**](/da/hardware/panels/tuya/tpa10/) (RK3566, Cortex-A55, Android 11) er særskilte hardwaremodeller.

:::danger
Identifikationen kan ikke baseres på `ro.product.model`, fordi begge varianter rapporterer `px30_evb`. Brug `ro.product.version`, skærmens mål <span lang="en">or `ro.board.platform`</span> til at skelne 86P fra 120P. Nærhedssensorens adfærd varierer også efter model og firmware. Vejledt nærhedsopsætning kalibrerer derfor de aktuelle målinger og gemmer resultatet uden at vælge en klassifikationsmetode ud fra firmwaren.
:::

<a id="gaining-adb-and-root-access"></a>

## Få adgang via ADB og root

NSPanel Pro har **ingen adgangskode til ADB**, i modsætning til TPA10. Den leveres med et `userdebug`-build med testnøgler (`ro.debuggable=1`), så `adb root` virker, og `/system` kan monteres igen. Den svære del er at _finde_ udviklerindstillingerne, som eWeLink-firmwaren skjuler på forskellige måder alt efter versionen. Fremgangsmåden bygger på blakadders vejledninger ([manuel appinstallation](https://blakadder.com/nspanel-pro-sideload/), [skjulte funktioner](https://blakadder.com/nspanel-pro-secrets/)).

**Første adgang (86P og 120P).** Firmwaren afgør, om du kan slå netværks-ADB på TCP-port 5555 til uden en computer. Der er ingen verificeret kontakt på selve panelet, som virker på alle versioner. Vejen via udviklertilstand i eWeLink er dokumenteret for firmwaren nedenfor. Det er ikke eftervist, at TCP-port 5555 kan åbnes på den måde i alle senere builds. Hvis netværks-ADB ikke er tilgængelig, skal du bruge den dokumenterede USB-metode til din firmware. Kommandoer til root giver ikke den første adgang.

**1. Slå ADB til.** Fremgangsmåden afhænger af firmwaren.

- **Ældre firmware:** Åbn kabinettet (fjern skruerne på bagsiden, og frakobl touchstikket) for at få adgang til OTG-USB-porten. Tilslut en værtscomputer. ADB virker direkte via USB.
- **Firmware 1.3.2 <span lang="en">and later</span>:** Åbn panelets _Device Settings_ i **eWeLink-appen**, og tryk på **Device ID** otte gange for at slå udviklertilstand til, så ADB igen bliver tilgængelig.
- **Firmware 1.4 og senere** (udviklertilstand fjernet): Afbryd og tilslut strømmen til panelet **fem gange** under Sonoffs opstartsanimation for at tvinge det til at starte i gendannelsestilstand. Kør `adb install ultra-small-launcher.apk`, mens denne tilstand er aktiv. Efter genstart skal du vælge den installerede startapp som standard. Gå så til _Settings, System, About tablet, Build number_, og tryk på buildnummeret syv gange for at slå udviklerindstillingerne til igen. Slå derefter USB-fejlfinding til.

**2. Skift til netværks-ADB**, så kabinettet kan forblive lukket.

<div lang="en">

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # survive reboot (service prop resets)
```

</div>

**3. Få root-adgang.** På et `userdebug`-build giver `adb root` straks en shell med root-rettigheder via adbd. Panelappen kalder `su` fra sin egen sandkasse, så installér en permanent `su` i `/system`. Den testede udgave er **SuperSU `su` 2.76** i `/system/xbin/su`.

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
Deaktivér **først** eWeLink-appene (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`), når ADB og `su` virker pålideligt, og du har en anden måde at gå til startskærmen og gå tilbage på. Panelappens navigationshandlinger dækker begge dele. eWeLinks **Zigbee-gateway** er uafhængig af disse apps og fortsætter med at køre. Lad den være installeret, og styr den med [kontakten til Zigbee-routeren](#zigbee-gateway).
:::

<a id="webview-update-this-first"></a>

## Opdatér WebView først

På en 86P, hvor firmware `3.5.1` (build `164637`) lige var flashet, blev `com.android.webview` **107.0.5304.105** (Chromium 107) verificeret. Det er for gammelt til at vise et aktuelt Home Assistant-betjeningspanel. Andre firmwareversioner og modeller kan afvige. Kontrollér derfor den installerede WebView-implementering, før du beslutter dig for at opdatere. De arkiverede OTA-differenspakker indeholder ingen WebView-APK, så versionen blev aflæst på den fysiske enhed med `dumpsys webviewupdate`. Efter en opdatering via ADB kører den enhed Chromium **138**. Installation og panelappopdateringer, der startes fra Home Assistant, kan installere en verificeret og kompatibel WebView. Hvis forsøget ikke bliver færdigt, skal du vælge **Try again** i reparationen af panelets opdatering for at fortsætte. Den manuelle reserveprocedure er at opdatere via ADB. Se [Opdatér systemets WebView](/da/hardware/guides/update-the-webview/#manual-fallback).

## LED

Der blev hverken fundet en RGB-node i `/sys/class/leds` eller en `/dev/ledjni` på denne enhed. Der er derfor **ingen kortlagt RGB-lysdiode, som kan styres via appen eller sysfs** på NSPanel Pro. Til sammenligning har TPA10 noden `avsux`, og WF1589T har `/dev/ledjni`. Skærmens lysstyrke og baggrundsbelysning bruger Androids standardgrænseflader.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Sensorer: Appen aflæser lys og nærhed direkte

På TPA10 kræver temperatur- og fugtmålinger root. NSPanel Pro stiller derimod målinger fra sin kombinerede Sensortek-sensor til rådighed via Androids almindelige `SensorManager`. En app kan aflæse `android.sensor.light`, `android.sensor.proximity` og `android.sensor.accelerometer` uden root. Panelappen aflæser her lys og nærhed direkte. Der er ingen temperatur- eller fugtsensor.

:::note
**Nærhedsmålingerne afhænger af både firmware og model.** Sensoren er en Sensortek STK3A5x i en udskæring i det øverste printkort bag frontglasset. Grundniveauet i hvile varierer betydeligt fra enhed til enhed (ca. 1000 på én, ca. 4000 på en anden). Kun den _relative_ ændring betyder noget, så et højt grundniveau i hvile er normalt. Frem til omkring firmware **3.3** kom der en værdimåling ca. hvert 50. ms. Omkring **3.3 til 3.4** skiftede kernedriveren til de binære værdier 0 og 1. **4.0.12 gendannede målinger med flere mulige værdier på 86P alene**. **120P forblev binær**. Vejledt nærhedsopsætning kalibrerer den relevante signaltype og gemmer resultatet. Derefter ensretter panelet det brugbare måleområde på tværs af dine paneler. Profilerne behøver derfor ingen firmwarespecifikke tærskler og ingen særskilte klassifikationsmetoder til de to signaltyper. (Kilder: rapport [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) og [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262) hos seaky.)
:::

<a id="bound-ic-devices"></a>

### Tilknyttede I²C-enheder

| I²C-adresse         | Driver eller navn            | Funktion                                                             |
| ------------------- | ---------------------------- | -------------------------------------------------------------------- |
| `0-0020`            | `rk809`                      | PMIC                                                                 |
| `1-001a` / `1-005a` | `CST226` / `CST226SE`        | Kapacitiv touchcontroller fra Hynitron                               |
| `2-003c`            | `tp`                         | Touchpanel                                                           |
| `2-0046`            | `ls_stk3a5x` og `ps_stk3a5x` | Sensortek **STK3A5x**, kombineret sensor til omgivelseslys og nærhed |
| `2-0047`            | `ls_stk3x3x` og `ps_stk3x3x` | Sensortek **STK3x3x**, lys- og nærhedssensor (alternativ komponent)  |

[NSPanel Pro Gen2 86](/da/hardware/panels/sonoff/nspanel-pro-gen2-86/) afviger ifølge en ejers rapport fra to enheder. Lys og nærhed er `ls_stk3acx` og `ps_stk3acx` på `2-0048`, og touch er `chsc_cap_touch` på `1-002e`.

## Zigbee-gateway

NSPanel Pro har en indbygget **Silicon Labs EFR32 Zigbee 3.0-radio** på UART `/dev/ttyS5`. Producentens værtssoftware (`/vendor/bin/siliconlabs_host/zgateway`) styrer radioen via en lokal MQTT-broker. eWeLink-appene bruger samme software, så panelet leveres som en eWeLink Zigbee-hub.

Panelappen styrer radioen direkte. `switch.<panel>_zigbee_router` gør panelet til en Zigbee-**router**, der udvider dit eksisterende meshnetværk. Kontakten starter gatewayen og sikrer, at den får rollen Repeater. Når kontakten slås fra, stopper gatewayen, og radioen frigives. <span lang="en">It works over the local broker, with no credentials and no direct `ttyS5` handling.</span> Panelet vises derefter som en almindelig router i din ZHA- eller Zigbee2MQTT-koordinator.

:::note
Et rolleskift **flasher ikke firmwaren**. Der bruges ingen `.gbl`-fil og ingen bootloader. <span lang="en">it only sets the EZSP node type.</span> Se [Sikkerhedskopiering og gendannelse af firmware](/da/hardware/guides/firmware-backup-and-restore/) for arbejde på firmwarepartitioner.
:::

:::note
**Der er hverken dokumenteret eller kortlagt en Thread Border Router.** Producentens installerede software bruger EFR32 som Zigbee NCP. Selve EFR32MG21-chippen kan håndtere flere protokoller. Det dokumenterer hverken Thread-firmware eller en Thread Border Router på panelet. Sonoff dokumenterer en Matter Bridge.

**Firmware 4.x ændrede Zigbee-softwaren.** Brugere, der undersøgte den, fandt en forgrening af Zigbee2MQTT, en anden lokal MQTT-adgangskode og en anden opstartssekvens. [Sonoff dokumenterer skift mellem koordinator og router](https://sonoff.tech/blogs/news/nspanel-pro-v4-3-0-central-heating-redefining-whole-home-temperature-automation) på den aktuelle firmware. Panelappens styring via den lokale broker er dog bygget til 3.x og tidligere og **kan kræve tilpasning til 4.x**. (Kilder fra brugerne: rapport [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) og [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255) hos seaky samt [roottool-rapport 3](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3).)
:::

:::caution
**En bruger har bekræftet en fejl i producentens ældre Zigbee-watchdog på NSPanel Pro 120 med fabriksfirmware 3.8.0.** Firmware, som indeholder den rekursive tildeling til `LD_LIBRARY_PATH` beskrevet i [fejlrapporten](https://github.com/panel-assistant/android/issues/34), kan med tiden få alle de eksterne kommandoer, watchdoggen starter, til at fejle med `E2BIG`. Det kan lægge beslag på en CPU-kerne og forhindre watchdoggen i at genstarte en stoppet `zgateway`. En genstart løser problemet midlertidigt. Se [Justér ydelsen](/da/manage/performance/) for dokumentation og krav til en sikker reparation. Brugerens midlertidige løsning er ikke verificeret uafhængigt. Brugere, der undersøgte 4.0.12 og 4.6.0, fandt ikke den fejlbehæftede tildeling.
:::

<a id="requirements-firmware-220-or-later"></a>

### Krav: Firmware 2.2.0 eller senere

Værtssoftwaren er **producentens egen** eWeLink- og Sonoff-gateway, som versionsstyres i takt med panelets firmware (f.eks. `sonoff-v3.5.4`). Zigbees **routertilstand** kom med **firmware 2.2.0 til NSPanel Pro** (2023, eWeLink-appen, _Device Settings, Pilot Features, Zigbee Mode_). Understøttelse af Repeater i den lokale værtssoftware kom med gatewaypakken 1.1.9. I praksis gælder følgende.

- **Gatewayen er installeret** (firmware 2.2.0 eller senere eller manuel installation). Panelappen finder den og publicerer `switch.<panel>_zigbee_router`. <span lang="en">Turn it on and the panel joins your coordinator as a router.</span>
- **Gatewayen mangler** (meget gammel firmware uden efterfølgende klargøring). Kontakten **vises ikke**, fordi den afhænger af gatewayens startscript. Opdatér firmwaren til 2.2.0 eller senere.

Panelappen **styrer** gatewayen. Den medfølger ikke i appen og installeres ikke af den, da den binære fil tilhører eWeLink. Firmware 4.x tilføjer en Matter-bro og kan eksportere Zigbee-enheder til Home Assistant via MQTT Discovery. Begge dele er alternativer til routerrollen.

<a id="gateway-health-and-automatic-containment"></a>

### Gatewayens tilstand og automatisk begrænsning

På et panel med Zigbee rapporterer `sensor.<panel>_zigbee_gateway_health` tilstanden for producentens software uafhængigt af routerkontakten. En gateway fra fabriksfirmwaren, som ikke er konfigureret i panelappen, kan derfor stadig ses, uden at panelappen får tilladelse til at stoppe den.

Når routerkontakten er slået til udtrykkeligt, giver panelappen 15 minutter til opstart og parring. Derefter tjekker den hvert minut for to tegn på løbsk drift: et netværk, der udtrykkeligt er ugyldigt eller ikke tilsluttet, sammen med mere end 50 % forbrug på én CPU-kerne i fem målinger i træk, eller mindst tre ændringer i gatewayens proces-id inden for ti minutter. En tilsluttet router med vedvarende højt CPU-forbrug fortsætter med at køre og udløser kun en advarsel. Ved ukendt 4.x-opbygning eller manglende firmwarespecifik dokumentation for tilslutning bruges den sikre tilbagefaldsværdi `unknown`.

Når du slår Zigbee-routerkontakten til, anmoder appen udtrykkeligt om Repeater-tilstand, også hvis producentens gateway allerede kører, <span lang="en">so turning it on while your ZHA or Zigbee2MQTT coordinator permits joining acts as a fresh join attempt without starting a second gateway supervisor.</span>

På fanen **Konfigurér** findes handlingen **Anmod om tilslutning** lige under Zigbee-routerkontakten. Selve kontakten er stadig det eneste, der slår routeren til og fra. Tillad tilslutning i ZHA eller Zigbee2MQTT, anmod dernæst om tilslutning, og bekræft, at koordinatoren tillader det. Handlingen anmoder igen om Repeater-tilstand, starter en ny periode på 15 minutter og kontrollerer løbende gatewayens status. Panelet genstartes ikke. Fra Panel Assistant 1.1 beder handlingen på firmware 4.x også gatewayen om at søge efter dit netværk. Routerkontakten starter ingen søgning, så brug **Anmod om tilslutning** til at tilslutte et 4.x-panel. Knappen er utilgængelig, når routeren er slået fra, allerede er tilsluttet eller midlertidigt er låst efter en nylig anmodning.

Hvis den aktiverede gateway stadig ikke er tilsluttet efter perioden, vises en vedvarende advarsel på betjeningspanelet og på fanen **Installér** med link til handlingen under **Konfigurér**. Lad den ikke stå i den tilstand, da gentagne tilslutningsforsøg kan bruge meget CPU. Tilslut panelet som router, eller slå routerkontakten fra.

Hvis en konfigureret gateway på ældre firmware opfylder en af betingelserne for løbsk drift, slår panelappen routerkontakten fra og gemmer indstillingen. Appen forsøger én gang at begrænse problemet. På producentens oprindelige software kan forsøget kun omfatte Sonoffs overvågningsproces, `zgateway` og den tilhørende lokale broker. Hvis en proces ikke kan stoppes, fjernes den komponent, der genstarter processen, hvor det er muligt. Overlevende gatewayprocesser får lavere prioritet med nice 19 og kører i Androids baggrunds-cpuset. Slår du routerkontakten til igen senere, starter en ny periode og et nyt forsøg.

Statusattributterne omfatter firmware- og produktversion, gatewayens opbygning og pakkeversion, tilslutnings- og rollestatus, afrundet CPU-forbrug for gateway og overvågningsproces, antallet af nylige genstarter og resultatet af begrænsningen. De indeholder aldrig Zigbee-netværksnøglen, den lokale brokers rå legitimationsoplysninger, radioens MAC-adresse eller gatewayens rå `netinfo`.

<a id="migrating-from-nspaneltools"></a>

### Skift fra NSPanelTools

Hvis NSPanelTools har installeret Sonoff-gatewayen på et ældre panel, bliver værtssoftwaren i `/vendor` liggende, når NSPanelTools fjernes. Fjern NSPanelTools, før du aktiverer Panel Assistants skærm- og sensorstyring, så handlingerne ikke udføres dobbelt. Panel Assistant kan styre den eksisterende gateway. Hvis Zigbee-routerkontakten står slået til, starter appen gatewayen ved opstart, selv hvis den tidligere opstartsmekanisme er fjernet.

<a id="ezsp-host-stack-internals"></a>

### Sådan virker EZSP-værtssoftwaren

På producentens oprindelige software (3.x og tidligere) kører radioen **EZSP NCP-firmware** (EFR32MG21, EZSP v8). `zgateway` er en binær EZSP-_værtsfil_ i `/vendor/bin/siliconlabs_host/`. Den holdes kørende af sit eget overvågningsscript, `guard_process.sh`, der startes under opstart og kører en løkke hvert femte sekund. Styringen foregår via en **lokal mosquitto-broker** på `127.0.0.1:1883`. Brokeren tillader anonyme forbindelser. Linjen `password_file` i `mosquitto.conf` er kommenteret ud. Softwaren i 4.x fungerer anderledes som beskrevet ovenfor.

- Rollestatus: `zigbee/system/network-role/information` returnerer `{"role":"Repeater"|"Coordinator"}`
- Skift rolle: Publicér `{"role":"Repeater"}` på `zigbee/system/network-role/switch`

»Repeater« er routertilstanden, der udvider et eksisterende meshnetværk. Rollen gemmes i NCP'ens ikke-flygtige hukommelse. Producentens `zgateway` overlever, hvis eWeLink-_appene_ fjernes, fordi gatewayen ligger i `/vendor` uden for APK'erne.

Hvis du vil køre en selvstændig Zigbee2MQTT- eller ZHA-koordinator _på panelet_, kan du se [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee), som erstatter værtssoftwaren. Det kræver flere ressourcer og ligger uden for panelappens funktioner.

<a id="access-model-summary"></a>

## Oversigt over adgang

- **Lys, nærhed og accelerometer:** Aflæses direkte af appen via `SensorManager`.
- **Lysstyrke, dvale, navigation og tekst-til-tale:** Androids standardgrænseflader (`su` for at slukke baggrundsbelysningen helt).
- **Lysdiode:** Ingen kortlagt.
- **Zigbee:** EFR32-radio, der styres via gatewayens lokale broker på panelet (`switch.<panel>_zigbee_router`).
- **Radioer:** Zigbee 3.0, Wi-Fi og Bluetooth.

<a id="performance-expectations"></a>

## Forventet ydelse

På NSPanel Pro **sætter CPU og RAM grænser** for krævende betjeningspaneler.

- I tomgang kører CPU'en ved 408 MHz, og ca. 500 MB RAM er i brug. Et tungt betjeningspanel belaster begge markant.
- **De 2 GB RAM er den afgørende begrænsning.** WebView til betjeningspanelet, Android og baggrundsapps konkurrerer om pladsen. Store betjeningspaneler med mange kort, store billeder, lange historikgrafer eller ressourcekrævende specialkort kan få WebView til at genindlæse og få visningen til at hakke.
- A35-kernerne giver synligt langsommere sideskift og animationer end på paneler med A55- eller A72-kerner.

Hvis du bruger den indbyggede visningsmotor, så begynd med det automatiske entitetsfilter beskrevet under [Justér ydelsen](/da/manage/performance/). Så behandler panelet kun de tilstande, betjeningspanelet viser. Brug derefter ydelseskortene på fanen **Oversigt** til at finde krævende visninger, hukommelsespres eller temperaturbegrænsninger, inden du forenkler betjeningspanelet.
