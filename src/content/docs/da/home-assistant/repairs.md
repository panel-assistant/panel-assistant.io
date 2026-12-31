---
title: 'Reparationer'
description: 'Sådan håndterer du hver enkelt reparation for Panel Assistant i Home Assistant.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Åbn **Indstillinger → System → Reparationer** i Home Assistant, og vælg meddelelsen fra Panel Assistant. **Læs mere** åbner det relevante afsnit nedenfor. Hvis der ikke er et, skal du følge vejledningen i reparationen.

Hvis ingen af reparationerne forklarer problemet, kan du se [Fejlfinding](/da/manage/troubleshooting/).

<a id="remove-panel-assistant-from-panel"></a>

## Fjern Panel Assistant fra &lt;panel&gt;

Der ændres ikke noget på panelet, før du bekræfter.

- **Sådan beholder du appen:** Vælg **Behold Panel Assistant**.
- **Sådan fjerner du appen:** Vælg **Fjern Panel Assistant**, læs [hvad der sker ved fjernelse, og hvordan du geninstallerer appen](/da/manage/removal-risks/), og vælg derefter **Indsend**.

Når fjernelsen lykkes, slettes panelet også fra Home Assistant. Hvis reparationen beder dig om at give Home Assistant adgang på panelet, skal du gøre det og derefter bekræfte fjernelsen igen.

<a id="panel-app-too-old"></a>

## Panelappen er for gammel

