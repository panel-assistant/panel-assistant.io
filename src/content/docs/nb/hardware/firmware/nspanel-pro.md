---
title: Fastvare og flashing av Sonoff NSPanel Pro
description: Hvilken fastvare du bør velge til Sonoff NSPanel Pro som Home Assistant-panel, og hvordan du flasher den.
sidebar:
  label: NSPanel Pro
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Bruk bare [fastvarefiler](/nb/hardware/firmware/builds/) for din modell. **86P** har en kvadratisk skjerm på 480×480, mens **120P** har en høy skjerm på 750×1334.

Den kvadratiske [Gen2 86](/nb/hardware/panels/sonoff/nspanel-pro-gen2-86/) med to releer er en annen modell og dekkes ikke her. [Sjekk hvilken modell du har](/nb/hardware/panels/sonoff/#variants-86p-and-120p) før du laster ned.

<a id="choosing-a-build-for-a-home-assistant-panel"></a>

## Velg fastvareversjon for et Home Assistant-panel

- **Sene 3.x-versjoner** passer for paneler som bare viser et dashbord, og beholder Web Shortcut. Et moderne dashbord kan kreve en [oppdatering av WebView](/nb/hardware/panels/sonoff/#webview-update-this-first).
- **4.0.12** er det forsiktige valget for apper som installeres direkte. Velg **Innstillinger → Om → Blokker fastvareoppdateringer** på panelet for å bli på denne versjonen.
- **Nyere versjoner** har flere funksjoner fra produsenten. Sjekk [rapporterte problemer](#what-changes-by-version), og prøv først på ett panel du kan gjenopprette. Ingen versjoner etter 4.4.0 er flashet her.

<a id="flashing-a-panel-hardware-verified-through-440"></a>

## Flash et panel (testet på maskinvare til og med 4.4.0)

Dette fungerer over nettverket og bevarer apper, innstillinger, ADB og en oppdatert WebView. Med denne metoden ble en 120P oppdatert fra 3.7.1 til 4.0.12 og deretter til 4.4.0.

Du trenger en datamaskin med `adb` og et [panel med root-tilgang](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access). Før du kjører kommandoene, angir du `DEV=<panel-ip>:5555` med adressen til panelet ditt.

<a id="pick-your-files"></a>

### Velg filer

En full ROM inneholder hele fastvaren. En differansepakke oppdaterer fra én bestemt versjon til en annen.

- **Fra 3.x eller en tidlig 4.0.x-versjon:** Flash først full ROM for 4.0.12. Vil du ha en nyere versjon, flasher du deretter differansepakken fra 4.0.12 til den versjonen.
- **Til en annen 3.x-versjon:** Bruk differansepakker. Det er ikke funnet noen full ROM for 3.x-versjoner etter 3.0.0.
- **Fra 4.0.12 eller nyere:** Se i [versjonsoversikten](/nb/hardware/firmware/builds/) etter en differansepakke fra den installerte versjonen til den du vil ha.
- **Utgivelser som bare oppdaterer apper**, har ingen differansepakke for ROM-en. Dette gjelder blant annet 4.5.3 på 86P og 4.6.2 på begge modellene.

<a id="flash"></a>

### Flash fastvaren

:::danger
Bruk aldri fastvare for den andre modellen. Nedgrader aldri fra 3.5.0 eller nyere til en versjon eldre enn 3.0.0 ([advarsel fra seaky, en av vedlikeholderne i fellesskapet](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)). Ta en sikkerhetskopi før du flasher.
:::

1. **Sjekk panelet.** Kjør disse kommandoene med `adb -s $DEV shell`:

   - `getprop ro.product.version` begynner med `NSPanel120P` på en 120P. På en 86P begynner resultatet med `NSPanel86P` eller `s6_android`. Tallet som følger, er ikke fastvareversjonen.
   - `getprop ro.build.display.id` viser fastvareversjonen.
   - `getprop ro.crypto.state` må returnere `unsupported`.
   - `su` skal fungere.

2. **Sikkerhetskopier alle partisjoner unntatt `userdata`.** Ta med `STSN`, `keypart` og `smatek`, som inneholder panelets identitetsdata.

   - Kjør `dd if=/dev/block/by-name/<p> of=/sdcard/_bk.img` som root på panelet. Erstatt `<p>` med partisjonsnavnet. Kopier deretter filen med `adb pull`.
   - Sjekk at filstørrelsen stemmer med resultatet fra `blockdev --getsize64`.
   - Ikke overfør en partisjon som en datastrøm via `adb exec-out` eller `adb shell ... dd`. Da blir sikkerhetskopien ødelagt uten at du får beskjed.

3. **Kopier ZIP-filen med fastvaren til panelet.** Stopp hvis kontrollsummen avviker fra kontrollsummen for filen på datamaskinen.

   ```bash
   adb -s $DEV shell su -c 'rm -f /data/local/tmp/update.zip /cache/recovery/block.map /cache/recovery/command'
   adb -s $DEV push <firmware.zip> /data/local/tmp/update.zip
   adb -s $DEV shell su -c 'sha256sum /data/local/tmp/update.zip'   # must match the host file
   ```

4. **Installer oppdateringen.** Sjekk at resultatet fra `head` stemmer med kommentaren før du går videre.

   ```bash
   adb -s $DEV shell su -c 'uncrypt /data/local/tmp/update.zip /cache/recovery/block.map'
   adb -s $DEV shell su -c 'head -2 /cache/recovery/block.map'   # line1=/dev/block/by-name/userdata, line2=<size> 4096
   printf -- '--update_package=@/cache/recovery/block.map\n--locale=en_US\n' > rcmd
   adb -s $DEV push rcmd /sdcard/rcmd
   adb -s $DEV shell "su -c 'cp /sdcard/rcmd /cache/recovery/command && chmod 644 /cache/recovery/command && rm -f /sdcard/rcmd'"
   adb -s $DEV shell "su -c 'sync; reboot recovery'"
   ```

   Panelet starter på nytt og viser fremdriften på skjermen. En full ROM tar omtrent 5 minutter og en differansepakke omtrent 13 minutter. Deretter starter panelet på nytt av seg selv.

5. **Koble til igjen og sjekk versjonen** med `getprop ro.build.display.id`.

6. **Flash differansepakken hvis du trenger en**, ved å gjenta trinn 3 til 5. Differansepakker for versjoner etter 4.4.0 er eksperimentelle.

<a id="what-changes-by-version"></a>

## Endringer i hver versjon

«Rapportert» betyr at eiere har meldt fra om dette. Mange av forholdene er ikke gjenskapt her. En tankestrek betyr at modellen ikke er oppgitt. Bruk versjonen som vises i eWeLink.

[Endringsloggen til Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) beskriver funksjonene fra produsenten.

| Fastvare                                                                                                                    | Modell    | Dette kan du merke                                                                                                                                                                                                                                                                                                                                                                                           |
| --------------------------------------------------------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1.5.6 og senere 1.x-versjoner                                                                                               | 86P       | Rapportert: Det innebygde kommandoskallet har [færre kommandoer](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-1518628048). Sjekk hvilke kommandoer du har, før du stoler på skript eller veiledninger for sikkerhetskopiering. ([Merknader om BusyBox](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel))                    |
| 1.10.0 og nyere                                                                                                             | 86P       | Rapportert: [Én berøring vekker skjermen](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel). Apper [mottar ingen berøringsbevegelser](https://github.com/seaky/nspanel_pro_tools_apk/issues/91#issuecomment-2143552470) mens skjermen er av.                                                                                                            |
| Omtrent 3.0.0 til 3.4 (rapportene spriker)                                                                                  | 86P       | Rapportert: Nærhetssensoren går fra å vise flere avstandsnivåer, som observert i 1.11.0, til å [bare vise nær/fjern](https://github.com/seaky/nspanel_pro_tools_apk/issues/171#issuecomment-2592840352).                                                                                                                                                                                                     |
| 3.5 til 3.7                                                                                                                 | –         | Rapportert: Én [mislykket oppdatering](https://github.com/seaky/nspanel_pro_roottool_apk/issues/11) endte i en gjenopprettingsmeny som ba brukeren trykke på volumknappene og av/på-knappen.                                                                                                                                                                                                                 |
| [4.0.0](https://sonoff.tech/en-us/blogs/news/nspanel-pro-v4-0-0-update-now-supports-f-droid-and-home-assistant-app-install) | –         | Lar deg installere apper direkte, støtter F-Droid og inkluderer Termux. Web Shortcut fases ut, så du trenger en installert app for å vise et dashbord.                                                                                                                                                                                                                                                       |
| Tidlige 4.x-versjoner                                                                                                       | –         | Rapportert: Med en annen startskjermapp [forble Zigbee-gatewayen frakoblet](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3693102958) til den opprinnelige appen ble startet eller [produsentens oppstartsskript](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3510612164) ble kjørt som root. Panel Assistant bruker dette skriptet.                     |
| [4.0.7](https://forum.ewelink.cc/t/nspanel-pro-v4-0-7-optimized-version-released/205842)                                    | –         | Rapportert: Tilfeldige omstarter, problemer med å slå på panelet, en skjermsparer som ikke fungerer mens Home Assistant Companion-appen kjører, en [flytende knapp](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3899818924) som ikke kan skjules, og et [overlegg for berøringstester](https://github.com/seaky/nspanel_pro_roottool_apk/issues/16) som forsvinner etter testene. |
| 4.0.12                                                                                                                      | 86P, 120P | På 86P viser nærhetssensoren igjen [flere avstandsnivåer](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4114068984). Rapportert: 120P viser fortsatt [bare nær/fjern](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4126078182).                                                                                                                           |
| [4.1.0](https://forum.ewelink.cc/t/nspanel-pro-v4-1-0-release-new-features-enhancements/206443)                             | –         | Legger til Matter Bridge og deler Zigbee-enheter med Home Assistant via MQTT. Rapportert: Etter en omstart av MQTT-megleren står entitetene uten verdi frem til neste endring.                                                                                                                                                                                                                               |
| [4.2.0](https://forum.ewelink.cc/t/nspanel-pro-v4-2-0-officially-released-new-features-enhancements/206900)                 | –         | Legger til App Switcher, valg av startskjermapp og automatisk oppstart. Rapportert: Panelet fryser eller starter på nytt, og det tar lengre tid å bygge opp Zigbee-nettverket igjen.                                                                                                                                                                                                                         |
| [4.3.0](https://forum.ewelink.cc/t/nspanel-pro-v4-3-0-officially-released-new-features-enhancements/207281)                 | –         | Legger til entiteter for skjerm, høyttaler og lysnivå via MQTT. Rapportert: Det er vanskelig å trykke på skjermen, og endringer i konfigurasjonen nullstiller tidsplanene for oppvarming.                                                                                                                                                                                                                    |
| [4.4.0](https://forum.ewelink.cc/t/nspanel-pro-v4-4-0-officially-released-new-features-enhancements/207640)                 | –         | Legger til vekking ved nærhet samt mikrofonopptak og avspilling på høyttaleren via MQTT. 120P rapporterer fortsatt bare nær/fjern. Rapportert: Oppvarmingen slår seg ikke av ved innstilt temperatur, og nærhetssensoren gir en tikkelyd. Lyden kan forsvinne hvis du slår av berøringslyder eller nærhetssensoren.                                                                                          |
| 4.5.1 og 4.5.2                                                                                                              | 86P, 120P | Rapportert: Panelet starter på nytt om og om igjen med omtrent 10 til 60 minutters mellomrom.                                                                                                                                                                                                                                                                                                                |
| 4.6.0                                                                                                                       | –         | Legger til en lokal nettportal.                                                                                                                                                                                                                                                                                                                                                                              |
| 4.7.0                                                                                                                       | –         | Rapportert: [Underenheter mister tilkoblingen](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) etter oppdatering. En omstart løste problemet for noen, men ikke alle.                                                                                                                                                                                                                          |
| 4.8.0                                                                                                                       | –         | Ingen tilbakemeldinger funnet. Stabiliteten er ukjent.                                                                                                                                                                                                                                                                                                                                                       |

Hvis nærhetssensoren oppfører seg annerledes etter en oppdatering, kjører du det veiledede oppsettet for nærhetssensoren i Panel Assistant.

[En eier](https://github.com/seaky/nspanel_pro_tools_apk/discussions/170) fikk to USB-Ethernet-adaptere til å fungere på en 120P. Fastvareversjonen ble ikke oppgitt. En Ugreen-adapter fungerte ikke på eierens 86P med 2.2 eller 3.5.

<a id="cdn-url-scheme"></a>

## URL-format for CDN

Dette trenger du bare hvis du vil sjekke en nedlastingsadresse selv.

```text
Full ROM:  https://global-otadl2bsy.coolkit.cc/<channel>/rom/<INDEX>/<full-rom>
Diff:      https://global-otadl2bsy.coolkit.cc/<channel>/rom-diff/<INDEX>/<diff>
```

| Modell   | SoC      | `<channel>`          | Filnavn for differansepakken    |
| -------- | -------- | -------------------- | ------------------------------- |
| **86P**  | PX30     | `nspanel-pro`        | `CK_<from>_<to>-diff.zip`       |
| **120P** | rk3326-S | `nspanel-pro-ver120` | `CK_<from>_<to>V<apk>-diff.zip` |

`<INDEX>` er et løpenummer for hver fastvareutgave og kan ikke utledes av versjonsnummeret. Alle differansepakker til samme målversjon har samme indeks.

Sjekk en adresse:

```bash
curl -sS -o /dev/null -D - -r 0-0 -L "<url>"  # 206 + Content-Range total = exists
curl -sS -r 0-3 -L "<url>" | od -An -tx1      # 50 4b 03 04 = real ZIP
```

Selv om du får **403**, kan fastvareutgaven fortsatt finnes på en annen adresse.
