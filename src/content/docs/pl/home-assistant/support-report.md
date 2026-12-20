---
title: Zrozum raport pomocy technicznej
description: Zapoznaj się z informacjami o niepowodzeniu instalacji lub aktualizacji Panel Assistant i udostępnij je, prosząc o pomoc.
sourceCommit: 8fecd1a461bf69f6e831d11b1f9f01993c603b1f
---

Gdy instalacja przez sieć lub aktualizacja aplikacji panelu zakończy się niepowodzeniem, otwórz odpowiadającą jej pozycję w sekcji **Ustawienia → System → Problemy** w Home Assistant i wybierz **Raport dla pomocy technicznej**. Raport zachowuje dokładne nazwy i wartości pól w bloku tekstu, który można skopiować. Zaczyna się od `panel_assistant.version` i `panel_assistant.build`, po których następują `home_assistant.version` i Repair ID w `repair.issue_id`. Zapisane zdarzenia znajdują się pod `events[N]`, gdzie `N` zaczyna się od 0.

Od wersji 1.0.7 Panel Assistant raport jest wyświetlany w polu tekstowym. Kliknij w tym polu, wybierz „Zaznacz wszystko”, a następnie „Kopiuj”. W kopii widać szczegóły najnowszego zdarzenia oraz podsumowania wcześniejszych zdarzeń z czasem, typem i przyczyną, jeśli te informacje są dostępne. Podsumowanie może też zawierać wersję docelową i ostatni wiersz wyjątku, jeśli różni się on od ostatniego wiersza wyjątku w najnowszym zdarzeniu. Wspólne wartości mogą pojawić się tylko raz, pod `events[*]`. `events.count` podaje liczbę zdarzeń. Jeśli kopia nadal jest za długa na jedno zgłoszenie na GitHubie, może pominąć najstarsze wpisy dziennika panelu powiązane z najnowszym zdarzeniem, a w razie potrzeby skrócić też początek śladu wyjątku tego zdarzenia. Wiersz `note:` informuje, o ile w ten sposób skrócono tekst.

## Wyślij raport do dewelopera

