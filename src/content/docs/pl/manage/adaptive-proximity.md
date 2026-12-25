---
title: Adaptacyjne wykrywanie zbliżenia i wybudzanie machnięciem
description: Skonfiguruj czujnik zbliżeniowy panelu, wybudzaj ekran machnięciem i wybierz, kiedy ma się wyłączać.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Aby wybudzać ekran machnięciem, otwórz sekcję **Konfiguracja** w [interfejsie internetowym panelu](/pl/home-assistant/custom-integration/). Otwórz **Zachowanie** i włącz **Wybudzanie machnięciem**. Domyślnie ta opcja jest wyłączona.

Ta funkcja wymaga działającego czujnika zbliżeniowego, którego odczyty panel nauczył się już interpretować. Jeśli interfejs internetowy nie pokazuje, że czujnik jest gotowy do działania, uruchom konfigurację z przewodnikiem.

Niektóre panele wybudzają się, gdy zbliżysz jedną dłoń. Inne wymagają podwójnego machnięcia. Decyduje o tym profil czujnika lub wynik konfiguracji z przewodnikiem.

<a id="guided-setup"></a>

## Konfiguracja z przewodnikiem

1. Otwórz sekcję **Konfiguracja**, a następnie wybierz **Obecność i wybudzanie**.
2. Jeśli opcja jest dostępna, wybierz **Skonfiguruj czujnik zbliżeniowy na panelu**.
3. Postępuj zgodnie z instrukcjami na ekranie samego panelu.
4. Sprawdź wynik i zapisz go na panelu.

![Krok 3 z 7 konfiguracji czujnika zbliżeniowego z przewodnikiem. Podczas odliczania panel prosi o podejście do niego tak jak zwykle.](/screenshots/proximity-setup-screen-480.gif)

Konfiguracja jest opcjonalna, gdy dla ustawienia **Obecność** wybrano tryb **Automatyczny**, a czujnik zgłasza odległość. Czujnik, który zgłasza tylko stan blisko lub daleko, wymaga konfiguracji, chyba że jego profil zawiera wartości domyślne.

Opcja **Przywróć wartości domyślne profilu** zastępuje zapisaną przez ciebie kalibrację wartościami domyślnymi profilu czujnika, o ile są dostępne.

<a id="screen-sleep"></a>

## Usypianie ekranu

W sekcji **Konfiguracja** znajdź kartę **Automatyczne usypianie**. Po włączeniu opcji **Automatyczne usypianie** panel wyłącza ekran, gdy nikogo nie ma w pobliżu. Ustawienie **Obecność** określa sposób wykrywania obecności:

- **Automatyczny** uczy się interpretować odczyty czujnika odległości na podstawie dotknięć ekranu. W przypadku innych czujników korzysta z wartości domyślnych profilu lub konfiguracji z przewodnikiem.
- **Urządzenie Home Assistant** korzysta z urządzeń wykrywających obecność w obszarze panelu.
- **Ręczny** używa odczytów z konfiguracji z przewodnikiem.
- **Hybrydowy** zaczyna od tych odczytów i uczy się dalej.

Gdy panel korzysta z czujnika obecności, czeka co najmniej 10 minut od ostatniego wykrycia obecności lub dotknięcia ekranu. Może nauczyć się czekać dłużej, nawet do godziny.

Gdy ustawienie Obecność ma wartość **Wył.** lub tryb **Urządzenie Home Assistant** nie ma urządzenia, z którego może skorzystać, ekran wyłącza się po upływie czasu określonego w opcji **Czas bez dotyku**. Domyślnie jest to 30 sekund bez dotknięcia ekranu.

<a id="room-lights"></a>

### Światła w pomieszczeniu

Opcja **Światła w pomieszczeniu oznaczają obecność** wymaga Panel Assistant 1.1 i aplikacji panelu w wersji 1.1. Domyślnie jest wyłączona. Działa w każdym trybie ustawienia Obecność, tylko przy włączonym automatycznym usypianiu.

Liczą się światła w obszarze panelu lub te, które wybierzesz. Włączenie jednego z nich wybudza ekran. Dopóki choć jedno światło pozostaje włączone, panel uznaje, że ktoś jest w pobliżu.

Gdy wszystkie światła są wyłączone i panel nie wykrywa niczyjej obecności, ekran wyłącza się po upływie opisanego wyżej czasu oczekiwania.

<a id="home-assistant-entities"></a>

## Encje w Home Assistant

Panel z działającym czujnikiem zbliżeniowym, którego odczyty nauczył się już interpretować, dodaje następujące encje:

- `binary_sensor.<panel>_proximity`: blisko lub daleko.
- `sensor.<panel>_proximity_level`: od 0 (daleko) do 100 (blisko). Czujnik, który zgłasza tylko stan blisko lub daleko, podaje wyłącznie 0 lub 100.

Gdy panel jest połączony, obie encje pokazują stan **Nieznany**, jeśli brakuje wystarczających danych lub czujnik nie działa prawidłowo.

Panel Assistant 1.1 dodaje też encję liczbową Czas bez dotyku, która w chwili utworzenia jest wyłączona.
