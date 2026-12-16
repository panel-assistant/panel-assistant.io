---
title: Sikkerhetskopiering og gjenoppretting av fastvare
description: Sikkerhetskopier alle partisjoner på et Rockchip-veggpanel med root-tilgang over nettverket, og gjenopprett en partisjon i Loader-modus med rkdeveloptool.
sidebar:
  label: Sikkerhetskopiering og gjenoppretting av fastvare
  order: 3
---

Tuya TPA10 og Electron WF1589T har ikke Androids vanlige kombinasjon av volum- og av/på-knapper for gjenoppretting. Standardveiledninger som begynner med «hold inne volum ned og av/på», gjelder derfor ikke her. Disse panelene bruker Rockchips Loader-protokoll. Hvis panelet har stoppet på en svart skjerm, i en app som har låst seg eller i en oppstartssløyfe, prøv [Få i gang et panel som har låst seg](/nb/hardware/guides/rescue-a-stuck-panel/) før du arbeider med partisjonene.

Sikkerhetskopiering leser bare fra partisjonene, men bildefilene kan bli store. Kopieringen går over nettverket uten modusbytte, krever root-tilgang og lagrer hvert bilde midlertidig på panelets delte lagringsområde ([Sikkerhetskopier nå](#back-up-now)). Sjekk at panelet har nok ledig plass til den største partisjonen før du begynner. Gjenoppretting er mer omfattende og krever en USB-kabel og en bærbar PC. Den er fortsatt eksperimentell inntil det er bekreftet at hele gjenopprettingen fungerer på en reserveenhet.

Den vanlige fremgangsmåten i Loader-modus bruker `rkdeveloptool`, et verktøy med åpen kildekode som fungerer på flere plattformer. Produsentens eldre verktøy (`RKDevTool` og `AndroidTool`) er grafiske programmer for Windows. Du kan kjøre `rkdeveloptool` på Linux, macOS eller Windows via WSL2. Sonoff NSPanel Pro bruker egne modellspesifikke verktøy, beskrevet under [Merknader for hvert panel](#per-panel-notes).

:::note
Kommandoene nedenfor gjelder TPA10 og WF1589T med root-tilgang og partisjonsoppsettene som er dokumentert under [Merknader for hvert panel](#per-panel-notes). Ikke bruk dem på en ZHICAI SMT1019 eller ZX-SMT156 uten root-tilgang, på en Shelly Wall Display eller med en Generic-profil der panelets egenskaper er ukjente. Gjenopprettingen er ikke prøvd på et panel som er gjort ubrukelig. Veiledningen beskriver heller ingen gjenoppretting fra Maskrom, siden det mangler en verifisert modellspesifikk oppstartsfil.
:::

<a id="back-up-now"></a>

## Sikkerhetskopier nå

Les alle partisjoner direkte fra panelet mens det kjører, over nettverket. Kommandoene skriver ikke til partisjonene og endrer ikke oppstartsmodusen. Før du begynner, kontroller root-tilgangen via den dokumenterte `su 0`-metoden, og bekreft at [adb](https://developer.android.com/tools/adb) kan koble til panelets adresse på TCP-port 5555. Fastvaren eller panelinnstillingen <span lang="en">**Keep ADB off**</span> (hold ADB avslått) kan holde nettverks-ADB avslått. Når disse forutsetningene er oppfylt, trengs ingen USB-tilkobling for sikkerhetskopieringen.

```bash
IP=192.168.1.50         # replace with your panel's IP address
DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
mkdir "$DIR" && cd "$DIR" || exit 1
adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
  || { echo "could not list partitions; stop"; exit 1; }
tr -d '\r' < partitions.txt > inventory.txt
[ -s inventory.txt ] || { echo "the partition list is empty; stop"; exit 1; }
while read -r name dev extra; do
  case "$name" in ''|*[!A-Za-z0-9_.-]*) echo "bad partition name '$name'; stop"; exit 1 ;; esac
  case "$dev" in /dev/block/by-name/*|'') echo "$name did not resolve to a block device; stop"; exit 1 ;; esac
  case "$dev" in /dev/block/*) ;; *) echo "$name resolved to '$dev'; stop"; exit 1 ;; esac
  [ -z "$extra" ] || { echo "unexpected line for $name; stop"; exit 1; }
done < inventory.txt || exit 1
while read -r name dev; do
  echo "backing up $name ($dev)"
  size=$(adb -s "$IP:5555" shell "su 0 blockdev --getsize64 $dev" </dev/null) \
    || { echo "could not read the size of $name; stop"; exit 1; }
  size=$(printf '%s' "$size" | tr -d '\r\n')
  case "$size" in ''|*[!0-9]*) echo "could not read the size of $name; stop"; exit 1 ;; esac
  adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/$name.img && dd if=$dev of=/sdcard/$name.img bs=1M 2>/dev/null'" </dev/null \
    || { echo "reading $name failed; stop"; exit 1; }
  adb -s "$IP:5555" pull "/sdcard/$name.img" "./$name.img.part" </dev/null \
    || { rm -f "./$name.img.part"; echo "copying $name failed; the panel copy is kept; stop"; exit 1; }
  [ "$(wc -c < "./$name.img.part" | tr -d ' ')" = "$size" ] \
    || { rm -f "./$name.img.part"; echo "$name was not $size bytes; the panel copy is kept; stop"; exit 1; }
  mv "./$name.img.part" "./$name.img" || exit 1
  adb -s "$IP:5555" shell "rm /sdcard/$name.img" </dev/null \
    || echo "note: could not delete /sdcard/$name.img on the panel; $name.img here is complete"
done < inventory.txt || exit 1
echo "all $(wc -l < inventory.txt | tr -d ' ') partitions backed up and size-checked in $DIR"
```

Oppbevar mappen på et trygt sted. Ta deretter en kopi av de første 8 MiB av eMMC-lagringen for å dokumentere oppstartsoppsettet ytterligere. Denne rå kopien av starten på flashminnet er **ingen** Rockchip MiniLoader-fil og må ikke sendes til `rkdeveloptool db`:

```bash
DISK=/dev/block/mmcblk2   # mmcblk2 on TPA10; mmcblk1 on WF1589T
adb -s "$IP:5555" shell "su 0 sh -c 'rm -f /sdcard/idb_head.img && dd if=$DISK of=/sdcard/idb_head.img bs=1M count=8 2>/dev/null'" \
  && adb -s "$IP:5555" pull /sdcard/idb_head.img ./idb_head.img.part \
  && [ "$(wc -c < ./idb_head.img.part | tr -d ' ')" = 8388608 ] \
  && mv ./idb_head.img.part ./idb_head.img \
  || { rm -f ./idb_head.img.part; echo "eMMC head capture failed; the panel copy, if any, is kept"; false; } \
  && { adb -s "$IP:5555" shell "rm /sdcard/idb_head.img" \
       || echo "note: could not delete /sdcard/idb_head.img on the panel; idb_head.img here is complete"; }
```

:::note
**Dette har du lagret.** Alle navngitte partisjoner, hver kontrollert mot størrelsen `blockdev --getsize64` oppgir for den: oppstartslasteren (`uboot`, `trust`, `security`), systemet (`boot`, `recovery`, `super` og resten) og dataene dine (`userdata`, som kan være svært stor). Hver kjøring skriver til en ny datert mappe og endrer aldri en tidligere sikkerhetskopi. Skriptet avviser en ufullstendig partisjonsliste eller en liste der partisjonene ikke kan knyttes til blokkenheter. Det stopper ved den første partisjonen som det ikke kan lese, kopiere eller kontrollere størrelsen på. Et bilde får først sitt endelige navn når størrelsen stemmer. Ved feil blir kopien av den berørte partisjonen liggende på panelet. Slett den fra `/sdcard` når feilen er håndtert. Sikkerhetskopien er komplett først når skriptet skriver ut siste linje. Kommandoene krever den verifiserte `su 0`-metoden for TPA10 eller WF1589T. SoC-familien alene sier ingenting om root-tilgang. NSPanel Pro bruker [modellspesifikke verktøy](#per-panel-notes).
:::

<a id="stop-unwanted-updates"></a>

## Stans uønskede oppdateringer

Bruk [veiledningen om fastvaresikkerhet og funksjonalitet](/nb/hardware/firmware/#firmware-updates-and-capabilities) (på engelsk) til å avgjøre om du bør utsette en produsentoppdatering. En sikkerhetskopi alene beviser ikke at du kan nedgradere eller få tilbake tilgangen. Hvis du velger å sette automatiske oppdateringer på pause på en **WF1589T**, slår denne kommandoen av oppdateringsprogrammet. `pm enable` slår det på igjen:

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
Oppdateringsappen varierer mellom panelene. **WF1589T** bruker `com.elclcd.otaupdater`. **TPA10** har ingen egen oppdateringsapp, så følg med på oppdateringer som Tuya sender ut. Se [Merknader for hvert panel](#per-panel-notes).
:::

<a id="if-you-ever-need-to-restore"></a>

## Hvis du må gjenopprette

Gjenoppretting skriver til panelet og krever derfor en **USB-kabel til en datamaskin** og programmet `rkdeveloptool`. Ta med en bærbar PC til panelet. Du må kanskje ta ned panelet for å komme til USB-porten. Førstegangsoppsettet er beskrevet under [Sett opp rkdeveloptool](#setting-up-rkdeveloptool). Sjekk panelmodellen, sikkerhetskopien og om Android fortsatt starter med fungerende nettverks-ADB.

1. **Hvilket panel har du?** Bruk de [modellspesifikke verktøyene](#per-panel-notes) for NSPanel Pro 86P eller 120P. Fremgangsmåten med `rkdeveloptool` gjelder ikke disse modellene. Fortsett hvis du har en TPA10 eller WF1589T.
2. **Har du en verifisert sikkerhetskopi** der størrelsen på hver fil er kontrollert mot `blockdev --getsize64`? Hvis ikke, stopp og ta en sikkerhetskopi først. Følg trinnene ovenfor, som bare leser fra partisjonene.
3. **Starter Android fortsatt?** Hvis det gjør det og du kan koble til via nettverks-ADB, bruker du fremgangsmåten for Loader-modus nedenfor. Kjør `adb reboot loader`, bekreft `Loader` med `rkdeveloptool ld`, gjenopprett etter partisjonsnavn med `wlx`, og start deretter på nytt med `rd`.
4. **Hvis Android ikke starter,** stopp. Det er ikke verifisert hvordan du går inn i Maskrom via maskinvaren på TPA10 eller WF1589T, så veiledningen beskriver ingen fremgangsmåte. En enhet som allerede er i Maskrom, vises i `rkdeveloptool ld`. Skriving fra Maskrom krever en verifisert MiniLoader for den aktuelle modellen og minnetypen. Ingen av panelene som er dokumentert her, har en slik fil. Bruk Maskrom bare til observasjon. Kjør `ld` for å bekrefte modusen, og ikke kjør `db`, `wl`, `wlx`, `gpt`, `ul` eller `ef`. Skriving fra Maskrom ligger utenfor veiledningen, selv med en oppstartsfil som er prøvd på en reserveenhet.

**Android starter, og nettverks-ADB fungerer.** Bytt til Loader-modus over den tilkoblingen. Skriv så partisjonen tilbake over USB.

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

Stopp her med mindre `ld` viser nøyaktig én enhet, enheten er dette panelet og modusen er `Loader`. Bekreft også partisjonsnavnet og at bildet er en verifisert sikkerhetskopi av denne partisjonen fra akkurat dette panelet. Først da kan du skrive bildet og starte på nytt:

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**Panelet starter ikke.** Stopp her. Det er ikke verifisert hvordan TPA10 eller WF1589T settes i Maskrom. Hvis et panel allerede er i Maskrom, viser `rkdeveloptool ld` det. Skriving i denne modusen forutsetter en gyldig MiniLoader for modellen og minnetypen, og en slik fil er ennå ikke skaffet og prøvd ved gjenoppretting på disse panelene:

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
Den rå kopien `idb_head.img` fra sikkerhetskopieringen kan ikke erstatte en Rockchip MiniLoader. Ikke gi den navnet `loader.bin`, og ikke send den til `rkdeveloptool db`. Fremgangsmåten ovenfor, der Loader-modus åpnes via programvare, er den eneste som er dokumentert inntil en oppstartsfil er hentet ut eller skaffet, verifisert som ekte og prøvd på en reserveenhet.
:::

<a id="reference"></a>

## Oppslagsdel

Det som følger, er bakgrunnsstoff og oppslagsinformasjon. Du trenger det ikke for å ta en sikkerhetskopi.

<a id="setting-up-rkdeveloptool"></a>

### Sett opp rkdeveloptool

Dette trengs bare ved [gjenoppretting](#if-you-ever-need-to-restore). `rkdeveloptool` er erstatningen med åpen kildekode for de gamle Rockchip-verktøyene som bare fungerer på Windows. Programmet kommuniserer med panelet over USB via [libusb](https://libusb.info) og kan kjøres på den bærbare PC-en du allerede har:

| Datamaskin        | Fungerer det?                                                 | Fremgangsmåte                                                                                                                                                                            |
| ----------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS             | Ja                                                            | Kjør `brew install automake autoconf libusb`, og bygg som vist nedenfor                                                                                                                  |
| Windows           | Ja, via [WSL2](https://learn.microsoft.com/windows/wsl/about) | Installer [`usbipd-win`](https://github.com/dorssel/usbipd-win). Kjør så `usbipd bind` og `usbipd attach --wsl` for å gi Linux tilgang til USB-enheten, og bygg i WSL2 som vist nedenfor |
| Linux             | Ja, direkte                                                   | Bygg som vist nedenfor. udev-regelen `99-rk-rockusb.rules` gir USB-tilgang                                                                                                               |
| Direkte i Windows | Bare eldre verktøy                                            | Det gamle grafiske programmet `RKDevTool.exe` med en egen driver. Bruk heller WSL2                                                                                                       |

Bygg med de samme kommandoene på alle plattformer:

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

<a id="docker-on-a-linux-host"></a>

#### Docker på en Linux-vert

På en Linux-vert kan du kjøre programmet i en container i stedet for å bygge det på verten:

```dockerfile
# Dockerfile
FROM debian:stable-slim
RUN apt-get update && apt-get install -y --no-install-recommends \
      build-essential autoconf automake pkg-config libusb-1.0-0-dev git ca-certificates \
 && git clone https://github.com/rockchip-linux/rkdeveloptool /src \
 && cd /src && autoreconf -i && ./configure && make && cp rkdeveloptool /usr/local/bin/ \
 && apt-get purge -y build-essential git && apt-get autoremove -y && rm -rf /var/lib/apt/lists/* /src
ENTRYPOINT ["rkdeveloptool"]
```

```bash
docker build -t rkdeveloptool .
docker run --rm -it --privileged -v /dev/bus/usb:/dev/bus/usb rkdeveloptool ld
```

Docker Desktop på macOS og Windows får ikke tilgang til USB fordi det kjører i en virtuell maskin. Containerløsningen fungerer derfor bare på Linux.

:::note
Med fungerende nettverks-ADB på TCP-port 5555 kan du sikkerhetskopiere et panel med root-tilgang og bytte til Loader-modus uten USB. Trinnene med `rkdeveloptool` krever USB og en bærbar PC ved panelet.
:::

<a id="rkdeveloptool-commands"></a>

### Kommandoer i rkdeveloptool

Denne oversikten er fra verktøyets egen hjelp. Kjør `rkdeveloptool -h` for å bekrefte hva din versjon støtter:

| Kommando                           | Formål                                                                                                              |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `ld`                               | viser tilkoblede enheter og om hver enhet er i `Loader`- eller `Maskrom`-modus                                      |
| `rfi` / `rid` / `rcb`              | leser opplysninger om flashminnet, ID og kapasitet                                                                  |
| `ppt`                              | viser partisjonstabellen med navn, start-[LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) og størrelse |
| `rl <BeginSec> <SectorLen> <File>` | **leser** et LBA-område til en fil som sikkerhetskopi på verten                                                     |
| `wl <BeginSec> <File>`             | skriver en fil til en rå LBA-adresse (avansert)                                                                     |
| `wlx <PartitionName> <File>`       | **skriver** en fil til en navngitt partisjon (det sikrere valget ved gjenoppretting)                                |
| `db <Loader>`                      | laster en oppstartsfil på en enhet i **Maskrom**                                                                    |
| `ul <Loader>`                      | oppgraderer oppstartslasteren i flashminnet                                                                         |
| `gpt <table>`                      | skriver en [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table)-partisjonstabell                               |
| `ef`                               | sletter flashminnet                                                                                                 |
| `rd [subcode]`                     | starter enheten på nytt                                                                                             |

<a id="why-these-panels-need-special-steps"></a>

### Hvorfor disse panelene krever egne trinn

TPA10 og WF1589T har systembrikker fra [Rockchip](https://en.wikipedia.org/wiki/Rockchip) (henholdsvis rk3566 og rk3576) og starter fra [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC). Det gjelder ikke alle støttede paneler. De vanlige Android-rådene fungerer ikke for disse to modellene av følgende grunner:

- **De har ingen knapper.** Veiledninger som ber deg om å holde inne volum ned og av/på for å gå inn i [fastboot](https://en.wikipedia.org/wiki/Fastboot) eller gjenopprettingsmodus, passer ikke.
- **Rockchip bruker rockusb.** Det erstatter fastboot med en egen USB-protokoll med to [moduser for skriving til flashminnet](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools):
  - **Loader** åpnes via programvare med `adb reboot loader`, uten knapper. Vanlig gjenoppretting foregår i denne modusen.
  - **Maskrom** er en redningsmodus i brikkens ROM som fungerer også når oppstartslasteren er slettet. Ved oppstart er RAM ennå ikke satt opp, så en gyldig modellspesifikk MiniLoader er nødvendig for å få tilgang til partisjonene. Den rå kopien av starten på eMMC-lagringen er ingen slik fil, og denne veiledningen beskriver ingen fremgangsmåte for skriving fra Maskrom.

Slik henger modusene sammen:

- **Android kjører.** Med root-tilgang og fungerende nettverks-ADB kan du lese og sikkerhetskopiere partisjonene uten å bytte modus. Over denne tilkoblingen setter `adb reboot loader` panelet i Loader-modus.
- **Loader-modus.** `rkdeveloptool ld` viser `Loader`. `wlx` gjenoppretter én navngitt partisjon, og `rkdeveloptool rd` starter Android igjen.
- **Maskrom-modus.** Denne modusen kan bare åpnes via maskinvaren. Det lille hullet på TPA10 er en mulig inngang, og testpunktet på WF1589T er ikke funnet. `ld` viser modusen uten å skrive noe. Hver skriveoperasjon (`db`, `wl`, `wlx`, `gpt`, `ul`, `ef`) krever en verifisert modellspesifikk MiniLoader. Den er ennå ikke skaffet, så skriving er ikke dokumentert her.

**Loader er den eneste modusen denne veiledningen beskriver gjenoppretting fra.** Den dokumenterte inngangen via programvare krever at Android starter og at nettverks-ADB fungerer. Ta en sikkerhetskopi mens panelet kjører og du fortsatt har tilgang. Det mangler fortsatt en verifisert oppstartsfil for gjenoppretting fra Maskrom.

<a id="per-panel-notes"></a>

### Merknader for hvert panel

Partisjonstabellene ble lest fra paneler i drift.

**Tuya TPA10** (rk3566, Android 11, 7,28 GB eMMC `mmcblk2`). Root-tilgang med `su 0`. USB-C-port. Partisjoner: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`. Hvis ADB er utilgjengelig, holder du inne **den fysiske knappen nederst til høyre** mens du kobler til **kun strøm via USB-C**, med panelet løsnet fra veggplaten. Da går panelet inn i Rockchip Loader-modus for `rkdeveloptool`. En USB-port med for lite strøm kan gi Maskrom-modus med svart skjerm. Ikke stol på det innfelte nålehullet. Hold inne **den fysiske knappen nederst til høyre** mens panelet får strøm fra **veggplaten** for å åpne Android Recovery (bruk deretter `adb reboot fastboot` for å gå til fastboot). Slett aldri `vendor_storage`, som lagrer `tuya.uuid`, `tuya.key`, `tuya.fwkey` og `tuya.cmiit`. Flash aldri sett av `boot`, `dtbo` og `vbmeta` som ikke passer til TPA10-maskinvarerevisjonen, for eksempel et M2E-sett på M3.

**Smatek S9E** (rk3566, Android 11). Nettverks-ADB på TCP-port 5555 aktiveres ved oppstart i både `S9_Android_1.0.2` og `S9_Android_1.1.0`. Prøv derfor `adb connect <ip>:5555` før du forsøker gjenoppretting over USB. U-Boot i `1.0.2` beholder `smatekrepair` / `user_reboot_count`, som utløser gjenoppretting etter fem avbrutte oppstarter. **U-Boot i `1.1.0` har fjernet `smatekrepair`.** Hvis ledig plass på `/data` holder seg under 100 MB og oppstarten ikke fullføres innen 180 s, skriver `/system/bin/storage_detection.sh` i `1.1.0` inn `--wipe_data` i `/cache/recovery/command` og starter på nytt i gjenopprettingsmodus. Sørg derfor for god plass på lageret. Koble fra nettstrømmen før du kobler til USB-OTG, og slett aldri `vendor_storage` (lagrer relétilstanden `ralaysave`), `security`, `trust` eller `baseparameter`.

**Shelly Wall Display V2** (`Jenna` X2i, `Cally` X1i, `Blake` XL, `Maverick`, `Dayna`; Rockchip PX30/RK3326-S/RK3566, Android 11). Shelly publiserer ingen offisielle, fullstendige Rockchip-gjenopprettingsbilder, og U-Boot for X2i/V2 har ingen `smatekrepair`-utløser etter fem av- og påslag. **Tilbakelesing stopper ved 32 MiB.** Over USB i Rockchip Loader-modus gir X2i (`Jenna`) stille tilbake fyllbyte `0xCC` for hver sektor fra og med absolutt LBA `65536` (`32,0 MiB`), selv om kommandoen melder avslutningskode 0. Det kutter `boot` (ved LBA `51200`) etter 7 MiB og ødelegger avbildningene av `recovery`, `super`, `stback` og `userdata`. Kontroller alltid filsignaturer og struktur, også når avslutningskoden melder suksess. Skriv aldri `security` eller `trust` fra én enhet til en annen.

**Electron WF1589T** (rk3576, Android 14, 58,24 GB eMMC `mmcblk1`). Root-tilgang med `su 0`. Oppdateringsprogrammet er `com.elclcd.otaupdater`. Testpunktet for Maskrom er ennå ikke funnet. Partisjoner: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) og **Gen2 86** (RK3326-S, Android 11). Bruk de etablerte verktøyene til seaky i stedet for `rkdeveloptool`: [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) og [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk), som har støtte for gjenoppretting av fastvare. Punktene nedenfor er hentet fra fastvareanalyse og seakys sakstråder:

- **Slett aldri partisjoner med identitets- eller kalibreringsdata.** Behold `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` og Rockchips `vendor_storage` (`/dev/vendor_storage`) intakte. Plass **7** i `vendor_storage` inneholder lisensstrengen (felt 4 og 5 i lisensstrengen inneholder de to MAC-adressene), plass **8** inneholder produkt-ID-en (`SN-RKPX30-NSP-01`), plass **11** lagrer releenes tilstand ved oppstart på Gen 2, og plass **15** inneholder `smatekrepair`-telleren for fem oppstarter. Hvis du sletter lageret, starter panelet med en kinesisk fabrikk-QR-skjerm. Send aldri partisjonsavbildninger til standardutdata med `adb shell dd`. PTY-oversettingen fra `\n` til `\r\n` ødelegger avbildningene. Bruk alltid `dd` til en fil og hent den med `adb pull`. Flash aldri EFR32MG21-`.gbl`-filer fra Gen 1 på en EFR32MG24-radio fra Gen 2. ([Sak 1 for roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **OTA-oppdateringer bare over lokalnettet med `uncrypt`, mens panelet sitter på veggen.** På rootede paneler er `/data` ukryptert, så originale OTA-ZIP-filer kan installeres via nettverks-ADB uten USB. Kjør `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map`, skriv `--update_package=@/cache/recovery/block.map` til `/cache/recovery/command`, og kjør `reboot recovery`. Metoden bevarer `/data`, ADB og Panel Assistant fra `3.x` via `4.0.12` til `4.9.x`. Se [fastvareveiledningen for NSPanel Pro](/nb/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440).
- **Gjenopprett fra QR-skjermen uten å skrive fastvaren på nytt.** Installer en startapp via adb, koble til Wi-Fi, åpne eWeLink-panelappen igjen og trykk på <span lang="en">**Activate**</span> noen ganger. Lisensen klargjøres på nytt over nett, og panelet fungerer igjen. ([Roottool-sak 9](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9))
- **Fem av- og påslag ved oppstart** (slå av strømmen ved Sonoff-logoen fem ganger) tilbakestiller panelet til fastvaren i _gjenopprettingspartisjonen_, ofte versjonen det ble levert med. En enhet på 2.3 går for eksempel tilbake til 1.7, fordi trådløse oppdateringer ikke skrives til gjenopprettingspartisjonen. ([Roottool-sak 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) og [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Ingen nedgradering** (en begrensning i Androids OTA-oppdatering). **Utviklermodus og root-tilgang er permanente** og overlever en tilbakestilling til fabrikkinnstillingene. Enheter med root-tilgang som er registrert hos eWeLink, mister også noen skyfunksjoner permanent. ([Roottool-sak 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Tegn på at eMMC-lagringen har sviktet:** en oppstartsløkke der baklyset tennes og så slukker og gjenopprettingsmodusen ikke svarer, eller en verifiseringsfeil når du skriver en fil som er bekreftet i orden. Begge deler kan tyde på en eMMC-feil (eller et slettet systemsertifikat), og vanligvis kan ikke enheten reddes. ([Roottool-sak 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) og [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12))
- Ved rå omskriving av fastvaren brukes **RKDumper og Rockchip AndroidTool** over USB i Maskrom-modus. PX30 krever en justering av USB-driveren. I gjenopprettingsmodus identifiserer adb panelet som `product/model/device = px30_evb`, vist som `rockchipplatform … recovery`. ([Roottool-sak 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [Tools-sak 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
- **Løkke i gjenopprettingsmodus på NSPanel Pro 86 PW.** En eier rapporterte at panelet ble stående i en løkke etter det som så ut til å være en automatisk oppdatering. Panelet var synlig som `recovery` i `adb devices -l` over USB. Eieren oppga å ha kommet ut av løkken etter å ha kjørt `adb reboot sideload` etterfulgt av `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Det er uklart om gjenopprettingsmodusen installerte APK-en. ([Eierens gjenopprettingsrapport](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356))
- **Bruk fastvare for nøyaktig riktig modell.** En eier rapporterte at en oppdatering for 120P ble godkjent ved verifisering på et NSPanel Pro som ser ut til å ha vært en 86P. Gjenopprettingsmodusen rullet oppdateringen tilbake under installasjonen. Seaky advarer også om at en Sonoff-oppdatering kan mislykkes eller føre til at en annen T6E-variant ikke starter. ([Rapport om tilbakerulling av 120P-oppdatering](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048), [diskusjon om T6E-fastvare](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

<a id="safety-notes"></a>

### Sikkerhetsmerknader

- Gjenopprett etter partisjons**navn** (`wlx`) for å unngå feil når du angir en rå sektoradresse manuelt. Bekreft nøyaktig partisjonsnavn, bilde og panelmodell før du skriver.
- Unngå rå skriving av hele disken (`wl` på sektor 0). Den rammes av et avvik på `0x2000` sektorer i rockusb. Hold deg til `wlx` og `rl` per partisjon.
- Ikke skriv `uboot`, `trust`, en oppstartsfil eller en partisjonstabell uten en verifisert sikkerhetskopi, en modellspesifikk MiniLoader som er bekreftet ekte, og en gjenopprettingsplan som allerede er prøvd på en reserveenhet.
- Øv om mulig på gjenoppretting på en reserveenhet før du gjør det på et veggmontert panel.

<a id="open-gaps"></a>

### Det som gjenstår

Vi trenger hjelp til følgende:

- Bekrefte **hvordan hvert panel åpner Maskrom**. Er det lille hullet på TPA10 for tilbakestilling eller Maskrom, og hvor er testpunktet på WF1589T?
- Dokumentere hvordan **oppstartsfilen** for hvert panel kan skaffes eller hentes ut. Den er en nødvendig forutsetning for å kunne redde panelet via Maskrom.
- Gjennomføre **én fullstendig test der en reserveenhet gjøres ubrukelig og gjenopprettes** for å bekrefte at gjenopprettingstrinnene fungerer.
