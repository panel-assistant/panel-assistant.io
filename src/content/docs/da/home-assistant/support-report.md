---
title: Sådan læser du en supportrapport
description: Forstå en rapport om en mislykket installation eller opdatering af Panel Assistant, og del den, når du beder om hjælp.
---

Når en netværksinstallation eller en opdatering af panelappen mislykkes, skal du åbne den relevante post under **Indstillinger → System → Reparationer** (<span lang="en">**Settings → System → Repairs**</span>) i Home Assistant og vælge **Supportrapport** (<span lang="en">**Support report**</span>). Rapporten er en tekstblok med de nøjagtige feltnavne og værdier, som du kan kopiere. Den starter med `panel_assistant.version` og `panel_assistant.build` efterfulgt af `home_assistant.version` og reparationens id i `repair.issue_id`. Gemte hændelser vises under `events[N]`, hvor `N` starter ved 0. I Panel Assistant 1.0.7 viser integrationen og panelappen de engelske betegnelser i parentes. De danske betegnelser vises i forhåndsversion 1.1, når dansk er valgt.

Fra Panel Assistant 1.0.7 vises rapporten i et tekstfelt. Klik i feltet, vælg **Markér alt** og derefter **Kopiér**. Kopien viser den nyeste hændelse i detaljer og opsummerer tidligere hændelser med tidspunkt, type og årsag, hvis de oplysninger er tilgængelige. En opsummering kan også vise målversionen og den sidste linje i undtagelsens stacktrace, hvis den afviger fra den tilsvarende linje i den nyeste hændelse. Fælles værdier kan vises én gang under `events[*]`, og `events.count` angiver antallet af hændelser. Hvis kopien stadig er for lang til én GitHub-sag, kan de ældste panelloglinjer for den nyeste hændelse blive fjernet, og om nødvendigt også begyndelsen af dens stacktrace. En linje, der starter med `note:`, angiver, hvor meget der blev fjernet.

<a id="send-it-to-the-developer"></a>

## Send rapporten til udvikleren

