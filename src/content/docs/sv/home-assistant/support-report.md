---
title: 'Fråga utvecklaren'
description: 'Fråga utvecklaren om ett problem eller en idé och läs vad rapporten innehåller.'
sourceCommit: 936ea5dd73bafb6f8a623b48137a73478c1e73a4
---

Från och med 1.1.0-rc2 kan du använda **Fråga utvecklaren** för att rapportera ett problem, dela en idé eller skicka ett tack direkt till den som utvecklar Panel Assistant. Funktionen finns i sidofältet för Panel Assistant, under Reparationer, i panelens meny **Konfigurera** och på panelens egen sida.

<a id="ask-from-the-sidebar"></a>

## Fråga från sidofältet

1. Öppna **Panel Assistant** i sidofältet i Home Assistant och välj den panel som frågan gäller. Om frågan gäller något annat stannar du kvar på **Alla paneler**.
2. Välj **Fråga utvecklaren**. På en telefon finns alternativet i menyn **⋮**.
3. Skriv ditt meddelande, låt **Automatiskt** vara valt och välj **Skicka**.
4. Anteckna referensen, till exempel `PA-482913`. Ange den på [GitHub](https://panel-assistant.io/go/report-issue) eller [Discord](https://panel-assistant.io/go/discord) om du vill ha svar. Rapporterna skickas anonymt, så utvecklaren behöver referensen för att hitta din rapport.

Meddelandefältet finns bara i sidofältet. Du måste vara administratör i Home Assistant. Alla andra ser en länk till GitHub i stället.

<a id="what-is-in-the-report"></a>

## Vad rapporten innehåller

| Härifrån ställde du frågan      | Det här innehåller rapporten                                                                                           |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| En panel som går att öppna      | Panelens diagnostik: maskinvara, programvaruversioner, aktuell status och de senaste loggraderna om de är tillgängliga |
| En panel som inte går att öppna | Den senaste informationen som Home Assistant hade om panelens anslutning                                               |
| **Alla paneler**                | Versionerna av Panel Assistant och Home Assistant                                                                      |
| En reparation                   | Alla registrerade uppgifter om felet, inklusive samtliga sparade händelser                                             |

<a id="ask-about-a-failed-installation-or-update"></a>

## Fråga om en misslyckad installation eller uppdatering

1. Öppna **Inställningar → System → Reparationer** i Home Assistant och välj den installation eller uppdatering som misslyckades.
2. Välj **Fråga utvecklaren**, låt **Automatiskt** vara valt och välj **Bekräfta**. I versioner före 1.1.0-rc2 väljer du **Skicka till utvecklaren** i stället. I versioner äldre än 1.0.7 ska du [kopiera rapporten](#copy-the-report-instead).
3. Ange referensen i ett [nytt ärende](https://panel-assistant.io/go/report-issue) eller på [Discord](https://panel-assistant.io/go/discord). Beskriv vad du gjorde och vad som hände på panelen.

Om en [USB-installation](/sv/install/install-over-usb/) misslyckades öppnar du i stället installationsprogrammets supportinformation.

<a id="ask-from-configure-or-the-panels-page"></a>

## Ställ en fråga via Konfigurera eller panelens sida

Öppna **Inställningar → Enheter och tjänster** i Home Assistant och välj Panel Assistant. Välj **Konfigurera** för panelens post och sedan **Fråga utvecklaren**. I versioner före 1.1.0-rc2 väljer du i stället **Skicka en rapport om den här panelen**.

På panelens egen sida finns **Fråga utvecklaren** på kortet **Funktioner**. I versioner före 1.1.0-rc2 trycker du på **Skicka till utvecklaren** och sedan på **Skicka**. Om det inte går att skicka väljer du **Manuellt** för att kopiera panelens diagnostik till ett ärende.

<a id="copy-the-report-instead"></a>

## Kopiera rapporten i stället

1. Välj **Fråga utvecklaren**, välj **Manuellt** och sedan **Bekräfta**. I versioner före 1.1.0-rc2 öppnar du i stället reparationen och väljer **Supportrapport**.
2. Kopiera texten. Från och med Panel Assistant 1.0.7 klickar du i textrutan, väljer Markera allt och sedan Kopiera.
3. [Skapa ett ärende](https://panel-assistant.io/go/report-issue) och klistra in rapporten. Beskriv också vad du gjorde och vad som hände.

<a id="how-to-read-the-fields"></a>

## Så tolkar du fälten

| Fält                                                                         | Betydelse                                                                                                         |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `panel_assistant.version`, `panel_assistant.build`, `home_assistant.version` | Programvaruversioner                                                                                              |
| `repair.issue_id`                                                            | Reparations-ID                                                                                                    |
| `events[N]`                                                                  | Sparade händelser i tidsordning. En senare händelse kan avse ett pausat återförsök i stället för det första felet |
| `events[*]`                                                                  | Värden som är gemensamma för flera händelser                                                                      |
| `events.count`                                                               | Antal händelser                                                                                                   |
| `kind`                                                                       | `install`, `update` eller `retry_hold`                                                                            |
| `at`                                                                         | Registrerad tidpunkt, om den finns                                                                                |
| `panel`                                                                      | Panelens namn eller adress                                                                                        |
| `address`                                                                    | Adressen som Home Assistant använde för panelen                                                                   |
| `entry_id`                                                                   | Integrationspost                                                                                                  |
| `job_id`                                                                     | Installationsförsök                                                                                               |
| `reason`                                                                     | Sparat resultat eller felmeddelande                                                                               |
| `target_version`, `artifact.*`                                               | Version som valts för en uppdatering                                                                              |
| `receipt.*`                                                                  | Installationsmål och information om stegen                                                                        |
| `receipt.result_code`                                                        | Övergripande resultat                                                                                             |
| `receipt.failure_stage`                                                      | Steget som pågick när felet inträffade                                                                            |
| `receipt.result_subcode`                                                     | Mer specifik diagnos. Värdena kan ändras mellan versioner                                                         |
| `exception`                                                                  | Teknisk information om felet. De sista raderna visar ofta vad som gick fel just då                                |
| `note:`                                                                      | Hur mycket som togs bort för att rapporten skulle få plats i ett enda GitHub-ärende                               |

<a id="installation-results"></a>

### Installationsresultat

Leta upp ditt värde för `receipt.result_code` nedan. Vid en uppdatering eller ett återförsök kan ett meddelande i stället visas i `reason`.

| Resultat                                      | Betydelse                                                  |
| --------------------------------------------- | ---------------------------------------------------------- |
| `authorization_failed`                        | Home Assistant fick inte behörighet att arbeta med panelen |
| `preflight_rejected`                          | Kontrollerna före installationen misslyckades              |
| `artifact_rejected`                           | Appfilen godkändes inte                                    |
| `transport_failed`                            | Kommunikationen med panelen misslyckades                   |
| `install_failed`                              | Installationssteget misslyckades                           |
| `launch_failed`                               | Steget för att starta appen misslyckades                   |
| `health_check_failed`                         | Kontrollen efter installationen misslyckades               |
| `ambiguous_mutation`, `verification_required` | Home Assistant kunde inte bekräfta panelens tillstånd      |

Efter `ambiguous_mutation` eller `verification_required` ska du [kontrollera panelen](/sv/manage/troubleshooting/#the-install-may-have-changed-the-panel) innan du försöker igen. För övriga resultat anger [Reparationer](/sv/home-assistant/repairs/#installer-failure) vad du behöver åtgärda och när du kan försöka igen.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Be en AI-assistent om hjälp att tolka rapporten

Kopiera den här instruktionen. Granska rapporten och klistra sedan in den efter instruktionen. Rapporten visar inte panelens aktuella tillstånd.

```text
Jag behöver hjälp att förstå en supportrapport för Panel Assistant från Reparationer i Home Assistant. Panel Assistant är en integration för Home Assistant som installerar eller uppdaterar en app på en väggmonterad Android-panel. Rapporten är ett textblock med exakta punktseparerade fältnamn och värden. Sparade händelser för installationer, uppdateringar eller pausade återförsök visas under events[N], med början på events[0]. I en kompakt kopia visas bara den senaste händelsen i detalj, tidigare händelser sammanfattas och gemensamma värden kan visas en enda gång under events[*]. Loggen eller stackspårningen för den senaste händelsen kan vara förkortad.

Förklara med enkla ord och i tidsordning vad som hände. Ange orsaken till felet, vilket installationssteg det gäller om receipt.failure_stage finns med och vad i rapporten som ger starkast stöd för slutsatsen. Behandla receipt.result_subcode som diagnostisk information och utgå inte från att det är en offentlig felkod. Skilj mellan observerade fakta och gissningar. Föreslå säkra kontroller som jag kan göra i Home Assistant eller på panelen. Om det råder osäkerhet om installationens tillstånd på panelen ska du inte föreslå att jag installerar om, rensar data eller försöker igen förrän tillståndet har kontrollerats. Berätta vilken information som saknas och vad jag bör ta med i ett GitHub-ärende. Upprepa inte privata adresser eller identifierare i svaret.

Supportrapport:
```
