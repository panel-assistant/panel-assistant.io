---
title: Firmware mentése és visszaállítása
description: A rootolt Rockchip falipanel összes partíciójának mentése hálózaton át, és egy partíció visszaállítása Loader módban az rkdeveloptool eszközzel.
sidebar:
  label: Firmware mentése és visszaállítása
  order: 3
---

A Tuya TPA10 és az Electron WF1589T nem támogatja a helyreállításhoz szokásos androidos hangerő- és bekapcsológomb-kombinációt. Ezért az olyan útmutatók, amelyek a hangerőcsökkentő és a bekapcsológomb nyomva tartásával kezdődnek, itt nem alkalmazhatók. Ezek a panelek a Rockchip Loader protokollját használják. Ha a panel képernyője elsötétült, lefagyott egy alkalmazás vagy a panel újraindítási ciklusba került, a partíciókkal végzett műveletek előtt próbáld ki az [Elakadt panel helyreállítása](/hu/hardware/guides/rescue-a-stuck-panel/) lépéseit.

A mentés csak olvassa a partíciókat, de sok helyet igényelhet. Hálózaton fut, módváltás nélkül, root hozzáféréssel. Minden lemezképet ideiglenesen a panel megosztott tárhelyére tesz ([Mentés most](#back-up-now)). Mielőtt belekezdesz, ellenőrizd, hogy a panelen van-e elég szabad hely a legnagyobb partíció lemezképéhez. A visszaállítás összetettebb, USB-kábel és laptop kell hozzá, és kísérleti marad, amíg a teljes helyreállítást tartalék eszközön nem igazolták.

Loader módban a szokásos eljárás a nyílt forrású, több rendszeren működő `rkdeveloptool` eszközt használja. A régi gyártói eszközök (`RKDevTool` és `AndroidTool`) csak Windows alatt futó grafikus programok. Az `rkdeveloptool` Linuxon, macOS-en, illetve Windows alatt WSL2-n keresztül fut. A Sonoff NSPanel Pro külön, modellspecifikus eszközöket használ. Ezeket a [Megjegyzések panelenként](#per-panel-notes) szakasz ismerteti.

:::note
Az alábbi parancsok kizárólag a [Megjegyzések panelenként](#per-panel-notes) szakaszban rögzített, rootolt TPA10 és WF1589T készülékek partíciókiosztására vonatkoznak. Ne használd őket root nélküli ZHICAI SMT1019 vagy ZX-SMT156 készüléken, Shelly Wall Display panelen vagy olyan Generic profilú készüléken, amelynek a hardverét nem térképezték fel. A visszaállítás lépéseit még nem próbálták ki működésképtelenné tett eszközön. A Maskrom helyreállítást nem ismertetjük, mert nincs igazolt, modellspecifikus betöltőfájl.
:::

<a id="back-up-now"></a>

## Mentés most

Olvasd ki az összes partíciót közvetlenül a futó panelről, a hálózaton át. Ezek a parancsok nem írnak partíciót és nem változtatják meg az indítási módot. Kezdés előtt ellenőrizd a root hozzáférést a dokumentált `su 0` útvonalon, és győződj meg arról, hogy az [adb](https://developer.android.com/tools/adb) a TCP 5555-ös porton eléri a panel címét. A firmware vagy a panel <span lang="en">**Keep ADB off**</span> (az 1.1-es fejlesztői panelalkalmazásban **ADB kikapcsolva tartása**) beállítása kikapcsolva tarthatja a hálózati ADB-t. Ha ezek a feltételek teljesülnek, a mentéshez nem kell USB.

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

Őrizd meg a mappát biztonságos helyen. Ezután mentsd az eMMC első 8 MiB-ját is, hogy további adatod legyen az indítási terület kiosztásáról. A flashmemória nyers eleje **nem Rockchip MiniLoader-fájl**, és nem adható át az `rkdeveloptool db` parancsnak.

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
**Mit mentettél el?** Minden névvel ellátott partíciót, egyenként ellenőrizve a `blockdev --getsize64` által megadott mérethez képest. A mentésben benne van a rendszerbetöltő (`uboot`, `trust`, `security`), a rendszer (`boot`, `recovery`, `super` és a többi partíció) és a saját adataid (`userdata`, amely nagyon nagy is lehet). A szkript minden futásnál új, dátummal ellátott mappába ír, a korábbi mentéseket nem módosítja. Elutasítja a hiányos partíciólistát és azt a listát, amelyben egy bejegyzés nem oldható fel. Az első olyan partíciónál megáll, amelyet nem tud kiolvasni, átmásolni vagy méret szerint ellenőrizni. Egy lemezkép csak egyező méret esetén kapja meg a végleges nevét. Sikertelen mentésnél az adott partíció panelen lévő példánya megmarad. Miután elhárítottad a hibát, töröld azt az `/sdcard` könyvtárból. A mentés csak akkor teljes, ha a szkript kiírja az utolsó sorát. Ezekhez a parancsokhoz a TPA10 vagy WF1589T igazolt `su 0` útvonala kell. A SoC-családból önmagában nem következik a root hozzáférés. Az NSPanel Pro [modellspecifikus eszközöket](#per-panel-notes) használ.
:::

<a id="stop-unwanted-updates"></a>

## Nem kívánt frissítések leállítása

A gyártói frissítés elhalasztásáról a [firmware biztonságára és képességeire vonatkozó útmutató](/hu/hardware/firmware/#firmware-updates-and-capabilities) alapján dönts. A mentés önmagában nem igazolja, hogy régebbi verzióra válthatsz vagy visszaszerezheted a hozzáférést. Ha úgy döntesz, hogy szünetelteted az automatikus frissítéseket a **WF1589T** panelen, az alábbi parancs letiltja a frissítőjét. A `pm enable` újra engedélyezi.

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
A frissítőalkalmazás panelenként eltér. A **WF1589T** a `com.elclcd.otaupdater` csomagot használja. A **TPA10** külön frissítőalkalmazás nélkül működik, ezért figyeld a Tuya által küldött frissítéseket. Lásd a [Megjegyzések panelenként](#per-panel-notes) szakaszt.
:::

<a id="if-you-ever-need-to-restore"></a>

## Ha vissza kell állítanod a mentést

A visszaállítás ír a panelre. Ehhez **USB-kábellel csatlakoztatott számítógép** és `rkdeveloptool` kell. Vigyél laptopot a panelhez. Lehet, hogy le kell venned a falról, hogy hozzáférj az USB-portjához. Az egyszeri előkészítést [Az rkdeveloptool előkészítése](#setting-up-rkdeveloptool) szakasz írja le. Ellenőrizd a panel modelljét, a mentést, és azt, hogy elindul-e még az Android működő hálózati ADB-kapcsolattal.

1. **Melyik panelről van szó?** NSPanel Pro 86P vagy 120P esetén használd a [modellspecifikus eszközöket](#per-panel-notes). Az `rkdeveloptool` ezeken nem használható ehhez az eljáráshoz. TPA10 vagy WF1589T esetén folytasd.
2. **Van ellenőrzött mentésed**, amelyben minden fájl méretét összevetetted a `blockdev --getsize64` eredményével? Ha nincs, állj meg, és előbb készíts egyet a fenti, partíciókat csak olvasó mentési lépésekkel.
3. **Elindul még az Android?** Ha igen, és elérhető a hálózati ADB, használd az alábbi támogatott Loader eljárást. Add ki az `adb reboot loader` parancsot, ellenőrizd a `Loader` módot az `rkdeveloptool ld` paranccsal, állítsd vissza a partíciót név szerint a `wlx` paranccsal, majd indítsd újra a panelt az `rd` paranccsal.
4. **Ha az Android nem indul el**, állj meg. A Maskrom mód hardveres elérése a TPA10 és a WF1589T panelen nem igazolt, ezért az útmutató nem ad belépési eljárást. A már Maskrom módban lévő eszközt látja az `rkdeveloptool ld`, de az íráshoz igazolt, az adott modellhez és memóriához való MiniLoader kell. Ilyen nincs az itt leírt panelekhez. Maskrom módban csak a módot ellenőrizd az `ld` paranccsal. Ne futtasd a `db`, `wl`, `wlx`, `gpt`, `ul` vagy `ef` parancsot. Ez az útmutató akkor sem ír le Maskrom módból indított írást, ha a betöltőt tartalék eszközön már igazolták.

**Az Android elindul és a hálózati ADB elérhető.** Válts Loader módba ezen a kapcsolaton, majd írd vissza a partíciót USB-n keresztül.

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

Csak akkor folytasd, ha az `ld` pontosan egy eszközt sorol fel, mégpedig ezt a panelt, és a módja `Loader`. Ellenőrizd a partíció nevét is, és azt, hogy a lemezkép ennek a panelnek erről a partíciójáról készült, ellenőrzött mentés. Csak ezután írd vissza és indítsd újra a panelt.

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**A panel nem indul el.** Állj meg. Nem igazolt, hogyan lehet a TPA10 vagy a WF1589T panelt Maskrom módba kapcsolni. Ha egy panel már Maskrom módban van, az `rkdeveloptool ld` felsorolja. Maskrom módból az íráshoz azonban előbb érvényes, az adott modellhez és memóriához való MiniLoader kell. Ilyen fájlt ezekhez a panelekhez még nem szereztek be és nem próbáltak ki visszaállítás során.

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
A mentésből származó nyers `idb_head.img` nem helyettesíti a Rockchip MiniLoadert. Ne nevezd át `loader.bin` névre, és ne add át az `rkdeveloptool db` parancsnak. Amíg nincs kinyert vagy beszerzett, hitelesített és tartalék eszközön igazolt betöltő, csak a fenti, szoftveresen indított Loader módú visszaállításhoz van leírás.
:::

<a id="reference"></a>

## Háttéranyag

Az alábbiak háttérismeretek és referenciaadatok. A mentéshez nincs rájuk szükség.

<a id="setting-up-rkdeveloptool"></a>

### Az rkdeveloptool előkészítése

Csak a [visszaállításhoz](#if-you-ever-need-to-restore) kell. Az `rkdeveloptool` a régi, csak Windows alatt futó Rockchip-eszközök nyílt forrású megfelelője. A [libusb](https://libusb.info) segítségével USB-n kommunikál a panellel, így a meglévő laptopodon is futtathatod.

| A számítógép rendszere | Működik?                                                          | Előkészítés                                                                                                                                                                                                                |
| ---------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS                  | Igen                                                              | `brew install automake autoconf libusb`, majd fordítsd le az alábbiak szerint                                                                                                                                              |
| Windows                | Igen, [WSL2](https://learn.microsoft.com/windows/wsl/about) alatt | Telepítsd az [`usbipd-win`](https://github.com/dorssel/usbipd-win) eszközt, majd az `usbipd bind` és az `usbipd attach --wsl` paranccsal add át az USB-eszközt a Linuxnak. Ezután fordítsd le WSL2-ben az alábbiak szerint |
| Linux                  | Igen, natívan                                                     | Fordítsd le az alábbiak szerint. A `99-rk-rockusb.rules` udev-szabály biztosítja az USB-hozzáférést                                                                                                                        |
| Natív Windows          | Csak a régi megoldással                                           | A régi `RKDevTool.exe` grafikus felület és külön illesztőprogram szükséges. Használd inkább a WSL2-t                                                                                                                       |

Minden platformon ugyanazokkal a parancsokkal fordítható le.

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

<a id="docker-on-a-linux-host"></a>

#### Docker Linux-gazdagépen

Linux-gazdagépen konténerből is futtathatod, így nem kell helyben lefordítanod.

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

A Docker Desktop macOS-en és Windowson virtuális gépben fut, és nem fér hozzá az USB-eszközhöz. A konténeres megoldás ezért csak Linuxon működik.

:::note
Működő hálózati ADB-kapcsolattal a TCP 5555-ös porton rootolt panelről USB nélkül készíthetsz mentést, és USB nélkül válthatsz Loader módba. Az `rkdeveloptool` lépéseihez USB és a panelnél lévő laptop szükséges.
:::

<a id="rkdeveloptool-commands"></a>

### Az rkdeveloptool parancsai

Az alábbiak az eszköz súgójából származnak. A saját példányodat az `rkdeveloptool -h` paranccsal ellenőrizheted.

| Parancs                            | Rendeltetés                                                                                                                            |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `ld`                               | Felsorolja a csatlakoztatott eszközöket, és jelzi, hogy `Loader` vagy `Maskrom` módban vannak                                          |
| `rfi` / `rid` / `rcb`              | Kiolvassa a flashmemória adatait, azonosítóját és kapacitását                                                                          |
| `ppt`                              | Kiírja a partíciós táblát a nevekkel, a kezdő [LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) értékekkel és a méretekkel |
| `rl <BeginSec> <SectorLen> <File>` | LBA-tartományt **olvas** fájlba a gazdagépen készült mentéshez                                                                         |
| `wl <BeginSec> <File>`             | Fájlt ír nyers LBA-címre (haladó művelet)                                                                                              |
| `wlx <PartitionName> <File>`       | Fájlt **ír** név szerint megadott partícióra (a visszaállítás biztonságosabb módja)                                                    |
| `db <Loader>`                      | Betöltőt tölt a **Maskrom** módban lévő eszközre                                                                                       |
| `ul <Loader>`                      | Frissíti a flashmemóriában lévő betöltőt                                                                                               |
| `gpt <table>`                      | [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table) partíciós táblát ír                                                          |
| `ef`                               | Törli a flashmemóriát                                                                                                                  |
| `rd [subcode]`                     | Újraindítja az eszközt                                                                                                                 |

<a id="why-these-panels-need-special-steps"></a>

### Miért igényelnek ezek a panelek külön eljárást?

A TPA10 és a WF1589T [Rockchip](https://en.wikipedia.org/wiki/Rockchip) rendszerchipet használ (rk3566, illetve rk3576), és [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC) tárolóról indul. Ez nem minden támogatott panelre igaz. Ezen a két modellen a szokásos androidos tanácsok a következők miatt nem működnek.

- **Nincsenek gombok.** Nem alkalmazható az az útmutató, amely szerint a [fastboot](https://en.wikipedia.org/wiki/Fastboot) vagy a helyreállítás eléréséhez nyomva kell tartani a hangerőcsökkentő és a bekapcsológombot.
- **A Rockchip külön USB-protokollt használ.** A _rockusb_ protokollnak két [firmware-írási módja](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools) van.
  - **Loader.** Szoftveresen, az `adb reboot loader` paranccsal érhető el, gombok nélkül. A szokásos visszaállítás ezt a módot használja.
  - **Maskrom.** A chip ROM-jában lévő mentőmód, amely törölt rendszerbetöltővel is fut. Induláskor a RAM nincs előkészítve, ezért a partíciók eléréséhez érvényes, modellspecifikus MiniLoader kell. Az eMMC nyers eleje nem tölti be ezt a szerepet, és az útmutató nem ad írási eljárást Maskrom módhoz.

A módok kapcsolata a következő.

- **Futó Android.** Root hozzáféréssel és működő hálózati ADB-kapcsolattal módváltás nélkül mentheted a partíciókat, csak olvasással. Ugyanezen a kapcsolaton az `adb reboot loader` paranccsal válthatsz Loader módba.
- **Loader mód.** Az `rkdeveloptool ld` eredménye `Loader`. A `wlx` egyetlen, név szerint megadott partíciót állít vissza. Az `rkdeveloptool rd` visszatér az Androidhoz.
- **Maskrom mód.** Csak hardveresen érhető el. A TPA10 apró nyílása csupán lehetséges belépési pont, a WF1589T tesztpontját pedig még nem azonosították. Az `ld` jelzi a módot, és nem ír a tárolóra. Minden íráshoz (`db`, `wl`, `wlx`, `gpt`, `ul`, `ef`) igazolt, modellspecifikus MiniLoader kell. Ilyet még nem szereztek be, ezért itt nincs hozzá eljárás.

**Az útmutató csak Loader módból ismerteti a visszaállítást.** A dokumentált szoftveres belépéshez el kell indulnia az Androidnak, és működnie kell a hálózati ADB-kapcsolatnak. Készíts mentést, amíg a panel fut és még hozzáférsz. A Maskrom helyreállításhoz továbbra sincs igazolt betöltőfájl.

<a id="per-panel-notes"></a>

### Megjegyzések panelenként

A partíciós táblákat működő eszközökről olvasták ki.

**Tuya TPA10** (rk3566, Android 11, 7,28 GB eMMC, `mmcblk2`). A root hozzáféréshez `su 0` használható. USB-C-port. Partíciók: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`. Ha az ADB nem érhető el, vedd le a panelt a fali hátlapról, és **csak az USB-C-táp csatlakoztatása** közben tartsd lenyomva a **jobb alsó fizikai gombot**. Így a panel a `rkdeveloptool` eszközhöz szükséges Rockchip Loader módba lép. Ha az USB-port túl kevés áramot ad, a panel üres képernyővel Maskrom módba kerülhet. Ne hagyatkozz a süllyesztett tűnyílásra. Ha a **fali hátlapról** kap tápot, és eközben lenyomva tartod a **jobb alsó fizikai gombot**, az Android helyreállítási módja indul el. Innen az `adb reboot fastboot` parancs visz fastboot módba. Soha ne töröld a `vendor_storage` tartalmát (ebben található a `tuya.uuid`, a `tuya.key`, a `tuya.fwkey` és a `tuya.cmiit`), és ne írj eltérő TPA10 hardverrevíziók (például M2E és M3) között egymáshoz nem illő `boot`, `dtbo` és `vbmeta` készleteket.

**Smatek S9E** (rk3566, Android 11). A `S9_Android_1.0.2` és a `S9_Android_1.1.0` egyaránt engedélyezi a hálózati ADB-t az 5555-ös TCP-porton indításkor. Mielőtt USB-s helyreállítással próbálkoznál, teszteld az `adb connect <ip>:5555` parancsot. Az `1.0.2` U-Boot verziójában a `smatekrepair`/`user_reboot_count` öt megszakított indítás után elindítja a helyreállítást; az **`1.1.0` U-Boot verziójából eltávolították a `smatekrepair` mechanizmust**. Az `1.1.0` verzióban, ha a `/data` szabad helye 100 MB alatt marad és az indítás 180 másodpercen belül nem fejeződik be, a `/system/bin/storage_detection.sh` a `--wipe_data` paramétert írja a `/cache/recovery/command` fájlba, majd újraindítja a panelt helyreállítási módban. Hagyj elég szabad tárhelyet. Az USB-OTG csatlakoztatása előtt válaszd le a hálózati tápot. Soha ne töröld a `vendor_storage` (a `ralaysave` reléállapotot tárolja), `security`, `trust` vagy `baseparameter` tartalmát.

**Shelly Wall Display V2** (`Jenna` X2i, `Cally` X1i, `Blake` XL, `Maverick`, `Dayna`; Rockchip PX30/RK3326-S/RK3566, Android 11). A Shelly nem ad ki hivatalos, teljes Rockchip helyreállító rendszerképeket, és az X2i/V2 U-Boot verziója nem tartalmazza az öt ki- és bekapcsolás után induló `smatekrepair` helyreállítást. **A Loader 32 MiB-os visszaolvasási hibája:** Rockchip Loader módban USB-n át az X2i (`Jenna`) a `65536` abszolút LBA-tól (`32.0 MiB`) kezdve minden szektorra `0xCC` kitöltést ad vissza, miközben 0 kilépési kódot jelez. A `boot` (LBA `51200`) így 7 MiB után csonkolódik, a `recovery`, `super`, `stback` és `userdata` mentése pedig sérül. Mindig ellenőrizd a formátumazonosító bájtokat és a szerkezetet. A `security` és `trust` partíciókat soha ne írd át másik készülékről.

**Electron WF1589T** (rk3576, Android 14, 58,24 GB eMMC, `mmcblk1`). A root hozzáféréshez `su 0` használható. Frissítőalkalmazás: `com.elclcd.otaupdater`. A Maskrom tesztpontját még nem azonosították. Partíciók: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) és **Gen2 86** (RK3326-S, Android 11). Az `rkdeveloptool` helyett használd seaky bevált eszközeit, az [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) és a firmware visszaállítására is alkalmas [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk) alkalmazást. A fontosabb tudnivalók a firmware vizsgálatából és seaky hibajegyeiből származnak:

- **Soha ne töröld az azonosítási vagy kalibrációs partíciókat:** őrizd meg az `STSN`, `keypart`, `smatek`, `security`, `trust` és `misc` partíciókat, valamint a Rockchip `vendor_storage`-ot (`/dev/vendor_storage`). A `vendor_storage` **7.** tárolóhelye a licenckarakterláncot tartalmazza (a 4. és 5. elem a két MAC-cím), a **8.** a termékazonosítót (`SN-RKPX30-NSP-01`), a **11.** a Gen 2 relé bekapcsoláskori állapotának megőrzésére szolgál, a **15.** pedig az öt indítást számláló `smatekrepair` számlálót tartalmazza. Törlés után a panel a kínai nyelvű gyári QR-kódos képernyővel indul. Partíciók mentéséhez soha ne használd az `adb shell dd` szabványos kimenetét, mert a PTY az `\n` sorvéget `\r\n`-re alakíthatja, ezzel megsértve a rendszerképet. A `dd` mindig fájlba írjon, majd az `adb pull` paranccsal töltsd le a fájlt. Az első generációs EFR32MG21 `.gbl` fájljait soha ne írd a második generációs EFR32MG24 rádióra. ([roottool, 1. hibajegy](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **OTA-frissítés `uncrypt` segítségével, a falra szerelt panelen, csak helyi hálózaton:** mivel a `/data` nincs titkosítva, a rootjogú panelek USB nélkül, hálózati ADB-n át is telepíthetnek gyári OTA ZIP-et. Futtasd az `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map` parancsot, írd a `--update_package=@/cache/recovery/block.map` sort a `/cache/recovery/command` fájlba, majd futtasd a `reboot recovery` parancsot. A `3.x` → `4.0.12` → `4.9.x` frissítés során megmarad a `/data`, az ADB és a Panel Assistant. Lásd az [NSPanel Pro firmware-útmutatóját](/hu/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440).
- **Helyreállítás a QR-kódos képernyőről újraírás nélkül.** Telepíts egy indítóalkalmazást adb-n keresztül, csatlakozz a Wi-Fihez, nyisd meg újra az eWeLink panelalkalmazást, és koppints néhányszor az <span lang="en">**Activate**</span> (Aktiválás) gombra. A licenc újból beáll az interneten keresztül, és a panel helyreáll. ([9. roottool hibajegy](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9))
- **Öt ki- és bekapcsolás.** Ha a Sonoff indítólogónál ötször lekapcsolod a tápot, a panel gyári visszaállítást végez a _helyreállítási partíción_ lévő firmware-rel. Ez gyakran a gyárilag telepített verzió. Egy 2.3-as eszköz például az 1.7-re tér vissza, mert a hálózaton érkező frissítések nem íródnak a helyreállítási partícióra. ([1.](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) és [8. roottool hibajegy](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Nincs visszalépés korábbi verzióra** az Android OTA-korlátozása miatt. **A fejlesztői mód és a root hozzáférés tartós**, a gyári visszaállítás után is megmaradnak. Az eWeLinkben regisztrált rootolt eszközök egyes felhőfunkciókat is végleg elveszítenek. ([1. roottool hibajegy](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **A hibás eMMC jelei.** A panel újra és újra indul, közben a háttérvilágítás felvillan, majd kialszik, és a helyreállítás nem reagál. Másik jel, ha egy ismerten jó fájl írásakor hibát jelez az ellenőrzés. Mindkettő hibás eMMC-re vagy törölt rendszertanúsítványra utalhat, és többnyire nem javítható. ([8.](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) és [12. roottool hibajegy](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12))
- A nyers újraírás az **RKDumper és a Rockchip AndroidTool** eszközzel, USB-n keresztül, Maskrom módban történik. A PX30 USB-illesztőprogramjának módosítása szükséges. Helyreállítási módban az adb a panelt `product/model/device = px30_evb` azonosítóval ismeri fel, a megjelenített állapot `rockchipplatform … recovery`. ([2. roottool hibajegy](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [87. tools hibajegy](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
- **Helyreállítási ciklus egy NSPanel Pro 86 PW panelen.** Egy tulajdonos arról számolt be, hogy egy látszólag automatikus frissítés után a panel helyreállítási ciklusba került. USB-n, az `adb devices -l` listájában `recovery` állapotúnak látszott. Beszámolója szerint az `adb reboot sideload`, majd az `adb sideload nspanel-pro-tools-2.1.0-release.apk` futtatása után a panel kikerült a ciklusból. Nem egyértelmű, hogy a helyreállítás telepítette-e az APK-t. ([A tulajdonos helyreállítási beszámolója](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356))
- **A pontos modellhez való firmware-t használd.** Egy tulajdonos szerint a 120P frissítése átment az ellenőrzésen a feltehetően 86P modellű NSPanel Pro készülékén. A helyreállítás telepítés közben visszagörgette a frissítést. Seaky arra is figyelmeztet, hogy egy másik T6E változaton a Sonoff-frissítés telepítése meghiúsulhat, vagy a panel utána nem tud elindulni. ([Beszámoló a 120P-frissítés visszagörgetéséről](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048), [T6E firmware-beszélgetés](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

<a id="safety-notes"></a>

### Biztonsági megjegyzések

- A kézzel megadott eltolás hibáinak elkerüléséhez a partíció **neve** szerint állíts vissza (`wlx`). Írás előtt ellenőrizd a pontos partíciónevet, a lemezképet és a panel modelljét.
- Kerüld a teljes lemez nyers írását (`wl` a 0. szektornál). A rockusb ilyenkor `0x2000` szektornyi eltolással dolgozik. Használd a partíciónkénti `wlx` és `rl` parancsot.
- Ne írj `uboot` vagy `trust` partíciót, betöltőt vagy partíciós táblát, amíg nincs ellenőrzött mentésed, hitelesített, modellspecifikus MiniLoadered és tartalék eszközön igazolt visszaállítási terved.
- Ha teheted, gyakorold a visszaállítást tartalék eszközön, mielőtt falra szerelt panelen elvégzed.

<a id="open-gaps"></a>

### Nyitott kérdések

Az alábbiakhoz várunk segítséget.

- A **Maskrom módba lépés** igazolása panelenként. Ki kell deríteni, hogy a TPA10 kis nyílása újraindítja-e a készüléket, vagy Maskrom módba kapcsolja, és hol van a WF1589T tesztpontja.
- Annak dokumentálása, hogyan szerezhető be vagy nyerhető ki a **betöltőfájl** az egyes panelekhez. Ez a Maskrom mentőeljárás előfeltétele.
- A visszaállítás lépéseinek igazolása egy tartalék eszköz működésképtelenné tételétől a teljes **helyreállításig** tartó próbával.
