---
title: Firmware-mentés beküldése
description: Készíts Android-firmware-mentést ADB-n keresztül, csak olvasással és az azonosítók kitakarásával, majd töltsd fel privát módon, hogy segíts egy új falipanel támogatásának hozzáadásában.
---

Ha van olyan androidos falipaneled, amelyet a Panel Assistant még nem támogat megfelelően, vagy amelynek érzékelői, reléi, gombjai, LED-jei vagy fényerőszabályzói még nincsenek hozzárendelve, megoszthatsz egy pusztán olvasással készített firmware-mentést. Ebből úgy tudunk hardverprofilt vagy illesztőprogramot készíteni, hogy a panelt nem kell átadnod.

A mentőszkript nyílt forráskódú, Apache-2.0 licenc alatt érhető el. A panelen csak olvas, kihagyja a személyes tárhelyet és az eszközspecifikus partíciókat, és csak akkor tölt fel, ha kifejezetten megadsz feltöltési kulcsot vagy URL-t. A szkript a nyilvános Android-kódtárban van, a `https://panel-assistant.io/go/dump-firmware` pedig közvetlenül a GitHubon található szkriptre irányít át. Futtatás előtt elolvashatod a [tools/dump-android-firmware.sh teljes forráskódját a GitHubon](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh). Először helyi módban is futtathatod, és magad ellenőrizheted a `.tar`-archívumot.

## Adatvédelem és a gyűjtött adatok

A szkript ADB-n keresztül kizárólag adatokat olvas a panelről. Semmit nem ír a panelre, nem telepít, nem módosít beállításokat, és nem indítja újra az eszközt.

### Gyűjtött adatok

- **Diagnosztikai adatok (`probe/`).** A rendszermag, a SoC, a sysfs, a `/dev`, valamint a beviteli eszközök, a hangrendszer és a tárhely felépítése. Ide tartozik a `pm list packages -s` (csak rendszercsomagok), a `pm list features` és a `cmd overlay list` kimenete, a `getprop`, a `/proc/cmdline` és a `/proc/cpuinfo` kitakart adatokkal, a szűrt `/sys/firmware/devicetree/base`, valamint a `dumpsys` szűretlen kimenete a következő szolgáltatásokhoz: `sensorservice`, `display`, `audio`, `media.camera`, `power`, `battery`, `input` és `webviewupdate`. A nyers `dumpsys`-kimenet (különösen a `dumpsys input` és a `dumpsys display`) a rendszer aktuális állapotát tükrözi, így tartalmazhatja az éppen fókuszban lévő alkalmazások csomag- vagy ablaknevét.
- **Firmware-könyvtárfák és partíciók (`fs/`, `raw_partitions/`).** A szkript csak olvassa a szigorú engedélyezési listán szereplő rendszerszintű firmware-könyvtárfákat (`/system`, `/vendor`, `/product`, `/system_ext`, `/odm`, `/oem`), amelyek HAL-könyvtárakat, keretrendszerfájlokat és alapvető rendszer-APK-kat tartalmaznak. Ha már van root hozzáférés (`uid=0` vagy `su`), a szkript a rendszerindítási láncnak is csak a felsorolt partícióit menti: `boot`, `init_boot`, `vendor_boot`, `dtbo`, `dtb`, `vbmeta`, `vbmeta_system`, `vbmeta_vendor`, `recovery`, `lk`, `uboot`, `tee`, `tee1`, `trust` és ezek `_a` foglalathoz tartozó változatai, továbbá a `resource` és a `logo`. A nyers `super` partíciót kizárólag a `--include-super` kapcsoló megadásakor menti. Root hozzáférés nélkül csak azt olvassa el, amihez a szokásos ADB `shell` (`uid=2000`) hozzáfér, és soha nem hívja meg az `adb root` parancsot.

### Kihagyott tárhely és kitakart adatok

- **Kihagyott tárhely és partíciók.** A firmware gyűjtésekor a szkript csak a fent felsorolt rendszerkönyvtárakat és a rendszerindítási lánc felsorolt partícióit olvassa, továbbá a `super` partíciót, ha megadod a `--include-super` kapcsolót. A tárhelyről így nem olvassa a `/data`, `/sdcard`, `/storage` és `/cache` könyvtárat, a felhasználói alkalmazások APK-it és adatait, a fiókokat, a Wi-Fi-jelszavakat, a Home Assistant hitelesítő adatait, valamint a gyártó eszközspecifikus, DRM- és kalibrációs partícióit. Ilyen például a `userdata`, `idme`, `nvram`, `nvdata`, `modemst1`/`modemst2`, `efs`, `proinfo`, `persist`, `frp`, `sec1`, `seccfg`, `vendor_storage`, `misc` és `metadata`. A fentiek szerint az aktuális `dumpsys`-kimenetben így is szerepelhet az éppen fókuszban lévő alkalmazás vagy ablak neve.
- **Kitakart azonosítók.** A sorozatszámokat (`ro.serialno`, `dsn`, `usid`, `imei`, `meid`), a MAC-címeket, valamint az IP-, átjáró- és DNS-címeket a szkript csomagolás előtt takaró jelölőkkel helyettesíti a `getprop` kimenetében és a `/proc/cmdline` állományban. A `/proc/cpuinfo` `Serial` értékét `<REDACTED>` jelölésre cseréli. A kitakart sor megmarad. Az eszközfa mentéséből kimarad minden fájl, amelynek neve illeszkedik a következő minták valamelyikére: `serial-number`, `bootargs`, `*serial*`/`*SERIAL*`, `*imei*`/`*IMEI*`, `*meid*`/`*MEID*`, `*dsn*`/`*DSN*`, `*mac*`/`*MAC*` vagy `*ethaddr*`/`*ETHADDR*`.
- **Privát átmeneti tárolás és archiválás.** A feltöltött archívumok átmeneti privát tárhelyre kerülnek, amelyhez csak a Panel Assistant fejlesztője fér hozzá. A rendszer 60 nap elteltével automatikusan törli őket erről a tárhelyről. A projekt a panel hardvertámogatásának fenntartásához megőrizheti a mentést a privát firmware-archívumában.
- **Alapértelmezés szerint csak helyi mentés készül.** A `--upload-key` vagy `--upload-url` kapcsoló nélkül a szkript csak egy helyi `.tar`-fájlt hoz létre a számítógépeden.

