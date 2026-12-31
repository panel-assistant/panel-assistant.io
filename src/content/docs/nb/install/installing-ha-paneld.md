---
title: Legg til et panel
description: Legg til et panel fra Home Assistant, over nettverket eller med USB-kabel.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Skal du bytte ut et ødelagt panel? Les [Bytt ut et ødelagt panel](/nb/manage/replace-a-panel/) først.

[Klargjør panelet](/nb/install/prepare-a-panel/) først. På et nytt Sonoff NSPanel Pro må du også åpne den innebygde eWeLink-appen på panelet minst én gang.

Hvis panelet fortsatt ligger i esken, eller hvis produsentens programvare gjør nettverkstilgang vanskelig, kan du [installere via USB](/nb/install/install-over-usb/).

<a id="over-the-network"></a>

## Over nettverket

1. I Home Assistant går du til **Innstillinger**, **Enheter og tjenester** og legger til **Panel Assistant**.
2. Oppgi adressen til panelet. Du finner den i ruterens liste over tilkoblede enheter.
3. Hvis panelet ber deg tillate feilsøking, merker du av for **Tillat alltid fra denne datamaskinen** og trykker på **Tillat**.
4. Bekreft installasjonen i Home Assistant.
5. Fullfør oppsettsveiviseren på skjermen til panelet, eller skann QR-koden for å fullføre på telefonen. Du gir panelet et navn og velger dashbord.

Home Assistant legger deretter til panelet som en enhet.

