---
title: Bezpieczeństwo instalacji
description: Jak utworzyć kopię zapasową panelu, co jest zapisywane przed aktualizacją i co zrobić, gdy instalacja zostanie przerwana.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<span id="backed-up-before-every-update"></span>

<a id="backed-up-before-app-updates"></a>

## Kopia zapasowa przed aktualizacjami aplikacji

Przed usunięciem aplikacji lub wyczyszczeniem jej danych zawsze utwórz pełną kopię zapasową. Zrób to też przed aktualizacją aplikacji, bo automatyczne tworzenie kopii może się nie udać.

1. W Home Assistant wybierz panel na pasku bocznym Panel Assistant.
2. Otwórz kartę **Instalacja**. W sekcji **Kopia zapasowa i przywracanie** wybierz **Pobierz kopię zapasową**.
3. Ustaw frazę hasłową, aby otrzymać zaszyfrowany plik `.hpb`. Utraconej frazy hasłowej nie można odzyskać. Niezaszyfrowana kopia zapasowa to plik `.zip`.
4. Sprawdź, czy pobrany plik nie jest pusty, i przechowuj go w bezpiecznym miejscu. Oba formaty mogą zawierać dane uwierzytelniające.

Aby przywrócić kopię, otwórz kartę **Instalacja**, a następnie wybierz **Przywróć**. Wynik pojawi się na tej samej karcie.

W Panel Assistant 1.1 możesz też przywrócić automatyczną kopię zapasową, wybierając **Wszystkie panele → Kopie zapasowe** na pasku bocznym.

Kopia zawiera ustawienia, zapisany stan panelu i katalog profili. Jeśli opcja **Uwzględnij dane logowania do Home Assistant Companion** jest dostępna i zaznaczona, kopia zawiera też dane logowania do Home Assistant Companion. Po przywróceniu kopii panel od nowa tworzy katalog encji i gromadzi historię pomiarów zbliżenia oraz oświetlenia otoczenia.

Panel Assistant próbuje utworzyć kopię zapasową ustawień przed każdą aktualizacją aplikacji z poziomu Home Assistant. Jeśli to się nie uda:

- **Panel Assistant 1.0** zatrzymuje aktualizację. Przechowuje do pięciu kopii zapasowych na panel.
- **Panel Assistant 1.1** zatrzymuje aktualizację, jeśli panel pozostaje zajęty. W większości pozostałych przypadków przeprowadza aktualizację bez nowej kopii zapasowej i wyświetla powiadomienie **Nie udało się utworzyć kopii zapasowej przed aktualizacją**. Przechowuje kopie zapasowe według wieku, a dla każdego panelu zachowuje też do pięciu najnowszych migawek zapisanych przed aktualizacją.

<a id="if-an-install-stops-part-way"></a>

## Jeśli instalacja zostanie przerwana

Możesz uruchomić ją ponownie, ale najpierw sprawdź, czy pojawił się komunikat.

- **Przez sieć:** jeśli Home Assistant wyświetla komunikat, [znajdź go w sekcji Rozwiązywanie problemów](/pl/manage/troubleshooting/#a-network-install-stopped-partway) i wykonaj opisane kroki. W przeciwnym razie dodaj panel ponownie pod tym samym adresem. Home Assistant sprawdza panel przed wprowadzeniem jakichkolwiek zmian.
- **Przez USB:** postępuj zgodnie z instrukcjami instalatora. Jeśli instalator został zamknięty, otwórz go ponownie z Home Assistant w tej samej przeglądarce. Instalator sprawdzi krok, na którym przerwano instalację, a następnie ją wznowi.

<a id="if-the-panel-app-is-already-installed"></a>

## Jeśli aplikacja panelu jest już zainstalowana

- **Przez sieć:** Home Assistant łączy się z panelem i niczego nie instaluje.
- **Przez USB:** jeśli na panelu jest dokładnie wybrana wersja aplikacji, instalator kończy konfigurację. W przypadku każdej innej wersji ponownie nawiązuje połączenie bez [aktualizowania aplikacji](/pl/manage/updates-and-recovery/).

<a id="what-panel-assistant-leaves-alone"></a>

## Czego Panel Assistant nie zmienia

Podczas instalacji aplikacja staje się ekranem głównym panelu, a niektóre ustawienia systemu Android ulegają zmianie. Zanim zaczniesz, przeczytaj, [co zmienia konfiguracja](/pl/install/installing-ha-paneld/#on-the-panel).

Panel Assistant nigdy nie rootuje panelu ani nie zmienia jego oprogramowania układowego. Na niektórych panelach z uprawnieniami root możesz [samodzielnie utworzyć kopię zapasową oprogramowania układowego](/pl/hardware/guides/firmware-backup-and-restore/).
