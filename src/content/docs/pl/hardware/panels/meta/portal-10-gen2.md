---
title: Meta Portal 10" (2. generacja)
description: Dane sprzętowe i porady dotyczące zakupu Meta Portal 10" (2. generacja), model WD50JM. Pomiary wykonaliśmy na fizycznym egzemplarzu tego inteligentnego wyświetlacza z procesorem Qualcomm QCS605 i Androidem 10, na którym działał Panel Assistant bez uprawnień roota.
vendor: Meta
model: Portal 10" (2. generacja), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 cala, 1280 × 800
support: Wstępne
root: Bez uprawnień roota. Do konfiguracji wystarczy przełącznik ADB firmy Meta
webview_ships_with: 'Meta WebView, Chromium 131.0.6778.39 w oprogramowaniu układowym 3051355900018050'
webview_can_reach: 'Chromium 138 — wyłącznie od producenta. W listopadzie 2026 r. Meta zaktualizowała swój WebView do wersji 16.0.1. Inni dostawcy nie są akceptowani. Ta wersja główna Chromium nie otrzymuje już poprawek bezpieczeństwa'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (2. generacja)
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Portal 10" (2. generacja), model **WD50JM**, działa jako panel Home Assistant bez uprawnień roota. Zaloguj się przez Facebooka, a następnie [włącz ADB](#enabling-adb), aby umożliwić instalację aplikacji z komputera. Potem [zainstaluj aplikację przez USB](#installing-panel-assistant).

Obsługa urządzenia Portal wymaga aplikacji panelu w wersji 1.0 lub nowszej.

