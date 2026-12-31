---
title: Przygotowanie panelu
description: Zanim dodasz panel, włącz debugowanie i sprawdź, czy WebView może wyświetlić pulpit nawigacyjny.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Najpierw zajrzyj na [stronę sprzętową panelu](/pl/hardware/). Kroki zależą od modelu i wersji oprogramowania układowego.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Opcje programisty i debugowanie są włączone

1. Na większości paneli otwórz **Ustawienia**, a następnie **Informacje**. Siedem razy dotknij pozycji **Numer kompilacji**, aż panel poinformuje, że jesteś programistą.
2. W Ustawieniach otwórz **Opcje programisty**.
3. Aby zainstalować aplikację za pomocą kabla ([instalacja przez USB](/pl/install/install-over-usb/)), włącz **debugowanie USB**. Aby zainstalować ją przez sieć, włącz **sieciowe ADB na porcie TCP 5555**.
4. Jeśli na ekranie samego panelu pojawi się prośba o autoryzację połączenia, zaznacz **Zawsze zezwalaj z tego komputera**, a następnie dotknij **Zezwól**. Dzięki temu Home Assistant może instalować i aktualizować aplikację na panelu.

Niektórzy producenci ukrywają te ustawienia lub zmieniają ich nazwy. Niektóre wersje oprogramowania układowego Sonoff NSPanel Pro wymagają najpierw użycia [aplikacji eWeLink na telefonie lub komputera z adb](/pl/hardware/panels/sonoff/#gaining-adb-and-root-access).

Na stronie sprzętowej swojego modelu sprawdzisz, czy ma on przełącznik sieciowego ADB. Jeśli nie ma dostępu przez sieć, użyj USB. Jeśli według tej strony dostęp przez USB również nie został zweryfikowany, przed instalacją poproś dostawcę o instrukcje.

W przypadku Sonoff NSPanel Pro 120P użycie USB może spowodować usunięcie aplikacji i ustawień panelu, więc [najpierw spróbuj połączenia przez sieć](/pl/hardware/panels/sonoff/#gaining-adb-and-root-access).

Debugowanie bezprzewodowe Androida wymagające parowania to inna metoda połączenia, której ten instalator nie obsługuje.

Do instalacji nie potrzebujesz uprawnień roota ani stałego adresu. Panel Assistant odnajduje panel po zmianie adresu.

<a id="withdraw-the-approval"></a>

### Cofanie autoryzacji

Panel pamięta autoryzację, nawet jeśli usuniesz aplikację. Nowsze wersje Androida mogą cofnąć autoryzację po siedmiu dniach bezczynności. Jeśli Home Assistant ponownie będzie potrzebował autoryzacji, poprosi cię o nią.

Aby ją cofnąć, na większości paneli otwórz **Opcje programisty** i wybierz **Cofnij autoryzacje debugowania USB**. Spowoduje to cofnięcie autoryzacji wszystkich komputerów.

<a id="2-the-system-webview-is-current"></a>

## 2. Systemowy WebView jest aktualny

Systemowy WebView wyświetla pulpit nawigacyjny. W starszej wersji WebView pulpit może być pusty lub wyświetlać się tylko częściowo. Kreator konfiguracji ostrzeże cię, jeśli wersja WebView jest zbyt stara.

Zarówno instalator sieciowy, jak i instalator USB mogą na obsługiwanych panelach poprosić o aktualizację, której zgodność zweryfikowano. Jeśli aktualizacja się nie zakończy, możesz ukończyć konfigurację w kreatorze panelu. Home Assistant poczeka wtedy, aż panel będzie mógł wyświetlić twój pulpit. Aby ponowić próbę, w Home Assistant wybierz kolejno **Ustawienia**, **System**, **Naprawy**, otwórz naprawę dotyczącą aktualizacji panelu i wybierz **Spróbuj ponownie**.

Jeśli nie można zainstalować aktualizacji, postępuj zgodnie z instrukcjami w sekcji [Aktualizacja systemowego WebView](/pl/hardware/guides/update-the-webview/).

<a id="before-you-root-or-reflash-a-panel"></a>

## Zanim zrootujesz panel lub ponownie wgrasz oprogramowanie układowe

Panel Assistant nie rootuje paneli ani nie wgrywa ponownie ich oprogramowania układowego. Jeśli zrobisz to ręcznie, niektórych zmian nie da się cofnąć. Najpierw przeczytaj, [jak utworzyć kopię zapasową oprogramowania układowego i je przywrócić](/pl/hardware/guides/firmware-backup-and-restore/) oraz [co można uwzględnić w kopii zapasowej](/pl/manage/updates-and-recovery/).
