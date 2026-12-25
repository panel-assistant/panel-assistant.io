---
title: Opdateringer og gendannelse
description: Sådan holder du appen på panelet opdateret, og hvad du kan gendanne, hvis noget går galt.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="updating-a-panel"></a>

## Opdater et panel

1. [Lav en sikkerhedskopi](#make-a-backup) først, så du er sikker på, at du har en.
2. Åbn **Indstillinger → System → Opdateringer** i Home Assistant, og find panelets opdateringsentitet.
3. Hvis den tilbyder en nyere version, skal du installere den. Panel Assistant bekræfter, at panelet fungerer igen.

På understøttede paneler kan opdateringen også installere en kompatibel version af systemets WebView, som viser dit dashboard. Hvis den del ikke bliver færdig, skal du vælge **Prøv igen** i [reparationen](/da/home-assistant/repairs/) for panelets opdatering. For andre paneler kan du se [Opdater systemets WebView](/da/hardware/guides/update-the-webview/).

<a id="automatic-updates"></a>

### Automatiske opdateringer

Panel Assistant 1.0 opdaterer kun et panel, når du beder om det. I Panel Assistant 1.1 skal du åbne **Alle paneler → Indstillinger** og finde **Opdater paneler automatisk** under **System**.

- **Til:** Når du opdaterer Panel Assistant, installeres den tilsvarende version af panelappen også på alle paneler, ét ad gangen. Et slukket panel får opdateringen, når det tændes igen.
- **Fra:** Opdateringer starter kun, når du beder om det.

Indstillingen er som standard slået til ved nye installationer og slået fra, hvis du havde paneler før version 1.1.

<a id="panels-that-need-adb"></a>

### Paneler, der skal bruge ADB

Nogle paneler kan ikke selv installere appopdateringer. Panel Assistant opdaterer dem via ADB, Androids forbindelse til fejlfinding.

Hvis et panel kræver godkendelse, viser Home Assistant en reparation med panelets navn. Følg anvisningerne i reparationen, og godkend anmodningen på det pågældende panel.

Du kan [trække godkendelsen tilbage](/da/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) senere.

<a id="a-panel-that-cannot-be-updated"></a>

### Et panel, der ikke kan opdateres

Hvis ADB holder op med at virke på et panel, der kræver ADB, fortsætter panelet med at køre den nuværende version. Når Home Assistant opdager det, viser den en reparation med panelets navn. I Panel Assistant 1.1 sker det for et tilsluttet panel som regel efter en mislykket opdatering.

En opdatering af producentens firmware, en fabriksnulstilling eller en indstilling fra producenten, der gendanner den oprindelige software, kan slå ADB fra. På de fleste paneler kan du få opdateringer til at virke igen ved at slå udviklerindstillinger og USB-fejlfinding til igen. Se [Klargør et panel](/da/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Brug et USB-kabel, hvis reparationen stadig vises, eller hvis panelet selv slår netværksfejlfinding fra. Det kan f.eks. ske på en Meta Portal efter en genstart eller på en Shelly Wall Display efter en nulstilling.

På en Sonoff NSPanel Pro 120P kan brug af USB slette panelets apps og indstillinger, så [prøv først via netværket](/da/hardware/panels/sonoff/nspanel-pro-120p/#turn-on-debugging).

1. Hvis panelet er fast tilsluttet elnettet, skal du slå strømmen fra på gruppetavlen, før du tager det ned fra væggen. Lad strømmen være slået fra, så længe panelet er sluttet til en computer.
2. Slut panelet til computeren via USB.
3. Start USB-installationsprogrammet fra Home Assistant som beskrevet i [Installation via USB](/da/install/install-over-usb/#it-starts-inside-home-assistant). Du behøver ikke at fjerne appen først.
4. Hvis panelet spørger, skal du markere **Tillad altid fra denne computer** og trykke på **Tillad**. Vent, indtil installationsprogrammet melder, at Panel Assistant igen kan få forbindelse til panelet.
5. Installer panelets opdatering fra Home Assistant. Panelets indstillinger og historik bevares.

Hvis Home Assistant også viser **Tillad opdateringer på …**, har panelet endnu ikke godkendt denne Home Assistant-instans:

1. Åbn reparationen. Eller gå til **Indstillinger**, **Enheder og tjenester**, **Panel Assistant**, vælg **Konfigurér** for panelet, og vælg **Tillad opdateringer**.
2. Når panelet spørger, skal du markere **Tillad altid fra denne computer** og trykke på **Tillad**.

<a id="what-an-update-protects"></a>

## Hvad en opdatering beskytter

Før en opdatering af panelappen fra Home Assistant forsøger Panel Assistant at oprette og kontrollere en sikkerhedskopi af panelets indstillinger. Hvis sikkerhedskopieringen mislykkes:

- **Panel Assistant 1.0** stopper opdateringen.
- **Panel Assistant 1.1** stopper, hvis panelet bliver ved med at være optaget. I de fleste andre tilfælde fortsætter opdateringen uden en ny sikkerhedskopi, og du får meddelelsen **Sikkerhedskopiering før opdatering mislykkedes**.

Se [hvad sikkerhedskopierne indeholder, og hvordan du gendanner en sikkerhedskopi](/da/manage/install-safety/#backed-up-before-app-updates).

<a id="make-a-backup"></a>

### Lav en sikkerhedskopi

Gør dette før enhver ændring, du er usikker på.

1. Vælg panelet i sidepanelet i Panel Assistant, og åbn **Installér**.
2. Vælg **Hent sikkerhedskopi** under **Sikkerhedskopiering og gendannelse**. Indtast en adgangssætning for at få en krypteret `.hpb`-fil, eller vælg en ukrypteret `.zip`-fil. Gem den hentede fil.

Hvis du vil bruge en sikkerhedskopi på et andet panel, kan du se [Udskift et defekt panel](/da/manage/replace-a-panel/).

<a id="if-a-restore-does-not-complete"></a>

### Hvis en gendannelse ikke gennemføres

I Panel Assistant 1.1 slås panelets **REST API** til, hvis en gendannelse mislykkes, kun gennemføres delvist eller afbrydes. Så kan du stadig få forbindelse til panelet via netværket og prøve igen.

Efter en afbrydelse sker det, næste gang appen starter. Hvis panelet ikke kan gemme ændringen, fremgår det af resultatet af gendannelsen. Appen prøver så igen, næste gang den starter.

Hvis du vil slå indstillingen fra, skal du åbne **Konfigurér** på panelet eller på panelets side i sidepanelet i Panel Assistant. Du finder **REST API** under **System** i de avancerede indstillinger. Du kan ikke ændre indstillingen fra en side, du har åbnet på panelets adresse på en anden enhed.

<a id="recovery"></a>

## Gendannelse

- **Dashboardet kan ikke indlæses efter en opdatering:** Se [Fejlfinding](/da/manage/troubleshooting/).
- **Sort skærm, fastlåst startapp eller gentagne genstarter på et vægpanel uden knapper:** Se [Få et fastlåst panel i gang igen](/da/hardware/guides/rescue-a-stuck-panel/).
- **Firmware:** Panel Assistant ændrer aldrig firmwaren. På nogle rootede paneler kan du manuelt [sikkerhedskopiere og gendanne firmwaren](/da/hardware/guides/firmware-backup-and-restore/).

:::danger
Gendannelse af firmware er eksperimentel og er ikke afprøvet på en enhed, der er blevet ubrugelig. Arbejde på panelets partitioner kan gøre det ubrugeligt. Læs hele vejledningen, før du går i gang.
:::
