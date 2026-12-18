---
title: Własne hasła wybudzania
description: Trenowanie modelu microWakeWord, importowanie go na panelu lub przez Panel Assistant i dostrajanie.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Cztery dołączone hasła wybudzania są modelami [microWakeWord](https://github.com/kahrendt/microWakeWord). [Asystent głosowy](/pl/manage/voice-assistant/) panelu może też używać zgodnych, skwantowanych modeli strumieniowych microWakeWord. Ta strona opisuje trenowanie modelu, manifest, import plików i testowanie wyniku.

## Trenowanie modelu

microWakeWord to osobny projekt open source Kevina Ahrendta na licencji Apache-2.0; jego [notatnik treningowy](https://github.com/kahrendt/microWakeWord/blob/main/notebooks/basic_training_notebook.ipynb) prowadzi przez cały proces i jest dokumentacją rozstrzygającą. W zarysie:

1. **Wybierz frazę i wygeneruj syntetyczne próbki.** Ustaw docelową frazę, a notatnik użyje [piper-sample-generator](https://github.com/rhasspy/piper-sample-generator) do syntezy maksymalnie 1000 przykładów wypowiadanych różnymi głosami.
2. **Wzbogać próbki.** Notatnik nakłada na syntetyczny dźwięk korekcję częstotliwości, zniekształcenia, zmianę wysokości i splot z odpowiedzią impulsową pomieszczenia. Domiesza też szum tła i muzykę z przykładowych zbiorów nagrań, aby model rozpoznawał frazę także w nagraniach z zakłóceniami.
3. **Trenuj.** Model trenuje się przez konfigurowalną liczbę kroków, a następnie jest przekształcany z modelu niestrumieniowego do postaci strumieniowej rzeczywiście uruchamianej na panelu. Sam notatnik podaje, że trening w Google Colab jest możliwy, ale zauważalnie wolniejszy niż na lokalnym GPU.
4. **Eksportuj.** Wytrenowany model jest eksportowany jako skwantowany, strumieniowy plik TensorFlow Lite. To plik `.tflite`, który zaimportujesz.

Jeśli gotowy model już obejmuje Twoją frazę, pobierz jego manifest JSON i odpowiadający mu plik modelu z zaufanego źródła. [Repozytorium modeli haseł wybudzania ESPHome](https://github.com/esphome/micro-wake-word-models) na licencji Apache-2.0 publikuje pary plików w `models/v2/`. Panel sprawdza, czy jego silnik uruchomi model. Według notatnika modele uczone na przykładowych zbiorach danych nadają się do użytku osobistego i niekomercyjnego.

## Pisanie manifestu

Każde hasło wybudzania wymaga małego manifestu JSON obok pliku `.tflite`. Za punkt wyjścia przyjmij format microWakeWord w wersji 2 używany przez ESPHome. Manifest musi też spełniać ograniczenia panelu.

- `"type"` ma wartość `"micro"`.
- `"model"` to nazwa pliku `.tflite` bez ścieżki do katalogu.
- `"micro"` zawiera `probability_cutoff` (od 0 do 1), `feature_step_size` (dodatnia liczba całkowita w milisekundach) i `sliding_window_size` (dodatnia liczba całkowita). W wersji 1.1 zarówno aplikacja panelu, jak i integracja ograniczają dwa ostatnie pola odpowiednio do 1–30 ms i 1–1000 wyników. Dołączone modele używają kroku 10 ms.

Pola opcjonalne obejmują `wake_word` (etykietę w interfejsie, domyślnie identyfikator hasła), `author`, `website`, `trained_languages`, `version` i `micro.tensor_arena_size` (do 1 MiB). W przykładzie `minimum_esphome_version` to metadane ESPHome.

Oto dołączony manifest Hey Jarvis jako przykład struktury:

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

### Wybór `probability_cutoff` i `sliding_window_size`

Oba ustawienia stanowią kompromis między fałszywymi a pominiętymi wybudzeniami i żadne nie ma jednej właściwej wartości dla każdego modelu:

- **`probability_cutoff`** to próg pewności, który model musi przekroczyć, aby zgłosić wykrycie. Podniesienie go zmniejsza liczbę wybudzeń po dźwiękach tylko podobnych do frazy, ale zwiększa ryzyko pominięcia rzeczywistego, cichszego lub swobodniejszego wypowiedzenia. Obniżenie daje odwrotny kompromis. Dołączone modele mają wartości około `0.97`; sam notatnik treningowy zaleca dostosowanie progu po sprawdzeniu rzeczywistego działania modelu zamiast zakładania, że jedna liczba będzie pasować.
- **`sliding_window_size`** określa, ile kolejnych wyników modelu jest uśrednianych przed decyzją o wybudzeniu. Mniejsze okno reaguje szybciej, ale jest bardziej podatne na pojedynczy skok szumu. Większe wygładza takie skoki kosztem nieco wolniejszego wybudzenia.

Zacznij od wartości sugerowanych przez dokumentację modelu lub przebieg notatnika, zaimportuj go i dostrajaj na podstawie dziennika prawie udanych wykryć panelu opisanego w [Testowaniu i dostrajaniu](#testowanie-i-dostrajanie).

## Importowanie modelu

### Ze strony Konfiguracja panelu

Użyj tej metody na panelu z mikrofonem, którego hasłami zarządzasz lokalnie. Na stronie **Konfiguracja** znajdź **Importuj wyuczone słowo aktywujące** na karcie **Głos**. Rozwiń ustawienia zaawansowane, jeśli są zwinięte. Jeśli widzisz **Zmień w sekcji All panels**, przejdź do **Wszystkie panele → Ustawienia**. Wybierz razem manifest `.json` i plik `.tflite`, a następnie naciśnij **Importuj**. W aplikacji panelu 1.0.7 zdalny import bezpośrednio przez interfejs panelu w trybie Hardened wymaga zatwierdzenia na tym panelu. Panel sprawdza model własnym silnikiem. Jeśli odrzuci model, zachowuje wcześniej zaimportowaną kopię o tym samym identyfikatorze. Limit to 16 KiB dla manifestu i 2 MiB dla modelu.

W tej metodzie identyfikator powstaje z nazwy pliku `.tflite`. Panel zmienia nazwę bez rozszerzenia na małe litery, zastępuje grupy znaków spoza zakresów a–z i 0–9 podkreśleniami, usuwa podkreślenia z początku i końca oraz używa maksymalnie 64 znaków. Identyfikator musi zaczynać się literą. Nie można użyć identyfikatora dołączonego hasła. Pomyślny import pod tym samym identyfikatorem zastępuje wcześniejszą kopię zaimportowaną na ten panel.

Po lokalnym imporcie hasło można wybrać. Aby go używać, zaznacz je w **Słowa budzące** i wybierz potok w **Potoki słów budzących**. Gdy Home Assistant odbierze zaktualizowaną konfigurację głosową panelu, model pojawi się też na liście haseł wybudzania w encji Assist panelu.

### Na kilku panelach

**Z integracją 1.1 i zgodnymi aplikacjami paneli.** Na pasku bocznym Panel Assistant otwórz **Wszystkie panele → Ustawienia** i znajdź kartę **Asystent głosowy**. Rozwiń ustawienia zaawansowane. W sekcji **Dodaj słowo budzące** wybierz **Importuj wytrenowane słowo budzące…**, naciśnij **Dodaj** i wybierz razem pliki `.json` i `.tflite`. Ta metoda tworzy identyfikator z nazwy pliku `.json`. Jeśli korzystasz też z importu lokalnego, nadaj obu plikom tę samą nazwę bez rozszerzenia.

Panel Assistant sprawdza przesłane pliki i przechowuje wspólną kopię w Home Assistant. W miarę łączenia się zgodnych paneli z mikrofonem korzystających ze wspólnych ustawień głosu wysyła im model. Każdy panel sprawdza model własnym silnikiem. Panel Assistant również zaznacza hasło centralnie, jeśli jest miejsce wśród wybranych haseł. Sprawdź zaznaczenie w **Słowa budzące** i wybierz potok na tej samej karcie. Jeśli Panel Assistant przechowuje już inne pliki pod tym identyfikatorem, najpierw usuń wspólne hasło lub zaimportuj parę z nowym identyfikatorem.

**Z aplikacją panelu i integracją 1.0.7.** Import bezpośrednio na panel pozostaje na tym panelu. Aby go udostępnić, wybierz panel na pasku bocznym Panel Assistant i otwórz tam **Konfiguracja**. Gdy panel zweryfikuje model, Panel Assistant zachowuje wspólną kopię i wysyła ją do innych zgodnych paneli z mikrofonem. Kolejny import z paska bocznego pod tym samym identyfikatorem może zastąpić poprzednią wspólną kopię. Wybierz hasło i potok osobno na każdym panelu, na którym chcesz go używać.

Jeśli Panel Assistant znajdzie inny model pod wspólnym identyfikatorem i nie rozpozna go jako wcześniej udostępnionej kopii, zachowa ten model i zgłosi naprawę [Zachowane słowo budzące](/pl/home-assistant/repairs/#wake-word-kept). Gdy panel odrzuci model podczas instalacji, sprawdź naprawę [Odrzucone słowo budzące](/pl/home-assistant/repairs/#wake-word-refused) i przeczytaj przyczynę. Brak połączenia lub nieobsługiwane polecenie instalacji może skutkować samym ostrzeżeniem.

## Testowanie i dostrajanie

Użyj **Odwiedź** na stronie urządzenia panelu w Home Assistant i otwórz **Logi**. Jeśli masz bezpośredni dostęp do panelu przez domyślny port, użyj `http://<panel>:8888/logs`. W Panel Assistant 1.1 możesz też otworzyć **Wszystkie panele → Dzienniki** i wybrać źródło **Aplikacja** dla tego panelu. Upewnij się, że widzisz wpisy na poziomie **Informacje**. Wypowiedz wybrane hasło, gdy asystent głosowy nasłuchuje. Aplikacja może zapisać próbę tuż poniżej progu, np. `wake word my_wake_word heard at 0.86, short of its cutoff`, z najwyższym uśrednionym wynikiem tej próby. Jeśli wyniki regularnie wypadają tuż pod progiem, spróbuj trochę zmniejszyć `probability_cutoff` w manifeście lub zwiększyć **Czułość budzenia** na karcie **Głos** panelu. Jeśli nie widzisz takich wpisów, sprawdź mikrofon i zaznaczenie hasła. Wyniki poniżej progu diagnostycznego nie tworzą wpisów. Jeśli rozpoznawanie nadal działa słabo, wypróbuj bardziej zróżnicowane próbki treningowe. W Panel Assistant 1.1 [nagrania sprzed wybudzenia](/pl/manage/voice-assistant/#nagrania-sprzed-wybudzenia) zachowują dźwięk sprzed wybudzenia, po którym rozpoczyna się rozmowa. Możesz odsłuchać, co wybudziło panel, oraz pobrać nagrania w formacie WAV wraz z hasłami wybudzania i wynikami dopasowania.
