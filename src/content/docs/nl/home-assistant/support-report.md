---
title: Een ondersteuningsrapport begrijpen
description: Lees de gegevens over een mislukte installatie of update van Panel Assistant en deel ze wanneer je om hulp vraagt.
sourceCommit: 8fecd1a461bf69f6e831d11b1f9f01993c603b1f
---

Als een installatie via het netwerk of een update van de paneelapp mislukt, open dan het bijbehorende item onder **Instellingen → Systeem → Reparaties** in Home Assistant en kies **Ondersteuningsrapport**. Het rapport bewaart de exacte veldnamen en waarden in een kopieerbaar tekstblok. Het begint met `panel_assistant.version` en `panel_assistant.build`, gevolgd door `home_assistant.version` en de Repair ID in `repair.issue_id`. Opgeslagen gebeurtenissen staan onder `events[N]`, waarbij `N` begint bij 0.

Vanaf Panel Assistant 1.0.7 staat het rapport in een tekstvak. Klik in het tekstvak, kies ‘Alles selecteren’ en vervolgens ‘Kopiëren’. In de kopie staat de nieuwste gebeurtenis in detail. Bij eerdere gebeurtenissen staat een samenvatting met het tijdstip, het type en de reden als die bekend zijn. Een samenvatting kan ook de doelversie bevatten en de laatste regel van de uitzondering als die afwijkt van de laatste regel bij de nieuwste gebeurtenis. Gedeelde waarden kunnen één keer onder `events[*]` staan. `events.count` geeft het aantal gebeurtenissen aan. Is de kopie nog te lang voor één GitHub-issue, dan kunnen bij de nieuwste gebeurtenis eerst de oudste logregels van het paneel wegvallen en zo nodig daarna het begin van de trace. Een regel met `note:` geeft aan hoeveel tekst zo is weggelaten.

## Het rapport naar de ontwikkelaar sturen

