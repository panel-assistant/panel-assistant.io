---
title: Brukerkonto og nettverkssikkerhet for panelet
description: Velg hvilken Home Assistant-konto panelet skal bruke, og planlegg nettverkstilgangen.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Hvis panelet skal ha tilgang til dashbord uten å ha tilgang til innstillingene i Home Assistant, logger du på som en bruker uten administratorrettigheter. [Opprett brukeren først](https://www.home-assistant.io/docs/configuration/user-configuration/) ved behov. Å skjule et element i sidepanelet begrenser ikke tilgangen til det.

<a id="change-the-panels-sign-in"></a>

## Bytt konto på panelet

1. Åpne **Panel Assistant** i Home Assistant, velg panelet og åpne fanen **Konfigurer**.
2. Under **Tilkobling til Home Assistant** velger du **Koble til på nytt** og deretter **Kopier lenke**.
3. Åpne lenken i et privat nettleservindu.
4. Logg på som den eksisterende Home Assistant-brukeren panelet skal bruke. La nettleseren gå tilbake til panelet.
5. Hvis **Bekreft Home Assistant-brukeren for &lt;panel&gt;** vises under **Innstillinger → System → Reparasjoner**, velger du **Se gjennom og bekreft**. Send bare inn hvis brukeren som er oppgitt, er den du valgte.

Hvis nettleseren ikke kan nå panelet, kobler du deg til panelets nettverk. Hvis panelet ikke er koblet til Home Assistant, logger du på fra panelets egen skjerm. Åpne **Konfigurer** og deretter **Tilkobling til Home Assistant**.

<a id="which-account-a-new-panel-uses"></a>

## Hvilken konto et nytt panel bruker

Et nytt panel starter vanligvis med Home Assistant-kontoen du er logget på med på datamaskinen, og får de samme rettighetene som kontoen. USB-installasjoner og paneler som bruker HTTP, forblir pålogget med kontoen som ble brukt under oppsettet. Eksisterende paneler beholder kontoen sin til du endrer den.

Et nytt panel kan bytte til den delte Panel Assistant-kontoen uten administratorrettigheter, som bare kan brukes lokalt, hvis alle disse vilkårene er oppfylt:

- du installerer over nettverket med Panel Assistant 1.1 og en kompatibel panelapp;
- du er administrator i Home Assistant når du setter opp panelet;
- panelet kobler seg til Home Assistant over en HTTPS-forbindelse som panelet stoler på.

<a id="give-the-panel-its-own-dashboard"></a>

## Gi panelet et eget dashbord

Home Assistant lagrer et standarddashbord og et tema for hver bruker. Hvis panelet har en egen bruker, kan du endre disse uten at det påvirker telefonen din.

Med [den innebygde visningen](/nb/manage/built-in-renderer/) kan du også velge dashbord og tema for dette panelet i fanen **Konfigurer**:

- **Startdashbord**: Velg et dashbord, eller velg **Automatisk** for å bruke panelbrukerens standarddashbord.
- **Dashbordtema**: Velg **Lyst**, **Mørkt** eller **Følg Home Assistant**. Et tema med bare én modus [beholder den modusen](/nb/manage/built-in-renderer/#theming).

<a id="put-the-panel-on-a-separate-network"></a>

## Sett panelet på et eget nettverk

Panelet kan bruke et VLAN uten internettilgang hvis brannmuren fortsatt lar:

- panelet og Home Assistant nå hverandre;
- en nettleser på nettverket ditt nå panelet for pålogging;
- Home Assistant nå oppdateringskilden.

Sikkerhetsreferansen viser [hvilke porter panelet kan åpne](/nb/reference/security/#what-the-panel-opens).

Med denne tilgangen kan Panel Assistant sende oppdateringer til panelappen og også til WebView på paneler som støtter det.

Panelet trenger internettilgang for å laste ned WebView ved første installasjon over nettverket eller når Home Assistant [ikke kan levere WebView](/nb/hardware/guides/update-the-webview/).

Et eget nettverk begrenser ikke rettighetene til panelets konto. Panelets nettgrensesnitt og vanlige betjening forutsetter et [lokalt nettverk du stoler på](/nb/reference/security/).
