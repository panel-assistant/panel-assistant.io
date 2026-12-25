---
title: Sunworld YC-SM55P
description: Połącz panel Sunworld YC-SM55P z Panel Assistant i sprawdź, co działa według właściciela.
vendor: Sunworld
model: YC-SM55P
android: '14'
screen: 5,5 cala, 1280 × 720
support: Przetestowany przez społeczność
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
        notes: Według właściciela pulpit działał z profilem Generic. Wbudowany mechanizm renderowania zgłosił, że pulpit został wyświetlony. Nie potwierdzono osobno obsługi dotykowej.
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
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="initial-debugging-access"></a>

## Początkowy dostęp do debugowania

1. Podłącz panel do Wi-Fi lub Ethernetu i odczytaj jego adres IP w Ustawieniach.
2. W Panel Assistant wybierz **Dodaj panel w swojej sieci** i wpisz ten adres bez numeru portu. Panel Assistant automatycznie spróbuje połączyć się przez port 5555.

Możesz też użyć przewodu USB obsługującego przesyłanie danych i [instalatora USB](/pl/install/install-over-usb/). Nie odnotowano tutaj, gdzie na obudowie znajduje się port USB.

Sprawdzona kompilacja Androida 14 to `P76S01-A14-55P-MIPI-720x1280-20260722-V0.02`. Debugowanie USB i sieciowe ADB na porcie TCP 5555 są w niej fabrycznie włączone.

Jeśli na Twoim panelu debugowanie jest wyłączone, dotknij siedem razy pozycji **Ustawienia → Informacje o tablecie → Numer kompilacji**. Następnie otwórz **System → Opcje programisty** i [włącz debugowanie](/pl/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Jeśli panel się zawiesi, zobacz [Odzyskiwanie dostępu do zawieszonego panelu](/pl/hardware/guides/rescue-a-stuck-panel/).

<a id="what-works"></a>

## Co działa

Jeden właściciel zgłosił, że pulpit działał na Androidzie 14 w profilu Generic. Informacje o elementach sterowania i czujnikach znajdziesz w raporcie właściciela powyżej. W innych wersjach oprogramowania układowego wyniki mogą być inne.

<a id="before-you-buy"></a>

## Przed zakupem

Zapytaj sprzedawcę, którą wersję Androida otrzymasz. Niektóre oferty dotyczą paneli z Androidem 11 lub 13. Tych wersji nie zweryfikowano.

W [jednej z ofert na AliExpress](https://www.aliexpress.com/item/1005012430488902.html), sprawdzonej w listopadzie 2026 roku, sprzedawca podaje:

- ekran IPS, brak kamery
- dwa mikrofony, głośnik o mocy 1 W
- gniazdo sieciowe RJ45, wzmianka o RS485 tylko w tytule
- zasilanie 12 V DC lub przez Ethernet