Dezelfde reparatiemelding biedt ook de optie **Naar de ontwikkelaar sturen**. Daarmee stuur je het volledige rapport met alle gebeurtenissen en bijbehorende velden via een privékanaal naar de ontwikkelaar van Panel Assistant. Alleen de ontwikkelaar kan het rapport daar lezen. Na het versturen verschijnt een referentie zoals `PA-482913`. Deel in een [nieuw issue](https://panel-assistant.io/go/report-issue) of op Discord alleen die referentie en beschrijf wat je aan het doen was en wat er op het paneel gebeurde. Versturen is optioneel. De referentie is pas bruikbaar als je die aan de ontwikkelaar doorgeeft.

Vanaf Panel Assistant 1.0.7 bieden sommige reparatiemeldingen ook bij andere fouten dan mislukte installaties of updates de optie **Naar de ontwikkelaar sturen**. Als de reparatiemelding geen optie biedt om te versturen of als geen reparatiemelding het probleem beschrijft, open dan Panel Assistant onder **Instellingen → Apparaten en diensten** in Home Assistant. Kies **Configureer** (in sommige Home Assistant-versies **Configureren**) bij het paneel en vervolgens **Rapport over dit paneel versturen**. Als je het versturen bevestigt, voegt Panel Assistant de diagnostiek en recente logregels van het paneel toe als die kunnen worden opgehaald.

Met Panel Assistant 1.0.7 kun je ook een rapport versturen vanaf de statuspagina van het paneel. Kies **Bezoeken** op de apparaatpagina van het paneel in Home Assistant. Klik op de kaart **Mogelijkheden** op **Naar ontwikkelaar sturen** en daarna op **Versturen**. Als het paneel het rapport aan Panel Assistant kan doorgeven, verstuurt de integratie het en heeft het paneel zelf geen internettoegang nodig. Anders probeert het paneel het rapport rechtstreeks te versturen en heeft het daarvoor internettoegang nodig. Lukt het verzenden niet, download dan de diagnostiek via dezelfde kaart en voeg die toe aan een issue.

Als je in Panel Assistant 1.1 bij een reparatie **Verzend** kiest en de pagina open blijft met een foutmelding, kun je op diezelfde pagina **Opnieuw proberen**, **Naar de ontwikkelaar sturen** of **Ondersteuningsrapport** kiezen.

Open bij een mislukte [USB-installatie](/nl/install/install-over-usb/) in plaats daarvan de ondersteuningsdetails van het installatieprogramma.

Lees het gekopieerde rapport voordat je het op een openbare plek plakt. Het kan een paneeladres, apparaatidentificatoren, releasegegevens en een trace van een uitzondering bevatten. Verwijder alles wat je niet in een openbaar issue wilt zetten. Behoud indien mogelijk de reden van de mislukking en de bijbehorende details; die helpen verklaren wat er is gebeurd.

Verstuur je het rapport liever niet, [open dan een issue voor de Home Assistant-integratie](https://panel-assistant.io/go/report-issue) en plak het gekopieerde rapport in de beschrijving van het issue. Voeg toe wat je aan het doen was, wat je verwachtte en wat er op het paneel gebeurde. Als het paneel bereikbaar is, kan de [diagnostische download](/nl/manage/troubleshooting/) ervan meer context bieden.

## Zo lees je de velden

- `events[N]` geeft opgeslagen gebeurtenissen in volgorde weer, beginnend bij `events[0]`. Een latere gebeurtenis kan het tegenhouden van een nieuwe poging beschrijven in plaats van de oorspronkelijke mislukking.
- `kind` geeft aan of de gebeurtenis afkomstig is van een poging van het type `install`, `update` of `retry_hold`. `at` is, indien aanwezig, het vastgelegde tijdstip.
- `panel` is de weergavenaam of het adres van het paneel; `address` is het netwerkdoel dat Home Assistant heeft gebruikt. `entry_id` identificeert het integratie-item in Home Assistant. `job_id` identificeert een installatiepoging.
- `reason` is het opgeslagen resultaat of de opgeslagen foutmelding. Bij een installatie geeft `receipt.result_code` de algemene uitkomst aan en geeft `receipt.failure_stage` aan welke stap actief was toen de installatie mislukte. Een `receipt.result_subcode` maakt, indien aanwezig, de diagnose specifieker; de waarde ervan kan tussen releases veranderen.
- `target_version` en `artifact.*` beschrijven de release die voor een update is geselecteerd. `receipt.*` bevat het installatiebewijs, inclusief details over het doel en de stappen. `exception` is een technische trace; de laatste regels ervan wijzen vaak op de directe fout.

Het installatieresultaat `authorization_failed` betekent dat Home Assistant geen toestemming kon krijgen om met het paneel te werken. `preflight_rejected` betekent dat het paneel niet door de controles voorafgaand aan de installatie is gekomen. `artifact_rejected` betekent dat het geselecteerde appbestand niet is geaccepteerd. `transport_failed` betekent dat de communicatie met het paneel is mislukt. `install_failed` en `launch_failed` duiden respectievelijk de installatiestap en de stap voor het starten van de app aan. `health_check_failed` betekent dat de app niet door de controle na de installatie is gekomen. `ambiguous_mutation` of `verification_required` betekent dat Home Assistant de toestand van het paneel niet met zekerheid kon vaststellen; inspecteer het paneel voordat je een nieuwe poging doet. Bij een update of een nieuwe poging kan in plaats daarvan een beschrijvende foutmelding in `reason` staan.

## Vraag een AI-assistent om te helpen het rapport te lezen

Kopieer deze prompt en plak daarna je gecontroleerde rapport erachter. Een assistent kan het bewijsmateriaal uitleggen en controles voorstellen, maar kan de huidige toestand van het paneel niet uit alleen het rapport afleiden.

```text
I need help understanding a Panel Assistant support report from Home Assistant Repairs. Panel Assistant is a Home Assistant integration that installs or updates an app on an Android wall panel. The report is a text block with exact dotted field names and values. It starts with panel_assistant.version and panel_assistant.build, followed by home_assistant.version and the Repair ID in repair.issue_id. Saved install, update, or retry-hold events appear under events[N], starting at events[0]. In a compact copy, events.count gives the number of events and the newest event is shown in detail. Earlier events are summarized and may include the target version and a final exception line that differs from the newest event's. Shared values can appear once under events[*]. If the compact copy was too long, the newest event's log or traceback may be shortened.

Explain in plain language what happened, in time order. Identify the failure reason, the installation step if receipt.failure_stage is present, and the strongest evidence in the report. Treat receipt.result_subcode as diagnostic detail, not as a guaranteed public error code. Distinguish observed facts from guesses. Suggest safe checks I can make in Home Assistant or on the panel. If the panel's installed state is uncertain, do not suggest reinstalling, clearing data, or retrying until that state is checked. Tell me what information is missing and what to include in a GitHub issue. Do not repeat private addresses or identifiers in your answer.

Support report:
```
