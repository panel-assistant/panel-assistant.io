---
title: Społecznościowe profile paneli
description: Profile społeczności dla paneli nieobjętych aplikacją, ich bezpieczny import i włączanie kamery, której profil nie deklaruje.
sidebar:
  label: Przegląd
  order: 0
sourceCommit: 2ef99e6f646c9c16596e51ebee3c239cce4ec471
---

To katalog profili dostarczonych przez społeczność, które nie są dołączone do ha-paneld. Obecność profilu nie oznacza, że ha-paneld działa na wymienionym sprzęcie sklepowym w stanie fabrycznym. Każdy profil może opisywać konkretne ponowne wgranie systemu, modyfikację firmware lub pojedynczą zgłoszoną instalację zamiast fabrycznego oprogramowania producenta.

Profile społecznościowe nie uczestniczą w automatycznym dopasowywaniu profili dostarczonych z aplikacją panelu. Pobierz osobny plik YAML i sprawdź jego źródło, przetestowane oprogramowanie układowe i ograniczenia. Wykonaj poniższe kroki dla swojej wersji.

Przed zapisem upewnij się, że kontrola lub podgląd potwierdza zgodność każdego warunku w jednej pełnej grupie dopasowania z niezmiennymi danymi panelu. Sama zgodna nazwa nie wystarcza. Aktywacja na panelu ściśle sprawdza tożsamość urządzenia i odrzuca niebezpieczne przechwytywanie ekranu dotykowego, ale nie testuje z wyprzedzeniem wszystkich ścieżek dostępu wymagających uprawnień. Po kontrolowanym restarcie sterowniki poszczególnych funkcji sprawdzają interfejsy i uprawnienia podczas inicjalizacji lub użycia. Niedostępne funkcje pozostają niedostępne, a wynik kontroli przy uruchomieniu decyduje, czy proponowana rewizja pozostanie aktywna, czy nastąpi powrót do poprzedniej. Udana kontrola, import lub aktywacja nie dowodzi działania wszystkich zadeklarowanych funkcji.

## Bezpieczne wypróbowanie profilu społecznościowego

**Wydana aplikacja panelu 1.0**

1. Otwórz stronę urządzenia panelu w Home Assistant, wybierz **Odwiedź**, następnie **Profil**. Wyeksportuj aktywną rewizję i utwórz aktualną pełną kopię panelu. Przy połączeniu bezpośrednim użyj portu HTTP zgłoszonego przez panel (`http://<panel-ip>:8888/profiles` przy domyślnym porcie).
2. Pobierz i sprawdź YAML. Potwierdź, że dokładne założenia dotyczące firmware i modyfikacji opisują posiadany panel.
3. Na stronie **Profil** użyj opcji **Importuj** i **Sprawdź poprawność YAML**. Nie kontynuuj, jeśli dopasowanie tożsamości jest niepełne, brakuje wymaganego skompilowanego sterownika lub kontrola zgłosi niebezpieczne mapowanie wejść. Walidacja nie potwierdza rzeczywistych uprawnień do obsługi sprzętu.
4. Wybierz **Zapisz wersję**, aby zapisać nieaktywną rewizję lokalną. Zapis pozostawia działający profil bez zmian.
5. Testuj i użyj opcji **Aktywuj** tylko wtedy, gdy ktoś może zobaczyć i dotknąć panelu, zgodnie z [listą kontrolną testowania profilu](/pl/reference/profiles/testing/). Aktywacja jest powiązana z dokładnym identyfikatorem profilu, rewizją i skrótem treści.
6. Po restarcie sprawdź zgłoszoną dostępność funkcji, aktywną rewizję, oczekiwane elementy sterujące i encje Home Assistant. Niedostępnej ścieżki nie uznawaj za działającą. Przetestuj **Cofnij**, zanim pozostawisz profil bez nadzoru. Negatywny wynik kontroli przy uruchomieniu może automatycznie przywrócić ostatnią sprawną rewizję.

W samodzielnym trybie aplikacji 1.0 opcja **Włącz tryb automatyczny** przywraca dopasowywanie profili dostarczonych z aplikacją lub wybiera Generic.

**Kompilacje rozwojowe Panel Assistant 1.1 ze zgodną aplikacją panelu**

1. Utwórz aktualną pełną kopię panelu i zachowaj dokładny YAML aktywnej oraz proponowanej rewizji. W Home Assistant otwórz **Wszystkie panele** → **Profile**. W polu **Sprawdź na** wybierz panel docelowy, wklej sprawdzony YAML do edytora i wybierz **Sprawdź**. Przed zapisem przeprowadź te same kontrole tożsamości, zgodności i wejść.
2. Użyj **Zapisz profil**, aby zapisać w bibliotece niezależny profil. Jeśli zamiast tego edytujesz wspólny profil, jego zapis może zaktualizować przypisane do niego panele.
3. Gdy ktoś znajduje się przy panelu, użyj przycisku **Wypróbuj na panelu…**, na którym widnieje nazwa panelu testowego. Po ponownym uruchomieniu aplikacji potwierdź aktywną rewizję, funkcje i encje.
4. W sekcji **Narzędzia panelu** wybierz panel, a następnie otwórz **Odzyskiwanie**. Centralne przypisanie lub ustawienie domyślne może przesłonić lub uniemożliwić odzyskiwanie. Gdy ktoś nadal znajduje się przy panelu, sprawdź dostępność ścieżki odzyskiwania i przetestuj ją przed poleganiem na profilu bez nadzoru.

## Włączanie kamery na panelu, którego profil jej nie deklaruje

Kamera jest dostępna na każdym panelu, który ją ma: gdy profil deklaruje ją przez `hardware.camera` lub gdy Android wykrywa kamerę na panelu, którego profil nic o niej nie mówi. Płyta z działającą kamerą zwykle nie wymaga więc żadnego wpisu w profilu, a grupa Kamera pojawia się w **Konfiguracja** bez edycji YAML.

