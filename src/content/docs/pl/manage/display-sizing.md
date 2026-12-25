---
title: Skalowanie wyświetlania
description: Zmień gęstość i rozmiar tekstu, aby pulpit Home Assistant na panelu miał taki sam rozmiar jak w przeglądarce na komputerze.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Jeśli karty na panelu są za duże, przycięte lub za małe, zmień gęstość i rozmiar tekstu.

1. Otwórz ten sam pulpit w przeglądarce na komputerze.
2. W Home Assistant wybierz panel na pasku bocznym Panel Assistant. Otwórz **Instalacja**, a następnie **Skalowanie wyświetlania**.
3. Zmieniaj wartość ustawienia **Gęstość logiczna (dpi)**, aż układ będzie taki sam jak na komputerze. Większa gęstość powiększa wszystkie elementy, a mniejsza je pomniejsza.
4. Dostosuj **Rozmiar tekstu**, aż tekst będzie tej samej wielkości co na komputerze. To ustawienie zmienia rozmiar tekstu na pulpicie, a gęstość zmienia cały układ.

Zmiany są stosowane na bieżąco i zachowywane po ponownym uruchomieniu. Przycisk **Resetuj** przywraca fabryczną gęstość bazową systemu Android i rozmiar tekstu 1.0.

<a id="if-display-sizing-is-locked"></a>

## Jeśli skalowanie wyświetlania jest zablokowane

Aplikacja nie może obecnie zmienić tych ustawień na tym panelu. Jeśli panel korzysta z [wbudowanego mechanizmu renderowania](/pl/manage/built-in-renderer/), zmień zamiast tego **Powiększenie (%)** na zakładce **Konfiguracja**.

Skalowanie wyświetlania zwykle wymaga dostępu do roota zapewnionego przez producenta (`su`) lub [narzędzia pomocniczego roota](https://github.com/panel-assistant/android/blob/main/helper/README.md). Bez obu tych rozwiązań nadal może działać, jeśli pozwala na to oprogramowanie układowe panelu.

<a id="recommended-values"></a>

## Zalecane wartości

Niektóre obsługiwane modele mają zalecaną gęstość, a większość z nich także zalecany rozmiar tekstu. Jeśli panel bez `su` ani narzędzia pomocniczego roota zgłasza te wartości, Panel Assistant próbuje je zastosować podczas konfiguracji przez ADB. Podczas [usuwania aplikacji](/pl/manage/removal-risks/) próbuje przywrócić poprzednie wartości.
