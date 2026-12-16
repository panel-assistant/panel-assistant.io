---
title: Odzyskiwanie dostępu do zawieszonego panelu
description: Proste instrukcje odzyskiwania dostępu do paneli ściennych z Androidem bez przycisków, od zasad bezpieczeństwa elektrycznego i metod bez kasowania danych po tryby odzyskiwania producenta.
sidebar:
  label: Odzyskiwanie dostępu do zawieszonego panelu
  order: 4
---

Większość poradników odzyskiwania Androida zaczyna się od „przytrzymaj przyciski zmniejszania głośności i zasilania”. Panele ścienne rzadko mają te przyciski, więc gdy ekran robi się czarny, launcher się zawiesza lub aktualizacja staje w miejscu, łatwo uznać, że sprzęt uległ awarii.

W większości przypadków sprzęt jest sprawny. Zacznij od poniższych zasad bezpieczeństwa, a potem wypróbuj metody bez kasowania danych. Usuń aplikację wraz z jej danymi lub użyj trybu odzyskiwania producenta tylko wtedy, gdy inaczej nie możesz uzyskać dostępu do panelu.

:::caution
Poradnik dotyczy odzyskiwania dostępu przez właściciela przy użyciu standardowych narzędzi Androida, klawiatury USB i trybów odzyskiwania udostępnianych przez producenta. Nie obejmuje odblokowywania bootloadera, uzyskiwania dostępu root ani omijania zabezpieczeń producenta.
:::

## Najpierw zasilanie i przewody

Przed użyciem narzędzi do odzyskiwania zadbaj o bezpieczeństwo zasilania i sprawdź przewód USB.

:::danger
**Wyłącz wyłącznik nadprądowy** i wyjmij panel z puszki ściennej, zanim otworzysz tylną pokrywę lub podłączysz przewód USB do komputera. Jeśli port USB panelu jest za płytą przyłączeniową zasilania sieciowego, nigdy nie podłączaj jednocześnie zasilania sieciowego i USB z komputera.
:::

- **Użyj przewodu USB obsługującego przesyłanie danych.** Przewody służące wyłącznie do ładowania to najczęstsza przyczyna niewykrywania panelu przez komputer. W razie wątpliwości przetestuj najpierw przewód z telefonem i sprawdź, czy przesyła dane.
- **Użyj portu OTG.** Wiele paneli ściennych ma port USB przeznaczony wyłącznie do podłączania urządzeń peryferyjnych (tryb hosta) i osobny port **OTG** (często USB-C lub zagłębiony micro-USB) do komunikacji z komputerem. Podłącz komputer do portu OTG.

## Etap 1. Odzyskiwanie bez kasowania danych

W większości przypadków panel ścienny przestaje reagować z powodu problemu z oprogramowaniem: zawieszonego launchera innego producenta, wadliwej aktualizacji WebView, wyłączonej aplikacji ekranu głównego lub błędnego ustawienia rozmiaru obrazu. Android często nadal działa w tle. Zacznij od tych odwracalnych metod, bez usuwania danych aplikacji ani flashowania firmware.

### Opcja A. Podłącz klawiaturę USB (bez komputera)

Jeśli ekran dotykowy nie reaguje lub ADB jest wyłączone, podłącz standardową klawiaturę USB do portu USB lub OTG panelu. W razie potrzeby użyj przejściówki USB-A na USB-C.

- **`Win + I`** otwiera bezpośrednio ustawienia Androida (Android 10 i nowsze).
- **`Win + N`** rozwija obszar powiadomień, skąd można otworzyć ustawienia ikoną koła zębatego.
- **`Alt + Tab`** przełącza z zawieszonej aplikacji na inną.
- **`Esc`** i **`Win + Enter`** odpowiadają funkcjom Wstecz i Ekran główny.
- **W trybie Android Recovery** użyj **strzałek w górę i w dół** oraz klawisza **Enter** do poruszania się po menu, gdy panel nie ma przycisków głośności ani zasilania.

### Opcja B. Odzyskaj dostęp przez ADB z komputera

Zainstaluj na komputerze bezpłatny pakiet Android Platform Tools (`adb`) od Google.

