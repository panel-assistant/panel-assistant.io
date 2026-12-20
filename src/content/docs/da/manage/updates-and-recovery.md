---
title: Opdateringer og gendannelse
description: Sådan holder du appen på panelet opdateret, og her kan du se, hvad der kan gendannes, hvis noget går galt.
---

## Opdater et panel

**Fra Home Assistant.** Hvert panel har en opdateringsentitet. Når en nyere version bliver udgivet, tilbyder entiteten den. Du starter installationen med ét tryk, hvorefter Panel Assistant installerer opdateringen og bekræfter, at panelet fungerer igen. Brug denne fremgangsmåde. Se [udgivelsesnoterne](/da/release-notes/) for at få at vide, hvad der er ændret i hver version.

En opdatering går først i gang, når Panel Assistant eller du selv udtrykkeligt anmoder om den. Panelappen installerer ikke planlagte opdateringer. Opdater panelappen via Home Assistant. Fanen **Install** på panelet har ikke længere et separat versionsvalg til appen.

En opdatering af panelappen, der startes fra Home Assistant, kan også installere en verificeret og kompatibel system-WebView på understøttede paneler. Hvis browsermotortrinnet ikke bliver færdigt, skal du vælge **Try again** i opdateringens reparation. Funktionen kontrollerer først, hvad der allerede er gjort, før den anmoder om et nyt forsøg. Der er intet planlagt nyt forsøg. Andre paneler kræver stadig Play Butik, producentens firmware eller den manuelle fremgangsmåde i [Opdater systemets WebView](/da/hardware/guides/update-the-webview/).

Fra panelappens version 1.0.5 bliver netværks-ADB på et understøttet rootet panel stående, som firmwaren har indstillet det. Panelets ejer kan slå **Keep ADB off** til i panelets egne indstillinger for at holde det slukket. Panel Assistant administrerer panelet via appens godkendte forbindelse i begge tilfælde. Appopdateringer og understøttet vedligeholdelse bruger den forbindelse og panelets installationsprogram med udvidede rettigheder. Den lokale gendannelsestjeneste kan åbne netværks-ADB igen, hvis appforbindelsen ikke længere fornys, eller hvis det er nødvendigt for gendannelsen.

### Paneler, der skal bruge ADB

Når du installerer en opdatering fra Home Assistant, bruger Panel Assistant automatisk ADB til paneler, der ikke selv kan installere den. Hvis panelet accepterer forbindelsen, uden at nogen skal trykke på skærmen, dækker dit oprindelige samtykke til at installere Panel Assistant også oprettelse og lagring af en ADB-nøgle til fremtidige opdateringer. Hvis panelet kræver godkendelse på skærmen, opretter Home Assistant en reparation, der angiver panelets navn, og starter godkendelsen. Følg anvisningerne i reparationen for at godkende anmodningen på det panel.

<a id="a-panel-that-cannot-be-updated"></a>

### Et panel, der ikke kan opdateres

Nogle paneler kan kun opdateres via ADB, fordi de ikke selv kan installere en app. På de paneler er ADB den eneste måde at opdatere på. Hvis ADB ikke længere virker, fortsætter panelet med at fungere som normalt på den version, det allerede har. I det tilfælde viser Home Assistant en reparation, der angiver panelets navn.

Årsagen er som regel en ændring på panelet og ikke i Home Assistant. En opdatering af producentens firmware, en fabriksnulstilling eller en funktion, der gendanner producentens oprindelige software, kan slå Androids udviklerindstillinger fra igen. Så slås ADB også fra. Der kommer ingen advarsel, når det sker, fordi panelet ikke registrerer nogen fejl.

