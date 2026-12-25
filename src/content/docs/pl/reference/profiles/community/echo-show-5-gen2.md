---
title: Echo Show 5 Gen 2 (raport właściciela o LineageOS)
description: Co zgłosił właściciel Echo Show 5 z 2021 r. z LineageOS 18.1 i czego jeszcze nie zweryfikowano.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Jeśli kupujesz urządzenie do wyświetlania pulpitu Home Assistant, wybierz inny panel z [przewodnika po panelach](/pl/install/supported-panels/). Przed zakupem sprawdź dokładny model i oprogramowanie układowe. Panele ścienne mogą też wymagać puszki montażowej, podłączenia do sieci elektrycznej i udziału instalatora.

Ceny w Wielkiej Brytanii sprawdzone 22 listopada 2026 r.:

- Używany Echo Show 5 z 2021 r.: [£44.98](https://www.cashconverters.co.uk/shop/music-tv--video/home-theatre-tvs--hifi-stereos/wired-speakers/smart-speaker/027700188681) z dostawą, w dobrym stanie.
- Nowy [Sonoff NSPanel Pro 86P](/pl/hardware/panels/sonoff/nspanel-pro-86p/), kompaktowy panel ścienny z miejscem na kilka elementów sterujących: [£75](https://www.onbuy.com/gb/p/sonoff-nspanel-pro-smart-home-control-panel-86-type~p208961167/), ze standardową dostawą w cenie.
- Nowy [Shelly Wall Display X2i](/pl/hardware/panels/shelly/wall-display-x2i/), większy panel ścienny: [£159.99](https://shellystore.co.uk/product/shelly-wall-display-x2i-black/), z bezpłatną standardową dostawą zgodnie z warunkami sprzedawcy.

Jeśli masz już Echo Show 5 z 2021 r. (2. generacja, `cronos`), sprawdź, jaki system na nim działa:

- **Fire OS (oprogramowanie firmy Amazon):** ten system nie jest obsługiwany, więc używaj urządzenia jako Echo. Projekt nie zapewnia wsparcia przy instalacji LineageOS, utrzymaniu społecznościowych obrazów ROM ani odzyskiwaniu urządzenia.
- **LineageOS 18.1 (społecznościowa wersja systemu Android 11):** możesz wypróbować szkic profilu, czyli plik ustawień. Jeden z właścicieli zgłosił, że aplikacja panelu (ha-paneld) działała dobrze. Zespół projektu nie potwierdził jeszcze jej działania na urządzeniu.

<a id="try-the-draft-profile"></a>

## Wypróbuj szkic profilu

1. Pobierz szkic profilu `cronos` dla swojej wersji aplikacji panelu:
   - **1.1.0-rc1 lub nowsza:** [ten plik](https://github.com/panel-assistant/android/blob/main/docs/profiles/unofficial/community-cronos-lineageos18.yaml) to szkic dla wersji 1.1. Aplikacja panelu w wersji 1.0 go odrzuca.
   - **1.0:** starszy [szkic dla wersji 1.0](https://github.com/panel-assistant/android/blob/v1.0.11/docs/profiles/unofficial/community-cronos-lineageos18.yaml) również używa `brightness-zero` do wyłączania ekranu. Nie sprawdza obecności LineageOS i zakłada, że aplikacje mają dostęp do roota. Pasuje tylko wtedy, gdy Android podaje nazwę modelu `AMZN Echo Show 5 (2nd Generation)`, łącznie z `AMZN`.
2. Wykonaj [kroki ręcznego importu](/pl/reference/profiles/community/#trying-a-community-profile-safely).
3. Po ponownym uruchomieniu aplikacji panelu sprawdź aktywny profil i połączenie z Home Assistant. Przetestuj każdą potrzebną funkcję ekranu, zanim pozostawisz panel bez nadzoru.

<a id="what-is-unverified"></a>

## Czego jeszcze nie zweryfikowano

Raporty z lipca 2026 r. dotyczą jednego egzemplarza. Aplikacja działała z profilem Generic, a późniejszy, wstępny profil wbudowany rozpoznawał urządzenie. Nadal nie zweryfikowano:

- połączenia z Home Assistant, działania pulpitu i obsługi dotyku
- przyciemniania, usypiania i wybudzania
- odczytów oświetlenia otoczenia
- obecnego szkicu profilu
- innych modeli Echo Show ani edycji Kids

Na podstawie zgłoszonych wartości podświetlenia nie można ustalić, który sterownik jasności jest obsługiwany ani jakie wartości są bezpieczne dla sprzętu. Opisany egzemplarz ma ekran o przekątnej 5,5 cala i 1 GB RAM.

Przeczytaj [pierwszy raport](https://github.com/panel-assistant/android/issues/28) właściciela, [wyniki późniejszej diagnostyki](https://github.com/panel-assistant/android/issues/28#issuecomment-4953127919) i [surowe obserwacje](https://github.com/panel-assistant/android/issues/28#issuecomment-4983311989).

<a id="profiles-in-panel-assistant-11"></a>

## Profile w Panel Assistant 1.1

Trzy profile dostępne wyłącznie przez import obejmują rodzinę MT8163. Pobierz dwa ostatnie z [folderu profili](https://github.com/panel-assistant/android/tree/main/docs/profiles/unofficial), a następnie wykonaj te same kroki importu:

| Profil                                        | Rewizja | Modele                                                                                               | Uwagi                                                                                                              |
| --------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `community-cronos-lineageos18.yaml`           | `1.2.0` | `cronos`                                                                                             | `setting_defaults.dashboard_zoom: 85` dla ekranu o rozdzielczości 960×480                                          |
| `community-amazon-echo-show-lineageos18.yaml` | `1.1.0` | Echo Show 5: `checkers` (1. generacja), `cronos` (2. generacja); Echo Show 8: `crown` (1. generacja) | Czujnik Solteam `JSA1214`                                                                                          |
| `community-amazon-echo-spot-lineageos18.yaml` | `1.0.0` | Echo Spot 1. generacji `rook`, okrągły ekran o przekątnej 2,5 cala i rozdzielczości 480×480          | Czujnik TI `OPT3001` tylko do pomiaru oświetlenia otoczenia, `sensors.proximity: false`, brak usługi osłony kamery |

`rook` nie oznacza Echo Show 8 (2. generacji). Wszystkie trzy profile mają te same zasady:

- **Dopasowanie:** wartości `ro.product.system.device` musi towarzyszyć identyfikator kompilacji LineageOS (`ro.build.display.id` lub `ro.lineage.device`). Fabryczny Fire OS nigdy nie pasuje.
- **Sterowanie:** profile działają bez dostępu do roota, w tzw. trybie zero-root (`platform.su_form: none`, `platform.app_can_su: false`). Usługa `AccessibilityService` systemu Android obsługuje zdalne dotknięcia, zrzuty ekranu i sterowanie paskiem nawigacji.
- **Wyłączanie ekranu:** domyślna metoda to `brightness-zero`. Nie sprawdzono, czy `accessibility-lock` pozwala wybudzić ekran dotykiem, czy wymaga naciśnięcia przycisku głośności.
- **Osłona kamery:** aplikacja może odczytać stan fizycznego przełącznika prywatności w Show 5/8, ale nigdy nie może go zmienić.
