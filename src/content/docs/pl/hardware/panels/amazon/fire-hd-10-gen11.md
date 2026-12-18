---
title: 'Amazon Fire HD 10 (11. generacja)'
description: 'Dane sprzętowe i poradnik konfiguracji panelu ściennego dla Amazon Fire HD 10 (11. generacja, 2021, KFTRWI / trona) z Fire OS 7.3.3.1, obejmujący Smart Suspend, Doze, ograniczenia ekranu blokady, Show Mode, umiejscowienie czujnika Halla, ochronę baterii i bezpieczne ograniczanie pakietów producenta.'
vendor: Amazon
model: 'Fire HD 10 (11. gen.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 cala, 1200 × 1920'
support: Nieprzetestowane
root: 'Brak na fabrycznym Fire OS (zablokowany bootloader, SELinux w trybie enforcing); do konfiguracji wystarczy USB ADB'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 w Fire OS 7.3.3.1'
webview_can_reach: 'Zablokowane na com.amazon.webview.chromium; aktualizacje pochodzą wyłącznie z Amazon OTA lub Amazon Appstore (poniżej nowoczesnego progu Home Assistant 2026.12 wynoszącego Chromium 132)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11. gen.)'
  order: 1
sourceCommit: bd5ac5abbd7346dafdbce5edf7ef35db32473cc6
---

:::note
**Nieprzetestowane.** Wszystkie informacje na tej stronie pochodzą ze statycznej analizy fabrycznego Fire OS 7.3.3.1 (`PS7331.4494N`, Android 9 / API 28) oraz opublikowanych specyfikacji sprzętowych; żaden fizyczny egzemplarz nie został jeszcze uruchomiony na naszym stanowisku testowym. W Panel Assistant 1.1 wbudowany profil `amazon-fire-hd-10-trona` automatycznie dopasowuje model `KFTRWI` na płycie `trona`. Nie pasuje on do Fire HD 10 Plus 11. generacji (`KFTRPWI`) ani do innych generacji Fire.
:::

Amazon Fire HD 10 (11. generacja, 2021, model `KFTRWI`, nazwa kodowa `trona`) to konsumencki tablet z ekranem 10,1 cala 1200×1920 oparty na układzie MediaTek MT8183 z 3 GB pamięci RAM, 32 GB wewnętrznej pamięci eMMC, czujnikiem światła otoczenia, akcelerometrem, baterią 6300 mAh, podwójnymi mikrofonami oraz przednią i tylną kamerą. W przeciwieństwie do urządzeń Echo Show z Fire OS, fabryczny Fire OS na Fire HD 10 udostępnia Opcje programistyczne i debugowanie USB, dzięki czemu Panel Assistant można zainstalować bezpośrednio przez USB bez odblokowywania ani ponownego wgrywania oprogramowania tabletu.

