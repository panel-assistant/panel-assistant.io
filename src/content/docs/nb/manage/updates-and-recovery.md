---
title: Oppdateringer og gjenoppretting
description: Slik holder du appen på panelet oppdatert, og dette kan du gjenopprette hvis noe går galt.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="updating-a-panel"></a>

## Oppdater et panel

1. [Ta en sikkerhetskopi](#make-a-backup) først for å være sikker på at du har en.
2. Åpne **Innstillinger → System → Oppdateringer** i Home Assistant og finn panelets oppdateringsentitet.
3. Hvis entiteten tilbyr en nyere versjon, installerer du den. Panel Assistant bekrefter at panelet fungerer som det skal igjen.

På støttede paneler kan oppdateringen også installere en kompatibel versjon av systemets WebView, som viser dashbordet ditt. Hvis dette trinnet ikke blir fullført, velger du **Prøv på nytt** i [reparasjonen](/nb/home-assistant/repairs/) for paneloppdateringen. For andre paneler kan du se hvordan du [oppdaterer systemets WebView](/nb/hardware/guides/update-the-webview/).

<a id="automatic-updates"></a>

### Automatiske oppdateringer

Panel Assistant 1.0 oppdaterer bare et panel når du ber om det. I Panel Assistant 1.1 åpner du **Alle paneler → Innstillinger** og finner **Oppdater paneler automatisk** under **System**.

- **På:** Når du oppdaterer Panel Assistant, installeres også den tilsvarende versjonen av panelappen på alle panelene, ett om gangen. Et panel som er slått av, får oppdateringen når det slås på igjen.
- **Av:** Oppdateringer starter bare når du ber om det.

Innstillingen er som standard på ved nye installasjoner og av hvis du hadde paneler før 1.1.

<a id="panels-that-need-adb"></a>

### Paneler som trenger ADB

Noen paneler kan ikke installere appoppdateringer selv. Panel Assistant oppdaterer dem via ADB, feilsøkingstilkoblingen i Android.

Hvis et panel krever godkjenning, viser Home Assistant en reparasjon som navngir panelet. Følg instruksjonene i reparasjonen og godkjenn forespørselen på det panelet.

Du kan [trekke tilbake godkjenningen](/nb/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) senere.

<a id="a-panel-that-cannot-be-updated"></a>

### Et panel som ikke kan oppdateres

Hvis ADB slutter å virke på et panel som trenger det, fortsetter panelet å kjøre den gjeldende versjonen. Når Home Assistant oppdager dette, vises en reparasjon som navngir panelet. I Panel Assistant 1.1 skjer dette vanligvis etter at en oppdatering har mislyktes, hvis panelet er tilkoblet.

En fastvareoppdatering fra produsenten, en tilbakestilling til fabrikkinnstillingene eller et valg fra produsenten som gjenoppretter programvaren panelet ble levert med, kan slå av ADB. På de fleste paneler fungerer oppdateringene igjen når du slår på utvikleralternativer og USB-feilsøking på nytt. Se [Klargjør panelet](/nb/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Bruk en USB-kabel hvis reparasjonen fortsatt vises, eller hvis panelet slår av nettverksfeilsøking av seg selv. Dette kan for eksempel skje på en Meta Portal etter en omstart eller på en Shelly Wall Display etter en tilbakestilling.

På en Sonoff NSPanel Pro 120P kan bruk av USB slette panelets apper og innstillinger, så [prøv nettverket først](/nb/hardware/panels/sonoff/nspanel-pro-120p/#turn-on-debugging).

1. Hvis panelet er fast tilkoblet strømnettet, slår du av sikringen før du tar panelet ned fra veggen. La sikringen være av så lenge panelet er koblet til en datamaskin.
2. Koble panelet til datamaskinen med en USB-kabel.
3. Start USB-installasjonsprogrammet fra Home Assistant som beskrevet i [Installer via USB](/nb/install/install-over-usb/#it-starts-inside-home-assistant). Du trenger ikke å fjerne appen først.
4. Hvis panelet spør, merker du av for **Tillat alltid fra denne datamaskinen** og trykker på **Tillat**. Vent til installasjonsprogrammet gir beskjed om at Panel Assistant kan nå panelet igjen.
5. Installer oppdateringen for panelet fra Home Assistant. Panelets innstillinger og historikk beholdes.

Hvis Home Assistant også viser **Tillat oppdateringer på …**, har panelet ennå ikke godkjent denne Home Assistant-instansen:

1. Åpne reparasjonen. Du kan også gå til **Innstillinger**, **Enheter og tjenester**, **Panel Assistant**, velge **Konfigurer** for panelet og deretter **Tillat oppdateringer**.
2. Når panelet spør, merker du av for **Tillat alltid fra denne datamaskinen** og trykker på **Tillat**.

<a id="what-an-update-protects"></a>

## Hva en oppdatering beskytter

Før panelappen oppdateres fra Home Assistant, prøver Panel Assistant å ta og kontrollere en sikkerhetskopi av panelets innstillinger. Hvis sikkerhetskopieringen mislykkes:

- **Panel Assistant 1.0** stopper oppdateringen.
- **Panel Assistant 1.1** stopper oppdateringen hvis panelet fortsatt er opptatt. I de fleste andre tilfeller fortsetter oppdateringen uten en ny sikkerhetskopi, og du får varselet **Sikkerhetskopiering før oppdatering mislyktes**.

Se [hva sikkerhetskopiene inneholder, og hvordan du gjenoppretter en sikkerhetskopi](/nb/manage/install-safety/#backed-up-before-app-updates).

<a id="make-a-backup"></a>

### Ta en sikkerhetskopi

Ta en sikkerhetskopi før du gjør endringer du er usikker på.

1. Velg panelet i sidepanelet i Panel Assistant og åpne **Installer**.
2. Under **Sikkerhetskopi og gjenoppretting** velger du **Last ned sikkerhetskopi**. Skriv inn en passfrase for å få en kryptert `.hpb`-fil, eller velg en ukryptert `.zip`-fil. Ta vare på filen du laster ned.

Hvis du vil bruke en sikkerhetskopi på et annet panel, kan du se [Bytt ut et ødelagt panel](/nb/manage/replace-a-panel/).

<a id="if-a-restore-does-not-complete"></a>

### Hvis en gjenoppretting ikke fullføres

I Panel Assistant 1.1 slås innstillingen **REST API** på for panelet hvis en gjenoppretting mislykkes, bare delvis fullføres eller avbrytes. Da kan du fortsatt nå panelet over nettverket for å prøve på nytt.

Etter et avbrudd skjer dette neste gang appen starter. Hvis panelet ikke kan lagre endringen, står det i resultatet av gjenopprettingen. Appen prøver da på nytt neste gang den starter.

For å slå av innstillingen åpner du **Konfigurer** på selve panelet eller på panelets side i sidepanelet i Panel Assistant. Du finner **REST API** under **System** i de avanserte innstillingene. Du kan ikke endre innstillingen fra en side du har åpnet på panelets adresse på en annen enhet.

<a id="recovery"></a>

## Gjenoppretting

- **Dashbordet lastes ikke inn etter en oppdatering:** Se [Feilsøking](/nb/manage/troubleshooting/).
- **Svart skjerm, en startapp som har låst seg, eller en oppstartssløyfe på et veggpanel uten knapper:** Se [Få i gang et panel som har låst seg](/nb/hardware/guides/rescue-a-stuck-panel/).
- **Fastvare:** Panel Assistant endrer aldri fastvaren. På noen rootede paneler kan du [sikkerhetskopiere og gjenopprette fastvaren](/nb/hardware/guides/firmware-backup-and-restore/) manuelt.

:::danger
Gjenoppretting av fastvare er eksperimentell og har ikke blitt testet på en enhet som er blitt ubrukelig. Alt arbeid med panelets partisjoner kan gjøre det ubrukelig. Les hele veiledningen før du begynner.
:::
