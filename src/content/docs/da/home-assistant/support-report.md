---
title: 'Spørg udvikleren'
description: 'Spørg udvikleren om et problem eller en idé, og læs, hvad rapporten indeholder.'
sourceCommit: 936ea5dd73bafb6f8a623b48137a73478c1e73a4
---

Fra og med 1.1.0-rc2 kan du med **Spørg udvikleren** sende en problembeskrivelse, en idé eller en tak direkte til den person, der udvikler Panel Assistant. Funktionen findes i Panel Assistants sidepanel, under Reparationer, i panelets **Konfigurer**-menu og på panelets egen side.

<a id="ask-from-the-sidebar"></a>

## Spørg fra sidepanelet

1. Åbn **Panel Assistant** i sidepanelet i Home Assistant, og vælg det panel, dit spørgsmål handler om. Hvis det handler om noget andet, skal du blive på **Alle paneler**.
2. Vælg **Spørg udvikleren**. På en telefon finder du funktionen i menuen **⋮**.
3. Skriv din besked, lad **Automatisk** være valgt, og vælg **Send**.
4. Notér referencen, f.eks. `PA-482913`. Angiv den på [GitHub](https://panel-assistant.io/go/report-issue) eller [Discord](https://panel-assistant.io/go/discord), hvis du ønsker svar. Henvendelser er anonyme, så udvikleren bruger referencen til at finde din henvendelse.

Kun sidepanelet har et felt til en besked. Du skal være administrator i Home Assistant. Alle andre ser i stedet et link til GitHub.

<a id="what-is-in-the-report"></a>

## Hvad indeholder rapporten?

| Du spurgte fra               | Rapporten indeholder                                                                                                       |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Et panel, der kan åbnes      | Panelets diagnosticeringsdata: hardware, softwareversioner, aktuel status og de seneste loglinjer, hvis de er tilgængelige |
| Et panel, der ikke kan åbnes | De seneste oplysninger, Home Assistant havde om panelets forbindelse                                                       |
| **Alle paneler**             | Versionsnumrene for Panel Assistant og Home Assistant                                                                      |
| En reparation                | Alle registrerede oplysninger om fejlen, inklusive samtlige gemte hændelser                                                |

<a id="ask-about-a-failed-installation-or-update"></a>

## Spørg om en mislykket installation eller opdatering

1. Åbn **Indstillinger → System → Reparationer** i Home Assistant, og vælg den mislykkede installation eller opdatering.
2. Vælg **Spørg udvikleren**, lad **Automatisk** være valgt, og vælg **Indsend**. I versioner før 1.1.0-rc2 skal du i stedet vælge **Send til udvikleren**. Hvis du bruger en version, der er ældre end 1.0.7, skal du [kopiere rapporten](#copy-the-report-instead).
3. Angiv referencen i en [ny sag](https://panel-assistant.io/go/report-issue) eller på [Discord](https://panel-assistant.io/go/discord). Fortæl, hvad du var i gang med, og hvad der skete på panelet.

Hvis en [installation via USB](/da/install/install-over-usb/) mislykkedes, skal du i stedet åbne installationsprogrammets supportoplysninger.

<a id="ask-from-configure-or-the-panels-page"></a>

## Spørg via Konfigurer eller panelets side

Åbn **Indstillinger → Enheder og tjenester** i Home Assistant, vælg Panel Assistant, vælg **Konfigurer** ud for panelet og derefter **Spørg udvikleren**. I versioner før 1.1.0-rc2 skal du i stedet vælge **Send en rapport om dette panel**.

På panelets egen side finder du **Spørg udvikleren** på kortet **Funktioner**. I versioner før 1.1.0-rc2 skal du trykke på **Send til udvikleren** og derefter på **Send**. Hvis afsendelsen mislykkes, skal du vælge **Manuel** for at kopiere panelets diagnosedata til en sag.

<a id="copy-the-report-instead"></a>

## Kopiér rapporten i stedet

1. Vælg **Spørg udvikleren**, vælg **Manuel** og derefter **Indsend**. I versioner før 1.1.0-rc2 skal du i stedet åbne reparationen og vælge **Supportrapport**.
2. Kopiér teksten. Fra og med Panel Assistant 1.0.7 skal du klikke i tekstfeltet, vælge Markér alt og derefter Kopiér.
3. [Opret en sag](https://panel-assistant.io/go/report-issue), og indsæt rapporten. Tilføj, hvad du var i gang med, og hvad der skete.

<a id="how-to-read-the-fields"></a>

## Sådan læser du felterne

| Felt                                                                         | Betydning                                                                                                                              |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `panel_assistant.version`, `panel_assistant.build`, `home_assistant.version` | Softwareversioner                                                                                                                      |
| `repair.issue_id`                                                            | Reparations-id                                                                                                                         |
| `events[N]`                                                                  | Gemte hændelser i kronologisk rækkefølge. En senere hændelse kan være et nyt forsøg, der er sat på pause, og ikke den oprindelige fejl |
| `events[*]`                                                                  | Værdier, der er fælles for flere hændelser                                                                                             |
| `events.count`                                                               | Antal hændelser                                                                                                                        |
| `kind`                                                                       | `install`, `update` eller `retry_hold`                                                                                                 |
| `at`                                                                         | Registreret tidspunkt, hvis det er angivet                                                                                             |
| `panel`                                                                      | Panelets navn eller adresse                                                                                                            |
| `address`                                                                    | Den adresse, Home Assistant brugte til panelet                                                                                         |
| `entry_id`                                                                   | Integrationspost                                                                                                                       |
| `job_id`                                                                     | Installationsforsøg                                                                                                                    |
| `reason`                                                                     | Gemt resultat eller fejlmeddelelse                                                                                                     |
| `target_version`, `artifact.*`                                               | Version valgt til en opdatering                                                                                                        |
| `receipt.*`                                                                  | Installationsmål og oplysninger om de enkelte trin                                                                                     |
| `receipt.result_code`                                                        | Overordnet resultat                                                                                                                    |
| `receipt.failure_stage`                                                      | Det trin, der var i gang, da fejlen opstod                                                                                             |
| `receipt.result_subcode`                                                     | Mere præcis diagnose. Værdierne kan ændre sig fra version til version                                                                  |
| `exception`                                                                  | Tekniske fejloplysninger. De sidste linjer viser ofte, hvad der gik galt i selve fejløjeblikket                                        |
| `note:`                                                                      | Hvor meget der blev skåret væk for at få plads i én GitHub-sag                                                                         |

<a id="installation-results"></a>

### Installationsresultater

Find din `receipt.result_code` nedenfor. Ved en opdatering eller et nyt forsøg kan der i stedet stå en meddelelse i `reason`.

| Resultat                                      | Betydning                                                     |
| --------------------------------------------- | ------------------------------------------------------------- |
| `authorization_failed`                        | Home Assistant fik ikke tilladelse til at arbejde med panelet |
| `preflight_rejected`                          | Kontrollerne før installationen mislykkedes                   |
| `artifact_rejected`                           | Appfilen blev ikke accepteret                                 |
| `transport_failed`                            | Kommunikationen med panelet mislykkedes                       |
| `install_failed`                              | Installationstrinnet mislykkedes                              |
| `launch_failed`                               | Trinnet, hvor appen startes, mislykkedes                      |
| `health_check_failed`                         | Kontrollen efter installationen mislykkedes                   |
| `ambiguous_mutation`, `verification_required` | Home Assistant kunne ikke bekræfte panelets tilstand          |

Efter `ambiguous_mutation` eller `verification_required` skal du [kontrollere panelet](/da/manage/troubleshooting/#the-install-may-have-changed-the-panel), før du prøver igen. For de øvrige resultater kan du under [Reparationer](/da/home-assistant/repairs/#installer-failure) se, hvad du skal rette, og hvornår du kan prøve igen.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Bed en AI-assistent om hjælp til at læse rapporten

Kopiér denne prompt, og indsæt den gennemgåede rapport lige efter den. Rapporten viser ikke panelets aktuelle tilstand.

```text
Jeg har brug for hjælp til at forstå en supportrapport fra Panel Assistant under Reparationer i Home Assistant. Panel Assistant er en Home Assistant-integration, der installerer eller opdaterer en app på et vægmonteret Android-panel. Rapporten er en tekstblok med nøjagtigt gengivne feltnavne med punktummer og tilhørende værdier. Gemte hændelser for installationer, opdateringer eller nye forsøg, der er sat på pause, vises under events[N] fra og med events[0]. I en kompakt kopi vises kun den nyeste hændelse i detaljer. Tidligere hændelser er sammenfattet, og fælles værdier kan stå én gang under events[*]. Loggen eller staksporingen for den nyeste hændelse kan være forkortet.

Forklar i et letforståeligt sprog, hvad der skete, i kronologisk rækkefølge. Angiv årsagen til fejlen, installationstrinnet, hvis receipt.failure_stage er angivet, og de oplysninger i rapporten, der bedst underbygger forklaringen. Betragt receipt.result_subcode som en diagnostisk oplysning og ikke som en garanteret offentlig fejlkode. Skeln mellem observerede fakta og gæt. Foreslå sikre kontroller, jeg kan udføre i Home Assistant eller på panelet. Hvis det er usikkert, hvad der er installeret på panelet, må du ikke foreslå at geninstallere, rydde data eller prøve igen, før det er blevet kontrolleret. Fortæl mig, hvilke oplysninger der mangler, og hvad jeg skal medtage i en GitHub-sag. Gentag ikke private adresser eller identifikatorer i dit svar.

Supportrapport:
```
