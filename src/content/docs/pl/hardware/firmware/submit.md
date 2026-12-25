---
title: Prześlij zrzut firmware
description: Utwórz przez ADB zrzut firmware Androida w trybie tylko do odczytu i prześlij go prywatnie, aby pomóc dodać obsługę nowego panelu ściennego.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Jeśli Panel Assistant nie obsługuje Twojego panelu z Androidem, prześlij nam jego firmware. Zrób to również wtedy, gdy brakuje obsługi czujników, przekaźników, przycisków, diod LED lub regulacji jasności.

Skrypt tylko odczytuje dane z panelu i niczego na nim nie zmienia. Pomija Twoje pliki osobiste, hasła i konta oraz usuwa rozpoznane numery seryjne i adresy sieciowe. Może jednak przeoczyć niektóre numery i adresy, a jego raporty mogą zawierać nazwę aplikacji otwartej na panelu.

Dla pewności [najpierw sprawdź plik](#check-the-file-before-you-upload).

Tylko deweloper Panel Assistant może otworzyć przesłany plik. Usługa przechowywania plików usuwa go po 60 dniach, ale deweloper może zachować prywatną kopię.

<a id="1-get-a-submission-key"></a>

## 1. Uzyskaj klucz do przesłania zrzutu

Wyślij deweloperowi Panel Assistant prywatną wiadomość na [Discordzie](https://panel-assistant.io/go/discord) i podaj markę oraz model panelu. Domyślnie otrzymany klucz jest ważny przez **7 dni** i pozwala na **5 prób przesłania**.

<a id="2-connect-your-panel-over-adb"></a>

## 2. Połącz się z panelem przez ADB

[Włącz debugowanie ADB](/pl/install/prepare-a-panel/), a następnie [połącz się przez USB lub sieć](/pl/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

**Zanim otworzysz panel lub podłączysz kabel USB, odłącz zasilanie sieciowe panelu za pomocą wyłącznika nadprądowego.** Nigdy nie podłączaj panelu jednocześnie do zasilania sieciowego i portu USB komputera. W przypadku Sonoff NSPanel Pro 120P połącz się przez sieć, ponieważ połączenie przez USB może spowodować usunięcie aplikacji i ustawień panelu.

W systemie macOS lub Linux najpierw [zainstaluj `adb`](/pl/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

W systemie Windows najpierw wykonaj poniższe polecenia w programie PowerShell:

```powershell
winget install Git.Git
winget install Google.PlatformTools
```

Następnie otwórz **Git Bash** z menu Start i wykonaj w nim wszystkie poniższe polecenia. Nie używaj do tego programu PowerShell ani wiersza polecenia. Skrypt z kroku 3 działa również w Podsystemie Windows dla systemu Linux (WSL).

Sprawdź, czy panel jest na liście:

```bash
adb devices
```

<a id="3-run-the-script"></a>

## 3. Uruchom skrypt

Zastąp `<KEY>` swoim kluczem. Skrypt zapisze plik `.tar` w folderze, z którego go uruchomisz, wyświetli pełną ścieżkę do pliku, a następnie go prześle:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --upload-key "<KEY>"
```

Plik może zajmować od 500 MiB do 2 GiB. Przy wolnym połączeniu prześlij mniejszy zestaw danych o rozmiarze około 100–250 MiB:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --lite --upload-key "<KEY>"
```

Jeśli przesyłanie się nie powiedzie, [prześlij zapisany plik ponownie](#upload-a-saved-file).

<a id="check-the-file-before-you-upload"></a>

## Sprawdź plik przed przesłaniem

Najpierw wykonaj krok 2. Poniższe polecenie zapisze na komputerze jeden plik `.tar` i niczego nie prześle:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --split-mb 0
```

Wypakuj archiwum, podając nazwę swojego pliku:

```bash
mkdir inspect && tar -xf "./fw-example-panel-full.tar" -C inspect
ls -la inspect/*/probe/
```

Przeczytaj pliki `.txt` w folderze `probe`. Zawierają one szczegółowe dane odczytane z panelu. Archiwa w folderach `probe` i `fs` zawierają opis sprzętu panelu i pliki systemowe. Następnie [prześlij zapisany plik](#upload-a-saved-file).

Jeśli masz już dostęp do konta root na panelu, [skrypt](https://github.com/panel-assistant/android/blob/main/tools/dump-android-firmware.sh) kopiuje również partycje rozruchowe.

<a id="upload-a-saved-file"></a>

## Prześlij zapisany plik

Podaj nazwę swojego pliku i swój klucz:

```bash
curl -fsSL https://panel-assistant.io/go/dump-firmware | bash -s -- --retry-upload "./fw-example-panel-full.tar" --upload-key "<KEY>"
```

Spowoduje to rozpoczęcie przesyłania od nowa bez ponownego kopiowania danych z panelu. Możesz użyć tego samego klucza. Każde ponowienie zużywa jedną próbę przesłania.
