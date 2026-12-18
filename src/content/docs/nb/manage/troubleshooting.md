---
title: Feilsøking
description: Vanlige problemer med veggpaneler og hvor du bør lete etter årsaken først.
---

Start på panelets enhetsside i Home Assistant. Der finner du en statussensor og kan laste ned diagnostikk. Velg **Besøk** på enhetssiden for å åpne panelets egen statusside. Rapporten på `/diag` svarer på de fleste spørsmålene nedenfor.

Hvis du vil se hva panelet gjør mens det skjer, kan du åpne fanen **Logs** på statussiden. Den viser panelappens egen logg i sanntid, med tilgangstokener og passord skjult. I Panel Assistant 1.1 kan du se logglinjer fra alle tilkoblede paneler i én liste ved å åpne **Alle paneler** i sidemenyen for Panel Assistant og velge fanen **Logger**. Du kan filtrere listen etter panel, kilde (App, System eller Nettleserkonsoll) og minste loggnivå. Når loggmålet under **Innstillinger** på samme side er Av, viser fanen nye linjer i sanntid bare mens den er åpen. Fanen beholder linjene bare i minnet, så de blir borte når Home Assistant startes på nytt. Et loggmål du velger, kan beholde sin egen kopi.

![Loggfanen i panelets nettgrensesnitt viser panelappens logg i sanntid, med et filterfelt og knapper for å følge loggen og sette visningen på pause](/screenshots/ui-logs-dark.png)

<a id="the-dashboard-is-blank-half-drawn-or-full-of-script-errors"></a>

## Dashbordet er tomt, vises bare delvis eller gir skriptfeil

Sjekk systemets WebView først. En utdatert WebView er den klart vanligste årsaken til problemer ved første oppstart og kan gi nettopp disse symptomene, selv om det ser ut som om feilen ligger i panelappen. Se [Oppdater systemets WebView](/nb/hardware/guides/update-the-webview/) for å finne ut hvordan du kan oppdatere WebView på panelet ditt.

