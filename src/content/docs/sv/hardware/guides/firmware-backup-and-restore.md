---
title: Säkerhetskopiera och återställ fast programvara
description: Säkerhetskopiera alla partitioner på en rootad Rockchip-väggpanel över nätverket och återställ en partition i Loader-läge med rkdeveloptool.
sidebar:
  label: Säkerhetskopiering och återställning
  order: 3
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

Tuya TPA10 och Electron WF1589T saknar den vanliga kombinationen av volymknapp och strömknapp för återställning i Android. Vanliga guider som börjar med att hålla ned volymsänkning och ström gäller därför inte. Panelerna använder i stället Rockchips Loader-protokoll. Om panelen har fastnat på en svart skärm, i en låst app eller i en omstartsslinga, prova först [Få igång en panel som har fastnat](/sv/hardware/guides/rescue-a-stuck-panel/) innan du arbetar med partitionerna.

När du säkerhetskopierar läses partitionerna utan att ändras, men kopian kan bli stor. Kopieringen går över nätverket utan lägesbyte, kräver root och mellanlagrar varje avbildning på panelens delade lagring. Se [Säkerhetskopiera nu](#back-up-now). Kontrollera att panelen har tillräckligt med ledigt utrymme för sin största partition innan du börjar. Återställning kräver fler steg, en USB-kabel och en bärbar dator. Metoden är fortfarande experimentell tills hela återställningen har bevisats på en reservenhet.

Den vanliga vägen i Loader-läge använder `rkdeveloptool`, ett verktyg med öppen källkod för flera plattformar. De äldre tillverkarverktygen `RKDevTool` och `AndroidTool` har grafiska gränssnitt som bara körs i Windows. `rkdeveloptool` körs på Linux och macOS samt i Windows via WSL2. Sonoff NSPanel Pro använder andra verktyg för respektive modell. Se [Information per panel](#per-panel-notes).

:::note
Kommandona nedan gäller enbart de rootade TPA10- och WF1589T-konfigurationer som beskrivs under [Information per panel](#per-panel-notes). Använd dem inte på en ZHICAI SMT1019 eller ZX-SMT156 utan root, på en Shelly Wall Display eller med en Generic-profil vars hårdvara inte har kartlagts. Återställningsstegen har inte testats efter att en enhet gjorts obrukbar. Återställning med Maskrom dokumenteras inte eftersom en verifierad, modellspecifik loader-fil saknas.
:::

<a id="back-up-now"></a>

## Säkerhetskopiera nu

Läs alla partitioner direkt från den körande panelen över nätverket. Kommandona skriver inte till partitionerna och ändrar inte startläget. Verifiera först root-åtkomst via den dokumenterade vägen `su 0` och kontrollera att du kan ansluta till panelens adress med [adb](https://developer.android.com/tools/adb) på TCP-port 5555. Den fasta programvaran eller panelens inställning <span lang="en">**Keep ADB off**</span> (håll ADB avstängt) kan göra att ADB över nätverket förblir avstängt. När förutsättningarna är uppfyllda behövs ingen USB-anslutning för kopieringen.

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

Förvara mappen på en säker plats. Spara sedan de första 8 MiB av eMMC som ytterligare underlag för startlayouten. Den här råa avbildningen av början av flashminnet är **inte** en Rockchip MiniLoader-fil och får inte användas med `rkdeveloptool db`:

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
**Det här har du just sparat.** Alla namngivna partitioner, med storleken på varje avbildning jämförd med vad `blockdev --getsize64` rapporterar: starthanteraren (`uboot`, `trust`, `security`), systemet (`boot`, `recovery`, `super` och resten) och dina data (`userdata`, som kan vara mycket stor). Varje körning skriver till en ny daterad mapp och ändrar aldrig en tidigare kopia. Skriptet avvisar en ofullständig lista eller en lista där en partition inte pekar på en blockenhet. Det stannar vid den första partition det inte kan läsa, kopiera eller kontrollera storleken på. En avbildning får sitt slutliga namn först när storleken stämmer. Panelens kopia lämnas kvar för en partition där steget misslyckades. Ta bort den från `/sdcard` när du har åtgärdat felet. En säkerhetskopia är fullständig först när skriptet skriver ut sin sista rad. Kommandona kräver den verifierade `su 0`-vägen på TPA10 eller WF1589T. En gemensam SoC-familj innebär inte att root är tillgängligt. NSPanel Pro använder [verktyg för respektive modell](#per-panel-notes).
:::

<a id="stop-unwanted-updates"></a>

## Stoppa oönskade uppdateringar

Använd [vägledningen om fast programvara, säkerhet och funktioner](/sv/hardware/firmware/#firmware-updates-and-capabilities) (på engelska) för att avgöra om en uppdatering från tillverkaren ska skjutas upp. En säkerhetskopia räcker inte för att visa att du kan gå tillbaka till en äldre version eller återfå åtkomst. Om du väljer att pausa automatiska uppdateringar på en **WF1589T** inaktiverar följande kommando uppdateringsappen. `pm enable` aktiverar den igen:

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
Uppdateringsappen skiljer sig mellan paneler. **WF1589T** använder `com.elclcd.otaupdater`. **TPA10** har ingen separat uppdateringsapp, så håll utkik efter uppdateringar från Tuya. Se [Information per panel](#per-panel-notes).
:::

<a id="if-you-ever-need-to-restore"></a>

## Om du behöver återställa

En återställning skriver till panelen och kräver därför en **USB-kabel till en dator** och programmet `rkdeveloptool`. Ta med en bärbar dator till panelen. Du kan behöva ta ned panelen från väggen för att komma åt USB-porten. Se [Installera rkdeveloptool](#setting-up-rkdeveloptool) för engångsinstallationen. Kontrollera panelmodellen, säkerhetskopian och om Android fortfarande startar med fungerande ADB över nätverket.

1. **Vilken panel gäller det?** Använd [verktygen för respektive modell](#per-panel-notes) för NSPanel Pro 86P eller 120P. `rkdeveloptool` är inte rätt väg för dem. Fortsätt om du har en TPA10 eller WF1589T.
2. **Har du en verifierad säkerhetskopia** där storleken på varje fil har jämförts med `blockdev --getsize64`? Om inte, avbryt och ta en först. Följ stegen ovan för att kopiera utan att skriva till partitionerna.
3. **Startar Android fortfarande?** Om det gör det och du kan ansluta med ADB över nätverket använder du den väg via Loader-läge som stöds nedan: `adb reboot loader`, bekräfta `Loader` med `rkdeveloptool ld`, återställ efter partitionsnamn med `wlx` och starta sedan om med `rd`.
4. **Om Android inte startar**, avbryt. Det har inte verifierats hur TPA10 eller WF1589T sätts i Maskrom via hårdvaran, så guiden innehåller inga sådana steg. En enhet som redan är i Maskrom visas med `rkdeveloptool ld`, men skrivning från Maskrom kräver en verifierad MiniLoader som är specifik för modellen och minnet. Ingen av de paneler som dokumenteras här har en sådan. Använd Maskrom enbart för observation: kör `ld` för att bekräfta läget och kör inte `db`, `wl`, `wlx`, `gpt`, `ul` eller `ef`. Skrivning från Maskrom omfattas inte av guiden, även om en loader har verifierats på en reservenhet.

**Android startar och du kan ansluta med ADB över nätverket.** Byt till Loader-läge via den anslutningen och skriv sedan tillbaka partitionen via USB.

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

Fortsätt bara om `ld` listar exakt en enhet och den enheten är den här panelen i `Loader`-läge. Bekräfta också partitionsnamnet och att avbildningen är panelens egen verifierade säkerhetskopia av just den partitionen. Först därefter skriver du den och startar om:

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**Panelen startar inte.** Avbryt här. Det är inte verifierat hur en TPA10 eller WF1589T sätts i Maskrom. Om panelen redan är i Maskrom listar `rkdeveloptool ld` den. Innan något skrivs från Maskrom behövs en giltig MiniLoader för exakt den modellen och minnet. För de här panelerna har en sådan fil ännu inte hittats och provats vid återställning:

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
Den råa avbildningen `idb_head.img` från säkerhetskopieringen ersätter inte en Rockchip MiniLoader. Döp inte om den till `loader.bin` och använd den inte med `rkdeveloptool db`. Tills en loader har extraherats eller hämtats, verifierats som äkta och provats på en reservenhet är bara återställning via den programstyrda vägen till Loader-läge ovan dokumenterad.
:::

<a id="reference"></a>

## Referens

Här följer bakgrundsinformation och uppslagsmaterial. Det behövs inte för att ta en säkerhetskopia.

<a id="setting-up-rkdeveloptool"></a>

### Installera rkdeveloptool

Behövs bara för [återställning](#if-you-ever-need-to-restore). `rkdeveloptool` är den öppna ersättaren för Rockchips äldre verktyg som bara körs i Windows. Det kommunicerar med panelen via USB med [libusb](https://libusb.info) och kan köras på den bärbara dator du redan har.

| Din dator       | Fungerar det?                                                 | Så gör du                                                                                                                                                                                                      |
| --------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS           | Ja                                                            | Kör `brew install automake autoconf libusb` och bygg sedan enligt stegen nedan.                                                                                                                                |
| Windows         | Ja, via [WSL2](https://learn.microsoft.com/windows/wsl/about) | Installera [`usbipd-win`](https://github.com/dorssel/usbipd-win). Kör sedan `usbipd bind` och `usbipd attach --wsl` för att lämna över USB-enheten till Linux och bygg sedan enligt stegen nedan inifrån WSL2. |
| Linux           | Ja, direkt                                                    | Bygg enligt stegen nedan. Udev-regeln `99-rk-rockusb.rules` ger USB-åtkomst.                                                                                                                                   |
| Windows, direkt | Bara äldre verktyg                                            | Det äldre grafiska gränssnittet `RKDevTool.exe` och en särskild drivrutin. Undvik det och använd WSL2.                                                                                                         |

Bygg med samma kommandon på alla plattformar:

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

<a id="docker-on-a-linux-host"></a>

#### Docker på en Linux-värd

På en Linux-värd kan du köra verktyget i en container i stället för att bygga det direkt på värden:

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

Docker Desktop på macOS och Windows kommer inte åt USB eftersom det körs i en virtuell maskin. Vägen via en container fungerar därför bara under Linux.

:::note
Med fungerande ADB över nätverket på TCP-port 5555 kan du säkerhetskopiera en rootad panel och byta till Loader-läge utan USB. Stegen med `rkdeveloptool` kräver USB och en bärbar dator vid panelen.
:::

<a id="rkdeveloptool-commands"></a>

### Kommandon i rkdeveloptool

Från verktygets egen hjälputskrift. Kör `rkdeveloptool -h` för att kontrollera ditt bygge:

| Kommando                           | Syfte                                                                                                                  |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `ld`                               | Lista anslutna enheter och visa om varje enhet är i läget `Loader` eller `Maskrom`.                                    |
| `rfi` / `rid` / `rcb`              | Läs flashinformation, flash-ID respektive kapacitet.                                                                   |
| `ppt`                              | Skriv ut partitionstabellen med namn, start-[LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) och storlek. |
| `rl <BeginSec> <SectorLen> <File>` | **Läs** ett LBA-intervall till en fil för säkerhetskopiering på värddatorn.                                            |
| `wl <BeginSec> <File>`             | Skriv en fil på en rå LBA-adress. Avancerad användning.                                                                |
| `wlx <PartitionName> <File>`       | **Skriv** en fil till en namngiven partition. Det säkrare valet vid återställning.                                     |
| `db <Loader>`                      | Läs in en loader på en enhet i **Maskrom**.                                                                            |
| `ul <Loader>`                      | Uppgradera loadern i flashminnet.                                                                                      |
| `gpt <table>`                      | Skriv en [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table)-partitionstabell.                                   |
| `ef`                               | Radera flashminnet.                                                                                                    |
| `rd [subcode]`                     | Återställ enheten genom att starta om den.                                                                             |

<a id="why-these-panels-need-special-steps"></a>

### Varför panelerna kräver särskilda steg

TPA10 och WF1589T använder SoC:er från [Rockchip](https://en.wikipedia.org/wiki/Rockchip) (rk3566 och rk3576) som startar från [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC). Det gäller inte alla paneler som stöds. På de här två modellerna fungerar inte de vanliga Android-råden:

- **Knapparna saknas.** Råd om att hålla ned volymsänkning och ström för [fastboot](https://en.wikipedia.org/wiki/Fastboot) eller återställning kan inte tillämpas.
- **Rockchip använder ett annat protokoll än fastboot.** Det egna USB-protokollet _rockusb_ har två [lägen för skrivning till flashminnet](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools):
  - **Loader** aktiveras i programvara med `adb reboot loader` utan några knappar. Det används vid vanlig återställning.
  - **Maskrom** är ett räddningsläge i kretsens ROM som fungerar även med raderad starthanterare. RAM har inte initierats vid start, så en giltig MiniLoader för den aktuella modellen krävs innan partitionerna går att komma åt. Den råa avbildningen av början av eMMC är inte en sådan loader. Guiden innehåller ingen procedur för skrivning från Maskrom.

Så hänger lägena ihop:

- **Android körs.** Med root och fungerande ADB över nätverket kan du läsa och kopiera partitionerna utan att byta läge. Via den anslutningen flyttar `adb reboot loader` panelen till Loader-läge.
- **Loader-läge.** `rkdeveloptool ld` visar `Loader`. `wlx` återställer en namngiven partition och `rkdeveloptool rd` går tillbaka till Android.
- **Maskrom-läge.** Nås enbart via hårdvaran. Det lilla hålet på TPA10 är bara en möjlig ingång. Testpunkten på WF1589T har inte hittats. `ld` visar läget utan att skriva något. Alla skrivningar (`db`, `wl`, `wlx`, `gpt`, `ul`, `ef`) behöver en verifierad MiniLoader för den aktuella modellen. En sådan har inte hittats, så skrivning dokumenteras inte här.

**Loader är det enda läget som guiden kan återställa från.** Den dokumenterade vägen dit via programvara kräver att Android startar och att ADB fungerar över nätverket. Ta en säkerhetskopia medan panelen körs och du fortfarande har åtkomst. För återställning via Maskrom saknas fortfarande en verifierad loader-fil.

<a id="per-panel-notes"></a>

### Information per panel

Partitionstabellerna lästes från körande enheter.

**Tuya TPA10** (rk3566, Android 11, 7,28 GB eMMC `mmcblk2`). Root med `su 0`. USB-C-port. Partitionerna är `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`. Om ADB inte är tillgängligt håller du in **den fysiska knappen längst ned till höger** samtidigt som du ansluter **enbart ström via USB-C**, med panelen lossad från väggplattan. Då öppnas Rockchip Loader-läget för `rkdeveloptool`. En USB-port som ger för lite ström kan ge Maskrom-läge med svart skärm. Förlita dig inte på det försänkta hålet. Håll in **den fysiska knappen längst ned till höger** när panelen får ström från **väggplattan** för att öppna Android Recovery (kör sedan `adb reboot fastboot` för att komma till fastboot). Radera aldrig `vendor_storage`, som lagrar `tuya.uuid`, `tuya.key`, `tuya.fwkey` och `tuya.cmiit`. Skriv aldrig en uppsättning av `boot`, `dtbo` och `vbmeta` som inte passar TPA10-hårdvarurevisionen, till exempel en M2E-uppsättning till M3.

**Smatek S9E** (rk3566, Android 11). Nätverks-ADB på TCP-port 5555 aktiveras vid uppstart i både `S9_Android_1.0.2` och `S9_Android_1.1.0`. Prova `adb connect <ip>:5555` före återställning via USB. U-Boot i `1.0.2` har kvar `smatekrepair`/`user_reboot_count`, som utlöser återställning efter fem avbrutna uppstarter. **U-Boot i `1.1.0` har tagit bort `smatekrepair`.** Om det lediga utrymmet på `/data` ligger kvar under 100 MB och uppstarten inte slutförs inom 180 s skriver `/system/bin/storage_detection.sh` i `1.1.0` in `--wipe_data` i `/cache/recovery/command` och startar om i återställningsläge. Se till att det finns gott om ledigt utrymme. Koppla från nätspänningen innan du ansluter USB-OTG. Radera aldrig `vendor_storage` (som lagrar relätillståndet `ralaysave`), `security`, `trust` eller `baseparameter`.

**Shelly Wall Display V2** (`Jenna` X2i, `Cally` X1i, `Blake` XL, `Maverick`, `Dayna`; Rockchip PX30/RK3326-S/RK3566, Android 11). Shelly publicerar inga officiella, fullständiga Rockchip-avbildningar för återställning. U-Boot för X2i/V2 saknar `smatekrepair`, som annars utlöser återställning efter fem strömcykler. **Återläsningen ger ogiltiga data från och med 32 MiB.** Vid USB-avläsning i Rockchip Loader-läge returnerar X2i (`Jenna`) fyllnadsvärdet `0xCC` för varje sektor från och med absolut LBA `65536` (`32,0 MiB`), utan felmeddelande och med slutkod 0. Det kapar `boot` (vid LBA `51200`) efter 7 MiB och gör avbildningarna för `recovery`, `super`, `stback` och `userdata` oanvändbara. Kontrollera alltid filsignaturerna och strukturen, även om kommandot rapporterar att det lyckades. Skriv aldrig `security` eller `trust` från en enhet till en annan.

**Electron WF1589T** (rk3576, Android 14, 58,24 GB eMMC `mmcblk1`). Root med `su 0`. Uppdateringsapp `com.elclcd.otaupdater`. Testpunkten för Maskrom har ännu inte hittats. Partitionerna är `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) och **Gen2 86** (RK3326-S, Android 11). Använd seakys etablerade verktyg i stället för `rkdeveloptool`: [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) och [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk), där det senare även innehåller återställning av fast programvara. Uppgifterna nedan bygger på granskning av den fasta programvaran och seakys ärendetrådar:

- **Radera aldrig partitioner med identitets- eller kalibreringsdata.** Lämna `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` och Rockchips `vendor_storage` (`/dev/vendor_storage`) intakta. Post **7** i `vendor_storage` innehåller licenssträngen (fält 4 och 5 i licenssträngen innehåller de två MAC-adresserna), post **8** innehåller produkt-ID:t (`SN-RKPX30-NSP-01`), post **11** sparar reläernas tillstånd vid uppstart på Gen 2 och post **15** innehåller `smatekrepair`-räknaren för fem uppstarter. Om lagringsområdet raderas startar panelen med en kinesisk QR-skärm från fabriken. Skriv aldrig ut partitionsavbildningar till standardutdata med `adb shell dd`. PTY-översättningen från `\n` till `\r\n` förstör avbildningarna. Skriv med `dd` till en fil och hämta den med `adb pull`. Installera aldrig EFR32MG21-`.gbl`-filer från Gen 1 på en EFR32MG24-radio från Gen 2. ([Ärende 1 för roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **OTA-uppdatering enbart via det lokala nätverket med `uncrypt` medan panelen sitter på väggen.** På rootade paneler är `/data` okrypterad, så det går att använda originalets OTA-zipfiler via nätverks-ADB utan USB. Kör `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map`, skriv `--update_package=@/cache/recovery/block.map` till `/cache/recovery/command` och kör `reboot recovery`. Metoden bevarar `/data`, ADB och Panel Assistant från `3.x` via `4.0.12` till `4.9.x`. Se [guiden till fast programvara för NSPanel Pro](/sv/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440).
- **Återställning från QR-skärmen utan att skriva om fast programvara:** installera en startapp via adb, anslut till Wi-Fi, öppna panelappen eWeLink igen och tryck på <span lang="en">**Activate**</span> (aktivera) några gånger. Licensen hämtas på nytt via nätet och panelen återställs. ([Ärende 9 för roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9))
- **Fem strömcykler** (stäng av strömmen vid Sonoffs startlogotyp, fem gånger) fabriksåterställer panelen till den fasta programvaran i _återställningspartitionen_, ofta den version som följde med vid leverans. En enhet med version 2.3 går till exempel tillbaka till 1.7 eftersom uppgraderingar via nätet inte skrivs till återställningspartitionen. ([Ärende 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) och [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) för roottool)
- **Ingen nedgradering** på grund av en begränsning i Androids OTA-uppdateringar. **Utvecklarläge och root är permanenta** och finns kvar efter fabriksåterställning. Rootade enheter som registreras med eWeLink förlorar dessutom vissa molnfunktioner permanent. ([Ärende 1 för roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Tecken på trasigt eMMC:** panelen startar om i en slinga där bakgrundsbelysningen tänds och sedan släcks och återställningsläget inte svarar, eller så misslyckas verifieringen när en beprövad fil skrivs till flashminnet. Båda tyder på ett eMMC-fel eller ett raderat systemcertifikat. Det går oftast inte att återställa panelen. ([Ärende 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) och [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12) för roottool)
- Omskrivning av hela avbildningen använder **RKDumper och Rockchip AndroidTool** via USB i Maskrom-läge. PX30 behöver en justering av USB-drivrutinen. I återställningsläget identifierar adb panelen som `product/model/device = px30_evb`, vilket visas som `rockchipplatform … recovery`. ([Ärende 2 för roottool](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [ärende 87 för tools](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
- **Återställningsslinga på NSPanel Pro 86 PW.** En ägare rapporterade en slinga efter vad som verkade vara en automatisk uppdatering. När panelen visades som `recovery` i `adb devices -l` via USB uppgav ägaren att slingan bröts efter `adb reboot sideload` följt av `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Det är oklart om återställningsläget installerade APK-filen. ([Ägarens återställningsrapport](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356))
- **Använd fast programvara för exakt rätt modell.** En ägare rapporterade att en 120P-uppdatering klarade verifieringen på deras NSPanel Pro, som verkar ha varit en 86P. Vid installationen återställde återställningsläget föregående version. Seaky varnar också för att en Sonoff-uppdatering kan misslyckas eller göra att en annan T6E-variant inte längre startar. ([Rapport om att 120P-uppdateringen rullades tillbaka](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048), [diskussion om fast programvara för T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

<a id="safety-notes"></a>

### Säkerhetsråd

- Återställ med partitionens **namn** (`wlx`) för att undvika att ange fel rå sektor. Bekräfta exakt partitionsnamn, avbildning och panelmodell innan du skriver.
- Undvik rå skrivning av hela disken (`wl` vid sektor 0). Rockusb har en avvikelse med en förskjutning på `0x2000` sektorer. Använd `wlx` och `rl` på enskilda partitioner.
- Skriv inte `uboot`, `trust`, en loader eller en partitionstabell utan en verifierad säkerhetskopia, en modellspecifik MiniLoader som verifierats som äkta och en återställningsplan som redan har provats på en reservenhet.
- Öva om möjligt återställning på en reservenhet innan du gör den på en panel i en vägg.

<a id="open-gaps"></a>

### Återstående frågor

Vi behöver hjälp med att:

- bekräfta **hur Maskrom nås** på varje panel, alltså om det lilla hålet på TPA10 är för återställning eller för Maskrom och var testpunkten på WF1589T finns
- dokumentera hur **loader-filen** för varje panel kan hämtas eller extraheras, eftersom den krävs för att kunna rädda panelen via Maskrom
- göra en **fullständig återställning efter att en reservenhet gjorts obrukbar**, för att verifiera stegen.
