---
title: Sikkerhedskopiering og gendannelse af firmware
description: Sikkerhedskopiér alle partitioner på et Rockchip-vægpanel med rootadgang via netværket, og gendan en partition i Loader-tilstand med rkdeveloptool.
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
sidebar:
  label: Sikkerhedskopiering og gendannelse af firmware
  order: 3
---

Tuya TPA10 og Electron WF1589T har ikke den sædvanlige kombination af lydstyrke- og tænd/sluk-knapper til Androids gendannelsestilstand. Standardvejledninger, der starter med at holde lydstyrke ned og tænd/sluk inde, gælder derfor ikke. Panelerne bruger i stedet Rockchips Loader-protokol. Hvis dit panel sidder fast med sort skærm, en frosset app eller gentagne genstarter, så prøv først [Få et fastlåst panel i gang igen](/da/hardware/guides/rescue-a-stuck-panel/), før du arbejder med partitionerne.

En sikkerhedskopi af partitionerne ændrer ikke partitionerne, men kan fylde meget. Kopieringen foregår via netværket uden at skifte tilstand, kræver rootadgang og lægger hvert image midlertidigt i panelets delte lager ([Tag en sikkerhedskopi nu](#back-up-now)). Kontrollér inden start, at panelet har plads nok til den største partition. Gendannelse er mere omfattende, kræver et USB-kabel og en bærbar computer og er stadig eksperimentel, indtil det er påvist, at en fuld gendannelse virker på en reserveenhed.

Den normale fremgangsmåde i Loader-tilstand bruger `rkdeveloptool`, et værktøj med åben kildekode, som virker på flere platforme. De gamle producentværktøjer (`RKDevTool` og `AndroidTool`) har grafisk brugerflade og virker kun på Windows. `rkdeveloptool` kører på Linux, macOS og Windows via WSL2. Sonoff NSPanel Pro bruger særskilte værktøjer til modellen, beskrevet under [Bemærkninger til de enkelte paneler](#per-panel-notes).

:::note
Kommandoerne nedenfor gælder de dokumenterede partitionsopdelinger på TPA10 og WF1589T med rootadgang. Se [Bemærkninger til de enkelte paneler](#per-panel-notes). Brug dem ikke på ZHICAI SMT1019 eller ZX-SMT156 uden rootadgang, på en Shelly Wall Display eller med en Generic-profil på en enhed, der ikke er undersøgt. Trinnene til gendannelse er ikke afprøvet på et panel, der er gjort ustartbart. Gendannelse fra Maskrom er ikke beskrevet, fordi der ikke er fundet en verificeret loaderfil til de enkelte modeller.
:::

<a id="back-up-now"></a>

## Tag en sikkerhedskopi nu

Læs alle partitioner direkte fra det kørende panel via netværket. Kommandoerne skriver ikke til partitionerne og ændrer ikke opstartstilstanden. Kontrollér først rootadgangen med den dokumenterede `su 0`-metode, og bekræft, at du kan oprette forbindelse til panelets adresse med [adb](https://developer.android.com/tools/adb) på TCP-port 5555. Firmwaren eller panelets indstilling <span lang="en">**Keep ADB off**</span> kan holde ADB via netværket deaktiveret. Når disse forudsætninger er opfyldt, kan du tage sikkerhedskopien uden USB.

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

Opbevar mappen et sikkert sted. Læs derefter de første 8 MiB af eMMC-lageret som supplerende dokumentation af opstartsstrukturen. Denne rå kopi af begyndelsen af flashlageret er **ikke** en Rockchip MiniLoader-fil og må ikke gives til `rkdeveloptool db`:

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
**Det har du gemt.** Alle navngivne partitioner, hver kontrolleret mod den størrelse, som `blockdev --getsize64` oplyser for den. Det omfatter opstartsindlæseren (`uboot`, `trust`, `security`), systemet (`boot`, `recovery`, `super` og de øvrige) og dine data (`userdata`, som kan fylde meget). Hver kørsel skriver til en ny mappe med dato og ændrer aldrig en tidligere sikkerhedskopi. Scriptet afviser en ufuldstændig partitionsliste eller en liste med partitioner, der ikke kunne knyttes til en blokenhed. Det stopper ved den første partition, som det ikke kan læse, kopiere eller kontrollere størrelsen på. Et image får først sit endelige navn, når størrelsen stemmer. Hvis en partition ikke bliver sikkerhedskopieret korrekt, beholdes en eventuel kopi på panelet. Slet den fra `/sdcard`, når du har håndteret fejlen. Sikkerhedskopien er først komplet, når scriptet har udskrevet sin sidste linje. Kommandoerne kræver den verificerede `su 0`-metode på TPA10 eller WF1589T. SoC-familien alene garanterer ikke rootadgang. NSPanel Pro bruger [værktøjer til den konkrete model](#per-panel-notes).
:::

<a id="stop-unwanted-updates"></a>

## Stop uønskede opdateringer

Brug [vejledningen om firmwaresikkerhed og funktioner](/da/hardware/firmware/#firmware-updates-and-capabilities) (på engelsk) til at vurdere, om du vil udskyde en opdatering fra producenten. En sikkerhedskopi alene beviser ikke, at du kan nedgradere eller gendanne adgangen. Hvis du vil sætte automatiske opdateringer på pause på en **WF1589T**, deaktiverer denne kommando opdateringsappen. `pm enable` aktiverer den igen:

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
Opdateringsappen afhænger af panelet. **WF1589T** bruger `com.elclcd.otaupdater`. **TPA10** har ingen særskilt opdateringsapp, så hold øje med opdateringer fra Tuya. Se [Bemærkninger til de enkelte paneler](#per-panel-notes).
:::

<a id="if-you-ever-need-to-restore"></a>

## Hvis du får brug for at gendanne

Ved gendannelse skrives der til panelet. Det kræver derfor et **USB-kabel til en computer** og programmet `rkdeveloptool`. Tag en bærbar computer med hen til panelet. Det kan være nødvendigt at tage panelet ned fra væggen for at komme til USB-porten. Den indledende opsætning skal kun udføres én gang og er beskrevet under [Opsætning af rkdeveloptool](#setting-up-rkdeveloptool). Kontrollér panelmodellen og sikkerhedskopien, og undersøg, om Android stadig starter, og om ADB-forbindelsen via netværket virker.

1. **Hvilket panel har du?** Brug [værktøjer til den konkrete model](#per-panel-notes) til NSPanel Pro 86P eller 120P. Fremgangsmåden med `rkdeveloptool` gælder ikke disse modeller. Fortsæt, hvis du har en TPA10 eller WF1589T.
2. **Har du en verificeret sikkerhedskopi**, hvor hver filstørrelse er sammenlignet med `blockdev --getsize64`? Ellers skal du stoppe og først tage en sikkerhedskopi. Følg trinnene ovenfor, som kun læser partitionerne.
3. **Starter Android stadig?** Hvis det gør, og du kan tilslutte via ADB over netværket, skal du bruge den understøttede fremgangsmåde i Loader-tilstand nedenfor. Kør `adb reboot loader`, bekræft `Loader` med `rkdeveloptool ld`, gendan efter partitionsnavn med `wlx`, og genstart derefter med `rd`.
4. **Hvis Android ikke starter**, skal du stoppe. Skift til Maskrom via hardwaren er ikke verificeret på TPA10 eller WF1589T, så vejledningen beskriver ingen måde at gå i tilstanden på. En enhed, der allerede er i Maskrom, vises af `rkdeveloptool ld`, men skrivning fra Maskrom kræver en verificeret MiniLoader til den konkrete model og hukommelse. Der findes ingen verificeret fil for panelerne i denne vejledning. Brug kun Maskrom til observation. Kør `ld` for at bekræfte tilstanden, og kør ikke `db`, `wl`, `wlx`, `gpt`, `ul` eller `ef`. Vejledningen omfatter ingen skriveprocedure fra Maskrom, selv med en loader, der er afprøvet på en reserveenhed.

**Android starter, og du kan tilslutte via ADB over netværket.** Skift til Loader-tilstand over den forbindelse, og skriv derefter partitionen tilbage via USB.

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

Stop her, medmindre `ld` viser nøjagtig én enhed, enheden er dette panel, og tilstanden er `Loader`. Kontrollér også partitionsnavnet, og bekræft, at imaget er den verificerede sikkerhedskopi af netop den partition fra dette panel. Først derefter må du skrive det og genstarte:

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**Panelet kan ikke starte.** Stop her. Det er ikke verificeret, hvordan man sætter en TPA10 eller WF1589T i Maskrom. Hvis et panel allerede er i Maskrom, vises det af `rkdeveloptool ld`. Skrivning fra Maskrom kræver først en gyldig MiniLoader til den konkrete model og hukommelse. Filen er endnu ikke fundet og afprøvet ved gendannelse på disse paneler:

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
Den rå fil `idb_head.img` fra sikkerhedskopieringen kan ikke bruges som Rockchip MiniLoader. Omdøb den ikke til `loader.bin`, og giv den ikke til `rkdeveloptool db`. Indtil en loader er udtrukket eller på anden måde fremskaffet, ægthedsverificeret og afprøvet på en reserveenhed, beskriver vejledningen alene gendannelse i Loader-tilstand startet via software som ovenfor.
:::

<a id="reference"></a>

## Opslag

Resten af siden indeholder baggrundsoplysninger og reference. Du behøver den ikke for at tage en sikkerhedskopi.

<a id="setting-up-rkdeveloptool"></a>

### Opsætning af rkdeveloptool

Kun nødvendig ved [gendannelse](#if-you-ever-need-to-restore). `rkdeveloptool` afløser de gamle Rockchip-værktøjer, der kun virker på Windows. Kildekoden er åben. Programmet kommunikerer med panelet over USB via [libusb](https://libusb.info), så du kan bruge den bærbare computer, du allerede har:

| Din computer     | Virker det?                                                   | Fremgangsmåde                                                                                                                                                                                |
| ---------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS            | Ja                                                            | `brew install automake autoconf libusb`, kompilér derefter som nedenfor                                                                                                                      |
| Windows          | Ja, via [WSL2](https://learn.microsoft.com/windows/wsl/about) | Installér [`usbipd-win`](https://github.com/dorssel/usbipd-win). Kør derefter `usbipd bind` og `usbipd attach --wsl` for at overdrage USB-enheden til Linux. Kompilér så som nedenfor i WSL2 |
| Linux            | Ja, direkte                                                   | Kompilér som nedenfor. Udev-reglen `99-rk-rockusb.rules` giver adgang til USB                                                                                                                |
| Windows, direkte | Kun med ældre værktøj                                         | Den gamle grafiske brugerflade `RKDevTool.exe` og en særlig driver. Undgå denne løsning, og brug WSL2                                                                                        |

Kompilér med de samme kommandoer på alle platforme:

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

<a id="docker-on-a-linux-host"></a>

#### Docker på en Linux-vært

På en Linux-vært kan du køre værktøjet i en container i stedet for selv at kompilere det:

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

Docker Desktop på macOS og Windows kan ikke få adgang til USB, fordi programmet kører i en virtuel maskine. Containerløsningen virker derfor kun på Linux.

:::note
Med en fungerende ADB-forbindelse via netværket på TCP-port 5555 kan du sikkerhedskopiere et panel med rootadgang og skifte til Loader-tilstand uden USB. Trinnene med `rkdeveloptool` kræver USB og en bærbar computer ved panelet.
:::

<a id="rkdeveloptool-commands"></a>

### Kommandoer i rkdeveloptool

Fra værktøjets egen hjælp. Kør `rkdeveloptool -h` for at kontrollere din version:

| Kommando                           | Formål                                                                                                               |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `ld`                               | Viser de tilsluttede enheder og deres tilstand, `Loader` eller `Maskrom`                                             |
| `rfi` / `rid` / `rcb`              | Læser flashoplysninger, flash-id og kapacitet                                                                        |
| `ppt`                              | Viser partitionstabellen med navne, start-[LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) og størrelse |
| `rl <BeginSec> <SectorLen> <File>` | **Læser** et LBA-interval til en fil (sikkerhedskopi på computeren)                                                  |
| `wl <BeginSec> <File>`             | Skriver en fil direkte til en LBA (avanceret)                                                                        |
| `wlx <PartitionName> <File>`       | **Skriver** en fil til en navngiven partition (den sikrere gendannelse)                                              |
| `db <Loader>`                      | Indlæser en loader på en enhed i **Maskrom**                                                                         |
| `ul <Loader>`                      | Opgraderer loaderen i flashlageret                                                                                   |
| `gpt <table>`                      | Skriver en [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table)-partitionstabel                                 |
| `ef`                               | Sletter flashlageret                                                                                                 |
| `rd [subcode]`                     | Nulstiller enheden (genstarter)                                                                                      |

<a id="why-these-panels-need-special-steps"></a>

### Derfor kræver disse paneler særlige trin

TPA10 og WF1589T har [Rockchip](https://en.wikipedia.org/wiki/Rockchip)-SoC'er (rk3566 og rk3576) og starter fra [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC). Det gælder ikke alle understøttede paneler. På disse to modeller virker de sædvanlige Android-anvisninger ikke af følgende grunde:

- **Der er ingen knapper.** Vejledninger, der siger, at du skal holde lydstyrke ned og tænd/sluk inde for at åbne [fastboot](https://en.wikipedia.org/wiki/Fastboot) eller gendannelsestilstand, gælder derfor ikke.
- **Protokollen er rockusb.** Rockchip bruger sin egen USB-protokol, _rockusb_, i stedet for fastboot. Den har to [tilstande til skrivning af firmware](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools):
  - **Loader** startes via software med `adb reboot loader` uden knapper. Normal gendannelse bruger denne tilstand.
  - **Maskrom** er en redningstilstand i chippens ROM, som virker, selv hvis opstartsindlæseren er slettet. Tilstanden starter, uden at RAM er initialiseret. Derfor kræves en gyldig MiniLoader til den konkrete model, før der er adgang til partitionerne. Den rå kopi af begyndelsen af eMMC-lageret kan ikke bruges som loader, og vejledningen indeholder ingen skriveprocedure fra Maskrom.

Sådan hænger tilstandene sammen:

- **Android kører.** Med rootadgang og en fungerende ADB-forbindelse via netværket kan du læse partitionerne til en sikkerhedskopi uden at skifte tilstand. Over den forbindelse skifter `adb reboot loader` panelet til Loader-tilstand.
- **Loader-tilstand.** `rkdeveloptool ld` viser `Loader`. `wlx` gendanner én navngiven partition, og `rkdeveloptool rd` starter Android igen.
- **Maskrom-tilstand.** Kan kun startes via hardwaren. Det lille hul på TPA10 er kun en mulig adgang, og testpunktet på WF1589T er endnu ikke fundet. `ld` viser tilstanden uden at skrive noget. Enhver skrivning (`db`, `wl`, `wlx`, `gpt`, `ul`, `ef`) kræver en verificeret MiniLoader til den konkrete model. Der er ingen verificeret fil til rådighed, så fremgangsmåden er ikke dokumenteret her.

**Loader er den eneste gendannelsestilstand, denne vejledning beskriver.** Den dokumenterede softwaremetode kræver, at Android starter, og at ADB virker via netværket. Tag en sikkerhedskopi, mens panelet kører, og du stadig har adgang. Der mangler fortsat en verificeret loaderfil til gendannelse fra Maskrom.

<a id="per-panel-notes"></a>

### Bemærkninger til de enkelte paneler

Partitionstabellerne er aflæst på enheder i drift.

**Tuya TPA10** (rk3566, Android 11, 7,28 GB eMMC `mmcblk2`). Rootadgang med `su 0`. USB-C-port. Partitionerne er `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`. Når ADB ikke er tilgængelig, kan du aktivere Rockchip Loader til `rkdeveloptool` ved at holde den **nederste højre fysiske knap** nede, mens du **kun tilslutter strøm via USB-C** (panelet skal være taget af vægbasen). En USB-port, der leverer for lidt strøm, kan få panelet til at skifte til Maskrom med sort skærm. Brug ikke det forsænkede hul til dette. Holder du den **nederste højre fysiske knap** nede ved opstart med strøm **fra vægbasen**, aktiveres Android Recovery (herfra skifter `adb reboot fastboot` til fastboot). Slet aldrig `vendor_storage`, hvor `tuya.uuid`, `tuya.key`, `tuya.fwkey` og `tuya.cmiit` ligger. Flash aldrig uforenelige sæt af `boot`, `dtbo` og `vbmeta` på tværs af TPA10-hardwarerevisioner (fx M2E og M3).

**Smatek S9E** (rk3566, Android 11). Netværks-ADB på TCP-port 5555 aktiveres ved opstart på både `S9_Android_1.0.2` og `S9_Android_1.1.0`. Prøv derfor `adb connect <ip>:5555` før USB-gendannelse. U-Boot i `1.0.2` bevarer gendannelse via `smatekrepair`/`user_reboot_count` efter fem afbrudte opstarter, men **U-Boot i `1.1.0` fjerner `smatekrepair`**. På `1.1.0` skriver `/system/bin/storage_detection.sh` værdien `--wipe_data` til `/cache/recovery/command` og genstarter i gendannelsestilstand, hvis den ledige plads på `/data` forbliver under 100 MB, og opstarten ikke er færdig inden for 180 s. Sørg derfor for ledig lagerplads. Afbryd netspændingen, før du tilslutter USB-OTG, og slet aldrig `vendor_storage` (relætilstanden `ralaysave`), `security`, `trust` eller `baseparameter`.

**Shelly Wall Display V2** (`Jenna` X2i, `Cally` X1i, `Blake` XL, `Maverick`, `Dayna`, Rockchip PX30/RK3326-S/RK3566, Android 11). Shelly udgiver ingen officielle, fulde Rockchip-gendannelsesimages. X2i/V2-udgaven af U-Boot har ingen `smatekrepair`-gendannelse efter fem strømcyklusser. **Læsefejl ved 32 MiB i Loader:** Over USB i Rockchip Loader returnerer X2i (`Jenna`) lydløst fyld med `0xCC` for alle sektorer fra og med absolut LBA `65536` (`32.0 MiB`), selv om kommandoen afslutter med status 0. Dermed afkortes `boot` (ved LBA `51200`) efter 7 MiB, og udlæsninger af `recovery`, `super`, `stback` og `userdata` bliver korrupte. Kontrollér altid de karakteristiske byte (magic bytes) og datastrukturen frem for at stole på afslutningsstatus. Skriv aldrig `security` eller `trust` fra én enhed til en anden.

**Electron WF1589T** (rk3576, Android 14, 58,24 GB eMMC `mmcblk1`). Rootadgang med `su 0`. Opdateringsapp `com.elclcd.otaupdater`. Testpunktet til Maskrom er endnu ikke fundet. Partitionerne er `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) og **Gen2 86** (RK3326-S, Android 11). Brug seakys etablerede værktøjer i stedet for `rkdeveloptool`: [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) og [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk), som understøtter gendannelse af firmware. Oplysningerne nedenfor stammer fra firmwareundersøgelse og seakys fejltråde.

- **Slet aldrig identitets- eller kalibreringspartitioner.** Bevar `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` og Rockchips `vendor_storage` (`/dev/vendor_storage`) intakte. Plads **7** i `vendor_storage` indeholder licensstrengen (punkt 4 og 5 er de to MAC-adresser), plads **8** indeholder produkt-id'et (`SN-RKPX30-NSP-01`), plads **11** gemmer den relætilstand, som Gen 2 gendanner ved opstart, og plads **15** indeholder `smatekrepair`-tælleren til fem opstarter. Hvis lageret slettes, starter panelet med en kinesisk QR-skærm fra fabrikken. Udlæs aldrig partitioner til standardoutput fra `adb shell dd`, da PTY'en kan omsætte `\n` til `\r\n` og ødelægge et image. Skriv altid med `dd` til en fil, og hent den med `adb pull`. Flash aldrig Gen 1-filer til EFR32MG21 (`.gbl`) på en Gen 2 EFR32MG24-radio. ([Roottool-sag 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **OTA via eget lokalnet og `uncrypt`, mens panelet sidder på væggen.** Da `/data` ikke er krypteret, kan paneler med rootadgang installere fabrikkens OTA-ZIP-filer over netværks-ADB uden USB. Kør `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map`, skriv `--update_package=@/cache/recovery/block.map` til `/cache/recovery/command`, og kør `reboot recovery`. Det bevarer `/data`, ADB og Panel Assistant fra `3.x` over `4.0.12` til `4.9.x`. Se [firmwarevejledningen til NSPanel Pro](/da/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440).
- **Gendannelse fra QR-skærmen uden at skrive firmwaren igen.** Installér en launcher via adb, tilslut Wi-Fi, genåbn eWeLink-panelappen, og tryk på <span lang="en">**Activate**</span> nogle gange. Licensen klargøres igen online, og panelet kommer i drift igen. ([Roottool-sag 9](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9))
- **Fem sluk-og-tænd-cyklusser** (sluk ved Sonoff-opstartslogoet fem gange) nulstiller panelet til firmwaren i _gendannelsespartitionen_, ofte den version panelet blev leveret med. En enhed med 2.3 kan for eksempel gå tilbage til 1.7, fordi OTA-opdateringer ikke skrives til gendannelsespartitionen. ([Roottool-sag 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) og [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Ingen nedgradering** (en begrænsning i Androids OTA-opdatering). **Udviklertilstand og rootadgang er permanente** og overlever en fabriksnulstilling. Enheder med rootadgang, der er registreret hos eWeLink, mister desuden permanent nogle cloudfunktioner. ([Roottool-sag 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Tegn på defekt eMMC.** Panelet genstarter i en løkke, hvor baggrundslyset tændes og slukkes, og gendannelsestilstanden ikke reagerer, eller en verificering mislykkes ved skrivning af en kendt fungerende fil. Begge forløb tyder på en eMMC-fejl (eller et slettet systemcertifikat) og kan som regel ikke afhjælpes. ([Roottool-sag 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) og [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12))
- Direkte genskrivning af flashlageret bruger **RKDumper og Rockchip AndroidTool** via USB i Maskrom-tilstand. PX30 kræver en ændring af USB-driveren. I gendannelsestilstand identificerer adb panelet som `product/model/device = px30_evb`, vist som `rockchipplatform … recovery`. ([Roottool-sag 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [Tools-sag 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
- **Løkke i gendannelsestilstand på en NSPanel Pro 86 PW.** En ejer rapporterede en løkke efter en tilsyneladende automatisk opdatering. Panelet blev vist som `recovery` i `adb devices -l` via USB. Ejeren rapporterede, at panelet kom ud af løkken efter `adb reboot sideload` efterfulgt af `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Det er uklart, om gendannelsestilstanden installerede APK-filen. ([Ejerens rapport om gendannelse](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356))
- **Brug firmware til den nøjagtige model.** En ejer rapporterede, at en 120P-opdatering bestod verificeringen på en NSPanel Pro, som tilsyneladende var en 86P. Gendannelsestilstanden rullede opdateringen tilbage under installationen. Seaky advarer også om, at en Sonoff-opdatering kan mislykkes eller gøre en anden T6E-variant ude af stand til at starte. ([Rapport om tilbagerulning af en 120P-opdatering](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048), [diskussion om T6E-firmware](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

<a id="safety-notes"></a>

### Sikkerhedsbemærkninger

- Gendan ud fra partitionens **navn** (`wlx`) for at undgå fejl ved manuel sektorplacering. Kontrollér det nøjagtige partitionsnavn, imaget og panelmodellen inden skrivning.
- Undgå direkte skrivning til hele disken (`wl` på sektor 0). En særhed i rockusb giver en forskydning på `0x2000` sektorer. Brug `wlx` og `rl` til de enkelte partitioner.
- Skriv ikke til `uboot`, `trust`, en loader eller en partitionstabel uden en verificeret sikkerhedskopi, en ægthedsverificeret MiniLoader til den konkrete model og en gendannelsesplan, som allerede er prøvet på en reserveenhed.
- Hvis du har mulighed for det, så afprøv gendannelsen på en reserveenhed, inden du udfører den på et panel i væggen.

<a id="open-gaps"></a>

### Uafklarede spørgsmål

Vi søger hjælp til at:

- Bekræfte **adgang til Maskrom** på hvert panel. Er det lille hul på TPA10 til nulstilling eller Maskrom, og hvor er testpunktet på WF1589T?
- Dokumentere, hvordan **loaderfilen** til hvert panel fremskaffes eller udtrækkes. Den er en forudsætning for gendannelse fra Maskrom.
- Udføre en **fuld test af gendannelse efter en fremprovokeret opstartsfejl** på en reserveenhed for at validere trinnene til gendannelse.
