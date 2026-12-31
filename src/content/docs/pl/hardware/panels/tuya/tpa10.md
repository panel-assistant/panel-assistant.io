---
title: Tuya TPA10
description: Włącz ADB i wymień przestarzały WebView na panelu ściennym Tuya TPA10 z ekranem 10,1 cala i procesorem Rockchip rk3566. Sprawdź, co działa w poszczególnych wersjach firmware.
vendor: Tuya
model: TPA10
soc: Rockchip RK3566
android: '11'
screen: 10,1 cala, 1920 × 1200
support: Pełne
root: 'Zależy od wersji oprogramowania układowego. Pełną kontrolę nad sprzętem potwierdzono w wersji 2.6.8-beta.33 przy użyciu modułu pomocniczego z uprawnieniami roota. Właściciele zgłaszają brak roota w wersji 3.6.023, w której aplikacja działa bez niego.'
webview_ships_with: 'Chromium 83 w testowanej wersji 2.6.8-beta.33, 141.0.7390.111 w wersji 3.6.023 (według relacji właściciela)'
webview_can_reach: 'Potwierdzono działanie Chromium 156.0.8078.47 w wersji 2.6.8-beta.33 po wymianie z uprawnieniami root i aktualizacji podpisanej tym samym kluczem. Nie ustalono najwyższej obsługiwanej wersji.'
released: '2023-08 (szac.)'
sold_as:
  - brand: Tuya
    name: 'TPA10-M2'
    note: 'Nazwa w katalogu Tuya'
  - brand: Tuya
    name: 'Control Panel MAX'
    note: 'Nazwa w ofercie detalicznej i rejestrze FCC'
  - brand: Tuya
    name: 'T2E'
    note: 'Nazwa modelu w ofertach handlowych i na platformach sprzedażowych'
  - brand: MOES
    name: '10.1-Inch Smart Control Panel Max'
    note: 'Oferta detaliczna MOES, SKU CCP-TY10. Według właściciela w opakowaniu znajduje się TPA10-M2E'
evidence: [bench, mostly-open, firmware, documented, owners]
sidebar:
  label: TPA10
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Zanim zaczniesz, sprawdź wersję firmware panelu. Poniższe kroki przetestowano na urządzeniu z Androidem 11, [dostępem root](/pl/hardware/guides/root-access/) i firmware w wersji `2.6.8-beta.33`.

