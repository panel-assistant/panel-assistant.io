---
title: Rozwiązywanie problemów
description: Typowe problemy z panelem ściennym i co warto sprawdzić najpierw.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Jeśli żadna z poniższych sekcji nie opisuje twojego problemu, otwórz raport samego panelu:

1. W Home Assistant otwórz **Ustawienia → Urządzenia i usługi → Panel Assistant**. Otwórz stronę urządzenia panelu i sprawdź jego czujnik stanu.
2. Wybierz **Odwiedź**.
3. Na karcie **Możliwości** otwórz **Zrzut danych diagnostycznych** (`/diag`).

Jeśli Home Assistant nie może połączyć się z panelem, sprawdź zasilanie panelu i połączenie z siecią. Następnie otwórz `http://<panel-address>:8888/diag` w przeglądarce.

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## Pulpit jest pusty, wyświetla się częściowo lub jest pełen błędów skryptów

1. Sprawdź systemowy WebView, który wyświetla pulpit. Jego przestarzała wersja to najczęstsza przyczyna problemu. Poradnik [Aktualizacja systemowego WebView](/pl/hardware/guides/update-the-webview/) opisuje sposób aktualizacji na twoim panelu.
2. Na stronie urządzenia panelu naciśnij **Załaduj ponownie pulpit**.
3. Jeśli wbudowany pulpit nadal nie reaguje, w Panel Assistant 1.1 [włącz i naciśnij przycisk **Uruchom ponownie aplikację pulpitu**](/pl/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app). Jest dostępny tylko na obsługiwanych panelach.