## 1. Kérj feltöltési kulcsot

A fájlmegosztók méretkorlátait megkerülheted közvetlen feltöltéssel. Küldj privát üzenetet a Panel Assistant fejlesztőjének a [Discordon](https://panel-assistant.io/go/discord), és írd meg a panel márkáját és típusát. Ideiglenes feltöltési kulcsot kapsz, például `PA-XXXX-XXXX`.

- Minden kulcs **7 napig** érvényes, és legfeljebb **5 feltöltési kísérletet** enged. Ha megszakad a kapcsolat, ugyanazzal a kulccsal újra megpróbálhatod.
- A szkript a feltöltési URL lekérése előtt létrehozza a helyi `.tar`-archívumot és kiszámítja annak ellenőrzőösszegét. A sikertelen ADB-kapcsolat így nem használ el feltöltési kísérletet.

## 2. Csatlakoztasd a panelt ADB-n keresztül

Ellenőrizd, hogy engedélyezve van-e az ADB-hibakeresés a panelen, és az `adb devices` listázza-e a panelt USB-n vagy hálózati ADB-n keresztül. Ha korábban még nem engedélyezted a hibakeresést, kövesd [A panel előkészítése](/hu/install/prepare-a-panel/) útmutatót.

## 3. Futtasd a mentőszkriptet

### Linux, macOS és Windows (Git Bash)

Futtasd az alábbi egysoros parancsot, és a `<KEY>` helyére írd be a Discordon kapott kulcsot.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

### Lassú kapcsolat (`--lite`)

A teljes firmware-mentés mérete a paneltől függően 500 MiB és 2 GiB között lehet. Lassú kapcsolatnál a `--lite` kapcsolóval kb. 100–250 MiB-os mentést készíthetsz. Ez a hardverdiagnosztikai adatokat, a rendszertulajdonságokat, az `etc/` és a `framework/` könyvtárat, a HAL-könyvtárakat, a WebView-t és az alapvető rendszer-APK-kat tartalmazza.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

### Ellenőrizd helyben az archívumot feltöltés előtt

Ha feltöltés előtt a saját gépeden szeretnéd átnézni az archívumot, futtasd a szkriptet feltöltési kapcsoló nélkül és a `--split-mb 0` beállítással. Ekkor a szkript egyetlen `.tar`-fájlt ír, és nem darabolja fel a nagy archívumokat.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

A külső `.tar`-archívum a `probe/*.txt` fájlokat és további archívumokat (`probe/devicetree.tar.gz` és `fs/*.tar.gz` vagy `fs/*.tar.zst`) tartalmaz. A külső archívumon futtatott `tar -tf` ezért csak ezeket a legfelső szintű útvonalakat mutatja. Feltöltés előtt csomagold ki az archívumot egy üres könyvtárba, hogy elolvashasd a `probe/*.txt` fájlokat (köztük a `dumpsys_*.txt` fájlokat), és listázhasd a belső archívumok tartalmát.

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
tar -tzf inspect/*/probe/devicetree.tar.gz
```

Ha rendben találtad a tartalmát, pontosan ezt a `.tar`-fájlt töltsd fel. Ehhez nem kell új mentést készítened a panelről, és az `adb` sem szükséges.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Ha az előző átvitel sikertelen volt, ugyanaz a `--retry-upload` parancs a meglévő helyi archívum feltöltését indítja újra, újabb panelmentés nélkül. Minden újrapróbálkozás elhasznál egyet a kulcshoz tartozó 5 kísérletből.

## Beállítás Windowson (Git Bash)

A `curl ... | bash` parancsot ne futtasd közvetlenül Windows PowerShellben vagy a Parancssorban (`cmd.exe`). A Windows PowerShellben a `curl` az `Invoke-WebRequest` aliasa, a `bash` pedig nem érhető el.

1. Telepítsd a **Git for Windows** csomagot (amely a Git Bash és a `curl` programot is tartalmazza) és az **Android Platform-Tools** csomagot (`adb`) PowerShell- vagy Terminálablakból.

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

2. A Start menüből nyisd meg a **Git Bash** alkalmazást. A PowerShell vagy a `cmd.exe` helyett ebben futtasd a mentést.
3. Ellenőrizd, hogy az `adb devices` listázza-e a panelt, majd futtasd a fenti Linux/macOS/Git Bash parancsot.

A Windows Subsystem for Linux (WSL) is használható. A szkript automatikusan a Windows `adb.exe` programját használja, ha a WSL-ben nincs telepítve az `adb`.
