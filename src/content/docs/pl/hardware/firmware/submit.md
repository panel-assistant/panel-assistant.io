---
title: Prześlij zrzut firmware
description: Zbierz przez ADB zrzut firmware Androida w trybie tylko do odczytu, z usuniętymi wybranymi identyfikatorami, i prześlij go prywatnie, aby pomóc dodać obsługę nowego panelu ściennego.
---

Jeśli masz panel ścienny z Androidem, którego Panel Assistant nie obsługuje jeszcze w pełni lub dla którego nie przypisano czujników, przekaźników, przycisków, diod LED lub regulacji jasności, zrzut firmware zebrany w trybie tylko do odczytu pozwoli nam dodać profil sprzętowy lub sterownik bez dostępu do Twojego panelu.

Skrypt zrzutu ma otwarty kod i jest udostępniany na licencji Apache-2.0. Działa na panelu tylko w trybie odczytu, pomija pamięć osobistą i partycje właściwe dla danego egzemplarza, a pliki przesyła tylko po podaniu klucza lub adresu URL. Skrypt jest w publicznym repozytorium Android. Adres `https://panel-assistant.io/go/dump-firmware` przekierowuje bezpośrednio do niego w GitHubie. Przed uruchomieniem możesz przeczytać cały [skrypt tools/dump-android-firmware.sh w GitHubie](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) albo najpierw uruchomić go lokalnie i samodzielnie sprawdzić archiwum `.tar`.

## Prywatność i zakres zbierania danych

Skrypt tylko odczytuje dane panelu przez ADB. Nie zapisuje niczego na panelu, niczego nie instaluje, nie zmienia ustawień i nie uruchamia urządzenia ponownie.

### Zbierane dane

- **Dane diagnostyczne (`probe/`):** jądro, SoC, sysfs, `/dev`, wejście, dźwięk i układ pamięci masowej, `pm list packages -s` (tylko pakiety systemowe), `pm list features`, `cmd overlay list`, `getprop`, `/proc/cmdline` i `/proc/cpuinfo` z zamaskowanymi danymi, przefiltrowane `/sys/firmware/devicetree/base` oraz surowy wynik `dumpsys` dla `sensorservice`, `display`, `audio`, `media.camera`, `power`, `battery`, `input` i `webviewupdate`. Surowy wynik `dumpsys` (zwłaszcza `dumpsys input` i `dumpsys display`) odzwierciedla bieżący stan systemu i może zawierać nazwę pakietu aktywnej aplikacji lub nazwy aktywnych okien.
- **Drzewa plików i partycje firmware (`fs/`, `raw_partitions/`):** odczyt systemowych drzew tylko ze ścisłej listy dozwolonych ścieżek (`/system`, `/vendor`, `/product`, `/system_ext`, `/odm`, `/oem`, czyli biblioteki HAL, pliki frameworka i podstawowe systemowe pliki APK). Jeśli dostęp roota jest już dostępny (`uid=0` lub `su`), skrypt zbiera także dane ze ścisłej listy partycji rozruchowych (`boot`, `init_boot`, `vendor_boot`, `dtbo`, `dtb`, `vbmeta`, `vbmeta_system`, `vbmeta_vendor`, `recovery`, `lk`, `uboot`, `tee`, `tee1`, `trust` i ich warianty z przyrostkiem `_a`, dodatkowo `resource` i `logo`, a surową partycję `super` tylko po jawnym podaniu `--include-super`). Bez roota odczyt ogranicza się do tego, co może odczytać standardowa powłoka ADB `shell` (`uid=2000`). Skrypt nigdy nie wywołuje `adb root`.

### Pomijana pamięć i maskowanie danych

- **Pomijana pamięć i partycje:** zbieranie firmware polega wyłącznie na odczycie wymienionych wyżej dozwolonych drzew systemowych oraz partycji rozruchowych (i `super` tylko z `--include-super`). Odczyt pamięci nie obejmuje `/data`, `/sdcard`, `/storage`, `/cache`, plików APK ani danych aplikacji użytkownika, kont, haseł Wi-Fi, danych logowania do Home Assistant ani partycji producenta z danymi właściwymi dla egzemplarza, DRM lub kalibracją (takich jak `userdata`, `idme`, `nvram`, `nvdata`, `modemst1`/`modemst2`, `efs`, `proinfo`, `persist`, `frp`, `sec1`, `seccfg`, `vendor_storage`, `misc` i `metadata`). Jak opisano w sekcji o danych diagnostycznych, bieżący wynik `dumpsys` może nadal zawierać nazwy aktywnych aplikacji lub okien.
- **Maskowane identyfikatory:** przed utworzeniem archiwum wartości zastępcze zasłaniają numery seryjne (`ro.serialno`, `dsn`, `usid`, `imei`, `meid`) oraz adresy MAC, IP, bramy i DNS w `getprop` i `/proc/cmdline`. Wartość `Serial` w `/proc/cpuinfo` zmienia się na `<REDACTED>` (sam wiersz pozostaje). Zrzut drzewa urządzeń pomija pliki o nazwach pasujących do `serial-number`, `bootargs`, `*serial*`/`*SERIAL*`, `*imei*`/`*IMEI*`, `*meid*`/`*MEID*`, `*dsn*`/`*DSN*`, `*mac*`/`*MAC*` lub `*ethaddr*`/`*ETHADDR*`.
- **Prywatne przechowywanie tymczasowe i archiwum:** przesłane archiwa trafiają do prywatnej pamięci tymczasowej dostępnej tylko dla dewelopera Panel Assistant. Są z niej automatycznie usuwane po 60 dniach. Mogą pozostać w prywatnym archiwum firmware projektu, aby utrzymać obsługę Twojego panelu.
- **Domyślnie tylko zapis lokalny:** bez `--upload-key` lub `--upload-url` skrypt zapisuje plik `.tar` wyłącznie na Twoim komputerze.