:::caution
**Nie wylogowuj się z konta Meta i nie wyłączaj aplikacji konfiguracyjnej firmy Meta (`com.facebook.alohaapps.devicesetup`).** Bez nich na testowanym urządzeniu Portal zniknęły zarówno przełącznik ADB, jak i dostępna na ekranie opcja przywracania ustawień fabrycznych firmy Meta. Pomógł dopiero [reset sprzętowy](#recovery-factory-reset), który usuwa wszystko.
:::

<a id="enabling-adb"></a>

## Włączanie ADB

Potrzebujesz komputera z przeglądarką Chrome, Edge lub inną opartą na Chromium oraz kabla USB-C do przesyłania danych.

1. Podczas konfiguracji urządzenia Meta zaloguj się przez Facebooka. Jeśli możesz, odmów pobrania oprogramowania układowego. Meta nie udostępnia sposobu powrotu do poprzedniej.
2. Na urządzeniu Portal otwórz **Ustawienia › Debugowanie**.
3. Dotknij raz opcji **ADB włączone**. Gdy pojawi się prośba, wpisz PIN konta Meta użytego do logowania.
4. Podłącz Portal do komputera przez USB-C.
5. Za pierwszym razem dotknij **Zezwól** na urządzeniu Portal. Jeśli korzystasz z instalatora USB, komunikat pojawi się po naciśnięciu **Znajdź mój panel**.

**Opcja ADB włączone wygląda tak samo przy włączonym i wyłączonym ADB, a każde dotknięcie zmienia jej stan.** Aby sprawdzić stan, uruchom [instalator USB](/pl/install/install-over-usb/) i naciśnij **Znajdź mój panel**. Jeśli urządzenia Portal nie ma na liście, dotknij opcji **ADB włączone** jeszcze raz i sprawdź ponownie.

Jeśli aplikacja panelu jest już zainstalowana, zamiast kroków 2 i 3 dotknij **Program uruchamiający** w menu nawigacyjnym aplikacji, otwórz **Opcje programistyczne** i włącz **Debugowanie USB**.

Nie ma sprawdzonego sposobu na włączenie debugowania sieciowego (ADB przez sieć) bez komputera.

<a id="installing-panel-assistant"></a>

## Instalacja Panel Assistant

1. Uruchom [instalator USB](/pl/install/install-over-usb/) z Home Assistant.
2. Gdy na urządzeniu Portal pojawi się ekran konfiguracji pulpitu, [dodaj panel](/pl/install/installing-ha-paneld/) w Panel Assistant.

Instalator ustawia aplikację panelu jako ekran główny i przyznaje jej dostęp do mikrofonu i kamery. Wyłącza też wygaszacz ekranu i pasek gestu przesunięcia w górę firmy Meta.

Próbuje również wyłączyć mechanizm weryfikacji pakietów Androida. Jeśli się to uda, Portal przestanie sprawdzać, czy nowe aplikacje mają podpis firmy Meta.

Jeśli pulpit ma niewłaściwy rozmiar, zmień **Powiększenie (%)** w ustawieniach [wbudowanego renderera](/pl/manage/built-in-renderer/).

<a id="before-you-buy"></a>

## Przed zakupem

- **Potrzebujesz konta na Facebooku.** Może to być nowe konto utworzone dla panelu. Logowanie przez WhatsApp u nas nie działało.
- **Konto musi pozostać zalogowane.** Po wylogowaniu nie znaleźliśmy sposobu na ponowne włączenie ADB.
- **ADB nie pozostaje włączone.** Według zgłoszeń wyłącza się przy każdym ponownym uruchomieniu urządzenia. W naszych testach po każdym ponownym uruchomieniu przestawało też działać debugowanie sieciowe. Zwykłe [aktualizacje](#updates) nie wymagają żadnej z tych funkcji.
- **Meta wycofuje Portal.** Jej usługi, a być może również metody logowania, mogą przestać działać.

Jeśli chcesz, aby debugowanie USB włączało się ponownie po każdym restarcie, włącz opcję **Pozostaw ADB przez USB włączone**. Znajdziesz ją na stronie **Konfiguruj** panelu, w zaawansowanych ustawieniach sekcji **System**.

<a id="what-works"></a>

## Co działa

Przetestowaliśmy jeden egzemplarz urządzenia Portal z dystrybucji detalicznej, bez uprawnień roota, z oprogramowaniem układowym `QKQ1.210213.001.3051355900018050` (poprawka bezpieczeństwa 2020-08-05). Od tego czasu zaktualizowało się ono do oprogramowania układowego `3051392000021050`, a aplikacja nadal na nim działa.

- **Pulpit:** działa płynnie.
- **Kamera:** domyślnie wyłączona. Włącz ją na karcie **Kamera** na stronie Konfiguruj.
- **Obsługa głosowa:** mikrofony, hasło wybudzania i odpowiedzi głosowe działają z [asystentem głosowym](/pl/manage/voice-assistant/).
- **Światło otoczenia:** jasność i barwa.
- **Wyłączanie ekranu:** podświetlenie gaśnie całkowicie.
- **Wybudzanie:** dotknij ekranu dwukrotnie. Ruch w pobliżu również wybudza ekran.

<a id="current-limitations"></a>

## Bieżące ograniczenia

- **Nie włączaj automatycznego usypiania. Domyślnie jest wyłączone.** Gdy jesteś przed ekranem, może się on wielokrotnie wyłączać i ponownie wybudzać.
- **Pierwszej odpowiedzi głosowej może nie być słychać.** Początkowa głośność multimediów może wynosić zero. Ustaw ją za pomocą encji **Odtwarzacz multimediów** panelu w Home Assistant.
- **Aplikacja Ustawienia firmy Meta ukrywa ustawienia Androida.** Aby je otworzyć, w menu nawigacyjnym aplikacji panelu dotknij **Program uruchamiający**, a następnie **Ustawienia**.
- **W wersjach aplikacji panelu wcześniejszych niż 1.1.0-rc2 nie można wyłączyć ekranowego wskaźnika kamery w aplikacji.**

<a id="updates"></a>

## Aktualizacje

Rozpocznij aktualizację w Home Assistant. Jeśli na ekranie urządzenia Portal pozostanie monit Androida o instalację, dotknij **Zainstaluj**. Od wersji 1.0 aktualizacje działają po ponownym uruchomieniu bez uprawnień roota i debugowania sieciowego.

Jeśli aplikacja panelu nie ma uprawnień do instalowania aktualizacji, po ponownym uruchomieniu urządzenia Portal w Home Assistant pojawi się zgłoszenie w sekcji Naprawy. Od wersji 1.1.0-rc2 zgłoszenie pojawia się również wtedy, gdy weryfikator pakietów Androida odrzuci aktualizację. W obu przypadkach:

1. Włącz [ADB](#enabling-adb) i podłącz Portal do komputera przez USB.
2. Uruchom instalator USB z Home Assistant zgodnie z instrukcją dla [panelu, którego nie można zaktualizować](/pl/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Instalator ponownie włączy debugowanie sieciowe, aby umożliwić aktualizację.
3. Ponownie rozpocznij aktualizację, a następnie sprawdź, czy Portal nadal otwiera pulpit jako ekran główny.

<a id="privacy"></a>

## Prywatność

Na urządzeniu Portal nadal działa oprogramowanie firmy Meta. Nie przeprowadziliśmy pełnego audytu.

- **Analiza obrazu z kamery przez oprogramowanie firmy Meta działa bez zapalania zielonej lampki.** Mechanizm wykrywania ruchu i obecności stale obserwuje pomieszczenie za pomocą osobnego strumienia obrazu o obniżonej jakości.
- **Zielona lampka świeci za każdym razem, gdy aplikacja panelu korzysta z kamery.** Aplikacja nie może otworzyć strumienia firmy Meta.
- **Aplikacje firmy Meta łączą się z jej serwerami.** W ciągu około 25 minut po przywróceniu ustawień fabrycznych wysłały około 3 MB danych. Nie zaobserwowaliśmy wysyłania wideo, ale test był zbyt krótki, by to wykluczyć.
- **Meta rejestruje aktywność,** w tym użycie suwaka prywatności i stan lampki kamery.
- **Suwak prywatności działa w aplikacji panelu.** Po zasłonięciu kamery aplikacja nie otrzymuje z niej obrazu. W pozycji wyłączenia mikrofonów asystent głosowy niczego nie słyszał.
- **Od wersji 1.0 aplikacja zgłasza w tej pozycji wyciszenie mikrofonu.** Nie sprawdziliśmy tego w Home Assistant.
- **Gdy kamera jest włączona, strumień z kamery aplikacji panelu jest dostępny w sieci lokalnej.** Jeśli aplikacja ma dostęp do mikrofonu, strumień zawiera też dźwięk z pomieszczenia.

<a id="recovery-factory-reset"></a>

## Odzyskiwanie: przywracanie ustawień fabrycznych

Reset usuwa wszystko, w tym aplikację panelu i jej ustawienia. Działa bez aplikacji firmy Meta, sprawnego ekranu i ADB. Ponowna konfiguracja wymaga zalogowania się w usłudze Meta, więc nie resetuj sprawnego urządzenia Portal.

1. Odłącz zasilanie i **odłącz wszystkie kable USB łączące urządzenie z komputerem**.
2. Przytrzymaj **oba przyciski głośności** i ponownie podłącz zasilanie. Trzymaj przyciski, aż Portal wyświetli informację o kasowaniu danych.
3. Ponownie przejdź przez konfigurację urządzenia Meta, [włącz ADB](#enabling-adb) i [zainstaluj Panel Assistant](#installing-panel-assistant).

Jeśli komputer wykryje Portal jako urządzenie USB Qualcomm, reset się nie rozpoczął. Nic się nie zmieniło. Zacznij ponownie od kroku 1.

<a id="specifications"></a>

## Dane techniczne

Sprzedawany również jako Meta Portal, Facebook Portal, Portal (2. generacja) i Portal 10". Android zgłasza model `Portal` i urządzenie `omni`.

|            |                                                                                                                |
| ---------- | -------------------------------------------------------------------------------------------------------------- |
| SoC        | Qualcomm **QCS605**, 8 rdzeni                                                                                  |
| RAM        | Około **3 GB**                                                                                                 |
| Pamięć     | 6,7 GB na aplikacje i dane, około 3,9 GB wolnego miejsca po konfiguracji. Brak gniazda karty pamięci           |
| Ekran      | **1280×800** w orientacji poziomej, 10,1 cala                                                                  |
| Android    | 10 (API 29), arm64-v8a                                                                                         |
| Czujniki   | Akcelerometr i czujnik nachylenia, czujnik światła otoczenia z pomiarem barwy. **Brak czujnika zbliżeniowego** |
| Kamera     | **13 MP**. Aplikacje mają dostęp do obrazu 1280×720                                                            |
| Dźwięk     | Dwa mikrofony, jeden głośnik                                                                                   |
| Prywatność | Suwak z trzema pozycjami: wszystko włączone, kamera zasłonięta, kamera zasłonięta i mikrofony wyłączone        |
| Przyciski  | Tylko regulacja głośności. Brak przycisku zasilania                                                            |
| Łączność   | Wi-Fi, Bluetooth z obsługą Bluetooth Low Energy                                                                |
| Root       | Brak. Nie jest znany sposób odblokowania bootloadera                                                           |

<a id="firmware"></a>

## Oprogramowanie układowe

[Katalog oprogramowania układowego](/pl/hardware/firmware/builds/meta-portal-10-gen2/) zawiera listę kompilacji i pliki do pobrania. Bootloader jest zablokowany, więc nie można wgrać obrazu systemu. Informacje o badaniach społeczności nad tym oprogramowaniem znajdziesz w sekcji [CVE-2026-43499](/pl/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Zespół Panel Assistant nie sprawdzał wyników tych badań.
