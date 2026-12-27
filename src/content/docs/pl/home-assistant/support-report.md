---
title: 'Zapytaj programistę'
description: 'Zapytaj programistę o problem lub pomysł i dowiedz się, co zawiera raport.'
sourceCommit: 936ea5dd73bafb6f8a623b48137a73478c1e73a4
---

Od wersji 1.1.0-rc2 opcja **Zapytaj programistę** pozwala wysłać opis problemu, pomysł lub podziękowanie bezpośrednio do osoby tworzącej Panel Assistant. Znajdziesz ją na pasku bocznym Panel Assistant, w sekcji Naprawy, w menu **Konfiguruj** danego panelu i na stronie samego panelu.

<a id="ask-from-the-sidebar"></a>

## Zadaj pytanie z paska bocznego

1. Na pasku bocznym Home Assistant otwórz **Panel Assistant** i wybierz panel, którego dotyczy pytanie. Jeśli pytanie dotyczy czegoś innego, pozostań w widoku **Wszystkie panele**.
2. Wybierz **Zapytaj programistę**. Na telefonie znajdziesz tę opcję w menu **⋮**.
3. Napisz wiadomość, pozostaw zaznaczoną opcję **Automatycznie** i wybierz **Wyślij**.
4. Zanotuj numer zgłoszenia, np. `PA-482913`. Jeśli chcesz otrzymać odpowiedź, podaj go w serwisie [GitHub](https://panel-assistant.io/go/report-issue) lub na [Discordzie](https://panel-assistant.io/go/discord). Zgłoszenia są anonimowe, więc programista może odnaleźć Twoje zgłoszenie po tym numerze.

Pole wiadomości jest dostępne tylko na pasku bocznym. Aby z niego skorzystać, musisz mieć uprawnienia administratora Home Assistant. Pozostali użytkownicy zamiast pola wiadomości widzą link do serwisu GitHub.

<a id="what-is-in-the-report"></a>

## Co zawiera raport

| Miejsce wysłania pytania          | Zawartość raportu                                                                                                      |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Panel, który można otworzyć       | Dane diagnostyczne panelu: sprzęt, wersje oprogramowania, bieżący stan i ostatnie wpisy w dzienniku, jeśli są dostępne |
| Panel, którego nie można otworzyć | Ostatnie informacje o połączeniu panelu dostępne w Home Assistant                                                      |
| **Wszystkie panele**              | Wersje Panel Assistant i Home Assistant                                                                                |
| Okno naprawy                      | Pełny zapis tej awarii, w tym wszystkie zapisane zdarzenia                                                             |

<a id="ask-about-a-failed-installation-or-update"></a>

## Zapytaj o nieudaną instalację lub aktualizację

1. W Home Assistant przejdź do **Ustawienia → System → Naprawy** i wybierz pozycję dotyczącą nieudanej operacji.
2. Wybierz **Zapytaj programistę**, pozostaw zaznaczoną opcję **Automatycznie** i wybierz **Zatwierdź**. W wersjach wcześniejszych niż 1.1.0-rc2 zamiast tego wybierz **Wyślij do programisty**. W wersjach starszych niż 1.0.7 [skopiuj raport](#copy-the-report-instead).
3. Podaj numer referencyjny w [nowym zgłoszeniu](https://panel-assistant.io/go/report-issue) lub na [Discordzie](https://panel-assistant.io/go/discord). Opisz swoje działania i to, co się stało na panelu.

Jeśli nie powiodła się [instalacja przez USB](/pl/install/install-over-usb/), otwórz zamiast tego szczegóły dla pomocy technicznej w instalatorze.

<a id="ask-from-configure-or-the-panels-page"></a>

## Zadaj pytanie z poziomu opcji Konfiguruj lub strony panelu

W Home Assistant otwórz **Ustawienia → Urządzenia oraz usługi**, wybierz Panel Assistant, a przy wpisie panelu wybierz **Konfiguruj**, następnie **Zapytaj programistę**. W wersjach wcześniejszych niż 1.1.0-rc2 wybierz zamiast tego **Wyślij raport o tym panelu**.

Na stronie panelu opcja **Zapytaj programistę** znajduje się na karcie **Możliwości**. W wersjach wcześniejszych niż 1.1.0-rc2 naciśnij **Wyślij do dewelopera**, a następnie **Wyślij**. Jeśli wysyłanie się nie powiedzie, wybierz **Ręcznie**, aby skopiować dane diagnostyczne panelu do zgłoszenia.

<a id="copy-the-report-instead"></a>

## Skopiuj raport zamiast go wysyłać

1. Wybierz **Zapytaj programistę**, następnie **Ręcznie**, a potem **Zatwierdź**. W wersjach wcześniejszych niż 1.1.0-rc2 otwórz zamiast tego wpis w sekcji Naprawy i wybierz **Raport dla pomocy technicznej**.
2. Skopiuj tekst. W Panel Assistant od wersji 1.0.7 kliknij w polu tekstowym, wybierz Zaznacz wszystko, a następnie Kopiuj.
3. [Utwórz zgłoszenie](https://panel-assistant.io/go/report-issue) i wklej raport. Opisz swoje działania i to, co się stało.

<a id="how-to-read-the-fields"></a>

## Jak interpretować pola

| Pole                                                                         | Znaczenie                                                                                                                                    |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `panel_assistant.version`, `panel_assistant.build`, `home_assistant.version` | Wersje oprogramowania                                                                                                                        |
| `repair.issue_id`                                                            | Identyfikator naprawy                                                                                                                        |
| `events[N]`                                                                  | Zapisane zdarzenia w kolejności chronologicznej. Późniejsze zdarzenie może oznaczać wstrzymanie ponownej próby, a nie pierwsze niepowodzenie |
| `events[*]`                                                                  | Wartości wspólne dla zdarzeń                                                                                                                 |
| `events.count`                                                               | Liczba zdarzeń                                                                                                                               |
| `kind`                                                                       | `install`, `update` lub `retry_hold`                                                                                                         |
| `at`                                                                         | Zarejestrowany czas, jeśli jest dostępny                                                                                                     |
| `panel`                                                                      | Nazwa lub adres panelu                                                                                                                       |
| `address`                                                                    | Adres używany przez Home Assistant do komunikacji z panelem                                                                                  |
| `entry_id`                                                                   | Wpis integracji                                                                                                                              |
| `job_id`                                                                     | Próba instalacji                                                                                                                             |
| `reason`                                                                     | Zapisany wynik lub komunikat o błędzie                                                                                                       |
| `target_version`, `artifact.*`                                               | Wersja wybrana do aktualizacji                                                                                                               |
| `receipt.*`                                                                  | Cel instalacji i szczegóły jej etapów                                                                                                        |
| `receipt.result_code`                                                        | Ogólny wynik                                                                                                                                 |
| `receipt.failure_stage`                                                      | Etap, na którym wystąpił błąd                                                                                                                |
| `receipt.result_subcode`                                                     | Dokładniejsza diagnoza. Wartości mogą się zmieniać między wersjami                                                                           |
| `exception`                                                                  | Szczegóły techniczne błędu. Ostatnie wiersze często pokazują, co bezpośrednio zawiodło                                                       |
| `note:`                                                                      | Ilość treści usuniętej, aby raport zmieścił się w jednym zgłoszeniu w serwisie GitHub                                                        |

<a id="installation-results"></a>

### Wyniki instalacji

Znajdź poniżej wartość pola `receipt.result_code` z raportu. W przypadku aktualizacji lub ponownej próby zamiast niej może się pojawić komunikat w polu `reason`.

| Wynik                                         | Znaczenie                                              |
| --------------------------------------------- | ------------------------------------------------------ |
| `authorization_failed`                        | Home Assistant nie uzyskał uprawnień do obsługi panelu |
| `preflight_rejected`                          | Kontrole przed instalacją nie powiodły się             |
| `artifact_rejected`                           | Nie zaakceptowano pliku aplikacji                      |
| `transport_failed`                            | Komunikacja z panelem nie powiodła się                 |
| `install_failed`                              | Etap instalacji nie powiódł się                        |
| `launch_failed`                               | Etap uruchamiania aplikacji nie powiódł się            |
| `health_check_failed`                         | Kontrola po instalacji nie powiodła się                |
| `ambiguous_mutation`, `verification_required` | Home Assistant nie mógł potwierdzić stanu panelu       |

Jeśli wynik to `ambiguous_mutation` lub `verification_required`, przed kolejną próbą [sprawdź panel](/pl/manage/troubleshooting/#the-install-may-have-changed-the-panel). W przypadku pozostałych wyników w sekcji [Naprawy](/pl/home-assistant/repairs/#installer-failure) znajdziesz informacje o tym, co poprawić i kiedy spróbować ponownie.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Poproś asystenta AI o pomoc w interpretacji raportu

Skopiuj poniższe polecenie, a po nim wklej sprawdzony przez siebie raport. Raport nie przedstawia bieżącego stanu panelu.

```text
Potrzebuję pomocy w zrozumieniu raportu dla pomocy technicznej Panel Assistant z sekcji Naprawy w Home Assistant. Panel Assistant to integracja z Home Assistant, która instaluje lub aktualizuje aplikację na panelu ściennym z systemem Android. Raport to blok tekstu zawierający dokładne nazwy pól, w których poszczególne człony są oddzielone kropkami, oraz wartości tych pól. Zapisane zdarzenia dotyczące instalacji, aktualizacji lub wstrzymania ponownej próby znajdują się w events[N], począwszy od events[0]. W skróconej kopii tylko najnowsze zdarzenie jest opisane szczegółowo, wcześniejsze zdarzenia są podsumowane, a wspólne wartości mogą występować tylko raz w events[*]. Dziennik lub ślad stosu najnowszego zdarzenia może być skrócony.

Wyjaśnij prostym językiem, co się stało, w kolejności chronologicznej. Wskaż przyczynę niepowodzenia, etap instalacji, jeśli w raporcie występuje pole receipt.failure_stage, oraz najmocniejsze dowody w raporcie. Traktuj receipt.result_subcode jako szczegół diagnostyczny, a nie jako oficjalny kod błędu, na którego niezmienność można liczyć. Oddziel zaobserwowane fakty od przypuszczeń. Podpowiedz, co mogę bezpiecznie sprawdzić w Home Assistant lub na panelu. Jeśli nie ma pewności co do stanu instalacji na panelu, nie sugeruj ponownej instalacji, czyszczenia danych ani ponawiania próby do czasu sprawdzenia tego stanu. Powiedz, jakich informacji brakuje i co uwzględnić w zgłoszeniu w serwisie GitHub. Nie powtarzaj w odpowiedzi prywatnych adresów ani identyfikatorów.

Raport dla pomocy technicznej:
```
