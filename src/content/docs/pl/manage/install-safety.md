---
title: Bezpieczeństwo instalacji
description: Co Panel Assistant sprawdza przed zmianą panelu, dlaczego przerwaną instalację można bezpiecznie uruchomić ponownie i co zapisuje przed aktualizacją.
sourceCommit: 761d6a72fee28ab8639a6dca9fa60452d2cb5ff7
---

Panel Assistant instaluje i aktualizuje panele z Home Assistant. Zaprojektowano go tak, aby instalacja dawała ten sam wynik zarówno przy pierwszym uruchomieniu, jak i po ponownym uruchomieniu po przerwie. Ta strona opisuje, co sprawdza i co zachowuje.

## Kontrola przed wprowadzeniem zmian

Oba instalatory sprawdzają panel przed jego zmianą. Instalator sieciowy sprawdza, co jest już na panelu, i prosi o potwierdzenie instalacji. Panel, na którym działa już aplikacja panelu, zostaje podłączony zamiast ponownie instalowany. Instalator USB nie nadpisuje innej istniejącej instalacji: jeśli zainstalowana jest już dokładnie wybrana kompilacja, kończy jej konfigurację, a jeśli zainstalowana jest inna kompilacja, ponownie łączy ją z Panel Assistant bez instalowania aktualizacji.

Wydanie pochodzi z Twojego własnego Home Assistant. Home Assistant sprawdza je przed przekazaniem instalatorowi, więc do panelu nie trafia nic, czego Home Assistant nie zweryfikował. [Instalacja przez USB](/pl/install/install-over-usb/) i [Dodawanie panelu](/pl/install/installing-ha-paneld/) opisują obie metody.

## Bezpieczne ponowne uruchomienie

Instalację, która zatrzymała się w połowie, można uruchomić ponownie. Przez USB instalator zapisuje postęp w przeglądarce, przed jakimkolwiek dalszym działaniem sprawdza krok, na którym został przerwany, i kontynuuje od tego miejsca zamiast zaczynać od nowa. W sieci ponowne dodanie panelu pod tym samym adresem sprawia, że Home Assistant jeszcze raz sprawdza panel przed wprowadzeniem zmian. Jeśli aplikacja panelu jest już zainstalowana, Home Assistant ją podłącza i niczego nie instaluje.

Gdy Home Assistant nie potrafi ustalić, jak daleko zaszła instalacja, zatrzymuje się zamiast zgadywać i informuje o tym w komunikacie. [Rozwiązywanie problemów](/pl/manage/troubleshooting/#instalacja-sieciowa-zatrzymała-się-w-trakcie) wyjaśnia poszczególne komunikaty i dalsze kroki.

<a id="backed-up-before-every-update"></a>

<a id="backed-up-before-app-updates"></a>

<a id="kopia-zapasowa-przed-każdą-aktualizacją"></a>

## Kopia zapasowa przed aktualizacjami aplikacji

Przed aktualizacją aplikacji panelu z Home Assistant Panel Assistant weryfikuje kopię zapasową ustawień panelu. W wersji 1.0.3 Panel Assistant przechowuje do pięciu kopii zapasowych na panel. W wersji 1.1 kopie zapasowe są przechowywane według wieku, a dla każdego panelu pozostaje też do pięciu najnowszych migawek zapisanych przed aktualizacją. Po aktualizacji aplikacji sprawdza, czy panel znów działa prawidłowo.

Przed zmianą, której nie jesteś pewien, a także zawsze przed usunięciem aplikacji lub wyczyszczeniem jej danych, samodzielnie utwórz pełną kopię zapasową. W interfejsie internetowym panelu otwórz kartę **Instalacja**, wybierz **Pobierz kopię zapasową** w sekcji **Kopia zapasowa i przywracanie** i sprawdź, czy pobrany plik nie jest pusty. Podanie frazy hasłowej tworzy zaszyfrowany plik `.hpb`. Jeśli wyraźnie wybierzesz kopię bez szyfrowania, otrzymasz plik `.zip`. Kopia zawiera ustawienia, trwały stan panelu i katalog profili. Jeśli opcja **Z logowaniem Home Assistant Companion** jest dostępna i zaznaczona, kopia obejmuje też te dane logowania. Oba formaty mogą zawierać dane uwierzytelniające, więc przechowuj kopię w bezpiecznym miejscu. Wyuczony katalog encji i historia pomiarów zbliżenia oraz oświetlenia otoczenia powstają ponownie w miarę uczenia się panelu i nie są odtwarzane z kopii. Aby odtworzyć kopię, na tej samej stronie na karcie **Instalacja** wybierz **Przywróć**.

## Czego Panel Assistant nie zmienia

Panel Assistant nie wgrywa ponownie oprogramowania układowego panelu, nie nadaje mu uprawnień root i nigdy nie ingeruje w jego firmware. Kopia zapasowa i przywracanie na poziomie firmware na niektórych panelach z rootem to osobna, ręczna czynność, opisana w [kopii zapasowej i przywracaniu firmware](/pl/hardware/guides/firmware-backup-and-restore/). [Aktualizacje i odzyskiwanie](/pl/manage/updates-and-recovery/) opisują, co można odzyskać w razie problemów.
