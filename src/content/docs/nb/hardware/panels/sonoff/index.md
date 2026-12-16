---
title: Sonoff NSPanel Pro
description: Maskinvareopplysninger om de opprinnelige Sonoff NSPanel Pro-modellene 86P og 120P, med Rockchip PX30 og innebygd Zigbee-radio.
vendor: Sonoff
panelIndex: true
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
sidebar:
  label: Oversikt
  order: 0
---

Den opprinnelige NSPanel Pro-serien finnes som to fysisk forskjellige paneler, **[86P](/nb/hardware/panels/sonoff/nspanel-pro-86p/)** og **[120P](/nb/hardware/panels/sonoff/nspanel-pro-120p/)**. Navnene viser til europeiske veggbokser på 86 mm og 120 mm. Begge har innebygd **Zigbee 3.0-koordinator**, mangler NFC og IR og har den minst kraftige prosessoren blant de fullt støttede panelene. Nesten alt på denne siden gjelder begge, blant annet fremgangsmåten for root, WebView, LED, sensorer og Zigbee-gateway. På modellsidene finner du spesifikasjonene for hver variant og de få opplysningene som skiller dem. Undersøkelsene ble hovedsakelig gjort på en fysisk **86P** (Android 8.1 med root og toolbox-`su`). Der det er angitt, er opplysningene også kontrollert på en fysisk 120P.

**[NSPanel Pro Gen2 86](/nb/hardware/panels/sonoff/nspanel-pro-gen2-86/)** er varianten med to releer på samme plattform og fastvareserie (RK3326-**S**, to releer, EFR32**MG24**). Den kjører Android 11 i stedet for 8.1. Fra panelappversjon 1.0.5 har den en egen NSPanel Pro Gen2-profil som styrer de to releene. Eieren fxsml rapporterte maskinvareopplysninger fra to enheter. Takk, fxsml.

<a id="also-sold-as"></a>

## Andre salgsnavn

Sonoff NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro 86P, NSPanel Pro 120P, NSPanel120P, NSPanel Pro Gen1, px30_evb, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro, nspanel-pro-ver120. [NSPanel Pro Gen2 86](/nb/hardware/panels/sonoff/nspanel-pro-gen2-86/) har en egen side. Tuya S6E og T6E er andre kretskort med egen maskinvare.

