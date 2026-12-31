---
title: 'Amazon Fire HD 10 (11. generacja)'
description: 'Jak skonfigurować Amazon Fire HD 10 (11. generacja, 2021, KFTRWI / trona) z Fire OS 7.3.3.1 jako panel ścienny. Dane sprzętowe tabletu.'
vendor: Amazon
model: 'Fire HD 10 (11. gen.), KFTRWI'
soc: MediaTek MT8183
android: '9'
screen: '10,1 cala, 1200 × 1920'
support: Nieprzetestowany
root: 'Brak na fabrycznym Fire OS (zablokowany bootloader, SELinux w trybie enforcing). Do konfiguracji wystarczy ADB przez USB'
webview_ships_with: 'Amazon WebView (com.amazon.webview.chromium), Chromium 120 w Fire OS 7.3.3.1'
webview_can_reach: 'Wyłącznie com.amazon.webview.chromium. Aktualizacje tylko przez Amazon OTA lub Amazon Appstore (nowoczesny interfejs Home Assistant 2026.12 wymaga co najmniej Chromium 132)'
released: '2021'
evidence: [firmware, documented]
sidebar:
  label: 'Fire HD 10 (11. gen.)'
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Wykonaj poniższe czynności przed zamontowaniem tabletu. **Nieprzetestowany:** nie uruchamialiśmy tego tabletu. Informacje pochodzą z fabrycznego oprogramowania Fire OS 7.3.3.1 i opublikowanych specyfikacji.

Panel Assistant 1.1 automatycznie rozpoznaje model `KFTRWI` i używa profilu `amazon-fire-hd-10-trona`. Ten profil nie pasuje do Fire HD 10 Plus (`KFTRPWI`) ani do innych generacji Fire.

<a id="set-up-the-tablet"></a>

## Skonfiguruj tablet

<a id="1-install-panel-assistant-over-usb"></a>

### 1. Zainstaluj Panel Assistant przez USB

1. Otwórz **Ustawienia › Opcje urządzenia › Informacje o tablecie Fire** i stuknij siedem razy **Numer seryjny**.
2. Otwórz **Ustawienia › Opcje urządzenia › Opcje programistyczne** i zaznacz **Włącz ADB** (debugowanie USB).
3. Podłącz tablet do komputera kablem USB-C do transmisji danych i zaakceptuj prośbę o zezwolenie na debugowanie.
4. Zainstaluj Panel Assistant za pomocą [instalatora USB](/pl/install/install-over-usb/).