Używanie tabletu Fire jako panelu ściennego Home Assistant działającego 24/7 wymaga obejścia kilku domyślnych ustawień Fire OS dotyczących zasilania, ekranu blokady i launchera. Przed zamontowaniem tabletu na ścianie przejdź przez poniższą listę kontrolną [konfiguracji panelu ściennego](#wall-panel-setup-on-fire-os-7331).

## Podsumowanie sprzętowe

|                        |                                                                                                                                                                                             |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Model                  | `KFTRWI` (`ro.product.device=trona`, `ro.product.board=trona`, pakiet `com.amazon.trona.android.os`)                                                                                        |
| SoC                    | MediaTek **MT8183**, 8 rdzeni (4× Arm Cortex-A73 + 4× Arm Cortex-A53)                                                                                                                       |
| RAM                    | **3 GB** (około 2,86 GB użytecznej, brak swap)                                                                                                                                              |
| Pamięć masowa          | **32 GB** eMMC (`24 GiB` `/data`, ext4 z `noatime`, bez `dirsync`, bez `discard`); SELinux w trybie enforcing blokuje węzły zużycia eMMC w sysfs, więc telemetria używa `StatFs`            |
| Wyświetlacz            | **1200×1920** natywnie pionowy IPS LCD, 10,1 cala, bazowa gęstość 240 dpi, 60 Hz, obsługa autoobrotu; jasność przez `Settings.System` (`3`–`255`, domyślnie `77`)                           |
| Android                | **9** (API 28) / Fire OS **7.3.3.1** (`PS7331.4494N`), produkcyjna kompilacja `user`, SELinux w trybie enforcing, `arm64-v8a` + `armeabi-v7a`                                               |
| WebView                | **Wyłącznie `com.amazon.webview.chromium`** (Chromium **120** w `PS7331.4494N`); nie można wybrać Google Play ani AOSP `com.android.webview`                                                |
| Certyfikaty główne TLS | 134 systemowe urzędy CA, w tym **ISRG Root X1** (`6187b673.0`); brak **ISRG Root X2** (`8794b4e3.0`)                                                                                        |
| Czujniki               | **Światła otoczenia** (`TYPE_LIGHT`, MTK), **akcelerometr** (`TYPE_ACCELEROMETER`, MTK), **magnetyczny czujnik Halla pokrywy**. **Brak czujnika zbliżeniowego, żyroskopu i kompasu**        |
| Kamery                 | **2 MP przednia** (`Camera2 FULL`, 1600×1200, opcjonalny strumień kamery lub wybudzanie ruchem) i **5 MP tylna** (`Camera2 FULL`, 2592×1944, zasłonięta przy montażu podtynkowym/na płasko) |
| Audio                  | Podwójne wbudowane mikrofony, głośniki, gniazdo 3,5 mm, audio przez USB-C i Bluetooth; **25 stopni głośności multimediów** (`ro.config.media_vol_steps=25`) z aktywną bezpieczną głośnością |
| Bateria                | **6300 mAh** Li-ion udostępniana przez `BatteryManager` (encje poziomu, stanu, temperatury, kondycji i zasilania zewnętrznego w Home Assistant)                                             |
| Łączność               | Dwuzakresowe Wi-Fi (`wlan0`), Bluetooth / BLE; przewodowy Ethernet możliwy przez rozdzielacz USB-C OTG Ethernet/PD                                                                          |
| Złącza                 | **USB-C** (ADB, ładowanie, OTG, wykrywanie cieczy), gniazdo microSD, gniazdo audio 3,5 mm                                                                                                   |
| Przyciski              | Zasilanie, Zwiększanie głośności, Zmniejszanie głośności; brak silnika wibracyjnego                                                                                                         |
| Root                   | Brak na fabrycznym Fire OS (zablokowany bootloader, `ro.adb.secure=1`, SELinux w trybie enforcing)                                                                                          |

<a id="wall-panel-setup-on-fire-os-7331"></a>

## Konfiguracja panelu ściennego w Fire OS 7.3.3.1

### 1. Włącz debugowanie USB i zainstaluj Panel Assistant

1. Otwórz **Settings › Device Options › About Fire Tablet** i stuknij siedem razy **Serial Number**, aby odblokować Developer Options (Opcje programistyczne).
2. Otwórz **Settings › Device Options › Developer Options** i włącz **Enable ADB** (debugowanie USB).
3. Podłącz tablet do komputera kablem danych USB-C, zaakceptuj monit o debugowanie na ekranie i zainstaluj Panel Assistant za pomocą [instalatora USB](/pl/install/install-over-usb/).

Ponieważ fabryczny Fire OS nie ma dostępu root i czyści sieciowe ADB przy każdym restarcie, przygotuj się na ponowne podłączenie przez USB, jeśli restart wyłączy debugowanie sieciowe przed aktualizacją aplikacji (zobacz [panel, którego nie można zaktualizować](/pl/manage/updates-and-recovery/#panel-którego-nie-można-zaktualizować)).

### 2. Wyłącz Fire OS Smart Suspend (zapobiega nocnemu wyłączaniu Wi-Fi)

Fire OS domyślnie włącza funkcję **Smart Suspend** (`config_smartsuspend_enabled=1`, `config_smartsuspend_autowifiEnabled=1`, predefiniowany harmonogram nocny). Jeśli pozostanie włączona, tablet rozłącza Wi-Fi podczas bezczynności i w nocy, przez co panel staje się offline w Home Assistant.

Wyłącz Smart Suspend w **Settings › Battery › Smart Suspend**. Tam, gdzie pozwala na to ADB, możesz też potwierdzić `smartsuspend_enabled=0` oraz `smartsuspend_auto_wifi_enabled=0`, albo utrzymywać tablet wybudzony na zasilaniu sieciowym.

### 3. Wyklucz Panel Assistant z trybu Doze (Fire OS Smart Idle)

Fire OS ustawia `config_AmazonSmartIdle_bypass_motion=true`, dzięki czemu nieruchomy tablet zamontowany na ścianie może szybko przejść w Deep Doze, nawet gdy czujniki ruchu nie wykrywają aktywności. Wyklucz Panel Assistant z optymalizacji baterii w ustawieniach Fire OS lub dodaj go do białej listy Doze przez USB ADB:

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

### 4. Ograniczenie nakładek na ekranie blokady i reklamy Special Offers

Fire OS ustawia `config_amazonwindowmanager_restrictAppsDisplayOverLockScreen=true`, uniemożliwiając aplikacjom firm trzecich wyświetlanie nad ekranem blokady (`FLAG_SHOW_WHEN_LOCKED`). Tablety Fire z reklamami uruchamiają ponadto Special Offers (`com.amazon.kindle.kso`), które wstrzykuje reklamy na ekran blokady i nie można go wyłączyć poleceniem `pm disable-user` w Fire OS 7.3.2.2+.

Aby zapewnić niezawodne wybudzanie wprost do pulpitu, użyj ekranu blokady bez reklam (usuń Special Offers na koncie Amazon lub w ustawieniach urządzenia) i ustaw **Screen Lock** na **None**. Jeśli nie możesz usunąć reklam z ekranu blokady, utrzymuj ekran wybudzony na zasilaniu sieciowym i przyciemniaj go do minimalnej jasności Panel Assistant (`3` w skali `3`–`255` `Settings.System`), zamiast pozwalać Androidowi przejść w uśpienie do ekranu blokady.

### 5. Wyłącz Show Mode, Alexa Hands-Free i Screen Saver (Dreams)

Fire OS domyślnie aktywuje Screen Saver / Dreams przy zadokowaniu lub zmianach zasilania (`config_dreamsActivatedOnDockByDefault=true`), a Show Mode (`com.amazon.alexa.multimodal.gemini`) może przejmować pierwszy plan zamiast Home Assistant po zaniku i powrocie zasilania. Wyłącz **Alexa Hands-Free**, **Show Mode** oraz **Screen Saver / Dreams** w ustawieniach Fire OS, a opcjonalnie wyłącz `com.amazon.alexa.multimodal.gemini`, korzystając z poniższej listy [bezpiecznego ograniczania aplikacji producenta](#safe-rootless-vendor-app-taming-fire-os-7322).

### 6. Unikaj uchwytów magnetycznych w pobliżu czujnika Halla i portów USB-C w wilgotnych pomieszczeniach

Fire HD 10 zawiera magnetyczny **czujnik Halla** dla etui z ustawieniem `config_lidControlsSleep=true`. Magnetyczny uchwyt ścienny umieszczony blisko czujnika Halla wywołuje natychmiastowe uśpienie ekranu i walczy z ustawieniami utrzymywania wybudzenia. Przed ostatecznym montażem przetestuj położenie magnesów przy włączonym ekranie lub użyj niemagnetycznej ramki ściennej.

Fire OS włącza również **wykrywanie cieczy w porcie USB-C** (`com.amazon.feature.liquiddetection`), które może wstrzymać ładowanie przez USB-C po wykryciu wilgoci w gnieździe. Zachowaj ostrożność przy montażu w wilgotnych łazienkach lub kuchniach i dbaj o to, by złącze USB-C było suche i dobrze wentylowane.

### 7. Chroń baterię 6300 mAh inteligentnym gniazdkiem (20–80%)

Fabryczny Fire OS nie udostępnia z poziomu root żadnego sterowania limitem ładowania w sysfs, więc stałe trzymanie tabletu z baterią Li-ion 6300 mAh podłączonego na 100% przyspiesza puchnięcie baterii. W Panel Assistant 1.1 profil `amazon-fire-hd-10-trona` deklaruje rzeczywistą baterię i udostępnia w Home Assistant encje **Poziom baterii**, **Stan baterii**, **Temperatura baterii**, **Kondycja baterii** oraz **Zasilanie zewnętrzne**.

Podłącz ładowarkę tabletu przez inteligentne gniazdko Home Assistant i zautomatyzuj działanie gniazdka tak, aby wyłączało ładowanie przy **80%** i włączało je ponownie przy **20%**. Obserwuj encję temperatury baterii w zamkniętych ramkach ściennych.

## Wyświetlacz, audio, czujniki, WebView i HTTPS

- **Jasność (`3`–`255`, `Settings.System`):** Tablet nie udostępnia węzła `/sys/class/backlight`. Jasność działa przez Android `Settings.System.SCREEN_BRIGHTNESS` ze sprzętowym minimum `3` (domyślnie `77`), dlatego profil ustawia `min_brightness: 3` oraz `backlight.route: setting`.
- **Głośność multimediów (25 stopni):** Fire OS konfiguruje `ro.config.media_vol_steps=25` zamiast 15 z AOSP, z aktywną bezpieczną głośnością multimediów. Panel Assistant dynamicznie odpytuje `AudioManager.getStreamMaxVolume()`, dzięki czemu procenty głośności w Home Assistant precyzyjnie mapują się na wszystkie 25 stopni.
- **Czujniki i opcjonalna przednia kamera:** Czujnik światła otoczenia (`TYPE_LIGHT`) obsługuje adaptacyjną jasność i raportowanie luksów do Home Assistant, a akcelerometr obsługuje montaż pionowy lub poziomy. **Brak sprzętowego czujnika zbliżeniowego**, żyroskopu, magnetometru i silnika wibracyjnego; używaj dotyku, zewnętrznych wyzwalaczy obecności z Home Assistant lub opcjonalnej przedniej kamery 2 MP (`Camera2 FULL`, domyślnie wyłączonej w Configure), jeśli potrzebujesz podglądu z kamery lub wyzwalaczy opartych na ruchu.
- **Telemetria pamięci masowej:** `/data` (`24 GiB`, ext4 bez `dirsync` i `discard`) wiąże się z mniejszym ryzykiem zużycia pamięci flash niż 8 GB panele ścienne z `dirsync`. Ponieważ SELinux w trybie enforcing blokuje zwykłym aplikacjom odczyt `/sys/block/mmcblk0/device/{life_time,pre_eol_info}`, Panel Assistant płynnie przechodzi na raportowanie wolnego i całkowitego miejsca przez `StatFs("/data")` bez powtarzających się błędów w logach. Zwróć uwagę, że `/cache` (`519 MiB`) może być zapełnione w niemal 98% przez przygotowane obrazy OTA Fire OS; jest to normalne w fabrycznym oprogramowaniu.
- **WebView (wyłącznie `com.amazon.webview.chromium`) i TLS Let's Encrypt:** `config_webview_packages.xml` dopuszcza **wyłącznie `com.amazon.webview.chromium`**. Nigdy nie próbuj instalować z pliku `com.android.webview` ani `com.google.android.webview` — Android je ignoruje, a Panel Assistant odrzuca je w tym profilu. Fire OS `7.3.3.1` zawiera Chromium **120**, które obecnie wyświetla pulpity Home Assistant, ale znajduje się poniżej [nowoczesnego progu frontendu](/pl/hardware/guides/home-assistant-frontend-floor/) Home Assistant (Chromium 132 w 2026.12), więc Home Assistant serwuje starszą kompilację, dopóki Amazon nie udostępni nowszego WebView przez OTA lub Amazon Appstore. W przypadku odwrotnych serwerów proxy HTTPS udostępniaj standardowy certyfikat z łańcuchem **ISRG Root X1** (`6187b673.0` jest obecny); **ISRG Root X2** (`8794b4e3.0`) brakuje w magazynie CA systemu Fire OS 7.3.3.1.

<a id="safe-rootless-vendor-app-taming-fire-os-7322"></a>

## Bezpieczne ograniczanie aplikacji producenta bez roota (Fire OS 7.3.2.2+)

Fire OS 7.3.2.2 i nowsze (w tym 7.3.3.1) wymuszają `LauncherHijackPreventer` oraz `ControlProtectedPackagesCallback` w `system_server`. Próba uruchomienia `pm disable-user --user 0` na chronionych pakietach Amazona celowo kończy się błędem. Profil Fire HD 10 w Panel Assistant wyklucza wszystkie chronione pakiety ze swoich zestawów ograniczania, dzięki czemu wstępna konfiguracja nigdy nie napotyka pozornych błędów.

- **Chronione w Fire OS 7.3.2.2+ (nie próbuj wyłączać):** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Zamiast próbować wyłączać Fire Launcher, użyj trybu kiosku z utrzymaniem wybudzenia, przypinania ekranu (Screen Pinning), przywracania pierwszego planu przez Usługi ułatwień dostępu lub konfiguracji Device Owner (na świeżym resecie do ustawień fabrycznych przed zalogowaniem się na konto Amazon).
- **Pozostaw włączone (wymagane do stabilności systemu, WebView i interfejsu):** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3` (Ostatnie/Przegląd), `com.amazon.platform` oraz `com.amazon.venezia` (jeśli polegasz na Amazon Appstore w kwestii aktualizacji `com.amazon.webview.chromium`).
- **Bezpieczne do wyłączenia przez USB ADB dla dedykowanego panelu ściennego (odwracalne poleceniem `pm enable <pkg>`):**
  - _Zalecane (Show Mode, Alexa, Retail Demo i telemetria):_ `com.amazon.alexa.multimodal.gemini`, `com.amazon.dee.app`, `com.amazon.kor.demo`, `com.amazon.advertisingidsettings`, `com.amazon.hybridadidservice`, `com.amazon.device.metrics`, `com.amazon.client.metrics`, `com.amazon.wirelessmetrics.service`.
  - _Opcjonalne (media konsumenckie, przeglądarka, aplikacje dla dzieci i biurowe):_ `com.amazon.kindle`, `com.amazon.mp3`, `com.amazon.cloud9`, `com.amazon.cloud9.kids`, `com.amazon.comms.kids`, `com.amazon.avod`, `com.audible.application.kindle`, `com.amazon.tahoe`, `com.amazon.imdb.tv.mobile.app`, `com.amazon.photos`, `com.amazon.ags.app`, `com.amazon.windowshop`, `com.amazon.weather`, `com.kingsoft.office.amz`.

```sh
# Example: disable the recommended Show Mode, demo and telemetry set over USB ADB
for pkg in \
  com.amazon.alexa.multimodal.gemini \
  com.amazon.dee.app \
  com.amazon.kor.demo \
  com.amazon.advertisingidsettings \
  com.amazon.hybridadidservice \
  com.amazon.device.metrics \
  com.amazon.client.metrics \
  com.amazon.wirelessmetrics.service; do
  adb shell pm disable-user --user 0 "$pkg"
done
```
