---
title: Slik leser du en støtterapport
description: Forstå en rapport om en mislykket installasjon eller oppdatering av Panel Assistant, og del den når du ber om hjelp.
---

Hvis en installasjon over nettverket eller en oppdatering av panelappen mislykkes, åpner du den aktuelle oppføringen under **Innstillinger → System → Reparasjoner** (<span lang="en">**Settings → System → Repairs**</span>) i Home Assistant og velger **Støtterapport** (<span lang="en">**Support report**</span>). Rapporten er en tekstblokk med nøyaktige feltnavn og verdier, som du kan kopiere. Den starter med `panel_assistant.version` og `panel_assistant.build`, etterfulgt av `home_assistant.version` og reparasjonens ID i `repair.issue_id`. Lagrede hendelser vises under `events[N]`, der `N` begynner på 0. I Panel Assistant 1.0.7 viser integrasjonen og panelappen de engelske navnene i parentes. De norske navnene vises i forhåndsversjon 1.1 når norsk bokmål er valgt.

Fra og med Panel Assistant 1.0.7 vises rapporten i et tekstfelt. Klikk i feltet, velg **Merk alt** og deretter **Kopier**. Kopien viser den nyeste hendelsen i detalj og oppsummerer tidligere hendelser med tidspunkt, type og årsak når opplysningene er tilgjengelige. En oppsummering kan også vise målversjonen og den siste linjen i stakksporet for unntaket hvis den avviker fra den tilsvarende linjen i den nyeste hendelsen. Felles verdier kan vises én gang under `events[*]`, og `events.count` viser antall hendelser. Hvis kopien fortsatt er for lang til én GitHub-sak, kan de eldste panellogglinjene for den nyeste hendelsen bli fjernet. Om nødvendig fjernes også begynnelsen av stakksporet. På en linje som begynner med `note:`, står det hvor mye som ble fjernet.

<a id="send-it-to-the-developer"></a>

## Send rapporten til utvikleren

