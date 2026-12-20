---
title: Så läser du en supportrapport
description: Så tolkar du en rapport om en misslyckad installation eller uppdatering av Panel Assistant och delar den när du ber om hjälp.
---

När en nätverksinstallation eller en uppdatering av panelappen misslyckas öppnar du den aktuella posten under **Inställningar → System → Lagningar** (<span lang="en">**Settings → System → Repairs**</span>) i Home Assistant och väljer **Supportrapport** (<span lang="en">**Support report**</span>). Rapporten är ett textblock som du kan kopiera och som innehåller exakta fältnamn och värden. Den börjar med `panel_assistant.version` och `panel_assistant.build`, följt av `home_assistant.version` och lagningens ID i `repair.issue_id`. Sparade händelser visas under `events[N]`, där `N` börjar på 0. I Panel Assistant 1.0.7 visar integrationen och panelappen de engelska alternativen inom parentes. De svenska alternativen visas i förhandsversion 1.1 när svenska är valt.

Från och med Panel Assistant 1.0.7 visas rapporten i en textruta. Klicka i den, välj **Markera allt** och sedan **Kopiera**. Kopian visar den senaste händelsen i detalj och sammanfattar tidigare händelser med tid, typ och orsak när uppgifterna finns. En sammanfattning kan också visa målversionen och sista raden i undantagets stackspår om den raden skiljer sig från motsvarande rad i den senaste händelsen. Gemensamma värden kan visas en gång under `events[*]`. `events.count` anger antalet händelser. Om kopian fortfarande är för lång för ett enda GitHub-ärende kan de äldsta raderna ur panelloggen för den senaste händelsen tas bort och vid behov även början av dess stackspår. På en rad som börjar med `note:` står det hur mycket som togs bort.

<a id="send-it-to-the-developer"></a>

## Skicka rapporten till utvecklaren