Hvis WebView er oppdatert, kan du lese om [oppstart og gjenoppretting](/nb/manage/built-in-renderer/#startup-and-recovery). Der står det hva panelet gjør når et dashbord ikke kan lastes inn, og hvordan du finner årsaken.

<a id="the-dashboard-is-slow"></a>

## Dashbordet er tregt

Både panelet og dashbordet kan ha betydning. [Ytelse](/nb/manage/performance/) forklarer hva statussiden på panelet kan måle, og hva som vanligvis hjelper. [Maskinvareoversikten](/nb/hardware/) rangerer panelene som støttes, så du kan vurdere om dashbordet krever mer enn maskinvaren kan levere.

<a id="https-and-lets-encrypt-certificate-errors"></a>

## HTTPS- og Let's Encrypt-sertifikatfeil

Hvis Home Assistant åpnes over HTTPS i en nettleser på datamaskinen, men veggpanelet melder at det ikke stoler på sertifikatet, sjekk hvilken Let's Encrypt-rotkjede den omvendte proxyen sender, og sammenlign den med rotsertifikatene nedenfor. I Panel Assistant 1.1 viser linjen `[tls-trust]` i panelets `/diag`-rapport hvilke av dem panelet stoler på.

- **ISRG Root X1 (`6187b673.0`)** finnes i Androids systemlager for betrodde CA-er på alle veggpaneler vi har arkivert komplette ROM-er for. Vanlige Let's Encrypt RSA-kjeder og standard ECDSA-sertifikater med kjede til X1 valideres uten ekstra oppsett på alle disse panelene.
- **ISRG Root X2 (`8794b4e3.0`)** finnes blant de arkiverte komplette ROM-ene bare i systemlageret på Android 14-paneler (for eksempel Sunworld P76S01 og ZHICAI SMT1019) og Shelly Wall Display med fastvare 2.8.5 eller nyere. Det mangler på alle øvrige arkiverte paneler med Android 8.1, 9, 10 og 11.

Hvis et panel uten `ISRG Root X2` ikke kan validere TLS mot en omvendt proxy med Let's Encrypt-sertifikat, mens nettlesere på datamaskinen lykkes, sjekk om proxyen sender en ren ECDSA-kjede til `ISRG Root X2` uten kryssignaturen fra `ISRG Root X1`. Sett opp den omvendte proxyen eller ACME-klienten til å levere standardsertifikatet med kjede til `ISRG Root X1`. Da kan alle panelene validere sertifikatkjeden uten at TLS-verifiseringen svekkes.

<a id="the-installer-cannot-reach-the-panel"></a>

## Installasjonsprogrammet får ikke kontakt med panelet

Ved installasjon over nettverket må du sjekke panelets adresse og at nettverksfeilsøking (ADB over nettverket på TCP-port 5555) fortsatt er slått på i panelets egne innstillinger. Noen paneler slår det av igjen etter omstart. Hvis panelet ber om godkjenning, godkjenner du på skjermen. Ved installasjon via USB må du bruke en Chromium-basert nettleser. Sjekk at USB-kabelen går til datamaskinen som kjører nettleseren, og at USB-feilsøking er slått på. Hvordan du finner utvikleralternativene og slår på feilsøking, varierer med modellen. Se [Klargjør panelet](/nb/install/prepare-a-panel/) og [maskinvaresidene](/nb/hardware/). Hvis panelet ikke godtar en tilkobling over nettverket, kan du [installere via USB](/nb/install/install-over-usb/). Da trenger ikke panelet ADB over nettverket, men nettleseren må fortsatt være koblet til Home Assistant for å få den verifiserte utgivelsen.

<a id="a-network-install-stopped-partway"></a>

## En installasjon over nettverket ble avbrutt

Hvis Home Assistant stopper en installasjon over nettverket, sier meldingen hvor langt installasjonen kom. Finn beskrivelsen nedenfor som passer med meldingen din. Ikke avinstaller Panel Assistant, slett dataene til appen eller tilbakestill panelet. Tilstanden på panelet viser hvor installasjonen stoppet.

Hvis panelet allerede er lagt til og meldingen kom da du tillot oppdateringer under **Konfigurer** eller i en reparasjon, prøver du på nytt der uten å legge til integrasjonen igjen.

<a id="no-apk-was-installed"></a>

### Ingen APK ble installert

<span lang="en">If the message says that no APK was installed or that no panel change was made, the install stopped before it changed anything. Check that the panel is switched on and on your network at the same address, then add the Panel Assistant integration again and enter the same address.</span> Home Assistant sjekker panelet på nytt før noe endres. Hvis installasjonen stopper på samme sted en gang til, ser du etter Panel Assistant på panelet. Følg neste avsnitt hvis appen ligger der.

<a id="installed-but-not-started-or-checked"></a>

### Appen er installert, men ble ikke startet eller kontrollert

Hvis meldingen sier at APK-filen er installert, men at Panel Assistant ikke startet eller ikke besto helsekontrollen, ligger appen på panelet, og bare det siste trinnet gjenstår. Åpne Panel Assistant fra applisten på panelet og vent på oppsettsskjermen. Legg deretter til Panel Assistant-integrasjonen på nytt med samme adresse. Når appen svarer, tilbyr Home Assistant å koble den til («Panel Assistant er installert, men ikke tilkoblet») uten å installere noe. <span lang="en">If Home Assistant says the installed app is not the release you chose, choose the version that is installed, which the panel's Android Settings show under Apps › Panel Assistant.</span> Hvis Panel Assistant ikke kan åpnes, eller hvis oppsettsskjermen aldri vises, skal du ikke prøve å installere automatisk igjen. Be om hjelp som beskrevet i neste avsnitt.

<a id="the-install-may-have-changed-the-panel"></a>

### Installasjonen kan ha endret panelet

Hvis meldingen sier at installasjonsprogrammet «stoppet med et ukjent resultat», at installasjonen kan ha endret panelet, eller at Home Assistant ikke kunne verifisere resultatet eller fastslå at det var trygt å fortsette, kunne Home Assistant ikke avgjøre hvor langt installasjonen kom. Derfor stoppet den. Vent med å prøve automatisk installasjon på nytt. Se først på panelet. Hvis oppsettsskjermen eller dashbordet i Panel Assistant vises, eller du kan åpne appen fra panelets appliste, følger du forrige avsnitt for å koble til appen. Hvis Panel Assistant mangler på panelet, ber du om hjelp i [sakene for integrasjonen](https://github.com/panel-assistant/ha-integration/issues). Ta med panelmodellen, versjonen du valgte, hele meldingen og relevante linjer fra installasjonen i Home Assistant-loggen (søk etter `panel_assistant` i loggen).

<a id="the-panels-hardware-is-missing-from-home-assistant"></a>

## Panelets maskinvare vises ikke i Home Assistant

Hvis noen entiteter vises og andre mangler, skyldes det vanligvis maskinvareprofilen for modellen. På [maskinvaresidene](/nb/hardware/) kan du se hva hvert panel gjør tilgjengelig.

<a id="the-panel-is-stuck-on-a-black-screen-or-frozen-app"></a>

## Panelet har stoppet på en svart skjerm eller i en app som har låst seg

De fleste veggpaneler har ingen fysiske volum- eller av/på-knapper. Vanlige råd for Android-gjenoppretting gjelder derfor ikke. [Få i gang et panel som har låst seg](/nb/hardware/guides/rescue-a-stuck-panel/) begynner med elsikkerhet og tiltak som bevarer data, og viser deretter produsentens gjenopprettingsmetode for hvert panel.

## Klokken eller tidssonen på panelet er feil

I Panel Assistant 1.1 med panelapp 1.1 er **Bruk tid og tidssone fra Home Assistant** på som standard. Hvert femte minutt sjekker panelet tiden i Home Assistant over den eksisterende tilkoblingen og korrigerer klokke og tidssone der panelet tillater det. Du får en advarsel hvis klokken går mye feil, eller hvis tidssonen avviker og ikke kan rettes. Androids innstillinger for automatisk tid og en eventuell NTP-server beholdes. Slå av innstillingen for å la Android styre tiden. Hvis klokken går så feil at panelet ikke kan opprette en sikker tilkobling, kan du måtte stille den manuelt.

<a id="something-else"></a>

## Andre problemer

Hvis svaret ikke finnes her eller i dokumentasjonen nettstedet lenker til, kan du spørre i [sakene for integrasjonen](https://github.com/panel-assistant/ha-integration/issues). For spørsmål om selve panelappen bruker du [ha-paneld-sakene](https://github.com/panel-assistant/android/issues). Oppgi panelmodellen og versjonen fra panelets enhetsside, og legg ved diagnostikken du lastet ned. Dette er opplysningene som trengs for å begynne feilsøkingen. Sensitive opplysninger er allerede skjult i diagnostikken. Les den likevel før du deler den offentlig, og fjern opplysninger som fortsatt kan identifisere panelet, nettverket eller Home Assistant-oppsettet ditt.