I samme reparasjon kan du også velge **Send til utvikleren**. Da sendes hele rapporten med alle felter for hver hendelse gjennom en privat kanal der bare utvikleren av Panel Assistant kan lese den. Du får en referanse, for eksempel `PA-482913`. Oppgi referansen i stedet for rapporten i en [ny sak](https://panel-assistant.io/go/report-issue) eller på Discord. Ta med hva du gjorde og hva som skjedde på panelet. Det er frivillig å sende rapporten. Utvikleren trenger referansen for å finne den.

Fra og med Panel Assistant 1.0.7 har noen reparasjoner for andre feil enn installasjons- og oppdateringsfeil også valget **Send til utvikleren** (<span lang="en">**Send to the developer**</span>). Hvis reparasjonen ikke har dette valget, eller hvis ingen reparasjon beskriver problemet, åpner du Panel Assistant under **Innstillinger → Enheter og tjenester** i Home Assistant. Velg **Konfigurer** for panelet og deretter **Send en rapport om dette panelet** (<span lang="en">**Send a report about this panel**</span>). Når du bekrefter at rapporten skal sendes, tar Panel Assistant med panelets diagnostikk og de nyeste logglinjene hvis de kan hentes inn.

Fra og med Panel Assistant 1.0.7 kan du også sende en rapport fra panelets egen statusside. Velg **Besøk** (<span lang="en">**Visit**</span>) på panelets enhetsside i Home Assistant. Velg **Send til utvikleren** (<span lang="en">**Send to the developer**</span>) på kortet **Funksjoner** (<span lang="en">**Capabilities**</span>), og velg deretter **Send inn** (<span lang="en">**Send**</span>). Hvis panelet kan overlevere rapporten til Panel Assistant, sender integrasjonen den, og panelet trenger ingen egen internettilgang. Ellers prøver panelet å sende rapporten direkte og trenger internettilgang. Hvis rapporten ikke kan sendes, kan du laste ned diagnostikken fra samme kort og legge den ved i en sak.

Hvis du i Panel Assistant 1.1 velger **Send inn** i en reparasjon og siden blir stående åpen med en feilmelding, kan du velge **Prøv på nytt**, **Send til utvikleren** eller **Støtterapport** på samme side.

Hvis en [installasjon via USB](/nb/install/install-over-usb/) mislykkes, åpner du i stedet støtteopplysningene i installasjonsprogrammet.

Les gjennom en kopiert rapport før du limer den inn et offentlig sted. Den kan inneholde panelets adresse, enhetsidentifikatorer, opplysninger om utgivelsen og et stakkspor for et unntak. Fjern opplysninger du ikke ønsker å dele i en offentlig sak. Behold om mulig årsaken til feilen og opplysningene rundt den. De gjør det lettere å forstå hva som skjedde.

Hvis du heller vil dele rapporten selv, kan du [opprette en sak for Home Assistant-integrasjonen](https://panel-assistant.io/go/report-issue) og lime inn den kopierte rapporten i saksbeskrivelsen. Skriv hva du gjorde, hva du forventet, og hva som skjedde på panelet. Hvis panelet er tilgjengelig, kan [diagnostikken du laster ned](/nb/manage/troubleshooting/) gi mer informasjon.

<a id="how-to-read-the-fields"></a>

## Slik leser du feltene

- `events[N]` viser lagrede hendelser i rekkefølge, med `events[0]` først. En senere hendelse kan beskrive en sperre mot et nytt forsøk i stedet for den opprinnelige feilen.
- `kind` viser om hendelsen kommer fra et installasjonsforsøk (`install`), et oppdateringsforsøk (`update`) eller en sperre mot et nytt forsøk (`retry_hold`). `at` viser det registrerte tidspunktet hvis feltet finnes.
- `panel` er panelets visningsnavn eller adresse. `address` er nettverksadressen Home Assistant brukte. `entry_id` identifiserer integrasjonsoppføringen i Home Assistant. `job_id` identifiserer et installasjonsforsøk.
- `reason` er det lagrede resultatet eller feilmeldingen. Ved en installasjon angir `receipt.result_code` det overordnede resultatet, og `receipt.failure_stage` viser hvilket trinn som pågikk da feilen oppsto. Hvis `receipt.result_subcode` finnes, gir det flere detaljer til feilsøkingen. Verdien kan endres mellom utgivelser.
- `target_version` og `artifact.*` beskriver utgivelsen som ble valgt for en oppdatering. `receipt.*` inneholder installasjonskvitteringen med opplysninger om målet og trinnene. `exception` inneholder et teknisk stakkspor der de siste linjene ofte peker på den umiddelbare feilen.

Installasjonsresultatet `authorization_failed` betyr at Home Assistant ikke fikk tillatelse til å administrere panelet. `preflight_rejected` betyr at panelet ikke besto kontrollene før installasjon. `artifact_rejected` betyr at den valgte appfilen ble avvist. `transport_failed` betyr at kommunikasjonen med panelet mislyktes. `install_failed` og `launch_failed` angir feil ved henholdsvis installasjon og oppstart av appen. `health_check_failed` betyr at appen ikke besto kontrollen etter installasjon. `ambiguous_mutation` eller `verification_required` betyr at Home Assistant ikke kunne verifisere panelets tilstand. Sjekk panelet før du prøver igjen. Ved en oppdatering eller et nytt forsøk kan `reason` i stedet inneholde en beskrivende feilmelding.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Be en KI-assistent om hjelp med rapporten

Kopier teksten nedenfor og lim inn rapporten etter den når du har sett gjennom den. En assistent kan forklare hva rapporten viser og foreslå kontroller. Du må sjekke panelet for å vite hvilken tilstand det er i nå.

```text
Jeg trenger hjelp til å forstå en støtterapport for Panel Assistant fra Reparasjoner i Home Assistant. Panel Assistant er en integrasjon for Home Assistant som installerer eller oppdaterer en app på et Android-veggpanel. Rapporten er en tekstblokk med nøyaktige feltnavn med punktum og tilhørende verdier. Den starter med panel_assistant.version og panel_assistant.build, etterfulgt av home_assistant.version og reparasjonens ID i repair.issue_id. Lagrede hendelser for installasjon, oppdatering eller sperre mot nye forsøk finnes under events[N] fra events[0]. I en forkortet kopi angir events.count antall hendelser, og den nyeste hendelsen vises i detalj. Tidligere hendelser oppsummeres og kan inneholde målversjonen og den siste linjen i stakksporet for unntaket hvis den avviker fra den tilsvarende linjen i den nyeste hendelsen. Felles verdier kan stå én gang under events[*]. Hvis den forkortede kopien fortsatt var for lang, kan loggen eller stakksporet for den nyeste hendelsen være forkortet.

Forklar med enkelt språk hva som skjedde, i tidsrekkefølge. Pek ut årsaken til feilen, installasjonstrinnet hvis receipt.failure_stage finnes, og de opplysningene i rapporten som best underbygger konklusjonen. Bruk receipt.result_subcode som en opplysning til feilsøking. Verdien er ingen garantert offentlig feilkode. Skill mellom observasjoner og antakelser. Foreslå trygge kontroller jeg kan gjøre i Home Assistant eller på panelet. Hvis det er uklart hva som er installert på panelet, må du vente med å foreslå ny installasjon, sletting av data eller et nytt forsøk til dette er kontrollert. Fortell meg hvilke opplysninger som mangler, og hva jeg bør ta med i en GitHub-sak. Ikke gjengi private adresser eller identifikatorer i svaret.

Støtterapport
```
