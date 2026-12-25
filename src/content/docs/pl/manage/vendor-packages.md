---
title: Pakiety producenta
description: Zablokuj uruchamianie aplikacji producenta przy starcie panelu i wyświetlanie nakładek nad pulpitem. Zmiany dotyczą tylko wybranych pakietów i można je cofnąć.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Jeśli aplikacja producenta uruchamia się przy starcie panelu lub wyświetla pływający widżet nad pulpitem, poskrom ją. Przykładem jest `com.eWeLinkControlPanel` na panelu Sonoff NSPanel Pro 120 po aktualizacji oprogramowania układowego.

Panel potrzebuje **roota lub [pomocnika roota](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. Bez tego karta **Pakiety producenta** pozostaje zablokowana i wyjaśnia, jakiego dostępu brakuje.

<a id="tame-a-package"></a>

## Poskrom pakiet

:::caution
Poskramiaj tylko oprogramowanie producenta, które rozpoznajesz. W razie wątpliwości zostaw je bez zmian. Wyłączenie używanego programu uruchamiającego producenta (aplikacji ekranu głównego) może utrudnić nawigację na panelu.

Jeśli tak się stanie i nadal możesz otworzyć kartę **Pakiety producenta**, użyj na niej przycisku **Włącz ponownie**.
:::

Na panelu Tuya TPA10 [najpierw upewnij się, że adb działa, i zastąp przyciski sprzętowe](/pl/hardware/panels/tuya/tpa10/#gaining-adb-and-root-access), inaczej możesz stracić dostęp do panelu.

1. W Home Assistant otwórz **Panel Assistant** na pasku bocznym i wybierz panel.
2. Otwórz sekcję **Instalacja** i znajdź kartę **Pakiety producenta**.
3. Naciśnij **Znajdź pakiet…** i najpierw zajrzyj do sekcji **Zalecane dla tego panelu**. Krótka notatka przy każdej aplikacji wyjaśnia, dlaczego znalazła się na liście.
4. Jeśli nie ma tam aplikacji, sprawdź sekcje **Inne aplikacje** lub **Największe użycie CPU** albo wpisz nazwę jej pakietu.
5. Naciśnij **Poskrom** obok aplikacji. Przycisk **Poskrom wszystkie zalecane**, jeśli jest widoczny, poskramia tylko aplikacje oznaczone jako **zalecane**, które spełniają warunki.

Wybrane ustawienia zaczną obowiązywać po zakończeniu pierwszej konfiguracji. Przy każdym uruchomieniu aplikacja panelu ponownie stosuje je do aplikacji spełniających warunki.

Poskromienie zatrzymuje aplikację, uniemożliwia jej uruchamianie przy starcie panelu i blokuje wyświetlanie nakładek nad pulpitem. Aplikacja i jej dane pozostają na panelu.

Nie możesz poskromić interfejsu systemowego, Ustawień, telefonii, platformy Android ani samej aplikacji Panel Assistant.

<a id="undo-it"></a>

## Cofnij zmianę

Na karcie **Pakiety producenta** naciśnij **Włącz ponownie** obok aplikacji. Jeśli przed poskromieniem aplikacja miała uprawnienie do wyświetlania nakładek nad pulpitem, Panel Assistant spróbuje również je przywrócić.

<a id="open-the-panels-address-directly"></a>

## Otwórz bezpośrednio adres panelu

Jeśli używasz aplikacji panelu w wersji 1.0, możesz też otworzyć `http://<panel-ip>:8888/install` (port domyślny). Jeśli tryb wzmocnionej ochrony jest włączony i korzystasz z innego urządzenia, zatwierdź każdą zmianę na panelu.

Gdy Panel Assistant 1.1 zacznie zarządzać panelem z aplikacją w wersji 1.1, korzystaj z paska bocznego. Z innego urządzenia możesz pod tym adresem wyświetlać listę pakietów, poskramiać je lub ponownie włączać tylko wtedy, gdy na panelu jest włączone ustawienie **REST API**.
