---
title: Firmware mentése és visszaállítása
description: A rootolt Tuya TPA10 vagy Electron WF1589T összes partíciójának hálózati mentése a userdata kivételével és egy partíció visszaállítása az rkdeveloptool eszközzel.
sidebar:
  label: Firmware mentése és visszaállítása
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Készíts mentést a rootolt **Tuya TPA10** vagy **Electron WF1589T** panelről a hálózaton át, USB-kábel nélkül. Más panelen ne használd ezeket a parancsokat.

Ez az oldal más panelekhez nem ismerteti a teljes mentés lépéseit. A [Megjegyzések panelenként](#per-panel-notes) szakaszban megtalálod, mit tudunk az NSPanel Pro, a Smatek S9E és a Shelly panelekről. Ha a panel elakadt, először próbáld ki az [Elakadt panel helyreállítása](/hu/hardware/guides/rescue-a-stuck-panel/) lépéseit.

<a id="back-up-now"></a>

## Mentés most

A mentésből kimarad a `userdata` partíció, amely az alkalmazásaidat, beállításaidat és fájljaidat tartalmazza.

1. [Telepítsd az adb-t, és csatlakozz a panelhez](/hu/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) a hálózaton át, az 5555-ös TCP-porton. A firmware vagy a panel **ADB kikapcsolva tartása** beállítása ezt megakadályozhatja.
2. Futtasd az `adb shell su 0 id` parancsot. Ha az eredményben szerepel a `uid=0` érték, van rootjogosultságod. Ha nem szerepel, nézd meg a [TPA10](/hu/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) vagy a [WF1589T](/hu/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access) oldalát.
3. Ellenőrizd, hogy a `userdata` kivételével a legnagyobb partíció mentéséhez is van-e elég szabad hely a panelen.
4. Az első sorba írd be a panel címét. Ezután Linuxon vagy macOS-en futtasd a szkriptet `bash` alatt (Macen előbb írd be, hogy `bash`). Windowson még nem tesztelték.

   ```bash
   IP=192.168.1.50         # replace with your panel's IP address
   DIR="backup-$(date +%Y%m%d-%H%M%S)"   # a new folder each run; earlier backups are never touched
   mkdir "$DIR" && cd "$DIR" || exit 1
   adb -s "$IP:5555" shell 'su 0 sh -c "for f in /dev/block/by-name/*; do echo \$(basename \$f) \$(readlink -f \$f); done"' > partitions.txt \
     || { echo "could not list partitions; stop"; exit 1; }
   # userdata holds /sdcard itself, so it cannot be copied this way
   tr -d '\r' < partitions.txt | grep -v '^userdata ' > inventory.txt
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
   echo "all $(wc -l < inventory.txt | tr -d ' ') partitions except userdata backed up and size-checked in $DIR"
   ```

5. Várd meg az `all` szóval kezdődő utolsó sort. Enélkül a mentés nem teljes.
6. Őrizd meg a mappát biztonságos helyen.

Ha a szkript leáll, olvasd el az utolsó üzenetét. Sikertelen másolás után egy `.img` fájl maradhat a panel `/sdcard` könyvtárában. Miután elhárítottad a hibát, töröld a fájlt.

<a id="stop-unwanted-updates"></a>

## Nem kívánt frissítések leállítása

A frissítések szüneteltetésével a biztonsági javítások is kimaradnak. [Mérlegeld ezek fontosságát és azt, milyen hozzáférést veszíthetsz el](/hu/hardware/firmware/#firmware-updates-and-capabilities). A mentés önmagában nem igazolja, hogy régebbi verzióra válthatsz vagy visszaszerezheted a hozzáférést.

A **WF1589T** frissítéseinek szüneteltetéséhez először [telepítsd az adb-t, és csatlakozz a panelhez](/hu/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb). Ezután kapcsold ki a frissítőalkalmazást az alábbi paranccsal.

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

Ha új terminálablakot használsz, állítsd be ismét az `IP` értékét. A visszakapcsoláshoz futtasd az alábbi parancsot.

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

A **TPA10** frissítései a `com.smartos.xinch.hardware` és a `com.smartos.xinch.setting` csomagon keresztül érkeznek. Ezek a panel más funkcióit is vezérlik, köztük a fizikai gombokat. Mindkettőt hagyd bekapcsolva, kivéve, ha az adb megbízhatóan működik, és [más módon is ki tudod váltani a gombokat](/hu/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). Ellenkező esetben kizárhatod magad a panelről.

A `4.0.12` verziót futtató **NSPanel Pro 86P vagy 120P** panelen válaszd a **Beállítások → Névjegy → Firmware-frissítések letiltása** menüpontot.

Ez a webhely nem ismerteti a frissítések szüneteltetésének lépéseit az NSPanel Pro Gen2 86, a Smatek S9E és a Shelly Wall Display esetében.

<a id="if-you-ever-need-to-restore"></a>

## Ha vissza kell állítanod a mentést

Ezek a lépések kizárólag a TPA10 és a WF1589T panelhez használhatók. Szükséged lesz egy laptopra és egy USB-kábelre.

:::danger
A visszaállítás kísérleti eljárás. Tartalék panelen még senki sem igazolta a teljes helyreállítást. Ha teheted, először tartalék panelen próbáld ki. Soha ne írj `uboot` vagy `trust` partíciót, betöltőt vagy partíciós táblát, még a saját mentésedből sem.
:::

1. Ellenőrizd, hogy van-e teljes mentésed ugyanerről a panelről. Ha nincs mentésed, [készíts egyet](#back-up-now), ha az Android még elindul. Ha nincs mentésed, és az Android sem indul el, állj meg.
2. [Készítsd elő az rkdeveloptool eszközt](#setting-up-rkdeveloptool) a laptopon.
3. Kapcsold a panelt Loader módba az alábbiak szerint.
   - **Az Android elindul, és a hálózati ADB működik:** futtasd az alábbi parancsot. Új terminálablakban előbb állítsd be az `IP` értékét a panel címére.

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **A TPA10 nem indul el, vagy a hálózati ADB nem működik:** vedd le a panelt a fali hátlapról. Tartsd lenyomva a **jobb alsó fizikai gombot**, miközben **csak az USB-C-tápot** csatlakoztatod. Ne nyomd meg a kis nyílásba süllyesztett gombot. Ha az USB-port túl kevés áramot ad, a panel ehelyett üres képernyővel Maskrom módba kerülhet.
   - **A WF1589T nem indul el, vagy a hálózati ADB nem működik:** itt állj meg. Az útmutató lépéseivel ilyenkor nem tudod Loader módba kapcsolni a panelt.

4. Csatlakoztasd a panelt USB-n a laptophoz, majd ellenőrizd az üzemmódot az alábbi paranccsal.

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   Csak akkor folytasd, ha a parancs kizárólag ezt a panelt sorolja fel, `Loader` módban. Ha `Maskrom` jelenik meg, ne futtasd a `db`, `wl`, `wlx`, `gpt`, `ul` vagy `ef` parancsot. Ebben a módban az íráshoz betöltőfájl kell. Ezekhez a panelekhez még nem találtak és nem teszteltek ilyen fájlt.

5. Olvasd el a paneledre vonatkozó [megjegyzéseket](#per-panel-notes). Ellenőrizd a partíció nevét és azt, hogy a lemezkép valóban ennek a panelnek a szóban forgó partíciójáról készült-e.

   Az alábbi példa a mentés mappájában futtatva a `boot` partíciót állítja vissza.

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   Ha az írás sikertelen, ne indítsd újra a panelt. Mindig név szerint írj a partícióra a `wlx` paranccsal. Ne használd a `wl` parancsot a teljes lemez írására, mert az adatok rossz helyre kerülhetnek.

<a id="reference"></a>

## Háttéranyag

<a id="setting-up-rkdeveloptool"></a>

### Az rkdeveloptool előkészítése

1. Készítsd elő a számítógépedet az alábbiak szerint.
   - **macOS:** futtasd a `brew install automake autoconf pkgconf libusb` parancsot.
   - **Linux (Debian vagy Ubuntu):** futtasd a `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev` parancsot.
   - **Windows:** telepítsd a [WSL2](https://learn.microsoft.com/windows/wsl/about) és az [`usbipd-win`](https://github.com/dorssel/usbipd-win) eszközt. Az `usbipd bind`, majd az `usbipd attach --wsl` paranccsal add át a panel USB-kapcsolatát a Linuxnak. A WSL2-ben futtasd a fenti Linux-parancsot.
2. Fordítsd le az eszközt az alábbi parancsokkal.

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

<a id="per-panel-notes"></a>

### Megjegyzések panelenként

**Tuya TPA10** (rk3566, Android 11, 7,28 GB eMMC `mmcblk2`)

- Az Android helyreállítási módjának elindításához tartsd lenyomva a **jobb alsó fizikai gombot**, miközben a panelt a **fali hátlapról** helyezed áram alá.
- Soha ne töröld a `vendor_storage` tartalmát. Ebben található a `tuya.uuid`, a `tuya.key`, a `tuya.fwkey` és a `tuya.cmiit`.
- Soha ne keverd a különböző hardververziókhoz, például az M2E és az M3 változathoz tartozó `boot`, `dtbo` és `vbmeta` lemezképeket.

**Electron WF1589T** (rk3576, Android 14, 58,24 GB eMMC `mmcblk1`)

- A Maskrom tesztpontját még nem azonosították.

**Smatek S9E** (rk3566, Android 11)

- Mielőtt USB-vel próbálkoznál, futtasd az `adb connect <ip>:5555` parancsot. A `S9_Android_1.0.2` és a `S9_Android_1.1.0` verzióban is be van kapcsolva a hálózati ADB indításkor.
- Az `1.0.2` verzióban öt megszakított indítás után elindul a helyreállítás. Az `1.1.0` verzióból ezt eltávolították.
- Az `1.1.0` verzióban hagyj több mint 100 MB szabad helyet a `/data` partíción. Ha ennél kevesebb a szabad hely, és az indítás 180 másodpercen belül nem fejeződik be, a panel törli a `/data` tartalmát.
- Az USB csatlakoztatása előtt válaszd le a hálózati tápot.
- Soha ne töröld a `vendor_storage`, `security`, `trust` vagy `baseparameter` tartalmát. A `vendor_storage` tárolja a relé mentett állapotát.

**Shelly Wall Display V2** (X2i, X1i, XL, U1 és D1, Android 11)

- A Shelly nem ad ki teljes helyreállító rendszerképeket, és az X2i modellen öt ki- és bekapcsolás után sem indul el a helyreállítás.
- Ne hagyatkozz az X2i panelről Loader módban, USB-n keresztül kiolvasott mentésre. Az első 32 MiB után minden adat helyett kitöltőbájtokat kapsz, hibaüzenet nélkül.
- Soha ne írd át a `security` vagy `trust` partíciót másik panelről származó adatokkal.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) és **Gen2 86** (RK3326-S, Android 11)

Ne használd az `rkdeveloptool` eszközt. Ha az 86P vagy 120P panelen még elindul az Android, seaky [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) alkalmazásával telepítheted a hivatalos Sonoff-frissítéseket. A mentés visszaállításához és a Gen2 86 modellhez nincs dokumentálva az alkalmazás használata.

- **Frissítés hálózaton át:** rootolt panelen kövesd [A panel firmware-ének írása](/hu/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440) útmutatót. Az eljárást 120P panelen a `4.4.0` verzióig tesztelték. Az újabb kiadásokat először egyetlen olyan panelen próbáld ki, amelyet helyre tudsz állítani.
- **A pontos modellhez való firmware-t használd.** Egy tulajdonosnál a 120P frissítése átment az ellenőrzésen egy feltehetően 86P modellű panelen, majd [a rendszer visszavonta a frissítést](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048). Seaky arra figyelmeztet, hogy a Sonoff-frissítés telepítése meghiúsulhat, vagy egy [másik T6E változat](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643) a frissítés után nem tud elindulni.
- **A 3.5.0 vagy újabb verzióról ne válts vissza 3.0.0-nál régebbi verzióra.** Seaky [figyelmeztet, hogy ezt soha ne tedd](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514). Ne számíts arra, hogy a panel elutasítja a régebbi csomagot.
- **Soha ne töröld** az `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` vagy `vendor_storage` tartalmát. Ezek azonosítási és kalibrációs adatokat tárolnak. A `vendor_storage` törlése után a panel [a kínai nyelvű gyári QR-kódos képernyőn marad](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Soha ne írj első generációs EFR32MG21 `.gbl` fájlt** második generációs EFR32MG24 rádióra.
- **Partíció másolása:** a `dd` paranccsal írj egy fájlba a panelen, majd használd az `adb pull` parancsot. Ha a `dd` kimenetét közvetlenül az `adb shell` parancson keresztül továbbítod, a lemezkép megsérül.
- **A fejlesztői mód és a rootjogosultság végleg megmarad**, még a gyári beállítások visszaállítása után is. Az eWeLinkben regisztrált rootolt panelek [egyes felhőfunkciókat is végleg elveszítenek](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **A panel elakadt a QR-kódos képernyőn:** telepíts egy indítóalkalmazást adb-n keresztül, és csatlakozz a Wi-Fihez. Nyisd meg újra az eWeLink panelalkalmazást, és [koppints néhányszor az **Aktiválás** gombra](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9).
- **Ha a Sonoff logó megjelenésekor ötször kikapcsolod a panelt, visszaállnak a gyári beállítások.** A panel visszatér a helyreállítási firmware-hez, amely gyakran a gyárilag telepített verzió. ([1.](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) és [8.](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) roottool-hibajegy)
- **Helyreállítási ciklus egy 86 PW panelen:** egy tulajdonos USB-n keresztül futtatta az `adb reboot sideload`, majd az `adb sideload nspanel-pro-tools-2.1.0-release.apk` parancsot. [Beszámolója szerint a panel így kikerült a ciklusból](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356). Nem egyértelmű, hogy a helyreállítás telepítette-e az alkalmazást.
- **A frissítés nem megy át az ellenőrzésen:** ellenőrizd a szabad helyet, és azt, hogy a megfelelő fájl hiánytalanul átmásolódott-e. Ha a helyes fájl ellenőrzése továbbra is sikertelen, az ok [törölt rendszertanúsítvány vagy hibásodó tároló](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12) lehet.
- **A panel folyamatosan újraindul, a háttérvilágítás felvillan, majd kialszik, és a helyreállítási mód nem reagál:** valószínűleg meghibásodott a tároló. Ilyenkor a panel [általában nem állítható helyre](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8).
- **Nyers újraírás:** az RKDumper és a Rockchip AndroidTool eszközzel, USB-n keresztül, Maskrom módban történik. A PX30 esetében másik USB-illesztőprogramra kell váltani. ([2. roottool-hibajegy](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [87. tools-hibajegy](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
