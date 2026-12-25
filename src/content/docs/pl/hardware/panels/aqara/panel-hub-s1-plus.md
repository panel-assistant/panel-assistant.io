---
title: Aqara Panel Hub S1 Plus
description: Aqara Panel Hub S1 Plus z fabrycznym firmware jest zablokowany i nieobsługiwany. Informacje o sprzęcie dla właścicieli, którzy już korzystają na nim z własnej wersji Androida.
vendor: Aqara
model: Panel Hub S1 Plus
soc: Allwinner R818 / A133
android: '10'
support: Badania
root: Brak w fabrycznym firmware, zablokowany program rozruchowy i produkcyjna kompilacja typu user
webview_ships_with: 'AOSP System WebView Chromium 74.0.3729.186 (armeabi-v7a, firmware 4.5.80_0016.0017)'
webview_can_reach: 'Wymaga aktualizacji WebView do nowszej wersji 32-bitowej armeabi-v7a na Androidzie przygotowanym przez właściciela'
evidence: [firmware]
requires_custom_os: true
sold_as:
  - brand: Aqara
    name: MagicPad S1 Plus
sidebar:
  label: Panel Hub S1 Plus
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Panel Assistant nie obsługuje tego panelu z fabrycznym firmware Aqara. Jeśli dopiero planujesz zakup, [wybierz obsługiwany panel](/pl/install/supported-panels/).

Te informacje są przeznaczone dla właścicieli, którzy już korzystają na panelu z własnej wersji Androida. Pochodzą z analizy firmware `4.5.80_0016.0017`. Nie testowaliśmy działającego panelu. Panel Assistant nie zawiera profilu dla tego modelu, więc aplikacja na panelu używałaby profilu Generic, bez możliwości sterowania przekaźnikami ani radiem Zigbee.

<a id="stock-firmware"></a>

## Fabryczny firmware

Panel ma zablokowany program rozruchowy i zablokowaną produkcyjną kompilację Androida 10. Aplikacja ustawień `LumiSettings` nie udostępnia użytkownikowi opcji programisty ani przełącznika ADB. Instalacja przez ADB bez roota nie jest możliwa. Nie udostępniamy instrukcji odblokowywania, wgrywania firmware ani uzyskiwania podwyższonych uprawnień.

<a id="models"></a>

## Modele

| Szczegół                                    | Wartość                                               |
| ------------------------------------------- | ----------------------------------------------------- |
| ID modelu, wersja globalna (EU, US, AU, KR) | `lumi.switch.agl003`                                  |
| ID modelu, Chiny                            | `lumi.switch.acn034`                                  |
| Kod produktu, Wi-Fi                         | `JYMKP01LM`                                           |
| Kod produktu, USB Ethernet (`eth0`)         | `JYMKP02LM`                                           |
| Płyta główna                                | `Allwinner/peony_evb2/peony-perf1`, platforma `peony` |

<a id="apps-webview-and-https"></a>

## Aplikacje, WebView i HTTPS

