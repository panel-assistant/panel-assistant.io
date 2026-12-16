---
title: Sunworld YC-SM55P
description: Zgodność pulpitu zgłoszona przez właściciela oraz wyniki testów o ograniczonym zakresie dla Sunworld YC-SM55P.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5.5 in, 1280 × 720
support: Community-tested
evidence: []
ownerReports:
  - schemaVersion: 1
    id: android-129-generic
    source: https://github.com/panel-assistant/android/issues/129
    observed: '2026-08-28'
    model:
      manufacturer: Sunworld
      name: YC-SM55P
    firmware:
      build: P76S01-A14-SM55P-JD9365-720x1280-20260612-V0.01
      android: '14'
    software:
      appVersion: 0.9.7-rc2
      appBuild: '613'
      integrationVersion: unknown
      integrationBuild: unknown
    profile:
      level: generic
      id: unknown
      revision: unknown
    results:
      - behavior: dashboard
        outcome: works
        notes: Właściciel zgłosił, że pulpit działał na urządzeniu w profilu Generic. Wbudowany mechanizm renderowania zgłosił wyrenderowanie pulpitu. Nie potwierdzono osobno działania obsługi dotykowej.
      - behavior: proximity
        outcome: not-fitted
        notes: Właściciel potwierdził brak sprzętowego czujnika zbliżeniowego.
      - behavior: leds
        outcome: not-fitted
        notes: Właściciel zgłosił brak kolorowych diod LED.
    limitations:
      - Raport dotyczy profilu Generic. Późniejsza publikacja profilu społecznościowego nie potwierdza jego aktywacji ani obsługi sprzętu.
      - Panel sprzedawany jako Sunworld YC-SM55P korzysta z płyty Portworld P76S01. Identyfikator modelu w surowych danych Androida to rk3576s_u.
      - Właściciel potwierdził, że panel nie ma kamery. Same deklaracje w oprogramowaniu układowym nie potwierdzają fizycznej obecności sprzętu.
sourceCommit: d4bc441d28602654b5d4238abf58e5892392d3e6
---

Właściciel zgłosił podstawową zgodność pulpitu w profilu Generic. Osobne wyniki dla poszczególnych elementów sterowania i czujników podano poniżej. Wyniki pochodzą z testów właściciela, bez niezależnych oględzin sprzętu, i dotyczą zgłoszonej wersji oprogramowania układowego.

## Początkowy dostęp do debugowania

Sprawdzona kompilacja (`P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`) zawiera standardowego Androida 14 (`Launcher3QuickStep` i standardowe ustawienia, bez trybu kiosku narzuconego przez producenta). Od razu są aktywne **debugowanie USB i sieciowe ADB na porcie TCP 5555**. Podłącz panel do Wi-Fi lub Ethernetu, odczytaj jego adres IP w ustawieniach i podaj `<ip>:5555` w Panel Assistant albo podłącz przewód USB obsługujący przesyłanie danych i użyj [instalatora USB](/pl/install/install-over-usb/). Dostępna jest też standardowa ścieżka Androida 14 **Ustawienia → Informacje o tablecie → Numer kompilacji** (dotknij siedem razy) → **System → Opcje programisty**.

Sprzedawcy oferują też warianty z Androidem 11 lub 13, których nie zweryfikowano na podstawie firmware. Przed zamówieniem sprawdź, którą wersję Androida kupujesz. Jeśli panel się zawiesi, zobacz [Odzyskiwanie dostępu do zawieszonego panelu](/pl/hardware/guides/rescue-a-stuck-panel/).

## Opublikowane dane techniczne

Oferta na AliExpress podająca Sunworld jako markę opisuje ekran IPS o przekątnej 5,5 cala i rozdzielczości 1280 × 720, dwa mikrofony, głośnik o mocy 1 W, brak kamery oraz złącze RJ45. Zasilanie to 12 V DC lub przez Ethernet. Tytuł oferty wymienia też RS485. Sprzedawcy oferują panel z Androidem 11 lub 13, a powyższy raport właściciela dotyczy egzemplarza z Androidem 14. Dane z tej [oferty](https://www.aliexpress.com/item/1005012430488902.html) odczytano w listopadzie 2026 roku. Pochodzą od sprzedawcy i nie zostały zmierzone.
