---
title: Firmware back-uppen en herstellen
description: Maak via het netwerk een back-up van elke partitie op een Rockchip-wandpaneel met roottoegang en herstel een partitie in de Loader-modus met rkdeveloptool.
sidebar:
  label: Firmware back-uppen en herstellen
  order: 3
---

De Tuya TPA10 en Electron WF1589T hebben niet de gebruikelijke Android-toetscombinatie voor herstel met de volume- en aan-uitknop. Instructies die beginnen met ‘houd Volume omlaag en de aan-uitknop ingedrukt’ zijn hier daarom niet bruikbaar. Deze panelen gebruiken het Loader-protocol van Rockchip. Als je paneel een zwart scherm toont, in een vastgelopen app blijft hangen of steeds opnieuw opstart, volg dan eerst [Een vastgelopen paneel herstellen](/nl/hardware/guides/rescue-a-stuck-panel/) voordat je met afzonderlijke partities werkt.

Een partitieback-up leest alleen gegevens en kan groot zijn. Je maakt de back-up via het netwerk zonder van modus te wisselen. Daarvoor heb je roottoegang nodig. Elk image komt tijdelijk op de gedeelde opslag van het paneel te staan. Zie [Nu een back-up maken](#back-up-now). Controleer vooraf of er op het paneel genoeg vrije ruimte is voor de grootste partitie. Herstellen vraagt meer stappen en vereist een USB-kabel en een laptop. Het blijft experimenteel totdat een volledig herstel op een reservepaneel is aangetoond.

De gebruikelijke procedure in de Loader-modus gebruikt het opensourceprogramma `rkdeveloptool`. Anders dan de oudere grafische programma’s van de fabrikant (`RKDevTool` en `AndroidTool`), die alleen op Windows werken, draait `rkdeveloptool` op Linux, macOS en op Windows via WSL2. De Sonoff NSPanel Pro gebruikt eigen, modelspecifieke hulpprogramma’s. Zie [Opmerkingen per paneel](#per-panel-notes).

:::note
De onderstaande opdrachten gelden alleen voor de partitie-indelingen van de TPA10 en WF1589T met roottoegang, zoals beschreven onder [Opmerkingen per paneel](#per-panel-notes). Gebruik ze niet op een ZHICAI SMT1019 of ZX-SMT156 zonder roottoegang, een Shelly Wall Display of een paneel met een nog niet onderzocht Generic-profiel. De herstelstappen zijn nog niet getest op een reservepaneel dat niet meer opstart. Herstel via Maskrom wordt hier niet beschreven, omdat er geen geverifieerd modelspecifiek loaderbestand beschikbaar is.
:::

<a id="back-up-now"></a>

## Nu een back-up maken

Lees elke partitie rechtstreeks van het draaiende paneel via het netwerk. Deze stappen schrijven niets naar partities en veranderen de opstartmodus niet. Controleer vooraf of je roottoegang hebt via de gedocumenteerde route met `su 0` en of je met [adb](https://developer.android.com/tools/adb) verbinding kunt maken met het adres van het paneel op TCP-poort 5555. De firmware of de paneelinstelling **ADB uitgeschakeld houden** (**Keep ADB off**) kan netwerk-ADB uitschakelen. Als aan deze voorwaarden is voldaan, heb je voor de back-up geen USB nodig. Gebruik voor de opdrachten hieronder dezelfde shell.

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

Bewaar de map op een veilige plek. Lees daarna de eerste 8 MiB van het eMMC-geheugen uit voor aanvullende informatie over de opstartindeling. Het lokale bestand krijgt zijn definitieve naam pas na de controle van de grootte. Lukt het daarna niet om de tijdelijke kopie op het paneel te verwijderen, dan blijft het lokale bestand volledig. Dit ruwe begin van het flashgeheugen is ongeschikt als Rockchip MiniLoader. Geef het niet door aan `rkdeveloptool db`.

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
**Wat je hebt opgeslagen.** Elke benoemde partitie, met een grootte die is gecontroleerd aan de hand van de waarde van `blockdev --getsize64`. Het gaat om de bootloader (`uboot`, `trust`, `security`), het systeem (`boot`, `recovery`, `super` en de overige partities) en je gegevens (`userdata`, dat erg groot kan zijn). Bij elke uitvoering maakt het script een nieuwe map met datum en tijd. Eerdere back-ups blijven intact. Het script weigert een onvolledige partitielijst of een vermelding die niet naar een blokapparaat verwijst. Het stopt bij de eerste partitie die het niet kan lezen, kopiëren of op grootte controleren. Het lokale bestand met de extensie `.part` krijgt zijn definitieve naam pas als de grootte overeenkomt. Mislukt een stap voor een partitie, dan blijft de kopie op het paneel staan als die er is. Verwijder die kopie uit `/sdcard` nadat je het probleem hebt opgelost. De partitieback-up is pas volledig als het script de laatste regel toont. Deze opdrachten vereisen de geverifieerde route met `su 0` op de TPA10 of WF1589T. De SoC-familie zegt op zichzelf niets over roottoegang. De NSPanel Pro gebruikt [modelspecifieke hulpprogramma’s](#per-panel-notes).
:::

<a id="stop-unwanted-updates"></a>

## Ongewenste updates tegenhouden

Lees de [richtlijnen over firmwarebeveiliging en mogelijkheden](/nl/hardware/firmware/#firmware-updates-and-capabilities) om te beslissen of je een update van de fabrikant wilt uitstellen. Een back-up alleen is geen bewijs dat je naar een oudere versie kunt teruggaan of de toegang kunt herstellen. Als je automatische updates op een **WF1589T** wilt onderbreken, schakel je de updater als volgt uit. Met `pm enable` schakel je hem weer in.

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
De updater verschilt per paneel. De **WF1589T** gebruikt `com.elclcd.otaupdater`. De **TPA10** heeft geen aparte updater, dus let op updates die Tuya uitrolt. Zie [Opmerkingen per paneel](#per-panel-notes).
:::

<a id="if-you-ever-need-to-restore"></a>

## Als je ooit moet herstellen

Bij herstel schrijf je naar het paneel. Daarvoor heb je een **USB-kabel naar een computer** en het programma `rkdeveloptool` nodig. Breng een laptop naar het paneel. Soms moet je het paneel van de muur halen om bij de USB-poort te komen. Onder [rkdeveloptool installeren](#setting-up-rkdeveloptool) staat hoe je het programma eenmalig instelt. Controleer het paneelmodel, de back-up en of Android nog opstart en netwerk-ADB werkt.

1. **Welk paneel heb je?** Gebruik voor een NSPanel Pro 86P of 120P de [modelspecifieke hulpprogramma’s](#per-panel-notes). `rkdeveloptool` is voor die modellen niet de juiste route. Ga verder voor een TPA10 of WF1589T.
2. **Heb je een geverifieerde back-up?** De grootte van elk bestand moet zijn vergeleken met `blockdev --getsize64`. Zo niet, stop dan. Kun je Android nog starten en het paneel via ADB bereiken, maak dan eerst een back-up met de bovenstaande stappen.
3. **Start Android nog op?** Als Android opstart en je via netwerk-ADB verbinding kunt maken, gebruik je de hieronder beschreven Loader-procedure. Voer `adb reboot loader` uit, bevestig de modus `Loader` met `rkdeveloptool ld`, herstel op partitienaam met `wlx` en start opnieuw op met `rd`.
4. **Start Android niet op?** Stop dan. Voor de TPA10 en WF1589T moet nog worden geverifieerd hoe je via de hardware in de Maskrom-modus komt. Daarom bevat deze handleiding geen procedure om die modus te openen. Een apparaat dat al in Maskrom staat, verschijnt in de lijst van `rkdeveloptool ld`. Voor schrijven vanuit Maskrom heb je een geverifieerde MiniLoader voor het exacte model en geheugentype nodig. Voor geen van de hier beschreven panelen is zo’n bestand beschikbaar. Gebruik Maskrom alleen om de modus te controleren met `ld` en voer geen `db`, `wl`, `wlx`, `gpt`, `ul` of `ef` uit. Schrijven vanuit Maskrom valt buiten deze handleiding, ook als een loader op een reservepaneel is gevalideerd.

**Android start op en je kunt verbinding maken via netwerk-ADB.** Schakel via die verbinding over naar de Loader-modus en schrijf de partitie dan terug via USB.

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

Ga alleen verder als `ld` precies één apparaat toont, dat apparaat dit paneel is en de modus `Loader` is. Controleer ook de partitienaam en ga na of het image de geverifieerde back-up van die partitie van ditzelfde paneel is. Start pas opnieuw op nadat het schrijven is gelukt. Als het schrijven mislukt, laat je het paneel in de Loader-modus en probeer je het opnieuw met hetzelfde image.

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**Het paneel start niet op.** Stop hier. Voor de TPA10 en WF1589T moet nog worden geverifieerd hoe je in de Maskrom-modus komt. Staat een paneel al in Maskrom, dan verschijnt het in de lijst van `rkdeveloptool ld`. Voor schrijven vanuit Maskrom heb je eerst een geldige MiniLoader voor het exacte model en geheugentype nodig. Voor deze panelen moet zo’n bestand nog worden gevonden en bij herstel worden getest.

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
Het ruwe bestand `idb_head.img` uit de back-up kan geen Rockchip MiniLoader vervangen. Hernoem het niet naar `loader.bin` en geef het niet door aan `rkdeveloptool db`. Zolang er geen loader is uitgelezen of verkregen, op echtheid gecontroleerd en bewezen op een reservepaneel, beschrijft deze handleiding alleen herstel via de Loader-modus die je softwarematig opent.
:::

<a id="reference"></a>

## Naslag

Hieronder vind je achtergrondinformatie en naslag. Je hebt dit niet nodig om een back-up te maken.

<a id="setting-up-rkdeveloptool"></a>

### rkdeveloptool installeren

Dit programma heb je alleen nodig voor [herstel](#if-you-ever-need-to-restore). `rkdeveloptool` is het opensourcealternatief voor de oude Rockchip-programma’s die alleen op Windows werken. Het communiceert via [libusb](https://libusb.info) over USB met het paneel. Je kunt daarvoor je bestaande laptop gebruiken.

| Je computer        | Ondersteuning                                                 | Werkwijze                                                                                                                                                                            |
| ------------------ | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| macOS              | Ja                                                            | Voer `brew install automake autoconf libusb` uit en bouw het programma met de opdrachten hieronder.                                                                                  |
| Windows            | Ja, via [WSL2](https://learn.microsoft.com/windows/wsl/about) | Installeer [`usbipd-win`](https://github.com/dorssel/usbipd-win). Geef het USB-apparaat door aan Linux met `usbipd bind` en `usbipd attach --wsl` en bouw het programma binnen WSL2. |
| Linux              | Ja, rechtstreeks                                              | Bouw het programma met de opdrachten hieronder. De udev-regel `99-rk-rockusb.rules` geeft toegang tot USB.                                                                           |
| Windows zonder WSL | Alleen met verouderde software                                | Het oude grafische programma `RKDevTool.exe` heeft een speciaal stuurprogramma nodig. Gebruik bij voorkeur WSL2.                                                                     |

Bouw het programma op elk platform met dezelfde opdrachten.

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

<a id="docker-on-a-linux-host"></a>

#### Docker op een Linux-host

Op een Linux-host kun je het programma ook in een container uitvoeren zonder het lokaal te bouwen.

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

Docker Desktop op macOS en Windows kan niet bij USB omdat het in een virtuele machine draait. Gebruik deze containerroute daarom alleen op Linux.

:::note
Met een werkende netwerkverbinding via ADB op TCP-poort 5555 kun je een paneel met roottoegang back-uppen en overschakelen naar de Loader-modus zonder USB. Voor de stappen met `rkdeveloptool` heb je bij het paneel een USB-kabel en een laptop nodig.
:::

<a id="rkdeveloptool-commands"></a>

### Opdrachten voor rkdeveloptool

De ingebouwde help beschrijft de volgende opdrachten. Voer `rkdeveloptool -h` uit om je eigen versie te controleren.

| Opdracht                           | Doel                                                                                                                               |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `ld`                               | Toon aangesloten apparaten en per apparaat of het in de modus `Loader` of `Maskrom` staat.                                         |
| `rfi` / `rid` / `rcb`              | Lees de informatie, identificatie en capaciteit van het flashgeheugen.                                                             |
| `ppt`                              | Toon de partitietabel met de namen, het beginadres in [LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) en de grootte. |
| `rl <BeginSec> <SectorLen> <File>` | **Lees** een LBA-bereik uit naar een bestand op de computer voor een back-up.                                                      |
| `wl <BeginSec> <File>`             | Schrijf een bestand op een onbewerkt LBA-adres. Dit is voor gevorderd gebruik.                                                     |
| `wlx <PartitionName> <File>`       | **Schrijf** een bestand naar een partitie op naam. Dit is de veiligere herstelmethode.                                             |
| `db <Loader>`                      | Laad een loader op een apparaat in de **Maskrom**-modus.                                                                           |
| `ul <Loader>`                      | Werk de loader in het flashgeheugen bij.                                                                                           |
| `gpt <table>`                      | Schrijf een [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table)-partitietabel.                                               |
| `ef`                               | Wis het flashgeheugen.                                                                                                             |
| `rd [subcode]`                     | Reset het apparaat om het opnieuw op te starten.                                                                                   |

<a id="why-these-panels-need-special-steps"></a>

### Waarom deze panelen aparte stappen nodig hebben

De TPA10 en WF1589T gebruiken [Rockchip](https://en.wikipedia.org/wiki/Rockchip)-SoC’s (rk3566 en rk3576) en starten op vanaf [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC). Dat geldt niet voor elk ondersteund paneel. De gebruikelijke Android-instructies voor herstel werken op deze twee modellen niet.

- **Ze hebben geen knoppen.** Instructies waarbij je Volume omlaag en de aan-uitknop ingedrukt moet houden voor [fastboot](https://en.wikipedia.org/wiki/Fastboot) of de herstelmodus, zijn daardoor niet toepasbaar.
- **Rockchip gebruikt een eigen USB-protocol**, _rockusb_, met twee [flashmodi](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools):
  - **Loader** open je softwarematig met `adb reboot loader`, zonder knoppen. Voor normaal herstel gebruik je deze modus.
  - **Maskrom** is een noodmodus in het ROM van de chip die zelfs met een gewiste bootloader werkt. Bij het starten is het RAM nog niet ingesteld. Voor toegang tot de partities is daarom een geldige modelspecifieke MiniLoader vereist. De ruwe eerste bytes van het eMMC-geheugen zijn daarvoor ongeschikt. Deze handleiding geeft geen procedure om vanuit Maskrom te schrijven.

De modi in de praktijk:

- **Android draait.** Met roottoegang en werkende netwerk-ADB maak je alleen-lezen back-ups van partities zonder van modus te wisselen. Via dezelfde verbinding schakel je met `adb reboot loader` over naar de Loader-modus.
- **Loader-modus.** `rkdeveloptool ld` meldt `Loader`. Met `wlx` herstel je één partitie op naam en met `rkdeveloptool rd` keer je terug naar Android.
- **Maskrom-modus.** Deze modus open je alleen via de hardware. Het gaatje van de TPA10 is slechts een mogelijke ingang en het testpunt van de WF1589T is nog niet gevonden. `ld` meldt alleen de modus en schrijft niets. Voor schrijftoegang moet eerst een geverifieerde modelspecifieke MiniLoader zijn geladen. Gebruik hier geen `db`, `wl`, `wlx`, `gpt`, `ul` of `ef`.

**Herstellen volgens deze handleiding kan alleen via Loader.** Voor de beschreven softwarematige toegang moet Android kunnen opstarten en moet netwerk-ADB werken. Maak een back-up terwijl het paneel nog draait en je er toegang toe hebt. Voor herstel via Maskrom ontbreekt nog een geverifieerd loaderbestand.

<a id="per-panel-notes"></a>

### Opmerkingen per paneel

De partitietabellen zijn uit draaiende exemplaren uitgelezen.

**Tuya TPA10** (rk3566, Android 11, 7,28 GB eMMC `mmcblk2`). Roottoegang via `su 0`. USB-C-poort. Partities: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`. Als ADB niet beschikbaar is, houd je de **fysieke knop rechtsonder** ingedrukt terwijl je **alleen USB-C-voeding** aansluit en het paneel van de wandplaat houdt. Zo kom je in de Rockchip Loader-modus voor `rkdeveloptool`. Een USB-poort die te weinig stroom levert kan het paneel met een leeg scherm in Maskrom laten belanden. Vertrouw niet op het verzonken gaatje. Houd je de **fysieke knop rechtsonder** ingedrukt terwijl het paneel via de **wandplaat** wordt gevoed, dan start Android Recovery. Van daaruit ga je met `adb reboot fastboot` naar fastboot. Wis nooit `vendor_storage`, waar `tuya.uuid`, `tuya.key`, `tuya.fwkey` en `tuya.cmiit` staan. Flash nooit sets van `boot`, `dtbo` en `vbmeta` van verschillende TPA10-hardwarerevisies door elkaar, bijvoorbeeld M2E en M3.

**Smatek S9E** (rk3566, Android 11). Netwerk-ADB op TCP-poort 5555 wordt bij het opstarten ingeschakeld op zowel `S9_Android_1.0.2` als `S9_Android_1.1.0`. Probeer daarom `adb connect <ip>:5555` voordat je via USB probeert te herstellen. U-Boot van `1.0.2` behoudt de hersteltrigger `smatekrepair`/`user_reboot_count` na vijf onderbroken starts. **U-Boot van `1.1.0` verwijdert `smatekrepair`.** Op `1.1.0` schrijft `/system/bin/storage_detection.sh` de optie `--wipe_data` naar `/cache/recovery/command` en start het paneel opnieuw op in herstelmodus als er minder dan 100 MB vrij blijft op `/data` en het opstarten na 180 s niet is voltooid. Houd dus voldoende opslagruimte vrij. Koppel de netvoeding los voordat je USB-OTG aansluit. Wis nooit `vendor_storage` (bevat de relaisstatus `ralaysave`), `security`, `trust` of `baseparameter`.

**Shelly Wall Display V2** (`Jenna` X2i, `Cally` X1i, `Blake` XL, `Maverick`, `Dayna`; Rockchip PX30/RK3326-S/RK3566, Android 11). Shelly publiceert geen officiële volledige Rockchip-herstelimages. U-Boot van de X2i/V2 heeft geen `smatekrepair`-hersteltrigger na vijf stroomcycli. **Leesval bij 32 MiB in de loader:** de X2i (`Jenna`) geeft via USB in Rockchip Loader-modus vanaf absolute LBA `65536` (`32.0 MiB`) voor elke sector stilzwijgend `0xCC`-opvulling terug, terwijl de exitcode 0 is. Daardoor wordt `boot` (op LBA `51200`) na 7 MiB afgekapt en raken kopieën van `recovery`, `super`, `stback` en `userdata` beschadigd. Controleer altijd de kenmerkende bytes en de structuur. Schrijf `security` of `trust` nooit van het ene exemplaar naar het andere.

**Electron WF1589T** (rk3576, Android 14, 58,24 GB eMMC `mmcblk1`). Roottoegang via `su 0`. Updater `com.elclcd.otaupdater`. Het testpunt voor Maskrom is nog niet gevonden. Partities: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) en **Gen2 86** (RK3326-S, Android 11). Gebruik voor deze modellen seaky’s bestaande hulpprogramma’s [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) en [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk) in plaats van `rkdeveloptool`. Het tweede programma kan ook firmware herstellen. Hieronder staan de belangrijkste punten uit het firmwareonderzoek en seaky’s issuethreads.

- **Wis nooit identiteits- of kalibratiepartities.** Houd `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` en Rockchip `vendor_storage` (`/dev/vendor_storage`) intact. In `vendor_storage` bevat slot **7** de licentietekenreeks (items 4 en 5 zijn de twee MAC-adressen), slot **8** de product-ID (`SN-RKPX30-NSP-01`), slot **11** de bewaarde relaisstatus bij inschakelen op Gen 2 en slot **15** de `smatekrepair`-teller voor vijf starts. Als je die opslag wist, start het paneel op met een Chinees fabrieksscherm met een QR-code. Maak nooit partitie-images via de standaarduitvoer van `adb shell dd`. De PTY zet `\n` om in `\r\n` en beschadigt de images. Schrijf altijd met `dd` naar een bestand en haal het op met `adb pull`. Flash nooit Gen 1 EFR32MG21-`.gbl`-bestanden naar een Gen 2 EFR32MG24-radio. ([roottool-issue 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **OTA-updates via het lokale netwerk met `uncrypt` terwijl het paneel aan de muur hangt.** Omdat `/data` niet versleuteld is, kan een paneel met roottoegang fabrieks-OTA-ZIP’s zonder USB installeren via netwerk-ADB. Voer `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map` uit, schrijf `--update_package=@/cache/recovery/block.map` naar `/cache/recovery/command` en voer `reboot recovery` uit. Daarbij blijven `/data`, ADB en Panel Assistant behouden bij upgrades van `3.x` naar `4.0.12` en vervolgens `4.9.x`. Zie de [firmwaregids voor NSPanel Pro](/nl/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440).
- **Herstellen vanaf het QR-scherm zonder opnieuw te flashen.** Installeer via adb een launcher, verbind het paneel met wifi, open de eWeLink-paneelapp opnieuw en tik een paar keer op **Activate**. De licentie wordt online opnieuw toegekend en het paneel herstelt. ([roottool-issue 9](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9))
- **Vijf keer uit- en aanzetten** (telkens uitschakelen bij het Sonoff-opstartlogo) zet het paneel terug naar de fabrieksinstellingen met de firmware op de _herstelpartitie_. Vaak is dat de versie waarmee het paneel is geleverd. Een paneel met bijvoorbeeld 2.3 keert terug naar 1.7, omdat OTA-updates niet naar de herstelpartitie worden geschreven. ([roottool-issues 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) en [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Teruggaan naar een oudere versie kan niet** door een beperking van Android-OTA. **Ontwikkelaarsmodus en roottoegang zijn permanent** en blijven behouden na een fabrieksreset. Panelen met roottoegang die bij eWeLink zijn geregistreerd, verliezen ook blijvend enkele cloudfuncties. ([roottool-issue 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Tekenen van een defect eMMC-geheugen.** Het paneel blijft opnieuw opstarten met een achtergrondverlichting die aan- en uitgaat, terwijl de herstelmodus niet reageert. Een andere aanwijzing is een verificatiefout bij het flashen van een bestand waarvan bekend is dat het goed is. Beide kunnen op een defect eMMC-geheugen wijzen, of op een verwijderd systeemcertificaat. Herstel lukt meestal niet. ([roottool-issues 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) en [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12))
- Bij rechtstreeks opnieuw flashen worden **RKDumper en Rockchip AndroidTool** via USB in Maskrom-modus gebruikt. De PX30 heeft een aanpassing aan het USB-stuurprogramma nodig. In de herstelmodus herkent adb het paneel als `product/model/device = px30_evb`, weergegeven als `rockchipplatform … recovery`. ([roottool-issue 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [tools-issue 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
- **Herstellus op een NSPanel Pro 86 PW.** Een eigenaar meldde dat het paneel na vermoedelijk een automatische update in een lus bleef hangen. Toen het paneel via USB in `adb devices -l` verscheen als `recovery`, kwam het volgens de eigenaar uit de lus na `adb reboot sideload` gevolgd door `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Het is onduidelijk of de herstelmodus de APK heeft geïnstalleerd. ([Herstelverslag van de eigenaar](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356))
- **Gebruik firmware voor het exacte model.** Een eigenaar meldde dat een update voor de 120P door de verificatie kwam op een NSPanel Pro die vermoedelijk een 86P was. De herstelmodus draaide de update tijdens de installatie terug. Seaky waarschuwt ook dat een Sonoff-update op een andere T6E-variant kan mislukken of die variant onopstartbaar kan maken. ([Terugdraaien van een 120P-update](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048), [Discussie over T6E-firmware](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

<a id="safety-notes"></a>

### Veiligheidsaanwijzingen

- Herstel op **partitienaam** (`wlx`) om fouten bij het handmatig berekenen van sectorposities te voorkomen. Controleer de exacte partitienaam, het image en het paneelmodel voordat je schrijft.
- Vermijd het rechtstreeks schrijven van de hele schijf (`wl` op sector 0). Daarbij speelt een afwijking van `0x2000` sectoren in rockusb. Gebruik `wlx` en `rl` per partitie.
- Schrijf `uboot`, `trust`, een loader of een partitietabel alleen met een geverifieerde back-up, een op echtheid gecontroleerde modelspecifieke MiniLoader en een herstelplan dat al op een reservepaneel is bewezen.
- Oefen het herstel zo mogelijk op een reservepaneel voordat je het uitvoert op een paneel dat aan de muur hangt.

<a id="open-gaps"></a>

### Wat nog moet worden uitgezocht

Hierbij is hulp welkom:

- De **toegang tot Maskrom** per paneel bevestigen. Ga na of het gaatje bij de TPA10 voor resetten of Maskrom is en waar het testpunt van de WF1589T zit.
- Documenteren hoe je het **loaderbestand** per paneel verkrijgt of uitleest. Dat is vereist voor herstel via Maskrom.
- De herstelstappen valideren met één volledige **test op een reservepaneel dat niet meer opstart** dat daarna wordt hersteld.