Åbn **Indstillinger → System → Opdateringer** i Home Assistant, installer appopdateringen til dette panel, og vent på, at panelet opretter forbindelse igen. Hvis der ikke tilbydes en opdatering, skal du følge [vejledningen til et panel, der ikke kan opdateres](/da/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Prøv ikke at gætte dig frem ved at installere en ældre version.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## Panelet kører stadig den gamle app

Panel Assistant 1.0 og nyere kan ikke automatisk overføre den gamle ha-paneld-app. Når du erstatter den, bliver panelet en ny enhed i Home Assistant med en ny historik.

1. Åbn **Installer** i den gamle apps webgrænseflade, og vælg **Eksportér indstillinger**. I versioner før 0.9.5 skal du i stedet vælge **Eksportér pakke** under **Konfigurer**.

   Gem filen, før du fjerner appen. Adgangskoder og tokens udelades som standard, så notér dem, du får brug for igen.

2. Læs [hvilke konsekvenser fjernelsen kan få for panelet](/da/manage/removal-risks/), før du ændrer startskærmen. Lad ADB via netværk være aktiveret på port **5555**, så Panel Assistant kan installere den nye app.

   Genstart ikke panelet i tidsrummet mellem fjernelsen af den gamle app og installationen af den nye. Fra nogle startskærme kan du ikke åbne Android-indstillingerne. Det gælder blandt andet Shelly Wall Displays og Sonoff NSPanel Pro-paneler med firmwareversioner under 4.0.0.

   Du skal bruge Android-indstillingerne, hvis panelet ikke er i Panel Assistant, eller hvis den gamle app er ældre end 0.9.8. Kontrollér nu, at du kan [åbne Android-indstillingerne fra den gamle app](/da/manage/removal-risks/#opening-android-settings-from-ha-paneld). Hvis du ikke kan det, skal du stoppe her og fortsætte med at bruge den gamle app.

   Hvis du har brugt den gamle app til at begrænse aktiviteten i producentens apps, skal du åbne siden **Installer** i den gamle app og vælge **Gendan startskærmen**. I versioner før 0.9.8 skal du i stedet vælge **Aktivér igen** ud for hver app under **Producentens pakker** (på siden **Konfigurer** i versioner før 0.9.5).

3. Fjern den gamle app. Hvis panelet er i Panel Assistant og kører version 0.9.8 eller nyere af den gamle app, skal du åbne panelets menu **Konfigurer** i Home Assistant.

   Vælg **Fjern fra dette panel**, og vælg **Indsend**. Det afinstallerer den gamle app og sletter panelet fra Home Assistant.

   I andre tilfælde, eller hvis fjernelsen stopper med en fejl, du ikke kan afhjælpe, skal du åbne Android-indstillingerne fra den gamle app. Under Apps skal du først vælge en anden startskærmsapp som standard. Åbn derefter ha-paneld, og vælg **Afinstaller**.

   Hvis du ikke kan åbne Android-indstillingerne, eller der ikke er en anden startskærmsapp at vælge, må du ikke afinstallere appen. Fortsæt med at bruge den gamle app. Nulstil ikke panelet.

4. Fjern panelets post i Panel Assistant, hvis den stadig findes. [Tilføj derefter panelet](/da/install/installing-ha-paneld/) med den aktuelle version af Panel Assistant. Når du bliver bedt om at vælge en version, skal du vælge den nyeste 1.0-version. Appversion 1.1.0-rc2 og nyere kan ikke importere den gamle apps indstillinger.

   Fuldfør opsætningen på den side til panelopsætning, som linket fører til. Vend derefter tilbage til Home Assistant, og vælg **Indsend**.

5. Åbn **Installer** i den nye apps webgrænseflade, vælg **Importér indstillinger…**, og vælg den eksporterede fil. Gennemgå ændringerne, før du anvender dem.

   MQTT-indstillingerne overføres ikke. Den gamle apps standardindstillinger kan erstatte de nye, så kontrollér stemmeassistenten og entitetsfilteret under **Konfigurer**.

6. Åbn **Konfigurer → Forbindelse til Home Assistant**, og vælg **Genopret forbindelse** ud for **Browserlogin**. Importen kan slette en del af loginoplysningerne.

   Kontrollér, at dashboardet indlæses, og at panelet opretter forbindelse i Home Assistant. Opdater derefter de automatiseringer, der bruger de gamle entiteter.

<a id="panel-permissions"></a>

## Panelets tilladelser

Nogle af panelets funktioner virker først, når Android har givet de nødvendige tilladelser. Dashboardet virker stadig.

1. Åbn Android-indstillinger → Apps → Panel Assistant på panelet. Giv de af følgende tilladelser, der vises på listen: kamera, mikrofon og notifikationer.
2. Under Særlig appadgang skal du give tilladelserne Rediger systemindstillinger og Vis oven på andre apps.
3. Aktivér Panel Assistant under Hjælpefunktioner.
4. Vend tilbage til reparationen, og vælg **Indsend**.

Der kræves adgang til kameraet, mens det er tændt. Der kræves adgang til mikrofonen, mens kameraet eller stemmefunktionen er slået til.

<a id="finish-setting-up"></a>

## Fuldfør opsætningen

1. Sørg for, at panelet er tændt og har forbindelse. Fuldfør om nødvendigt panelets opsætningsguide.
2. Vent, til eventuelle installationer eller opdateringer på panelet er færdige.
3. Åbn reparationen, vælg **Fuldfør opsætningen nu**, hvis muligheden vises, og vælg **Indsend**.
4. Godkend Home Assistant på panelet, hvis du bliver bedt om det. Hvis Android beder om adgang som enhedsadministrator, skal du bekræfte, så appen kan låse skærmen.

Hvis det stadig mislykkes, skal du afhjælpe problemet under **Hvad kontrollen viste** i reparationen og derefter prøve igen.

Hvis du vil lade panelet være, som det er, skal du vælge **Spørg ikke igen**, hvis muligheden vises. Næste gang du starter en installation eller opdatering på panelet, køres dette trin i opsætningen igen.

<a id="panel-proximity-setup"></a>

## Opsætning af panelets nærhedssensor

Panelet kan først vækkes med et vink, når nærhedssensoren er konfigureret. Paneler, der understøtter vækning ved berøring, kan stadig vækkes på den måde.

1. Åbn siden **Konfigurer** for dette panel, gå til **Tilstedeværelse og vækning**, og vælg **Konfigurer nærhedssensor på panelet**.
2. Stil dig ved panelet, og følg vejledningen på skærmen.

Hvis du ikke ønsker dette, eller opsætningen ikke kan fuldføres, skal du slå **Væk med et vink** fra eller vælge **Ignorer** i reparationen.

Automatisk dvale kan kræve samme opsætning, når **Tilstedeværelse** er indstillet til **Automatisk**, **Manuel** eller **Hybrid**. Automatisk dvale sættes på pause, indtil sensoren er kalibreret. På nogle paneler kan **Automatisk** og **Hybrid** lære af dine berøringer.

<a id="dashboard-unfiltered"></a>

## Dashboard uden filtrering

Panelet indlæser alle entiteter i Home Assistant i stedet for kun dem, som panelets dashboard bruger.

1. Åbn dette panel i sidepanelet i Panel Assistant, og vælg derefter **Entiteter** for at se, hvad panelet venter på.
2. Tag her stilling til de markerede regler, der kræver en beslutning.
3. Hvis Home Assistant afviste loginforsøget, skal du logge ind igen under **Konfigurer**.
4. Hvis Panel Assistant tilbyder en nyere browsermotor til panelet, skal du installere den.

Panelet vender derefter tilbage til det filtrerede dashboard, og reparationen forsvinder automatisk.

<a id="voice-microphone-silent"></a>

## Stemmeassistentens mikrofon registrerer kun stilhed eller baggrundsstøj

Panelet lytter ikke efter et aktiveringsord, fordi mikrofonkontrollen kun optog stilhed eller konstant baggrundsstøj.

1. Åbn dette panel i sidepanelet i Panel Assistant, og vælg derefter **Konfigurer → Stemmeassistent**.
2. Slå stemmeassistenten fra og til igen for at køre en ny kontrol.
3. Hvis kontrollen stadig mislykkes, skal du ændre **Lydkilde**, som er en avanceret indstilling på det samme kort.

Reparationen forsvinder, når kontrollen lykkes. Den forsvinder også, hvis du slår stemmefunktionen fra.

<a id="voice-microphone-no-audio"></a>

## Ingen lyd fra stemmeassistentens mikrofon

Panelet lytter ikke efter et aktiveringsord, fordi mikrofonkontrollen ikke modtog lyd. Følg trinnene i [Stemmeassistentens mikrofon registrerer kun stilhed eller baggrundsstøj](#voice-microphone-silent).

<a id="voice-microphone-no-audio-detail"></a>

## Detaljer om manglende lyd fra stemmeassistentens mikrofon

Mikrofonkontrollen modtog ingen lyd, og reparationen viser den fejl, som panelet rapporterede. Følg trinnene i [Stemmeassistentens mikrofon registrerer kun stilhed eller baggrundsstøj](#voice-microphone-silent).

<a id="wake-word-kept"></a>

## Aktiveringsordet er bevaret

Dette panel har sin egen model med samme id for aktiveringsordet og bruger derfor ikke den delte model. Hvis det var din hensigt, skal du ikke ændre noget.

Hvis du vil bruge den delte model, skal du åbne panelet i Panel Assistant og vælge **Konfigurér** og derefter **Aktiveringsord**. I 1.1 skal du først få vist de avancerede indstillinger på kortet **Stemme**.

Importér her det .json-manifest og den .tflite-fil, der hører til den delte model. Det erstatter den delte kopi og kan opdatere andre paneler.

Hvis panelet i stedet viser **Skift i Alle paneler**, skal du følge [vejledningen til at erstatte et delt aktiveringsord](/da/manage/custom-wake-words/#replacing-a-shared-wake-word). Du skal bruge begge filer og et nyt navn til dem. Hvis du ikke har filerne, skal du lade alt være, som det er.

<a id="wake-word-refused"></a>

## Aktiveringsord afvist

Dette panel afviste det delte aktiveringsord. Panelets øvrige aktiveringsord virker stadig.

1. Brug den årsag, der er angivet i reparationen, til at rette microWakeWord-modellen eller træne den på ny.
2. Åbn dette panel i Panel Assistant, og vælg **Konfigurer** og derefter **Aktiveringsord**.
3. I 1.1 skal du først få vist de avancerede indstillinger på kortet **Stemme**. Importér det tilhørende .json-manifest og den tilhørende .tflite-fil. Det erstatter den delte kopi og kan opdatere andre paneler.
4. Vælg aktiveringsordet, hvis du vil have panelet til at lytte efter det.

Hvis panelet i stedet viser **Skift i Alle paneler**, skal du følge [vejledningen til at erstatte et delt aktiveringsord](/da/manage/custom-wake-words/#replacing-a-shared-wake-word) med de rettede filer. Behold det gamle aktiveringsord, indtil det nye virker. Hvis du fjerner det gamle aktiveringsord, fjernes det fra alle paneler.

<a id="volume-number-removed"></a>

## Numerisk entitet for lydstyrke fjernet

Panelets medieafspiller styrer nu lydstyrken, og den separate numeriske entitet for lydstyrke er fjernet.

1. Åbn Automatiseringer eller Scripts, og find dem, der er angivet i reparationen.
2. Erstat number.set_value-handlinger for den fjernede numeriske entitet med media_player.volume_set for panelets medieafspiller.
3. Indstil volume_level til en værdi mellem 0 og 1, f.eks. 0.5 for 50 %.
4. Opdater eventuelle andre henvisninger til den gamle numeriske entitet, gem ændringerne, og kontrollér, at hver henvisning virker. Ignorer derefter reparationen.

<a id="restart-required"></a>

## Genstart påkrævet

Home Assistant kører stadig den tidligere version af Panel Assistant. Åbn reparationen, og vælg **Indsend**, når du er klar til at genstarte Home Assistant.

<a id="panel-user-mismatch"></a>

## Panelbrugeren stemmer ikke overens med den forventede bruger

En bruger, der er logget ind i Home Assistant, har anmodet om at oprette forbindelse som dette panel. Vælg kun **Indsend**, hvis du har konfigureret den bruger, der er angivet i reparationen, til dette panel. Hvis du ikke forventede anmodningen, skal du lukke dialogboksen og ignorere reparationen.

Hvis panelet allerede har en anden konto, accepteres den konto ikke længere, når du bekræfter.

<a id="no-update-route"></a>

## Ingen mulighed for opdatering

Følg [vejledningen til et panel, der ikke kan opdateres](/da/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Du må kun gendanne adgangen til fejlfinding eller genoprette forbindelsen via USB, når vejledningen beder dig om det.

Panelet fungerer fortsat med den nuværende appversion.

<a id="merged-panel-identity"></a>

## Sammenlagt panelidentitet

Flere paneler angiver samme identitet, så Home Assistant kan ikke skelne dem fra hinanden.

1. Opdater appen på alle berørte paneler, så hvert panel angiver sin egen identitet.
2. Slet den sammenlagte enhed i Home Assistant. Det sletter også enhedens betjeningselementer, sensorer, lagerhistorik og aktiveringsoptagelser, men ikke panelets app eller dens indstillinger.
3. Tilføj panelerne igen ét ad gangen.
4. Gennemgå eventuelle entiteter, der blev deaktiveret af en tidligere version. De gendannes ikke automatisk.

<a id="installer-failure"></a>

## Fejl i installationsprogrammet

Åbn reparationens [supportrapport](/da/home-assistant/support-report/#copy-the-report-instead), ret det problem, der er angivet i rapporten, og vælg derefter **Prøv igen**.

Start ikke en ny automatisk installation, og undlad at afinstallere eller nulstille, før du ved, hvad der er installeret. Se [gendannelse efter installationsfejl](/da/manage/troubleshooting/#a-network-install-stopped-partway).

**Ryd fejl** sletter rapporten og ændrer ikke noget på panelet.

<a id="installer-failure-authorization-failed"></a>

## Fejl i installationsprogrammet: godkendelse mislykkedes

Installationen stoppede, før noget på panelet blev ændret. Tilføj panelet igen med samme adresse, og godkend Home Assistant på panelet, hvis du bliver bedt om det. Hvis det mislykkes, skal du sende en [supportrapport](/da/home-assistant/support-report/).

<a id="installer-failure-preflight-rejected"></a>

## Fejl i installationsprogrammet: indledende kontrol ikke bestået

Appen blev ikke installeret, fordi panelet ikke bestod en kontrol. Løs det problem, der er angivet i [supportrapporten](/da/home-assistant/support-report/#copy-the-report-instead). Kontrollér, at du stadig vil bruge det valgte panel og den valgte version, og vælg derefter **Prøv igen**.

<a id="installer-failure-artifact-rejected"></a>

## Fejl i installationsprogrammet: installationspakke afvist

Appen blev ikke installeret, fordi versionen ikke kunne verificeres eller klargøres. Løs det problem, der er angivet i [supportrapporten](/da/home-assistant/support-report/#copy-the-report-instead), og prøv derefter igen via reparationen.

<a id="installer-failure-transport-failed"></a>

## Fejl i installationsprogrammet: overførsel mislykkedes

Home Assistant kunne ikke fuldføre overførslen eller installationen af appen. Genopret forbindelsen til panelet, og vælg derefter **Prøv igen**. Panel Assistant kontrollerer panelet, før processen fortsætter.

<a id="installer-failure-install-failed"></a>

## Fejl i installationsprogrammet: installation mislykkedes

Android afviste installationen. Ret den Android-fejl, der er angivet i [supportrapporten](/da/home-assistant/support-report/#copy-the-report-instead), og vælg derefter **Prøv igen**.

<a id="installer-failure-launch-failed"></a>

## Fejl i installationsprogrammet: start af appen mislykkedes

Appen er installeret, men startede ikke. Åbn Panel Assistant fra panelets appliste, og vælg derefter **Prøv igen**. Hvis appen ikke kan åbnes, skal du læse [supportrapporten](/da/home-assistant/support-report/#copy-the-report-instead).

<a id="installer-failure-health-check-failed"></a>

## Fejl i installationsprogrammet: tilstandskontrol mislykkedes

Home Assistant fik intet svar fra appen på TCP-port 8888.

1. Kontrollér, at panelet er tændt og forbundet til sit sædvanlige netværk, og åbn derefter Panel Assistant på panelet.
2. Kontrollér i routeren, at panelets adresse er den samme som den, du indtastede i Home Assistant.
3. Hvis den er det, skal du i din firewall eller dine netværksregler give Home Assistant adgang til panelet på TCP-port 8888.
4. Tilføj panelet igen med dets nuværende adresse.
5. Hvis reparationen stadig vises bagefter, skal du vælge **Ryd fejl**.

<a id="installer-failure-ambiguous-mutation"></a>

## Fejl i installationsprogrammet: uvist, om panelet blev ændret

Panel Assistant kan ikke afgøre, om det mislykkede forsøg ændrede panelet. Du må ikke afinstallere appen, rydde appdata eller nulstille panelet for at fjerne meddelelsen.

Læs reparationens [supportrapport](/da/home-assistant/support-report/#copy-the-report-instead).

Hvis Panel Assistant findes på panelet og kan åbnes, skal du vælge **Prøv igen**. Ellers skal du [bede om hjælp](/da/manage/troubleshooting/#the-install-may-have-changed-the-panel), før du prøver igen.

<a id="installer-failure-verification-required"></a>

## Fejl i installationsprogrammet: kontrol påkrævet

Panel Assistant skal kontrollere panelet, før den installerer noget andet.

Du må ikke afinstallere appen, rydde appdata eller nulstille panelet for at fjerne meddelelsen. Læs [supportrapporten](/da/home-assistant/support-report/#copy-the-report-instead).

Hvis Panel Assistant findes på panelet og kan åbnes, skal du vælge **Prøv igen**. Ellers skal du [bede om hjælp](/da/manage/troubleshooting/#the-install-may-have-changed-the-panel), før du prøver igen.

<a id="installer-failure-update"></a>

## Fejl i installationsprogrammet: opdatering

Home Assistant kunne ikke bekræfte, at opdateringen blev fuldført. Appen er muligvis allerede opdateret, mens dens browsermotor (WebView) endnu ikke er det. Du må ikke afinstallere appen eller nulstille panelet, så længe du er i tvivl.

1. Hvis du kan vælge **Tillad opdateringer** i reparationen, skal du vælge det for at godkende Home Assistant på panelet.
2. Læs [supportrapporten](/da/home-assistant/support-report/#copy-the-report-instead), og løs det forbindelses- eller installationsproblem, der er angivet i den.
3. Vælg **Prøv igen**. Hvis kun browsermotoren mangler at blive opdateret, og appversionen er bekræftet, geninstalleres appen ikke.

Hvis browsermotoren ikke kan opdateres, kan du se [vejledningen til WebView](/da/hardware/guides/update-the-webview/).

<a id="installer-failure-retry-hold"></a>

## Fejl i installationsprogrammet: nyt forsøg sat på pause

En sikkerhedskontrol eller en uventet fejl satte det nye forsøg på pause. Du må ikke geninstallere, afinstallere eller nulstille, så længe du er i tvivl om, hvad der er installeret.

Ret det problem, der er angivet som årsag i [supportrapporten](/da/home-assistant/support-report/#copy-the-report-instead). Kontrollér, at du stadig vil bruge det valgte panel og den valgte version, og vælg derefter **Prøv igen**.

<a id="panel-address-unreachable"></a>

## Der kan ikke oprettes forbindelse til panelets adresse

Home Assistant kan stadig styre panelet, men panelets gemte adresse svarer ikke længere. Slut panelet til dit netværk igen, eller [tilføj det samme panel igen](/da/install/installing-ha-paneld/) på dets nuværende adresse. Godkend ikke et andet panel på den adresse.

<a id="panel-address-unverified"></a>

## Panelets adresse er ikke bekræftet

Home Assistant kan stadig styre panelet, men kunne ikke bekræfte panelets adresse. Slut panelet til dit netværk igen, eller [tilføj det samme panel igen](/da/install/installing-ha-paneld/) på dets nuværende adresse. Godkend ikke et andet panel på den adresse.

<a id="panel-identity-mismatch"></a>

## Panelets identitet stemmer ikke overens

Et andet panel eller en anden installation svarer muligvis på dette panels adresse. Derfor afvises statusoplysninger og styring af panelet.

Kontrollér panelet og dets adresse. Hvis panelet har skiftet adresse, skal du tilføje det igen på dets nuværende adresse. Godkend aldrig en anden identitet, blot fordi den bruger den gamle adresse.

<a id="panel-link-shared"></a>

## Delt panelforbindelse

Panel Assistant kan ikke afgøre, hvilken eksisterende post et geninstalleret panel hører til. Behold posterne for de paneler, du stadig bruger. Fjern kun ubrugte poster, eller tilføj det geninstallerede panel separat.

<a id="panel-identity-confirmation"></a>

## Bekræftelse af panelets identitet

Panel Assistant kunne ikke knytte paneler med nye identiteter til deres eksisterende opsætninger. Kontrollér navn og adresse for hvert panel på listen. Vælg kun **Indsend**, hvis alle paneler på listen hører til deres eksisterende opsætninger.

<a id="installer-failure-adb-authorization"></a>

## Fejl i installationsprogrammet: ADB-godkendelse

1. Vælg **Tillad opdateringer** i reparationen, og vælg **Indsend**.
2. Markér **Tillad altid fra denne computer** på det angivne panel, og tryk på **Tillad**.
3. Gå tilbage til reparationen, og vælg **Prøv igen**.

<a id="adb-update-authorization"></a>

## Godkendelse af opdateringer via ADB

Home Assistant kan ikke opdatere dette panel, før panelet giver tilladelse til det. Åbn reparationen, og vælg **Indsend**. Markér **Tillad altid fra denne computer** på det angivne panel, og tryk på **Tillad**.

<a id="home-assistant-certificate"></a>

## Home Assistant-certifikat

Panelet er logget ind, men kan ikke bekræfte certifikatet på sin Home Assistant-adresse. Gendannelse af certifikatet kræver Panel Assistant 1.1 og en panelapp, der understøtter funktionen.

1. Hvis reparationen angiver, at gendannelsen er i gang, skal du give panelet tid til at oprette forbindelse igen.
2. Ellers skal du kontrollere, at adressen på panelet peger på din Home Assistant.
3. Kontrollér, at certifikatet stadig er gyldigt og dækker den pågældende adresse.
4. Hvis en omvendt proxy præsenterer certifikatet, skal du give proxyen et certifikat, som panelet allerede har tillid til. Du kan også bruge en Home Assistant-adresse med et certifikat, som panelet har tillid til.

Efter fem minutter uden forbindelse kan nogle paneler genåbne den administrerede ADB-adgang via netværket for at gendanne certifikatet. De lukker adgangen igen, når de får forbindelse.

<a id="local-https-for-new-panels"></a>

### Lokal HTTPS til nye paneler

Hvis Home Assistant bruger ukrypteret HTTP, kan du tilføje en separat HTTPS-adresse til nye paneler. Det kræver Panel Assistant 1.1.0-rc2 eller nyere og en panelapp, der understøtter funktionen.

1. Åbn **Indstillinger → Enheder og tjenester → Panel Assistant** i Home Assistant, og vælg **Konfigurér** på et vilkårligt panel.
2. Vælg **Lokal HTTPS**, slå **Aktivér lokal HTTPS for nye paneler** til, og vælg **Indsend**.

Adressen bruger TCP-port 8124 på den private adresse, som Home Assistant har registreret. Din nuværende HTTP-port, eksisterende klienter og konfigurerede paneler forbliver uændrede.

Fuldfør login på et nyt panel, så det kan bruge adressen og certifikatet.

<a id="panel-storage-low"></a>

## Lidt ledig lagerplads på panelet

Panelet virker stadig, men der er muligvis ikke plads til næste appopdatering.

1. Genstart panelet, og lås det op, hvis du bliver bedt om det.
2. Hvis reparationen stadig vises efter ti minutter, skal du fjerne ubrugte apps i panelets Android-indstillinger.

Behold Panel Assistant og appens data på panelet. Sletter du appens data, forsvinder appens indstillinger og parring.

<a id="another-home-assistant"></a>

## En anden Home Assistant

Dette panel er konfigureret til en anden Home Assistant. Hvis du tilføjer det her, ændres hverken den server eller den konto, der er gemt på panelet.

Hvis panelet hører til på den anden server, skal du lade indstillingerne være og ignorere denne reparation. Sådan tilslutter du det her i stedet:

1. Åbn **Konfigurér** på panelets egen skærm og derefter **Forbindelse til Home Assistant**.
2. Indtast adressen på denne Home Assistant, og gem.
3. Opret forbindelse igen, og log ind med den konto, du vil have panelet til at bruge.

<a id="entity-filter-not-converged"></a>

## Entitetsfilteret er ikke synkroniseret

Der er gået mindst 30 minutter, uden at panelet har accepteret den samme opdatering af entitetsfilteret. Panelets dashboard bruger fortsat det tidligere sæt entiteter. Denne reparation er tilgængelig fra Panel Assistant 1.1.

Hvis noget på betjeningspanelet mangler eller er forældet, skal du genstarte panelet. Lås det op, hvis du bliver bedt om det. Reparationen forsvinder, når panelet accepterer opdateringen.

<a id="entity-filter-analysis-unavailable"></a>

## Analyse af entitetsfilteret er ikke tilgængelig

Panel Assistant kunne ikke læse eller analysere et dashboard. Kontrollér, at dashboardet kan åbnes i Home Assistant. Hvis status ikke ændrer sig, skal du se efter fejl fra Panel Assistant under **Indstillinger → System → Logfiler**.

Denne status er tilgængelig fra Panel Assistant 1.1.

<a id="panel-storage-writes"></a>

## Skrivninger til panelets lager

Panelet fungerer stadig. På det seneste har panelet skrevet så meget til lageret, at lageret kan blive slidt op før tid. Reparationen viser, hvor meget panelet skriver om dagen, og hvilken grænse der gælder for dette panel.

1. Installér eventuelle appopdateringer, som Home Assistant tilbyder til dette panel. Nyere versioner af appen skriver færre data.
2. Fjern apps, du ikke bruger, i panelets Android-indstillinger. Behold Panel Assistant og appens data på panelet.
3. Hvis reparationen stadig vises en uge senere, skal du åbne den, vælge **Spørg udvikleren**, lade **Automatisk** være valgt og vælge **Indsend**.

En enkelt dag med høj aktivitet, f.eks. i forbindelse med en appopdatering, udløser normalt ikke denne reparation. Det kræver et højt gennemsnit over tre til syv dage. Reparationen forsvinder af sig selv, når gennemsnittet falder. Det kan tage flere dage.

Hvis du hurtigere vil se, om en ændring har hjulpet, skal du tjekke **Skrevet til lageret pr. dag** på panelets enhedsside. Værdien dækker det seneste døgn.

Denne reparation er tilgængelig fra Panel Assistant 1.1.

<a id="home-screen-kept"></a>

## Startskærmen er bevaret

Android på dette panel beholder sin egen startapp som startskærm. Panel Assistant kører stadig, og opsætningen er fuldført. Vælg **Ignorér**.

<a id="root-access-lost"></a>

## Root-adgang mistet

Genstart panelet for at få root-adgang igen. Home Assistant kan genstarte panelet fra reparationen, hvis panelet ikke har en skærmlås. Ellers skal du genstarte det manuelt og låse det op.
