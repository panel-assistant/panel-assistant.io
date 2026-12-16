---
title: Kopia zapasowa i przywracanie firmware
description: Zapisz przez sieć kopię każdej partycji panelu ściennego Rockchip z dostępem root i przywróć partycję w trybie Loader za pomocą rkdeveloptool.
sidebar:
  label: Kopia zapasowa i przywracanie firmware
  order: 3
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

Tuya TPA10 i Electron WF1589T nie udostępniają typowej dla Androida kombinacji przycisków głośności i zasilania do uruchamiania trybu odzyskiwania. Standardowe poradniki zaczynające się od „przytrzymaj przyciski zmniejszania głośności i zasilania” nie mają więc zastosowania: te panele korzystają z protokołu Loader firmy Rockchip. Jeśli panel ma czarny ekran, zawieszoną aplikację lub zapętla się przy rozruchu, przed pracą na partycjach skorzystaj z poradnika [Odzyskiwanie dostępu do zawieszonego panelu](/pl/hardware/guides/rescue-a-stuck-panel/).

Tworzenie kopii partycji jest operacją tylko do odczytu, ale kopia może być duża. Proces działa przez sieć bez zmiany trybu, wymaga dostępu root i tymczasowo zapisuje każdy obraz w pamięci współdzielonej panelu ([Utwórz kopię teraz](#back-up-now)). Przed rozpoczęciem sprawdź, czy panel ma dość wolnego miejsca na swoją największą partycję. Przywracanie jest bardziej złożone, wymaga kabla USB i laptopa oraz pozostaje eksperymentalne, dopóki pełne odzyskanie nie zostanie potwierdzone na zapasowym urządzeniu.

Zwykła procedura w trybie Loader korzysta z wieloplatformowego narzędzia open source `rkdeveloptool`. Stare narzędzia producenta (`RKDevTool` i `AndroidTool`) mają interfejs graficzny działający tylko w Windows; `rkdeveloptool` działa w Linux, macOS lub Windows przez WSL2. Sonoff NSPanel Pro korzysta z osobnych narzędzi właściwych dla modelu, opisanych w [Uwagach dla poszczególnych paneli](#per-panel-notes).

:::note
Poniższe polecenia dotyczą wyłącznie układów partycji paneli TPA10 i WF1589T z dostępem root zapisanych w [Uwagach dla poszczególnych paneli](#per-panel-notes). Nie używaj ich na ZHICAI SMT1019 lub ZX-SMT156 bez dostępu root, na Shelly Wall Display ani z profilem Generic, którego sprzętu nie zbadano. Procedury przywracania nie zostały sprawdzone po celowym uniemożliwieniu uruchomienia urządzenia, a odzyskiwanie w trybie Maskrom nie jest opisane, ponieważ nie ustalono zweryfikowanego pliku loadera właściwego dla modelu.
:::

<span id="back-up-now"></span>

## Utwórz kopię teraz

Odczytaj każdą partycję bezpośrednio z działającego panelu przez sieć. Te polecenia nie zapisują partycji ani nie zmieniają trybu rozruchu. Przed rozpoczęciem sprawdź dostęp root udokumentowaną metodą `su 0` i potwierdź, że możesz połączyć się z adresem panelu za pomocą [adb](https://developer.android.com/tools/adb) na porcie TCP 5555. Firmware lub ustawienie panelu **Pozostaw ADB wyłączone** (**<span lang="en">Keep ADB off</span>** po angielsku) może pozostawiać sieciowe ADB wyłączone. Po spełnieniu tych warunków kopia nie wymaga USB.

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

Przechowuj folder w bezpiecznym miejscu. Następnie zapisz pierwsze 8 MiB pamięci eMMC jako dodatkowe dane o układzie rozruchowym. Ten surowy początek pamięci flash **nie** jest plikiem Rockchip MiniLoader i nie wolno przekazywać go do `rkdeveloptool db`:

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
**Co właśnie zostało zapisane.** Każda nazwana partycja, której rozmiar sprawdzono względem wartości zgłaszanej przez `blockdev --getsize64`: bootloader (`uboot`, `trust`, `security`), system (`boot`, `recovery`, `super` i pozostałe) oraz Twoje dane (`userdata`, która może być bardzo duża). Każde uruchomienie zapisuje pliki w nowym folderze z datą i nigdy nie zmienia wcześniejszej kopii. Skrypt odrzuca niekompletną listę partycji lub listę z nierozwiązanymi odwołaniami i zatrzymuje się przy pierwszej partycji, której nie może odczytać, skopiować lub sprawdzić rozmiaru. Obraz otrzymuje końcową nazwę dopiero po potwierdzeniu zgodności rozmiaru, a kopia na panelu zostaje zachowana dla partycji, przy której wystąpił błąd — usuń ją z `/sdcard` po rozwiązaniu problemu. Kopia jest kompletna dopiero po wyświetleniu przez skrypt ostatniego komunikatu. Te polecenia wymagają zweryfikowanej metody `su 0` na TPA10 lub WF1589T; sama rodzina SoC nie oznacza dostępu root. NSPanel Pro korzysta z [narzędzi właściwych dla modelu](#per-panel-notes).
:::

<span id="stop-unwanted-updates"></span>

## Zatrzymaj niechciane aktualizacje

Zdecyduj, czy odroczyć aktualizację producenta, korzystając z [informacji o bezpieczeństwie i możliwościach firmware](/pl/hardware/firmware/#firmware-updates-and-capabilities). Sama kopia nie dowodzi, że możesz wrócić do wcześniejszej wersji lub odzyskać dostęp. Jeśli zdecydujesz się wstrzymać automatyczne aktualizacje na **WF1589T**, to polecenie wyłącza jego aplikację aktualizującą; `pm enable` włącza ją ponownie:

```bash
adb -s $IP:5555 shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

:::note
Aplikacja aktualizująca zależy od panelu. **WF1589T** używa `com.elclcd.otaupdater`; **TPA10** nie ma osobnej aplikacji aktualizującej, więc zwracaj uwagę na aktualizacje wysyłane przez Tuya. Zobacz [Uwagi dla poszczególnych paneli](#per-panel-notes).
:::

<span id="if-you-ever-need-to-restore"></span>

## Jeśli kiedykolwiek potrzebne będzie przywracanie

Przywracanie zapisuje dane na panelu, dlatego w odróżnieniu od tworzenia kopii wymaga **kabla USB do komputera** i programu `rkdeveloptool`. Przynieś laptop do panelu; aby dostać się do portu USB, może być konieczne zdjęcie panelu ze ściany. Jednorazową konfigurację opisuje sekcja [Konfiguracja rkdeveloptool](#setting-up-rkdeveloptool). Sprawdź model panelu, kopię zapasową i to, czy Android nadal uruchamia się z działającym połączeniem przez sieciowe ADB.

1. **Który panel?** W przypadku NSPanel Pro 86P lub 120P użyj [narzędzi właściwych dla modelu](#per-panel-notes); `rkdeveloptool` nie jest tam odpowiednią metodą. W przypadku TPA10 lub WF1589T kontynuuj.
2. **Czy masz zweryfikowaną kopię**, w której rozmiar każdego pliku porównano z `blockdev --getsize64`? Jeśli nie, zatrzymaj się i najpierw ją utwórz. Wykonaj powyższe kroki tworzenia kopii tylko do odczytu.
3. **Czy Android nadal się uruchamia?** Jeśli tak i możesz połączyć się przez sieciowe ADB, użyj opisanej poniżej obsługiwanej procedury w trybie Loader: `adb reboot loader`, potwierdź `Loader` za pomocą `rkdeveloptool ld`, przywróć partycję według nazwy za pomocą `wlx`, a następnie uruchom ponownie przez `rd`.
4. **Jeśli Android się nie uruchamia**, zatrzymaj się. Sprzętowe wejście do Maskrom nie zostało zweryfikowane na TPA10 ani WF1589T, więc ta instrukcja nie opisuje takiej procedury. Urządzenie będące już w Maskrom pojawia się w `rkdeveloptool ld`, ale zapis z Maskrom wymaga zweryfikowanego MiniLoadera właściwego dla modelu i pamięci. Żaden opisany tutaj panel takiego nie ma. Maskrom traktuj wyłącznie jako tryb obserwacji: uruchom `ld`, aby potwierdzić tryb, i nie uruchamiaj `db`, `wl`, `wlx`, `gpt`, `ul` ani `ef`. Procedura zapisu z Maskrom wykracza poza zakres tej instrukcji, nawet z loaderem sprawdzonym na zapasowym urządzeniu.

**Android się uruchamia i możesz połączyć się przez sieciowe ADB.** Przez to połączenie przełącz panel w tryb Loader, a następnie zapisz partycję z powrotem przez USB.

```bash
adb -s "$IP:5555" reboot loader     # software entry — no buttons
rkdeveloptool ld                     # expect exactly one line: <id>  Loader
```

Zatrzymaj się tutaj, chyba że `ld` pokazuje dokładnie jedno urządzenie, jest nim ten panel, a jego tryb to `Loader`. Potwierdź także nazwę partycji i to, że obraz jest zweryfikowaną kopią tej partycji pochodzącą z tego właśnie panelu. Dopiero wtedy zapisz go i uruchom panel ponownie:

```bash
if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
  rkdeveloptool rd                          # reboot only after a successful write
else
  echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
  false
fi
```

**Panel się nie uruchamia.** Zatrzymaj się tutaj. Sposób przełączenia TPA10 lub WF1589T w Maskrom nie został zweryfikowany. Jeśli panel jest już w Maskrom, `rkdeveloptool ld` go pokazuje, ale zapis z Maskrom wymaga najpierw prawidłowego MiniLoadera właściwego dla modelu i pamięci. Tego pliku jeszcze nie pozyskano ani nie sprawdzono przywracania z jego użyciem dla tych paneli:

```bash
# only for a device already in Maskrom; observation only:
rkdeveloptool ld                     # expect: <id>  Maskrom
# Do not run `db`, `wl`, `wlx`, `gpt`, `ul` or `ef` without a verified MiniLoader and recovery plan.
```

:::danger
Surowy plik `idb_head.img` zapisany podczas tworzenia kopii nie zastępuje Rockchip MiniLoadera. Nie zmieniaj jego nazwy na `loader.bin` ani nie przekazuj go do `rkdeveloptool db`. Dopóki loader nie zostanie wyodrębniony lub pozyskany, uwierzytelniony i sprawdzony na zapasowym urządzeniu, udokumentowana jest tylko powyższa procedura przywracania w trybie Loader z wejściem programowym.
:::

<span id="reference"></span>

## Informacje dodatkowe

Wszystko poniżej to informacje uzupełniające i materiały referencyjne; nie są potrzebne do utworzenia kopii.

<span id="setting-up-rkdeveloptool"></span>

### Konfiguracja rkdeveloptool

Potrzebna tylko do [przywracania](#if-you-ever-need-to-restore). `rkdeveloptool` to zamiennik open source dla starych narzędzi Rockchip działających tylko w Windows. Komunikuje się z panelem przez USB za pomocą [libusb](https://libusb.info), więc działa na laptopie, który już masz:

| Twój komputer     | Działa?                                                          | Jak                                                                                                                                                                                                                     |
| ----------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS             | Tak                                                              | `brew install automake autoconf libusb`, a następnie kompilacja według opisu poniżej                                                                                                                                    |
| Windows           | Tak, przez [WSL2](https://learn.microsoft.com/windows/wsl/about) | Zainstaluj [`usbipd-win`](https://github.com/dorssel/usbipd-win), następnie użyj `usbipd bind` i `usbipd attach --wsl`, aby przekazać urządzenie USB do Linux, i skompiluj narzędzie wewnątrz WSL2 według opisu poniżej |
| Linux             | Tak, natywnie                                                    | Skompiluj według opisu poniżej; reguła udev `99-rk-rockusb.rules` przyznaje dostęp do USB                                                                                                                               |
| Windows, natywnie | Tylko starsze narzędzia                                          | Stary interfejs graficzny `RKDevTool.exe` i specjalny sterownik. Unikaj ich i użyj WSL2                                                                                                                                 |

Na każdej platformie skompiluj tymi samymi poleceniami:

```bash
git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
autoreconf -i && ./configure && make
sudo cp rkdeveloptool /usr/local/bin/
sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
```

<span id="docker-on-a-linux-host"></span>

#### Docker na hoście Linux

Na hoście Linux możesz uruchomić narzędzie z kontenera zamiast je kompilować:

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

Docker Desktop na macOS i Windows nie ma dostępu do USB, ponieważ działa w maszynie wirtualnej, więc metoda z kontenerem jest dostępna tylko w Linux.

:::note
Z działającym połączeniem sieciowego ADB na porcie TCP 5555 możesz utworzyć kopię panelu z dostępem root i przełączyć go w tryb Loader bez USB. Kroki z `rkdeveloptool` wymagają USB i laptopa przy panelu.
:::

<span id="rkdeveloptool-commands"></span>

### Polecenia rkdeveloptool

Na podstawie pomocy samego narzędzia; uruchom `rkdeveloptool -h`, aby sprawdzić swoją kompilację:

| Polecenie                          | Cel                                                                                                                    |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `ld`                               | wyświetla podłączone urządzenia i wskazuje, czy każde z nich jest w trybie `Loader` czy `Maskrom`                      |
| `rfi` / `rid` / `rcb`              | odczytuje informacje o pamięci flash, jej identyfikator i pojemność                                                    |
| `ppt`                              | wyświetla tablicę partycji (nazwy, początkowy [LBA](https://en.wikipedia.org/wiki/Logical_block_addressing) i rozmiar) |
| `rl <BeginSec> <SectorLen> <File>` | **odczytuje** zakres LBA do pliku (kopia na komputerze)                                                                |
| `wl <BeginSec> <File>`             | zapisuje plik pod surowym adresem LBA (zaawansowane)                                                                   |
| `wlx <PartitionName> <File>`       | **zapisuje** plik do partycji wskazanej nazwą (przywracanie, bezpieczniejszy wybór)                                    |
| `db <Loader>`                      | ładuje loader na urządzenie w trybie **Maskrom**                                                                       |
| `ul <Loader>`                      | aktualizuje loader w pamięci flash                                                                                     |
| `gpt <table>`                      | zapisuje tablicę partycji [GPT](https://en.wikipedia.org/wiki/GUID_Partition_Table)                                    |
| `ef`                               | kasuje pamięć flash                                                                                                    |
| `rd [subcode]`                     | resetuje (uruchamia ponownie) urządzenie                                                                               |

<span id="why-these-panels-need-special-steps"></span>

### Dlaczego te panele wymagają specjalnych kroków

TPA10 i WF1589T mają SoC [Rockchip](https://en.wikipedia.org/wiki/Rockchip) (rk3566 i rk3576) i uruchamiają się z [eMMC](https://en.wikipedia.org/wiki/MultiMediaCard#eMMC). Nie opisuje to każdego obsługiwanego panelu. Na tych dwóch modelach typowe porady dotyczące Androida zawodzą, ponieważ:

- **Nie ma przycisków.** Poradniki mówiące „przytrzymaj przyciski zmniejszania głośności i zasilania, aby wejść do [fastboot](https://en.wikipedia.org/wiki/Fastboot) lub recovery” nie mają zastosowania.
- **To nie jest fastboot.** Rockchip korzysta z własnego protokołu USB, _rockusb_, z dwoma [trybami zapisu firmware](https://wiki.radxa.com/Rock5/install/rockchip-flash-tools):
  - **Loader**, uruchamiany programowo przez `adb reboot loader`, bez przycisków. Zwykłe przywracanie odbywa się w tym trybie.
  - **Maskrom**, tryb ratunkowy w ROM układu, który działa nawet przy skasowanym bootloaderze. Rozpoczyna pracę bez skonfigurowanej pamięci RAM, więc przed dostępem do partycji potrzebny jest prawidłowy MiniLoader właściwy dla modelu. Surowy początek eMMC nie jest takim loaderem, a ta instrukcja nie zawiera procedury zapisu z Maskrom.

Zależności między trybami:

- **Android działa.** Z dostępem root i działającym połączeniem sieciowego ADB możesz utworzyć kopię partycji tylko do odczytu bez zmiany trybu. Przez to połączenie `adb reboot loader` przełącza panel w tryb Loader.
- **Tryb Loader.** `rkdeveloptool ld` zgłasza `Loader`. `wlx` przywraca jedną partycję wskazaną nazwą, a `rkdeveloptool rd` wraca do Androida.
- **Tryb Maskrom.** Wejście możliwe tylko sprzętowo: otwór w TPA10 to jedynie kandydat, a punktu testowego WF1589T nie zlokalizowano. `ld` zgłasza tryb i niczego nie zapisuje. Każdy zapis (`db`, `wl`, `wlx`, `gpt`, `ul`, `ef`) wymaga zweryfikowanego MiniLoadera właściwego dla modelu, którego nie pozyskano, więc nie jest tu opisany.

**Loader to jedyny tryb, z którego ta instrukcja umożliwia przywracanie.** Udokumentowane wejście programowe wymaga uruchamiającego się Androida i działającego połączenia sieciowego ADB. Utwórz kopię, gdy panel działa i nadal masz dostęp. Do odzyskiwania w Maskrom wciąż brakuje zweryfikowanego pliku loadera.

<span id="per-panel-notes"></span>

### Uwagi dla poszczególnych paneli

Tablice partycji odczytano z działających urządzeń.

**Tuya TPA10** (rk3566, Android 11, 7,28 GB eMMC `mmcblk2`). Dostęp root przez `su 0`. Port USB-C. Partycje: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata logo frp upgrade super userdata`. Jeśli ADB jest niedostępne, przytrzymaj **fizyczny przycisk w prawym dolnym rogu**, podłączając **tylko zasilanie USB-C** do panelu odłączonego od podstawy ściennej. Uruchomi to tryb Rockchip Loader dla `rkdeveloptool`. Port USB o zbyt małej mocy może spowodować przejście do trybu Maskrom z pustym ekranem. Nie polegaj na zagłębionym otworze. Przytrzymanie **fizycznego przycisku w prawym dolnym rogu** podczas włączania zasilania z **podstawy ściennej** uruchamia Android Recovery. Stamtąd można przejść do fastboot poleceniem `adb reboot fastboot`. Nigdy nie usuwaj `vendor_storage`, gdzie zapisano `tuya.uuid`, `tuya.key`, `tuya.fwkey` i `tuya.cmiit`. Nigdy nie wgrywaj zestawów `boot`, `dtbo` i `vbmeta` z innej rewizji sprzętowej TPA10, na przykład M2E na M3.

**Smatek S9E** (rk3566, Android 11). Zarówno `S9_Android_1.0.2`, jak i `S9_Android_1.1.0` włączają sieciowe ADB na porcie TCP 5555 podczas rozruchu. Przed próbą odzyskiwania przez USB sprawdź więc `adb connect <ip>:5555`. U-Boot w `1.0.2` nadal uruchamia odzyskiwanie przez `smatekrepair`/`user_reboot_count` po pięciu przerwanych rozruchach. **U-Boot w `1.1.0` usuwa `smatekrepair`.** W `1.1.0` skrypt `/system/bin/storage_detection.sh` zapisuje `--wipe_data` w `/cache/recovery/command` i uruchamia ponownie panel w trybie odzyskiwania, jeżeli ilość wolnego miejsca w `/data` utrzymuje się poniżej 100 MB, a rozruch nie kończy się w ciągu 180 s. Zachowuj zapas wolnego miejsca. Przed podłączeniem USB-OTG odłącz zasilanie sieciowe. Nigdy nie usuwaj `vendor_storage` (przechowuje stan przekaźników `ralaysave`), `security`, `trust` ani `baseparameter`.

**Shelly Wall Display V2** (`Jenna` X2i, `Cally` X1i, `Blake` XL, `Maverick`, `Dayna`; Rockchip PX30/RK3326-S/RK3566, Android 11). Shelly nie publikuje oficjalnych pełnych obrazów odzyskiwania Rockchip. U-Boot X2i/V2 nie uruchamia odzyskiwania przez `smatekrepair` po pięciu cyklach zasilania. **Pułapka odczytu w trybie Loader przy 32 MiB:** przez USB w trybie Rockchip Loader X2i (`Jenna`) od bezwzględnego LBA `65536` (`32.0 MiB`) zwraca w każdym sektorze wypełnienie `0xCC` mimo kodu wyjścia 0. Obraz `boot` (od LBA `51200`) zostaje ucięty po 7 MiB, a kopie `recovery`, `super`, `stback` i `userdata` są uszkodzone. Zawsze weryfikuj sygnatury bajtowe i strukturę danych. Nigdy nie zapisuj `security` ani `trust` z innego egzemplarza.

**Electron WF1589T** (rk3576, Android 14, 58.24 GB eMMC `mmcblk1`). Dostęp root przez `su 0`. Aplikacja aktualizująca `com.elclcd.otaupdater`. Punkt testowy Maskrom nie został jeszcze zlokalizowany. Partycje: `security uboot trust misc dtbo vbmeta boot recovery backup cache metadata frp baseparameter updatekey super userdata`.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) i **Gen2 86** (RK3326-S, Android 11). Użyj sprawdzonych narzędzi seaky zamiast `rkdeveloptool`: [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) i [nspanel_pro_tools_apk](https://github.com/seaky/nspanel_pro_tools_apk). Drugie narzędzie obsługuje także przywracanie firmware. Poniżej znajdują się najważniejsze ustalenia z analizy firmware i dyskusji w zgłoszeniach seaky.

- **Nigdy nie usuwaj partycji identyfikacji i kalibracji.** Zachowaj `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` i Rockchip `vendor_storage` (`/dev/vendor_storage`). W `vendor_storage` pozycja **7** zawiera ciąg licencji (elementy 4 i 5 to dwa adresy MAC), pozycja **8** identyfikator produktu (`SN-RKPX30-NSP-01`), pozycja **11** stan przekaźników przy włączeniu panelu Gen 2, a pozycja **15** licznik pięciu rozruchów `smatekrepair`. Wyczyszczenie tej pamięci powoduje wyświetlenie fabrycznego ekranu z chińskim tekstem i kodem QR. Nigdy nie zrzucaj partycji przez standardowe wyjście `adb shell dd`. PTY zamienia `\n` na `\r\n` i uszkadza obrazy. Zawsze zapisuj poleceniem `dd` do pliku i pobieraj za pomocą `adb pull`. Nigdy nie wgrywaj plików `.gbl` przeznaczonych dla EFR32MG21 z Gen 1 do radia EFR32MG24 z Gen 2. ([Zgłoszenie roottool 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Aktualizacja OTA przez LAN za pomocą `uncrypt`, bez zdejmowania panelu ze ściany.** Ponieważ `/data` nie jest szyfrowane, panele z dostępem root mogą instalować fabryczne ZIP-y OTA przez sieciowe ADB, bez USB. Uruchom `uncrypt /data/local/tmp/update.zip /cache/recovery/block.map`, zapisz `--update_package=@/cache/recovery/block.map` w `/cache/recovery/command` i uruchom `reboot recovery`. Aktualizacje z `3.x` do `4.0.12`, a następnie do `4.9.x` zachowują `/data`, ADB i Panel Assistant. Zobacz [przewodnik po firmware NSPanel Pro](/pl/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440).
- **Odzyskanie działania z ekranu QR bez ponownego zapisu firmware:** zainstaluj launcher przez adb, połącz się z Wi-Fi, otwórz ponownie aplikację panelu eWeLink i kilka razy dotknij **<span lang="en">Activate</span>** (Aktywuj). Licencja zostanie ponownie skonfigurowana online i panel odzyska sprawność. ([zgłoszenie roottool 9](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9))
- **Pięć cykli zasilania** (wyłączenie zasilania przy logo startowym Sonoff, pięć razy) przywraca ustawienia fabryczne panelu i firmware z jego _partycji recovery_, często w wersji dostarczonej z urządzeniem. Na przykład urządzenie z wersją 2.3 wraca do 1.7, ponieważ aktualizacje bezprzewodowe nie są zapisywane w recovery. ([zgłoszenia roottool 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) i [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Brak możliwości powrotu do starszej wersji** (ograniczenie Android OTA). **Tryb programisty i root są trwałe** i przetrwają przywrócenie ustawień fabrycznych; urządzenia z rootem zarejestrowane w eWeLink również trwale tracą część funkcji chmurowych. ([zgłoszenie roottool 1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1))
- **Objawy uszkodzonej eMMC:** pętla rozruchu, w której podświetlenie włącza się i wyłącza, a recovery nie odpowiada, lub błąd weryfikacji podczas zapisywania pliku, o którym wiadomo, że jest prawidłowy. Każdy z tych objawów wskazuje na awarię eMMC (lub usunięty certyfikat systemowy) i zwykle nie da się go naprawić. ([zgłoszenia roottool 8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8) i [12](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12))
- Surowe ponowne zapisanie firmware korzysta z **RKDumper i Rockchip AndroidTool** przez USB w trybie Maskrom; PX30 wymaga modyfikacji sterownika USB. W trybie recovery adb identyfikuje panel jako `product/model/device = px30_evb`, wyświetlany jako `rockchipplatform … recovery`. ([zgłoszenie roottool 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [zgłoszenie tools 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
- **Pętla recovery na NSPanel Pro 86 PW.** Właściciel zgłosił pętlę po prawdopodobnej automatycznej aktualizacji. Gdy panel był widoczny jako `recovery` w `adb devices -l` przez USB, według jego relacji udało się go odblokować po uruchomieniu `adb reboot sideload`, a następnie `adb sideload nspanel-pro-tools-2.1.0-release.apk`. Nie jest jasne, czy recovery zainstalowało APK. ([relacja właściciela o odzyskiwaniu](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356))
- **Używaj firmware dokładnie do danego modelu.** Jeden z właścicieli zgłosił, że aktualizacja 120P przeszła weryfikację na jego NSPanel Pro, który najwyraźniej był modelem 86P. Recovery wycofało aktualizację podczas instalacji. Seaky ostrzega również, że aktualizacja Sonoff może się nie zainstalować lub uniemożliwić uruchomienie innego wariantu T6E. ([relacja o wycofaniu aktualizacji 120P](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048), [dyskusja o firmware T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643))

<span id="safety-notes"></span>

### Uwagi dotyczące bezpieczeństwa

- Przywracaj według **nazwy** partycji (`wlx`), a nie surowego sektora, aby uniknąć pomyłek przy ręcznym podawaniu przesunięć. Przed zapisem potwierdź dokładną nazwę partycji, obraz i model panelu.
- Unikaj surowego zapisu całego dysku (`wl` w sektorze 0). Występuje przy nim szczególny przypadek rockusb z przesunięciem o `0x2000` sektorów; korzystaj z `wlx` i `rl` dla poszczególnych partycji.
- Nie zapisuj `uboot`, `trust`, loadera ani tablicy partycji bez zweryfikowanej kopii, uwierzytelnionego MiniLoadera właściwego dla modelu i planu przywracania już sprawdzonego na zapasowym urządzeniu.
- Jeśli możesz, przećwicz przywracanie na zapasowym urządzeniu przed wykonaniem go na panelu zamontowanym na ścianie.

<span id="open-gaps"></span>

### Pozostałe luki

Potrzebna jest pomoc w:

- Potwierdzeniu **wejścia w Maskrom** dla każdego panelu: czy otwór TPA10 służy do resetowania, czy do Maskrom, i gdzie znajduje się punkt testowy WF1589T.
- Opisaniu, jak pozyskać lub wyodrębnić **plik loadera** dla każdego panelu — niezbędny warunek odzyskiwania w Maskrom.
- Przeprowadzeniu jednego pełnego **testu celowego uniemożliwienia uruchomienia i przywrócenia** na zapasowym urządzeniu, aby sprawdzić procedurę przywracania.
