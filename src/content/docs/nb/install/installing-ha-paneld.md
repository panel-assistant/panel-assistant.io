---
title: Legg til et panel
description: Legg til et panel fra Home Assistant, over nettverket eller med USB-kabel.
---

Du legger til panelet fra Home Assistant uten kommandolinje. Du kan bruke nettverket eller USB. Panelet vises som en enhet etterpå.

Uansett fremgangsmåte følger du [Klargjør panelet](/nb/install/prepare-a-panel/) først.

På et nytt Sonoff NSPanel Pro åpner du den innebygde eWeLink-appen på panelet minst én gang før du starter installasjonsprogrammet.

## Over nettverket

Bruk denne fremgangsmåten hvis panelet allerede er på nettverket. Åpne **Innstillinger**, **Enheter og tjenester** (Devices and services), legg til **Panel Assistant** og oppgi adressen til panelet. Integrasjonen sjekker hva som er på panelet og ber deg godkjenne feilsøking på skjermen til panelet hvis det trengs. Deretter ber den deg bekrefte installasjonen, installerer og starter panelappen og oppretter først da enheten. Hvis appen allerede kjører på panelet, kobler integrasjonen den til uten ny installasjon, noe som går raskere.

## Via USB

Bruk denne fremgangsmåten hvis panelet fortsatt ligger i esken, eller hvis produsentens programvare gjør nettverkstilgang vanskelig. Koble det til den bærbare datamaskinen og installer fra nettleseren gjennom USB-kabelen. Nettleseren er fortsatt koblet til Home Assistant, som leverer den verifiserte utgivelsen. Panelet trenger ikke ADB over nettverket. Åpne **Innstillinger**, **Enheter og tjenester** (Devices and services), **Legg til integrasjon** (Add integration), **Panel Assistant** og **Installer via USB på denne datamaskinen** (Install using USB on this computer). Du trenger en Chromium-basert nettleser. Se [Installer via USB](/nb/install/install-over-usb/).

Begge installasjonsprogrammene kan også be om en verifisert, kompatibel oppdatering av nettlesermotoren på støttede paneler. Hvis oppdateringen ikke kan fullføres, kan du fortsatt sette opp og koble til panelet. Se [Klargjør panelet](/nb/install/prepare-a-panel/) for gjenoppretting.

## Slik beskytter installasjonsprogrammet panelet

Begge fremgangsmåtene sjekker panelet før de gjør endringer. Nettverksinstallasjonen tar i bruk en eksisterende app uten å installere den på nytt. USB-installasjonsprogrammet overskriver ikke en annen eksisterende installasjon. Hvis nøyaktig det valgte bygget allerede er installert, fullfører programmet oppsettet for det bygget. USB-installasjonsprogrammet kan fortsette fra lagret fremdrift for samme panel og utgivelse hvis kontrollene lykkes. Se [Oppdateringer og gjenoppretting](/nb/manage/updates-and-recovery/) for sikkerhetskopiering før du oppdaterer appen.

## Dette endres under oppsettet

### På panelet

Panel Assistant gjør disse endringene bare under en installasjon eller oppdatering du starter, eller når du bekrefter reparasjonen som fullfører en av dem. En vanlig panelsjekk i Home Assistant, en ny tilkobling eller en omstart gjør ikke endringene på nytt, med mindre det trengs for å fullføre en installasjon du har startet. Hvis du setter en innstilling tilbake på panelet, blir den derfor stående til neste oppdatering. Tilgjengelighetstjenesten og feilsøking over nettverket på paneler med root-tilgang er unntakene som beskrives nedenfor.

- **Startskjerm.** Appen blir startskjermen til panelet. Dette settes på nytt ved hver installasjon eller oppdatering.
- **Tillatelser.** Kamera og mikrofon hvis panelet har dem, varsler fra og med Android 13 og rettigheter til å endre systeminnstillinger, vise innhold over andre apper, installere egne oppdateringer og endre sikre innstillinger. Tillatelser du har slått av, forblir av.
- **Feilsøking over nettverket.** Panel Assistant oppdaterer appen med ADB over nettverket på port 5555. Ved en ny installasjon via USB prøver installasjonsprogrammet å slå på feilsøking over nettverket. Om feilsøkingen fortsatt er på etter en omstart, avhenger av fastvaren på panelet og hvordan feilsøkingen ble slått på. Fra og med panelapp 1.0.5 endrer ikke appen fastvarens innstilling for nettverksfeilsøking på paneler med root-tilgang. Hvis du slår på innstillingen **Hold ADB av** (Keep ADB off) på panelet (av som standard), lukkes porten når panelet kobles til Home Assistant. Porten holdes lukket fordi Panel Assistant fungerer over appens egen tilkobling.
- **Enhetsadministrator.** Etter oppsettet kan Panel Assistant gi panelappen tillatelse til å låse skjermen. Appen trenger bare denne tillatelsen hvis panelet kan bruke skjermlåsen i Android til å slå av skjermen, selv om den bare er en reserveløsning.
- **Tilgjengelighetstjeneste.** Tjenesten slås på og aktiveres igjen hver gang appen starter. Appen bruker den til å:
  - sende trykk på de fysiske knappene til Home Assistant
  - vise Tilbake (Back) og Nylige apper (Recents) på paneler uten navigasjonsknapper
  - ta skjermbilder (med Android 11 eller nyere) og utføre trykk fra panelsiden på paneler uten root-tilgang
  - velge seg selv når Android spør hvilken app som skal brukes som startskjerm
  - trykke på Installer når Android ber deg bekrefte appens egen oppdatering
  - lukke Metas forespørsel om å vise innhold over andre apper ved oppstart og angi enhetsnavnet på en Meta Portal
