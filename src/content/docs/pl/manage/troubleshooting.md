---
title: Rozwiązywanie problemów
description: Typowe problemy z panelem ściennym i miejsca, od których warto zacząć.
sourceCommit: 03a4ef94d2f13624feee19f2a8df41935d3bc2ac
---

Zacznij od urządzenia panelu w Home Assistant, które ma czujnik stanu i możliwość pobrania diagnostyki, oraz od strony stanu samego panelu: użyj **Odwiedź** na stronie jego urządzenia w Home Assistant. Raport `/diag` odpowiada na większość poniższych pytań bez zgadywania.

Gdy potrzebujesz obserwować bieżące działanie panelu, karta **Logi** na tej stronie przesyła na żywo dziennik aplikacji panelu, z ukrytymi tokenami i hasłami. Aby w Panel Assistant 1.1 zobaczyć wpisy ze wszystkich połączonych paneli na jednej liście, otwórz **Wszystkie panele** na pasku bocznym Panel Assistant i wybierz kartę **Dzienniki**. Wpisy można filtrować według panelu, źródła (Aplikacja, System lub Konsola przeglądarki) i minimalnego poziomu. Gdy w **Ustawieniach** na tej samej stronie jako miejsce docelowe wybrano „Wyłączone”, karta pokazuje nowe wpisy na żywo tylko wtedy, gdy jest otwarta. Karta przechowuje wpisy tylko w pamięci, więc ponowne uruchomienie Home Assistant je usuwa. Wybrane miejsce docelowe może zachować własną kopię.

![Karta Logi interfejsu internetowego panelu przesyłająca dziennik aplikacji na żywo, z polem filtrowania i przyciskami Śledź oraz Wstrzymaj](/screenshots/ui-logs-dark.png)

## Pulpit jest pusty, częściowo narysowany lub pełen błędów skryptów

Najpierw sprawdź systemowy WebView. To zdecydowanie najczęstszy problem przy pierwszym uruchomieniu, a stary WebView daje dokładnie te objawy, wyglądające jak usterka aplikacji panelu. [Aktualizacja systemowego WebView](/pl/hardware/guides/update-the-webview/) opisuje dostępne metody aktualizacji dla poszczególnych paneli.

