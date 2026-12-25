---
title: Własne hasła wybudzania
description: Zaimportuj model microWakeWord na panele, przetestuj go, dostrój lub wytrenuj własny.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Potrzebujesz dwóch plików. Pierwszy to manifest, czyli mały plik `.json` opisujący model. Drugi to plik `.tflite` ze skwantowanym modelem strumieniowym [microWakeWord](https://github.com/kahrendt/microWakeWord).

Pobierz pasującą parę plików z zaufanego źródła, np. z katalogu `models/v2/` w [repozytorium modeli haseł wybudzania ESPHome](https://github.com/esphome/micro-wake-word-models). Możesz też [wytrenować własny model](#training-a-model).

<a id="importing-the-model"></a>

## Importowanie modelu

Na panelu z mikrofonem otwórz stronę **Konfiguracja**. Jeśli na karcie **Głos** widzisz **Zmień w sekcji Wszystkie panele**, zaimportuj model na wszystkie panele. W przeciwnym razie zaimportuj go na jeden panel.

<a id="on-all-panels-panel-assistant-11"></a>

### Na wszystkich panelach (Panel Assistant 1.1)

1. Na pasku bocznym Panel Assistant otwórz **Wszystkie panele → Ustawienia**.
2. Rozwiń ustawienia zaawansowane na karcie **Asystent głosowy**. W sekcji **Dodaj słowo budzące** wybierz **Importuj wytrenowane słowo budzące…** i naciśnij **Dodaj**.
3. Wybierz razem pliki `.json` i `.tflite`.
4. Sprawdź, czy nowe hasło jest zaznaczone w sekcji **Słowa budzące**, a następnie na tej samej karcie wybierz dla niego [potok](/pl/manage/voice-assistant/#wake-words-and-pipelines) w polu **Uruchamia**.

Panel Assistant wysyła model do zgodnych paneli z mikrofonem, które korzystają ze wspólnych ustawień głosu, gdy tylko się połączą.

Identyfikator hasła wybudzania pochodzi z nazwy pliku `.json`. Jeśli pod tym identyfikatorem są już inne pliki, postępuj zgodnie z instrukcjami w sekcji [Zastępowanie wspólnego hasła wybudzania](#replacing-a-shared-wake-word).

<a id="on-one-panel"></a>

### Na jednym panelu

Import z paska bocznego Panel Assistant udostępnia model także innym zgodnym panelom z mikrofonem. Może zastąpić wspólny model o tym samym identyfikatorze. Aby zaimportować model tylko na ten panel, otwórz panel bezpośrednio pod adresem `http://<panel>:8888`.

1. Na stronie **Konfiguracja** panelu znajdź **Importuj wytrenowane słowo budzące** w ustawieniach zaawansowanych karty **Głos**.
2. Wybierz razem pliki `.json` i `.tflite`, a następnie naciśnij **Importuj**. Jeśli otwierasz panel w trybie Hardened bezpośrednio z innego urządzenia, zatwierdź import na tym panelu.
3. Zaznacz hasło w sekcji **Słowa budzące** i wybierz dla niego potok w sekcji **Potoki słów budzących**. W wersji 1.0 zrób to na każdym panelu, który ma używać tego hasła.

W tej metodzie identyfikator pochodzi z nazwy pliku `.tflite`. Musi zaczynać się literą i nie może być taki sam jak identyfikator dołączonego hasła wybudzania. Ponowny import pod tym samym identyfikatorem zastępuje wcześniejszą kopię, chyba że panel nie może uruchomić nowego modelu.

Manifest może mieć do 16 KiB, a model do 2 MiB.

<a id="if-a-panel-does-not-take-the-model"></a>

### Jeśli panel nie przyjmuje modelu

W sekcji Naprawy w Home Assistant poszukaj wpisu [Zachowane słowo budzące](/pl/home-assistant/repairs/#wake-word-kept) lub [Odrzucone słowo budzące](/pl/home-assistant/repairs/#wake-word-refused). Jeśli panel nie jest połączony, wpis może się nie pojawić.

<a id="replacing-a-shared-wake-word"></a>

### Zastępowanie wspólnego hasła wybudzania

W Panel Assistant 1.1:

1. Zmień nazwę pliku `.json`. Sama zmiana nazwy pliku `.tflite` nie wystarczy.
2. Otwórz **Wszystkie panele → Ustawienia**, a następnie zaimportuj oba pliki w ustawieniach zaawansowanych karty **Asystent głosowy**.
3. Dla nowego hasła wybierz w polu **Uruchamia** tę samą opcję co dla starego, a następnie odznacz stare hasło. Jeśli oba mają tę samą nazwę, stare jest nad nowym.
4. Gdy nowe hasło działa na Twoich panelach, wybierz **Usuń** przy starym haśle. Spowoduje to usunięcie go ze wszystkich paneli. Jeśli nowe hasło nie działa, ponownie zaznacz stare i jeszcze raz wybierz dla niego opcję w polu **Uruchamia**.

<a id="testing-and-tuning"></a>

## Testowanie i dostrajanie

1. W Panel Assistant 1.1 otwórz **Wszystkie panele → Dzienniki** i ustaw filtr tak, aby wyświetlić dziennik **Aplikacja** danego panelu. W wersji 1.0 otwórz `http://<panel>:8888/logs`.
2. Wyświetl wpisy na poziomie **Informacje**, a następnie wypowiedz hasło wybudzania, gdy asystent głosowy nasłuchuje.
3. Poszukaj wpisu z wynikiem tuż poniżej progu, np. `wake word my_wake_word heard at 0.86, short of its cutoff`.

**Wyniki często są tuż poniżej progu:** zwiększ **Czułość budzenia** na karcie **Głos**. Możesz też nieco obniżyć `probability_cutoff` w manifeście.

**Asystent wybudza się przez pomyłkę:** zmniejsz **Czułość budzenia** lub zwiększ `probability_cutoff`. W Panel Assistant 1.1 odsłuchaj [nagrania wybudzeń](/pl/manage/voice-assistant/#wake-clips), aby sprawdzić, co wybudziło asystenta.

**Brak wpisów z wynikiem tuż poniżej progu:** sprawdź, czy mikrofon działa i czy hasło wybudzania jest zaznaczone. Bardzo niskie wyniki nie są zapisywane w dzienniku.

**Rozpoznawanie nadal działa słabo:** ponownie wytrenuj model na bardziej zróżnicowanych próbkach.

Po zmianie manifestu lub modelu ponownie zaimportuj oba pliki. W przypadku wspólnego hasła wybudzania w wersji 1.1 postępuj zgodnie z instrukcjami w sekcji [Zastępowanie wspólnego hasła wybudzania](#replacing-a-shared-wake-word).

<a id="training-a-model"></a>

## Trenowanie modelu

Postępuj zgodnie z instrukcjami w [notatniku treningowym microWakeWord](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) autorstwa Kevina Ahrendta. Podaj swoją frazę, a notatnik wygeneruje próbki mowy, wytrenuje model i wyeksportuje plik `.tflite`. Następnie [napisz manifest modelu](#writing-the-manifest).

Według notatnika modele wytrenowane na zawartych w nim przykładowych zbiorach danych nadają się do użytku osobistego i niekomercyjnego.

<a id="writing-the-manifest"></a>

## Pisanie manifestu

Dostosuj do swojego modelu poniższy przykład, czyli dołączony manifest Hey Jarvis:

```json
{
  "type": "micro",
  "wake_word": "Hey Jarvis",
  "author": "Kevin Ahrendt",
  "website": "https://www.kevinahrendt.com/",
  "model": "hey_jarvis.tflite",
  "trained_languages": ["en"],
  "version": 2,
  "micro": {
    "probability_cutoff": 0.97,
    "feature_step_size": 10,
    "sliding_window_size": 5,
    "tensor_arena_size": 22860,
    "minimum_esphome_version": "2024.7.0"
  }
}
```

| Pole                  | Wartość                                                                                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `type`                | `micro`                                                                                                                                    |
| `model`               | Nazwa pliku `.tflite` bez ścieżki do katalogu                                                                                              |
| `probability_cutoff`  | Od 0 do 1. Wyższa wartość oznacza mniej fałszywych wybudzeń, ale więcej pominiętych. Dołączone modele używają wartości od `0.9` do `0.97`. |
| `feature_step_size`   | Całkowita liczba milisekund, w wersji 1.1 od 1 do 30. Dołączone modele używają wartości 10.                                                |
| `sliding_window_size` | Liczba uśrednianych wyników, w wersji 1.1 od 1 do 1000. Mniejsze okno reaguje szybciej, większe lepiej ignoruje krótkie zakłócenia.        |
| `wake_word`           | Opcjonalne. Nazwa wyświetlana w ustawieniach. Domyślnie jest to identyfikator.                                                             |
| `tensor_arena_size`   | Opcjonalne, do 1 MiB                                                                                                                       |

Pola `author`, `website`, `trained_languages` i `version` również są opcjonalne. Pole `minimum_esphome_version` należy do metadanych ESPHome. Zacznij od wartości progu i rozmiaru okna sugerowanych w dokumentacji modelu lub w wynikach uruchomienia notatnika.