- **Nettlesermotor.** På paneler som trenger det, kan en installasjon eller oppdatering oppdatere WebView i Android, motoren som viser dashbordet, som beskrevet ovenfor.
- **Visnings- og tekststørrelse.** Angis én gang på modeller som trenger det.
- **Meta Portal.** Metas skjermsparer deaktiveres. Kontrollsenteret til Meta slutter å vise linjen for å sveipe opp over andre apper. Pakkekontrollen i Android slås av slik at appen kan oppdatere seg selv. Den siste endringen påvirker sikkerheten. Portal slutter å sjekke at nye apper er signert av Meta før de installeres.
- **Shelly Wall Display.** Startskjermappen til Shelly slutter å vise hjørneoverlegget over andre apper.

To ting skjer automatisk. Når et panel med root-tilgang starter på nytt, starter Home Assistant appens root-hjelper igjen hvis den har stoppet. Hjelperen håndterer feilsøking over nettverket. Hver gang en Shelly Wall Display kobler seg til på nytt, sjekker Home Assistant panelet over feilsøkingstilgangen. Hvis Shelly-fastvaren har stoppet appen, trykker Home Assistant én gang på Hjem (Home) for å åpne appen igjen.

Ved første oppstart demper appen ringe- og varsellydene slik at oppstartslyden blir borte. Den setter også skjermens tidsavbrudd i Android til lengste tid slik at fastvaren ikke demper skjermen. Begge kan slås av i appinnstillingene.

For å angre oppsettet velger du **Fjern fra dette panelet** (Remove from this panel) i alternativene for panelet i Panel Assistant. Startskjermen, visnings- og tekststørrelsen og produsentinnstillingene som ble endret, settes tilbake. Feilsøking over nettverket og den oppdaterte nettlesermotoren beholdes.

### På nettverket ditt og på nettet

- **Enheter som annonserer feilsøking over nettverket.** Android-enheter som annonserer dette, vises som paneler du kan installere på.
- **Paneler andre apper kjenner til.** Paneler som Fully Kiosk, Shelly, ESPHome eller Companion-appen kjenner til, sjekkes bare når du åpner Legg til panel. Da sjekkes portene for feilsøking over nettverket og panelappen kort.
  - I Panel Assistant 1.1 kan du også aktivere _Se etter dem etter at Home Assistant har startet_ (Look for them after Home Assistant starts). Du finner det fra sidepanelet under **Alle paneler**, **Innstillinger**, _Paneler andre apper kjenner til_. Valget er av som standard. Panel Assistant gjør da den samme sjekken én gang i bakgrunnen:
    - minst 15 minutter etter at Home Assistant har startet, og først når den ikke er opptatt. Hvis Home Assistant fortsatt er opptatt en time etter det tidspunktet, utsettes sjekken til neste gang Home Assistant starter
    - fire enheter om gangen, i høyst sju sekunder per enhet
    - uten å kontakte noen adresse du allerede har lagt til
    - paneler som blir funnet, vises under Oppdaget (Discovered). Søket stopper når Home Assistant stopper eller du slår av innstillingen
- **På nettet.** USB-installasjonssiden lastes fra install.panel-assistant.io. Hver sjette time sjekker Home Assistant om det finnes nye utgivelser av panelappen på panel-assistant.io, eller på GitHub hvis listen der ikke er tilgjengelig. WebView-oppdateringer lastes ned fra panel-assistant.io.

## Etter installasjonen

Panelet vises som en enhet med statussensor og diagnostikk, og på Panel Assistant-siden i sidepanelet. Fullfør deretter panelets egen oppsettsveiviser, der du gir det et navn og velger dashbord. Frem til oppsettet er ferdig, viser skjermen på panelet en QR-kode og knappen **Sett opp** (Set up). Du kan dermed fullføre på telefonen eller på panelet selv. Hvis du vil bytte dashbord senere, åpner du enhetssiden i Home Assistant og velger **Besøk** (Visit). Går du direkte til adressen til panelet, bruker du HTTP-porten det oppgir. Standardporten er 8888.

Fortsett med [Koble til et panel](/nb/home-assistant/connect-a-panel/).
