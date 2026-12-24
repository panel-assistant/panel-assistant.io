---
title: Reparationer
description: Hvad hver reparation fra Panel Assistant betyder, hvorfor den vises, og hvordan du løser problemet.
---

Åbn **Indstillinger → System → Reparationer** i Home Assistant, og vælg meddelelsen fra Panel Assistant. Det første link åbner den relevante indstilling eller vejledningen til gendannelse. Vælg **Læs mere** for at åbne forklaringen nedenfor. I nogle versioner af Home Assistant hedder knapperne **Lær mere** og **Send** i stedet for **Læs mere** og **Indsend**.

Hvis du i Panel Assistant 1.1 vælger **Indsend** i en reparation, og siden forbliver åben med en fejl, kan du på samme side vælge **Prøv igen**, **Send til udvikleren** eller **Supportrapport**.

Behold den gemte supportrapport, mens du undersøger en mislykket installation eller opdatering. Handlingen **Ryd fejl** (<span lang="en">**Clear error**</span>) sletter rapporten. Den ændrer ikke panelet. I Panel Assistant 1.0.7 hedder valgene <span lang="en">**Support report**</span>, <span lang="en">**Clear error**</span> og <span lang="en">**Try again**</span>. I 1.1-prøveversionen hedder de **Supportrapport**, **Ryd fejl** og **Prøv igen**.