1. W tej kompilacji [włącz ADB przez USB](#gaining-adb-and-root-access).
2. [Wymień WebView](#webview-update-this-first), czyli silnik przeglądarki wyświetlający pulpit. Fabryczna wersja jest za stara dla aktualnego pulpitu Home Assistant.
3. [Zainstaluj aplikację panelu](/pl/install/installing-ha-paneld/).

W wersji oprogramowania `3.6.023` komponent WebView jest wystarczająco nowy i nie potrzebujesz roota, ale panel blokuje instalację aplikacji przez ADB. Od wersji 1.1.0-rc2 Panel Assistant [przeprowadza instalację za pomocą aplikacji Pliki na panelu](#install-on-firmware-36023) i podpowiada, czego dotknąć.

W przypadku innych wersji najpierw przeczytaj sekcję [Oprogramowanie układowe i dostęp do roota](#firmware-and-root-access). Twoja wersja może nie zapewniać dostępu do roota, którego wymagają czynności związane z WebView.

Nie planujesz uzyskiwać dostępu root? Przed zakupem lub instalacją sprawdź, [co działa bez roota](#using-panel-assistant-without-root).

TPA10 jest też sprzedawany jako TPA10-M2 (M2A, M2E, M2U, M2X), Panel MAX i SmartOS Xinch. W rejestrze FCC figuruje pod nazwą „Control Panel MAX” z identyfikatorem [2A789-TPA10](https://fccid.io/2A789-TPA10). Nazwy pakietów aplikacji producenta zaczynają się od `com.smartos.xinch`.

<a id="gaining-adb-and-root-access"></a>

## Uzyskiwanie dostępu do adb i uprawnień root

Poniższe kroki sprawdzono w wersji `2.6.8-beta.33`. Potrzebujesz komputera z [`adb`](/pl/hardware/tools/) i kabla USB. Gdy panel jest zdjęty z uchwytu ściennego, możesz go zasilać przez port USB-C.

**1. Włącz opcje programisty.** Otwórz Ustawienia, wybierz _Informacje_ i dotknij numeru kompilacji lub wersji siedem razy.

**2. Otwórz aplikację diagnostyczną Tuya** w opcjach programisty (interfejs jest tylko po chińsku). Gdy aplikacja jest otwarta, ADB przez USB działa bez hasła ADB panelu.

**3. Podłącz kabel USB i sprawdź dostęp root.** Nie naciskaj zagłębionego przycisku w otworze obok portu USB-C.

```bash
adb devices          # the panel appears
adb shell su 0 id    # uid=0 → root confirmed
```

Jeśli drugie polecenie nie wyświetli `uid=0`, przerwij tutaj.

**4. Zadbaj o to, by ADB pozostało włączone po ponownym uruchomieniu.** Zapisz poniższy skrypt jako `persist-adb.sh`.

Zastąp wiersz `PASTE` zawartością pliku `~/.android/adbkey.pub` z każdego komputera, którego będziesz używać. Umieść każdy klucz w osobnym wierszu.

```bash
settings put global adb_enabled 1                   # USB debugging
settings put global development_settings_enabled 1  # keep Developer options visible
setprop persist.adb.tcp.port 5555                   # network adb on :5555

mkdir -p /data/misc/adb
cat >> /data/misc/adb/adb_keys <<'KEYS'
PASTE-EACH-adbkey.pub-LINE-HERE
KEYS
chmod 640 /data/misc/adb/adb_keys
chown system:shell /data/misc/adb/adb_keys 2>/dev/null
restorecon /data/misc/adb/adb_keys 2>/dev/null

setprop ctl.restart adbd                            # apply now
echo "adb persisted: adb_enabled=$(settings get global adb_enabled) tcp=$(getprop persist.adb.tcp.port)"
```

Pozostaw aplikację diagnostyczną otwartą i uruchom skrypt:

```bash
adb push persist-adb.sh /data/local/tmp/ && adb shell su 0 sh /data/local/tmp/persist-adb.sh
```

**5. Połącz się przez Wi-Fi.** Gdy panel jest połączony z Wi-Fi, uruchom `adb connect <panel-ip>:5555` na jednym z tych komputerów.

Przywrócenie ustawień fabrycznych usuwa tę konfigurację, więc później uruchom skrypt ponownie.

Opisana przez społeczność metoda ustalania hasła do opcji „Włącz ADB” [nie zadziałała](https://github.com/seaky/nspanel_pro_tools_apk/issues/123) na testowanym urządzeniu.

:::danger
Zbyt wczesne wyłączenie pakietów producenta `com.smartos.xinch.*` może zablokować dostęp do panelu. Zrób to na samym końcu, gdy ADB działa niezawodnie i masz już zamiennik przycisków sprzętowych. Aplikacja panelu udostępnia działania **Wstecz** i **Pulpit** oraz encje podświetlenia przycisków i diody LED.
:::

Jeśli ADB nadal działa, możesz [ponownie włączyć wyłączony pakiet](/pl/hardware/guides/rescue-a-stuck-panel/#option-b-recover-over-adb) poleceniem `pm enable`.

<a id="webview-update-this-first"></a>

## Najpierw zaktualizuj WebView

Fabryczny WebView w wersji `2.6.8-beta.33` to **Chrome 83**. Poniższe kroki pozwalają zastąpić go komponentem **LineageOS System WebView 150** i wymagają roota. Nie potwierdzono możliwości wymiany bez roota, a Panel Assistant nie może wykonać tej pierwszej wymiany za Ciebie. W wersji `3.6.023` te kroki są zbędne. Według właścicieli zawiera ona WebView 141.

Przy pierwszej próbie zwykłe polecenie `adb install -r` kończy się błędem `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. Kompilacja `com.google.android.webview` instaluje się, ale system nigdy jej nie wybiera.

Zanim zaczniesz, [utwórz kopię zapasową firmware](/pl/hardware/guides/firmware-backup-and-restore/).

**1. Pobierz WebView** na komputer:

```
https://github.com/panel-assistant/android/releases/download/webview-mirror/lineageos-webview-150.0.7871.63-arm.apk
```

**2. Połącz się i sprawdź dostęp root.** Pozostaw ten terminal otwarty do końca procedury.

```bash
IP=<panel-ip>:5555
adb connect $IP
adb -s $IP shell su root id                           # confirm it prints uid=0(root)
```

**3. Wyłącz mechanizm verity** jednorazowo, jeśli system panelu nigdy nie był modyfikowany.

Najpierw podłącz kabel USB. Polecenie `adb root` działa pewniej przez USB niż przez sieć. Poniższe polecenie uruchamia panel ponownie, więc potem powtórz krok 2.

```bash
adb -d root && adb -d disable-verity && adb -d reboot   # -d uses the USB connection
```

**4. Prześlij nowy WebView i utwórz kopie zapasowe starych plików.** Kontynuuj tylko wtedy, gdy obie kopie zostały pomyślnie utworzone.

```bash
adb -s $IP push lineageos-webview-150.0.7871.63-arm.apk /data/local/tmp/wv-new.apk
adb -s $IP shell "su root sh -c 'cp /product/app/webview/webview.apk /data/local/tmp/webview.bak;
                                cp /data/system/packages.xml /data/local/tmp/packages.xml.bak'"
```

**5. Zastąp plik WebView.**

```bash
adb -s $IP shell "su root sh -c 'mount -o rw,remount /product;
    cp /data/local/tmp/wv-new.apk /product/app/webview/webview.apk;
    chmod 644 /product/app/webview/webview.apk; chown root:root /product/app/webview/webview.apk;
    restorecon /product/app/webview/webview.apk'"
```

**6. Usuń wpis starego WebView z pliku `packages.xml`.** Nie edytuj pliku ręcznie. Jeśli skrypt zgłosi błąd, przerwij procedurę.

```bash
adb -s $IP shell "su root sh -c 'cp /data/system/packages.xml /data/local/tmp/pkgs.xml; chmod 644 /data/local/tmp/pkgs.xml'"
adb -s $IP pull /data/local/tmp/pkgs.xml packages.xml
python3 - <<'PY'
import xml.etree.ElementTree as ET
d = open('packages.xml', encoding='utf-8').read()
m = '<package name="com.android.webview"'
assert d.count(m) == 1, 'expected exactly one com.android.webview package'
s  = d.find(m); ls = d.rfind('\n', 0, s) + 1                      # start of that line
e  = d.find('</package>', s) + len('</package>'); le = d.find('\n', e) + 1  # end of its closing line
new = d[:ls] + d[le:]
ET.fromstring(new)                                                # abort if the result isn't valid XML
open('packages.xml', 'w', encoding='utf-8').write(new)
print('removed com.android.webview; XML still valid')
PY
```

**7. Prześlij plik z powrotem i uruchom panel ponownie.**

```bash
adb -s $IP push packages.xml /data/local/tmp/pkgs.new
adb -s $IP shell "su root sh -c 'cp /data/local/tmp/pkgs.new /data/system/packages.xml;
    chown system:system /data/system/packages.xml; chmod 660 /data/system/packages.xml;
    restorecon /data/system/packages.xml'"
adb -s $IP reboot
```

**8. Sprawdź silnik.** Otwórz na panelu dowolną stronę pokazującą identyfikator przeglądarki (User-Agent) i poszukaj `Chrome/150.0.7871.63`.

Nawet po udanej wymianie ustawienia WebView w Androidzie mogą nadal pokazywać `83.0.4103.120`.

**Jeśli coś pójdzie nie tak**, skopiuj kopie zapasowe z kroku 4 do pierwotnych lokalizacji, a następnie uruchom panel ponownie:

- `/data/local/tmp/webview.bak` do `/product/app/webview/webview.apk`
- `/data/local/tmp/packages.xml.bak` do `/data/system/packages.xml`

Użyj tych samych poleceń `mount`, `chown`, `chmod` i `restorecon` co w krokach 5 i 7. Jeśli panel nie odpowiada, zobacz [Odzyskiwanie dostępu do zawieszonego panelu](/pl/hardware/guides/rescue-a-stuck-panel/).

Nowsze wersje LineageOS System WebView można instalować poleceniem `adb install -r`. W testowanej kompilacji aktualizacja do wersji **156.0.8078.47** się powiodła. Awaryjnie możesz użyć [Cromite 147](/pl/hardware/tools/), ale wtedy trzeba dotknąć ekranu, aby uruchomić strumienie z kamer.

Przy kilku kartach z obrazem na żywo z kamer w rozdzielczości 720p mogą wypadać klatki. Użyj strumieni o niższej rozdzielczości lub zmniejsz liczbę kart z automatycznym odtwarzaniem.

<a id="firmware-and-root-access"></a>

## Firmware i dostęp root

Nie znaleziono informacji producenta o wydaniach firmware tego panelu. Z wyjątkiem wersji `2.6.8-beta.33` dane w tabeli pochodzą od właścicieli paneli.

| Firmware          | Dostęp root i WebView                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2.6.8-beta.33`   | Przetestowano. Kompilacja `userdebug` z `su` w powłoce.                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `2.8.0beta9`      | [Jeden z właścicieli](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12430861) używa tej wersji na panelu z dostępem root. [Inny](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12431352) opisuje firmware `userdebug` dla TPA10, który zawiera `su`, ale blokuje aplikacjom możliwość korzystania z niego.                                                                                                            |
| `2.9.604`         | [Aktualizacja producenta](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2773067222) usunęła `su`, wyłączyła `adb root` i przywróciła starszy fabryczny WebView. Wyniki użycia Magisk są różne. W jednym przypadku [przywrócono dostęp root](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899105346), w innym [utracono go przy drugim uruchomieniu](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2899064250). |
| `3.0.605`         | [Właściciel TPA10-M3](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3938109355) zgłasza brak `su`, odrzucenie polecenia `adb disable-verity` i niezgodność podpisu WebView.                                                                                                                                                                                                                                                                                        |
| Inne wersje `3.x` | [Właściciel TPA10-M2A](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3936701464) podaje, że hasło ADB zadziałało, ale nie zapewniło dostępu root.                                                                                                                                                                                                                                                                                                                  |
| `3.6.023`         | [Dwóch właścicieli TPA10-M2E](https://github.com/panel-assistant/android/issues/249) zgłasza brak roota, obecność WebView 141.0.7390.111 i błąd `SHELL Not Allowed` przy instalacji przez ADB. Aplikację [można zainstalować z poziomu aplikacji Pliki](#install-on-firmware-36023).                                                                                                                                                                                                        |

Jeśli potrzebujesz dostępu root lub wymienionego WebView, [pomiń aktualizację producenta](https://github.com/seaky/nspanel_pro_tools_apk/discussions/205#discussioncomment-12703540), chyba że masz pewność, że je zachowa.

Przed zmianą firmware przeczytaj [uwagi dotyczące kopii zapasowych i odzyskiwania TPA10](/pl/hardware/guides/firmware-backup-and-restore/#per-panel-notes). Nigdy nie kasuj `vendor_storage` ani nie łącz plików `boot`, `dtbo` i `vbmeta` z różnych rewizji sprzętu, takich jak M2E i M3.

Według dostawcy modele TPA10-M2E i TPA10-M2U są [zgodne z instalacjami domofonowymi w budynkach](https://www.tuyaexpo.com/store/zh/product/Paiyao8dgfls2/1141007). Jeden z właścicieli zgłasza, że wideodomofon dołączony do panelu [przestaje działać po zmianie firmware lub resecie](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-3950120695).

<a id="install-on-firmware-36023"></a>

### Instalacja w wersji oprogramowania 3.6.023

Ta wersja oprogramowania blokuje każdą próbę instalacji aplikacji przez ADB i wyświetla błąd `SHELL Not Allowed`. Wbudowana aplikacja Pliki na panelu nadal pozwala instalować aplikacje bez roota. Ten sposób odkrył spsneo, a Jonnyboyraver zainstalował w ten sposób Panel Assistant 1.0.11. Każdy z nich korzystał z własnego TPA10-M2E ([android #249](https://github.com/panel-assistant/android/issues/249)). Sami nie testowaliśmy tej metody.

[Poradnik spsneo](https://diy.spsneo.com/tpa10-home-assistant/) pokazuje, jak włączyć ADB w tej wersji oprogramowania, i podaje wymagane hasło. Od wersji 1.1.0-rc2 po włączeniu ADB [przeprowadź instalację jak zwykle](/pl/install/installing-ha-paneld/) i postępuj zgodnie z komunikatem dotyczącym aplikacji Pliki.

Jeśli używasz wcześniejszej wersji lub Panel Assistant nie może otworzyć aplikacji Pliki, przeprowadź instalację ręcznie. Potrzebujesz komputera z [`adb`](/pl/hardware/tools/) i kabla USB.

1. Pobierz plik `.apk` aplikacji na panel z [najnowszego wydania](https://github.com/panel-assistant/android/releases/latest) i zmień jego nazwę na `panel-assistant.apk`.
2. Wybudź panel, skopiuj na niego plik, zezwól aplikacji Pliki na instalowanie aplikacji i otwórz ją:

   ```bash
   adb push panel-assistant.apk /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES allow
   adb shell am start -n com.android.documentsui/.files.FilesActivity
   ```

3. Na panelu dotknij kolejno **☰**, **TPA10**, **Download**, pliku, **Zainstaluj** i **Otwórz**. Nie używaj skrótu **Downloads**, ponieważ dotknięcie tam pliku nie daje żadnego efektu. Jeśli nie widzisz **TPA10**, dotknij **⋮**, a następnie **Pokaż pamięć wewnętrzną**.
4. Przyznaj aplikacji wymagane uprawnienia, w tym do instalowania własnych aktualizacji:

   ```bash
   adb shell appops set io.panelassistant.android WRITE_SETTINGS allow
   adb shell appops set io.panelassistant.android REQUEST_INSTALL_PACKAGES allow
   adb shell cmd deviceidle whitelist +io.panelassistant.android
   adb shell pm grant io.panelassistant.android android.permission.CAMERA
   ```

5. W ustawieniach Androida na panelu przyznaj aplikacji uprawnienie **Wyświetlanie nad innymi aplikacjami**, aby ekran mógł stać się całkowicie czarny. Włącz usługę ułatwień dostępu aplikacji, aby obsługiwać przyciski boczne.
6. Na koniec usuń kopię pliku i cofnij uprawnienie aplikacji Pliki. Ten krok dodaliśmy sami, nie pochodzi z relacji właścicieli:

   ```bash
   adb shell rm /sdcard/Download/panel-assistant.apk
   adb shell appops set com.android.documentsui REQUEST_INSTALL_PACKAGES default
   ```

7. [Dodaj panel](/pl/install/installing-ha-paneld/#over-the-network) w Home Assistant.

Od tej pory aktualizacja powinna wymagać jednego dotknięcia ekranu panelu. Nikt jeszcze nie opisał aktualizacji w tej wersji oprogramowania, więc [daj nam znać, jak poszło](https://github.com/panel-assistant/android/issues/249).

Jonnyboyraver potwierdza działanie włączania i wyłączania ekranu, regulacji jasności, czterech przycisków bocznych, wykrywania zbliżenia, pomiaru natężenia światła i robienia zdjęć kamerą. W tej wersji aplikacja nie może sterować diodą LED ani podświetleniem przycisków. Oprogramowanie Tuya nadal zmienia też jasność i głośność po naciśnięciu przycisku bocznego. Po całkowitym odłączeniu i ponownym podłączeniu zasilania pulpit pojawił się automatycznie.

<a id="using-panel-assistant-without-root"></a>

### Korzystanie z Panel Assistant bez roota

Oprogramowanie układowe musi pozwalać na instalowanie aplikacji lub umożliwiać to aplikacji Pliki, jak w wersji [`3.6.023`](#install-on-firmware-36023).

**Pulpit:** fabryczny WebView w wersji `2.6.8-beta.33` jest [za stary do obsługi aktualnego pulpitu](/pl/hardware/guides/home-assistant-frontend-floor/), a możliwości wymiany bez roota nie potwierdzono. Według właścicieli WebView w wersji `3.6.023` jest wystarczająco nowy. Pozostałe funkcje opisano w tabeli. W nowszych wersjach niektóre z poniższych czujników lub uprawnień mogą być niedostępne.

| Funkcja                                                                 | Bez roota                                                                                                                                                 |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Czujniki zbliżeniowy i światła otoczenia                                | Działają                                                                                                                                                  |
| Temperatura i wilgotność w pomieszczeniu                                | Działają od wersji 1.1 aplikacji panelu                                                                                                                   |
| Jasność ekranu                                                          | Wymaga uprawnienia **Modyfikowanie ustawień systemu**                                                                                                     |
| Cztery przyciski boczne i Wstecz                                        | Wymagają włączenia ułatwień dostępu                                                                                                                       |
| Kamera i mikrofony                                                      | Wymagają uprawnień Androida                                                                                                                               |
| Całkowite wyłączanie ekranu                                             | Wymaga uprawnienia **Wyświetlanie nad innymi aplikacjami** (według relacji właściciela korzystającego z `3.6.023`). Bez niego ekran tylko się przyciemnia |
| Dioda RGB i podświetlenie przycisków                                    | Wymagają pomocnika root                                                                                                                                   |
| Zdarzenie pomarańczowego przełącznika (`KEYCODE_MUTE`) w Home Assistant | Wymaga pomocnika root                                                                                                                                     |

Pomocnik root to [`hapaneld-helper`](https://github.com/panel-assistant/android/blob/main/helper/README.md), niewielka usługa działająca z uprawnieniami root.

<a id="hardware"></a>

## Sprzęt

| Element                  | Szczegóły                                                                                                                                                                                                                                       |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Procesor                 | Rockchip **rk3566**, aplikacje 32-bitowe (`armeabi-v7a`)                                                                                                                                                                                        |
| Ekran                    | 10,1 cala, **1920×1200** w orientacji poziomej, 56 Hz. Gęstość w Androidzie wynosi **240 dpi**, zalecana wartość to 212                                                                                                                         |
| Dźwięk                   | **Mikrofony** i **głośnik**. [Asystent głosowy](/pl/manage/voice-assistant/) działa z bliska. Nie sprawdzono odbioru mowy z daleka ani przy odtwarzaniu muzyki                                                                                  |
| Łączność radiowa         | Wi-Fi, Bluetooth i BLE. **Brak NFC, IR i łączności komórkowej.** Właściciel zgłasza [obecność Zigbee w MOES TPA10-M2E](https://github.com/seaky/nspanel_pro_tools_apk/issues/123#issuecomment-2691226695). Panel Assistant z niego nie korzysta |
| Sieć przewodowa          | Ethernet z PoE za pośrednictwem pakietu producenta `com.smartos.xinch.platform.ethernet`                                                                                                                                                        |
| Czujnik zbliżeniowy      | Evisionics **VI5300**, pomiar czasu przelotu                                                                                                                                                                                                    |
| Temperatura i wilgotność | **CHT8305**                                                                                                                                                                                                                                     |
| Światło otoczenia        | **CG5256**                                                                                                                                                                                                                                      |
| Kamera                   | GalaxyCore **GC05A2 / GC5035**, 2592×1944, bez lampy błyskowej i autofokusa. Sprzętowy enkoder H.264, brak sprzętowego enkodera HEVC                                                                                                            |
| Premiera                 | Około sierpnia 2023 (szac.), na podstawie [zatwierdzenia FCC ID 2A789-TPA10](https://fccid.io/2A789-TPA10)                                                                                                                                      |

## LED

Przednia dioda RGB jest dostępna pod ścieżką `/sys/class/leds/avs-pwm-led/`. Do zapisu używaj `avsux_animation`. Zapis `custom_animation` do `avsux_select` może **spowodować ponowne uruchomienie panelu**.

<a id="sensors"></a>

## Czujniki

Aby uwzględnić ciepło wytwarzane przez panel, w widoku zaawansowanym przejdź do sekcji Konfiguracja → Czujniki i ustaw wartość opcji **Korekta temperatury w pomieszczeniu**.

Aby skonfigurować czujnik zbliżeniowy, uruchom kreator konfiguracji na panelu.

<a id="buttons"></a>

## Przyciski

- **Cztery przyciski boczne:** wysyłają kody od `F1` do `F4`.
- **Pomarańczowy przycisk:** przełącznik, który fizycznie wycisza mikrofony.
- **Przycisk w otworze:** nie naciskaj go. Jego funkcja nie została potwierdzona, więc nie polegaj na nim przy odzyskiwaniu dostępu do panelu.

<a id="camera"></a>

## Kamera

Kamera jest **domyślnie wyłączona**. W Konfiguracji na karcie Kamera włącz opcję **Kamera**. Początkowe ustawienia to 720p, 15 kl./s i 2000 kb/s.

Strumień H.264 jest dostępny pod adresem `rtsp://<panel>:8554/live`. Zawiera też dźwięk z pomieszczenia, jeśli mikrofon jest dostępny i przyznano uprawnienie do korzystania z niego.

Po uruchomieniu kamery u góry ekranu miga czerwony wskaźnik. Z czasem miga coraz rzadziej, mniej więcej raz na minutę, więc brak widocznego światła nie oznacza, że kamera jest wyłączona.

Gdy ekran jest wyłączony, zamiast wskaźnika świeci na czerwono dioda RGB. Jeśli dioda nie może się zaświecić, kamera się wyłącza.

Nie wyświetlaj obrazu z kamery tego panelu na jego własnym pulpicie.
