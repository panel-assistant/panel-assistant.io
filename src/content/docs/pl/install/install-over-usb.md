---
title: Instalacja przez USB
description: Uruchomienie zupełnie nowego panelu z przeglądarki za pomocą kabla USB, zanim trafi na ścianę.
sourceCommit: 2ef99e6f646c9c16596e51ebee3c239cce4ec471
---

Ścieżka USB jest dla panelu, który wciąż leży w pudełku, albo takiego, którego oprogramowanie producenta utrudnia dostęp przez sieć. Podłącz panel do komputera, przy którym siedzisz, a przeglądarka zainstaluje aplikację panelu prosto przez kabel. Panel nie potrzebuje sieciowego ADB. Przeglądarka musi utrzymywać połączenie z Home Assistant, który dostarcza zweryfikowane wydanie. Większość osób korzysta z tego dokładnie raz, zanim panel zostanie zamontowany.

## Zaczyna się w Home Assistant

Instalator USB uruchamia administrator z Home Assistant: przejdź do **Ustawienia**, **Urządzenia oraz usługi**, **Dodaj integrację**, wybierz **Panel Assistant**, a następnie **Zainstaluj przez USB na tym komputerze**. Link **Dodaj panel** na stronie Panel Assistant na pasku bocznym otwiera ten sam wybór. Home Assistant sprawdza wydanie i przekazuje je instalatorowi, który otwiera się we własnym, bezpiecznym oknie. Dlatego na tej stronie nie ma przycisku instalacji: strona, która wykonuje pracę, przyjmuje wydanie tylko od twojego własnego Home Assistant, więc na panel nie trafi nic, czego Home Assistant nie zweryfikował.

## Czego potrzebujesz

- Zainstalowanej [integracji](/pl/home-assistant/custom-integration/) i konta administratora.
- Przeglądarki opartej na Chromium, takiej jak Chrome lub Edge. Firefox i Safari nie potrafią komunikować się z urządzeniami USB.
- Kabla USB do przesyłania danych między panelem a komputerem z tą przeglądarką. Nie podłączaj go do serwera Home Assistant.
- Dostępu do portu USB panelu. W panelu ściennym port może znajdować się z tyłu lub wewnątrz obudowy. Najpierw sprawdź [stronę sprzętu](/pl/hardware/) dla swojego modelu. Jeśli nie ma tam informacji o położeniu portu, zapytaj sprzedawcę. Jeśli panel jest podłączony na stałe do sieci elektrycznej, wyłącz odpowiedni wyłącznik nadprądowy przed zdjęciem panelu ze ściany. Pozostaw wyłącznik w pozycji wyłączonej przez cały czas, gdy panel jest podłączony do komputera.
- Włączonego debugowania USB w opcjach programisty panelu. Jeśli po podłączeniu panel wyświetli prośbę o autoryzację, ktoś przy panelu musi ją zaakceptować; niektóre panele nigdy o to nie proszą. [Strony sprzętu](/pl/hardware/) opisują znane procedury debugowania i wskazują modele, dla których początkowy dostęp USB pozostaje niezweryfikowany.

## Co się dzieje

1. Wybierz **Otwórz instalator USB**. Na otwartej stronie pozostaw zalecaną wersję i naciśnij **Dalej**. Home Assistant oferuje najnowsze zgodne wersje, które może zweryfikować. Wersje testowe są oznaczone i oferowane, gdy działająca integracja na nie pozwala.
2. Instalator otwiera się w nowym oknie i weryfikuje wydanie. Naciśnij **Znajdź mój panel** i wybierz panel z listy w przeglądarce.
3. Jeśli panel poprosi o zezwolenie na debugowanie USB, zaznacz **Zawsze zezwalaj z tego komputera** i zatwierdź na ekranie panelu. Niektóre panele nie pytają i instalator przechodzi od razu dalej.
4. W przypadku nowej instalacji potwierdź, zanim aplikacja zostanie skopiowana lub zainstalowana. Jeśli zainstalowana jest już dokładnie ta kompilacja, którą wybrano, przycisk Kontynuuj kończy jej konfigurację. Jeśli zainstalowana jest już inna kompilacja aplikacji, instalator ponownie łączy ją z Panel Assistant, w razie potrzeby włączając ADB przez sieć; nie instaluje aktualizacji.
5. Nie odłączaj kabla i nie zamykaj okna instalatora, dopóki nie zgłosi on zakończenia instalacji. Jeśli panel nie jest jeszcze podłączony do Wi-Fi, instalator otworzy na nim przez USB ustawienia Wi-Fi i poczeka, aż tam go połączysz, a gdy tylko panel otrzyma adres w twojej sieci, automatycznie przejdzie do konfiguracji w tej samej karcie. Możesz też pominąć ten krok i połączyć się z Wi-Fi później z ekranu panelu. Gdy komputer jest w tej samej sieci, instalator otworzy kreator konfiguracji panelu automatycznie; jeśli poprosi o dokończenie konfiguracji na ekranie panelu lub poinformuje, że panel jest zalogowany do innej instancji Home Assistant, postępuj zgodnie z wyświetlanymi instrukcjami.

Jeśli panelu nie ma na liście w przeglądarce, sprawdź, czy debugowanie USB jest włączone, a następnie wypróbuj inny kabel. Niektóre kable zasilają panel, ale nie przesyłają danych. W systemie Windows panel może się też nie pojawić na liście z powodu braku sterownika USB. Komputery Mac i komputery z systemem Linux zwykle nie wymagają dodatkowego sterownika.

Jeśli kabel odłączy się w trakcie instalacji, podłącz go ponownie i poczekaj na uruchomienie panelu. Jeśli komunikat o błędzie zaleca ponowienie próby, wybierz **Spróbuj ponownie**, a potem **Znajdź mój panel**. Jeśli okno instalatora zostało zamknięte, otwórz je ponownie z Home Assistant w tej samej przeglądarce i wybierz tę samą wersję. Instalator USB może wznowić instalację od zapisanego etapu dla tego samego panelu i wydania, jeśli kontrole przebiegną pomyślnie. Jeśli instalator się zatrzyma, postępuj zgodnie z instrukcjami na ekranie.

## Potem

Na panelu działa już aplikacja. Jeśli podczas instalacji pominąłeś łączenie z Wi-Fi, użyj przycisku **Ustawienia sieci** na ekranie panelu (lub jego własnej aplikacji Ustawienia), aby połączyć go ze swoją siecią: zarówno kreator konfiguracji, jak i połączenie z Home Assistant tego wymagają. Jeśli po ukończeniu konfiguracji panel nie pojawia się w Home Assistant, przejdź do **Ustawienia**, **Urządzenia oraz usługi**, **Dodaj integrację**, wybierz **Panel Assistant**, a potem **Dodaj panel w swojej sieci** i podaj adres panelu. Instalator USB nie aktualizuje panelu, który ma już aplikację; w tej sprawie zajrzyj do [Aktualizacji i odzyskiwania](/pl/manage/updates-and-recovery/).