Ponowne uruchomienie wyłącza debugowanie sieciowe. Jeśli po restarcie nie uda się zaktualizować aplikacji, [połącz się ponownie przez USB](/pl/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

<a id="2-turn-off-smart-suspend"></a>

### 2. Wyłącz Smart Suspend

Wybierz **Ustawienia › Bateria › Smart Suspend** i wyłącz tę funkcję. Rozłącza ona Wi-Fi podczas bezczynności tabletu i w nocy.

<a id="3-exempt-panel-assistant-from-battery-optimisation"></a>

### 3. Wyklucz Panel Assistant z optymalizacji baterii

W przeciwnym razie Fire OS może szybko przełączyć tablet w tryb głębokiego uśpienia. Zmień to w ustawieniach Fire OS lub wykonaj poniższe polecenie przez USB. Najpierw [zainstaluj `adb` na komputerze](/pl/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

```sh
adb shell dumpsys deviceidle whitelist +io.panelassistant.android
```

<a id="4-remove-the-lock-screen-and-its-ads"></a>

### 4. Usuń ekran blokady i wyświetlane na nim reklamy

1. Usuń oferty specjalne (reklamy) na swoim koncie Amazon lub w ustawieniach urządzenia.
2. Ustaw opcję **Blokada ekranu** na **Brak**. Fire OS nie pozwala innym aplikacjom wyświetlać się nad ekranem blokady.

Jeśli nie możesz usunąć reklam, ustaw minimalną jasność (`3` z `255`) i pozostaw ekran włączony. [Wbudowany moduł renderujący](/pl/manage/built-in-renderer/#setting-it-up) utrzymuje ekran włączony, gdy opcja **Zapobiegaj przyciemnianiu podczas bezczynności** jest włączona, a **Automatyczne usypianie** wyłączone. To ustawienia domyślne.

<a id="5-turn-off-show-mode-alexa-and-the-screen-saver"></a>

### 5. Wyłącz Show Mode, Alexę i wygaszacz ekranu

W ustawieniach Fire OS wyłącz **Alexa Hands-Free**, **Show Mode** oraz **Wygaszacz ekranu / Dreams**. Show Mode i wygaszacz ekranu mogą zasłonić pulpit po włączeniu lub wyłączeniu zasilania.

<a id="6-limit-charging-to-80"></a>

### 6. Ogranicz ładowanie do 80%

Utrzymywanie poziomu naładowania na 100% przyspiesza puchnięcie baterii. Panel Assistant nie może ograniczyć ładowania na fabrycznym Fire OS.

1. Podłącz ładowarkę do inteligentnego gniazdka sterowanego przez Home Assistant.
2. W Panel Assistant 1.1 użyj encji **Poziom baterii**, aby wyłączać gniazdko przy **80%** i włączać je przy **20%**.
3. Jeśli tablet jest w zamkniętej ramce, obserwuj encję **Temperatura baterii**.

<a id="7-check-the-mount"></a>

### 7. Sprawdź mocowanie

- Magnes w pobliżu czujnika pokrywy wyłącza ekran. Użyj ramki bez magnesów lub sprawdź ich położenie przy włączonym ekranie.
- Dbaj o to, by port USB-C był suchy i dobrze wentylowany. Wilgoć w porcie może zatrzymać ładowanie.

<a id="return-to-the-dashboard-automatically"></a>

## Automatyczny powrót do pulpitu

Użyj [wbudowanego modułu renderującego](/pl/manage/built-in-renderer/#setting-it-up), który wyświetla pulpit Home Assistant. Na stronie modułu znajdziesz instrukcje logowania, wyboru pulpitu i otwierania strony **Konfiguruj**.

Na stronie **Konfiguruj** w zaawansowanych ustawieniach sekcji **Zachowanie** włącz opcję **Nadzór nad aplikacją**. Jeśli pozostawisz otwartą inną aplikację, po około pięciu minutach na ekranie ponownie pojawi się pulpit.

Opcja **Zablokuj system Android na pulpicie** wymaga dostępu root, którego fabryczny Fire OS nie zapewnia, więc tutaj nie działa.

<a id="webview-and-https"></a>

## WebView i HTTPS

Nigdy nie instaluj ręcznie pakietów `com.android.webview` ani `com.google.android.webview`. Android ignoruje te pakiety, a Panel Assistant je odrzuca. Aktualizacje są dostępne wyłącznie przez Fire OS lub Amazon Appstore.

Fire OS 7.3.3.1 zawiera Chromium 120, które obecnie wyświetla pulpity Home Assistant. To wersja poniżej [wymaganego minimum Chromium 132](/pl/hardware/guides/home-assistant-frontend-floor/) w Home Assistant 2026.12, więc Home Assistant dostarcza starszą, wolniejszą wersję interfejsu.

Od wersji 1.1.0-rc2 Panel Assistant instaluje zamiast tego [własny silnik przeglądarki](/pl/hardware/guides/update-the-webview/#if-the-webview-cannot-be-updated), jeśli jest wystarczająco dużo miejsca. Jeśli na tablecie nadal działa aplikacja w wersji 1.0, tablet otrzyma silnik przeglądarki o jedną aktualizację później.

Jeśli korzystasz z HTTPS z certyfikatem Let's Encrypt, jego łańcuch certyfikatów musi prowadzić do **ISRG Root X1**. Fire OS 7.3.3.1 nie zawiera **ISRG Root X2**.

<a id="disable-amazon-apps-optional"></a>

## Wyłącz aplikacje Amazon (opcjonalnie)

Poniższe polecenia działają przez USB w Fire OS 7.3.2.2 i nowszych wersjach. Aby cofnąć jedno z nich, wykonaj `adb shell pm enable <package>`.

Poniższy blok poleceń nie działa w Windows PowerShell. Wykonaj tam `.\adb.exe shell pm disable-user --user 0 <package>` osobno dla każdej nazwy pakietu.

```sh
# Disable the Show Mode, Alexa, demo and telemetry apps over USB ADB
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

Pozostaw włączone:

- **Wymagane do działania tabletu:** `com.amazon.webview.chromium`, `com.amazon.settings`, `com.android.settings`, `com.android.systemui`, `com.android.launcher3`, `com.amazon.platform`
- **Wymagane do aktualizacji WebView przez Appstore:** `com.amazon.venezia`
- **Chronione przez Fire OS:** `com.amazon.firelauncher`, `com.amazon.device.software.ota`, `com.amazon.device.software.ota.override`, `com.amazon.kindle.otter.oobe.forced.ota`, `com.amazon.kindle.kso`, `com.amazon.dcp`. Próba wyłączenia tych pakietów kończy się niepowodzeniem.

<a id="hardware"></a>

## Sprzęt

|             |                                                                                                                                                                                                    |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Model       | `KFTRWI`, nazwa kodowa `trona`                                                                                                                                                                     |
| Procesor    | MediaTek **MT8183**, 8 rdzeni (4× Cortex-A73, 4× Cortex-A53), `arm64-v8a` i `armeabi-v7a`                                                                                                          |
| Pamięć      | **3 GB** RAM, **32 GB** pamięci eMMC (24 GiB na aplikacje i dane), gniazdo microSD                                                                                                                 |
| Wyświetlacz | IPS LCD 10,1 cala, **1200×1920** w pionie, 240 dpi, 60 Hz, montaż pionowy lub poziomy                                                                                                              |
| Jasność     | Ustawienie systemu Android, od `3` do `255`, domyślnie `77`                                                                                                                                        |
| Android     | **9** (API 28), Fire OS **7.3.3.1** (`PS7331.4494N`)                                                                                                                                               |
| Czujniki    | Czujnik światła otoczenia, akcelerometr, czujnik Halla wykrywający zamknięcie pokrywy. **Brak czujnika zbliżeniowego, żyroskopu i kompasu**. Wybudzaj tablet dotykiem lub z poziomu Home Assistant |
| Kamery      | Przednia 2 MP (opcjonalny strumień, domyślnie wyłączony, bez wykrywania ruchu), tylna 5 MP, zasłonięta przy montażu bez odstępu od powierzchni                                                     |
| Dźwięk      | Dwa mikrofony, głośniki, gniazdo 3,5 mm, dźwięk przez USB-C i Bluetooth, 25 stopni głośności                                                                                                       |
| Bateria     | 6300 mAh, litowo-jonowa                                                                                                                                                                            |
| Łączność    | Dwuzakresowe Wi-Fi, Bluetooth / BLE, przewodowy Ethernet możliwy przez rozdzielacz USB-C z portem Ethernet i zasilaniem                                                                            |
| Przyciski   | Zasilanie, zwiększanie głośności, zmniejszanie głośności, brak silnika wibracyjnego                                                                                                                |
| Root        | Brak na fabrycznym Fire OS (zablokowany bootloader, SELinux w trybie enforcing)                                                                                                                    |