Trzy warunki nadal mogą powodować jej brak; karta Kamera w **Konfiguracja** wskazuje właściwy zamiast znikać:

- **Profil ją wyłącza.** `hardware.camera: false` jest celowym trzecim stanem, innym niż pominięcie klucza: mówi, że wykryte urządzenie nie jest użyteczną kamerą pomieszczenia, na przykład jest wejściem przechwytywania HDMI. Usuń wiersz lub ustaw `true`, aby udostępnić kamerę.
- **Android nie wykrył żadnej kamery.** Jeśli panel ją ma, zadeklaruj w profilu `hardware.camera: true`. Deklaracja ma pierwszeństwo przed pustą listą, więc pomaga też wtedy, gdy usługa kamery istnieje, ale wykrywanie jest zawodne.
- **Wykrywanie jeszcze nie odpowiedziało.** Nie jest to stwierdzenie o sprzęcie. Poczekaj kilka sekund i odśwież Konfigurację; niczego nie trzeba edytować.

Zadeklarowanie kamery nieudostępnianej przez płytę jest bezpieczne. Lekka kontrola podczas działania odczytuje listę identyfikatorów kamer Androida do raportowania funkcji; zadeklarowana kamera nadal jest oferowana, a płyta bez kamery odmawia otwarcia ze sklasyfikowanym błędem `no_camera_id`, którego zalecenie wskazuje nieprawidłowy profil. Nie destabilizuje to panelu.

Z flagą wiąże się jeden wymóg. Użycie kamery jest blokowane, jeśli panel nie może sygnalizować osobom w pomieszczeniu, że jest otwarta; przy wyłączonym ekranie wymaga to sygnalizacji poza ekranem. Do przechwytywania przy wyłączonym ekranie zapewnij działającą sygnalizację LED. Gdy ekran świeci, wskaźnik ekranowy może spełnić wymóg bez LED. Ustaw `hardware.camera_lens_offset_px`, aby wskaźnik znalazł się pod obiektywem zamiast obok niego.

Flaga nie zmienia pozostałych zasad kamery: pozostaje wyłączona do włączenia, przełącznik nigdy nie jest sugerowanym ustawieniem domyślnym, a włączenie przez encję kamery Home Assistant wymaga zgody na ekranie samego panelu. Ustawienie Kamera w Konfiguracji jest osobną ścieżką konfiguracji właściciela.

## Katalog

- [`community-cronos-lineageos18.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) (oraz `community-amazon-echo-show-lineageos18.yaml` w 1.1.0+ dla `checkers`, `cronos`, `crown` i `rook`): szkice dla LineageOS 18.1 zainstalowanego przez właściciela na urządzeniach Echo Show 5 / 8 i Echo Spot z MT8163. Fabryczny Fire OS nie jest obsługiwany. Podlinkowany szkic `cronos` dla 1.0 używa wyłączania ekranu `brightness-zero` i powstał przed warunkami LineageOS z 1.1.0; w 1.1.0+ oba szkice wymagają `ro.product.system.device` oraz identyfikacji kompilacji LineageOS (więc fabryczny Fire OS nigdy nie pasuje), przełączają wyłączanie ekranu na `KEYCODE_SLEEP`, ponieważ podświetlenie klasy LED MediaTek nie ma `bl_power`, i zachowują przełącznik osłony prywatności kamery wyłącznie do odczytu. Odblokowywanie, flashowanie i utrzymanie ROM-ów wykraczają poza zakres projektu. Zobacz [dane dla tego profilu](/pl/reference/profiles/community/echo-show-5-gen2/).
- [`community-lenovo-thinksmart-view-lineageos.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-lenovo-thinksmart-view-lineageos.yaml): szkic dla LineageOS 15.1 (Android 8.1) zainstalowanego przez właściciela na Lenovo ThinkSmart View. Podlinkowany szkic `0.3.0` dopasowuje `lenovo starview` / `starfire` i wybiera usypianie Androida `KEYCODE_SLEEP`, ponieważ przy zerowej jasności ekran nadal widocznie świeci; rewizja profilu `0.4.0` (dla aplikacji panelu 1.1.0+) dodaje warunek `ro.lineage.device=starfire`, więc fabryczny firmware Lenovo nigdy nie pasuje. Odnotowuje, że dotyk nie wybudza panelu, a przycisk głośności tak, oraz potwierdzenie współtwórcy, że Home Assistant może przyciemnić panel, całkowicie go wyłączyć i ponownie wybudzić. Zobacz [dane dla tego profilu](/pl/reference/profiles/community/lenovo-thinksmart-view/).
- [`community-sunworld-yc-sm55p-p76s01.yaml`](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-sunworld-yc-sm55p-p76s01.yaml): szkic dla 5,5-calowego Sunworld YC-SM55P jednego ze współtwórców na płycie Portworld P76S01. Profil zapisuje potwierdzoną firmware tożsamość RK3576S i zachowawcze ścieżki sterowania Androidem, ale pozostawia opcjonalne czujniki i kamerę wyłączone do testów fizycznych. Jego ogólna tożsamość kompilacji Rockchip nie jest bezpieczna do automatycznego wyboru. Zobacz [dowody dotyczące tego profilu](/pl/reference/profiles/community/sunworld-yc-sm55p/).

Format profilu, granicę zaufania i wymagania wkładu opisują [przewodnik profili środowiska wykonawczego](/pl/reference/profiles/), [dokumentacja formatu](/pl/reference/profiles/format/), [lista kontrolna testowania](/pl/reference/profiles/testing/) i [przewodnik udostępniania](/pl/reference/profiles/sharing/).
