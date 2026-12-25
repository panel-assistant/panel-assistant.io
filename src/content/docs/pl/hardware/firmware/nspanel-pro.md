---
title: Oprogramowanie układowe Sonoff NSPanel Pro i jego wgrywanie
description: Jakie oprogramowanie układowe Sonoff NSPanel Pro wybrać do panelu Home Assistant i jak je wgrać.
sidebar:
  label: NSPanel Pro
  order: 1
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Używaj wyłącznie [plików oprogramowania układowego](/pl/hardware/firmware/builds/) przeznaczonych do Twojego modelu. **86P** ma kwadratowy ekran 480×480, a **120P** ma pionowy ekran 750×1334.

Kwadratowy [Gen2 86](/pl/hardware/panels/sonoff/nspanel-pro-gen2-86/) z dwoma przekaźnikami to inny model, którego ta instrukcja nie obejmuje. Przed pobraniem [sprawdź, jak odróżnić modele](/pl/hardware/panels/sonoff/#variants-86p-and-120p).

<a id="choosing-a-build-for-a-home-assistant-panel"></a>

## Wybór wersji do panelu Home Assistant

- **Późne wersje 3.x** sprawdzą się na panelu służącym wyłącznie do wyświetlania pulpitu i zachowują funkcję Web Shortcut. Nowoczesny pulpit może wymagać [aktualizacji WebView](/pl/hardware/panels/sonoff/#webview-update-this-first).
- **4.0.12** to ostrożny wybór, jeśli instalujesz aplikacje bezpośrednio na panelu. Aby pozostać przy tej wersji, wybierz na panelu **Ustawienia → Informacje → Zablokuj aktualizacje oprogramowania układowego**.
- **Nowsze wersje** dodają funkcje producenta. Sprawdź [zgłoszone problemy](#what-changes-by-version), a następnie wypróbuj wybraną wersję najpierw na jednym panelu, który możesz przywrócić do działania. Nie wgrywaliśmy jeszcze żadnej wersji nowszej niż 4.4.0.

<a id="flashing-a-panel-hardware-verified-through-440"></a>

## Wgrywanie oprogramowania na panel (sprawdzone na sprzęcie do wersji 4.4.0 włącznie)

Ta metoda działa przez sieć i zachowuje aplikacje, ustawienia, ADB oraz zaktualizowany WebView. W ten sposób zaktualizowaliśmy panel 120P z wersji 3.7.1 do 4.0.12, a następnie do 4.4.0.

Potrzebujesz komputera z `adb` i [panelu z dostępem do konta root](/pl/hardware/panels/sonoff/#gaining-adb-and-root-access). Przed wykonaniem poleceń ustaw `DEV=<panel-ip>:5555`, podając adres panelu.

<a id="pick-your-files"></a>

### Wybierz pliki

Pełny obraz ROM zawiera całe oprogramowanie układowe. Pakiet różnicowy służy do przejścia między dwiema ściśle określonymi wersjami.

- **Z wersji 3.x lub wczesnej 4.0.x:** najpierw wgraj pełny obraz ROM 4.0.12. Jeśli chcesz przejść na nowszą wersję, wgraj następnie pakiet różnicowy z 4.0.12 do tej wersji.
- **Do innej wersji 3.x:** użyj pakietów różnicowych. Nie znaleziono pełnych obrazów ROM dla wersji 3.x nowszych niż 3.0.0.
- **Z wersji 4.0.12 lub nowszej:** w [wykazie wersji](/pl/hardware/firmware/builds/) poszukaj pakietu różnicowego do przejścia z zainstalowanej wersji na docelową.
- **Wydania aktualizujące tylko aplikacje** nie mają pakietu różnicowego ROM. Przykłady to 4.5.3 na 86P i 4.6.2 na obu modelach.

<a id="flash"></a>

### Wgraj oprogramowanie

:::danger
Nigdy nie używaj oprogramowania układowego przeznaczonego do drugiego modelu. Nigdy nie przechodź z wersji 3.5.0 lub nowszej na wersję starszą niż 3.0.0 ([ostrzeżenie od seaky, opiekuna projektu ze społeczności](https://github.com/seaky/nspanel_pro_tools_apk/discussions/134#discussioncomment-10681514)). Przed wgraniem oprogramowania wykonaj kopię zapasową.
:::

1. **Sprawdź panel.** Wykonaj poniższe polecenia za pomocą `adb -s $DEV shell`:

   - Wynik `getprop ro.product.version` na 120P zaczyna się od `NSPanel120P`. Na 86P zaczyna się od `NSPanel86P` lub `s6_android`. Liczba po tym oznaczeniu nie jest numerem wersji oprogramowania układowego.
   - `getprop ro.build.display.id` pokazuje wersję oprogramowania układowego.
   - `getprop ro.crypto.state` musi zwrócić `unsupported`.
   - `su` musi działać.

2. **Wykonaj kopię zapasową każdej partycji oprócz `userdata`.** Uwzględnij `STSN`, `keypart` i `smatek`, które przechowują dane identyfikacyjne panelu.

   - Na panelu jako root wykonaj `dd if=/dev/block/by-name/<p> of=/sdcard/_bk.img`, wstawiając nazwę partycji w miejsce `<p>`. Następnie skopiuj plik za pomocą `adb pull`.
   - Sprawdź, czy rozmiar pliku zgadza się z wynikiem `blockdev --getsize64`.
   - Nie przesyłaj zawartości partycji strumieniowo przez `adb exec-out` ani `adb shell ... dd`. Powoduje to uszkodzenie kopii zapasowej bez żadnego ostrzeżenia.

3. **Skopiuj plik ZIP z oprogramowaniem układowym na panel.** Przerwij, jeśli suma kontrolna różni się od sumy kontrolnej pliku na komputerze.

   ```bash
   adb -s $DEV shell su -c 'rm -f /data/local/tmp/update.zip /cache/recovery/block.map /cache/recovery/command'
   adb -s $DEV push <firmware.zip> /data/local/tmp/update.zip
   adb -s $DEV shell su -c 'sha256sum /data/local/tmp/update.zip'   # must match the host file
   ```

4. **Zastosuj aktualizację:** zanim przejdziesz dalej, porównaj wynik `head` z komentarzem przy tym poleceniu.

   ```bash
   adb -s $DEV shell su -c 'uncrypt /data/local/tmp/update.zip /cache/recovery/block.map'
   adb -s $DEV shell su -c 'head -2 /cache/recovery/block.map'   # line1=/dev/block/by-name/userdata, line2=<size> 4096
   printf -- '--update_package=@/cache/recovery/block.map\n--locale=en_US\n' > rcmd
   adb -s $DEV push rcmd /sdcard/rcmd
   adb -s $DEV shell "su -c 'cp /sdcard/rcmd /cache/recovery/command && chmod 644 /cache/recovery/command && rm -f /sdcard/rcmd'"
   adb -s $DEV shell "su -c 'sync; reboot recovery'"
   ```

   Panel uruchomi się ponownie i wyświetli ekran postępu. Wgranie pełnego obrazu ROM trwa około 5 minut, a pakietu różnicowego około 13 minut. Następnie panel sam uruchomi się ponownie.

5. **Połącz się ponownie i sprawdź wersję** za pomocą `getprop ro.build.display.id`.

6. **W razie potrzeby wgraj pakiet różnicowy**, powtarzając kroki od 3 do 5. Pakiety różnicowe do wersji nowszych niż 4.4.0 są eksperymentalne.

<a id="what-changes-by-version"></a>

## Zmiany w poszczególnych wersjach

„Zgłoszono” oznacza, że informacja pochodzi od właścicieli paneli. Wielu zgłoszonych problemów nie odtworzyliśmy. Kreska oznacza, że nie podano modelu. Kieruj się numerem wersji wyświetlanym w eWeLink.

[Historia zmian Sonoff](https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq) opisuje funkcje dodane przez producenta.

| Oprogramowanie układowe                                                                                                     | Model     | Co możesz zauważyć                                                                                                                                                                                                                                                                                                                                                                                          |
| --------------------------------------------------------------------------------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5.6 i późniejsze wersje 1.x                                                                                               | 86P       | Zgłoszono: fabryczna powłoka udostępnia [mniej poleceń](https://github.com/seaky/nspanel_pro_roottool_apk/issues/1#issuecomment-1518628048). Zanim skorzystasz ze skryptów lub instrukcji tworzenia kopii zapasowych, sprawdź, jakie polecenia są dostępne na Twoim panelu. ([Uwagi o BusyBox](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel))      |
| 1.10.0 i nowsze                                                                                                             | 86P       | Zgłoszono: [jedno dotknięcie wybudza ekran](https://github.com/seaky/nspanel_pro_roottool_apk#is-there-any-benefit-to-update-the-sideloaded-panel). Gdy ekran jest wyłączony, aplikacje [nie odbierają gestów dotykowych](https://github.com/seaky/nspanel_pro_tools_apk/issues/91#issuecomment-2143552470).                                                                                                |
| Od około 3.0.0 do 3.4 (zgłoszenia się różnią)                                                                               | 86P       | Zgłoszono: czujnik zbliżeniowy przestał podawać odczyty wielostopniowe, obserwowane w wersji 1.11.0, i wskazuje [tylko blisko/daleko](https://github.com/seaky/nspanel_pro_tools_apk/issues/171#issuecomment-2592840352).                                                                                                                                                                                   |
| Od 3.5 do 3.7                                                                                                               | –         | Zgłoszono: po jednej [nieudanej aktualizacji](https://github.com/seaky/nspanel_pro_roottool_apk/issues/11) pojawiło się menu odzyskiwania z prośbą o użycie przycisków głośności i zasilania.                                                                                                                                                                                                               |
| [4.0.0](https://sonoff.tech/en-us/blogs/news/nspanel-pro-v4-0-0-update-now-supports-f-droid-and-home-assistant-app-install) | –         | Umożliwia bezpośrednią instalację aplikacji, obsługuje F-Droid i zawiera Termux. Funkcja Web Shortcut jest stopniowo wycofywana, więc do wyświetlania pulpitu trzeba zainstalować aplikację.                                                                                                                                                                                                                |
| Wczesne wersje 4.x                                                                                                          | –         | Zgłoszono: po zmianie aplikacji ekranu głównego [bramka Zigbee pozostawała offline](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3693102958) do czasu uruchomienia fabrycznej aplikacji lub wykonania [skryptu startowego producenta](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3510612164) jako root. Panel Assistant używa tego skryptu.           |
| [4.0.7](https://forum.ewelink.cc/t/nspanel-pro-v4-0-7-optimized-version-released/205842)                                    | –         | Zgłoszono: losowe restarty, problemy z włączaniem, niedziałający wygaszacz ekranu podczas pracy aplikacji Home Assistant Companion, [pływający przycisk](https://github.com/seaky/nspanel_pro_tools_apk/issues/244#issuecomment-3899818924), którego nie można ukryć, oraz [nakładkę do testowania dotyku](https://github.com/seaky/nspanel_pro_roottool_apk/issues/16), która znika po zakończeniu testów. |
| 4.0.12                                                                                                                      | 86P, 120P | Na 86P wracają [wielostopniowe odczyty czujnika zbliżeniowego](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4114068984). Zgłoszono: 120P nadal wskazuje [tylko blisko/daleko](https://github.com/seaky/nspanel_pro_tools_apk/issues/262#issuecomment-4126078182).                                                                                                                 |
| [4.1.0](https://forum.ewelink.cc/t/nspanel-pro-v4-1-0-release-new-features-enhancements/206443)                             | –         | Dodaje Matter Bridge i udostępnia urządzenia Zigbee w Home Assistant przez MQTT. Zgłoszono: po ponownym uruchomieniu brokera wartości encji znikają aż do ich następnej zmiany.                                                                                                                                                                                                                             |
| [4.2.0](https://forum.ewelink.cc/t/nspanel-pro-v4-2-0-officially-released-new-features-enhancements/206900)                 | –         | Dodaje przełącznik aplikacji, wybór aplikacji ekranu głównego i automatyczne uruchamianie. Zgłoszono: zawieszanie się panelu, restarty i wolniejszą odbudowę sieci Zigbee.                                                                                                                                                                                                                                  |
| [4.3.0](https://forum.ewelink.cc/t/nspanel-pro-v4-3-0-officially-released-new-features-enhancements/207281)                 | –         | Dodaje encje ekranu, głośnika i poziomu oświetlenia dostępne przez MQTT. Zgłoszono: trudności z obsługą dotykową i resetowanie harmonogramów ogrzewania po zmianach konfiguracji.                                                                                                                                                                                                                           |
| [4.4.0](https://forum.ewelink.cc/t/nspanel-pro-v4-4-0-officially-released-new-features-enhancements/207640)                 | –         | Dodaje wybudzanie po wykryciu zbliżenia oraz nagrywanie z mikrofonu i odtwarzanie przez głośnik za pośrednictwem MQTT. 120P nadal wskazuje tylko blisko/daleko. Zgłoszono: ogrzewanie nie wyłącza się po osiągnięciu zadanej temperatury, a czujnik zbliżeniowy powoduje tykanie. Wyłączenie dźwięków dotyku lub czujnika zbliżeniowego może zatrzymać tykanie.                                             |
| 4.5.1 i 4.5.2                                                                                                               | 86P, 120P | Zgłoszono: panel wpada w pętlę restartów, uruchamiając się ponownie mniej więcej co 10–60 minut.                                                                                                                                                                                                                                                                                                            |
| 4.6.0                                                                                                                       | –         | Dodaje lokalny portal internetowy.                                                                                                                                                                                                                                                                                                                                                                          |
| 4.7.0                                                                                                                       | –         | Zgłoszono: po aktualizacji [urządzenia podrzędne tracą połączenie](https://forum.ewelink.cc/t/nspanel-pro-v4-7-0-feeback/208789). Ponowne uruchomienie przywróciło połączenie z częścią urządzeń, ale nie ze wszystkimi.                                                                                                                                                                                    |
| 4.8.0                                                                                                                       | –         | Nie znaleziono opinii użytkowników. Stabilność nieznana.                                                                                                                                                                                                                                                                                                                                                    |

Jeśli po aktualizacji czujnik zbliżeniowy działa inaczej, uruchom w Panel Assistant konfigurację czujnika krok po kroku.

W przypadku Ethernetu przez USB [jednemu z właścicieli](https://github.com/seaky/nspanel_pro_tools_apk/discussions/170) udało się uruchomić dwa adaptery na 120P. Nie podał wersji oprogramowania układowego. Adapter Ugreen nie działał na jego 86P z wersjami 2.2 i 3.5.

<a id="cdn-url-scheme"></a>

## Schemat adresów URL w CDN

Te informacje przydadzą Ci się tylko wtedy, gdy chcesz samodzielnie sprawdzić adres pobierania.

```text
Full ROM:  https://global-otadl2bsy.coolkit.cc/<channel>/rom/<INDEX>/<full-rom>
Diff:      https://global-otadl2bsy.coolkit.cc/<channel>/rom-diff/<INDEX>/<diff>
```

| Model    | SoC      | `<channel>`          | Nazwa pliku pakietu różnicowego |
| -------- | -------- | -------------------- | ------------------------------- |
| **86P**  | PX30     | `nspanel-pro`        | `CK_<from>_<to>-diff.zip`       |
| **120P** | rk3326-S | `nspanel-pro-ver120` | `CK_<from>_<to>V<apk>-diff.zip` |

`<INDEX>` to numer seryjny przypisany do każdego wydania. Nie da się go ustalić na podstawie numeru wersji. Wszystkie pakiety różnicowe prowadzące do tej samej wersji docelowej mają wspólny indeks.

Sprawdź adres:

```bash
curl -sS -o /dev/null -D - -r 0-0 -L "<url>"  # 206 + Content-Range total = exists
curl -sS -r 0-3 -L "<url>" | od -An -tx1      # 50 4b 03 04 = real ZIP
```

Jeśli otrzymasz kod **403**, wydanie może nadal być dostępne pod innym adresem.
