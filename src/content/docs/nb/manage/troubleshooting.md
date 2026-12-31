---
title: Feilsøking
description: Vanlige problemer med veggpaneler og hvor du bør lete etter årsaken først.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Hvis ingen av avsnittene nedenfor passer til problemet ditt, åpner du panelets egen rapport:

1. I Home Assistant åpner du **Innstillinger → Enheter og tjenester → Panel Assistant**. Åpne panelets enhetsside og sjekk statussensoren.
2. Velg **Besøk**.
3. På kortet **Funksjoner** åpner du **Diagnostikkrapport** (`/diag`).

Hvis Home Assistant ikke får kontakt med panelet, sjekker du strømforsyningen og nettverkstilkoblingen til panelet. Åpne deretter `http://<panel-address>:8888/diag` i en nettleser.

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## Dashbordet er tomt, vises bare delvis eller er fullt av skriptfeil

1. Sjekk systemets WebView, som viser dashbordet. En utdatert WebView er den vanligste årsaken. [Oppdater systemets WebView](/nb/hardware/guides/update-the-webview/) viser hvordan du kan oppdatere WebView på panelet ditt.
2. Trykk på **Last inn dashbordet på nytt** på panelets enhetsside.
3. Hvis det innebygde dashbordet fortsatt henger i Panel Assistant 1.1, [aktiverer du **Start dashbordappen på nytt** og trykker på knappen](/nb/home-assistant/custom-integration/#reload-the-dashboard-or-restart-the-app). Knappen finnes bare på paneler som støtter funksjonen.

Hvis WebView er oppdatert, kan du lese om [oppstart og gjenoppretting](/nb/manage/built-in-renderer/#startup-and-recovery).

<a id="the-dashboard-is-slow"></a>

## Dashbordet er tregt

Se [Ytelse](/nb/manage/performance/) for å finne ut hva du bør måle, og hva som vanligvis hjelper.

<a id="the-installer-cannot-reach-the-panel"></a>

## Installasjonsprogrammet får ikke kontakt med panelet

Over nettverket:

1. Sjekk panelets adresse i enhetslisten på ruteren.
2. Sjekk i panelets innstillinger at nettverksfeilsøking (ADB over nettverket på TCP-port 5555) fortsatt er slått på. Noen paneler slår av feilsøking etter omstart.
3. Hvis panelet ber deg godkjenne tilkoblingen, gjør du det.

Via USB:

1. Bruk Chrome, Edge eller en annen Chromium-basert nettleser på datamaskinen som kabelen er koblet til.
2. Sjekk at USB-feilsøking er slått på, og prøv deretter en annen kabel.

[Klargjør panelet](/nb/install/prepare-a-panel/) og [maskinvaresidene](/nb/hardware/) forklarer hvordan du slår på feilsøking. Hvis panelet ikke godtar en tilkobling over nettverket, kan du [installere via USB](/nb/install/install-over-usb/).

<a id="a-network-install-stopped-partway"></a>

## En installasjon over nettverket ble avbrutt

Du må ikke avinstallere Panel Assistant, slette appdataene eller tilbakestille panelet.

Finn meldingen din nedenfor og følg trinnene.

Er panelet allerede lagt til, og fikk du meldingen da du tillot oppdateringer under **Konfigurer** eller i en reparasjon? Prøv i så fall på nytt der. Ikke legg til integrasjonen igjen, selv om det står i et av trinnene.

<a id="no-apk-was-installed"></a>

### Ingen APK ble installert

Meldingen sier at ingenting ble installert, eller at appen eller APK-filen (installasjonsfilen til appen) ikke ble installert. Det kan også stå at det ikke ble gjort noen endringer på panelet.

1. Sjekk at panelet er slått på og koblet til nettverket ditt med samme adresse som før.
2. Legg til Panel Assistant-integrasjonen på nytt og skriv inn den samme adressen.
3. Hvis installasjonen stopper på samme sted igjen og Panel Assistant finnes på panelet, følger du neste avsnitt. Hvis ikke, kan du [be om hjelp](#the-install-may-have-changed-the-panel).

<a id="installed-but-not-started-or-checked"></a>

### Appen er installert, men ble ikke startet eller kontrollert

Meldingen sier at Panel Assistant er installert, men at Home Assistant ikke kunne starte appen, få kontakt med den eller fullføre kontrollen av den.

1. Åpne Panel Assistant fra applisten på panelet og vent på oppsettsskjermen eller dashbordet. Hvis ingen av dem vises, skal du ikke prøve automatisk installasjon på nytt. [Be om hjelp](#the-install-may-have-changed-the-panel).
2. Legg til Panel Assistant-integrasjonen på nytt med samme adresse. Når appen svarer, installerer ikke Home Assistant noe.
3. Hvis du ser «Fullfør oppsettet av dette panelet», velger du **Åpne oppsettsveiviseren** og fullfører den.
4. Hvis du ser «Panel Assistant er installert, men ikke tilkoblet», velger du **Koble til Home Assistant**.

Home Assistant kan melde at panelet allerede har en annen utgave av appen. I så fall åpner du appen på panelet, lukker dialogboksen og legger til panelet på nytt.

<a id="the-install-may-have-changed-the-panel"></a>

### Installasjonen kan ha endret panelet

Meldingen sier at installasjonen stoppet underveis, at den kanskje ikke ble fullført, eller at det ikke var mulig å bekrefte at den ble fullført. I eldre versjoner står det at installasjonsprogrammet «stoppet med et ukjent resultat» eller ikke kan fastslå at det er trygt å fortsette.

Ikke prøv den automatiske installasjonen på nytt ennå. I en reparasjon skal du bare velge **Prøv igjen** etter at du har sjekket panelet og [støtterapporten](/nb/home-assistant/support-report/). Se på panelet:

- **Panel Assistant vises eller kan åpnes fra applisten:** Følg [avsnittet ovenfor](#installed-but-not-started-or-checked) for å koble til appen.
- **Panel Assistant finnes ikke på panelet:** Be om hjelp i [sakene for integrasjonen](https://github.com/panel-assistant/ha-integration/issues). Ta med panelmodellen, versjonen du valgte, hele meldingen og linjene i Home Assistant-loggen som inneholder `panel_assistant`.

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## Panelets maskinvare vises ikke i Home Assistant

På [maskinvaresidene](/nb/hardware/) kan du se hva hvert panel gjør tilgjengelig.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## Skjermen på panelet forblir svart eller en app har låst seg

Følg [Få i gang et panel som har låst seg](/nb/hardware/guides/rescue-a-stuck-panel/). Les rådene om elsikkerhet først. Hvis du ikke får i gang panelet, se [Bytt ut et ødelagt panel](/nb/manage/replace-a-panel/).

<a id="https-and-lets-encrypt-certificate-errors"></a>

## HTTPS- og Let's Encrypt-sertifikatfeil

Dette gjelder hvis bare panelet melder at det ikke stoler på sertifikatet. Sjekk om den omvendte proxyen sender en ren ECDSA-kjede til `ISRG Root X2` uten kryssignaturen fra `ISRG Root X1`. I så fall setter du opp proxyen eller ACME-klienten til å levere standardsertifikatet med kjede til `ISRG Root X1`.

Veggpanelene vi har arkivert komplette ROM-er for, har disse rotsertifikatene:

- **ISRG Root X1 (`6187b673.0`):** Finnes på alle panelene.
- **ISRG Root X2 (`8794b4e3.0`):** Finnes på Android 14-paneler som Sunworld P76S01 og ZHICAI SMT1019. Finnes også på Shelly Wall Display med fastvare 2.8.5 eller nyere. Mangler på alle øvrige arkiverte paneler med Android 8.1, 9, 10 og 11.

I Panel Assistant 1.1 viser linjen `[tls-trust]` i panelets `/diag`-rapport hvilke av dem panelet stoler på.

<a id="the-panels-clock-or-timezone-is-wrong"></a>

## Klokken eller tidssonen på panelet er feil

I Panel Assistant 1.1 med panelapp 1.1 sjekker du at **Bruk tid og tidssone fra Home Assistant** er slått på. Panelet sjekker tiden i Home Assistant hvert femte minutt.

Hvis klokken går så feil at panelet ikke kan opprette en sikker tilkobling, kan det hende du må stille den manuelt.

<a id="see-the-panels-live-log"></a>

## Se panelets logg i sanntid

- **Panel Assistant 1.1:** Åpne **Alle paneler** i sidemenyen for Panel Assistant og velg **Logger**.
- **Panel Assistant 1.0:** Bruk fanen **Logger** på panelets egen side.

I 1.1 må du holde fanen åpen. Hvis du ikke har valgt et loggmål, viser fanen bare logglinjer mens den er åpen. Loggen tømmes når Home Assistant startes på nytt.

<a id="something-else"></a>

## Andre problemer

Spør i [sakene for integrasjonen](https://github.com/panel-assistant/ha-integration/issues) eller i [ha-paneld-sakene](https://github.com/panel-assistant/android/issues) hvis spørsmålet gjelder selve panelappen. Oppgi panelmodellen og versjonen fra panelets enhetsside, og legg ved diagnostikken du lastet ned derfra.

Les diagnostikken før du publiserer den. Fjern alt som kan identifisere panelet, nettverket eller Home Assistant-oppsettet ditt.