Hvis Panel Assistant melder at panelet fortsatt kjører den gamle appen, må du [bytte den ut først](/nb/home-assistant/repairs/#old-app-needs-090). Hvis installasjonen stopper underveis, se [Feilsøking](/nb/manage/troubleshooting/#a-network-install-stopped-partway).

Deretter kan du [koble til panelet](/nb/home-assistant/connect-a-panel/) for å bruke maskinvaren i Home Assistant.

<a id="what-setup-changes"></a>

## Dette endres under oppsettet

<a id="on-the-panel"></a>

### På panelet

Panel Assistant gjør bare endringer under en installasjon eller oppdatering, eller når du bekrefter en reparasjon for å fullføre en av dem. Fra og med versjon 1.1 kan oppdateringer skje [automatisk](/nb/manage/updates-and-recovery/#automatic-updates).

Hvis du setter en innstilling tilbake, blir den stående slik til neste oppdatering. Tilgjengelighetstjenesten og feilsøking over nettverket på paneler med root-tilgang er unntakene som beskrives nedenfor.

- **Startskjerm.** Ved hver installasjon eller oppdatering blir appen startskjermen til panelet, med mindre du har valgt en annen dashbordapp.
- **Tillatelser.** Tillatelser du har slått av, forblir av. Appen får:
  - tilgang til kamera og mikrofon hvis panelet har dem. [Kamerastrømmen](/nb/reference/security/#what-the-panel-opens) er av som standard
  - tillatelse til å vise varsler på Android 13 eller nyere
  - rettigheter til å endre systeminnstillinger, vise innhold over andre apper, installere egne oppdateringer og endre sikre innstillinger
- **Taleassistent.** På mange paneler med mikrofon er den på fra starten og lytter etter et aktiveringsord. For å stoppe den slår du av [**Taleassistent**](/nb/manage/voice-assistant/#turn-it-on) på kortet **Tale** på panelets **Konfigurer**-side.
- **Feilsøking over nettverket.** Panel Assistant oppdaterer appen med ADB på port 5555. Ved en ny installasjon via USB prøver installasjonsprogrammet å slå på feilsøking over nettverket. På noen paneler slås feilsøkingen av ved omstart.
  - Fra og med versjon 1.0.5 av panelappen beholdes fastvarens innstilling for feilsøking over nettverket på paneler med root-tilgang.
  - På støttede paneler med root-tilgang kan du slå på **Hold ADB av** i panelets egne innstillinger. Da holdes porten lukket mens panelet er koblet til Home Assistant. Panel Assistant bruker da appens egen tilkobling.
- **Enhetsadministrator.** Hvis skjermlåsen i Android kan slå av skjermen, kan appen få tillatelse til å låse den.
- **Tilgjengelighetstjeneste.** Appen slår den på hver gang den starter, og vanligvis innen få sekunder hvis du slår den av. Tjenesten brukes til å:
  - sende trykk på de fysiske knappene til Home Assistant
  - vise Tilbake og Nylige apper på paneler uten navigasjonsknapper
  - ta skjermbilder (med Android 11 eller nyere) og utføre trykk fra panelsiden på paneler uten root-tilgang
  - velge appen selv når Android spør hvilken app som skal brukes som startskjerm
  - trykke på Installer når Android ber deg bekrefte appens egen oppdatering
  - lukke Metas forespørsel om å vise innhold over andre apper ved oppstart og angi enhetsnavnet på en Meta Portal
- **Nettlesermotor.** På støttede paneler som trenger det, kan WebView i Android, som viser dashbordet ditt, bli oppdatert. Hvis det mislykkes, kan du [fortsatt fullføre oppsettet](/nb/install/prepare-a-panel/#2-the-system-webview-is-current).
- **Visnings- og tekststørrelse.** Angis én gang på modeller som trenger det.
- **Tidsavbrudd for skjermen.** Settes til lengste tid ved første oppstart. For å unngå dette slår du av **Hindre dimming ved inaktivitet** i appinnstillingene.
- **Oppstartslyd.** På paneler med root-tilgang slås ringe- og varsellydene av ved første oppstart. For å unngå dette slår du av **Demp oppstartslyden**.
- **Meta Portal.**
  - Metas skjermsparer slås av.
  - Kontrollsenteret til Meta slutter å vise linjen for å sveipe opp over andre apper.
  - Panel Assistant prøver å slå av pakkekontrollen i Android slik at appen kan oppdatere seg selv. Hvis det lykkes, slutter Portal å sjekke at nye apper er signert av Meta før de installeres.
- **Shelly Wall Display.** Startskjermappen til Shelly slutter å vise hjørneoverlegget over andre apper.

Home Assistant gjør også følgende automatisk:

- Når et panel med root-tilgang starter på nytt, starter Home Assistant appens root-hjelper igjen hvis den har stoppet.
- Hvis Shelly-fastvaren stopper appen på en Wall Display X2i, åpner Home Assistant den igjen ved å trykke på Hjem via feilsøking over nettverket.

Les [Før du fjerner ha-paneld](/nb/manage/removal-risks/) før du angrer oppsettet. Når du fjerner appen, slettes også innstillingene. På noen paneler kommer du ikke lenger inn i Android-innstillingene.

Åpne deretter panelets **Konfigurer**-meny i Home Assistant og velg **Fjern fra dette panelet**. Panel Assistant prøver å gjenopprette startskjermen, visnings- og tekststørrelsen og produsentinnstillingene som ble endret.

Feilsøking over nettverket slås ikke av når du fjerner appen. Fra og med 1.1.0-rc2 tilbakestilles også en eventuell oppdatering av nettlesermotoren som ble installert med panelappen 1.1.0-rc2 eller nyere. Andre oppdateringer beholdes.

<a id="on-your-network-and-online"></a>

### På nettverket ditt og på nettet

- **Enheter som annonserer seg selv.** Alle Android-enheter som annonserer feilsøking over nettverket, vises som paneler du kan legge til. Det samme gjelder alle Shelly Wall Display-enheter som annonserer seg selv.
- **Paneler andre apper kjenner til.** Når du åpner Legg til panel, søkes det etter paneler som Fully Kiosk, Shelly, ESPHome eller Companion-appen kjenner til. Portene for feilsøking over nettverket og panelappen sjekkes kort.
- **Bakgrunnssjekk.** Fra og med versjon 1.1 kjøres denne sjekken også tidligst 15 minutter etter at Home Assistant har startet, med mindre Home Assistant fortsatt er opptatt. Paneler som blir funnet, vises under Oppdaget.
  - For å stoppe sjekken åpner du **Alle paneler**, **Innstillinger** i sidepanelet. Under _Paneler andre apper kjenner til_ slår du av _Se etter dem etter at Home Assistant har startet_.
- **På nettet.**
  - USB-installasjonssiden lastes fra install.panel-assistant.io.
  - Hver sjette time sjekker Home Assistant om det finnes nye utgivelser av panelappen på panel-assistant.io, eller på GitHub hvis sjekken mislykkes.
  - WebView-oppdateringer lastes ned fra panel-assistant.io.