På de fleste paneler kan du gendanne muligheden for at opdatere ved at slå udviklerindstillinger og USB-fejlfinding til igen. Trinene er de samme som ved den første klargøring. Se [Klargør panelet](/da/install/prepare-a-panel/#1-developer-options-and-debugging-are-on). Vejen til indstillingerne afhænger af panelet. Nogle producenter gør dem først synlige efter en række tryk på skærmen med oplysninger om enheden.

Hvis reparationen stadig vises, eller hvis panelet selv slår netværksfejlfinding fra, skal du slutte panelet til computeren med et USB-kabel. Det kan f.eks. ske på en Meta Portal efter en genstart eller på en Shelly Wall Display efter en nulstilling. Start USB-installationsprogrammet fra Home Assistant som beskrevet i [Installation via USB](/da/install/install-over-usb/#it-starts-inside-home-assistant). Du behøver ikke at fjerne noget først. Hvis appen allerede er på panelet, installerer programmet ikke noget. Hvis panelet spørger, skal du markere **Always allow from this computer** og trykke på **Allow**. Installationsprogrammet slår så netværksfejlfinding til igen og fortæller dig, at Panel Assistant igen kan få forbindelse til panelet. Derefter tilbyder Home Assistant opdateringen til panelet. Opdateringen bevarer panelets indstillinger og historik.

Hvis Home Assistant også viser **Allow updates on …** for panelet, kan det nås, men det har endnu ikke godkendt denne Home Assistant-instans. Åbn reparationen, eller gå til **Indstillinger** → **Enheder & tjenester** → **Panel Assistant**. Vælg **Konfigurér** for panelet og derefter **Allow updates**. Tryk så på **Allow** på panelet, når det spørger.

## Hvad en opdatering beskytter

Panel Assistant kontrollerer panelet, før den ændrer noget. Før Panel Assistant opdaterer panelappen fra Home Assistant, verificerer den en sikkerhedskopi af panelets indstillinger. Panel Assistant 1.0.3 beholder op til fem sikkerhedskopier pr. panel. Panel Assistant 1.1 beholder sikkerhedskopier efter alder og gemmer desuden op til fem af de nyeste øjebliksbilleder fra før opdateringer pr. panel.

Lav selv en sikkerhedskopi inden en ændring, du er usikker på. Åbn **Installér** (**Install**) i panelets webgrænseflade, og vælg **Hent sikkerhedskopi** (**Download backup**) under **Backup og gendannelse** (**Backup & restore**). Gem den hentede fil. Med en adgangssætning oprettes en krypteret `.hpb`-fil. Hvis du udtrykkeligt vælger en ukrypteret sikkerhedskopi, får du en `.zip`-fil.

I Panel Assistant 1.1 slås panelets **REST API** til, hvis en gendannelse ikke gennemføres. Så kan du stadig nå panelet via netværket, mens du tjekker resultatet og prøver igen. Det gælder, hvis gendannelsen mislykkes, eller kun en del af sikkerhedskopien gendannes. Hvis gendannelsen afbrydes, slår panelappen indstillingen til, næste gang den starter. Du kan slå den fra igen på panelets indstillingsside under **Konfigurér** → **System** → **REST API**. En gennemført gendannelse bevarer den aktuelle REST API-indstilling. Hvis panelet ikke kan gemme ændringen, fremgår det af resultatet, og panelappen prøver igen, næste gang den starter.

## Gendannelse

Hvis et dashboard ikke kan indlæses efter en opdatering, skyldes det som regel systemets WebView eller selve dashboardet. Panelet har sin egen procedure for [opstart og gendannelse](/da/manage/built-in-renderer/#startup-and-recovery) i den situation. De almindelige årsager er beskrevet i [Fejlfinding](/da/manage/troubleshooting/).

Hvis et vægpanel uden knapper sidder fast med sort skærm, en frosset startapp eller gentagne genstarter, så begynd med [Få et fastlåst panel i gang igen](/da/hardware/guides/rescue-a-stuck-panel/). Her finder du sikkerhedskontrol, gendannelse uden at slette data og producentens gendannelsesmetode for hvert panel.

Gendannelse af systemet under appen er noget andet. Panel Assistant ændrer aldrig panelets firmware. På nogle rootede paneler kan du manuelt sikkerhedskopiere og gendanne firmwarepartitioner. Se [Sikkerhedskopiering og gendannelse af firmware](/da/hardware/guides/firmware-backup-and-restore/).

:::danger
Gendannelse af firmware er eksperimentel og er ikke afprøvet på en enhed, der er blevet ubrugelig. Arbejde på panelets partitioner kan gøre det ubrugeligt. Læs hele vejledningen, før du går i gang.
:::
