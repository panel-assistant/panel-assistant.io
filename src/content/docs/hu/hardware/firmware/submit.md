---
title: Firmware-mentés beküldése
description: Készíts mentést az Android firmware-ről ADB-n keresztül, csak olvasással, majd töltsd fel privát módon, hogy segíts egy új fali panel támogatásának bevezetésében.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Küldd el nekünk az Android rendszert futtató paneled firmware-ét, ha a Panel Assistant nem támogatja a panelt. Tedd ugyanezt, ha hiányoznak a panel érzékelői, reléi, gombjai, LED-jei vagy a fényerő-szabályozás.

A szkript csak adatokat olvas a panelről, semmit sem módosít rajta. Kihagyja a személyes fájljaidat, jelszavaidat és fiókjaidat, és eltávolítja a felismert sorozatszámokat és hálózati címeket. Előfordulhat, hogy néhány számot és címet nem ismer fel, a jelentéseiben pedig szerepelhet a panelen éppen megnyitott alkalmazás neve.

A biztonság kedvéért [előbb ellenőrizd a fájlt](#check-the-file-before-you-upload).

A feltöltött fájlt csak a Panel Assistant fejlesztője nyithatja meg. A tárhelyről 60 nap után automatikusan törlődik, de a fejlesztő megőrizhet egy privát másolatot.

<a id="1-get-a-submission-key"></a>

## 1. Kérj feltöltési kulcsot

Küldj privát üzenetet a Panel Assistant fejlesztőjének a [Discordon](https://panel-assistant.io/go/discord), és írd meg a panel márkáját és típusát. A kapott kulcs alapértelmezés szerint **7 napig** érvényes, és **5 feltöltési kísérletet** enged.

<a id="2-connect-your-panel-over-adb"></a>

## 2. Csatlakoztasd a panelt ADB-n keresztül

[Kapcsold be az ADB-hibakeresést](/hu/install/prepare-a-panel/), majd [csatlakozz USB-n vagy hálózaton keresztül](/hu/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

**Mielőtt felnyitod a panelt vagy USB-kábelt csatlakoztatsz hozzá, kapcsold le a panel áramkörének kismegszakítóját.** Soha ne csatlakoztasd a panelt egyszerre a villamos hálózathoz és a számítógép USB-portjához. Sonoff NSPanel Pro 120P esetén használj hálózati kapcsolatot, mert az USB-s csatlakozás törölheti a panel alkalmazásait és beállításait.

macOS vagy Linux rendszeren először [telepítsd az `adb` programot](/hu/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

Windowson először futtasd ezeket a parancsokat a PowerShellben:

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

Ezután nyisd meg a Start menüből a **Git Bash** alkalmazást, és az összes alábbi parancsot ebben futtasd, ne a PowerShellben vagy a Parancssorban. A 3. lépésben szereplő szkript a Windows Subsystem for Linux (WSL) környezetben is működik.

Ellenőrizd, hogy a panel szerepel-e a listán:

```bash
adb devices
```

<a id="3-run-the-script"></a>

## 3. Futtasd a szkriptet

A `<KEY>` helyére írd be a kulcsodat. A szkript egy `.tar`-fájlt ment abba a mappába, ahonnan futtatod, kiírja a fájl teljes elérési útját, majd feltölti a fájlt:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

A fájl mérete 500 MiB és 2 GiB között lehet. Lassú kapcsolat esetén küldj kisebb, körülbelül 100–250 MiB-os mentést:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

Ha a feltöltés sikertelen, [töltsd fel újra a mentett fájlt](#upload-a-saved-file).

<a id="check-the-file-before-you-upload"></a>

## Feltöltés előtt ellenőrizd a fájlt

Előbb végezd el a 2. lépést. Az alábbi parancs egyetlen `.tar`-fájlt ment a számítógépedre, és semmit sem tölt fel:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Csomagold ki a fájlt a saját fájlnevedet használva:

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
```

Olvasd el a `probe` mappában lévő `.txt`-fájlokat. Ezek tartalmazzák a panelről kiolvasott adatokat. A `probe` és az `fs` mappában lévő archívumok a panel hardverleírását és rendszerfájljait tartalmazzák. Ezután [töltsd fel a mentett fájlt](#upload-a-saved-file).

Ha a panelen már van root-hozzáférés, [a szkript](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) a rendszerindító partíciókat is lemásolja.

<a id="upload-a-saved-file"></a>

## Mentett fájl feltöltése

Használd a saját fájlnevedet és kulcsodat:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Ez újraindítja a feltöltést anélkül, hogy a szkript újra másolna a panelről. Használhatod ugyanazt a kulcsot. Minden újrapróbálkozás elhasznál egy feltöltési kísérletet.