:::tip
Panelet leveres som **`userdebug` uten ADB-passord**, så `adb root` fungerer direkte. **LED-en er ikke kartlagt**. Vi har ikke funnet noe styrbart RGB-grensesnitt. Lys og nærhet kan leses direkte av appen. Den innebygde **EFR32 Zigbee-radioen** styres via en lokal megler og krever ingen ny flashing. Installasjon og oppdatering av panelappen fra Home Assistant kan også installere den verifiserte WebView-versjonen. Se [Oppdater WebView først](#webview-update-this-first).
:::

|                  |                                                                                                                                                     |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC              | Rockchip **PX30 / rk3326**                                                                                                                          |
| CPU              | 4 × **Cortex-A35** med opptil **1,512 GHz** (408 MHz i hvile)                                                                                       |
| GPU              | **Mali-G31** (bekreftet på enheten)                                                                                                                 |
| Skjerm           | **Kvadratisk, 480×480** (1:1), ca. 4 tommer, 160 dpi (mdpi, passer godt til ca. 170 fysiske ppi), 60 Hz, visningsflate på **480×480 dp**            |
| RAM              | **2 GB** (ca. 1960 MB tilgjengelig)                                                                                                                 |
| Lagring          | eMMC, ca. 3,5 GB på `/data`                                                                                                                         |
| Android          | 8.1 (API 27)                                                                                                                                        |
| ABI              | arm64-v8a                                                                                                                                           |
| Radiogrensesnitt | **Zigbee 3.0** (Silicon Labs EFR32-koordinator på UART `ttyS5`, se nedenfor), Wi-Fi og Bluetooth. Ingen NFC, IR, Ethernet eller mobilnettilkobling. |

:::note
Cortex-A35 er en strømgjerrig kjerne som gjør vesentlig mindre arbeid per klokkesyklus enn A55 (TPA10) og A72 (WF1589T). Med 2 GB RAM ligger NSPanel Pro i **nedre del av ytelsesskalaen** blant de fullt støttede panelene. Se [ytelsessammenligningen](/nb/hardware/#performance-comparison).
:::

:::tip
Skal du bytte fastvare på et panel uten knapper? Les [Sikkerhetskopiering og gjenoppretting av fastvare](/nb/hardware/guides/firmware-backup-and-restore/) først. NSPanel Pro bruker [seakys modellspesifikke verktøy](/nb/hardware/guides/firmware-backup-and-restore/#per-panel-notes) i stedet for `rkdeveloptool`.
:::

<a id="variants-86p-and-120p"></a>

## Varianter: 86P og 120P

Spesifikasjonene ovenfor og det meste på siden stammer fra en **86P**. **120P** bruker et annet kretskort. Se sidene for [86P](/nb/hardware/panels/sonoff/nspanel-pro-86p/) og [120P](/nb/hardware/panels/sonoff/nspanel-pro-120p/) for en egen spesifikasjonstabell og et bilde av hver variant.

|                           | NSPanel Pro **86P**                                                                                                                                                                    | NSPanel Pro **120P**                                                                                                                          |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC                       | Rockchip **PX30**                                                                                                                                                                      | Rockchip **RK3326-S** (samme PX30/RK3326-familie, `ro.board.platform=rk3326`, enhetstre `rockchip,px30`)                                      |
| Skjerm                    | Kvadratisk, **480×480**, ca. 160 dpi, bare stående                                                                                                                                     | **750×1334** stående, **240 dpi** (overstyrt til 250), liggende visning tilgjengelig. Omtrent 1 cm smalere og lengre enn 86P                  |
| Bygg-ID-er                | Begge rapporterer `ro.product.model/device/name = px30_evb`. Dette er et felles Rockchip-kortnavn som ikke skiller variantene sikkert                                                  | Som 86P                                                                                                                                       |
| `ro.product.version`      | På formen `NSPanel86P_x.y.z` eller `s6_android_x.y.z`                                                                                                                                  | `NSPanel120P_x.y.z` (OTA-kanal `nspanel-pro-ver120`, fullstendig ROM `SN_3326S_750X1334_…`)                                                   |
| OTA-format                | Fullstendig ROM til og med **4.0.12**. Senere utgivelser i katalogen leveres som differansepakker eller rene appoppdateringer (se [fastvaresiden](/nb/hardware/firmware/nspanel-pro/)) | Som 86P                                                                                                                                       |
| Fastvare og nærhetssensor | **4.0.12 gjeninnførte målinger over et verdiområde**                                                                                                                                   | Målingene forble **binære** på 4.x (kjernene er forskjellige for de to modellene, se [Sensorer](#sensors-light-and-proximity-are-app-direct)) |

Begge har EFR32 Zigbee-radio, Android 8.1 (AOSP), arm64-v8a og samme fremgangsmåte for root og gjenoppretting som beskrevet nedenfor. Følgende ble bekreftet på en fysisk 120P med fastvaren `NSPanel120P_3.7.1`: `wm size` 750×1334, tetthet 240, `ro.board.platform=rk3326`.

:::note
<span lang="en">This page does not recommend a firmware version in prose;</span> den genererte [fastvarekatalogen](/nb/hardware/firmware/) er kilden. Fremgangsmåten for flashing er verifisert på maskinvare til og med **4.4.0**. Senere utgivelser i katalogen er bare verifisert mot CDN-et og aldri flashet på et fysisk panel. Per 2026-08-14 dokumenterer [Sonoffs offentlige endringslogg](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) utgivelser til og med **4.6.0**. Vi fant 4.6.2 og 4.8.0 bare ved å undersøke CDN-et direkte. Omtalen av 4.7.0 finnes bare i en [eWeLink-tråd for brukertilbakemeldinger](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789), som er en diskusjon og ingen utgivelseskunngjøring. **4.5.3** er en ROM-differansepakke på 120P, men bare en appoppdatering på 86P. **4.6.2** er en ren appoppdatering uten ROM-differansepakke i noen av kanalene. En oppgradering kan derfor kreve flere trinn. Mangler et bygg i katalogen, betyr det at vi ikke fant det ved å undersøke CDN-et. Innholdet på CDN-et kan ikke listes, så fravær beviser aldri at bygget ikke finnes.

**Brukere rapporterer gjentatte omstarter med 4.5.1 og 4.5.2**, med omtrent 10 til 60 minutters mellomrom på begge modeller. I tilbakemeldingstråden om 4.7.0 beskriver brukere tilkoblingsproblemer med underenheter etter oppdatering. For noen hjalp en omstart, mens andre oppga at problemet fortsatte. Problemene er verken gjenskapt eller tallfestet, så regn dem som ubekreftede brukerrapporter. Test en nyere utgivelse på ett panel før du oppdaterer flere. **4.0.12** er fortsatt et konservativt valg hvis du vil låse panelet til en bestemt versjon med fullstendig ROM.
:::

<a id="firmware-quirks-by-version"></a>

### Fastvareforskjeller etter versjon

Atferd som varierer med eWeLink-fastvaren, med eldste versjon først. `ro.product.version` er den **interne** ID-en (`NSPanel86P_x.y.z` eller `s6_android_x.y.z` på 86P, `NSPanel120P_x.y.z` på 120P). eWeLink-appen viser et annet versjonsnummer for markedsføring eller OTA (4.0.12, 4.5.x). Bruk `ro.product.version` til deteksjon og all logikk som avhenger av fastvareversjon.

| Fastvare                                   | Særtrekk eller atferd                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Hva du bør gjøre                                                                                                                                                                                                                                                                                                |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Eldre (før 1.3.2)**                      | Ingen ADB-bryter i appen. Utvikleralternativene er utilgjengelige fra grensesnittet                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Aktiver ADB via den interne **OTG-porten** (åpne dekselet). Se [Slik får du ADB- og root-tilgang](#gaining-adb-and-root-access).                                                                                                                                                                                |
| **1.3.2 <span lang="en">and later</span>** | Aktivering av ADB ble flyttet til eWeLink-appen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Åpne _Device Settings_ i eWeLink, trykk på **Device ID** åtte ganger og aktiver ADB i utviklermodus.                                                                                                                                                                                                            |
| **1.4 og nyere**                           | Utviklermodus **fjernet** fra grensesnittet                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Aktiver ADB ved å **slå strømmen av og på fem ganger** under Sonoff-oppstartsanimasjonen. Se [Slik får du ADB- og root-tilgang](#gaining-adb-and-root-access).                                                                                                                                                  |
| **3.5.1 (86P, verifisert)**                | Systemets fabrikk-WebView er **Chromium 107.0.5304.105**, som er altfor gammel for dagens Home Assistant-dashbord. Annen fastvare kan avvike                                                                                                                                                                                                                                                                                                                                                                                           | Bruk den administrerte WebView-oppdateringen eller den manuelle reservemetoden via ADB. Se [Oppdater WebView først](#webview-update-this-first). Panelappens statusbanner varsler også om WebView-versjoner under Chromium 110.                                                                                 |
| **3.7.1 (120P, fysisk enhet)**             | Referansebygg                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | `wm size` 750×1334, tetthet 240, `ro.board.platform=rk3326`.                                                                                                                                                                                                                                                    |
| **4.0.0** (rullet ut fra 2025-09-19)       | Fabrikkfastvaren inkluderer appbutikken F-Droid. Grensesnittet er merkbart raskere                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Kontroller at både **APP** og **OS** viser 4.0.0 eller nyere.                                                                                                                                                                                                                                                   |
| **4.0.12**                                 | Målinger over et verdiområde er tilbake på **86P**. **120P forblir binær** (kjernene er forskjellige for de to modellene)                                                                                                                                                                                                                                                                                                                                                                                                              | Et konservativt valg hvis du vil låse versjonen. Formen på råsignalet avhenger av modell og fastvare. Veiledet nærhetsoppsett kalibrerer og normaliserer begge formene. Se [Sensorer](#sensors-light-and-proximity-are-app-direct).                                                                             |
| **4.5.1 og 4.5.2**                         | **Mange brukere rapporterer gjentatte omstarter** (ca. 10 til 60 minutter, begge modeller). 4.5.2 er en ren appoppdatering oppå 4.5.1                                                                                                                                                                                                                                                                                                                                                                                                  | Disse versjonene er avløst av nyere utgivelser. Lås versjonen til **4.0.12** <span lang="en">for maximum stability</span>, eller test en nyere utgivelse på ett panel først.                                                                                                                                    |
| **4.5.3**                                  | Automatisk Matter-oppdagelse og optimalisert skjermstyring. ROM-differansepakke på 120P, men bare appoppdatering på 86P                                                                                                                                                                                                                                                                                                                                                                                                                | Ingen dokumentasjon på gjentatte omstarter som gjelder 4.5.3 spesifikt. Nyere utgivelser har avløst den.                                                                                                                                                                                                        |
| **4.6.0** (juni 2026)                      | **Local Web Portal** (`nspanelpro.local`: oppsett på lokalnettet, eksport til Home Assistant med MQTT Discovery og Matter-bro). Undersøkelse av CDN-et fant differansepakker fra 4.0.12, 4.4.0 og 4.5.1                                                                                                                                                                                                                                                                                                                                | Dokumentert i Sonoffs offentlige endringslogg. **4.6.2** er registrert som en ren appoppdatering uten ROM-differansepakke i noen av kanalene. Vi har ikke funnet 4.6.1.                                                                                                                                         |
| **4.7.0** (juli 2026)                      | Omtalt i en eWeLink-tråd for brukertilbakemeldinger, men **mangler i Sonoffs offentlige endringslogg**. Gjelder både Gen1 og Gen2. Brukere rapporterer støtte for Basic-releet av femte generasjon (BASIC-1GS). Undersøkelse av CDN-et fant differansepakker fra 4.0.12, 4.4.0, 4.5.1 og 4.6.0 på begge modeller, og fra 4.5.3 bare på 120P                                                                                                                                                                                            | Ubekreftede brukerrapporter om tilkoblingsproblemer med underenheter. For noen hjalp en omstart, mens andre oppga at problemet fortsatte. Test på ett panel før du oppdaterer flere.                                                                                                                            |
| **4.8.0** (august 2026)                    | **Ingen utgivelseskunngjøring eller endringslogg funnet**. Vi fant utgivelsen ved å undersøke CDN-et direkte. Et innlegg fra en eWeLink-ansatt 2026-07-16 i [tråden om utviklingsplanen](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) satte utgivelsen til august og bekreftet én funksjon, nemlig et valg for automatisk oppdatering av panelet via eWeLink-appen. Undersøkelse av CDN-et fant differansepakker fra 4.0.12, 4.4.0, 4.5.1, 4.6.0 og 4.7.0 på begge modeller, og fra 4.5.3 bare på 120P | Resten av innholdet er ukjent. Vi har ikke funnet noen tilbakemeldingstråd, så stabiliteten er ikke vurdert. **Hvis automatisk oppdatering er slått på ved levering, kan panelet oppdatere fastvaren uten tilsyn.** Kontroller innstillingen før du regner med at panelet blir værende på den valgte versjonen. |
| **4.9.x** (`4.9.0` / `4.9.5` / `4.9.6`)    | `com.eWeLinkControlPanel` legger til en innebygd **BTHome BLE-gateway** (`BTHomeService` / `BTHomeBleHandler` med Androids `BluetoothLeScanner` og en bro via `127.0.0.1:1884`), i tillegg til Matter-kontrolleren (`ChipDeviceController`) og oppgradert Zigbee2MQTT i Termux (`ember`-adapter, EmberZNet `8.0.2.0` / EZSP v14).                                                                                                                                                                                                      | **Sameksistens med BLE:** Hvis du kjører en Bluetooth-proxy eller en annen BLE-skanner på panelet, deaktiverer du `com.eWeLinkControlPanel` slik at BTHome BLE-skanneren, Matter-kontrolleren og Termux' Zigbee-vakt med intervall på 60 s ikke konkurrerer om BLE-skanneplasser.                               |

:::note
Dette gjelder den opprinnelige 86P og 120P. [NSPanel Pro Gen2 86](/nb/hardware/panels/sonoff/nspanel-pro-gen2-86/) (RK3326-**S**, to releer, EFR32**MG24**) har en egen side. Sonoff bruker samme fastvareversjonsserie for Gen1 og Gen2 (4.7.0 gjelder begge). Sjekk hver merknad mot den aktuelle modellen selv om versjonsnumrene er felles.
:::

En eier som mistenkte at panelet brukte et **S6E**-kort, rapporterte ledeteksten `px30_evb` og produktversjonen `s6_android_1.0.2` etter å ha flashet en fastvarefil. Verdiene beskriver fastvaren som ble flashet. Seaky fant tilsvarende SystemUI-kode, tjenestekode og SELinux-innstillinger ved sammenligning av en **T6E** på 3.3.5 og en NSPanel Pro 86P på 3.7.0. ([S6E-rapport](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852), [produktversjon](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614483736), [T6E-sammenligning](https://github.com/seaky/nspanel_pro_tools_apk/issues/102#issuecomment-2654668918))

En eier som identifiserte panelet sitt som en **S6**, rapporterte å ha flashet OTA-oppdateringen for NSPanel Pro 3.0 og å ha sett samme Zigbee-radiofastvare etterpå. Kompatibiliteten er fortsatt ubekreftet på S6E og T6E. Seaky advarer om at en Sonoff-oppdatering kan mislykkes eller gjøre at en annen T6E-variant ikke starter. Bruk fastvare for nøyaktig den modellen du har. ([Rapport om flashing på S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944), [diskusjon om T6E-fastvare](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

[**Smatek S9E**](/nb/hardware/panels/smatek/s9e/) og [**Tuya TPA10**](/nb/hardware/panels/tuya/tpa10/) (RK3566, Cortex-A55, Android 11) er egne maskinvaremodeller.

:::danger
Deteksjon kan ikke baseres på `ro.product.model`, siden begge variantene rapporterer `px30_evb`. Bruk `ro.product.version`, skjermmålinger <span lang="en">or `ro.board.platform`</span> for å skille 86P fra 120P. Nærhetssensorens atferd varierer også med modell og fastvare. Veiledet nærhetsoppsett kalibrerer derfor de aktuelle målingene og lagrer resultatet uten å velge en fastvarespesifikk klassifisering.
:::

<a id="gaining-adb-and-root-access"></a>

## Slik får du ADB- og root-tilgang

NSPanel Pro har **ikke ADB-passord**, i motsetning til TPA10. Panelet leveres med et `userdebug`-bygg med testnøkler (`ro.debuggable=1`). Dermed fungerer `adb root`, og `/system` kan monteres på nytt. Det vanskelige er å _komme til_ utvikleralternativene, som eWeLink-fastvaren skjuler på ulike måter avhengig av versjon. Se blakadders veiledninger ([manuell installasjon](https://blakadder.com/nspanel-pro-sideload/), [skjulte funksjoner](https://blakadder.com/nspanel-pro-secrets/)).

**Første tilkobling (86P og 120P).** Om du kan aktivere nettverks-ADB på TCP-port 5555 uten datamaskin, avhenger av fastvaren. Det finnes ingen bekreftet bryter på panelet som fungerer på alle versjoner. Fremgangsmåten via utviklermodus i eWeLink nedenfor er dokumentert for den angitte fastvaren. Det er ikke bekreftet at den gir tilgang på TCP-port 5555 på alle nyere bygg. Hvis nettverks-ADB er utilgjengelig, bruker du USB-fremgangsmåten for din fastvare. Root-kommandoer gir ikke første tilgang.

**1. Aktiver ADB.** Fremgangsmåten avhenger av fastvaren.

- **Eldre fastvare:** Åpne dekselet (fjern skruene på baksiden og koble fra berøringskontakten) for å komme til USB OTG-porten, og koble til en datamaskin. ADB fungerer direkte over USB.
- **Fastvare 1.3.2 <span lang="en">and later</span>:** Åpne panelets _Device Settings_ i **eWeLink-appen**, og trykk på **Device ID** åtte ganger for å aktivere utviklermodus. Da blir ADB tilgjengelig igjen.
- **Fastvare 1.4 og nyere** (utviklermodus fjernet): Slå strømmen av og på **fem ganger** under Sonoff-oppstartsanimasjonen for å tvinge frem en oppstart i gjenopprettingsmodus. Kjør `adb install ultra-small-launcher.apk` mens denne modusen er tilgjengelig. Etter omstart velger du den appen som standard startapp. Trykk deretter på _Settings, System, About tablet, Build number_ sju ganger for å aktivere utvikleralternativene på nytt, og slå på USB-feilsøking.

**2. Bytt til ADB over nettverket** slik at dekselet kan holdes lukket.

<div lang="en">

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # survive reboot (service prop resets)
```

</div>

**3. Få root-tilgang.** Siden dette er et `userdebug`-bygg, gir `adb root` umiddelbart et adbd-skall med root-tilgang. Panelappen kaller `su` fra sitt isolerte appmiljø, så installer en varig `su` i `/system`. Vi har testet **SuperSU `su` 2.76** på `/system/xbin/su`.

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
Deaktiver bare eWeLink-appene (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`) **etter** at ADB og `su` fungerer pålitelig, og du har en annen måte å gå til startskjermen og gå tilbake på. Panelappens navigasjonshandlinger dekker dette. eWeLinks **Zigbee-gateway** kjører uavhengig av disse appene og fortsetter å kjøre. Styr den med [Zigbee-ruterbryteren](#zigbee-gateway) i stedet for å fjerne den.
:::

<a id="webview-update-this-first"></a>

## Oppdater WebView først

Vi verifiserte at en 86P som nettopp var flashet med fastvare `3.5.1` (bygg `164637`), brukte `com.android.webview` **107.0.5304.105** (Chromium 107). Den er for gammel til å vise et Home Assistant-dashbord slik det ser ut i dag. Fastvare og modeller kan ha andre versjoner, så sjekk den installerte WebView-implementeringen før du avgjør om du skal oppdatere. De arkiverte OTA-differansepakkene inneholder ingen WebView-APK. Vi leste derfor versjonen på den fysiske enheten med `dumpsys webviewupdate`. Enheten kjører Chromium **138** etter oppdatering via ADB. Installasjon og oppdatering av panelappen fra Home Assistant kan installere en verifisert kompatibel WebView. Hvis forsøket ikke blir fullført, velger du **Prøv på nytt** i reparasjonsvarselet for paneloppdateringen for å fortsette. Som manuell reservemetode kan du oppdatere via ADB. Se [Oppdater systemets WebView](/nb/hardware/guides/update-the-webview/#manual-fallback).

## LED

Vi fant verken et RGB-grensesnitt i `/sys/class/leds` eller `/dev/ledjni` på denne enheten. Det er dermed **ikke kartlagt noen RGB-LED som kan styres via appen eller sysfs** på NSPanel Pro (sammenlign med `avsux` på TPA10 og `/dev/ledjni` på WF1589T). Skjermlysstyrke og bakgrunnsbelysning bruker Androids standardgrensesnitt.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Sensorer: appen leser lys og nærhet direkte

På TPA10 krever temperatur og luftfuktighet root. NSPanel Pro gjør derimot Sensortek-kombinasjonssensoren tilgjengelig gjennom standardgrensesnittet `SensorManager`. En vanlig app uten root kan lese `android.sensor.light`, `android.sensor.proximity` og `android.sensor.accelerometer`. Panelappen leser lys og nærhet direkte. Panelet har ingen sensor for temperatur eller luftfuktighet.

:::note
**Nærhetsmålingene avhenger av både fastvare og modell.** Sensoren er en Sensortek STK3A5x i en utsparing på det øverste kretskortet bak frontglasset. Hvileverdien varierer mye mellom enheter (én rundt 1000, en annen rundt 4000). Bare den _relative_ endringen betyr noe, så en høy hvileverdi er normalt. Frem til omtrent fastvare **3.3** rapporterer sensoren en måling over et verdiområde med om lag 50 ms mellomrom. Fra ca. **3.3 til 3.4** gikk kjernedriveren over til binære verdier på 0 eller 1. **4.0.12 gjeninnførte målinger over et verdiområde bare på 86P**. **120P forble binær**. Veiledet nærhetsoppsett kalibrerer begge signaltypene og lagrer resultatet. Panelet normaliserer deretter det nyttige verdiområdet på tvers av panelene dine. Profilene trenger derfor ingen fastvarespesifikke terskler eller klassifiseringer for målinger over et verdiområde eller binære målinger. (Kilder: sakene [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) og [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262) i seakys verktøyprosjekt.)
:::

<a id="bound-ic-devices"></a>

### Tilkoblede I²C-enheter

| I²C-adresse         | Driver eller navn            | Funksjon                                                              |
| ------------------- | ---------------------------- | --------------------------------------------------------------------- |
| `0-0020`            | `rk809`                      | PMIC                                                                  |
| `1-001a` / `1-005a` | `CST226` / `CST226SE`        | Kapasitiv berøringskontroller fra Hynitron                            |
| `2-003c`            | `tp`                         | Berøringspanel                                                        |
| `2-0046`            | `ls_stk3a5x` og `ps_stk3a5x` | Sensortek **STK3A5x**, kombinasjonssensor for omgivelseslys og nærhet |
| `2-0047`            | `ls_stk3x3x` og `ps_stk3x3x` | Sensortek **STK3x3x**, lys og nærhet (alternativ komponent)           |

[NSPanel Pro Gen2 86](/nb/hardware/panels/sonoff/nspanel-pro-gen2-86/) avviker ifølge en eier som rapporterte fra to enheter. Lys og nærhet er `ls_stk3acx` og `ps_stk3acx` på `2-0048`, og berøring er `chsc_cap_touch` på `1-002e`.

## Zigbee-gateway

NSPanel Pro har en innebygd **Silicon Labs EFR32 Zigbee 3.0-radio** på UART `/dev/ttyS5`. Den styres av produsentens vertsstakk (`/vendor/bin/siliconlabs_host/zgateway`) via en lokal MQTT-megler. eWeLink-appene bruker samme stakk, og derfor leveres panelet som en eWeLink Zigbee-hub.

Panelappen styrer radioen direkte. `switch.<panel>_zigbee_router` gjør panelet til en Zigbee-**ruter** som utvider det eksisterende maskenettet. Bryteren starter gatewayen og sørger for at rollen er Repeater. Når du slår den av, stopper den gatewayen og frigjør radioen. <span lang="en">It works over the local broker, with no credentials and no direct `ttyS5` handling.</span> Panelet vises deretter som en vanlig ruter hos ZHA- eller Zigbee2MQTT-koordinatoren.

:::note
Rollebytte **flasher ikke fastvaren**. Det involverer verken en `.gbl`-fil eller oppstartslasteren, <span lang="en">it only sets the EZSP node type.</span> Se [Sikkerhetskopiering og gjenoppretting av fastvare](/nb/hardware/guides/firmware-backup-and-restore/) for arbeid med fastvare på partisjonsnivå.
:::

:::note
**Ingen Thread-grenseruter er dokumentert eller kartlagt.** Leverandørens installerte stakk bruker EFR32 som en Zigbee NCP. EFR32MG21-brikken støtter flere protokoller, men det bekrefter verken Thread-fastvare eller en grenseruter på panelet. Sonoff dokumenterer en Matter-bro.

**Fastvare 4.x la om Zigbee-stakken.** Undersøkelser fra brukere fant en avgrening av Zigbee2MQTT, et endret MQTT-passord på enheten og en annen oppstartssekvens. [Sonoff dokumenterer veksling mellom koordinator og ruter](https://sonoff.tech/blogs/news/nspanel-pro-v4-3-0-central-heating-redefining-whole-home-temperature-automation) i gjeldende fastvare. Panelappens styring via lokal megler ble utviklet mot 3.x og eldre og **kan kreve tilpasning på 4.x**. (Brukerkilder: sakene [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) og [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255) i seakys verktøyprosjekt, og [sak 3 i roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3).)
:::

:::caution
**En bruker har bekreftet en feil i leverandørens eldre Zigbee-overvåker på NSPanel Pro 120 med fabrikkfastvare 3.8.0.** Hvis fastvaren inneholder den rekursive tilordningen til `LD_LIBRARY_PATH` som er beskrevet i [brukerens feilrapport](https://github.com/panel-assistant/android/issues/34), kan alle eksterne kommandoer som overvåkeren starter, etter hvert feile med `E2BIG`. Det kan legge beslag på én CPU-kjerne og hindre at overvåkeren starter en stanset `zgateway` på nytt. En omstart løser problemet bare midlertidig. Se [Ytelsesjustering](/nb/manage/performance/) for dokumentasjon og kravene til en trygg reparasjon. Brukerens midlertidige løsning er ikke uavhengig verifisert. Brukeres undersøkelser av 4.0.12 og 4.6.0 fant ikke den sårbare tilordningen.
:::

<a id="requirements-firmware-220-or-later"></a>

### Krav: fastvare 2.2.0 eller nyere

Vertsstakken er **produsentens egen** eWeLink- og Sonoff-gateway og har et versjonsnummer som følger panelets fastvare (for eksempel `sonoff-v3.5.4`). **Zigbee-rutermodus** kom i **NSPanel Pro-fastvare 2.2.0** (2023, i eWeLink-appen under _Device Settings, Pilot Features, Zigbee Mode_). Den lokale vertsstakken fikk støtte for Repeater-modus i gatewaypakke 1.1.9. I praksis gjelder følgende.

- **Gateway finnes** (fastvare 2.2.0 eller nyere, eller manuelt installert): Panelappen oppdager den og publiserer `switch.<panel>_zigbee_router`. <span lang="en">Turn it on and the panel joins your coordinator as a router.</span>
- **Ingen gateway** (svært gammel fastvare, ikke klargjort): Bryteren **vises ikke**, fordi den krever at gatewayens oppstartsskript finnes. Oppdater fastvaren til 2.2.0 eller nyere.

Panelappen **styrer** gatewayen. Den verken leverer eller installerer programmet, som tilhører eWeLink. Fastvare 4.x legger til en Matter-bro og kan eksportere Zigbee-enheter til Home Assistant med MQTT Discovery. Disse funksjonene gir alternativer til ruterrollen.

<a id="gateway-health-and-automatic-containment"></a>

### Gatewaystatus og automatisk skadebegrensning

På et panel med Zigbee rapporterer `sensor.<panel>_zigbee_gateway_health` statusen til leverandørens stakk uavhengig av ruterbryteren. Dermed vises en ukonfigurert fabrikkgateway uten at panelappen får tillatelse til å stoppe den.

Når du uttrykkelig har slått på ruterbryteren, gir panelappen gatewayen 15 minutter til å starte og bli med i nettverket. Deretter sjekker den én gang i minuttet om ett av to tegn på ukontrollert drift slår til. Det ene er et uttrykkelig ugyldig eller ikke tilkoblet nettverk kombinert med mer enn 50 % av én CPU-kjerne i fem målinger på rad. Det andre er minst tre endringer i gatewayens prosess-ID på ti minutter. En ruter som har blitt med i nettverket og har vedvarende høy CPU-bruk, fortsetter å kjøre og utløser bare et varsel. Hvis 4.x-oppsettet er ukjent eller fastvarespesifikk dokumentasjon på innmelding mangler, faller statusen tilbake til `unknown` av sikkerhetshensyn.

Når du slår på Zigbee-ruterbryteren, ber panelappen uttrykkelig om Repeater-modus selv om leverandørens gateway allerede kjører, <span lang="en">so turning it on while your ZHA or Zigbee2MQTT coordinator permits joining acts as a fresh join attempt without starting a second gateway supervisor.</span>

Fanen Konfigurer viser handlingen **Be om å bli med** rett under Zigbee-ruterbryteren. Selve bryteren er den eneste av/på-kontrollen. Åpne for innmelding i ZHA eller Zigbee2MQTT, be om tilkobling, og bekreft at innmelding er åpen. Handlingen ber på nytt om Repeater-modus, starter en ny frist på 15 minutter og sjekker statusen underveis, uten å starte panelet på nytt. I Panel Assistant 1.1 ber den også gatewayen om å søke etter nettverket ditt på fastvare 4.x. Det gjør ikke ruterbryteren, så bruk **Be om å bli med** for å koble et 4.x-panel til nettverket. Knappen er utilgjengelig når ruteren er deaktivert, allerede er med i nettverket eller venter etter en nylig forespørsel.

Hvis gatewayen fremdeles er aktivert og ikke har blitt med i nettverket når fristen går ut, vises et vedvarende varsel på dashbordet og på fanen Installer, med lenke til handlingen på Konfigurer-fanen. Unngå å la den stå slik, siden gjentatte tilkoblingsforsøk kan bruke mye CPU. Koble panelet til nettverket som ruter, eller slå av Zigbee-ruterbryteren.

Hvis en konfigurert eldre gateway oppfyller et vilkår for ukontrollert drift, slår panelappen av ruterbryteren og lagrer at den er av og gjør ett avgrenset forsøk på å begrense problemet. For leverandørens egen stakk kan den bare gripe inn mot Sonoff-overvåkeren, `zgateway` og den tilhørende lokale megleren. Hvis en prosess ikke kan stoppes, fjernes den automatiske omstarteren der det er mulig. Gjenværende gatewayprosesser nedprioriteres med nice 19 og Androids cpuset for bakgrunnsprosesser. Slår du på ruterbryteren senere, får gatewayen én ny oppstartsfrist og ett nytt forsøk.

Statusattributtene omfatter fastvare- og produktversjon, gatewayoppsett og pakkeversjon, tilkoblingsstatus og rolle, avrundet CPU-bruk for gateway og overvåker, antall nylige omstarter og resultatet av skadebegrensningen. De omfatter aldri Zigbee-nettverksnøkkelen, rå innloggingsopplysninger for den lokale megleren, radioens MAC-adresse eller rå `netinfo` fra gatewayen.

<a id="migrating-from-nspaneltools"></a>

### Overgang fra NSPanelTools

Hvis NSPanelTools har installert Sonoff-gatewayen på et eldre panel, blir vertsstakken i `/vendor` værende når du fjerner NSPanelTools. Fjern NSPanelTools før du aktiverer skjerm- og sensorstyringen i Panel Assistant for å unngå doble handlinger. Panel Assistant kan styre den eksisterende gatewayen. Hvis Zigbee-ruterbryteren står på, starter appen gatewayen ved oppstart også når den tidligere oppstartsmekanismen er fjernet.

<a id="ezsp-host-stack-internals"></a>

### Slik fungerer EZSP-vertsstakken

Med leverandørens eldre stakk (3.x og eldre) kjører radioen **EZSP NCP-fastvare** (EFR32MG21, EZSP v8). `zgateway` er et EZSP-_vertsprogram_ i `/vendor/bin/siliconlabs_host/`. Overvåkeren `guard_process.sh` holder programmet i gang (en løkke med intervall på 5 sekunder, startet ved oppstart), og en **lokal mosquitto-megler** på `127.0.0.1:1883` styrer det. Megleren tillater anonym tilgang. Linjen `password_file` er kommentert ut i `mosquitto.conf`. Stakken i 4.x er annerledes, som beskrevet ovenfor.

- Rollestatus: `zigbee/system/network-role/information` returnerer `{"role":"Repeater"|"Coordinator"}`
- Rollebytte: Publiser `{"role":"Repeater"}` på `zigbee/system/network-role/switch`

«Repeater» er rutermodus, som utvider et eksisterende maskenett. Rollen lagres i det ikke-flyktige minnet på NCP-en. Leverandørens `zgateway` blir værende når du fjerner eWeLink-_appene_, fordi den ligger i `/vendor` utenfor APK-ene.

Se [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee) hvis du vil ha en fullstendig, frittstående Zigbee2MQTT- eller ZHA-koordinator _på panelet_. Den erstatter vertsstakken og krever mer ressurser. Panelappen bruker fremgangsmåten beskrevet ovenfor.

<a id="access-model-summary"></a>

## Oversikt over tilgangen

- **Lys, nærhet og akselerometer:** Appen leser direkte via `SensorManager`.
- **Skjermlysstyrke, hvilemodus, navigasjon og talesyntese:** Androids standardgrensesnitt (`su` for å slå bakgrunnsbelysningen helt av).
- **LED:** Ingen kartlagt.
- **Zigbee:** EFR32-radioen styres via den lokale megleren til gatewayen på enheten (`switch.<panel>_zigbee_router`).
- **Radiogrensesnitt:** Zigbee 3.0, Wi-Fi og Bluetooth.

<a id="performance-expectations"></a>

## Forventet ytelse

NSPanel Pro har **begrenset CPU- og minnekapasitet** for omfattende dashbord.

- I hvile kjører prosessoren på 408 MHz og panelet bruker om lag 500 MB RAM. Et tungt dashbord belaster begge deler.
- **2 GB RAM er den største begrensningen.** Dashbordets WebView, Android og bakgrunnsappene konkurrerer om minnet. Store dashbord med mange kort, store bilder, lange historikkgrafer eller ressurskrevende egendefinerte kort kan få WebView til å lastes inn på nytt og få visningen til å hakke.
- Med A35-kjernene er sideoverganger og animasjoner synlig tregere enn på paneler med A55 eller A72.

Hvis du bruker den innebygde visningen, starter du med det automatiske entitetsfilteret for dashbord beskrevet under [Ytelsesjustering](/nb/manage/performance/). Da slipper panelet å behandle tilstander som dashbordet aldri viser. Bruk deretter ytelseskortene på fanen Dashbord til å finne tunge visninger, minnepress og varmebegrensninger før du forenkler dashbordet.
