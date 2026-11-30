---
title: Firmware
description: Przeglądaj zapisane w indeksie kompilacje firmware Sonoff i Shelly według modelu i wersji, wraz z historią dostępności i odnośnikami do archiwum.
sourceCommit: 94c471780f14d619cc7e2af3fcef19d53c3d048b
sidebar:
  label: Przegląd
  order: 0
---

Producenci paneli ściennych publikują bardzo mało informacji o firmware. Adresy pobierania nie są publicznie spisywane, zmieniają się bez zapowiedzi i znikają po wydaniu nowszej wersji. Często brakuje też informacji o wydaniach. Indeks firmware rejestruje znalezione pliki, żeby można było odszukać i zweryfikować znaną kompilację, a jeśli ją zarchiwizowano, odzyskać ją po usunięciu przez producenta.

## Co rejestruje indeks

Dla każdego pliku firmware indeks zapisuje model, wersję, adres pobierania, rozmiar, wyniki sprawdzania dostępności oraz kopię w Wayback, o ile ją odnotowano. [Przeglądaj wszystkie kompilacje w indeksie według modelu i wersji](/pl/hardware/firmware/builds/). Strony powstają na podstawie [źródłowych plików `.dat`](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) i historii danych z monitoringu.

:::note
Wpis powstaje tylko wtedy, gdy sonda wykryje daną kompilację. Nie da się uzyskać listy zawartości CDN producenta. Brak kompilacji w indeksie oznacza, że jej nie znaleziono. Taka kompilacja nadal może istnieć.
:::

## Firmware według producenta

- [Sonoff NSPanel Pro](/pl/hardware/firmware/nspanel-pro/) opisuje schemat adresów URL CDN CoolKit, weryfikację adresu, ścieżkę aktualizacji i procedurę flashowania sprawdzoną na sprzęcie. [Kompilacje dla 86P i 120P](/pl/hardware/firmware/builds/) są wymienione oddzielnie.
- Kanały OTA, punkty końcowe aktualizacji i format plików Shelly Wall Display opisano na [stronie rodziny Shelly Wall Display](/pl/hardware/panels/shelly/#mechanizm-ota-firmware). [Indeks kompilacji](/pl/hardware/firmware/builds/) przypisuje wspólne kanały OTA do każdego udokumentowanego modelu.
- Dwa przeanalizowane obrazy fabrycznego oprogramowania Smatek S9E i różnice między nimi opisano na [stronie Smatek S9E](/pl/hardware/panels/smatek/s9e/#wersje-firmware).

Przed zmianą firmware dowolnego panelu przeczytaj przewodnik [Tworzenie kopii zapasowej i przywracanie firmware](/pl/hardware/guides/firmware-backup-and-restore/).

<span id="firmware-updates-and-capabilities"></span>

## Aktualizacje firmware i funkcje

Oceniając nowe rodziny paneli i wydania firmware producenta, Panel Assistant uwzględnia zarówno poprawki zabezpieczeń, jak i przydatne właścicielowi możliwości dostępu, w tym potencjalne [drogi dostępu przez CVE-2026-43499](/pl/hardware/guides/root-access/#potencjalne-drogi-dostępu-w-innym-firmware). Obecność pliku w indeksie nie świadczy o tym, że kompilację oceniono.

Jeśli potwierdzono, że aktualizacja zamyka drogę dostępu potrzebną do przydatnych funkcji Panel Assistant, wskazówki dla danego modelu powinny wskazywać dokładne kompilacje, w których dostęp działa, oraz te, których dotyczy zmiana. Powinny również opisywać utraconą funkcję, konsekwencje dla bezpieczeństwa w razie pozostania przy starszej kompilacji i dostępną metodę odzyskiwania. Odłożenie tej konkretnej aktualizacji można wtedy zalecić, jeśli korzyść z funkcji w danej konfiguracji uzasadnia kompromis w zakresie bezpieczeństwa. Nie jest to ogólne zalecenie pozostawania przy podatnym firmware ani instalowania starszej wersji na panelu.

Przed podjęciem decyzji porównaj swój dokładny model i kompilację z tymi wskazówkami. Poprawka w głównym drzewie Linuksa nie dowodzi, że producent ją dostarczył. Niezmieniona wersja jądra nie dowodzi, że poprawki brakuje. Bez zweryfikowanych danych dla danej kompilacji zarówno zachowanie funkcji, jak i stan podatności pozostają nieznane.
