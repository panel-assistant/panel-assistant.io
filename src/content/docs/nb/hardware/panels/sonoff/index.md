---
title: Sonoff NSPanel Pro
description: Maskinvareopplysninger om de opprinnelige Sonoff NSPanel Pro-modellene 86P og 120P, med Rockchip PX30 og innebygd Zigbee-radio.
vendor: Sonoff
panelIndex: true
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Oversikt
  order: 0
---

[Slå på adb](#gaining-adb-and-root-access) i eWeLink-appen på telefonen, og [installer deretter panelappen](/nb/install/installing-ha-paneld/).

Denne siden gjelder **[86P](/nb/hardware/panels/sonoff/nspanel-pro-86p/)** og **[120P](/nb/hardware/panels/sonoff/nspanel-pro-120p/)**, ikke **[NSPanel Pro Gen2 86](/nb/hardware/panels/sonoff/nspanel-pro-gen2-86/)** med to releer.

<a id="gaining-adb-and-root-access"></a>

## Slik får du adb- og root-tilgang

:::caution
**På én 120P startet en fabrikkoppdatering som slettet appene og innstillingene da panelet fikk strøm via USB-porten.** Prøv eWeLink først på 120P. Bruk USB bare hvis du er forberedt på å sette opp panelet på nytt.
:::

Med adb kan en datamaskin eller Home Assistant installere apper på panelet. Det er **ikke noe adb-passord**. Før du utfører et trinn med en `adb`-kommando, må du [installere adb på datamaskinen](/nb/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="1-turn-on-adb"></a>

### 1. Slå på adb

**Fastvare 1.3.2 og nyere, eller hvis du ikke vet hvilken versjon du har:**

1. Knytt panelet til eWeLink-kontoen din.
2. Åpne panelets _Enhetsinnstillinger_ i **eWeLink-appen** på telefonen, ikke på panelet.
3. Trykk på **Enhets-ID** åtte ganger eller til _Utviklermodus_ vises.
4. Slå på adb der.

På enkelte fastvareversjoner slår dette også på adb over nettverket, slik at du kan la dekselet være lukket.

Kjør `adb connect <panel-ip>:5555` på datamaskinen for å sjekke. Du finner panelets adresse i listen over tilkoblede enheter på ruteren.

Hvis du får kontakt, hopper du over kommandoene i trinn 2. Hvis ikke, følger du USB-fremgangsmåten for eldre fastvare. På 120P kan dette slette appene og innstillingene på panelet.

**Eldre fastvare:** Bruk USB-porten på innsiden av dekselet.

1. Slå av strømmen med sikringen. La den være av så lenge panelet er koblet til en datamaskin.
2. På 86P fjerner du skruene på baksiden og kobler fra berøringskontakten. Porten sitter bak bakdekselet og kretskortet.
3. Koble til datamaskinen via USB. På 120P kan dette slette appene og innstillingene på panelet.

Porten på 120P sitter også på innsiden av dekselet, men trinn 2 beskriver bare 86P.

**Bare hvis eWeLink-appen ikke tilbyr utviklermodus** (rapportert på enkelte fastvareversjoner fra 1.4): Tving frem en oppstart i gjenopprettingsmodus. **Dette sletter appene og innstillingene på panelet.** Det gjenoppretter også fastvaren fra gjenopprettingspartisjonen, ofte den eldre versjonen panelet ble levert med.

1. Last ned [Ultra Small Launcher](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) til datamaskinen.
2. Slå av strømmen med sikringen, åpne dekselet og koble til en datamaskin via USB. La sikringen være av så lenge datamaskinen er tilkoblet.
3. Slå strømmen til panelet av og på **fem ganger** under Sonoff-oppstartsanimasjonen. Bruk aldri sikringen til dette mens dekselet er åpent.
4. Kjør `adb install ultra-small-launcher.apk` mens panelet starter i gjenopprettingsmodus.
5. Etter omstart velger du denne startappen (appen for startskjermen) som standard.
6. Gå til _Innstillinger, System, Om nettbrettet, Byggnummer_, trykk på byggnummeret sju ganger og slå deretter på USB-feilsøking.

<a id="2-switch-to-network-adb"></a>

### 2. Bytt til adb over nettverket

Kjør disse kommandoene på datamaskinen mens adb fungerer via USB:

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # keep network adb on after a restart
```

Kjør `adb -s <panel-ip>:5555 install your-app.apk` for å installere en egen app.

<a id="3-root"></a>

### 3. Root-tilgang

Root-tilgang er valgfri. Panelappen [kan installeres og kjøres uten root-tilgang](/nb/hardware/guides/root-access/#what-root-is-for). På dette panelet gir root-tilgang appen mulighet til å slå bakgrunnsbelysningen helt av.

Root-tilgangen er permanent, selv etter tilbakestilling til fabrikkinnstillingene. Paneler med root-tilgang som er registrert hos eWeLink, [mister også enkelte skyfunksjoner for godt](/nb/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

For å få root-tilgang trenger panelappen en permanent installasjon av `su`, programmet som gir apper root-tilgang. Vi har testet **SuperSU `su` 2.76**:

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

Ikke deaktiver eWeLink-appene (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`) før både adb og `su` fungerer pålitelig. Du trenger også en annen måte å gå til startskjermen og gå tilbake på, for eksempel panelappens navigasjonshandlinger. På fastvare 4.x kan Zigbee-gatewayen bli stående avslått når du deaktiverer `com.eWeLinkControlPanel`, med mindre [Zigbee-ruterbryteren](#zigbee-gateway) er på.

Kilder: blakadders veiledninger om [manuell installasjon](https://blakadder.com/nspanel-pro-sideload/) og [skjulte funksjoner](https://blakadder.com/nspanel-pro-secrets/).

<a id="webview-update-this-first"></a>

## Oppdater WebView først

Systemets WebView viser dashbordet ditt. Når du installerer eller oppdaterer panelappen fra Home Assistant, kan du samtidig få installert en WebView som er bekreftet kompatibel.

Hvis oppdateringen ikke blir fullført, velger du **Prøv på nytt** i reparasjonsvarselet for paneloppdateringen. Den [manuelle reservemetoden](/nb/hardware/guides/update-the-webview/#manual-fallback) er å oppdatere via adb.

En 86P med fastvare 3.5.1 ble levert med Chromium 107 (`107.0.5304.105`), som er for gammel for dagens Home Assistant-dashbord. Etter en oppdatering via adb kjører panelet Chromium 138. Sjekk den installerte versjonen først.

<a id="variants-86p-and-120p"></a>

## Varianter: 86P og 120P

|                             | 86P                                                         | 120P                                                                             |
| --------------------------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Skjerm                      | **480×480** kvadratisk, ca. 4 tommer, 160 dpi, bare stående | **750×1334** stående, 240 dpi (overstyrt til 250), liggende visning tilgjengelig |
| Brikke                      | Rockchip **PX30**                                           | Rockchip **RK3326-S**, samme familie                                             |
| `ro.product.version`        | `NSPanel86P_x.y.z` eller `s6_android_x.y.z`                 | `NSPanel120P_x.y.z`                                                              |
| Fullstendige fastvarebilder | Til og med **3.0.0**, samt **4.0.12**                       | Bare **4.0.12**                                                                  |

Begge har:

- Android 8.1 (API 27), arm64-v8a, 2 GB RAM og ca. 3,5 GB lagringsplass på `/data`
- Zigbee 3.0, Wi-Fi og Bluetooth, men ikke NFC, IR, Ethernet eller mobilnettilkobling
- mikrofon og høyttaler som fungerer med [taleassistenten](/nb/manage/voice-assistant/)

Begge oppgir `px30_evb` som modell. Du kan skille dem fra hverandre ved å se på skjermstørrelsen eller kjøre `adb shell getprop ro.product.version`.

<a id="firmware-quirks-by-version"></a>

### Fastvareforskjeller etter versjon

Det forsiktige valget for begge modellene er å bli på **4.0.12**. Prøv nyere versjoner på ett panel først. Flashing er bare testet på fysisk maskinvare til og med **4.4.0**.

Tabellen bruker versjonsnumrene i eWeLink-appen, ikke `ro.product.version`.

| Fastvare           | Hva som endres                                                                                                                                                                                                                    | Hva du bør gjøre                                                                                                          |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **1.4 og nyere**   | Det ble meldt at utviklermodus var fjernet, men eiere rapporterer at den fungerer på 1.7.0 og 3.4.0. Den finnes fortsatt i de undersøkte 4.x-versjonene                                                                           | [Prøv eWeLink-appen først](#gaining-adb-and-root-access). Reservemetoden **sletter appene og innstillingene på panelet**. |
| **4.0.0**          | Inkluderer appbutikken F-Droid                                                                                                                                                                                                    | Kontroller at både **APP** og **OS** viser 4.0.0 eller nyere.                                                             |
| **4.5.1 og 4.5.2** | Mange eiere rapporterer gjentatte omstarter med omtrent 10 til 60 minutters mellomrom på begge modeller. Vi har ikke klart å gjenskape problemet                                                                                  | Bruk 4.0.12, eller test en nyere utgivelse på ett panel.                                                                  |
| **4.5.3**          | Automatisk Matter-oppdagelse. Oppdaterer systemfastvaren på 120P, men bare appene på 86P                                                                                                                                          | Det er ikke dokumentert gjentatte omstarter for denne versjonen spesifikt.                                                |
| **4.6.0**          | Lokal nettportal på `nspanelpro.local`. Den omfatter både eksport til Home Assistant via MQTT Discovery og Matter-broen. Begge funksjonene [kom i 4.1.0](/nb/hardware/firmware/nspanel-pro/)                                      | 4.6.2 er en ren appoppdatering.                                                                                           |
| **4.7.0**          | Styring av BASIC-1GS-bryteren fra skjermen. [Eiere rapporterer](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) tilkoblingsproblemer med underenheter. Dette er ikke bekreftet                                      | En omstart løste problemet for noen eiere, men ikke alle.                                                                 |
| **4.8.0**          | Skjermrotasjon, flere Zigbee-enheter og styring av Smart Security fra Home Assistant. Ansatte i eWeLink [beskrev et valg for automatisk oppdatering](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) | Stabiliteten er ukjent. Kontroller innstillingen for automatisk oppdatering, ellers kan panelet oppdatere seg selv.       |
| **4.9.x**          | `com.eWeLinkControlPanel` legger til en BTHome Bluetooth-gateway                                                                                                                                                                  | Hvis panelet kjører en Bluetooth-proxy, deaktiverer du denne appen. Les først [når det er trygt](#3-root).                |

Se [Sonoffs endringslogg](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) for utgivelsesmerknader og [NSPanel Pro-fastvare](/nb/hardware/firmware/nspanel-pro/) for nedlastinger og flashing. Les [Sikkerhetskopiering og gjenoppretting av fastvare](/nb/hardware/guides/firmware-backup-and-restore/#per-panel-notes) før du bytter fastvare. Ikke bruk `rkdeveloptool` på dette panelet.

Bruk fastvare for nøyaktig den modellen du har. Tuya S6E og T6E har annen maskinvare, og kompatibiliteten med dem er ikke bekreftet. Seaky advarer om at en Sonoff-oppdatering [kan gjøre at en annen T6E-variant ikke starter](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643). Rapporter fra eiere: [S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852) og [S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944).

## Zigbee-gateway

Med panelappen installert kan panelet fungere som en Zigbee-**ruter** som utvider det eksisterende ZHA- eller Zigbee2MQTT-nettverket ditt. Dette krever fastvare **2.2.0 eller nyere**, som inkluderer Sonoffs egen programvare for Zigbee-gatewayen. Uten den vises ikke bryteren nedenfor.

1. Åpne for innmelding i ZHA eller Zigbee2MQTT.
2. Slå på `switch.<panel>_zigbee_router`.
3. På fastvare 4.x velger du også **Be om å bli med** på fanen Konfigurer i panelappen. På disse versjonene søker ikke bryteren alene etter et nettverk.

Panelet vises deretter som en ruter i ZHA eller Zigbee2MQTT. Hvis det ikke har blitt med i nettverket etter 15 minutter, prøver du på nytt eller slår av bryteren. Gjentatte tilkoblingsforsøk kan bruke mye CPU.

På fastvare 3.x og eldre kan panelappen slå av bryteren hvis gatewayen ikke fungerer som den skal. Sensoren `sensor.<panel>_zigbee_gateway_health` viser statusen til gatewayen. Hvis appen ikke kjenner igjen et 4.x-oppsett, vises `unknown`.

Panelappen støtter gatewayoppsettet i 4.0.12. En nyere 4.x-versjon kan kreve en appoppdatering. Kilder fra brukermiljøet: sakene [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) og [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255) i seakys verktøyprosjekt.

Ingen Thread-grenseruter er dokumentert for dette panelet.

**Høy CPU-bruk med fabrikkfastvare 3.8.0:** En eier [bekreftet en feil i leverandørens Zigbee-overvåker](https://github.com/panel-assistant/android/issues/34) på en 120P. Feilen kan legge beslag på en hel CPU-kjerne og hindre Zigbee i å komme i gang igjen. En omstart hjelper bare en stund.

Brukere som undersøkte 4.0.12 og 4.6.0, fant ikke feilen. Panelappen kan varsle deg når den oppdager denne feilen. Se [Ytelsesjustering](/nb/manage/performance/) før du prøver å reparere den.

**Overgang fra NSPanelTools:** Fjern NSPanelTools før du aktiverer skjerm- og sensorstyringen i Panel Assistant. Hvis NSPanelTools har installert en gateway i `/vendor`, blir den værende, og Panel Assistant kan bruke den.

Hvis du i stedet vil kjøre en fullverdig Zigbee2MQTT- eller ZHA-koordinator på panelet, kan du se [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee). Den erstatter leverandørens gateway.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Sensorer: appen leser lys og nærhet direkte

Panelappen leser lys og nærhet uten root-tilgang. Panelet har også et akselerometer, men ingen sensor for temperatur eller luftfuktighet.

Kjør det veiledede nærhetsoppsettet, siden målingene varierer mellom enheter, modeller og fastvareversjoner. Det er normalt med en høy verdi i hvile.

- **Eldre fastvare:** Sensoren viser en rekke ulike verdier.
- **Fra en gang mellom ca. 3.0.0 og 3.4 (rapportene spriker) og frem til 4.0.12:** Stort sett bare nær eller fjern. Hos én 86P-eier viste sensoren fortsatt en rekke ulike verdier på 3.7.0.
- **4.0.12:** På 86P viser sensoren igjen en rekke ulike verdier. På 120P viser sensoren fortsatt bare nær eller fjern.

Kilder: sakene [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) og [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262) i seakys verktøyprosjekt.

## LED

Vi har ikke funnet noen RGB-LED som kan styres.

<a id="performance-expectations"></a>

## Forventet ytelse

Dette panelet har [lavest ytelse](/nb/hardware/#performance-comparison) blant panelene med full støtte. Store dashbord med mange kort, store bilder eller lange historikkgrafer kan hakke og lastes inn på nytt. Start med det automatiske entitetsfilteret for dashbord under [Ytelsesjustering](/nb/manage/performance/).

<a id="also-sold-as"></a>

## Andre salgsnavn

NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro Gen1, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro-ver120.