- **Windows**. Pobierz oficjalne [archiwum ZIP Android SDK Platform Tools](https://developer.android.com/tools/releases/platform-tools), rozpakuj je do folderu o prostej ścieżce, np. `C:\platform-tools`, i otwórz w nim **PowerShell**.
- **macOS**. Uruchom w Terminalu `brew install --cask android-platform-tools`.
- **Linux (Debian/Ubuntu)**. Uruchom `sudo apt install adb fastboot`.

Następnie połącz się z panelem i zapisz jego dokładny identyfikator w `TARGET` (lub `$TARGET` w PowerShell). Dzięki temu każde polecenie trafi tylko do tego panelu, nawet jeśli podłączono inne urządzenie z Androidem. Wykonaj na komputerze **jeden** z bloków poleceń odpowiednich dla połączenia sieciowego lub USB-OTG.

**macOS i Linux (Terminal), przez sieć**. Sieciowe ADB działa już przy rozruchu na Smatek S9E, Sunworld YC-SM55P z Androidem 14 V0.02, ZHICAI SMT1019 V2.0 oraz Sonoff NSPanel Pro z włączonym trybem programisty.

```bash
PANEL_IP=192.168.1.50        # replace with your panel's IP address
TARGET="$PANEL_IP:5555"
adb connect "$TARGET"
adb devices
```

**macOS i Linux (Terminal), przez USB-OTG**. Najpierw wykonaj `adb devices`, by odczytać numer seryjny USB panelu, a następnie ustaw `TARGET`.

```bash
adb devices
TARGET=YOUR_USB_SERIAL       # replace with the serial printed by adb devices
```

**Windows (PowerShell w folderze `C:\platform-tools`), przez sieć**.

```powershell
$PANEL_IP = "192.168.1.50"   # replace with your panel's IP address
$TARGET = "${PANEL_IP}:5555"
.\adb.exe connect $TARGET
.\adb.exe devices
```

**Windows (PowerShell w folderze `C:\platform-tools`), przez USB-OTG**. Najpierw wykonaj `.\adb.exe devices`, by odczytać numer seryjny USB panelu, a następnie ustaw `$TARGET`.

```powershell
.\adb.exe devices
$TARGET = "YOUR_USB_SERIAL"  # replace with the serial printed by adb devices
```

Sprawdź, czy obok identyfikatora panelu widnieje `device` (nie `unauthorized`). Jeśli widnieje `unauthorized`, dotknij **Zezwól** na ekranie panelu. Jeśli lista jest pusta, sprawdź ponownie przewód i port OTG.

Gdy panel odpowie, wykonaj tylko odwracalne polecenie pasujące do objawu. W Windows PowerShell zamiast `adb -s "$TARGET"` i `VAR=value` użyj odpowiednio `.\adb.exe -s $TARGET` i `$VAR = "value"`. Żadne z tych poleceń nie usuwa danych aplikacji.

```bash
# Wake a stuck black screen and raise brightness
adb -s "$TARGET" shell input keyevent 224
adb -s "$TARGET" shell settings put system screen_brightness 180

# Open Android Settings directly, bypassing a broken launcher
adb -s "$TARGET" shell am start -a android.settings.SETTINGS

# Undo a bad display size or density override
adb -s "$TARGET" shell wm size reset && adb -s "$TARGET" shell wm density reset

# Temporarily disable a misbehaving third-party app or launcher (keeps its data; reversible with pm enable)
BROKEN_PKG=com.example.launcher   # replace with the misbehaving package name
adb -s "$TARGET" shell pm disable-user --user 0 "$BROKEN_PKG"

# Re-enable a disabled stock launcher or restore a working home app
STOCK_LAUNCHER=com.android.launcher3
HOME_ACTIVITY=com.android.launcher3/.Launcher
adb -s "$TARGET" shell pm enable "$STOCK_LAUNCHER"
adb -s "$TARGET" shell cmd package set-home-activity "$HOME_ACTIVITY"

# Re-enable the stock system WebView
adb -s "$TARGET" shell pm enable com.android.webview
```

## Usuwanie wadliwej aplikacji lub samodzielnej aktualizacji WebView (kasuje dane tej aplikacji)

:::caution
`adb uninstall` **trwale usuwa lokalne ustawienia i dane tej aplikacji**. Najpierw spróbuj użyć opisanego powyżej `pm disable-user`. Odinstaluj tylko wadliwą aplikację innego producenta lub samodzielną aktualizację WebView, jeśli nie musisz zachować jej danych. Aby usunąć sam Panel Assistant, wybierz **Usuń z tego panelu** w Home Assistant. Zobacz [Zanim usuniesz ha-paneld](/pl/manage/removal-risks/).
:::

```bash
# Permanently remove a broken third-party app or standalone WebView update and its data
BROKEN_PKG=com.example.brokenapp   # replace with the exact package name to remove
adb -s "$TARGET" uninstall "$BROKEN_PKG"
```

## Etap 2. Tryby odzyskiwania producenta

Korzystaj z tych metod tylko wtedy, gdy nie da się uzyskać dostępu do panelu w etapie 1. Przywrócenie ustawień fabrycznych lub wgranie pełnego obrazu usuwa dane użytkownika z panelu.

### Konfiguracja narzędzi Rockchip (tylko panele Rockchip)

Większość wymienionych poniżej paneli ściennych ma procesor Rockchip. Tych narzędzi potrzebujesz tylko wtedy, gdy panel jest niedostępny przez ADB i przywracasz oficjalny fabryczny obraz firmware przez USB-OTG.

- **Windows**. Zainstaluj sterownik Rockchip `DriverAssitant_v5.1.1` (`DriverInstall.exe`), po czym **uruchom ponownie Windows**. Do ponownego uruchomienia Windows może niepoprawnie przypisywać sterownik urządzeniu USB Rockchip. Po restarcie uruchom `RKDevTool` (`v3.30`) i poszukaj komunikatu `Found One LOADER Device` (lub `Found One MASKROM Device`) w dolnym pasku stanu.
- **macOS i Linux**. Zainstaluj `rkdeveloptool` (`brew install rkdeveloptool` lub `sudo apt install rkdeveloptool`) i sprawdź wykrywanie poleceniem `rkdeveloptool ld`. Po podłączeniu narzędzie wyświetla `Loader` lub `Maskrom`.

Po przywróceniu firmware poczekaj **od 3 do 5 minut** na pierwszy rozruch Androida i nie odłączaj zasilania. Przerwanie zasilania przy pierwszym rozruchu może ponownie wywołać pętlę odzyskiwania na płytach Sonoff i Smatek. Przed zamontowaniem panelu z powrotem w puszce ściennej odłącz przewód USB komputera.

### Odzyskiwanie według rodziny panelu

| Rodzina paneli                                                                                                                                           | Przyciski lub przełączniki                                                                | Przejście do trybu odzyskiwania bez standardowych przycisków                                                                                                                                                                                                                     | Bootloader lub przywracanie fabryczne                                                                                                                                                                                                                                                                                         | Ważne ostrzeżenia                                                                                                                                                                                                                                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **[Sonoff NSPanel Pro 86P, 120P i Gen2 86](/pl/hardware/panels/sonoff/)**                                                                                | Brak przycisków na przedniej ramce                                                        | **5 przerwanych rozruchów.** Wyłącz zasilanie, gdy widać logo startowe, zanim Android zakończy ładowanie. Odczekaj 5 sekund i włącz zasilanie. Powtórz cykl 5 razy, by wejść do trybu Recovery.                                                                                  | Gdy panel odpowiada przez ADB, użyj `adb -s "$TARGET" reboot recovery` lub `adb -s "$TARGET" reboot loader`. W przeciwnym razie odłącz zasilanie sieciowe, podłącz USB-OTG i użyj narzędzi Rockchip lub zajrzyj do [uwag o firmware poszczególnych paneli](/pl/hardware/guides/firmware-backup-and-restore/#per-panel-notes). | Nigdy nie kasuj `STSN`, `keypart`, `smatek`, `security`, `trust`, `vendor_storage` ani `misc`. Zawierają numery seryjne, klucze, adresy MAC i dane o stanie przekaźników Gen2 zachowywane między uruchomieniami. Nigdy nie wgrywaj plików radia `.gbl` z Gen 1 MG21 na panel Gen2 MG24.                                                                      |
| **[Smatek S9E](/pl/hardware/panels/smatek/s9e/)**                                                                                                        | Cztery przyciski funkcyjne z przodu, bez kombinacji głośności i zasilania do odzyskiwania | **Sieciowe ADB (`:5555`) działa od każdego rozruchu** w `1.0.2` i `1.1.0`, więc najpierw wypróbuj `adb connect "$TARGET"`. W `1.0.2` można też wejść do odzyskiwania po 5 przerwanych rozruchach. **W `1.1.0` usunięto tę możliwość**.                                           | Gdy panel odpowiada przez ADB, użyj `adb -s "$TARGET" reboot recovery` lub `adb -s "$TARGET" reboot loader`. W przeciwnym razie odłącz zasilanie sieciowe i przywróć fabryczny obraz `.img` przez USB-OTG przy użyciu `RKDevTool` lub `rkdeveloptool`.                                                                        | Sprawdź, czy egzemplarz jest zasilany z sieci (`100–240 V`), czy przez PoE/DC (`S9PE-NZ`). Odłącz zasilanie sieciowe przed podłączeniem USB-OTG. W `1.1.0` zachowaj co najmniej 100 MB wolnego miejsca w `/data`, aby `storage_detection.sh` nie wyczyścił automatycznie `/data`. Nigdy nie kasuj `vendor_storage`, `security`, `trust` ani `baseparameter`. |
| **[ZHICAI SMT1019, Electron WF2489T i SMT156](/pl/hardware/panels/electron/wf2489t/)**                                                                   | Zagłębiony **przycisk aktualizacji w otworze obudowy**                                    | Przytrzymaj ten przycisk kluczykiem do tacki SIM lub spinaczem podczas podłączania USB-OTG do komputera. Zwolnij przycisk, gdy `RKDevTool` wyświetli `Found One LOADER Device` lub `rkdeveloptool ld` zwróci `Loader`.                                                           | W trybie Loader wgraj pełny fabryczny obraz `.img` przez `RKDevTool` (`Upgrade Firmware`) lub `rkdeveloptool`. Jeśli panel nadal odpowiada przez ADB, kliknij **Switch** w `RKDevTool` lub wykonaj `adb -s "$TARGET" reboot loader`.                                                                                          | **Nigdy nie kasuj ani nie formatuj partycji `updatekey`.** Zawiera fabryczną kalibrację zbliżenia i pliki licencji DSP mikrofonu. W Windows uruchom system ponownie po instalacji `DriverAssitant_v5.1.1`.                                                                                                                                                   |
| **[Sunworld / Portworld YC-SM55P](/pl/hardware/panels/sunworld/yc-sm55p/)**                                                                              | Przełączniki na wewnętrznej płytce (`RECOVERY`, `MASKROM`, `RESET`)                       | **ADB przez USB i ADB sieciowe (`:5555`) działa od rozruchu** na Androidzie 14 `V0.02`, więc zacznij od etapu 1.                                                                                                                                                                 | Odłącz zasilanie, otwórz tylną pokrywę i przytrzymaj przełącznik `RECOVERY` na płytce podczas włączania zasilania przez USB-OTG, aby wejść w tryb Loader/Recovery. Do niskopoziomowego odzyskiwania Rockchip użyj przełącznika `MASKROM`.                                                                                     | Android 14 `V0.02` jest wyłącznie 64-bitowy (tylko `arm64-v8a`). Brak możliwości instalacji 32-bitowego APK jest spodziewany i nie świadczy o awarii.                                                                                                                                                                                                        |
| **[Tuya TPA10](/pl/hardware/panels/tuya/tpa10/)**                                                                                                        | Przycisk zwiększania głośności (`vol-up`) i zasilania na krawędzi                         | Przytrzymaj **fizyczny przycisk w prawym dolnym rogu** podczas włączania zasilania z **naściennej płyty przyłączeniowej**, by wejść do Android Recovery, lub podczas podłączania **tylko zasilania USB-C** po odłączeniu od płyty naściennej, by wejść do trybu Rockchip Loader. | Jeśli panel odpowiada przez ADB, użyj `adb -s "$TARGET" reboot recovery` lub `adb -s "$TARGET" reboot loader`. Możesz też użyć `RKDevTool` lub `rkdeveloptool` przez USB-C OTG.                                                                                                                                               | Nigdy nie kasuj `vendor_storage` ani nie łącz niepasujących obrazów `boot`, `dtbo` i `vbmeta` z różnych rewizji sprzętu. Aktualizacje producenta `2.9.604` i `3.x` zastępują kompilację `2.6.8`. Sprawdź [stronę TPA10](/pl/hardware/panels/tuya/tpa10/) przed przyjęciem aktualizacji producenta.                                                           |
| **[Rodzina Shelly Wall Display](/pl/hardware/panels/shelly/)**                                                                                           | Brak (z wyjątkiem 4 przycisków bocznych w XL)                                             | Jeśli panel jest osiągalny w sieci, użyj funkcji resetowania na urządzeniu Shelly lub lokalnego żądania HTTP `POST /rpc/Shelly.FactoryReset`. Jeśli panel odpowiada przez ADB, wyłącz lub usuń wadliwą aplikację i włącz ponownie `com.shelly.walldisplay`.                      | Shelly nie publikuje oficjalnych pełnych obrazów fabrycznych do odzyskiwania dla Rockchip ani MediaTek. Firmware V2 / X2i **nie umożliwia** wejścia do odzyskiwania po 5 przerwanych rozruchach.                                                                                                                              | **Ostrzeżenie dla firmware `2.8.6` i `2.8.7`.** Usunięto `Shelly.UninstallAllUpdates`, a reset fabryczny **nie cofa** `/system/priv-app` do `2.8.5`. Nigdy nie kopiuj partycji `security` ani `trust` między urządzeniami.                                                                                                                                   |
| **[Rodzina Meta Portal](/pl/hardware/panels/meta/)**                                                                                                     | Fizyczne przyciski zwiększania i zmniejszania głośności oraz zasilania/wyciszenia         | Przy zawieszeniu oprogramowania użyj ADB przez USB-C (`Settings → Debug → ADB enabled`) lub uruchom ponownie panel fizycznym przyciskiem.                                                                                                                                        | Bootloader jest zablokowany. Właściciel nie ma możliwości wgrania obrazu.                                                                                                                                                                                                                                                     | **Nie przywracaj ustawień fabrycznych działającego Meta Portal**, dopóki nie sprawdzisz, czy serwery logowania Meta nadal aktywują twoje konto. Reset fabryczny usuwa konfigurację początkową i zatrzymuje panel na ekranie logowania online do Meta.                                                                                                        |
| **[Lenovo ThinkSmart View](/pl/hardware/panels/lenovo/thinksmart-view/) i [Amazon Echo Show](/pl/hardware/panels/amazon/echo-show-5-gen2/) (LineageOS)** | Fizyczne przyciski zwiększania i zmniejszania głośności                                   | Przytrzymaj przycisk **zwiększania głośności** (lub **zmniejszania głośności**, zależnie od modelu) przy włączaniu zasilania, by wejść do LineageOS Recovery.                                                                                                                    | Wybierz **Apply update → Apply from ADB** i wykonaj `adb -s "$TARGET" sideload lineage.zip`, by naprawić system bez kasowania danych.                                                                                                                                                                                         | Dotyczy tylko urządzeń z działającym już LineageOS przygotowanym przez właściciela. Nie dotyczy zablokowanego firmware fabrycznego.                                                                                                                                                                                                                          |

## Kopia zapasowa i przywracanie poszczególnych partycji

Jeśli zamierzasz wykonać kopię zapasową lub przywrócić poszczególne partycje obsługiwanego panelu Rockchip, który nadal się uruchamia, najpierw przeczytaj [Kopia zapasowa i przywracanie firmware](/pl/hardware/guides/firmware-backup-and-restore/). Przy odtwarzaniu pojedynczych partycji zamiast pełnego obrazu fabrycznego nigdy nie kasuj `vendor_storage`, `misc`, `baseparameter`, `security`, `trust` ani `updatekey` i nie wgrywaj tych partycji z innych urządzeń.