Jeśli WebView jest aktualny, sekcja [uruchamiania i odzyskiwania](/pl/manage/built-in-renderer/#uruchamianie-i-odzyskiwanie) opisuje, co panel robi, gdy pulpit się nie ładuje, i jak ustalić przyczynę.

<a id="https-and-lets-encrypt-certificate-errors"></a>

## HTTPS i błędy certyfikatów Let's Encrypt

Jeśli Home Assistant wczytuje się przez HTTPS w przeglądarce na komputerze, ale panel ścienny zgłasza błąd niezaufanego certyfikatu, sprawdź, jaki łańcuch certyfikatów Let's Encrypt udostępnia serwer odwrotnego proxy, i porównaj jego certyfikat główny z poniższymi. W Panel Assistant 1.1 wiersz `[tls-trust]` w raporcie `/diag` panelu pokazuje, którym z nich panel ufa.

- **ISRG Root X1 (`6187b673.0`):** obecny w systemowym magazynie zaufanych CA Androida we wszystkich zarchiwizowanych pełnych obrazach ROM paneli ściennych. Standardowe łańcuchy Let's Encrypt RSA i domyślne certyfikaty ECDSA z łańcuchem do X1 są domyślnie akceptowane na tych panelach.
- **ISRG Root X2 (`8794b4e3.0`):** wśród zarchiwizowanych pełnych obrazów ROM paneli ściennych obecny w systemowym magazynie zaufania tylko na panelach z Androidem 14 (takich jak Sunworld P76S01 i ZHICAI SMT1019) oraz w firmware Shelly Wall Display 2.8.5 i nowszym. Nie ma go w pozostałych zarchiwizowanych obrazach paneli z Androidem 8.1, 9, 10 i 11.

Jeśli panel bez `ISRG Root X2` odrzuca połączenie TLS z odwrotnym proxy używającym Let's Encrypt, choć przeglądarka na komputerze je akceptuje, sprawdź, czy proxy udostępnia łańcuch ECDSA prowadzący wyłącznie do `ISRG Root X2` bez podpisu krzyżowego `ISRG Root X1`. Skonfiguruj odwrotne proxy lub klienta ACME, aby udostępniał domyślny certyfikat z łańcuchem prowadzącym do `ISRG Root X1`. Dzięki temu każdy panel będzie mógł zweryfikować łańcuch bez osłabiania weryfikacji TLS.

## Pulpit działa wolno

Częściowo odpowiada za to panel, a częściowo pulpit. [Wydajność](/pl/manage/performance/) opisuje pomiary dostępne na stronie stanu panelu i działania, które zwykle pomagają, a [dokumentacja sprzętu](/pl/hardware/) szereguje obsługiwane panele, aby można było ocenić, czy nie wymagasz zbyt wiele od sprzętu.

## Instalator nie może dotrzeć do panelu

Przez sieć: potwierdź adres panelu i to, że debugowanie sieciowe (sieciowe ADB na porcie TCP 5555) nadal jest włączone w Ustawieniach samego panelu, ponieważ niektóre panele wyłączają je po ponownym uruchomieniu. Jeśli panel wyświetla monit autoryzacji, zaakceptuj go na ekranie panelu. Przez USB: upewnij się, że używasz przeglądarki opartej na Chromium, kabel prowadzi do komputera uruchamiającego przeglądarkę, a debugowanie USB jest włączone. Dostęp do opcji programisty i włączanie debugowania różnią się między modelami; opisują je [Przygotowanie panelu](/pl/install/prepare-a-panel/) i [strony sprzętu](/pl/hardware/). Jeśli panel po prostu nie przyjmuje połączenia sieciowego, zamiast tego [zainstaluj przez USB](/pl/install/install-over-usb/): panel nie potrzebuje sieciowego ADB, a przeglądarka pozostaje połączona z Home Assistant w celu pobrania zweryfikowanego wydania.

## Instalacja sieciowa zatrzymała się w trakcie

Gdy Home Assistant zatrzyma instalację sieciową, komunikat podaje, jak daleko dotarła. Znajdź poniżej zdanie odpowiadające twojemu. W każdym przypadku nie odinstalowuj Panel Assistant, nie czyść jego danych ani nie resetuj panelu: stan panelu wskazuje, gdzie zatrzymała się instalacja.

Tam, gdzie poniższe kroki każą ponownie dodać integrację, jeśli panel jest już dodany, a komunikat pojawił się podczas zezwalania na aktualizacje w **Konfiguruj** lub naprawie, ponów próbę tam i nie dodawaj ponownie integracji.

### Nie zainstalowano APK

Jeśli komunikat mówi, że nie zainstalowano APK lub nie zmieniono panelu, instalacja zatrzymała się przed wprowadzeniem zmian. Sprawdź, czy panel jest włączony i dostępny w sieci pod tym samym adresem, a następnie ponownie dodaj integrację Panel Assistant i wpisz ten sam adres. Home Assistant ponownie sprawdza panel przed wprowadzeniem zmian. Jeśli instalacja zatrzyma się w tym samym miejscu drugi raz, obejrzyj panel i wykonaj następną sekcję, jeśli Panel Assistant jest na nim obecny.

### Zainstalowano, ale nie uruchomiono lub nie sprawdzono

Jeśli komunikat mówi, że APK jest zainstalowane, ale Panel Assistant nie uruchomił się lub nie przeszedł kontroli, aplikacja jest na panelu i brakuje tylko ostatniego kroku. Otwórz Panel Assistant z listy aplikacji panelu i poczekaj na ekran konfiguracji. Następnie ponownie dodaj integrację Panel Assistant z tym samym adresem: gdy aplikacja odpowie, Home Assistant zaproponuje jej połączenie („Panel Assistant jest zainstalowany, ale niepołączony”) i niczego nie zainstaluje. Jeśli Home Assistant informuje, że zainstalowana aplikacja nie jest wybranym wydaniem, wybierz zainstalowaną wersję, którą Ustawienia Androida na panelu pokazują w Aplikacje › Panel Assistant. Jeśli Panel Assistant się nie otwiera lub jego ekran konfiguracji nigdy się nie pojawia, nie ponawiaj automatycznej instalacji: poproś o pomoc zgodnie z następną sekcją.

### Instalacja mogła zmienić panel

Jeśli komunikat mówi, że instalator „zatrzymał się z nierozpoznanym wynikiem”, że instalacja mogła zmienić panel, Home Assistant nie mógł zweryfikować wyniku lub nie może dowieść, że kontynuacja jest bezpieczna, nie zdołał ustalić, jak daleko dotarł panel, więc zatrzymuje się zamiast zgadywać. Nie ponawiaj jeszcze automatycznej instalacji. Najpierw obejrzyj panel: jeśli widoczny jest ekran konfiguracji Panel Assistant lub pulpit albo aplikacja otwiera się z listy aplikacji panelu, wykonaj powyższą sekcję, aby ją połączyć. Jeśli Panel Assistant nie ma na panelu, zapytaj w [zgłoszeniach integracji](https://github.com/panel-assistant/ha-integration/issues) i dołącz model panelu, wybraną wersję, pełny komunikat oraz wiersze dziennika Home Assistant z instalacji (wyszukaj w dzienniku `panel_assistant`).

## Sprzętu panelu brakuje w Home Assistant

Jeśli część encji się pojawia, a inne nie, zwykle odpowiada za to profil sprzętowy modelu, a nie problem połączenia. [Strony sprzętu](/pl/hardware/) opisują, co udostępnia każdy panel.

## Panel ma czarny ekran lub zawieszoną aplikację

Większość paneli ściennych nie ma fizycznych przycisków głośności ani zasilania, więc typowe instrukcje odzyskiwania Androida się nie sprawdzą. Poradnik [Odzyskiwanie dostępu do zawieszonego panelu](/pl/hardware/guides/rescue-a-stuck-panel/) zaczyna się od zasad bezpieczeństwa elektrycznego i metod bez kasowania danych, a potem opisuje metody odzyskiwania udostępniane przez producentów poszczególnych paneli.

## Zegar lub strefa czasowa panelu są nieprawidłowe

W Panel Assistant 1.1 z aplikacją panelu 1.1 opcja **Używaj czasu i strefy czasowej Home Assistant** jest domyślnie włączona. Co pięć minut panel sprawdza czas Home Assistant przez istniejące połączenie i aktualizuje czas oraz strefę czasową, o ile na to pozwala. Gdy różnica czasu jest duża lub panel nie może skorygować strefy czasowej, pojawia się ostrzeżenie. Ustawienia automatycznego czasu w Androidzie i wybrany serwer NTP zostają zachowane. Wyłącz tę opcję, aby za czas odpowiadał Android. Jeśli różnica czasu uniemożliwia bezpieczne połączenie, może być konieczne ręczne ustawienie zegara.

## Coś innego

Jeśli odpowiedzi nie ma na tej stronie ani w podlinkowanej dokumentacji technicznej, zapytaj w [zgłoszeniach integracji](https://github.com/panel-assistant/ha-integration/issues) lub, w sprawach samej aplikacji panelu, w [zgłoszeniach ha-paneld](https://github.com/panel-assistant/android/issues). Podaj model panelu, wersję ze strony urządzenia panelu i pobraną diagnostykę, ponieważ każda odpowiedź zacznie się od tych trzech rzeczy. Diagnostyka ma już ukryte dane wrażliwe, ale przed publicznym opublikowaniem przeczytaj ją i usuń pozostałe informacje identyfikujące panel, sieć lub konfigurację Home Assistant.