Ten sam wpis w sekcji Problemy zawiera też opcję **Wyślij do dewelopera**. Wysyła ona pełny raport, wraz ze wszystkimi zdarzeniami i ich polami, prywatnym kanałem do dewelopera Panel Assistant. Raport może tam odczytać tylko deweloper. Po wysłaniu pojawia się numer referencyjny, na przykład `PA-482913`. W [nowym zgłoszeniu](https://panel-assistant.io/go/report-issue) lub na Discordzie podaj tylko ten numer i opisz, co było wtedy wykonywane i co stało się na panelu. Wysłanie raportu jest opcjonalne. Numer przyda się dopiero po przekazaniu go deweloperowi.

Od wersji 1.0.7 Panel Assistant niektóre wpisy w sekcji Problemy dotyczące błędów innych niż błędy instalacji i aktualizacji również zawierają opcję **Wyślij do dewelopera**. Jeśli we wpisie nie ma opcji wysłania raportu lub żaden wpis nie opisuje problemu, otwórz Panel Assistant w Home Assistant w sekcji **Ustawienia → Urządzenia oraz usługi**. Wybierz **Konfiguruj** przy wpisie panelu, a następnie **Wyślij raport o tym panelu**. Po potwierdzeniu wysłania Panel Assistant dołącza dane diagnostyczne panelu i ostatnie wpisy jego dziennika, jeśli może je zebrać.

W Panel Assistant 1.0.7 możesz też wysłać raport ze strony stanu panelu. Na stronie urządzenia panelu w Home Assistant wybierz **Odwiedź**. Na karcie **Możliwości** naciśnij **Wyślij do dewelopera**, a następnie **Wyślij**. Jeśli panel może przekazać raport do Panel Assistant, integracja go wysyła i panel nie potrzebuje własnego dostępu do internetu. W przeciwnym razie panel próbuje wysłać raport bezpośrednio i potrzebuje dostępu do internetu. Jeśli wysłanie się nie powiedzie, pobierz dane diagnostyczne z tej samej karty i dołącz je do zgłoszenia.

Jeśli w Panel Assistant 1.1 po wybraniu opcji **Zatwierdź** w zgłoszeniu naprawy strona pozostaje otwarta z komunikatem o błędzie, na tej samej stronie możesz wybrać **Spróbuj ponownie**, **Wyślij do dewelopera** lub **Raport dla wsparcia**.

Jeśli nie powiodła się [instalacja przez USB](/pl/install/install-over-usb/), zamiast tego otwórz szczegóły pomocy technicznej w instalatorze.

Przeczytaj skopiowany raport przed wklejeniem go w publicznym miejscu. Może zawierać adres panelu, identyfikatory urządzenia, szczegóły wydania i ślad wyjątku. Usuń wszystko, czego nie chcesz umieszczać w publicznym zgłoszeniu. Jeśli możesz, zachowaj przyczynę niepowodzenia i towarzyszące jej szczegóły — pomagają wyjaśnić, co się stało.

Jeśli wolisz nie wysyłać raportu, [otwórz zgłoszenie dotyczące integracji Home Assistant](https://panel-assistant.io/go/report-issue) i wklej skopiowany raport do treści zgłoszenia. Dodaj opis wykonywanych czynności, oczekiwanego rezultatu i tego, co stało się na panelu. Jeśli panel jest dostępny, [pobranie jego danych diagnostycznych](/pl/manage/troubleshooting/) może dostarczyć więcej kontekstu.

## Jak odczytywać pola

- `events[N]` zawiera zapisane zdarzenia w kolejności, począwszy od `events[0]`. Późniejsze zdarzenie może opisywać wstrzymanie ponownej próby zamiast pierwotnego niepowodzenia.
- `kind` określa, czy zdarzenie pochodzi z próby typu `install`, `update` czy `retry_hold`. `at`, jeśli występuje, zawiera zarejestrowany czas.
- `panel` to wyświetlana nazwa lub adres panelu; `address` to adres docelowy w sieci użyty przez Home Assistant. `entry_id` identyfikuje wpis integracji Home Assistant. `job_id` identyfikuje próbę instalacji.
- `reason` to zapisany wynik lub komunikat o błędzie. W przypadku instalacji `receipt.result_code` określa ogólny wynik, a `receipt.failure_stage` wskazuje, który krok był wykonywany w chwili niepowodzenia. `receipt.result_subcode`, jeśli występuje, zawęża diagnozę; jego wartość może się zmieniać między wydaniami.
- `target_version` i `artifact.*` opisują wydanie wybrane do aktualizacji. `receipt.*` zawiera potwierdzenie instalacji, w tym szczegóły celu i kroków. `exception` to ślad techniczny; jego ostatnie wiersze często wskazują bezpośrednie niepowodzenie.

Wynik instalacji `authorization_failed` oznacza, że Home Assistant nie mógł uzyskać uprawnień do pracy z panelem. `preflight_rejected` oznacza, że panel nie przeszedł kontroli przed instalacją. `artifact_rejected` oznacza, że wybrany plik aplikacji nie został zaakceptowany. `transport_failed` oznacza, że komunikacja z panelem się nie powiodła. `install_failed` i `launch_failed` oznaczają odpowiednio etapy instalacji i uruchamiania aplikacji. `health_check_failed` oznacza, że aplikacja nie przeszła kontroli po instalacji. `ambiguous_mutation` lub `verification_required` oznacza, że Home Assistant nie mógł potwierdzić stanu panelu; sprawdź panel przed kolejną próbą. W przypadku aktualizacji lub ponownej próby w `reason` może zamiast tego pojawić się opisowy komunikat o błędzie.

## Poproś asystenta AI o pomoc w odczytaniu raportu

Skopiuj ten prompt, a następnie wklej po nim sprawdzony przez siebie raport. Asystent może wyjaśnić zawarte w nim dowody i zasugerować, co sprawdzić, ale na podstawie samego raportu nie może zobaczyć aktualnego stanu panelu.

```text
I need help understanding a Panel Assistant support report from Home Assistant Repairs. Panel Assistant is a Home Assistant integration that installs or updates an app on an Android wall panel. The report is a text block with exact dotted field names and values. It starts with panel_assistant.version and panel_assistant.build, followed by home_assistant.version and the Repair ID in repair.issue_id. Saved install, update, or retry-hold events appear under events[N], starting at events[0]. In a compact copy, events.count gives the number of events and the newest event is shown in detail. Earlier events are summarized and may include the target version and a final exception line that differs from the newest event's. Shared values can appear once under events[*]. If the compact copy was too long, the newest event's log or traceback may be shortened.

Explain in plain language what happened, in time order. Identify the failure reason, the installation step if receipt.failure_stage is present, and the strongest evidence in the report. Treat receipt.result_subcode as diagnostic detail, not as a guaranteed public error code. Distinguish observed facts from guesses. Suggest safe checks I can make in Home Assistant or on the panel. If the panel's installed state is uncertain, do not suggest reinstalling, clearing data, or retrying until that state is checked. Tell me what information is missing and what to include in a GitHub issue. Do not repeat private addresses or identifiers in your answer.

Support report:
```
