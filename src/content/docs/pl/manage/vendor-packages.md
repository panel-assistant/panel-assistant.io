---
title: Pakiety producenta
description: Odwracalne zatrzymywanie natrętnej aplikacji producenta uruchamianej przy starcie i rysującej nad pulpitem, wyłącznie dla wybranych pakietów.
sourceCommit: c767698ee466b6058bbede6cc7674de3040b2854
---

Aktualizacja firmware może pozostawić na panelu aplikację producenta, która uruchamia się przy starcie i rysuje pływający widżet nad pulpitem. Na przykład aktualizacja firmware Sonoff NSPanel Pro 120 pozostawiła `com.eWeLinkControlPanel` uruchamiający się przy starcie i nakładający widżet sterowania na wszystko, co panel wyświetlał. Aplikacja panelu może neutralizować takie pakiety, ale tylko te, które wskażesz.

## Jak to działa

Aplikacja panelu wykonuje w tle trzy działania wymagające uprawnień. Wprowadza wybrane zmiany po zakończeniu pierwszej konfiguracji. Przy uruchomieniu ponownie stosuje zapisane ustawienia do pakietów spełniających warunki, jeśli ma dostęp do roota lub jego pomocnika.

| Krok                                 | Mechanizm                                   | Skutek                                                                            |
| ------------------------------------ | ------------------------------------------- | --------------------------------------------------------------------------------- |
| Wymuszenie zatrzymania               | `am force-stop <pkg>`                       | Zatrzymuje aplikację i usuwa wyświetlane przez nią pływające widżety.             |
| Wyłączenie uruchamiania przy starcie | `pm disable-user --user 0 <pkg>`            | Zapobiega uruchomieniu przy kolejnym starcie. Odwracalne przez `pm enable <pkg>`. |
| Blokowanie nakładek                  | `appops set <pkg> SYSTEM_ALERT_WINDOW deny` | Odbiera uprawnienie do rysowania pływającego okna nad pulpitem.                   |

Wszystkie trzy działania wymagają uprawnień, więc funkcja potrzebuje **roota lub [pomocnika roota](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Na panelach takich jak [Tuya TPA10](/pl/hardware/panels/tuya/tpa10/), gdzie aplikacja nie ma bezpośredniego dostępu do roota, sprawny pomocnik wykonuje polecenia `STOP`, `DISABLE` i `OVERLAY`.

## Używanie

Pakietami dostawców zarządza się na karcie **Instalacja** w interfejsie internetowym panelu. Możesz tego potrzebować przy konfiguracji panelu lub po aktualizacji oprogramowania układowego.

Otwórz bezpośrednio adres panelu, na przykład `http://<panel-ip>:8888/install` przy domyślnym porcie. Przycisk **Odwiedź** na stronie urządzenia panelu w Home Assistant może otworzyć jego interfejs internetowy albo jego stronę na pasku bocznym Panel Assistant. W interfejsie internetowym panelu otwórz **Instalacja** i znajdź kartę **Pakiety dostawców**.

Naciśnij **Znajdź pakiet…**, aby otworzyć listę aplikacji panelu, którymi możesz chcieć sterować, pogrupowaną dla łatwiejszego wyboru:

- **Zalecane dla tego panelu**: aplikacje oprogramowania układowego wskazane w profilu sprzętowym. Profil NSPanel Pro zawiera `com.eWeLinkControlPanel`, który pojawia się na liście, jeśli jest zainstalowany i spełnia warunki. Każdy wpis ma **tagi** (na przykład `vendor` dla aplikacji producenta panelu, `chipset` dla fabrycznych i testowych aplikacji producenta układu, `overlay` albo `boot`) oraz krótką **notatkę** z profilu wyjaśniającą, dlaczego znalazł się na liście.
- **Inne aplikacje**: aplikacje na panelu, które nie należą do podstawowych składników systemu Android. Na panelu bez znanego profilu to tutaj należy szukać dodatków producenta z pozycją w menu uruchamiania aplikacji lub uprawnieniem do wyświetlania nakładek. Jeśli pakietu nie ma na liście, możesz wpisać jego nazwę bezpośrednio.
- **Największe użycie CPU**: pakiety aktualnie najbardziej obciążające CPU. Pakiety chronione są widoczne dla kontekstu, bez przycisku działania. Ograniczaj tylko znane ci pakiety.

Wybierz **Poskrom** przy pakiecie, który spełnia warunki, lub wpisz jego nazwę, jeśli ją znasz. Jeśli widoczny jest przycisk **Poskrom wszystkie zalecane**, wybiera on zainstalowane na panelu zalecane pakiety, które spełniają warunki. Nie trzeba osobno zapisywać zmian. Karta zawiera listę wybranych pakietów, każdy z przyciskiem **Włącz ponownie**. W selektorze **Włącz ponownie** jest też dostępne dla pakietów, które spełniają warunki i zostały wcześniej wyłączone.

Po pierwszej konfiguracji żaden pakiet nie jest wybrany. Bez roota lub pomocnika karta pozostaje widoczna, ale zablokowana, z wyjaśnieniem brakującego dostępu. W aplikacji panelu 1.0.7, jeśli włączony jest tryb Hardened i otwierasz adres panelu z innego urządzenia, zatwierdź **Poskrom**, **Poskrom wszystkie zalecane** lub **Włącz ponownie** na samym panelu.

## Bezpieczeństwo

- **Odwracalne.** Użyj **Włącz ponownie**, aby cofnąć zmianę. Pakiet pozostaje zainstalowany, a dane aplikacji zostają zachowane. Aktualizacje aplikacji lub oprogramowania układowego mogą zmienić zestaw dostępnych pakietów. Jeśli aplikacja panelu zachowuje ustawienia, zachowuje również twój wybór.
- **Pakiety krytyczne są odrzucane.** Aplikacja chroni interfejs systemowy, Ustawienia, telefonię, platformę Android i samą aplikację Panel Assistant. Pomocnik roota również odmawia zatrzymania lub wyłączenia tych pakietów.
- **Próba przywrócenia zapisanego uprawnienia.** Po ponownym włączeniu pakietu ograniczonego przez aplikację panelu aplikacja próbuje przywrócić uprawnienie do nakładek, które zapisała przed ograniczeniem. Jeśli przywracanie się nie powiedzie, aplikacja zachowuje zapisane uprawnienie, aby móc spróbować ponownie. Jeśli pakiet wyłączono poza aplikacją panelu i nie ma zapisanego uprawnienia do nakładek, opcja **Włącz ponownie** próbuje jedynie włączyć pakiet.

:::caution
Wybierasz pakiety do wyłączenia, więc ogranicz się do oprogramowania producenta, które rozpoznajesz. Wyłączenie używanego programu uruchamiającego producenta może utrudnić nawigację na ekranie panelu. Jeśli nadal masz dostęp do interfejsu internetowego panelu, użyj **Włącz ponownie** na karcie **Pakiety dostawców**. W razie wątpliwości zostaw pakiet bez zmian.
:::
