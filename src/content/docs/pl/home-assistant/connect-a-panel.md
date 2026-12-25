---
title: Podłączanie panelu
description: Jak wyświetlić pulpit nawigacyjny na panelu i gdzie znaleźć elementy sprzętowe panelu w Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

<a id="choose-the-dashboard"></a>

## Wybierz pulpit nawigacyjny

Aby zmienić pulpit nawigacyjny wybrany podczas konfiguracji:

1. W Home Assistant otwórz **Ustawienia → Urządzenia i usługi → Panel Assistant** i wybierz urządzenie odpowiadające panelowi.
2. Wybierz **Odwiedź**.
3. Otwórz kartę **Konfiguracja**.
4. W sekcji **Główny pulpit nawigacyjny** wybierz inny pulpit.

Jeśli pulpit nawigacyjny się nie ładuje, zobacz [Uruchamianie i odzyskiwanie](/pl/manage/built-in-renderer/#startup-and-recovery). Jeśli działa wolno, zobacz [wydajność](/pl/manage/performance/). Aby zmienić konto Home Assistant używane przez panel, zobacz [Konto panelu](/pl/manage/panel-security/).

<a id="use-the-panels-hardware"></a>

## Korzystaj ze sprzętu panelu

Ekran, diody LED, przyciski, czujniki i przekaźniki, w które wyposażony jest twój model, pojawiają się jako encje na stronie urządzenia panelu. Możesz ich używać w automatyzacjach. Na [stronach o sprzęcie](/pl/hardware/) znajdziesz opis wyposażenia każdego panelu.

<a id="open-the-status-page"></a>

## Otwórz stronę stanu

Opcja **Odwiedź** otwiera stronę stanu w sekcji Panel Assistant na pasku bocznym. Na stronie sprawdzisz, co robi panel, znajdziesz jego raport diagnostyczny i kartę **Konfiguracja**.

Każdy panel udostępnia tę stronę również w twojej sieci lokalnej, domyślnie pod adresem `http://<panel>:8888/`. Zastąp `<panel>` adresem panelu z listy urządzeń na routerze. Gdy Home Assistant nie może połączyć się z panelem, opcja **Odwiedź** prowadzi do tej lokalnej strony.

Strona jest przeznaczona do użytku w [zaufanej sieci domowej](/pl/reference/security/). Traktuj dostęp do niej tak samo jak dostęp do panelu.
