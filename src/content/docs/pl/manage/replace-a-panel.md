---
title: Wymiana uszkodzonego panelu
description: Zamontuj nowy panel ścienny w miejsce uszkodzonego i zachowaj identyfikatory encji, historię oraz większość automatyzacji.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Nowy panel może używać identyfikatorów encji starego panelu. Dzięki temu pulpity i większość automatyzacji nadal będą działać, a historia zachowa ciągłość.

:::caution
Nie usuwaj jeszcze starego panelu. W Panel Assistant 1.0 usunięcie panelu powoduje też usunięcie jego kopii zapasowych.
:::

Nie masz pewności, czy panel się zepsuł? Najpierw spróbuj [przywrócić działanie zawieszonego panelu](/pl/hardware/guides/rescue-a-stuck-panel/).

<a id="let-the-new-panel-take-over"></a>

## Zastępowanie starego panelu nowym

Od wersji 1.1.0-rc2 Panel Assistant nowy panel może przejąć nazwę, obszar, encje, historię i automatyzacje starego panelu.

1. Wyłącz stary panel. Jeśli jest podłączony na stałe do sieci elektrycznej, przed wymianą paneli wyłącz odpowiedni wyłącznik nadprądowy.
2. Poczekaj, aż stary panel będzie widoczny w Home Assistant jako niedostępny.
3. [Dodaj nowy panel](/pl/install/installing-ha-paneld/) przez sieć. Gdy pojawi się pytanie **Czy ten panel zastępuje inny?**, wybierz stary panel i potwierdź.
4. Na pasku bocznym Panel Assistant wybierz kolejno **Wszystkie panele**, **Kopie zapasowe**. Na karcie panelu przywróć kopię zapasową sprzed wymiany. W [kroku 6](#6-restore-the-settings) opisano, kiedy pominąć tę czynność.

Jeśli Home Assistant nie zada tego pytania lub instalujesz przez USB, postępuj zgodnie z instrukcjami w ponumerowanych sekcjach poniżej.

<a id="1-write-down-its-details"></a>

## 1. Zapisz dane panelu

W Home Assistant otwórz stronę starego panelu i zapisz:

- nazwę panelu, jego obszar i używane identyfikatory encji, które znajdziesz w ustawieniach poszczególnych encji
- wymienione tam automatyzacje, skrypty i sceny
- encje, których nazwy zmieniono lub które ukryto albo włączono, przekaźniki wyświetlane jako oświetlenie, zamek lub wentylator oraz encje pomocnicze

Panel już usunięty? Otwórz automatyzacje, skrypty i karty pulpitu do edycji, aby znaleźć identyfikatory jego encji. Zapisz, w których z nich pojawia się nieznane urządzenie.

<a id="2-save-its-last-backup"></a>

## 2. Zachowaj ostatnią kopię zapasową panelu

W Panel Assistant 1.1 pomiń ten krok. Kopie zapasowe są przechowywane przez 30 dni po usunięciu panelu.

W wersji 1.0 skopiuj folder `panel_assistant/backups` z folderu konfiguracji Home Assistant na komputer. Możesz do tego użyć aplikacji do udostępniania plików dostępnej w **Ustawieniach**, w sekcji **Aplikacje**. Nie udostępniaj kopii innym osobom, bo zawiera dane logowania.

Nie masz kopii zapasowej? Możesz ponownie wybrać ustawienia ręcznie.

<a id="3-delete-the-old-panel"></a>

## 3. Usuń stary panel

Wybierz kolejno **Ustawienia**, **Urządzenia i usługi**, **Panel Assistant**. Otwórz menu z trzema kropkami przy starym panelu i wybierz **Usuń**.

<a id="4-add-the-new-panel"></a>

## 4. Dodaj nowy panel

Jeśli panel jest podłączony do sieci elektrycznej, przed wymianą wyłącz zasilanie wyłącznikiem w rozdzielnicy. Następnie [dodaj nowy panel](/pl/install/installing-ha-paneld/). W kreatorze konfiguracji:

- **Przyjazna nazwa:** użyj nazwy ze starych identyfikatorów encji. W `sensor.hallway_wall_panel_temperature` obszar to Hallway, a nazwa to Wall Panel.
- **Obszar:** wybierz poprzedni obszar tylko wtedy, gdy w starych identyfikatorach występuje przed pełną nazwą. W `sensor.porch_panel_temperature` nazwa to Porch Panel, bez obszaru. Jeśli w identyfikatorach nie ma obszaru przed pełną nazwą, pozostaw to pole puste zarówno tutaj, jak i w ostatnim oknie Home Assistant. Ustaw obszar po kroku 6.

<a id="5-check-the-entity-ids"></a>

## 5. Sprawdź identyfikatory encji

Jeśli różnią się od zapisanych, otwórz stronę nowego panelu w Home Assistant:

1. Jeśli brakuje obszaru, ustaw go, chyba że zgodnie z krokiem 4 pole ma pozostać puste.
2. Otwórz menu z trzema kropkami i wybierz **Utwórz ponownie identyfikatory encji**. Przed wprowadzeniem zmian zobaczysz nowe identyfikatory.
3. Jeśli dzięki temu odzyskasz więcej starych identyfikatorów, wybierz **Aktualizuj**. W przeciwnym razie wybierz **Anuluj**.
4. Identyfikatory, które nadal się różnią, zmień w ustawieniach poszczególnych encji.

<a id="6-restore-the-settings"></a>

## 6. Przywróć ustawienia

Pomiń ten krok, jeśli nowy panel to inny model, a profil sprzętowy starego panelu wybrano ręcznie.

- **1.1:** na pasku bocznym Panel Assistant wybierz **Wszystkie panele**, **Kopie zapasowe**. Na karcie nowego panelu wybierz **Przywróć z innego panelu**. Jeśli brakuje tej opcji lub starego panelu, wybierz ustawienia ręcznie.
- **1.0:** na pasku bocznym Panel Assistant wybierz nowy panel, a następnie **Zainstaluj**. W sekcji **Kopia zapasowa i przywracanie** wybierz najnowszy plik, którego podgląd pokazuje stary panel, a następnie **Przywróć ten pakiet teraz**.

<a id="7-redo-the-rest"></a>

## 7. Skonfiguruj ponownie pozostałe elementy

Wraz ze starym panelem Home Assistant usuwa:

- nazwy, ikony i etykiety nadane encjom panelu oraz informacje o tym, które encje ukryto lub włączono
- ustawienia określające, z czego może korzystać Assist, więc sprawdź, czy prywatne dane nie zostały ponownie udostępnione
- przekaźniki wyświetlane jako oświetlenie, zamek lub wentylator oraz niektóre encje pomocnicze

Automatyzacje i skrypty, które używają panelu jako urządzenia, również przestają działać, niektóre **bez ostrzeżenia**. Otwórz każdą taką automatyzację i każdy taki skrypt, wybierz nowy panel i zapisz zmiany.