Jeśli WebView jest aktualny, zobacz sekcję [Uruchamianie i odzyskiwanie](/pl/manage/built-in-renderer/#startup-and-recovery).

<a id="the-dashboard-is-slow"></a>

## Pulpit działa wolno

Na stronie [Wydajność](/pl/manage/performance/) znajdziesz informacje o tym, co mierzyć i co zwykle pomaga.

<a id="the-installer-cannot-reach-the-panel"></a>

## Instalator nie może połączyć się z panelem

Przez sieć:

1. Sprawdź adres panelu na liście urządzeń w routerze.
2. W Ustawieniach panelu sprawdź, czy debugowanie sieciowe (sieciowe ADB na porcie TCP 5555) jest nadal włączone. Niektóre panele wyłączają je po ponownym uruchomieniu.
3. Jeśli panel poprosi o autoryzację połączenia, zaakceptuj ją.

Przez USB:

1. Użyj Chrome, Edge lub innej przeglądarki opartej na Chromium na komputerze, do którego podłączony jest kabel.
2. Sprawdź, czy debugowanie USB jest włączone, a następnie wypróbuj inny kabel.

[Przygotowanie panelu](/pl/install/prepare-a-panel/) i [strony poświęcone sprzętowi](/pl/hardware/) opisują, jak włączyć debugowanie. Jeśli panel nie przyjmuje połączenia sieciowego, [zainstaluj przez USB](/pl/install/install-over-usb/).

<a id="instalacja-sieciowa-zatrzymała-się-w-trakcie"></a>

<a id="a-network-install-stopped-partway"></a>

## Instalacja przez sieć została przerwana

Nie odinstalowuj Panel Assistant, nie czyść jego danych ani nie resetuj panelu.

Znajdź poniżej swój komunikat i wykonaj opisane kroki.

Czy panel jest już dodany, a komunikat pojawił się podczas zezwalania na aktualizacje w opcji **Konfiguruj** lub w ramach naprawy? Jeśli tak, ponów próbę w tym samym miejscu. Nie dodawaj integracji ponownie, nawet jeśli któryś z kroków to zaleca.

<a id="no-apk-was-installed"></a>

### Nie zainstalowano APK

Komunikat informuje, że niczego nie zainstalowano, nie zainstalowano aplikacji lub APK (jej pliku instalacyjnego) albo nie wprowadzono żadnych zmian na panelu.

1. Sprawdź, czy panel jest włączony i dostępny w twojej sieci pod tym samym adresem.
2. Ponownie dodaj integrację Panel Assistant i wpisz ten adres.
3. Jeśli instalacja ponownie zatrzyma się w tym samym miejscu, a Panel Assistant jest na panelu, wykonaj kroki z następnej sekcji. Jeśli nie ma go na panelu, [poproś o pomoc](#the-install-may-have-changed-the-panel).

<a id="installed-but-not-started-or-checked"></a>

### Zainstalowano, ale nie uruchomiono lub nie sprawdzono

Komunikat informuje, że Panel Assistant jest zainstalowany, ale Home Assistant nie mógł go uruchomić, połączyć się z nim lub dokończyć sprawdzania.

1. Otwórz Panel Assistant z listy aplikacji panelu i poczekaj na ekran konfiguracji lub pulpit. Jeśli nie pojawi się żaden z nich, nie ponawiaj automatycznej instalacji: [poproś o pomoc](#the-install-may-have-changed-the-panel).
2. Ponownie dodaj integrację Panel Assistant z tym samym adresem. Gdy aplikacja odpowie, Home Assistant niczego nie zainstaluje.
3. Jeśli zobaczysz komunikat „Dokończ konfigurację tego panelu”, wybierz **Otwórz kreator konfiguracji** i przejdź przez wszystkie kroki.
4. Jeśli zobaczysz komunikat „Panel Assistant jest zainstalowany, ale niepołączony”, wybierz **Połącz z Home Assistant**.

Home Assistant może poinformować, że na panelu jest już inna kompilacja. Jeśli tak, otwórz aplikację na panelu, zamknij okno dialogowe i ponownie dodaj panel.

<a id="the-install-may-have-changed-the-panel"></a>

### Instalacja mogła wprowadzić zmiany na panelu

Komunikat informuje, że instalacja została przerwana w trakcie, mogła się nie zakończyć lub nie udało się potwierdzić jej zakończenia. W starszych wersjach instalator „zatrzymał się z nierozpoznanym wynikiem” lub nie może potwierdzić, że kontynuowanie jest bezpieczne.

Na razie nie ponawiaj instalacji automatycznej. W oknie naprawy wybierz **Spróbuj ponownie** dopiero po sprawdzeniu panelu i [raportu dla pomocy technicznej](/pl/home-assistant/support-report/). Spójrz na panel:

- **Panel Assistant jest widoczny na ekranie lub otwiera się z listy aplikacji:** aby go połączyć, wykonaj kroki z [poprzedniej sekcji](#installed-but-not-started-or-checked).
- **Na panelu nie ma Panel Assistant:** poproś o pomoc w [zgłoszeniach integracji](https://github.com/panel-assistant/ha-integration/issues). Podaj model panelu, wybraną wersję, pełny komunikat oraz wiersze dziennika Home Assistant zawierające `panel_assistant`.

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## W Home Assistant brakuje sprzętu panelu

[Strony poświęcone sprzętowi](/pl/hardware/) opisują, co udostępnia każdy panel.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## Panel utknął na czarnym ekranie lub aplikacja się zawiesiła

Postępuj zgodnie z poradnikiem [Odzyskiwanie dostępu do zawieszonego panelu](/pl/hardware/guides/rescue-a-stuck-panel/). Najpierw przeczytaj zawarte w nim zasady bezpieczeństwa elektrycznego. Jeśli nie uda się przywrócić panelu do działania, zobacz [Wymiana uszkodzonego panelu](/pl/manage/replace-a-panel/).

<a id="https-and-lets-encrypt-certificate-errors"></a>

## Błędy certyfikatów HTTPS i Let's Encrypt

Ta sekcja dotyczy sytuacji, gdy tylko panel zgłasza błąd niezaufanego certyfikatu. Sprawdź, czy odwrotne proxy udostępnia łańcuch oparty wyłącznie na ECDSA, prowadzący do `ISRG Root X2` bez podpisu krzyżowego `ISRG Root X1`. Jeśli tak, skonfiguruj proxy lub klienta ACME, aby udostępniał domyślny certyfikat z łańcuchem prowadzącym do `ISRG Root X1`.

W zarchiwizowanych pełnych obrazach ROM paneli ściennych występują następujące certyfikaty główne:

- **ISRG Root X1 (`6187b673.0`):** obecny we wszystkich obrazach.
- **ISRG Root X2 (`8794b4e3.0`):** obecny na panelach z Androidem 14, takich jak Sunworld P76S01 i ZHICAI SMT1019. Obecny również w oprogramowaniu układowym Shelly Wall Display w wersji 2.8.5 i nowszych. Nie ma go w pozostałych zarchiwizowanych obrazach paneli z Androidem 8.1, 9, 10 i 11.

W Panel Assistant 1.1 wiersz `[tls-trust]` w raporcie `/diag` panelu pokazuje, którym z tych certyfikatów panel ufa.

<a id="the-panels-clock-or-timezone-is-wrong"></a>

## Zegar lub strefa czasowa panelu są nieprawidłowe

W Panel Assistant 1.1 z aplikacją panelu w wersji 1.1 sprawdź, czy opcja **Używaj czasu i strefy czasowej Home Assistant** jest włączona. Co pięć minut panel sprawdza czas w Home Assistant.

Jeśli różnica czasu uniemożliwia bezpieczne połączenie, może być konieczne ręczne ustawienie zegara.

<a id="see-the-panels-live-log"></a>

## Podgląd dziennika panelu na żywo

- **Panel Assistant 1.1:** otwórz **Wszystkie panele** na pasku bocznym Panel Assistant i wybierz **Dzienniki**.
- **Panel Assistant 1.0:** użyj karty **Dzienniki** na stronie samego panelu.

W wersji 1.1 pozostaw kartę otwartą. Jeśli nie ustawisz miejsca docelowego dziennika, karta pokazuje wpisy tylko wtedy, gdy jest otwarta. Ponowne uruchomienie Home Assistant usuwa wpisy z karty.

<a id="something-else"></a>

## Coś innego

Zapytaj w [zgłoszeniach integracji](https://github.com/panel-assistant/ha-integration/issues) lub, w sprawach samej aplikacji panelu, w [zgłoszeniach ha-paneld](https://github.com/panel-assistant/android/issues). Podaj model panelu oraz wersję widoczną na stronie urządzenia i dołącz pobrany z tej strony plik diagnostyczny.

Przed opublikowaniem przeczytaj dane diagnostyczne. Usuń wszystko, co pozwala zidentyfikować twój panel, sieć lub konfigurację Home Assistant.
