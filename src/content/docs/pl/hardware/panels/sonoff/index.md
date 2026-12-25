---
title: Sonoff NSPanel Pro
description: Dane techniczne oryginalnych paneli Sonoff NSPanel Pro 86P i 120P z układem Rockchip PX30 i wbudowanym radiem Zigbee.
vendor: Sonoff
panelIndex: true
sidebar:
  label: Przegląd
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

[Włącz adb](#gaining-adb-and-root-access) w aplikacji eWeLink na telefonie, a następnie [zainstaluj aplikację panelu](/pl/install/installing-ha-paneld/).

Ta strona opisuje modele **[86P](/pl/hardware/panels/sonoff/nspanel-pro-86p/)** i **[120P](/pl/hardware/panels/sonoff/nspanel-pro-120p/)**, a nie model **[NSPanel Pro Gen2 86](/pl/hardware/panels/sonoff/nspanel-pro-gen2-86/)** z dwoma przekaźnikami.

<a id="gaining-adb-and-root-access"></a>

## Uzyskiwanie dostępu do adb i uprawnień roota

:::caution
**Na jednym egzemplarzu 120P podłączenie zasilania przez port USB uruchomiło fabryczną aktualizację, która usunęła aplikacje i ustawienia panelu.** Na 120P najpierw wypróbuj metodę z aplikacją eWeLink. Używaj USB tylko wtedy, gdy możesz ponownie skonfigurować panel.
:::

adb umożliwia instalowanie aplikacji na panelu z komputera lub z Home Assistant. **adb nie ma hasła**. Przed wykonaniem jakiegokolwiek kroku z poleceniem `adb` [zainstaluj adb na komputerze](/pl/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb).

<a id="1-turn-on-adb"></a>

### 1. Włącz adb

**Jeśli masz firmware w wersji 1.3.2 lub nowszej albo nie znasz swojej wersji:**

1. Powiąż panel ze swoim kontem eWeLink.
2. W **aplikacji eWeLink** na telefonie, a nie na panelu, otwórz _Ustawienia urządzenia_ dla panelu.
3. Dotknij pola **Identyfikator urządzenia** osiem razy lub do momentu pojawienia się opcji _Tryb programisty_.
4. Włącz tam adb.

W niektórych wersjach firmware włącza to również adb przez sieć, więc nie trzeba otwierać obudowy.

Aby to sprawdzić, uruchom na komputerze `adb connect <panel-ip>:5555`. Adres panelu znajdziesz na liście urządzeń podłączonych do routera.

Jeśli połączenie się powiedzie, pomiń polecenia w kroku 2. W przeciwnym razie wykonaj czynności opisane poniżej dla starszego firmware z użyciem USB. Na 120P mogą one usunąć aplikacje i ustawienia panelu.

**Starsze wersje firmware:** użyj portu USB wewnątrz obudowy.

1. Odłącz zasilanie sieciowe wyłącznikiem w rozdzielnicy. Nie włączaj go, dopóki panel jest podłączony do komputera.
2. W modelu 86P wykręć śruby z tyłu i odłącz złącze ekranu dotykowego. Port znajduje się za tylną pokrywą i płytką drukowaną.
3. Podłącz komputer przez USB. Na 120P może to usunąć aplikacje i ustawienia panelu.

W modelu 120P port również znajduje się wewnątrz obudowy, ale krok 2 dotyczy tylko modelu 86P.

**Tylko jeśli aplikacja eWeLink nie udostępnia trybu programisty** (zgłaszano to w niektórych wersjach firmware od 1.4): wymuś uruchomienie w trybie odzyskiwania. **Spowoduje to usunięcie aplikacji i ustawień panelu.** Przywróci też firmware z partycji odzyskiwania, często starszą wersję, z którą panel trafił do sprzedaży.

1. Pobierz [Ultra Small Launcher](https://blakadder.com/nspanel-pro-sideload/#install-a-launcher) na komputer.
2. Odłącz zasilanie sieciowe wyłącznikiem w rozdzielnicy, a następnie otwórz obudowę i podłącz komputer przez USB. Nie włączaj zasilania sieciowego, dopóki komputer jest podłączony.
3. Podczas animacji rozruchowej Sonoff **pięć razy** wyłącz i ponownie włącz zasilanie panelu. Nigdy nie używaj do tego wyłącznika w rozdzielnicy, gdy obudowa jest otwarta.
4. Podczas uruchamiania w trybie odzyskiwania wykonaj `adb install ultra-small-launcher.apk`.
5. Po ponownym uruchomieniu ustaw ten launcher (aplikację ekranu głównego) jako domyślny.
6. Przejdź do _Ustawienia, System, Informacje o tablecie, Numer kompilacji_, dotknij numeru kompilacji siedem razy, a następnie włącz debugowanie USB.

<a id="2-switch-to-network-adb"></a>

### 2. Przełącz adb na połączenie sieciowe

Gdy adb działa przez USB, wykonaj na komputerze następujące polecenia:

```bash
adb tcpip 5555
adb shell ip -o a            # find the panel IP
adb connect <panel-ip>:5555
adb shell su 0 setprop persist.adb.tcp.port 5555   # keep network adb on after a restart
```

Aby zainstalować własną aplikację, wykonaj `adb -s <panel-ip>:5555 install your-app.apk`.

### 3. Root

Root jest opcjonalny. Aplikację panelu [można zainstalować i uruchomić bez roota](/pl/hardware/guides/root-access/#what-root-is-for). Na tym panelu root pozwala aplikacji całkowicie wyłączyć podświetlenie.

Root pozostaje na stałe, nawet po przywróceniu ustawień fabrycznych. Panele z rootem zarejestrowane w eWeLink również [bezpowrotnie tracą część funkcji chmurowych](/pl/hardware/guides/firmware-backup-and-restore/#per-panel-notes).

Aby korzystać z uprawnień roota, aplikacja panelu potrzebuje zainstalowanego na stałe programu `su`, który nadaje aplikacjom te uprawnienia. Sprawdzona kompilacja to **SuperSU `su` 2.76**:

```bash
adb root
adb disable-verity          # only if remount is refused; this reboots the panel
adb remount                 # or: adb shell mount -o remount,rw /system
adb push su /system/xbin/su
adb shell chmod 06755 /system/xbin/su
```

Nie wyłączaj aplikacji eWeLink (`com.eWeLinkNSPro.dev`, `com.eWeLinkControlPanel`), dopóki zarówno adb, jak i `su` nie działają niezawodnie. Potrzebujesz też innego sposobu powrotu do ekranu głównego i do poprzedniego ekranu, np. działań nawigacyjnych aplikacji panelu. W firmware 4.x po wyłączeniu `com.eWeLinkControlPanel` bramka Zigbee może pozostać wyłączona, jeśli [przełącznik routera Zigbee](#zigbee-gateway) nie jest włączony.

Źródła: poradniki blakadder o [instalowaniu aplikacji spoza sklepu](https://blakadder.com/nspanel-pro-sideload/) i [sekretach panelu](https://blakadder.com/nspanel-pro-secrets/).

<a id="webview-update-this-first"></a>

## Najpierw zaktualizuj WebView

Systemowy WebView wyświetla pulpit. Instalacja i aktualizacje aplikacji panelu uruchamiane z Home Assistant mogą zainstalować sprawdzoną, zgodną wersję WebView.

Jeśli aktualizacja się nie zakończy, w sekcji Naprawy otwórz zgłoszenie dotyczące aktualizacji panelu i wybierz **Spróbuj ponownie**. [Ręczna metoda awaryjna](/pl/hardware/guides/update-the-webview/#manual-fallback) polega na aktualizacji przez adb.

Jeden egzemplarz 86P z firmware 3.5.1 miał fabrycznie Chromium 107 (`107.0.5304.105`), zbyt stare do wyświetlania aktualnego pulpitu Home Assistant. Po aktualizacji przez adb działa na nim Chromium 138. Najpierw sprawdź zainstalowaną wersję.

<a id="variants-86p-and-120p"></a>

## Warianty: 86P i 120P

|                       | 86P                                                           | 120P                                                                          |
| --------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Ekran                 | **480×480**, kwadratowy, około 4 cali, 160 dpi, tylko pionowo | **750×1334** pionowo, 240 dpi (nadpisane na 250), dostępna orientacja pozioma |
| Układ                 | Rockchip **PX30**                                             | Rockchip **RK3326-S**, ta sama rodzina                                        |
| `ro.product.version`  | `NSPanel86P_x.y.z` lub `s6_android_x.y.z`                     | `NSPanel120P_x.y.z`                                                           |
| Pełne obrazy firmware | Do **3.0.0** oraz **4.0.12**                                  | Tylko **4.0.12**                                                              |

Oba modele mają:

- Android 8.1 (API 27), arm64-v8a, 2 GB RAM i około 3,5 GB miejsca w `/data`
- Zigbee 3.0, Wi-Fi i Bluetooth, ale bez NFC, IR, Ethernetu i łączności komórkowej
- mikrofon i głośnik współpracujące z [asystentem głosowym](/pl/manage/voice-assistant/)

Oba zgłaszają model `px30_evb`. Aby je odróżnić, sprawdź rozmiar ekranu lub wykonaj `adb shell getprop ro.product.version`.

<a id="firmware-quirks-by-version"></a>

### Specyfika poszczególnych wersji firmware

W obu modelach najbezpieczniej pozostać przy wersji **4.0.12**. Każdą nowszą wersję najpierw przetestuj na jednym panelu. Wgrywanie firmware przetestowano na sprzęcie tylko do wersji **4.4.0**.

W tabeli podano numery wersji z aplikacji eWeLink, a nie z `ro.product.version`.

| Firmware          | Co się zmienia                                                                                                                                                                                                                | Co zrobić                                                                                                                     |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **1.4 i nowsze**  | Zgłaszano usunięcie trybu programisty, ale według właścicieli działa on w wersjach 1.7.0 i 3.4.0. Zbadane wersje firmware 4.x nadal go zawierają                                                                              | [Najpierw wypróbuj aplikację eWeLink](#gaining-adb-and-root-access). Metoda awaryjna **usuwa aplikacje i ustawienia panelu**. |
| **4.0.0**         | Zawiera sklep z aplikacjami F-Droid                                                                                                                                                                                           | Sprawdź, czy zarówno **APP**, jak i **OS** mają wersję 4.0.0 lub nowszą.                                                      |
| **4.5.1 i 4.5.2** | Wielu właścicieli obu modeli zgłasza pętle restartów co około 10–60 minut. Nie udało się tu odtworzyć problemu                                                                                                                | Użyj wersji 4.0.12 lub przetestuj nowsze wydanie na jednym panelu.                                                            |
| **4.5.3**         | Automatyczne wykrywanie urządzeń Matter. Na 120P aktualizuje firmware systemowe, a na 86P tylko aplikacje                                                                                                                     | Brak dowodów na występowanie pętli restartów konkretnie w tej wersji.                                                         |
| **4.6.0**         | Lokalny portal internetowy pod adresem `nspanelpro.local`. Obsługuje eksport do Home Assistant przez MQTT Discovery oraz Matter Bridge. Obie funkcje [pojawiły się w wersji 4.1.0](/pl/hardware/firmware/nspanel-pro/)        | Wersja 4.6.2 aktualizuje tylko aplikacje.                                                                                     |
| **4.7.0**         | Sterowanie przełącznikiem BASIC-1GS z ekranu. [Właściciele zgłaszają](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789) problemy z połączeniem urządzeń podrzędnych. Zgłoszeń nie zweryfikowano                   | Ponowne uruchomienie pomogło części właścicieli, ale nie wszystkim.                                                           |
| **4.8.0**         | Obrót ekranu, więcej urządzeń Zigbee i sterowanie Smart Security z Home Assistant. Pracownicy eWeLink [opisali opcję automatycznej aktualizacji](https://forum.ewelink.cc/t/nspanel-pro-roadmap-and-co-created-future/206240) | Stabilność nieznana. Sprawdź ustawienie automatycznych aktualizacji, bo panel może zaktualizować się sam.                     |
| **4.9.x**         | `com.eWeLinkControlPanel` dodaje bramkę Bluetooth BTHome                                                                                                                                                                      | Jeśli na panelu działa proxy Bluetooth, wyłącz tę aplikację. Najpierw przeczytaj, [kiedy jest to bezpieczne](#3-root).        |

Informacje o wydaniach znajdziesz w [dzienniku zmian Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq), a pliki do pobrania i instrukcje wgrywania na stronie [Firmware NSPanel Pro](/pl/hardware/firmware/nspanel-pro/). Przed zmianą firmware przeczytaj [Kopia zapasowa i przywracanie firmware](/pl/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Nie używaj `rkdeveloptool` na tym panelu.

Używaj firmware przeznaczonego dokładnie dla swojego modelu. Tuya S6E i T6E to inny sprzęt, a zgodności z nimi nie zweryfikowano. Seaky ostrzega, że aktualizacja Sonoff [może uniemożliwić uruchomienie innego wariantu T6E](https://github.com/seaky/nspanel_pro_tools_apk/discussions/92#discussioncomment-9375643). Zgłoszenia właścicieli: [S6E](https://github.com/seaky/nspanel_pro_tools_apk/issues/196#issuecomment-2614475852) i [S6](https://github.com/seaky/nspanel_pro_roottool_apk/issues/3#issuecomment-2141513944).

<a id="zigbee-gateway"></a>

## Bramka Zigbee

Po zainstalowaniu aplikacji panelu urządzenie może działać jako **router** Zigbee, rozszerzając istniejącą sieć ZHA lub Zigbee2MQTT. Wymaga to firmware **w wersji 2.2.0 lub nowszej**, która zawiera własne oprogramowanie bramki Zigbee firmy Sonoff. Bez niego poniższy przełącznik się nie pojawi.

1. Zezwól na dołączanie urządzeń w ZHA lub Zigbee2MQTT.
2. Włącz `switch.<panel>_zigbee_router`.
3. W firmware 4.x wybierz też **Poproś o dołączenie** na karcie Konfiguracja w aplikacji panelu. W tych wersjach sam przełącznik nie uruchamia wyszukiwania sieci.

Panel pojawi się wtedy jako router w ZHA lub Zigbee2MQTT. Jeśli po 15 minutach nie dołączy do sieci, spróbuj ponownie lub wyłącz przełącznik. Kolejne próby dołączenia mogą mocno obciążać procesor.

W wersjach firmware 3.x i wcześniejszych aplikacja panelu może wyłączyć przełącznik, jeśli bramka działa nieprawidłowo. Czujnik `sensor.<panel>_zigbee_gateway_health` pokazuje stan bramki. Jeśli aplikacja nie rozpoznaje struktury oprogramowania bramki w wersji 4.x, czujnik zwraca `unknown`.

Aplikacja panelu obsługuje strukturę oprogramowania bramki z wersji 4.0.12. Późniejsze wydania 4.x mogą wymagać aktualizacji aplikacji. Źródła społeczności: zgłoszenia dotyczące narzędzi seaky [241](https://github.com/seaky/nspanel_pro_tools_apk/issues/241), [244](https://github.com/seaky/nspanel_pro_tools_apk/issues/244) i [255](https://github.com/seaky/nspanel_pro_tools_apk/issues/255).

Dla tego panelu nie udokumentowano funkcji routera brzegowego Thread.

**Wysokie obciążenie procesora przy fabrycznym firmware 3.8.0:** właściciel modelu 120P [potwierdził usterkę opracowanego przez producenta mechanizmu nadzorującego działanie Zigbee](https://github.com/panel-assistant/android/issues/34). Może ona całkowicie obciążyć jeden rdzeń procesora i uniemożliwić przywrócenie działania Zigbee. Ponowne uruchomienie pomaga tylko na chwilę.

Społeczność nie wykryła tej usterki w wersjach 4.0.12 ani 4.6.0. Aplikacja panelu może ostrzec o jej wykryciu. Przed próbą naprawy przeczytaj [Dostrajanie wydajności](/pl/manage/performance/).

**Migracja z NSPanelTools:** usuń NSPanelTools przed włączeniem sterowania ekranem i czujnikami w Panel Assistant. Bramka zainstalowana przez NSPanelTools w `/vendor` pozostanie na panelu i Panel Assistant może z niej korzystać.

Jeśli zamiast tego chcesz uruchomić na panelu pełnoprawny koordynator Zigbee2MQTT lub ZHA, zobacz [seaky/nspanel_pro_zigbee](https://github.com/seaky/nspanel_pro_zigbee). Zastępuje on bramkę producenta.

<a id="sensors-light-and-proximity-are-app-direct"></a>

## Czujniki: aplikacja bezpośrednio odczytuje dane o świetle i zbliżeniu

Aplikacja panelu odczytuje dane z czujników światła i zbliżenia bez roota. Panel ma też akcelerometr, ale nie ma czujnika temperatury ani wilgotności.

Uruchom kreator konfiguracji czujnika zbliżenia, ponieważ odczyty różnią się między egzemplarzami, modelami i wersjami firmware. Wysoki odczyt w spoczynku jest normalny.

- **Starsze wersje firmware:** odczyty z całego zakresu.
- **Od około 3.0.0–3.4 (zależnie od zgłoszenia) do 4.0.12:** przeważnie tylko blisko lub daleko. U jednego właściciela 86P odczyty z całego zakresu były nadal dostępne w wersji 3.7.0.
- **4.0.12:** na 86P znów dostępne są odczyty z całego zakresu, a na 120P nadal tylko blisko lub daleko.

Źródła: zgłoszenia dotyczące narzędzi seaky [142](https://github.com/seaky/nspanel_pro_tools_apk/issues/142), [144](https://github.com/seaky/nspanel_pro_tools_apk/issues/144), [171](https://github.com/seaky/nspanel_pro_tools_apk/issues/171) i [262](https://github.com/seaky/nspanel_pro_tools_apk/issues/262).

## LED

Nie znaleziono diody LED RGB, którą można sterować.

<a id="performance-expectations"></a>

## Oczekiwania dotyczące wydajności

To [najmniej wydajny model](/pl/hardware/#performance-comparison) wśród w pełni obsługiwanych paneli. Rozbudowane pulpity z wieloma kartami, dużymi obrazami lub wykresami historii obejmującymi długi okres mogą się zacinać i ładować ponownie. Zacznij od automatycznego filtra encji pulpitu opisanego w [Dostrajaniu wydajności](/pl/manage/performance/).

<a id="also-sold-as"></a>

## Inne nazwy handlowe

NSPanel Pro 86, NSPanel Pro 120, NSPanel Pro Gen1, SN_3326S, SN-RKPX30-NSP-01, nspanel-pro-ver120.
