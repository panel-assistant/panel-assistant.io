---
title: 'Vraag het de ontwikkelaar'
description: 'Stel de ontwikkelaar een vraag over een probleem of idee en lees wat er in het rapport staat.'
sourceCommit: 936ea5dd73bafb6f8a623b48137a73478c1e73a4
---

Vanaf 1.1.0-rc2 stuur je met **Vraag het de ontwikkelaar** een probleem, idee of bedankje rechtstreeks naar de maker van Panel Assistant. Je vindt deze optie in de zijbalk van Panel Assistant, bij Reparaties, in het menu **Configureren** van een paneel en op de eigen pagina van het paneel.

<a id="ask-from-the-sidebar"></a>

## Een vraag stellen vanuit de zijbalk

1. Open **Panel Assistant** in de zijbalk van Home Assistant en kies het paneel waarover je een vraag hebt. Blijf voor andere vragen op **Alle panelen**.
2. Selecteer **Vraag het de ontwikkelaar**. Op een telefoon vind je deze optie in het menu **⋮**.
3. Schrijf je bericht, laat **Automatisch** geselecteerd en selecteer **Verzenden**.
4. Noteer het referentienummer, bijvoorbeeld `PA-482913`. Vermeld het op [GitHub](https://panel-assistant.io/go/report-issue) of [Discord](https://panel-assistant.io/go/discord) als je antwoord wilt. Inzendingen zijn anoniem, dus de ontwikkelaar heeft het referentienummer nodig om je inzending terug te vinden.

Alleen de zijbalk heeft een berichtveld. Je moet beheerder van Home Assistant zijn. Alle anderen zien in plaats daarvan een link naar GitHub.

<a id="what-is-in-the-report"></a>

## Wat staat er in het rapport?

| Waar je de vraag stelde            | Wat het rapport bevat                                                                                                       |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Een paneel dat je kunt openen      | De diagnostische gegevens van het paneel: hardware, softwareversies, huidige status en recente logregels indien beschikbaar |
| Een paneel dat je niet kunt openen | De laatst bekende informatie van Home Assistant over de verbinding van het paneel                                           |
| **Alle panelen**                   | De versies van Panel Assistant en Home Assistant                                                                            |
| Een reparatie                      | Het volledige overzicht van die fout, inclusief alle opgeslagen gebeurtenissen                                              |

<a id="ask-about-a-failed-installation-or-update"></a>

## Een vraag stellen over een mislukte installatie of update

1. Open in Home Assistant **Instellingen → Systeem → Reparaties** en selecteer de mislukte installatie of update.
2. Kies **Vraag het de ontwikkelaar**, laat **Automatisch** geselecteerd en selecteer **Verzend**. Kies in versies vóór 1.1.0-rc2 in plaats daarvan **Naar de ontwikkelaar sturen**. Gebruik je een versie ouder dan 1.0.7, [kopieer dan het rapport](#copy-the-report-instead).
3. Vermeld de referentie in een [nieuw issue](https://panel-assistant.io/go/report-issue) of op [Discord](https://panel-assistant.io/go/discord). Beschrijf wat je aan het doen was en wat er op het paneel gebeurde.

Is de [USB-installatie](/nl/install/install-over-usb/) mislukt? Open dan de ondersteuningsgegevens van het installatieprogramma.

<a id="ask-from-configure-or-the-panels-page"></a>

## Stel een vraag via Configureren of de pagina van het paneel

Open in Home Assistant **Instellingen → Apparaten & diensten**, selecteer Panel Assistant, kies bij het betreffende paneel **Configureren** en vervolgens **Vraag het de ontwikkelaar**. Kies in versies vóór 1.1.0-rc2 in plaats daarvan **Een rapport over dit paneel verzenden**.

Op de eigen pagina van het paneel vind je **Vraag het de ontwikkelaar** op de kaart **Mogelijkheden**. Druk in versies vóór 1.1.0-rc2 op **Naar de ontwikkelaar verzenden** en vervolgens op **Verzenden**. Als het verzenden mislukt, selecteer je **Handmatig** om de diagnostische gegevens van het paneel naar een issue te kopiëren.

<a id="copy-the-report-instead"></a>

## Het rapport kopiëren in plaats van verzenden

1. Kies **Vraag het de ontwikkelaar**, selecteer **Handmatig** en vervolgens **Verzend**. Open in versies vóór 1.1.0-rc2 de reparatie en kies in plaats daarvan **Ondersteuningsrapport**.
2. Kopieer de tekst. Klik vanaf Panel Assistant 1.0.7 in het tekstvak, kies Alles selecteren en vervolgens Kopiëren.
3. [Open een issue](https://panel-assistant.io/go/report-issue) en plak het rapport erin. Beschrijf ook wat je aan het doen was en wat er gebeurde.

<a id="how-to-read-the-fields"></a>

## Uitleg van de velden

| Veld                                                                         | Betekenis                                                                                                                                                 |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `panel_assistant.version`, `panel_assistant.build`, `home_assistant.version` | Softwareversies                                                                                                                                           |
| `repair.issue_id`                                                            | Reparatie-ID                                                                                                                                              |
| `events[N]`                                                                  | Opgeslagen gebeurtenissen in chronologische volgorde. Een latere gebeurtenis kan een gepauzeerde nieuwe poging zijn in plaats van de oorspronkelijke fout |
| `events[*]`                                                                  | Waarden die meerdere gebeurtenissen gemeen hebben                                                                                                         |
| `events.count`                                                               | Aantal gebeurtenissen                                                                                                                                     |
| `kind`                                                                       | `install`, `update` of `retry_hold`                                                                                                                       |
| `at`                                                                         | Vastgelegd tijdstip, indien beschikbaar                                                                                                                   |
| `panel`                                                                      | Naam of adres van het paneel                                                                                                                              |
| `address`                                                                    | Adres dat Home Assistant voor het paneel gebruikte                                                                                                        |
| `entry_id`                                                                   | Integratievermelding                                                                                                                                      |
| `job_id`                                                                     | Installatiepoging                                                                                                                                         |
| `reason`                                                                     | Opgeslagen resultaat of foutmelding                                                                                                                       |
| `target_version`, `artifact.*`                                               | Geselecteerde versie voor een update                                                                                                                      |
| `receipt.*`                                                                  | Installatiedoel en details van de stappen                                                                                                                 |
| `receipt.result_code`                                                        | Globaal resultaat                                                                                                                                         |
| `receipt.failure_stage`                                                      | Stap die werd uitgevoerd toen de fout optrad                                                                                                              |
| `receipt.result_subcode`                                                     | Specifiekere diagnose. Waarden kunnen per versie verschillen                                                                                              |
| `exception`                                                                  | Technische foutgegevens. De laatste regels laten vaak zien wat er direct misging                                                                          |
| `note:`                                                                      | Hoeveel tekst is weggelaten om het rapport in één GitHub-issue te laten passen                                                                            |

<a id="installation-results"></a>

### Installatieresultaten

Zoek hieronder de waarde van `receipt.result_code` op. Bij een update of een nieuwe poging kan er in plaats daarvan een melding in `reason` staan.

| Resultaat                                     | Betekenis                                                                  |
| --------------------------------------------- | -------------------------------------------------------------------------- |
| `authorization_failed`                        | Home Assistant heeft geen toestemming gekregen om met het paneel te werken |
| `preflight_rejected`                          | Controles vóór de installatie mislukt                                      |
| `artifact_rejected`                           | Appbestand niet geaccepteerd                                               |
| `transport_failed`                            | Communicatie met het paneel mislukt                                        |
| `install_failed`                              | Installatiestap mislukt                                                    |
| `launch_failed`                               | Stap voor het starten van de app mislukt                                   |
| `health_check_failed`                         | Controle na de installatie mislukt                                         |
| `ambiguous_mutation`, `verification_required` | Home Assistant kon de status van het paneel niet bevestigen                |

[Controleer het paneel](/nl/manage/troubleshooting/#the-install-may-have-changed-the-panel) na `ambiguous_mutation` of `verification_required` voordat je het opnieuw probeert. Bij de andere resultaten lees je onder [Reparaties](/nl/home-assistant/repairs/#installer-failure) wat je moet verhelpen en wanneer je het opnieuw kunt proberen.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Vraag een AI-assistent om hulp bij het lezen van het rapport

Kopieer deze prompt en plak je gecontroleerde rapport erachter. Het rapport geeft de huidige status van het paneel niet weer.

```text
Ik heb hulp nodig om een ondersteuningsrapport van Panel Assistant uit Reparaties in Home Assistant te begrijpen. Panel Assistant is een integratie voor Home Assistant die een app op een Android-wandpaneel installeert of bijwerkt. Het rapport is een tekstblok met de exacte veldnamen in puntnotatie en de bijbehorende waarden. Opgeslagen gebeurtenissen voor installaties, updates of het pauzeren van nieuwe pogingen staan onder events[N], te beginnen bij events[0]. In een compacte kopie wordt alleen de nieuwste gebeurtenis in detail weergegeven, worden eerdere gebeurtenissen samengevat en kunnen gedeelde waarden één keer onder events[*] staan. Het logboek of de traceback van de nieuwste gebeurtenis kan zijn ingekort.

Leg in gewone taal en in chronologische volgorde uit wat er is gebeurd. Benoem de oorzaak van de fout, de installatiestap als receipt.failure_stage aanwezig is en de sterkste aanwijzingen in het rapport. Beschouw receipt.result_subcode als een diagnostisch detail en ga er niet van uit dat het een openbare foutcode is waarop je kunt vertrouwen. Maak onderscheid tussen waargenomen feiten en vermoedens. Stel veilige controles voor die ik in Home Assistant of op het paneel kan uitvoeren. Als de installatiestatus van het paneel onzeker is, stel dan niet voor om opnieuw te installeren, gegevens te wissen of het opnieuw te proberen voordat die status is gecontroleerd. Vertel me welke informatie ontbreekt en wat ik in een GitHub-issue moet opnemen. Herhaal geen privéadressen of identificatiegegevens in je antwoord.

Ondersteuningsrapport:
```