Brug først handlingen **Prøv igen** (<span lang="en">**Try again**</span>) i den eksisterende reparation, når du har kontrolleret rapporten og panelet. Handlingen kontrollerer, om det er sikkert at fortsætte. Start ikke en ny automatisk installation, afinstallation eller nulstilling, mens installationens tilstand er ukendt. Se [gendannelse efter installation](/da/manage/troubleshooting/#a-network-install-stopped-partway) og [supportrapporter](/da/home-assistant/support-report/).

<a id="find-your-repair"></a>

## Find din reparation

- [Fjern Panel Assistant fra &lt;panel&gt;](#remove-panel-assistant-from-panel)
- [Panelappen er for gammel](#panel-app-too-old)
- [Panelet kører stadig den gamle app](#old-app-needs-090)
- [Tilladelser på panelet](#panel-permissions)
- [Færdiggør opsætningen](#finish-setting-up)
- [Indstil panelets nærhedssensor](#panel-proximity-setup)
- [Betjeningspanel uden entitetsfilter](#dashboard-unfiltered)
- [Mikrofonen optager kun stilhed](#voice-microphone-silent)
- [Mikrofonen leverer ingen lyd](#voice-microphone-no-audio)
- [Mikrofonen leverer ingen lyd og melder en fejl](#voice-microphone-no-audio-detail)
- [Panelet beholdt sit aktiveringsord](#wake-word-kept)
- [Panelet afviste aktiveringsordet](#wake-word-refused)
- [Den separate talentitet til lydstyrken er fjernet](#volume-number-removed)
- [Genstart påkrævet](#restart-required)
- [Bekræft panelets bruger](#panel-user-mismatch)
- [Panelet kan ikke opdateres](#no-update-route)
- [Flere paneler deler samme identitet](#merged-panel-identity)
- [Installation eller opdatering mislykkedes](#installer-failure)
- [Installation mislykkedes: tilladelse mangler](#installer-failure-authorization-failed)
- [Installation mislykkedes: forudgående kontrol afviste panelet](#installer-failure-preflight-rejected)
- [Installation mislykkedes: udgivelsen blev afvist](#installer-failure-artifact-rejected)
- [Installation mislykkedes: fejl under overførsel eller installation](#installer-failure-transport-failed)
- [Installation mislykkedes: Android afviste pakken](#installer-failure-install-failed)
- [Installation mislykkedes: appen kunne ikke startes](#installer-failure-launch-failed)
- [Installation mislykkedes: appen bestod ikke statuskontrollen](#installer-failure-health-check-failed)
- [Installation mislykkedes: panelets tilstand er ukendt](#installer-failure-ambiguous-mutation)
- [Installation mislykkedes: panelet skal verificeres](#installer-failure-verification-required)
- [Opdateringen blev ikke fuldført](#installer-failure-update)
- [Nyt forsøg sat på pause](#installer-failure-retry-hold)
- [Panelets adresse kan ikke nås](#panel-address-unreachable)
- [Panelets adresse er ikke verificeret](#panel-address-unverified)
- [Panelets identitet stemmer ikke](#panel-identity-mismatch)
- [Flere poster deler et panellink](#panel-link-shared)
- [Bekræft panelets identitet](#panel-identity-confirmation)
- [Installation mislykkedes: ADB-tilladelse mangler](#installer-failure-adb-authorization)
- [ADB-tilladelse til opdateringer](#adb-update-authorization)
- [Home Assistant-certifikat](#home-assistant-certificate)
- [Lidt ledig lagerplads på panelet](#panel-storage-low)
- [En anden Home Assistant-instans](#another-home-assistant)

<a id="remove-panel-assistant-from-panel"></a>

## Fjern Panel Assistant fra &lt;panel&gt;

**Hvad det betyder:** Nogen har trykket på <span lang="en">**Remove from this panel**</span> (**Fjern fra dette panel** i 1.1-prøveversionen) på panelets enhedsside. Knappen opretter en afventende anmodning. Panelet bliver, som det er. I Panel Assistant 1.0.7 hedder reparationen <span lang="en">**Remove Panel Assistant from &lt;panel&gt;**</span>. I 1.1-prøveversionen hedder den **Bekræft fjernelse af Panel Assistant fra &lt;panel&gt;**.

**Hvorfor det sker:** Panel Assistant beder dig bekræfte, før den begynder at give startskærmen tilbage til panelet og forsøger at afinstallere ha-paneld. En vellykket fjernelse sletter også panelet fra Home Assistant.

**Sådan løser du det:** Vælg <span lang="en">**Keep Panel Assistant**</span> (**Behold Panel Assistant**) i reparationens menu for at trække anmodningen tilbage. Vælg <span lang="en">**Remove Panel Assistant**</span> (**Fjern Panel Assistant**) for at fortsætte, læs [hvad fjernelse gør, og hvordan du geninstallerer](/da/manage/removal-risks/), og vælg **Indsend**. Hvis reparationen beder dig om at give Home Assistant tilladelse på panelet, skal du følge vejledningen og bekræfte fjernelsen igen, når bekræftelsesformularen vises igen.

<a id="panel-app-too-old"></a>

## Panelappen er for gammel

**Hvad det betyder:** Home Assistant kan ikke se eller styre panelet med den aktuelle forbindelsesprotokol.

**Hvorfor det sker:** Panelappen melder ingen understøttet forbindelsesprotokol, eller også findes der ingen protokolversion, som både appen og denne version af Panel Assistant understøtter.

**Sådan løser du det:** Åbn **Opdateringer** i Home Assistant, og installér en kompatibel appopdatering til panelet, hvis den tilbydes. Vent på, at panelet opretter forbindelse igen. Hvis der ikke tilbydes en opdatering, skal du bruge guiden til gendannelse efter opdateringsproblemer. Installér ikke en ældre version i blinde.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## Panelet kører stadig den gamle app

**Hvad det betyder:** Panelet kører stadig den gamle ha-paneld-app. Den aktuelle Panel Assistant kan ikke migrere den automatisk.

**Hvorfor det sker:** Automatisk migrering fra den gamle ha-paneld-app blev fjernet i 1.0.

**Sådan løser du det:** Brug den aktuelle Panel Assistant til at erstatte den gamle app. Det opretter en ny Home Assistant-enhed med ny historik. Gennemgå de automatiseringer, der bruger de gamle entiteter.

1. Åbn <span lang="en">**Install**</span> i den gamle apps webgrænseflade, og vælg <span lang="en">**Export settings**</span>. Gem filen, før du fjerner appen. Eksporten udelader som standard adgangskoder og tokens, så gem de legitimationsoplysninger, du skal indtaste igen.
2. Hvis du har brugt den gamle app til at sætte producentens apps ud af drift, skal du vælge <span lang="en">**Restore the home screen**</span> på dens <span lang="en">**Install**</span>-side, før du fjerner den. Behold netværks-ADB slået til på port **5555**, så Panel Assistant kan installere den nye app.
3. Opret forbindelse til panelet med ADB, og fjern kun den gamle app:

   ```sh
   adb connect PANEL_IP:5555
   adb uninstall io.github.maxlyth.hapaneld
   ```

   Erstat `PANEL_IP` med adressen på dit panel. Nulstil ikke panelet.

4. Fjern panelets eksisterende post fra Panel Assistant i Home Assistant, hvis den findes. Når den aktuelle Panel Assistant er installeret, skal du [tilføje panelet](/da/install/installing-ha-paneld/) for at installere den aktuelle app. Gennemfør den tilknyttede opsætningsside på panelet, herunder navn, Home Assistant-adresse, login og betjeningspanel. Gå derefter tilbage til Home Assistant, og vælg **Indsend**.
5. Åbn <span lang="en">**Install**</span> (**Installér**) i den nye apps webgrænseflade, vælg <span lang="en">**Import settings…**</span> (**Importér indstillinger …**), og vælg din eksportfil. Gennemgå ændringerne, før du anvender dem. MQTT-indstillinger overføres ikke. Indstillinger, der blev gemt med den gamle apps standardværdier, kan erstatte den nye apps standardværdier. Gennemgå derfor stemmeassistenten og entitetsfilteret under <span lang="en">**Configure**</span> (**Konfigurér**) bagefter.
6. Åbn <span lang="en">**Configure → Home Assistant connection**</span> (**Konfigurér → Forbindelse til Home Assistant**) efter importen. Vælg <span lang="en">**Reconnect**</span> (**Tilslut igen**) ved <span lang="en">**Browser sign-in**</span> (**Login i browser**) for at logge ind igen. Importen kan rydde en del af loginoplysningerne og føre til <span lang="en">**Home Assistant sign-in rejected**</span>, næste gang tokenet fornyes. Kontrollér, at betjeningspanelet indlæses, og at panelet er tilsluttet i Home Assistant. Kontrollér derefter dine indstillinger og automatiseringer.

<a id="panel-permissions"></a>

## Tilladelser på panelet

**Hvad det betyder:** Nogle panelfunktioner kan ikke virke, fordi Android ikke har givet de nødvendige tilladelser. Betjeningspanelet er stadig tilgængeligt.

**Hvorfor det sker:** En ældre installation eller en ændret Android-tilladelse kan betyde, at en nødvendig tilladelse mangler. Kameratilladelsen er relevant, mens kameraet er slået til. Mikrofontilladelsen er relevant, mens kameraet eller stemmestyringen er slået til. Hvis en funktions tilstand er ukendt, vises advarslen fortsat, indtil det kan kontrolleres.

**Sådan løser du det:** Åbn **Indstillinger → Apps → Panel Assistant** i Android på selve panelet. Tillad kamera, mikrofon og notifikationer, hvor de er vist. Giv tilladelse til at ændre systemindstillinger og vise appen over andre apps under særlig appadgang. Aktivér derefter Panel Assistant under tilgængelighed. Hvis navigation er indstillet til <span lang="en">**Swipe reveal**</span> (**Vis ved stryg**) eller <span lang="en">**Always on**</span> (**Altid synlig**), og tilladelsen til at vise over andre apps mangler, skal du stryge op fra bunden af betjeningspanelet for at åbne den tilladelse. Slå den til, gå tilbage, og stryg igen. Gå tilbage til reparationen, og vælg **Indsend**. Home Assistant skal kontrollere alle relevante tilladelser igen. En mislykket aflæsning eller en opdatering af appen kan ikke i sig selv lukke reparationen.

<a id="finish-setting-up"></a>

## Færdiggør opsætningen

**Hvad det betyder:** En installation eller opdatering efterlod det sidste trin i opsætningen uafsluttet. Trinnet anvender indstillingerne for panelmodellen og gør Panel Assistant til startskærm, hvis det blev anmodet om under opsætningen. Det kan også give panelappen adgang som enhedsadministrator, så den kan låse skærmen.

**Hvorfor det sker:** Panel Assistant skal have et nyt svar fra det rigtige panel. Panelets egen opsætning skal være afsluttet, og forbindelsen skal give adgang til at færdiggøre arbejdet. Reparationen fjernes, når opsætningskontrollerne er bestået, og panelet har bekræftet, at anmodningen om en startskærm ikke længere afventer behandling. Hvis opsætningen anmoder om adgang som enhedsadministrator, skal Android bekræfte adgangen. Hvis reparationen efter indsendelse viser **Resultat af kontrollen** (<span lang="en">**What the check found**</span> i 1.0.7), står der, hvilken kontrol der stoppede forsøget.

**Sådan løser du det:** Sørg for, at panelet er tændt og har forbindelse. Gennemfør om nødvendigt dets opsætningsguide, og vent, til eventuelle installationer eller opdateringer på panelet er færdige. Åbn reparationen, vælg <span lang="en">**Finish the setup now**</span> (**Færdiggør opsætningen nu** i 1.1-prøveversionen), hvis valget tilbydes, og vælg **Indsend**. Giv Home Assistant tilladelse på panelet, hvis du bliver bedt om det. Hvis kontrollen fortsat mislykkes, skal du løse det angivne problem, før du prøver igen.

Hvis reparationen tilbyder <span lang="en">**Stop asking**</span> (**Spørg ikke igen** i 1.1-prøveversionen), kan du vælge det for at fjerne reparationen og lade panelet være, som det er. Opsætningstrinnet køres igen, næste gang du starter en installation eller opdatering på panelet. Panel Assistant 1.0.4 viser **Indsend** med det samme og giver en generel fejl, hvis panelet stadig ikke er klar.

<a id="panel-proximity-setup"></a>

## Indstil panelets nærhedssensor

**Hvad det betyder:** Panelet kan først vågne, når du vinker, efter at nærhedssensoren er indstillet. Sensoren er valgfri. Du kan altid vække panelet ved at røre skærmen. Nærhedssensoren er kun nødvendig for at vække panelet med et vink.

**Hvorfor det sker:** Funktionen **Væk ved håndbevægelse** (<span lang="en">**Wake on wave**</span>) er slået til, og panelet oplyser, at der ikke er gemt en kalibrering for nærhedssensoren. Kalibreringen foretager målinger på det sted, hvor panelet er monteret, og kræver, at en person står foran det.

**Sådan løser du det:** For at vække panelet med et vink skal du åbne panelets <span lang="en">**Configure**</span>-side (**Konfigurér**), finde **Tilstedeværelse og vækning** (<span lang="en">**Presence & wake**</span>) og vælge <span lang="en">**Set up proximity on panel**</span> (**Sæt nærhedsregistrering op på panelet**). Følg vejledningen på panelet. Det tager cirka et minut. Du kan også begynde på selve panelet med **Åbn opsætning af nærhedssensoren** (<span lang="en">**Open proximity setup**</span>) på betjeningspanelet. Reparationen forsvinder, når panelet melder, at der er gemt en kalibrering. Hvis du ikke vil vække panelet med et vink, eller hvis opsætningen ikke kan fuldføres, kan du slå **Væk ved håndbevægelse** (<span lang="en">**Wake on wave**</span>) fra eller vælge **Ignorér** i reparationen.

<a id="dashboard-unfiltered"></a>

## Betjeningspanel uden entitetsfilter

**Hvad det betyder:** Panelet viser betjeningspanelet med alle Home Assistants entiteter i stedet for kun dem, betjeningspanelet bruger.

**Hvorfor det sker:** Mens panelet finder ud af, hvilke entiteter betjeningspanelet bruger, viser det en venteskærm, der forklarer, hvad det venter på. Hvis ventetiden overstiger 90 sekunder, viser panelet betjeningspanelet uden filter, så du stadig kan bruge det. En kort periode uden filter giver kun en advarsel i Home Assistant-loggen. Reparationen vises, hvis filteret stadig mangler efter 30 minutter. Det sker ofte, når Home Assistant ikke svarer på en scanning eller afviser et login, når du skal tage stilling til en regel i betjeningspanelet, eller når browsermotoren er for gammel til at filtrere. Panelet prøver fortsat i baggrunden.

**Sådan løser du det:** Åbn panelet i sidepanelet til Panel Assistant, og vælg **Entiteter** (<span lang="en">**Entities**</span>) for at se, hvad det venter på. Tag stilling til markerede regler dér, eller log ind igen fra **Konfigurér**, hvis Home Assistant afviste login. Hvis Panel Assistant tilbyder en nyere browsermotor til panelet, skal du installere den. Panelet vender selv tilbage til det filtrerede betjeningspanel, og reparationen forsvinder.

<a id="voice-microphone-silent"></a>

## Mikrofonen optager kun stilhed

**Hvad det betyder:** Panelet lytter ikke efter et aktiveringsord, fordi mikrofonkontrollen kun optog stilhed.

**Hvorfor det sker:** Kontrollen registrerede kun stilhed eller et uændret baggrundsniveau.

**Sådan løser du det:** Åbn panelet i sidepanelet til Panel Assistant, og vælg **Konfigurér → Stemmeassistent** (<span lang="en">**Configure → Voice assistant**</span>). Slå stemmeassistenten fra og til for at køre en ny kontrol. Hvis den stadig mislykkes, skal du ændre **Lydkilde** (<span lang="en">**Audio source**</span>) på det samme kort. Det direkte link i reparationen åbner den avancerede indstilling. Hvis kontrollen lykkes, forsvinder reparationen. Reparationen forsvinder også, hvis du slår stemmeassistenten fra, fordi panelet ikke længere skal lytte.

<a id="voice-microphone-no-audio"></a>

## Mikrofonen leverer ingen lyd

**Hvad det betyder:** Panelet lytter ikke efter et aktiveringsord, fordi mikrofonkontrollen ikke modtog lyd.

**Hvorfor det sker:** Android leverede ingen lyd fra mikrofonen og meldte ingen mere præcis fejl.

**Sådan løser du det:** Åbn panelet i sidepanelet til Panel Assistant, og vælg **Konfigurér → Stemmeassistent** (<span lang="en">**Configure → Voice assistant**</span>). Slå stemmeassistenten fra og til for at køre en ny kontrol. Hvis den stadig mislykkes, skal du ændre **Lydkilde** (<span lang="en">**Audio source**</span>) på det samme kort. Det direkte link i reparationen åbner den avancerede indstilling. Hvis kontrollen lykkes, forsvinder reparationen. Reparationen forsvinder også, hvis du slår stemmeassistenten fra, fordi panelet ikke længere skal lytte.

<a id="voice-microphone-no-audio-detail"></a>

## Mikrofonen leverer ingen lyd og melder en fejl

**Hvad det betyder:** Panelet lytter ikke efter et aktiveringsord, fordi mikrofonkontrollen ikke modtog lyd.

**Hvorfor det sker:** Android leverede ingen lyd fra mikrofonen. De oplysninger, panelet viser, forklarer optagelsesfejlen.

**Sådan løser du det:** Åbn panelet i sidepanelet til Panel Assistant, og vælg **Konfigurér → Stemmeassistent** (<span lang="en">**Configure → Voice assistant**</span>). Slå stemmeassistenten fra og til for at køre en ny kontrol. Hvis den stadig mislykkes, skal du ændre **Lydkilde** (<span lang="en">**Audio source**</span>) på det samme kort. Det direkte link i reparationen åbner den avancerede indstilling. Hvis kontrollen lykkes, forsvinder reparationen. Reparationen forsvinder også, hvis du slår stemmeassistenten fra, fordi panelet ikke længere skal lytte.

<a id="wake-word-kept"></a>

## Panelet beholdt sit aktiveringsord

**Hvad det betyder:** Panelet beholdt sin egen model med det delte aktiveringsords id. Derfor bruger det ikke den delte model.

**Hvorfor det sker:** Den installerede model har en anden SHA-256-værdi end den delte model og er ikke en tidligere delt kopi. Panel Assistant beholder en særskilt importeret model i stedet for at overskrive den.

**Sådan løser du det:** Åbn panelet i Panel Assistant, og vælg **Konfigurér → Aktiveringsord** (<span lang="en">**Configure → Wake words**</span>). Hvis du vil bruge den delte model dér, skal du importere dens tilhørende .json-manifest og .tflite-model på panelet. Lad den nuværende model være, hvis du har valgt den med vilje. Automatisk deling erstatter den aldrig. Import via sidepanelet gør også den importerede model til den delte kopi. Deling aktiverer ikke aktiveringsord.

Import via sidepanelet erstatter den delte kopi og kan opdatere andre paneler. Se [egne aktiveringsord](/da/manage/custom-wake-words/).

<a id="wake-word-refused"></a>

## Panelet afviste aktiveringsordet

**Hvad det betyder:** Det delte aktiveringsord blev ikke installeret på panelet. Dets øvrige installerede aktiveringsord er stadig tilgængelige.

**Hvorfor det sker:** Panelet afviste den importerede model og gav en grund. Modellen kan have et ugyldigt manifest, overskride sine grænser, blive afvist af aktiveringsordmotorens kontrol eller ikke kunne gemmes. En model, der accepteres på ét panel, kan blive afvist på et andet.

**Sådan løser du det:** Åbn panelet i Panel Assistant, og vælg **Konfigurér → Aktiveringsord** (<span lang="en">**Configure → Wake words**</span>). Brug den angivne grund til at rette eller træne microWakeWord-modellen igen. Importér derefter det tilhørende .json-manifest og den tilhørende .tflite-fil dér. Importen viser panelets svar og beholder den seneste fungerende model, hvis den nye afvises. Deling aktiverer ikke aktiveringsordet. Vælg det, hvis panelet skal lytte efter det. Kommandoer, der ikke understøttes af ældre appversioner, og forbindelser, der får timeout, giver advarsler frem for denne reparation.

Import via sidepanelet erstatter den delte kopi og kan opdatere andre paneler. Se [egne aktiveringsord](/da/manage/custom-wake-words/).

<a id="volume-number-removed"></a>

## Den separate talentitet til lydstyrken er fjernet

**Hvad det betyder:** Automatiseringer eller scripts henviser stadig til en separat talentitet til lydstyrken, som er fjernet fra et panel, der nu har en medieafspiller. De pågældende handlinger skal opdateres.

**Hvorfor det sker:** Panelets medieafspiller styrer nu lydstyrken. Når Home Assistant starter, fjerner Panel Assistant kun den tidligere talentitet for det pågældende panel. Reparationen viser, hvilke automatiseringer og scripts der stadig henviser til den.

**Sådan løser du det:** Åbn **Automatiseringer** eller **Scripts**, og find de automatiseringer eller scripts, som reparationen viser. Erstat handlingerne number.set_value, der bruger den fjernede talentitet, med media_player.volume_set for panelets medieafspiller. Angiv volume_level mellem 0 og 1, f.eks. 0.5 for 50%. Opdatér andre henvisninger efter deres formål. Gem, kontrollér, at automatiseringen eller scriptet virker, og ignorér derefter reparationen. Panel Assistant ændrer dem ikke automatisk.

<a id="restart-required"></a>

## Genstart påkrævet

**Hvad det betyder:** Home Assistant kører stadig den forrige version af Panel Assistant.

**Hvorfor det sker:** Den installerede integrationsversion eller build er en anden end den kode, Home Assistant allerede har indlæst.

**Sådan løser du det:** Åbn reparationen, og kontrollér den installerede version og den version, der kører. Vælg derefter **Indsend**, når du er klar til at genstarte Home Assistant og indlæse den installerede version.

<a id="panel-user-mismatch"></a>

## Bekræft panelets bruger

**Hvad det betyder:** En anmodning om at bruge en konto til panelet venter på din bekræftelse.

**Hvorfor det sker:** En bruger, der er logget ind i Home Assistant, har bedt om at forbinde som dette panel. Første tilknytning eller skift fra den gemte konto kræver din godkendelse.

**Sådan løser du det:** Åbn reparationen, og sammenlign det viste panel og den viste bruger med den konto, du selv har sat op. Vælg kun **Indsend**, hvis du genkender anmodningen. Hvis panelet allerede bruger en anden konto, ophører det med at acceptere den konto, når du bekræfter skiftet. Hvis du ikke forventede anmodningen, skal du lukke dialogen og ignorere reparationen. Alle brugere, der er logget ind, kan bede om at forbinde et panel.

<a id="no-update-route"></a>

## Panelet kan ikke opdateres

**Hvad det betyder:** Panel Assistant kan ikke installere appopdateringer. Panelet fortsætter på sin nuværende appversion, og dets øvrige funktioner virker stadig.

**Hvorfor det sker:** Panelet har ikke længere en fungerende måde at blive opdateret på. Det kan ske efter en ændring af firmwaren eller en nulstilling.

**Sådan løser du det:** Følg [guiden til et panel, der ikke kan opdateres](/da/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Fremgangsmåden afhænger af model og firmware. Slå kun fejlfinding til igen, eller tilslut igen via USB, hvis guiden beder dig om det. Reparationen forsvinder, når Home Assistant igen har en fungerende måde at opdatere panelet på.

<a id="merged-panel-identity"></a>

## Flere paneler deler samme identitet

**Hvad det betyder:** Flere poster gør krav på samme identitet, så integrationen ikke sikkert kan knytte identiteten til ét panel.

**Hvorfor det sker:** Kopierede eller tidligere delte id'er gør forbindelsen tvetydig. Integrationen vælger ikke et panel i den situation.

**Sådan løser du det:** Opdatér appen på alle berørte fysiske paneler, så hvert panel melder sin egen identitet. Slet derefter den sammenlagte enhed i Home Assistant, og lad panelerne registrere sig igen. Gennemgå de entiteter, der blev deaktiveret af en tidligere version. De bliver ikke genaktiveret automatisk.

<a id="installer-failure"></a>

## Installation eller opdatering mislykkedes

**Hvad det betyder:** Installationen eller opdateringen blev ikke fuldført.

**Hvorfor det sker:** Fejlen passede ikke til en mere specifik reparation.

**Sådan løser du det:** Åbn **Supportrapport** (<span lang="en">**Support report**</span>) for at se, hvad der skete, og vælg **Prøv igen** (<span lang="en">**Try again**</span>), når du har løst det angivne problem.

<a id="installer-failure-authorization-failed"></a>

## Installation mislykkedes: tilladelse mangler

**Hvad det betyder:** Installationsprogrammet kunne ikke oprette forbindelse til Android på panelet.

**Hvorfor det sker:** Panelet accepterede ikke Home Assistants ADB-forbindelse.

**Sådan løser du det:** Kontrollér panelets fejlfinding og godkendelsesdialog efter guiden Klargør et panel. Vælg derefter **Prøv igen** i reparationen.

<a id="installer-failure-preflight-rejected"></a>

## Installation mislykkedes: forudgående kontrol afviste panelet

**Hvad det betyder:** Den ønskede app blev ikke installeret.

**Hvorfor det sker:** Installationsprogrammets kontroller afviste panelet før installationen.

**Sådan løser du det:** Åbn supportrapporten, ret det problem, som den angivne kontrol fandt, og vælg derefter **Prøv igen**, hvis det stadig er det samme panel og den samme valgte udgivelse.

<a id="installer-failure-artifact-rejected"></a>

## Installation mislykkedes: udgivelsen blev afvist

**Hvad det betyder:** Den ønskede app blev ikke installeret.

**Hvorfor det sker:** Udgivelsens ægthed kunne ikke bekræftes, eller en kontrol i det lokale klargøringsområde mislykkedes. Stien til klargøringsområdet kan f.eks. være usikker eller allerede i brug.

**Sådan løser du det:** Åbn supportrapporten for at finde den afviste udgivelse eller den kontrol af klargøringsområdet, der mislykkedes. Prøv igen via reparationen, når årsagen er løst.

<a id="installer-failure-transport-failed"></a>

## Installation mislykkedes: fejl under overførsel eller installation

**Hvad det betyder:** Home Assistant kunne ikke fuldføre overførslen eller installationen af appen.

**Hvorfor det sker:** En handling under overførslen mislykkedes. Det kan skyldes et forbindelsesproblem eller en afvist overførsel eller installation.

**Sådan løser du det:** Gendan forbindelsen til panelet, og vælg **Prøv igen** i reparationen, så Panel Assistant kontrollerer panelets aktuelle tilstand, før den fortsætter.

<a id="installer-failure-install-failed"></a>

## Installation mislykkedes: Android afviste pakken

**Hvad det betyder:** Android afviste den ønskede installation.

**Hvorfor det sker:** Pakken kunne ikke installeres på panelet. Resultatet står i supportrapporten.

**Sådan løser du det:** Læs supportrapporten, ret den angivne Android-fejl, og vælg derefter **Prøv igen** i reparationen.

<a id="installer-failure-launch-failed"></a>

## Installation mislykkedes: appen kunne ikke startes

**Hvad det betyder:** Appen er installeret, men startede ikke.

**Hvorfor det sker:** Installationsprogrammet kunne ikke starte Panel Assistant efter installationen.

**Sådan løser du det:** Åbn Panel Assistant fra panelets liste over apps. Vælg **Prøv igen** i reparationen for at kontrollere og afslutte forsøget. Hvis appen ikke kan åbnes, kan du bruge supportrapporten, når du beder om hjælp.

<a id="installer-failure-health-check-failed"></a>

## Installation mislykkedes: appen bestod ikke statuskontrollen

**Hvad det betyder:** Appen startede, men det er ikke bekræftet, at den fungerer.

**Hvorfor det sker:** Installationsprogrammet fik ikke det svar, der skulle bekræfte, at appen fungerede.

**Sådan løser du det:** Kontrollér appen på panelet, og vælg derefter **Prøv igen** i reparationen for at kontrollere dens tilstand. Hvis den stadig ikke består kontrollen, kan du bruge supportrapporten, når du beder om hjælp.

<a id="installer-failure-ambiguous-mutation"></a>

## Installation mislykkedes: panelets tilstand er ukendt

**Hvad det betyder:** Panel Assistant kan ikke afgøre, om det mislykkede forsøg ændrede panelet.

**Hvorfor det sker:** Installationsresultatet viste ikke med sikkerhed, hvilken tilstand apppakken endte i på panelet.

**Sådan løser du det:** Kontrollér, hvad der er installeret på det fysiske panel, og åbn reparationens supportrapport. Vælg kun **Prøv igen**, som kontrollerer, om det er sikkert at fortsætte, når du har gennemgået den angivne tilstand. Undlad at afinstallere, slette appdata eller nulstille panelet for at fjerne meddelelsen.

<a id="installer-failure-verification-required"></a>

## Installation mislykkedes: panelet skal verificeres

**Hvad det betyder:** En ny installation er sat på pause, indtil panelet kan kontrolleres.

**Hvorfor det sker:** Efter det forrige forsøg skal panelet verificeres, før der kan installeres igen.

**Sådan løser du det:** Kontrollér panelet og supportrapporten, og vælg derefter **Prøv igen** i reparationen for at kontrollere panelets aktuelle tilstand igen. Undlad at afinstallere, slette appdata eller nulstille panelet for at fjerne meddelelsen.

<a id="installer-failure-update"></a>

## Opdateringen blev ikke fuldført

**Hvad det betyder:** Home Assistant kunne ikke bekræfte, at opdateringen blev fuldført. Panelappen kan allerede være installeret, selv om browsermotorens opdatering stadig mangler.

**Hvorfor det sker:** Opdateringen af appen eller dens browsermotor mislykkedes eller kunne ikke bekræftes. Reparationen gemmer rapporten for hele forsøget.

**Sådan løser du det:** Læs supportrapporten, gendan forbindelsen, eller opfyld det angivne installationskrav. Vælg derefter **Prøv igen**. Hvis kun opdateringen af browsermotoren mangler, og Panel Assistant bekræfter, at den ønskede appversion er installeret, fortsætter den med browsermotoren uden at geninstallere appen. Hvis reparationen tilbyder **Tillad opdateringer** (<span lang="en">**Allow updates**</span>), skal du først bruge funktionen til at give Home Assistant tilladelse på panelet. Se [WebView-guiden](/da/hardware/guides/update-the-webview/), hvis browsermotoren ikke kan opdateres.

<a id="installer-failure-retry-hold"></a>

## Nyt forsøg sat på pause

**Hvad det betyder:** Det nye forsøg er sat på pause og har ikke fået tilladelse til at fortsætte.

**Hvorfor det sker:** En sikkerhedskontrol eller en uventet fejl under det nye forsøg stoppede det. Den gemte rapport viser, hvad der blev konstateret. Pausen giver ikke tilladelse til at geninstallere.

**Sådan løser du det:** Læs fejlen fra det nye forsøg og supportrapporten. Kontrollér, at det stadig er det samme panel og den samme udgivelse, og vælg **Prøv igen**, når du har løst problemet. **Ryd fejl** (<span lang="en">**Clear error**</span>) sletter kun reparationen og den gemte rapport.

<a id="panel-address-unreachable"></a>

## Panelets adresse kan ikke nås

**Hvad det betyder:** Betjeningsfunktionerne er stadig tilgængelige via den aktive forbindelse, men HTTP-handlinger mangler en verificeret adresse, der kan nås.

**Hvorfor det sker:** Den gemte adresse svarer ikke længere. Automatisk gendannelse fandt ingen brugbar adresse eller kunne ikke verificere den.

**Sådan løser du det:** Gendan adgangen til panelet over netværket og HTTP, eller tilføj det samme panel på dets aktuelle adresse. Omgå ikke identitetskontrollen.

<a id="panel-address-unverified"></a>

## Panelets adresse er ikke verificeret

**Hvad det betyder:** Betjeningsfunktionerne er stadig tilgængelige via den aktive forbindelse, men HTTP-handlinger mangler en verificeret adresse, der kan nås.

**Hvorfor det sker:** Den gemte adresse svarer ikke længere. Automatisk gendannelse fandt ingen brugbar adresse eller kunne ikke verificere den.

**Sådan løser du det:** Gendan adgangen til panelet over netværket og HTTP, eller tilføj det samme panel på dets aktuelle adresse. Omgå ikke identitetskontrollen.

<a id="panel-identity-mismatch"></a>

## Panelets identitet stemmer ikke

**Hvad det betyder:** Panelets status og betjeningsfunktioner afvises på en adresse, der svarer med en anden identitet.

**Hvorfor det sker:** En anden installation svarer nu på adressen, eller de gemte identitetsoplysninger kan ikke sammenholdes sikkert.

**Sådan løser du det:** Kontrollér det fysiske panel og adressen. Hvis adressen er ændret, kan du tilføje det kendte panel igen. Godkend aldrig en anden identitet, blot fordi den bruger den gamle adresse.

<a id="panel-link-shared"></a>

## Flere poster deler et panellink

**Hvad det betyder:** Et geninstalleret panel kan ikke sikkert knyttes til én eksisterende opsætning.

**Hvorfor det sker:** Flere poster har registreret det samme ældre enhedslink. Der er ikke i sig selv et problem med at nå adressen.

**Sådan løser du det:** Behold de andre paneler, der stadig er i brug. Fjern kun ubrugte poster, eller tilføj det geninstallerede panel separat.

<a id="panel-identity-confirmation"></a>

## Bekræft panelets identitet

**Hvad det betyder:** Den eksisterende opsætning for hvert panel afventer din bekræftelse, efter at panelerne har meldt nye enhedsidentiteter.

**Hvorfor det sker:** Panel Assistant kunne ikke automatisk fastslå, at hver ny identitet hører til den tidligere opsætning.

**Sådan løser du det:** Kontrollér alle panelnavne og adresser på listen. Vælg kun **Indsend**, hvis alle viste paneler hører til deres eksisterende opsætning. Når du åbner dialogen, sker der ingen ændringer.

<a id="installer-failure-adb-authorization"></a>

## Installation mislykkedes: ADB-tilladelse mangler

**Hvad det betyder:** Den mislykkede opdatering kan først fortsætte, når panelet giver Home Assistant tilladelse.

**Hvorfor det sker:** ADB-adgangen skal stadig godkendes. Rapporten om den mislykkede opdatering er stadig tilgængelig.

**Sådan løser du det:** Vælg **Tillad opdateringer** (<span lang="en">**Allow updates**</span>) i reparationen, og vælg **Indsend**. Markér derefter **Tillad altid fra denne computer** (<span lang="en">**Always allow from this computer**</span>) på det viste panel, og tryk på **Tillad** (<span lang="en">**Allow**</span>). Gå tilbage til reparationen, og vælg **Prøv igen** for den mislykkede opdatering.

<a id="adb-update-authorization"></a>

## ADB-tilladelse til opdateringer

**Hvad det betyder:** Home Assistant kan først bruge ADB til at opdatere panelet, når panelet giver tilladelse.

**Hvorfor det sker:** For at opdatere ad denne vej skal du udtrykkeligt godkende adgangen på panelet.

**Sådan løser du det:** Åbn reparationen, og vælg **Indsend**. Markér derefter **Tillad altid fra denne computer** (<span lang="en">**Always allow from this computer**</span>) på det viste panel, og tryk på **Tillad** (<span lang="en">**Allow**</span>). Android kan omtale Home Assistant som en computer. Forløbet fortsætter efter godkendelsen.

<a id="home-assistant-certificate"></a>

## Home Assistant-certifikat

> Gendannelse af certifikater og lokal HTTPS kommer med Panel Assistant 1.1. Vejledningen nedenfor kræver, at både panelappen og Home Assistant-integrationen understøtter funktionerne.

**Hvad det betyder:** Panelet er logget ind, men kan ikke verificere certifikatet på sin Home Assistant-adresse. Dets betjeningspanel og Home Assistant-betjeningsfunktioner kan være utilgængelige, indtil panelet opretter forbindelse igen.

**Sådan fungerer gendannelse:** Når Home Assistant selv leverer HTTPS, kan Panel Assistant sende certifikatet via en allerede godkendt Android Debug Bridge-forbindelse (ADB). Et panel, der understøtter administreret netværks-ADB, kan åbne den forbindelse igen, hvis det har været uden forbindelse til Panel Assistant i fem minutter, og certifikatfejlen stadig er der. Panelet lukker administreret netværks-ADB igen, når det genopretter forbindelsen.

**Sådan løser du det:** Hvis reparationen siger, at gendannelse er i gang, skal du give panelet tid til at oprette forbindelse igen. Ellers skal du åbne panelets **Logfiler** for at undersøge den mislykkede forbindelse. Kontrollér, at URL'en på panelet peger på din Home Assistant, og at certifikatet er gyldigt og dækker den adresse. Hvis en omvendt proxy leverer certifikatet, skal du konfigurere proxyen med et certifikat, panelet allerede har tillid til, eller bruge en Home Assistant-adresse med et certifikat, det har tillid til. Reparationen forsvinder, når panelet har oprettet forbindelse igen.

<a id="local-https-for-new-panels"></a>

### Lokal HTTPS til nye paneler

Hvis Home Assistant leverer almindelig HTTP, kan du vælge at aktivere en separat HTTPS-adresse til paneler. Tilføj dette i Home Assistants `configuration.yaml`, flet det ind i en eventuel eksisterende `panel_assistant`-blok, og genstart Home Assistant.

```yaml
panel_assistant:
  local_https: true
```

Panel Assistant bruger TCP-port 8124 på den registrerede private adresse for Home Assistant. Home Assistant beholder sin nuværende HTTP-port. Eksisterende klienter og konfigurerede paneler beholder deres URL'er. Et kompatibelt nyt panel kan modtage HTTPS-adressen og certifikatet under opsætningen. Gennemfør login på panelet, så det kan bruge det modtagne certifikat.

<a id="panel-storage-low"></a>

## Lidt ledig lagerplads på panelet

**Hvad det betyder:** Panelet virker stadig, men der er muligvis ikke plads til næste appopdatering. Fra 1.1.0-rc2 sender Panel Assistant kun en opdatering, hvis der er plads på panelet. Automatiske opdateringer venter, til der er plads nok.

**Hvorfor det sker:** Installationen kræver plads til flere kopier af appen på én gang. Android reserverer også noget plads. På Android 11 kunne ældre versioner efterlade en gammel kopi efter hver opdatering, indtil panelet blev genstartet. Det forhindrer 1.1.0-rc2, men installationen af denne version kan efterlade en sidste kopi.

**Sådan løser du det:** Genstart panelet, og lås det op, hvis du bliver bedt om det. Hvis reparationen stadig vises efter ti minutter, skal du fjerne ubrugte apps i panelets Android-indstillinger. Behold Panel Assistant og appens data. Sletter du appens data, forsvinder indstillinger og parring. Reparationen forsvinder af sig selv, når der er plads nok.

<a id="another-home-assistant"></a>

## En anden Home Assistant-instans

**Hvad det betyder:** Når du tilføjer panelet her, ændres dets gemte server eller konto ikke.

**Hvorfor det sker:** Den Home Assistant-adresse, der er gemt på panelet, peger på en anden server.

**Sådan løser du det:** Hvis panelet skal forbinde til denne server, skal du følge linket i reparationen til <span lang="en">**Configure**</span> (**Konfigurér**). Angiv denne Home Assistant-adresse, gem, opret forbindelse igen, og log ind med den konto, panelet skal bruge. Hvis panelet hører til på den anden server, skal du lade indstillingerne være og ignorere reparationen. Hvis sidepanelet ikke kan nå panelet, kan du åbne <span lang="en">**Configure**</span> (**Konfigurér**) direkte på panelets netværk.

<a id="entity-filter-not-converged"></a>

## Panelet har ikke anvendt entitetsfilteret

> Serverstyret entitetsfiltrering kommer med Panel Assistant 1.1.

Panelet har afvist eller ikke kunnet anvende den samme opdatering af entitetsfilteret i mindst 30 minutter. Betjeningspanelet bruger fortsat det forrige sæt entiteter.

Åbn **Entiteter** fra reparationen for at gennemgå panelets filter og forbindelsesstatus. Følg en eventuel vejledning dér. Advarslen forsvinder, når panelet accepterer opdateringen eller melder, at det tilsvarende sæt er anvendt eller afventer anvendelse.

<a id="entity-filter-analysis-unavailable"></a>

## Analyse af entitetsfilteret er ikke tilgængelig

> Serverstyret entitetsfiltrering kommer med Panel Assistant 1.1.

Dette er en status for analysen af et betjeningspanel. Panel Assistant kan vise den, hvis integrationen ikke kan læse eller analysere et betjeningspanel. Kontrollér, at betjeningspanelet åbner i Home Assistant. Hvis statussen bliver stående, skal du se efter fejl fra Panel Assistant under **Indstillinger → System → Logfiler**.
