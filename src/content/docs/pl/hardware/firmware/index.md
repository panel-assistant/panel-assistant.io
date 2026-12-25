---
title: Firmware
description: Przeglądaj indeks kompilacji firmware Sonoff, Shelly i Meta Portal według modelu i wersji. Sprawdź informacje o dostępności i odnośniki do kopii archiwalnych.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
sidebar:
  label: Przegląd
  order: 0
---

[Znajdź kompilację firmware według modelu i wersji](/pl/hardware/firmware/builds/). Jeśli odnośnik producenta nie działa, skorzystaj z kopii archiwalnej, o ile jest w indeksie. Przed zmianą firmware dowolnego panelu przeczytaj przewodnik [Tworzenie kopii zapasowej i przywracanie firmware](/pl/hardware/guides/firmware-backup-and-restore/).

:::danger[Shelly Wall Display: pozostań przy firmware 2.8.5 lub starszym]
**Na razie nie aktualizuj modeli X2i, XL, X1i, U1 ani D1 do firmware 2.8.6 ani 2.8.7.** W obu wersjach ekran główny Shelly zastępuje wybrany przez Ciebie ekran za każdym razem, gdy się uruchamia lub gdy zmienia się aplikacja ekranu głównego. Żadnej z tych aktualizacji nie możesz cofnąć w menu Ustawienia Shelly, ponieważ w wersji 2.8.6 usunięto opcję **Odinstaluj wszystkie aktualizacje**.

Problem z ekranem głównym nie występuje w oryginalnym modelu Wall Display ani w X2 (Gen 1, `WallDisplay`). Zobacz [ostrzeżenie dotyczące firmware Shelly](/pl/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="firmware-by-vendor"></a>

## Firmware według producenta

- **Sonoff NSPanel Pro:** [adresy pobierania, ścieżka aktualizacji i instrukcja wgrywania firmware](/pl/hardware/firmware/nspanel-pro/). Indeks kompilacji wymienia modele 86P i 120P oddzielnie.
- **Shelly Wall Display:** [wybór i instalacja kompilacji](/pl/hardware/panels/shelly/#firmware-ota-mechanism). Indeks kompilacji pokazuje, z których plików aktualizacji korzysta każdy udokumentowany model.
- **Meta Portal:** [kompilacje dla poszczególnych modeli](/pl/hardware/panels/meta/#firmware) wraz z archiwalnymi kopiami plików udostępnionych przez producenta.
- **Smatek S9E:** [dwie wersje firmware producenta, które przeanalizowaliśmy](/pl/hardware/panels/smatek/s9e/#firmware-versions). Oryginalne odnośniki do pobrania już nie działają.

Jeśli nie uwzględniliśmy jeszcze Twojego panelu, [prześlij nam kopię jego firmware](/pl/hardware/firmware/submit/), aby pomóc nam dodać jego obsługę.

Indeks zawiera tylko znalezione kompilacje. Brak kompilacji w indeksie nie oznacza, że ona nie istnieje. Obecność kompilacji w indeksie nie oznacza, że ją oceniliśmy.

<a id="firmware-updates-and-capabilities"></a>

## Aktualizacje firmware i funkcje

Aktualizacja może usunąć lukę w zabezpieczeniach, a jednocześnie zablokować dostęp potrzebny do działania funkcji Panel Assistant. Przed aktualizacją sprawdź dokładny model i kompilację na [stronie swojego panelu](/pl/hardware/#panels). Jeśli odłożysz aktualizację, pozostaniesz też bez zawartych w niej poprawek zabezpieczeń. Oceń, czy są warte utraty dostępu.

Zalecenie odłożenia konkretnej aktualizacji nie oznacza, że należy wrócić do starszej wersji firmware ani że zawsze należy pozostać przy starej wersji.

Jeśli strona panelu nie opisuje Twojej kompilacji, przyjmij, że nie wiadomo, czy utracisz dostęp ani czy luka została usunięta. [Sama wersja jądra](/pl/hardware/guides/root-access/#potential-routes-on-other-firmware) nie pozwala stwierdzić, czy lukę usunięto.