I samma lagning finns också **Skicka till utvecklaren**. Det skickar hela rapporten, med samtliga fält för varje händelse, via en privat kanal där bara utvecklaren av Panel Assistant kan läsa den. Du får en referens, till exempel `PA-482913`. Ange referensen i stället för rapporten i ett [nytt ärende](https://panel-assistant.io/go/report-issue) eller på Discord. Beskriv också vad du gjorde och vad som hände på panelen. Det är frivilligt att skicka rapporten. För att utvecklaren ska kunna hitta den behöver du uppge referensen.

Från och med Panel Assistant 1.0.7 har vissa lagningar för andra fel än installations- och uppdateringsfel också alternativet **Skicka till utvecklaren** (<span lang="en">**Send to the developer**</span>). Om alternativet saknas eller om ingen lagning beskriver problemet öppnar du Panel Assistant under **Inställningar → Enheter och tjänster** i Home Assistant. Välj **Konfigurera** för panelen och sedan **Skicka en rapport om panelen** (<span lang="en">**Send a report about this panel**</span>). När du bekräftar att rapporten ska skickas bifogar Panel Assistant panelens diagnostik och de senaste loggraderna om de går att samla in.

Med Panel Assistant 1.0.7 kan du också skicka en rapport från panelens egen statussida. Välj **Besök** (<span lang="en">**Visit**</span>) på panelens enhetssida i Home Assistant. Välj **Skicka till utvecklaren** (<span lang="en">**Send to the developer**</span>) på kortet **Funktioner** (<span lang="en">**Capabilities**</span>) och sedan **Skicka** (<span lang="en">**Send**</span>). Om panelen kan lämna över rapporten till Panel Assistant skickar integrationen den, så panelen behöver ingen egen internetanslutning. Annars försöker panelen skicka rapporten direkt och behöver då internetåtkomst. Om rapporten inte går att skicka kan du ladda ned diagnostiken från samma kort och bifoga den i ett ärende.

Om du väljer **Bekräfta** i en lagning i Panel Assistant 1.1 och sidan är kvar med ett felmeddelande kan du välja **Försök igen**, **Skicka till utvecklaren** eller **Supportrapport** på samma sida.

Om en [USB-installation](/sv/install/install-over-usb/) misslyckades öppnar du i stället supportuppgifterna i installationsprogrammet.

Läs igenom en kopierad rapport innan du klistrar in den någonstans offentligt. Den kan innehålla panelens adress, enhetsidentifierare, versionsuppgifter och ett stackspår för undantaget. Ta bort sådant du inte vill dela i ett offentligt ärende. Behåll om möjligt uppgifterna om felets orsak tillsammans med informationen runt dem. De hjälper till att förklara vad som hände.

Om du hellre låter bli att skicka rapporten till utvecklaren kan du [öppna ett ärende för Home Assistant-integrationen](https://panel-assistant.io/go/report-issue) och klistra in den kopierade rapporten i ärendets beskrivning. Skriv vad du gjorde, vad du förväntade dig och vad som hände på panelen. Om panelen går att nå kan [den nedladdade diagnostiken](/sv/manage/troubleshooting/) ge mer information.

<a id="how-to-read-the-fields"></a>

## Så läser du fälten

- `events[N]` visar sparade händelser i ordning, med början vid `events[0]`. En senare händelse kan handla om att ett nytt försök spärrades i stället för att beskriva det ursprungliga felet.
- `kind` anger om händelsen kom från ett installationsförsök (`install`), ett uppdateringsförsök (`update`) eller en spärr mot ett nytt försök (`retry_hold`). `at` anger den registrerade tidpunkten när fältet finns.
- `panel` är panelens visningsnamn eller adress. `address` är nätverksadressen som Home Assistant använde. `entry_id` identifierar integrationsposten i Home Assistant. `job_id` identifierar ett installationsförsök.
- `reason` är det sparade resultatet eller felmeddelandet. Vid installation anger `receipt.result_code` det övergripande resultatet, och `receipt.failure_stage` anger vilket steg som pågick när felet inträffade. Om `receipt.result_subcode` finns ger det mer detaljer för felsökningen. Värdet kan ändras mellan versioner.
- `target_version` och `artifact.*` beskriver den version som valdes för uppdateringen. `receipt.*` innehåller installationskvittot med uppgifter om målet och stegen. `exception` innehåller ett tekniskt stackspår vars sista rader ofta pekar på det omedelbara felet.

Installationsresultatet `authorization_failed` betyder att Home Assistant inte kunde få behörighet att hantera panelen. `preflight_rejected` betyder att panelen inte klarade kontrollerna före installationen. `artifact_rejected` betyder att den valda appfilen inte godtogs. `transport_failed` betyder att kommunikationen med panelen misslyckades. `install_failed` och `launch_failed` anger fel vid installation respektive start av appen. `health_check_failed` betyder att appen inte klarade kontrollen efter installationen. `ambiguous_mutation` eller `verification_required` betyder att Home Assistant inte kunde verifiera panelens tillstånd. Kontrollera panelen innan du försöker igen. Vid en uppdatering eller ett nytt försök kan `reason` i stället innehålla ett beskrivande felmeddelande.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Be en AI-assistent om hjälp att läsa rapporten

Kopiera texten nedan och klistra in den granskade rapporten efter den. En assistent kan förklara vad som framgår av rapporten och föreslå kontroller. Panelens aktuella tillstånd går bara att fastställa genom att kontrollera panelen.

```text
Jag behöver hjälp att förstå en supportrapport för Panel Assistant från Lagningar i Home Assistant. Panel Assistant är en integration för Home Assistant som installerar eller uppdaterar en app på en väggpanel med Android. Rapporten är ett textblock med exakta fältnamn med punktnotation och exakta värden. Den börjar med panel_assistant.version och panel_assistant.build, följt av home_assistant.version och lagningens ID i repair.issue_id. Sparade händelser för installationer, uppdateringar eller spärrade nya försök visas under events[N], med början vid events[0]. I en förkortad kopia anger events.count antalet händelser. Den senaste händelsen visas i detalj. Tidigare händelser sammanfattas och kan ta upp målversionen och den sista raden i undantagets stackspår om den skiljer sig från motsvarande rad i den senaste händelsen. Gemensamma värden kan visas en gång under events[*]. Om den förkortade kopian var för lång kan loggen eller stackspåret för den senaste händelsen ha kortats ned.

Förklara på enkel svenska vad som hände, i tidsordning. Ange orsaken till felet, vilket installationssteg som pågick om receipt.failure_stage finns och vilka uppgifter i rapporten som bäst stöder slutsatsen. Använd receipt.result_subcode som en felsökningsdetalj. Värdet är ingen garanterad offentlig felkod. Håll isär observerade fakta och antaganden. Föreslå säkra kontroller som jag kan göra i Home Assistant eller på panelen. Om det är oklart vad som är installerat på panelen, föreslå ingen ominstallation, rensning av data eller nytt försök förrän det har kontrollerats. Berätta vilka uppgifter som saknas och vad jag bör ta med i ett GitHub-ärende. Återge inga privata adresser eller identifierare i ditt svar.

Supportrapport
```