- **Aplikacje:** działają tylko 32-bitowe kompilacje `armeabi-v7a`. Kompilacje `arm64-v8a` nie działają.
- **WebView:** fabryczny Chromium `74.0.3729.186` jest zbyt stary dla współczesnych pulpitów Home Assistant. Zastąp go nowszą kompilacją `armeabi-v7a` podaną w [wierszu tego panelu](/pl/hardware/guides/update-the-webview/#stock-versions-and-known-working-replacements). Nie potwierdziliśmy jej działania na tym panelu. Wymaga jej również wbudowany renderer Panel Assistant.
- **HTTPS:** fabryczny magazyn certyfikatów zawiera `ISRG Root X1`, ale brakuje w nim `ISRG Root X2`. Jeśli korzystasz z Let's Encrypt, łańcuch certyfikatów musi prowadzić do `ISRG Root X1` bezpośrednio lub przez podpis krzyżowy. [Napraw błąd certyfikatu](/pl/manage/troubleshooting/#https-and-lets-encrypt-certificate-errors).

<a id="replacing-the-aqara-apps"></a>

## Zastępowanie aplikacji Aqara

Przy każdym rozruchu `com.lumi.systemmanager` wykonuje polecenie `setprop sys.gateway.config 3`, aby uruchomić czujnik zbliżeniowy. Wyłącz tę aplikację tylko wtedy, gdy inny program wykonuje to polecenie przy rozruchu. W przeciwnym razie czujnik nigdy się nie uruchomi.

Pozostaw włączoną aplikację `com.lumi.settings`, ponieważ na panelu nie ma standardowej aplikacji Ustawienia Androida.

Z analizy statycznej firmware wynika, że można rozważyć wyłączenie poniższych aplikacji. Nie testowaliśmy wyłączenia żadnej z nich na działającym panelu. `com.lumi.ota` to aplikacja do aktualizacji.

- **Aqara:** `com.aqara.inhome.launcher`, `com.aqara.inhome.manager`, `com.aqara.inhome.vassistant`, `com.aqara.inhome.embedded_chat`, `com.aqara.music`
- **Lumi:** `com.lumi.siri`, `com.lumi.dream`, `com.lumi.ota`, `com.lumi.aging`, `com.lumi.factory`
- **Pozostałe:** `com.goodix.rawdata`, `com.android.gallery3d`

<a id="relays-and-power-metering"></a>

## Przekaźniki i pomiar mocy

Najpierw zatrzymaj demony producenta `ha_*` (`sys.svc.gateway=100`), które rywalizują o dostęp do portu szeregowego. Odłączana podstawa ścienna steruje przekaźnikami przez `/dev/ttyS3` z parametrami `115200 8N1`, bez bezpośrednich węzłów GPIO ani sysfs.

Polecenie: `/vendor/bin/bracket_cli /dev/ttyS3 115200 0 <res_id> [val]`

| ID zasobu                    | Funkcja                                                                                     |
| ---------------------------- | ------------------------------------------------------------------------------------------- |
| `4.1.85`, `4.2.85`, `4.3.85` | Przekaźniki od 1 do 3                                                                       |
| `0.12.85`                    | Moc obciążenia (W)                                                                          |
| `0.13.85`                    | Energia całkowita                                                                           |
| `8.0.2014`                   | Zabezpieczenie: `0` stan prawidłowy, `1` przegrzanie (`85 °C`), `2` przeciążenie (`2200 W`) |
| `8.0.2022`                   | Wersja firmware podstawy ściennej                                                           |

<a id="zigbee-and-thread-radio"></a>

## Radio Zigbee i Thread

Zanim zaczniesz bezpośrednio korzystać z radia, zatrzymaj demony producenta `zigbee_*` (`sys.zigbee.ota=21`). Radio to koprocesor radiowy (RCP) Silicon Labs EFR32MG Multi-PAN.

| Połączenie | Wartość                                                               |
| ---------- | --------------------------------------------------------------------- |
| SPI        | `/dev/spidev2.0`, `4 MHz` podczas pracy, `2 MHz` podczas aktualizacji |
| Przerwanie | `PH19` / `gpio243`                                                    |
| Wybudzanie | `PB8` / `gpio40`                                                      |
| Reset      | `PB7` / `gpio39`                                                      |

<a id="sensors-sound-and-screen"></a>

## Czujniki, dźwięk i ekran

- **Czujnik zbliżeniowy:** `VI5300`, w Androidzie `TYPE_PROXIMITY`, **odwrócona wartość binarna** (`1.0` = blisko, `0.0` = daleko). Po ponownym uruchomieniu pozostaje nieaktywny do czasu wykonania polecenia `/system/bin/vi5300 -s` (`setprop sys.gateway.config 3`).
- **Odległość w milimetrach:** `/dev/vi5300`. Wywołanie `ioctl` `0x8010700c` odczytuje 16-bajtową strukturę danych o odległości, a `0x4004700f` ustawia próg zadziałania.
- **Oświetlenie otoczenia:** `MK6212`, `TYPE_LIGHT`.
- **Dźwięk:** głośnik i 4-kanałowa macierz mikrofonów cyfrowych (`AudioRecord`, elementy sterowania mikrofonami od `0` do `3` na karcie ALSA `1`).
- **Ekran:** `720x1440` w pionie lub `1440x720` w poziomie, gęstość `240`.
- **Podświetlenie:** `Settings.System.screen_brightness`, od `0` do `255`. Dostęp do `/sys/class/leds/lcd-backlight/brightness` ma tylko `system`.
- **Temperatura procesora:** `/sys/class/thermal/thermal_zone0/temp`, w tysięcznych częściach °C.
- **Brak:** kamery, akcelerometru, żyroskopu, magnetometru oraz czujników temperatury i wilgotności.
