---
title: Brukerkonto og nettverkssikkerhet for panelet
description: Velg hvilken Home Assistant-konto panelet skal bruke, og planlegg nettverkstilgangen.
---

<a id="which-home-assistant-account-does-the-panel-use"></a>

## Hvilken Home Assistant-konto bruker panelet?

Når du legger til et nytt panel fra Panel Assistant, starter nettleserpåloggingen på panelet vanligvis med Home Assistant-kontoen du allerede er logget på med på datamaskinen. Kontoen kan laste inn dashbord og kommunisere med Home Assistant i den grad tillatelsene gir adgang til det.

Ved en førstegangsinstallasjon over nettverket med Panel Assistant 1.1 og en kompatibel panelapp kan panelet bytte til den delte Panel Assistant-kontoen, som bare kan brukes lokalt. Du må sette opp panelet som administrator i Home Assistant, og panelet må koble seg til Home Assistant over en HTTPS-forbindelse som panelet stoler på. Panel Assistant oppretter denne brukeren uten administratorrettigheter ved behov. USB-installasjoner og paneler som bruker HTTP, beholder påloggingen fra oppsettet. Eksisterende paneler beholder gjeldende pålogging til du velger å endre den. Du kan bruke en egen, eksisterende bruker uten administratorrettigheter hvis du vil gi tilgang til dashbord uten å gi tilgang til innstillingene i Home Assistant.

Home Assistant lagrer også et standarddashbord og et tema for hver bruker. Brukeren på panelet kan ha sitt eget dashbord og utseende på veggen uten at det endrer valgene på telefonen eller datamaskinen din. Den innebygde visningen bruker standarddashbordet når **Startdashbord** står på **Automatisk**. Et dashbord som er valgt i panelinnstillingene, har forrang. Under **Dashbordtema** kan du velge **Følg Home Assistant**, **Lyst** eller **Mørkt** for dette panelet uten å endre valget mellom lyst og mørkt i Home Assistant-profilen. Et navngitt Home Assistant-tema med bare én modus bruker fortsatt sin egen modus.

Under **Home Assistant → Brukerprofil → Generelt** kan du velge hvilke elementer som vises i sidepanelet og i hvilken rekkefølge, i tillegg til språk, tidssone og formater for tall, dato og klokkeslett for panelbrukeren. Innstillingene for sidepanelet har betydning når det vises. Den innebygde visningen skjuler det festede sidepanelet ved første oppstart. Å skjule et element i sidepanelet begrenser ikke tilgangen til det. Se [Home Assistants veiledning for brukerprofiler](https://www.home-assistant.io/docs/configuration/user-configuration/) for mer om disse kontoinnstillingene.

<a id="change-the-panels-sign-in"></a>

### Bytt kontoen panelet logger på med

Åpne **Panel Assistant** i Home Assistant, velg panelet og åpne fanen **Konfigurer**. Under **Logg på i nettleseren** velger du **Koble til på nytt** og deretter **Kopier lenke**. Åpne lenken i et privat nettleservindu, logg på Home Assistant som den eksisterende brukeren panelet skal bruke, og la nettleseren gå tilbake til panelet. Et privat vindu er nyttig hvis den vanlige nettleseren allerede er logget på som administrator. Du kan også åpne **Konfigurer** direkte på panelet og starte nettleserpåloggingen der. Hvis Home Assistant deretter melder under **Innstillinger → Reparasjoner** at brukeren på panelet ikke stemmer med den forventede, bekrefter du at den oppgitte nye brukeren er den du valgte.

Nettleseren må kunne nå både Home Assistant og panelets lokale adresse for å fullføre påloggingen. Panelet må også kunne nå Home Assistant. Hvis du åpnet **Konfigurer** eksternt via Home Assistant og nettleseren ikke kan nå panelets lokale adresse, fullfører du påloggingen mens du er koblet til panelets nettverk, eller direkte på panelet.

<a id="put-the-panel-on-a-separate-network"></a>

## Sett panelet på et eget nettverk

Panelet kan bruke et VLAN uten internettilgang hvis brannmuren fortsatt lar panelet og Home Assistant nå hverandre, og en nettleser på nettverket ditt kan nå panelet når noen skal logge på. Panelet bruker den lokale adressen til Home Assistant for pålogging og for å vise dashbordet. Home Assistant må også kunne nå panelet for å administrere og oppdatere det.

Panel Assistant kan hente en verifisert oppdatering av panelappen på maskinen som kjører Home Assistant, og sende den til panelet over det lokale nettverket. Home Assistant trenger fortsatt tilgang til oppdateringskilden. På paneler som støtter det, kan Panel Assistant også hente en verifisert WebView-oppdatering og sende den over panelets autentiserte forbindelse, også under en oppdatering av panelappen. Det fungerer selv om panelet ikke har internettilgang. Hvis Home Assistant ikke kan levere WebView-filen, prøver panelet å laste den ned direkte. Ved første nettverksinstallasjon laster panelet også ned filen direkte i den administrerte WebView-fasen. De direkte nedlastingene krever internettilgang på panelet. Ta også høyde for [fremgangsmåten for å oppdatere WebView](/nb/hardware/guides/update-the-webview/) som panelet ditt støtter.

Å skille nettverkene begrenser hvilke enheter som kan nå panelets nettgrensesnitt og API. Det endrer ikke rettighetene til en Home Assistant-konto som allerede er logget på panelet. Bruker panelet en administratorkonto, har det fortsatt administratorrettigheter på et isolert VLAN. Velg kontoen og brannmurreglene ut fra hvor mye du stoler på panelet på veggen og på det lokale nettverket.

Panelets nettgrensesnitt og vanlige betjening forutsetter et lokalt nettverk du stoler på. Se [sikkerhetsreferansen](/nb/reference/security/) for detaljer om nettverkstilgang og panelets tillitsmodell.
