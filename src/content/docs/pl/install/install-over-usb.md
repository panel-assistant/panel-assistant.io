---
title: Instalacja przez USB
description: Zainstaluj aplikację panelu z przeglądarki za pomocą kabla USB, zanim zamontujesz panel na ścianie.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Zainstaluj aplikację panelu z przeglądarki za pomocą kabla USB. Nie musisz włączać na panelu debugowania przez sieć (ADB).

Jeśli panel jest podłączony na stałe do sieci elektrycznej, wyłącz odpowiedni wyłącznik nadprądowy przed zdjęciem panelu ze ściany. Pozostaw go w pozycji wyłączonej przez cały czas, gdy panel jest podłączony do komputera.

W modelu Sonoff NSPanel Pro 120P instalacja przez USB może usunąć aplikacje i ustawienia panelu, więc [najpierw spróbuj instalacji przez sieć](/pl/hardware/panels/sonoff/#gaining-adb-and-root-access).

<a id="what-you-need"></a>

## Czego potrzebujesz

- [Integracji Panel Assistant](/pl/home-assistant/custom-integration/) i konta administratora Home Assistant.
- Przeglądarki Chrome, Edge lub innej opartej na Chromium. Firefox i Safari nie działają.
- Kabla USB do przesyłania danych. Niektóre kable służą tylko do zasilania.
- [Włączonego **debugowania USB**](/pl/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) w opcjach programisty panelu.
- Dostępu do portu USB, który może znajdować się wewnątrz obudowy. Sprawdź [stronę sprzętu](/pl/hardware/) dla swojego modelu lub zapytaj sprzedawcę. Jeśli na stronie podano, że dostęp przez USB nie został zweryfikowany, przed instalacją poproś dostawcę o instrukcje.

<a id="it-starts-inside-home-assistant"></a>

## Zacznij w Home Assistant

1. Jeśli panel jest podłączony na stałe do sieci elektrycznej, sprawdź, czy wyłącznik nadprądowy jest wyłączony. Podłącz panel do komputera, na którym działa przeglądarka, a nie do serwera Home Assistant.
2. W Home Assistant wybierz kolejno **Ustawienia**, **Urządzenia oraz usługi**, **Dodaj integrację** i **Panel Assistant**.
3. Wybierz **Zainstaluj przez USB na tym komputerze**, a następnie **Otwórz instalator USB**.
4. Pozostaw zalecaną wersję i naciśnij **Kontynuuj**.
5. Otworzy się nowe okno. Nie zamykaj go, nie odłączaj kabla i utrzymuj połączenie z Home Assistant, dopóki instalator nie zgłosi zakończenia instalacji.
6. Naciśnij **Znajdź mój panel** i wybierz panel z listy.
7. Jeśli panel poprosi o zezwolenie na debugowanie USB, zaznacz **Zawsze zezwalaj z tego komputera** i zatwierdź.
8. Potwierdź instalację, gdy pojawi się taka prośba.
9. Jeśli panel nie jest połączony z Wi-Fi, wybierz swoją sieć w instalatorze. Jeśli zamiast tego instalator otworzy ustawienia Wi-Fi panelu, połącz się z siecią tam. Możesz pominąć ten krok i połączyć się później, ale konfiguracja wymaga połączenia.

Gdy komputer i panel są w tej samej sieci, instalator automatycznie otwiera kreator konfiguracji panelu. Jeśli instalator się zatrzyma lub poinformuje, że panel jest zalogowany do innej instancji Home Assistant, postępuj zgodnie z wyświetlanymi instrukcjami. Jeśli instalator o to poprosi, dokończ konfigurację na ekranie panelu.

<a id="if-something-goes-wrong"></a>

## Jeśli coś pójdzie nie tak

- **Panelu nie ma na liście:** sprawdź, czy debugowanie USB jest włączone, a następnie wypróbuj inny kabel. Ponownie naciśnij **Znajdź mój panel**.
  - W systemie Windows panel może się też nie pojawić na liście z powodu braku sterownika USB. Na komputerach Mac i z systemem Linux taki sterownik zwykle nie jest potrzebny.
- **Kabel się odłączył:** podłącz go ponownie i poczekaj na uruchomienie panelu. Jeśli pojawi się prośba o ponowienie próby, naciśnij **Spróbuj ponownie**, a potem **Znajdź mój panel**.
- **Okno instalatora się zamknęło:** otwórz je ponownie z Home Assistant w tej samej przeglądarce i wybierz tę samą wersję. Jeśli kontrole przebiegną pomyślnie, instalator wznowi instalację od zapisanego etapu.

<a id="afterwards"></a>

## Potem

Jeśli pominięto połączenie z Wi-Fi, otwórz na ekranie panelu **Ustawienia sieci** lub aplikację Ustawienia panelu. Tam połącz się ze swoją siecią.

Jeśli po ukończeniu konfiguracji panel nie pojawia się w Home Assistant, ponownie wybierz **Dodaj integrację** i **Panel Assistant**. Następnie wybierz **Dodaj panel w swojej sieci** i podaj [adres panelu](/pl/install/installing-ha-paneld/#over-the-network).

Instalator USB można uruchomić ponownie na panelu z zainstalowaną aplikacją, ale nie spowoduje to jej aktualizacji. Instrukcje aktualizacji znajdziesz na stronie [Aktualizacje i odzyskiwanie](/pl/manage/updates-and-recovery/).
