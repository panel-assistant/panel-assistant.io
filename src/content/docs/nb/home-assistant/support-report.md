---
title: 'Spør utvikleren'
description: 'Spør utvikleren om et problem eller en idé, og les hva rapporten inneholder.'
sourceCommit: 936ea5dd73bafb6f8a623b48137a73478c1e73a4
---

Fra og med 1.1.0-rc2 kan du bruke **Spør utvikleren** til å sende en problembeskrivelse, en idé eller en takk direkte til personen som utvikler Panel Assistant. Du finner funksjonen i sidepanelet i Panel Assistant, under Reparasjoner, i menyen **Konfigurer** for et panel og på panelets egen side.

<a id="ask-from-the-sidebar"></a>

## Spør fra sidepanelet

1. Åpne **Panel Assistant** i sidepanelet i Home Assistant og velg panelet du vil spørre om. Hvis spørsmålet gjelder noe annet, blir du på **Alle paneler**.
2. Velg **Spør utvikleren**. På telefonen finner du valget i **⋮**-menyen.
3. Skriv meldingen, la **Automatisk** være valgt og velg **Send inn**.
4. Noter referansen, for eksempel `PA-482913`. Oppgi den på [GitHub](https://panel-assistant.io/go/report-issue) eller [Discord](https://panel-assistant.io/go/discord) hvis du ønsker svar. Innsendingene er anonyme, så utvikleren bruker referansen til å finne meldingen din.

Bare sidepanelet har et meldingsfelt. Du må være administrator i Home Assistant. Alle andre ser i stedet en lenke til GitHub.

<a id="what-is-in-the-report"></a>

## Hva rapporten inneholder

| Du spurte fra               | Rapporten inneholder                                                                                                         |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Et panel som kan åpnes      | Diagnostikk for panelet: maskinvare, programvareversjoner, nåværende status og de siste logglinjene hvis de er tilgjengelige |
| Et panel som ikke kan åpnes | De siste opplysningene Home Assistant hadde om panelets tilkobling                                                           |
| **Alle paneler**            | Versjonene av Panel Assistant og Home Assistant                                                                              |
| En reparasjon               | Alle registrerte opplysninger om feilen, inkludert samtlige lagrede hendelser                                                |

<a id="ask-about-a-failed-installation-or-update"></a>

## Spør om en mislykket installasjon eller oppdatering

1. Åpne **Innstillinger → System → Reparasjoner** i Home Assistant og velg oppføringen for feilen.
2. Velg **Spør utvikleren**, la **Automatisk** være valgt og velg **Send inn**. I versjoner før 1.1.0-rc2 velger du **Send til utvikleren** i stedet. Hvis du bruker en versjon som er eldre enn 1.0.7, [kopierer du rapporten](#copy-the-report-instead).
3. Oppgi referansen i en [ny sak](https://panel-assistant.io/go/report-issue) eller på [Discord](https://panel-assistant.io/go/discord). Fortell hva du gjorde, og hva som skjedde på panelet.

Hvis en [USB-installasjon](/nb/install/install-over-usb/) mislyktes, åpner du i stedet støtteinformasjonen i installasjonsprogrammet.

<a id="ask-from-configure-or-the-panels-page"></a>

## Still et spørsmål via Konfigurer eller fra panelets side

I Home Assistant åpner du **Innstillinger → Enheter og tjenester** og velger Panel Assistant. Velg **Konfigurer** for panelets oppføring og deretter **Spør utvikleren**. I versjoner før 1.1.0-rc2 velger du i stedet **Send en rapport om dette panelet**.

På panelets egen side finner du **Spør utvikleren** på kortet **Funksjoner**. I versjoner før 1.1.0-rc2 trykker du på **Send til utvikleren** og deretter på **Send**. Hvis sendingen mislykkes, velger du **Manuelt** for å kopiere panelets diagnostikk til en sak.

<a id="copy-the-report-instead"></a>

## Kopier rapporten i stedet

1. Velg **Spør utvikleren**, deretter **Manuelt** og til slutt **Send inn**. I versjoner før 1.1.0-rc2 åpner du i stedet reparasjonen og velger **Støtterapport**.
2. Kopier teksten. Fra og med Panel Assistant 1.0.7 klikker du i tekstfeltet, velger Merk alt og deretter Kopier.
3. [Opprett en sak](https://panel-assistant.io/go/report-issue) og lim inn rapporten. Legg til hva du gjorde, og hva som skjedde.

<a id="how-to-read-the-fields"></a>

## Slik leser du feltene

| Felt                                                                         | Betydning                                                                                                                          |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `panel_assistant.version`, `panel_assistant.build`, `home_assistant.version` | Programvareversjoner                                                                                                               |
| `repair.issue_id`                                                            | Reparasjons-ID                                                                                                                     |
| `events[N]`                                                                  | Lagrede hendelser i kronologisk rekkefølge. En senere hendelse kan være et nytt forsøk som er satt på vent, ikke den første feilen |
| `events[*]`                                                                  | Verdier som er felles for flere hendelser                                                                                          |
| `events.count`                                                               | Antall hendelser                                                                                                                   |
| `kind`                                                                       | `install`, `update` eller `retry_hold`                                                                                             |
| `at`                                                                         | Registrert tidspunkt, hvis oppgitt                                                                                                 |
| `panel`                                                                      | Panelets navn eller adresse                                                                                                        |
| `address`                                                                    | Adressen Home Assistant brukte for panelet                                                                                         |
| `entry_id`                                                                   | Integrasjonsoppføring                                                                                                              |
| `job_id`                                                                     | Installasjonsforsøk                                                                                                                |
| `reason`                                                                     | Lagret resultat eller feilmelding                                                                                                  |
| `target_version`, `artifact.*`                                               | Versjon valgt for oppdatering                                                                                                      |
| `receipt.*`                                                                  | Mål for installasjonen og detaljer om trinnene                                                                                     |
| `receipt.result_code`                                                        | Overordnet resultat                                                                                                                |
| `receipt.failure_stage`                                                      | Trinnet som pågikk da feilen oppsto                                                                                                |
| `receipt.result_subcode`                                                     | Mer presis diagnose. Verdiene kan endres fra versjon til versjon                                                                   |
| `exception`                                                                  | Tekniske feildetaljer. De siste linjene viser ofte hva som sviktet der og da                                                       |
| `note:`                                                                      | Hvor mye som ble fjernet for å få plass i én GitHub-sak                                                                            |

<a id="installation-results"></a>

### Installasjonsresultater

Finn verdien for `receipt.result_code` nedenfor. Ved en oppdatering eller et nytt forsøk kan det i stedet vises en melding i `reason`.

| Resultat                                      | Betydning                                                              |
| --------------------------------------------- | ---------------------------------------------------------------------- |
| `authorization_failed`                        | Home Assistant fikk ikke tillatelse til å utføre handlinger på panelet |
| `preflight_rejected`                          | Kontrollene før installasjonen mislyktes                               |
| `artifact_rejected`                           | Appfilen ble ikke godkjent                                             |
| `transport_failed`                            | Kommunikasjonen med panelet mislyktes                                  |
| `install_failed`                              | Installasjonstrinnet mislyktes                                         |
| `launch_failed`                               | Trinnet for å starte appen mislyktes                                   |
| `health_check_failed`                         | Kontrollen etter installasjonen mislyktes                              |
| `ambiguous_mutation`, `verification_required` | Home Assistant kunne ikke bekrefte panelets tilstand                   |

Etter `ambiguous_mutation` eller `verification_required` må du [undersøke panelet](/nb/manage/troubleshooting/#the-install-may-have-changed-the-panel) før du prøver igjen. For de andre resultatene viser [Reparasjoner](/nb/home-assistant/repairs/#installer-failure) hva du må rette opp, og når du kan prøve igjen.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Be en KI-assistent om hjelp til å tolke rapporten

Kopier denne instruksen. Gå gjennom rapporten og lim den inn etter instruksen. Rapporten viser ikke panelets nåværende tilstand.

```text
Jeg trenger hjelp til å forstå en støtterapport for Panel Assistant fra Reparasjoner i Home Assistant. Panel Assistant er en integrasjon for Home Assistant som installerer eller oppdaterer en app på et veggmontert Android-panel. Rapporten er en tekstblokk der feltnavnene er gjengitt nøyaktig med punktum som skilletegn, sammen med de tilhørende verdiene. Lagrede hendelser for installasjon, oppdatering eller nye forsøk som er satt på vent, vises under events[N], fra og med events[0]. I en kompakt kopi vises bare den nyeste hendelsen i detalj. Tidligere hendelser er oppsummert, og felles verdier kan være oppført én gang under events[*]. Loggen eller stakksporingen for den nyeste hendelsen kan være forkortet.

Forklar i klart språk hva som skjedde, i kronologisk rekkefølge. Finn årsaken til feilen, installasjonstrinnet hvis receipt.failure_stage finnes, og de sterkeste holdepunktene i rapporten. Behandle receipt.result_subcode som en diagnostisk detalj, ikke som en garantert offentlig feilkode. Skill mellom observerte fakta og antakelser. Foreslå trygge kontroller jeg kan utføre i Home Assistant eller på panelet. Hvis det er usikkert hva som er installert på panelet, må du ikke foreslå å installere på nytt, slette data eller prøve igjen før dette er kontrollert. Fortell meg hvilke opplysninger som mangler, og hva jeg bør ta med i en GitHub-sak. Ikke gjenta private adresser eller identifikatorer i svaret.

Støtterapport:
```
