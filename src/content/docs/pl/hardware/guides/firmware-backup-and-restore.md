---
title: Tworzenie kopii zapasowej i przywracanie oprogramowania układowego
description: Utwórz przez sieć kopię wszystkich partycji oprócz userdata na panelu Tuya TPA10 lub Electron WF1589T z uprawnieniami roota i przywróć partycję za pomocą rkdeveloptool.
sidebar:
  label: Tworzenie kopii zapasowej i przywracanie oprogramowania układowego
  order: 3
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Utwórz przez sieć kopię zapasową panelu **Tuya TPA10** lub **Electron WF1589T** z uprawnieniami roota, bez kabla USB. Nie używaj tych poleceń na żadnym innym panelu.

Na tej stronie nie ma instrukcji tworzenia pełnej kopii zapasowej innych paneli. W [uwagach dla poszczególnych paneli](#per-panel-notes) znajdziesz dostępne informacje o NSPanel Pro, Smatek S9E i Shelly. Jeśli panel się zawiesił, najpierw skorzystaj z poradnika [Odzyskiwanie dostępu do zawieszonego panelu](/pl/hardware/guides/rescue-a-stuck-panel/).

<a id="back-up-now"></a>

## Utwórz kopię teraz

Kopia nie obejmuje partycji `userdata`, na której znajdują się Twoje aplikacje, ustawienia i pliki.

1. [Zainstaluj adb i połącz się z panelem](/pl/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) przez sieć na porcie TCP 5555. Oprogramowanie układowe lub ustawienie panelu **Pozostaw ADB wyłączone** może blokować to połączenie.
2. Uruchom `adb shell su 0 id`. W wyniku musi pojawić się `uid=0`, co oznacza, że masz uprawnienia roota. Jeśli tak nie jest, zobacz stronę [TPA10](/pl/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access) lub [WF1589T](/pl/hardware/panels/electron/wf1589t/#gaining-adb-and-root-access).
3. Sprawdź, czy panel ma dość wolnego miejsca na kopię największej partycji poza `userdata`.
4. W pierwszym wierszu wpisz adres panelu. Następnie uruchom skrypt w powłoce `bash` w systemie Linux lub macOS (na Macu najpierw wpisz `bash`). Działania skryptu w systemie Windows nie sprawdzono:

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

5. Poczekaj na ostatni wiersz, który zaczyna się od `all`. Bez niego kopia jest niekompletna.
6. Przechowuj folder w bezpiecznym miejscu.

Jeśli skrypt się zatrzyma, przeczytaj ostatni komunikat. Po nieudanym kopiowaniu w katalogu `/sdcard` na panelu może pozostać plik `.img`. Usuń go po rozwiązaniu problemu.

<a id="stop-unwanted-updates"></a>

## Zatrzymaj niechciane aktualizacje

Wstrzymując aktualizacje, rezygnujesz też z zawartych w nich poprawek zabezpieczeń. [Rozważ korzyści z tych poprawek i ryzyko utraty dostępu](/pl/hardware/firmware/#firmware-updates-and-capabilities). Sama kopia nie dowodzi, że możesz wrócić do wcześniejszej wersji lub odzyskać dostęp.

Aby wstrzymać aktualizacje na **WF1589T**, najpierw [zainstaluj adb i połącz się z panelem](/pl/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb). Następnie wyłącz aplikację aktualizującą:

```bash
IP=192.168.1.50         # replace with your panel's IP address
adb -s "$IP:5555" shell 'pm disable-user --user 0 com.elclcd.otaupdater'   # WF1589T
```

Aby cofnąć tę zmianę, ustaw ponownie `IP`, jeśli korzystasz z nowego okna terminala, a następnie uruchom:

```bash
adb -s "$IP:5555" shell 'pm enable com.elclcd.otaupdater'   # WF1589T
```

Na **TPA10** aktualizacje obsługują pakiety `com.smartos.xinch.hardware` i `com.smartos.xinch.setting`. Odpowiadają też za inne funkcje panelu, w tym za fizyczne przyciski. Pozostaw oba pakiety włączone, chyba że adb działa niezawodnie i masz [sposób na zastąpienie przycisków](/pl/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access). W przeciwnym razie możesz stracić dostęp do panelu.

Na **NSPanel Pro 86P lub 120P** z wersją `4.0.12` wybierz na panelu **Ustawienia → Informacje → Blokuj aktualizacje oprogramowania układowego**.

W tej witrynie nie ma instrukcji wstrzymywania aktualizacji na NSPanel Pro Gen2 86, Smatek S9E ani Shelly Wall Display.

<a id="if-you-ever-need-to-restore"></a>

## Jeśli zajdzie potrzeba przywrócenia kopii

Te kroki dotyczą wyłącznie TPA10 i WF1589T. Potrzebujesz laptopa i kabla USB.

:::danger
Przywracanie jest eksperymentalne. Nikt jeszcze nie potwierdził, że można w pełni przywrócić działanie zapasowego panelu. Jeśli możesz, najpierw wypróbuj tę procedurę na zapasowym panelu. Nigdy nie zapisuj `uboot`, `trust`, loadera ani tablicy partycji, nawet z własnej kopii zapasowej.
:::

1. Sprawdź, czy masz kompletną kopię zapasową z tego samego panelu. Jeśli nie masz kopii, [utwórz ją](#back-up-now), o ile Android nadal się uruchamia. Jeśli nie masz kopii i Android się nie uruchamia, przerwij procedurę.
2. [Skonfiguruj rkdeveloptool](#setting-up-rkdeveloptool) na laptopie.
3. Przełącz panel w tryb Loader:
   - **Android się uruchamia i sieciowe ADB działa:** wykonaj poniższe polecenie. Jeśli korzystasz z nowego okna terminala, najpierw ustaw `IP` na adres panelu.

     ```bash
     adb -s "$IP:5555" reboot loader     # software entry — no buttons
     ```

   - **TPA10 się nie uruchamia lub sieciowe ADB nie działa:** zdejmij panel z podstawy ściennej. Przytrzymaj **fizyczny przycisk w prawym dolnym rogu**, podłączając **tylko zasilanie USB-C**. Nie naciskaj przycisku ukrytego w małym otworze. Port USB o zbyt małej mocy może zamiast tego uruchomić tryb Maskrom z pustym ekranem.
   - **WF1589T się nie uruchamia lub sieciowe ADB nie działa:** zatrzymaj się tutaj. Ta instrukcja nie pozwala w takim przypadku przełączyć panelu w tryb Loader.

4. Po podłączeniu panelu do laptopa przez USB sprawdź tryb:

   ```bash
   rkdeveloptool ld                     # expect exactly one line: <id>  Loader
   ```

   Kontynuuj tylko wtedy, gdy na liście jest wyłącznie ten panel w trybie `Loader`. Jeśli widzisz `Maskrom`, nie uruchamiaj `db`, `wl`, `wlx`, `gpt`, `ul` ani `ef`. Zapis w tym trybie wymaga pliku loadera, którego dla tych paneli jeszcze nie znaleziono ani nie przetestowano.

5. Przeczytaj [uwagi](#per-panel-notes) dotyczące Twojego panelu. Sprawdź nazwę partycji i upewnij się, że obraz jest kopią tej partycji z tego właśnie panelu.

   Poniższy przykład przywraca partycję `boot`. Uruchom go w folderze kopii zapasowej:

   ```bash
   if rkdeveloptool wlx boot boot.img; then   # restore a partition by name
     rkdeveloptool rd                          # reboot only after a successful write
   else
     echo "the write failed; the panel stays in Loader mode: do not reboot it, retry with the same image"
     false
   fi
   ```

   Jeśli zapis się nie powiedzie, nie uruchamiaj panelu ponownie. Zawsze wskazuj partycję według nazwy za pomocą `wlx`. Nie używaj `wl` do zapisu całego dysku, ponieważ dane mogą trafić w niewłaściwe miejsce.

<a id="reference"></a>

## Informacje dodatkowe

<a id="setting-up-rkdeveloptool"></a>

### Konfiguracja rkdeveloptool

1. Przygotuj komputer:
   - **macOS:** uruchom `brew install automake autoconf pkgconf libusb`.
   - **Linux (Debian lub Ubuntu):** uruchom `sudo apt install git build-essential autoconf automake pkg-config libusb-1.0-0-dev`.
   - **Windows:** zainstaluj [WSL2](https://learn.microsoft.com/windows/wsl/about) i [`usbipd-win`](https://github.com/dorssel/usbipd-win). Przekaż połączenie USB panelu do systemu Linux za pomocą `usbipd bind`, a następnie `usbipd attach --wsl`. W WSL2 uruchom powyższe polecenie dla systemu Linux.
2. Skompiluj narzędzie:

   ```bash
   git clone https://github.com/rockchip-linux/rkdeveloptool && cd rkdeveloptool
   autoreconf -i && ./configure && make
   sudo cp rkdeveloptool /usr/local/bin/
   sudo cp 99-rk-rockusb.rules /etc/udev/rules.d/ && sudo udevadm control --reload   # Linux/WSL2 only
   ```

<a id="per-panel-notes"></a>

### Uwagi dla poszczególnych paneli

**Tuya TPA10** (rk3566, Android 11, 7,28 GB eMMC `mmcblk2`)

- Aby uruchomić Android Recovery, przytrzymaj **fizyczny przycisk w prawym dolnym rogu** podczas włączania zasilania z **podstawy ściennej**.
- Nigdy nie wymazuj `vendor_storage`. Znajdują się tam `tuya.uuid`, `tuya.key`, `tuya.fwkey` i `tuya.cmiit`.
- Nigdy nie łącz obrazów `boot`, `dtbo` i `vbmeta` z różnych rewizji sprzętowych, takich jak M2E i M3.

**Electron WF1589T** (rk3576, Android 14, 58,24 GB eMMC `mmcblk1`)

- Punkt testowy Maskrom nie został jeszcze zlokalizowany.

**Smatek S9E** (rk3566, Android 11)

- Zanim użyjesz USB, wypróbuj `adb connect <ip>:5555`. Zarówno `S9_Android_1.0.2`, jak i `S9_Android_1.1.0` włączają sieciowe ADB podczas rozruchu.
- W wersji `1.0.2` pięć przerwanych rozruchów uruchamia tryb odzyskiwania. W wersji `1.1.0` usunięto tę funkcję.
- W wersji `1.1.0` zachowaj ponad 100 MB wolnego miejsca na `/data`. Jeśli wolnego miejsca jest mniej, a rozruch nie zakończy się w ciągu 180 sekund, panel wyczyści `/data`.
- Przed podłączeniem USB odłącz zasilanie sieciowe.
- Nigdy nie wymazuj `vendor_storage`, `security`, `trust` ani `baseparameter`. W `vendor_storage` jest zapisany stan przekaźników.

**Shelly Wall Display V2** (X2i, X1i, XL, U1 i D1; Android 11)

- Shelly nie publikuje pełnych obrazów odzyskiwania, a pięć cykli wyłączenia i włączenia zasilania nie uruchamia trybu odzyskiwania na X2i.
- Nie polegaj na kopii X2i odczytanej przez USB w trybie Loader. Po pierwszych 32 MiB odczyt zwraca wyłącznie dane wypełniające, bez zgłaszania błędu.
- Nigdy nie zapisuj `security` ani `trust` z innego panelu.

**Sonoff NSPanel Pro 86P** (PX30), **120P** (rk3326-S) i **Gen2 86** (RK3326-S, Android 11)

Nie używaj `rkdeveloptool`. Na panelu 86P lub 120P, na którym Android nadal się uruchamia, narzędzie [nspanel_pro_roottool_apk](https://github.com/seaky/nspanel_pro_roottool_apk) autorstwa seaky instaluje oficjalne aktualizacje Sonoff. Nie udokumentowano jego użycia do przywracania kopii zapasowej ani na Gen2 86.

- **Aktualizacja przez sieć:** na panelu z uprawnieniami roota postępuj zgodnie z instrukcją [Wgrywanie oprogramowania układowego na panel](/pl/hardware/firmware/nspanel-pro/#flashing-a-panel-hardware-verified-through-440), przetestowaną na 120P do wersji `4.4.0` włącznie. Nowszą kompilację wypróbuj najpierw na jednym panelu, którego działanie możesz przywrócić.
- **Używaj oprogramowania układowego przeznaczonego dokładnie do danego modelu.** U jednego z właścicieli aktualizacja przeznaczona dla 120P przeszła weryfikację na panelu, który najwyraźniej był modelem 86P, po czym [została wycofana](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-3049855048). Seaky ostrzega, że aktualizacja Sonoff może się nie zainstalować lub uniemożliwić uruchomienie [innego wariantu T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643).
- **Nie przechodź z wersji 3.5.0 lub nowszej na wersję starszą niż 3.0.0.** Seaky [ostrzega, by nigdy tego nie robić](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514). Nie licz na to, że panel odrzuci starszy pakiet.
- **Nigdy nie wymazuj** `STSN`, `keypart`, `smatek`, `security`, `trust`, `misc` ani `vendor_storage`. Zawierają dane identyfikacyjne i kalibracyjne. Po wyczyszczeniu `vendor_storage` panel [zatrzymuje się na fabrycznym ekranie z chińskim tekstem i kodem QR](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Nigdy nie wgrywaj pliku `.gbl` przeznaczonego dla EFR32MG21 z Gen 1** do radia EFR32MG24 z Gen 2.
- **Kopiowanie partycji:** zapisz dane za pomocą `dd` do pliku na panelu, a następnie użyj `adb pull`. Przesyłanie wyniku `dd` bezpośrednio przez `adb shell` uszkadza obraz.
- **Tryb programisty i uprawnienia roota pozostają aktywne na stałe**, nawet po przywróceniu ustawień fabrycznych. Panele z uprawnieniami roota zarejestrowane w eWeLink również [na stałe tracą część funkcji chmurowych](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1).
- **Panel zatrzymał się na ekranie z kodem QR:** zainstaluj launcher przez adb i połącz się z Wi-Fi. Otwórz ponownie aplikację panelu eWeLink i [kilka razy dotknij **Aktywuj**](https://github.com/seaky/nspanel_pro_roottool_apk/issues/9).
- **Pięciokrotne wyłączenie zasilania przy logo Sonoff przywraca ustawienia fabryczne panelu.** Panel wraca do oprogramowania układowego służącego do odzyskiwania systemu, często w wersji dostarczonej z urządzeniem. (zgłoszenia roottool [1](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1) i [8](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8))
- **Pętla trybu odzyskiwania na 86 PW:** jeden z właścicieli uruchomił przez USB `adb reboot sideload`, a następnie `adb sideload nspanel-pro-tools-2.1.0-release.apk`. [Według jego relacji udało się w ten sposób odblokować panel](https://github.com/seaky/nspanel_pro_tools_apk/issues/87#issuecomment-2049107356). Nie jest jasne, czy w trybie odzyskiwania zainstalowano aplikację.
- **Aktualizacja nie przechodzi weryfikacji:** sprawdź ilość wolnego miejsca i upewnij się, że właściwy plik został skopiowany w całości. Jeśli prawidłowy plik nadal nie przechodzi weryfikacji, przyczyną może być [usunięty certyfikat systemowy lub zawodząca pamięć masowa](https://github.com/seaky/nspanel_pro_roottool_apk/issues/12).
- **Panel uruchamia się w pętli, podświetlenie włącza się i wyłącza, a tryb odzyskiwania nie odpowiada:** prawdopodobnie doszło do awarii pamięci masowej. W takiej sytuacji [zwykle nie da się przywrócić działania panelu](https://github.com/seaky/nspanel_pro_roottool_apk/issues/8).
- **Ponowne wgrywanie surowego obrazu oprogramowania układowego:** używa się do tego narzędzi RKDumper i Rockchip AndroidTool przez USB w trybie Maskrom. PX30 wymaga zmiany sterownika USB. ([zgłoszenie roottool 2](https://github.com/seaky/nspanel_pro_roottool_apk/issues/2), [zgłoszenie tools 87](https://github.com/seaky/nspanel_pro_tools_apk/issues/87))