## 1. Uzyskaj klucz do przesłania zrzutu

Aby przesłać zrzut bezpośrednio, z pominięciem limitów rozmiaru usług udostępniania plików, wyślij deweloperowi Panel Assistant prywatną wiadomość na [Discordzie](https://panel-assistant.io/go/discord) z marką i modelem panelu. Otrzymasz tymczasowy klucz do przesyłania (na przykład `PA-XXXX-XXXX`).

- Każdy klucz jest ważny przez **7 dni** i umożliwia do **5 prób przesłania**. Jeśli połączenie się zerwie, możesz spróbować ponownie z tym samym kluczem.
- Skrypt tworzy lokalne archiwum `.tar` i oblicza jego skrót przed pobraniem adresu URL do przesłania. Nieudane połączenie ADB nie zużywa żadnej próby.

## 2. Połącz się z panelem przez ADB

Upewnij się, że na panelu włączono debugowanie ADB i że `adb devices` wyświetla panel po połączeniu przez USB lub sieć. Jeśli włączasz debugowanie po raz pierwszy, zobacz [Przygotowanie panelu](/pl/install/prepare-a-panel/).

## 3. Uruchom skrypt zrzutu

### Linux, macOS i Windows (Git Bash)

Uruchom poniższe polecenie, zastępując `<KEY>` kluczem otrzymanym na Discordzie.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

### Wolne połączenie (`--lite`)

Pełny zrzut firmware może zajmować od 500 MiB do 2 GiB, zależnie od panelu. Przy wolnym połączeniu użyj `--lite`, aby zebrać mniejszy zestaw o rozmiarze ok. 100–250 MiB (diagnostykę sprzętu, właściwości, `etc/`, `framework/`, biblioteki HAL, WebView i podstawowe systemowe pliki APK).

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

### Sprawdź archiwum lokalnie przed przesłaniem

Aby sprawdzić archiwum na swoim komputerze, zanim cokolwiek prześlesz, uruchom skrypt bez opcji przesyłania i z `--split-mb 0`. Skrypt zapisze wtedy jeden plik `.tar`, bez dzielenia dużego archiwum na części.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Zewnętrzne archiwum `.tar` zawiera `probe/*.txt` oraz zagnieżdżone archiwa (`probe/devicetree.tar.gz` i `fs/*.tar.gz` lub `fs/*.tar.zst`). Polecenie `tar -tf` uruchomione na zewnętrznym archiwum pokazuje tylko ścieżki tego poziomu. Wypakuj je do pustego katalogu, aby przeczytać `probe/*.txt` (w tym `dumpsys_*.txt`) i wyświetlić zawartość zagnieżdżonych archiwów przed przesłaniem.

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
tar -tzf inspect/*/probe/devicetree.tar.gz
```

Jeśli zawartość Ci odpowiada, możesz przesłać dokładnie ten plik `.tar` bez ponownego tworzenia zrzutu ani użycia `adb`.

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

To samo polecenie `--retry-upload` ponawia nieudane przesłanie istniejącego lokalnego archiwum bez ponownego tworzenia zrzutu panelu. Każde ponowienie zużywa jedną z 5 prób dostępnych dla klucza.

## Konfiguracja w Windows (Git Bash)

Nie uruchamiaj `curl ... | bash` bezpośrednio w Windows PowerShell ani w wierszu polecenia (`cmd.exe`). Windows PowerShell używa aliasu `curl` dla `Invoke-WebRequest` i nie udostępnia `bash`.

1. Zainstaluj **Git for Windows** (z Git Bash i `curl`) oraz **Android Platform-Tools** (`adb`) z okna PowerShell lub Terminala.

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

2. Otwórz **Git Bash** z menu Start. Wykonaj kolejne polecenia właśnie tam, poza PowerShell i `cmd.exe`.
3. Sprawdź, czy `adb devices` widzi panel, a następnie uruchom polecenie podane wyżej dla Linuxa, macOS i Git Bash.

Działa również Podsystem Windows dla systemu Linux (WSL). Skrypt automatycznie użyje windowsowego `adb.exe`, jeśli `adb` nie jest zainstalowane wewnątrz WSL.