I samme reparation kan du også vælge **Send til udvikleren**. Det sender hele rapporten med alle felter for hver hændelse via en privat kanal, hvor kun udvikleren af Panel Assistant kan læse den. Du får en reference, f.eks. `PA-482913`. Angiv referencen i stedet for rapporten i en [ny sag](https://panel-assistant.io/go/report-issue) eller på Discord. Skriv også, hvad du gjorde, og hvad der skete på panelet. Det er frivilligt at sende rapporten. Udvikleren skal have referencen for at kunne finde den.

Fra Panel Assistant 1.0.7 har nogle reparationer for andre fejl end installations- og opdateringsfejl også valgmuligheden **Send til udvikleren** (<span lang="en">**Send to the developer**</span>). Hvis valgmuligheden mangler, eller hvis ingen reparation beskriver problemet, skal du åbne Panel Assistant under **Indstillinger → Enheder & tjenester** i Home Assistant. Vælg **Konfigurér** for panelet og derefter **Send en rapport om dette panel** (<span lang="en">**Send a report about this panel**</span>). Når du bekræfter afsendelsen, medtager Panel Assistant panelets diagnostik og de seneste loglinjer, hvis de kan indsamles.

Fra Panel Assistant 1.0.7 kan du også sende en rapport fra panelets egen statusside. Vælg **Besøg** (<span lang="en">**Visit**</span>) på panelets enhedsside i Home Assistant. Vælg **Send til udvikleren** (<span lang="en">**Send to the developer**</span>) på kortet **Funktioner** (<span lang="en">**Capabilities**</span>), og vælg derefter **Send** (<span lang="en">**Send**</span>). Hvis panelet kan overdrage rapporten til Panel Assistant, sender integrationen den, og panelet behøver ingen egen internetforbindelse. Ellers forsøger panelet at sende rapporten direkte og har derfor brug for internetadgang. Hvis rapporten ikke kan sendes, kan du hente diagnostikken fra samme kort og vedhæfte den i en sag.

Hvis du i Panel Assistant 1.1 vælger **Indsend** i en reparation, og siden forbliver åben med en fejl, kan du på samme side vælge **Prøv igen**, **Send til udvikleren** eller **Supportrapport**.

Hvis en [USB-installation](/da/install/install-over-usb/) mislykkes, skal du i stedet åbne installationsprogrammets supportoplysninger.

Læs en kopieret rapport igennem, før du indsætter den et offentligt sted. Den kan indeholde panelets adresse, enhedsidentifikatorer, versionsoplysninger og en stacktrace for en undtagelse. Fjern oplysninger, som du ikke vil dele i en offentlig sag. Behold så vidt muligt fejlårsagen og oplysningerne omkring den. Det gør det nemmere at forstå, hvad der skete.

Hvis du foretrækker selv at dele rapporten, kan du [oprette en sag for Home Assistant-integrationen](https://panel-assistant.io/go/report-issue) og indsætte kopien i sagens beskrivelse. Skriv, hvad du gjorde, hvad du forventede, og hvad der skete på panelet. Hvis panelet kan nås, kan [den hentede diagnostik](/da/manage/troubleshooting/) give flere oplysninger.

<a id="how-to-read-the-fields"></a>

## Sådan læser du felterne

- `events[N]` viser de gemte hændelser i rækkefølge og starter ved `events[0]`. En nyere hændelse kan beskrive en spærring for et nyt forsøg i stedet for den oprindelige fejl.
- `kind` angiver, om hændelsen stammer fra et installationsforsøg (`install`), et opdateringsforsøg (`update`) eller en spærring for et nyt forsøg (`retry_hold`). `at` angiver det registrerede tidspunkt, hvis feltet er til stede.
- `panel` er panelets visningsnavn eller adresse. `address` er den netværksadresse, Home Assistant brugte. `entry_id` identificerer integrationsposten i Home Assistant. `job_id` identificerer et installationsforsøg.
- `reason` er det gemte resultat eller den gemte fejlmeddelelse. Ved en installation angiver `receipt.result_code` det overordnede resultat, og `receipt.failure_stage` fortæller, hvilket trin der var i gang, da fejlen opstod. Hvis `receipt.result_subcode` er med, giver det flere detaljer til fejlfindingen. Værdien kan ændre sig fra udgivelse til udgivelse.
- `target_version` og `artifact.*` beskriver den udgivelse, der er valgt til en opdatering. `receipt.*` indeholder installationskvitteringen med oplysninger om målet og trinnene. `exception` indeholder en teknisk stacktrace, hvor de sidste linjer ofte viser den umiddelbare fejl.

Installationsresultatet `authorization_failed` betyder, at Home Assistant ikke fik tilladelse til at arbejde med panelet. `preflight_rejected` betyder, at panelet ikke bestod kontrollen før installationen. `artifact_rejected` betyder, at den valgte appfil blev afvist. `transport_failed` betyder, at kommunikationen med panelet mislykkedes. `install_failed` og `launch_failed` angiver fejl under henholdsvis installation og start af appen. `health_check_failed` betyder, at appen ikke bestod kontrollen efter installationen. `ambiguous_mutation` eller `verification_required` betyder, at Home Assistant ikke kunne bekræfte panelets tilstand. Kontrollér panelet, før du prøver igen. Ved en opdatering eller et nyt forsøg kan `reason` i stedet indeholde en beskrivende fejlmeddelelse.

<a id="ask-an-ai-assistant-to-help-read-it"></a>

## Få en AI-assistent til at hjælpe med at læse rapporten

Kopiér teksten nedenfor, og indsæt rapporten efter den, når du har gennemgået rapporten. En assistent kan forklare, hvad rapporten viser, og foreslå kontroller. Panelets nuværende tilstand kræver, at du kontrollerer selve panelet.

```text
Jeg har brug for hjælp til at forstå en supportrapport for Panel Assistant fra Reparationer i Home Assistant. Panel Assistant er en Home Assistant-integration, der installerer eller opdaterer en app på et Android-vægpanel. Rapporten er en tekstblok med de nøjagtige feltnavne med punktnotation og deres værdier. Den starter med panel_assistant.version og panel_assistant.build efterfulgt af home_assistant.version og reparationens id i repair.issue_id. Gemte hændelser om installationer, opdateringer eller spærring for nye forsøg vises under events[N] fra events[0]. I en forkortet kopi angiver events.count antallet af hændelser, og den nyeste hændelse vises i detaljer. Tidligere hændelser opsummeres og kan indeholde målversionen og den sidste linje i undtagelsens stacktrace, hvis den afviger fra den tilsvarende linje i den nyeste hændelse. Fælles værdier kan vises én gang under events[*]. Hvis den forkortede kopi stadig var for lang, kan loggen eller stacktracen for den nyeste hændelse være afkortet.

Forklar i almindeligt sprog og i tidsrækkefølge, hvad der skete. Find årsagen til fejlen, installationstrinnet, hvis receipt.failure_stage er med, og de oplysninger i rapporten, der bedst underbygger konklusionen. Brug receipt.result_subcode som en oplysning til fejlfinding. Det er ingen garanteret offentlig fejlkode. Skeln mellem det, der er observeret, og det, der kun er et gæt. Foreslå sikre kontroller, som jeg kan foretage i Home Assistant eller på panelet. Hvis det er usikkert, hvad der er installeret på panelet, skal du vente med at foreslå geninstallation, sletning af data eller et nyt forsøg, til det er kontrolleret. Fortæl mig, hvilke oplysninger der mangler, og hvad jeg skal medtage i en GitHub-sag. Gengiv ingen private adresser eller identifikatorer i dit svar.

Supportrapport:
```
