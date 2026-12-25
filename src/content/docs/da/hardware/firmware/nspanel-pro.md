---
title: Firmware og flashing af Sonoff NSPanel Pro
description: Sådan vælger du firmware til Sonoff NSPanel Pro som Home Assistant-panel og flasher den.
sidebar:
  label: NSPanel Pro
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Brug kun [firmwarefiler](/da/hardware/firmware/builds/) til din model. **86P** har en kvadratisk skærm på 480×480, og **120P** har en høj skærm på 750×1334.

Den kvadratiske [Gen2 86](/da/hardware/panels/sonoff/nspanel-pro-gen2-86/) med to relæer er en anden model, som ikke er beskrevet her. [Se forskel på modellerne](/da/hardware/panels/sonoff/#variants-86p-and-120p), før du downloader.

<a id="choosing-a-build-for-a-home-assistant-panel"></a>

## Vælg en firmwareversion til et Home Assistant-panel

- **Sene 3.x-versioner** passer til et panel, der kun viser et dashboard, og bevarer Web Shortcut. Et moderne dashboard kan kræve en [opdatering af WebView](/da/hardware/panels/sonoff/#webview-update-this-first).
- **4.0.12** er det forsigtige valg til apps, der installeres direkte. Hvis du vil beholde denne version, skal du vælge **Indstillinger → Om → Bloker firmwareopdateringer** på panelet.
- **Nyere versioner** tilføjer funktioner fra producenten. Tjek de [rapporterede problemer](#what-changes-by-version), og prøv først på ét panel, du kan gendanne. Ingen versioner efter 4.4.0 er blevet flashet her.

<a id="flashing-a-panel-hardware-verified-through-440"></a>

## Flash et panel (testet på hardware til og med 4.4.0)

Det fungerer via netværket og bevarer apps, indstillinger, ADB og en opdateret WebView. Med denne metode blev en 120P opdateret fra 3.7.1 til 4.0.12 og derefter til 4.4.0.

Du skal bruge en computer med `adb` og et [panel med root-adgang](/da/hardware/panels/sonoff/#gaining-adb-and-root-access). Før du kører kommandoerne, skal du angive `DEV=<panel-ip>:5555` med dit panels adresse.

<a id="pick-your-files"></a>

### Vælg dine filer

En fuld ROM indeholder hele firmwaren. En diff opdaterer fra én bestemt version til en anden bestemt version.

- **Fra 3.x eller en tidlig 4.0.x-version:** Flash først den fulde ROM til 4.0.12. Vil du have en nyere version, skal du derefter flashe diffen fra 4.0.12 til den ønskede version.
- **Til en anden 3.x-version:** Brug diff-filer. Der er ikke fundet nogen fuld ROM til 3.x-versioner efter 3.0.0.
- **Fra 4.0.12 eller nyere:** Find en diff fra din installerede version til den ønskede version i [versionsoversigten](/da/hardware/firmware/builds/).
- **Udgivelser, der kun opdaterer apps,** har ingen ROM-diff. Det gælder f.eks. 4.5.3 på 86P og 4.6.2 på begge modeller.

### Flash

:::danger
Brug aldrig firmware til den anden model. Nedgrader aldrig fra 3.5.0 eller nyere til en version under 3.0.0 ([advarsel fra seaky, en af projektets vedligeholdere i fællesskabet](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)). Tag en sikkerhedskopi, før du flasher.
:::

1. **Tjek panelet.** Kør disse kommandoer med `adb -s $DEV shell`:

   - Resultatet af `getprop ro.product.version` begynder med `NSPanel120P` på en 120P. På en 86P begynder det med `NSPanel86P` eller `s6_android`. Tallet bagefter er ikke firmwareversionen.
   - `getprop ro.build.display.id` viser firmwareversionen.
   - `getprop ro.crypto.state` skal returnere `unsupported`.
   - `su` skal virke.

2. **Sikkerhedskopiér alle partitioner undtagen `userdata`.** Medtag `STSN`, `keypart` og `smatek`, som indeholder panelets identitetsoplysninger.

   - Kør `dd if=/dev/block/by-name/<p> of=/sdcard/_bk.img` som root på panelet, og erstat `<p>` med partitionens navn. Kopiér derefter filen med `adb pull`.
   - Tjek, at filens størrelse svarer til resultatet af `blockdev --getsize64`.
   - Stream ikke en partition via `adb exec-out` eller `adb shell ... dd`. Det beskadiger sikkerhedskopien uden at give en fejlmeddelelse.

3. **Kopiér ZIP-filen med firmwaren til panelet.** Stop, hvis kontrolsummen afviger fra kontrolsummen for kopien på din computer.

   ```bash
   adb -s $DEV shell su -c 'rm -f /data/local/tmp/update.zip /cache/recovery/block.map /cache/recovery/command'
   adb -s $DEV push <firmware.zip> /data/local/tmp/update.zip
   adb -s $DEV shell su -c 'sha256sum /data/local/tmp/update.zip'   # must match the host file
   ```

4. **Installér opdateringen:** Sammenlign resultatet af `head` med kommentaren på samme linje, før du fortsætter.

   ```bash
   adb -s $DEV shell su -c 'uncrypt /data/local/tmp/update.zip /cache/recovery/block.map'
   adb -s $DEV shell su -c 'head -2 /cache/recovery/block.map'   # line1=/dev/block/by-name/userdata, line2=<size> 4096
   printf -- '--update_package=@/cache/recovery/block.map\n--locale=en_US\n' > rcmd
   adb -s $DEV push rcmd /sdcard/rcmd
   adb -s $DEV shell "su -c 'cp /sdcard/rcmd /cache/recovery/command && chmod 644 /cache/recovery/command && rm -f /sdcard/rcmd'"
   adb -s $DEV shell "su -c 'sync; reboot recovery'"
   ```

   Panelet genstarter og viser, hvor langt opdateringen er nået. En fuld ROM tager ca. 5 minutter og en diff ca. 13. Derefter genstarter panelet af sig selv.

5. **Opret forbindelse igen, og tjek versionen** med `getprop ro.build.display.id`.

6. **Flash diffen, hvis du har brug for en,** ved at gentage trin 3 til 5. Diff-filer til versioner efter 4.4.0 er eksperimentelle.

<a id="what-changes-by-version"></a>

## Ændringer fra version til version

»Rapporteret« betyder, at ejere har rapporteret det. Mange af de rapporterede forhold er ikke blevet genskabt her. En tankestreg betyder, at modellen ikke er angivet. Brug den version, der vises i eWeLink.

[Sonoffs ændringslog](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) beskriver producentens funktioner.

| Firmware                                                                                                                    | Model     | Hvad du kan opleve                                                                                                                                                                                                                                                                                                                                                                                        |
| --------------------------------------------------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5.6 og senere 1.x-versioner                                                                                               | 86P       | Rapporteret: Den indbyggede shell har [færre kommandoer](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-1518628048). Tjek, hvilke kommandoer du har, før du stoler på scripts eller vejledninger til sikkerhedskopiering. ([Bemærkninger om BusyBox](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel))                     |
| 1.10.0 og nyere                                                                                                             | 86P       | Rapporteret: [En enkelt berøring vækker skærmen](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel). Apps [modtager ingen berøringsbevægelser](https://github.com/seaky/nspanel_pro_tools_apk/issues/91#issuecomment-2143552470), mens skærmen er slukket.                                                                                            |
| Ca. 3.0.0 til 3.4 (rapporterne varierer)                                                                                    | 86P       | Rapporteret: Nærhedssensoren går fra målinger i flere trin, som observeret i 1.11.0, til [kun nær/fjern](https://github.com/seaky/nspanel_pro_tools_apk/issues/171#issuecomment-2592840352).                                                                                                                                                                                                              |
| 3.5 til 3.7                                                                                                                 | –         | Rapporteret: En [mislykket opdatering](https://github.com/seaky/nspanel_pro_roottool_apk/issues/11) endte i en gendannelsesmenu, der bad brugeren om at trykke på lydstyrkeknapperne og tænd/sluk-knappen.                                                                                                                                                                                                |
| [4.0.0](https://sonoff.tech/en-us/blogs/news/nspanel-pro-v4-0-0-update-now-supports-f-droid-and-home-assistant-app-install) | –         | Installerer apps direkte, understøtter F-Droid og inkluderer Termux. Web Shortcut udfases, så et dashboard kræver en installeret app.                                                                                                                                                                                                                                                                     |
| Tidlige 4.x-versioner                                                                                                       | –         | Rapporteret: Med en anden startskærmsapp [forblev Zigbee-gatewayen offline](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3693102958), indtil standardappen blev startet, eller [producentens opstartsscript](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3510612164) blev kørt som root. Panel Assistant bruger dette script.                        |
| [4.0.7](https://forum.ewelink.cc/t/nspanel-pro-v4-0-7-optimized-version-released/205842)                                    | –         | Rapporteret: Tilfældige genstarter, problemer med at tænde panelet, en pauseskærm, der svigter, mens Home Assistant Companion-appen kører, en [svævende knap](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3899818924), der ikke kan skjules, og et [skærmlag til test af berøring](https://github.com/seaky/nspanel_pro_roottool_apk/issues/16), der forsvinder efter testene. |
| 4.0.12                                                                                                                      | 86P, 120P | 86P måler igen [nærhed i flere trin](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4114068984). Rapporteret: 120P viser stadig [kun nær/fjern](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4126078182).                                                                                                                                               |
| [4.1.0](https://forum.ewelink.cc/t/nspanel-pro-v4-1-0-release-new-features-enhancements/206443)                             | –         | Tilføjer Matter Bridge og deler Zigbee-enheder med Home Assistant via MQTT. Rapporteret: Efter en genstart af brokeren vises entiteter uden værdi, indtil de ændrer sig igen.                                                                                                                                                                                                                             |
| [4.2.0](https://forum.ewelink.cc/t/nspanel-pro-v4-2-0-officially-released-new-features-enhancements/206900)                 | –         | Tilføjer App Switcher, valg af startskærmsapp og automatisk start. Rapporteret: Panelet fryser eller genstarter, og det tager længere tid at genopbygge Zigbee-netværket.                                                                                                                                                                                                                                 |
| [4.3.0](https://forum.ewelink.cc/t/nspanel-pro-v4-3-0-officially-released-new-features-enhancements/207281)                 | –         | Tilføjer entiteter for skærm, højttaler og lysniveau via MQTT. Rapporteret: Det er besværligt at betjene skærmen med tryk, og konfigurationsændringer nulstiller varmeplanerne.                                                                                                                                                                                                                           |
| [4.4.0](https://forum.ewelink.cc/t/nspanel-pro-v4-4-0-officially-released-new-features-enhancements/207640)                 | –         | Tilføjer vækning ved nærhed samt optagelse fra mikrofonen og afspilning via højttaleren over MQTT. 120P rapporterer stadig kun nær/fjern. Rapporteret: Varmen slår ikke fra ved den indstillede temperatur, og nærhedssensoren giver en tikkende lyd. Den tikkende lyd kan forsvinde, hvis du slår berøringslyde eller nærhedssensoren fra.                                                               |
| 4.5.1 og 4.5.2                                                                                                              | 86P, 120P | Rapporteret: Panelet genstarter igen og igen med ca. 10 til 60 minutters mellemrum.                                                                                                                                                                                                                                                                                                                       |
| 4.6.0                                                                                                                       | –         | Tilføjer en lokal webportal.                                                                                                                                                                                                                                                                                                                                                                              |
| 4.7.0                                                                                                                       | –         | Rapporteret: [Underenheder mister forbindelsen](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) efter opdateringen. En genstart løste problemet for nogle, men ikke alle.                                                                                                                                                                                                                   |
| 4.8.0                                                                                                                       | –         | Ingen tilbagemeldinger fundet. Stabiliteten er ukendt.                                                                                                                                                                                                                                                                                                                                                    |

Hvis nærhedsmålingen ændrer sig efter en opdatering, skal du køre den guidede opsætning af nærhedssensoren i Panel Assistant.

Ved brug af Ethernet via USB fik [en ejer](https://github.com/seaky/nspanel_pro_tools_apk/discussions/170) to adaptere til at virke på en 120P. Firmwareversionen er ikke angivet. En Ugreen-adapter virkede ikke på ejerens 86P med version 2.2 og 3.5.

<a id="cdn-url-scheme"></a>

## Opbygning af CDN-adresser

Det har du kun brug for, hvis du selv vil tjekke en downloadadresse.

```text
Full ROM:  https://global-otadl2bsy.coolkit.cc/<channel>/rom/<INDEX>/<full-rom>
Diff:      https://global-otadl2bsy.coolkit.cc/<channel>/rom-diff/<INDEX>/<diff>
```

| Model    | SoC      | `<channel>`          | Filnavn på diff                 |
| -------- | -------- | -------------------- | ------------------------------- |
| **86P**  | PX30     | `nspanel-pro`        | `CK_<from>_<to>-diff.zip`       |
| **120P** | rk3326-S | `nspanel-pro-ver120` | `CK_<from>_<to>V<apk>-diff.zip` |

`<INDEX>` er et løbenummer for hver udgave og kan ikke udledes af versionsnummeret. Alle diff-filer til samme målversion har samme indeks.

Tjek en adresse:

```bash
curl -sS -o /dev/null -D - -r 0-0 -L "<url>"  # 206 + Content-Range total = exists
curl -sS -r 0-3 -L "<url>" | od -An -tx1      # 50 4b 03 04 = real ZIP
```

Selv efter en **403** kan firmwareversionen stadig findes på en anden adresse.
