---
title: Odzyskiwanie dostępu do zawieszonego panelu
description: Jak odzyskać dostęp do zawieszonego panelu ściennego z Androidem, zaczynając od bezpieczeństwa elektrycznego i metod bez kasowania danych.
sidebar:
  label: Odzyskiwanie dostępu do zawieszonego panelu
  order: 4
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Czarny ekran, zawieszony ekran główny lub zatrzymana aktualizacja? Najpierw przeczytaj poniższe zasady bezpieczeństwa.

Podłącz klawiaturę USB i wypróbuj [opcję A](#option-a-plug-in-a-usb-keyboard). Jeśli to nie pomoże, skorzystaj z [opcji B](#option-b-recover-over-adb) z komputerem.

<a id="safety-and-cables-first"></a>

## Najpierw bezpieczeństwo i przewody

:::danger
**Odłącz zasilanie sieciowe wyłącznikiem nadprądowym** i wyjmij panel z puszki ściennej. Zrób to, zanim otworzysz tylną pokrywę lub podłączysz do panelu przewód USB z komputera. Jeśli port USB panelu jest za płytą przyłączeniową zasilania sieciowego, nigdy nie podłączaj jednocześnie zasilania sieciowego i USB z komputera.
:::

- **Użyj przewodu USB obsługującego przesyłanie danych.** Komputer nie wykryje panelu przez przewód służący wyłącznie do ładowania.
- **Podłącz komputer do portu OTG.** Często jest to USB-C lub zagłębiony port micro-USB.

<a id="stage-1-rescue-without-wiping"></a>

## Etap 1. Odzyskiwanie bez kasowania danych

<a id="option-a-plug-in-a-usb-keyboard"></a>

### Opcja A. Podłącz klawiaturę USB

Podłącz dowolną standardową klawiaturę USB do portu USB lub OTG panelu. W razie potrzeby użyj przejściówki.

- **`Win + I`**: otwiera ustawienia Androida (Android 14 i nowsze).
- **`Win + N`**: na starszych panelach rozwija obszar powiadomień. Następnie kliknij ikonę koła zębatego, aby otworzyć ustawienia.
- **`Alt + Tab`**: przełącza z zawieszonej aplikacji na inną.
- **`Win + Backspace`** i **`Win + Enter`**: odpowiednio Wstecz i Ekran główny.
- **Strzałki w górę i w dół** oraz **Enter**: umożliwiają poruszanie się po menu Android Recovery.

<a id="option-b-recover-over-adb"></a>

### Opcja B. Odzyskaj dostęp przez ADB

ADB przesyła polecenia z komputera do panelu. Zainstaluj na komputerze pakiet Android Platform Tools (`adb`):

- **Windows**: pobierz [archiwum ZIP Platform Tools](https://developer.android.com/tools/releases/platform-tools). Rozpakuj je do `C:\platform-tools`, a następnie otwórz **PowerShell** w tym folderze.
- **macOS**: uruchom w Terminalu `brew install --cask android-platform-tools`.
- **Linux (Debian/Ubuntu)**: uruchom `sudo apt install adb fastboot`.

Jeśli w ustawieniach samego panelu jest włączona opcja **Pozostaw ADB wyłączone**, wyłącz ją. Gdy panel jest połączony z Home Assistant, opcja ta blokuje ADB zarówno przez sieć, jak i przez USB.

Wybierz i wykonaj **jeden** z poniższych bloków poleceń, zależnie od komputera i rodzaju połączenia. Ustawia on zmienną `TARGET`, której używają kolejne polecenia. Adres IP panelu znajdziesz na liście urządzeń routera.

Na tych panelach ADB przez sieć działa już od rozruchu:

- Smatek S9E w wersjach `1.0.2` i `1.1.0`
- Sunworld YC-SM55P z Androidem 14 `V0.02` (ADB przez USB też jest włączone)
- ZHICAI SMT1019 V2.0
- Sonoff NSPanel Pro z włączonym trybem programisty

Na każdym innym panelu otwórz ustawienia za pomocą [opcji A](#option-a-plug-in-a-usb-keyboard), a następnie [włącz debugowanie](/pl/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

**macOS i Linux, przez sieć:**

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS i Linux, przez USB-OTG:**

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows PowerShell, przez sieć:**

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows PowerShell, przez USB-OTG:**

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Obok identyfikatora panelu powinno widnieć `device`. Jeśli widnieje `unauthorized`, dotknij **Zezwól** na ekranie panelu. Jeśli lista jest pusta, sprawdź ponownie przewód i port OTG.

Wykonaj tylko grupę poleceń pasującą do objawu. Żadne z tych poleceń nie usuwa danych aplikacji.

W systemie Windows użyj `.\adb.exe -s $TARGET` zamiast `adb -s "$TARGET"` oraz `$VAR = "value"` zamiast `VAR=value`.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Find a package name: apps added to the panel, then disabled apps
adb -s "$TARGET" shell pm list packages -3
adb -s "$TARGET" shell pm list packages -d

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3   # replace with your panel's own launcher package
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
# List the home screens on this panel, then put the right one in HOME_ACTIVITY
adb -s "$TARGET" shell cmd package query-activities --brief -a android.intent.action.MAIN -c android.intent.category.HOME
HOME_ACTIVITY=com.android.launcher3/.uioverrides.QuickstepLauncher   # replace with your panel's own home screen
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

<a id="removing-a-broken-app-or-standalone-webview-update"></a>

## Usuwanie wadliwej aplikacji lub samodzielnej aktualizacji WebView

Odinstalowanie **trwale usuwa lokalne ustawienia i dane tej aplikacji**. Najpierw spróbuj użyć opisanego powyżej `pm disable-user`. Odinstaluj tylko wadliwą aplikację innego producenta lub samodzielną aktualizację WebView, jeśli nie musisz zachować jej danych.

Aby usunąć sam Panel Assistant, wybierz zamiast tego **Usuń z tego panelu** w Home Assistant. Najpierw przeczytaj, [co sprawdzić przed usunięciem](/pl/manage/removal-risks/).

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

<a id="stage-2-vendor-recovery-routes"></a>

## Etap 2. Tryby odzyskiwania producenta

Korzystaj z tych metod tylko wtedy, gdy metody z etapu 1 nie pozwalają uzyskać dostępu do panelu. **Przywrócenie ustawień fabrycznych lub wgranie pełnego obrazu usuwa dane użytkownika z panelu.**

Na panelach Sonoff, Smatek S9E lub Tuya TPA10 ADB może nadal odpowiadać. Jeśli tak, wykonaj `adb -s "$TARGET" reboot recovery` lub `adb -s "$TARGET" reboot loader`. W przeciwnym razie znajdź swój panel poniżej.

Po przywróceniu firmware poczekaj **od 3 do 5 minut** na pierwszy rozruch Androida i nie odłączaj zasilania. Przerwanie rozruchu może ponownie wywołać pętlę odzyskiwania na płytach Sonoff i Smatek. Przed zamontowaniem panelu z powrotem w puszce ściennej odłącz przewód USB komputera.

<a id="sonoff-nspanel-pro-86p-120p-and-gen2-86"></a>

### Sonoff NSPanel Pro 86P, 120P i Gen2 86

- **Jeśli ADB nie odpowiada:** przerwij rozruch **5 razy, wyłączając zasilanie**, aby rozpocząć przywracanie ustawień fabrycznych. **Spowoduje to usunięcie całej zawartości panelu, w tym Panel Assistant i jego ustawień.** Panel wróci do wersji firmware z partycji odzyskiwania, często starszej wersji, z którą został dostarczony.
  1. Pozostaw obudowę zamkniętą, a USB odłączone. Wyłącz zasilanie, gdy widać logo startowe, zanim Android zakończy ładowanie.
  2. Odczekaj 5 sekund i włącz zasilanie.
  3. Powtórz 5 razy.
- **Odzyskiwanie przez USB (tylko 86P lub 120P):** odłącz zasilanie sieciowe, podłącz USB-OTG i postępuj zgodnie z [uwagami o firmware poszczególnych paneli](/pl/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Nie używaj `rkdeveloptool` na żadnym z tych paneli.
- **Nigdy nie kasuj** `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` ani `misc`.
- **Nigdy nie wgrywaj** plików radia `.gbl` z Gen 1 MG21 na panel Gen2 MG24.

Więcej informacji: [Panele Sonoff](/pl/hardware/panels/sonoff/).

### Smatek S9E

- **Tylko w `1.0.2`:** pięciokrotne wyłączenie zasilania podczas rozruchu uruchamia tryb odzyskiwania. **W `1.1.0` usunięto tę możliwość.**
- **Sprawdź rodzaj zasilania** przed podłączeniem USB-OTG: sieciowe (`100–240 V`) lub PoE/DC (`S9PE-NZ`).
- **Jeśli ADB nie odpowiada:** odłącz zasilanie sieciowe i przywróć pełny fabryczny obraz `.img` przez USB-OTG za pomocą [`RKDevTool` w systemie Windows](#setting-up-rockchip-tools-rockchip-panels-only). Poproś pomoc techniczną Smatek o obraz dokładnie do twojego modelu.
- **W `1.1.0` zachowaj co najmniej 100 MB wolnego miejsca w `/data`.** Jeśli miejsca będzie mniej, `storage_detection.sh` może wyczyścić `/data`, gdy rozruch nie zakończy się w ciągu 180 sekund.
- **Nigdy nie kasuj** `vendor_storage`, `security`, `trust` ani `baseparameter`.

Więcej informacji: [Smatek S9E](/pl/hardware/panels/smatek/s9e/).

<a id="zhicai-smt1019-electron-wf2489t-and-smt156"></a>

### ZHICAI SMT1019, Electron WF2489T i SMT156

**Nigdy nie kasuj ani nie formatuj partycji `updatekey`.**

1. Skonfiguruj [narzędzia Rockchip](#setting-up-rockchip-tools-rockchip-panels-only).
2. Jeśli ADB nadal odpowiada, kliknij **Przełącz** w `RKDevTool` lub wykonaj `adb -s "$TARGET" reboot loader`.
3. Jeśli nie, przytrzymaj zagłębiony **przycisk aktualizacji w otworze obudowy** spinaczem lub kluczykiem do tacki SIM podczas podłączania USB-OTG do komputera. Zwolnij przycisk, gdy `RKDevTool` wyświetli `Found One LOADER Device` lub `rkdeveloptool ld` zwróci `Loader`.
4. W systemie Windows za pomocą `RKDevTool` (`Upgrade Firmware`) wgraj pełny fabryczny obraz `.img` od dostawcy przeznaczony dokładnie do tego modelu.

Więcej informacji: [Electron WF2489T](/pl/hardware/panels/electron/wf2489t/).

### Electron WF1589T

Jeśli ADB odpowiada, możesz [przywrócić własną kopię zapasową](/pl/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore). W przeciwnym razie nie ma znanej metody odzyskiwania.

### Sunworld / Portworld YC-SM55P

- **Jeśli ADB nie odpowiada:** odłącz zasilanie i otwórz tylną pokrywę. Przytrzymaj wewnętrzny przełącznik `RECOVERY` podczas włączania zasilania przez USB-OTG, aby wejść w tryb Loader/Recovery. Przełącznik `MASKROM` służy do niskopoziomowego odzyskiwania urządzeń z układami Rockchip.
- **Nie da się zainstalować 32-bitowych pakietów APK.** To normalne, ponieważ Android 14 `V0.02` obsługuje wyłącznie `arm64-v8a`.

Więcej informacji: [Sunworld YC-SM55P](/pl/hardware/panels/sunworld/yc-sm55p/).

### Tuya TPA10

- **Nie naciskaj zagłębionego przycisku w otworze obudowy.**
- **Aby wejść do Android Recovery:** przytrzymaj **fizyczny przycisk w prawym dolnym rogu** podczas włączania zasilania z **naściennej płyty przyłączeniowej**.
- **Aby wejść w tryb Rockchip Loader:** zdejmij panel z naściennej płyty przyłączeniowej. Przytrzymaj ten sam przycisk podczas podłączania **tylko zasilania USB-C**. Następnie użyj `RKDevTool` przez USB-C OTG lub [przywróć własną kopię zapasową](/pl/hardware/guides/firmware-backup-and-restore/#if-you-ever-need-to-restore).
- **Nigdy nie kasuj `vendor_storage`.** Nigdy nie łącz obrazów `boot`, `dtbo` i `vbmeta` z różnych rewizji sprzętu.
- **Przed zaakceptowaniem aktualizacji producenta** sprawdź [stronę TPA10](/pl/hardware/panels/tuya/tpa10/). Aktualizacje producenta `2.9.604` i `3.x` zastępują kompilację `2.6.8`.

<a id="shelly-wall-display-family"></a>

### Rodzina Shelly Wall Display

- **Jeśli panel jest w sieci:** użyj funkcji resetowania na urządzeniu Shelly lub lokalnego żądania HTTP `POST /rpc/Shelly.FactoryReset`.
- **Jeśli ADB odpowiada:** wyłącz lub usuń wadliwą aplikację i włącz ponownie `cloud.shelly.stargate`.
- **W firmware `2.8.6` i `2.8.7`:** przywrócenie ustawień fabrycznych **nie** cofa `/system/priv-app` do wersji `2.8.5`. Usunięto `Shelly.UninstallAllUpdates`.
- Shelly nie publikuje oficjalnych pełnych obrazów fabrycznych do odzyskiwania dla Rockchip ani MediaTek.
- **V2 / X2i:** pięciokrotne przerwanie rozruchu przez wyłączenie zasilania **nie** uruchamia trybu odzyskiwania.
- **Nigdy nie kopiuj** partycji `security` ani `trust` między urządzeniami.

Więcej informacji: [Panele Shelly Wall Display](/pl/hardware/panels/shelly/).

<a id="meta-portal-family"></a>

### Rodzina Meta Portal

**Nie przywracaj ustawień fabrycznych działającego Meta Portal**, dopóki nie potwierdzisz, że serwery logowania Meta nadal aktywują twoje konto. Reset usuwa konfigurację początkową i zatrzymuje panel na ekranie logowania online do Meta.

Uruchom panel ponownie lub odzyskaj do niego dostęp przez ADB po USB-C (`Settings → Debug → ADB enabled`). Bootloader jest zablokowany, więc nie możesz wgrać obrazu.

Więcej informacji: [Meta Portal](/pl/hardware/panels/meta/).

<a id="lenovo-thinksmart-view-and-amazon-echo-show-lineageos"></a>

### Lenovo ThinkSmart View i Amazon Echo Show (LineageOS)

Dotyczy tylko urządzeń, na których już działa LineageOS.

1. Przytrzymaj przycisk **zwiększania głośności** (lub **zmniejszania głośności**, zależnie od modelu) przy włączaniu zasilania, by wejść do LineageOS Recovery.
2. Wybierz **Zastosuj aktualizację → Zastosuj z ADB**.
3. Wykonaj `adb -s "$TARGET" sideload lineage.zip`. Spowoduje to naprawę systemu bez kasowania twoich danych.

Więcej informacji: [Lenovo ThinkSmart View](/pl/hardware/panels/lenovo/thinksmart-view/) i [Amazon Echo Show](/pl/hardware/panels/amazon/echo-show-5-gen2/).

<a id="setting-up-rockchip-tools-rockchip-panels-only"></a>

### Konfiguracja narzędzi Rockchip (tylko panele Rockchip)

- **Windows**: zainstaluj sterownik Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`), po czym **uruchom ponownie Windows**. Otwórz [`RKDevTool`](/pl/hardware/tools/#rockchip-flashing-and-recovery) (`v3.30`) i poszukaj komunikatu `Found One LOADER Device` lub `Found One MASKROM Device`.
- **Debian lub Ubuntu**: uruchom `sudo apt install rkdeveloptool`.
- **macOS**: skompiluj narzędzie zgodnie z opisem w sekcji [Konfiguracja rkdeveloptool](/pl/hardware/guides/firmware-backup-and-restore/#setting-up-rkdeveloptool).

W macOS i Linuksie po podłączeniu panelu polecenie `rkdeveloptool ld` wyświetla `Loader` lub `Maskrom`. Narzędzie nie umożliwia wgrania pełnego obrazu fabrycznego. Użyj do tego `RKDevTool` w systemie Windows.

Zanim zapiszesz choćby jedną partycję, przeczytaj poradnik [Kopia zapasowa i przywracanie firmware](/pl/hardware/guides/firmware-backup-and-restore/). Nigdy nie kasuj `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` ani `updatekey` i nie wgrywaj tych partycji z innego panelu.

Jeśli żadna z tych metod nie działa, zobacz [Wymiana uszkodzonego panelu](/pl/manage/replace-a-panel/).
