---
title: Firmware
description: Przeglądaj zapisane w indeksie kompilacje firmware Sonoff, Shelly i Meta Portal według modelu i wersji, wraz z odnotowaną dostępnością i odnośnikami do archiwum.
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
sidebar:
  label: Przegląd
  order: 0
---

Producenci paneli ściennych publikują bardzo mało informacji o firmware. Adresy pobierania nie są publicznie spisywane, zmieniają się bez zapowiedzi i znikają po wydaniu nowszej wersji. Często brakuje też informacji o wydaniach. Indeks firmware rejestruje znalezione pliki, żeby można było odszukać i zweryfikować znaną kompilację, a jeśli ją zarchiwizowano, odzyskać ją po usunięciu przez producenta.

## Co rejestruje indeks

Indeks zapisuje model, wersję, adres pobierania i rozmiar każdego pliku firmware, wraz ze sprawdzeniami dostępności i kopiami Wayback, jeśli je odnotowano. [Przeglądaj wszystkie kompilacje w indeksie według modelu i wersji](/pl/hardware/firmware/builds/). [Źródłowe pliki danych](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) łączą dane katalogowe Sonoff i Shelly z ręcznie sprawdzonymi metadanymi pakietów Meta Portal. Codzienny monitoring adresów URL dostarcza historię dostępności dla Sonoff i Shelly.

:::note
Indeks zawiera tylko znalezione kompilacje. Brak wpisu nie rozstrzyga, czy producent wydał daną kompilację.
:::

## Firmware według producenta

:::danger[Shelly Wall Display: pozostań przy firmware 2.8.5 lub starszym]
**Nie aktualizuj nowoczesnych modeli Shelly Wall Display (X2i, XL, X1i, U1 i D1) do firmware 2.8.6 ani 2.8.7, dopóki zgodność tych wersji nie zostanie potwierdzona.** W modelach WallDisplayV2 firmware 2.8.6 usuwa wyjątek zależny od modelu w blokadzie nakładanej przez właściciela urządzenia i dodaje mechanizm nadzorujący `ACTION_PREFERRED_ACTIVITY_CHANGED`. Za każdym razem, gdy uruchamia się główna aktywność Stargate lub zmienia się aplikacja HOME, mechanizm bezwarunkowo ustawia launcher Stargate firmy Shelly ponownie jako trwale preferowaną aplikację HOME (Gen 1 `WallDisplay` kompiluje pustą zaślepkę `DeviceAdminBridge` i pomija `ShellyDeviceAdminReceiver` oraz `PreferredActivityReceiver`, więc nie wymusza tej blokady HOME). Firmware 2.8.6 usuwa też opcję **Odinstaluj wszystkie aktualizacje**. Firmware 2.8.7 zachowuje tę blokadę. Zobacz [ostrzeżenie dotyczące firmware Shelly Wall Display](/pl/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

- [Sonoff NSPanel Pro](/pl/hardware/firmware/nspanel-pro/) opisuje schemat adresów URL CDN CoolKit, weryfikację adresu, ścieżkę aktualizacji i procedurę flashowania sprawdzoną na sprzęcie. [Kompilacje dla 86P i 120P](/pl/hardware/firmware/builds/) są wymienione oddzielnie.
- Kanały OTA, punkty końcowe aktualizacji i format plików Shelly Wall Display opisano na [stronie rodziny Shelly Wall Display](/pl/hardware/panels/shelly/#mechanizm-ota-firmware). [Indeks kompilacji](/pl/hardware/firmware/builds/) przypisuje wspólne kanały OTA do każdego udokumentowanego modelu.
- [Meta Portal](/pl/hardware/panels/meta/): [indeks kompilacji](/pl/hardware/firmware/builds/) zawiera ręcznie sprawdzone metadane pakietów i odnośniki do zarchiwizowanych plików producenta.
- Dwa przeanalizowane obrazy fabrycznego oprogramowania Smatek S9E i różnice między nimi opisano na [stronie Smatek S9E](/pl/hardware/panels/smatek/s9e/#wersje-firmware).

Przed zmianą firmware dowolnego panelu przeczytaj przewodnik [Tworzenie kopii zapasowej i przywracanie firmware](/pl/hardware/guides/firmware-backup-and-restore/).

Aby pomóc dodać obsługę panelu, którego jeszcze nie uwzględniono, skorzystaj z przewodnika [Prześlij zrzut firmware](/pl/hardware/firmware/submit/). Dowiesz się, jak zebrać przez ADB zrzut w trybie tylko do odczytu, z zamaskowanymi identyfikatorami, i jak go udostępnić.

<span id="firmware-updates-and-capabilities"></span>

## Aktualizacje firmware i funkcje

Oceniając nowe rodziny paneli i wydania firmware producenta, Panel Assistant uwzględnia zarówno poprawki zabezpieczeń, jak i przydatne właścicielowi możliwości dostępu, w tym potencjalne [drogi dostępu przez CVE-2026-43499](/pl/hardware/guides/root-access/#potencjalne-drogi-dostępu-w-innym-firmware). Obecność pliku w indeksie nie świadczy o tym, że kompilację oceniono.

Jeśli potwierdzono, że aktualizacja zamyka drogę dostępu potrzebną do przydatnych funkcji Panel Assistant, wskazówki dla danego modelu powinny wskazywać dokładne kompilacje, w których dostęp działa, oraz te, których dotyczy zmiana. Powinny również opisywać utraconą funkcję, konsekwencje dla bezpieczeństwa w razie pozostania przy starszej kompilacji i dostępną metodę odzyskiwania. Odłożenie tej konkretnej aktualizacji można wtedy zalecić, jeśli korzyść z funkcji w danej konfiguracji uzasadnia kompromis w zakresie bezpieczeństwa. Nie jest to ogólne zalecenie pozostawania przy podatnym firmware ani instalowania starszej wersji na panelu.

Przed podjęciem decyzji porównaj swój dokładny model i kompilację z tymi wskazówkami. Poprawka w głównym drzewie Linuksa nie dowodzi, że producent ją dostarczył. Niezmieniona wersja jądra nie dowodzi, że poprawki brakuje. Bez zweryfikowanych danych dla danej kompilacji zarówno zachowanie funkcji, jak i stan podatności pozostają nieznane.
