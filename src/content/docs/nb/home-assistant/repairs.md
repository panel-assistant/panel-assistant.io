---
title: 'Reparasjoner'
description: 'Slik løser du hvert av problemene som Panel Assistant melder om under Reparasjoner i Home Assistant.'
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Åpne **Innstillinger → System → Reparasjoner** i Home Assistant og velg meldingen fra Panel Assistant. **Les mer** åpner det aktuelle avsnittet nedenfor. Hvis det ikke finnes noe slikt avsnitt, følger du instruksjonene i reparasjonsmeldingen.

Hvis ingen av reparasjonsmeldingene forklarer problemet, kan du se [Feilsøking](/nb/manage/troubleshooting/).

<a id="remove-panel-assistant-from-panel"></a>

## Fjern Panel Assistant fra &lt;panel&gt;

Ingenting endres på panelet før du bekrefter.

- **For å beholde appen:** Velg **Behold Panel Assistant**.
- **For å fjerne appen:** Velg **Fjern Panel Assistant**, les [hva som skjer når du fjerner appen, og hvordan du installerer den på nytt](/nb/manage/removal-risks/), og velg deretter **Send inn**.

Hvis fjerningen lykkes, slettes også panelet fra Home Assistant. Hvis reparasjonsmeldingen ber deg om å tillate Home Assistant på panelet, gjør du det og bekrefter deretter fjerningen på nytt.

<a id="panel-app-too-old"></a>

## Panelappen er for gammel

Åpne **Innstillinger → System → Oppdateringer** i Home Assistant, installer appoppdateringen for dette panelet og vent til panelet kobler til igjen. Hvis det ikke tilbys noen oppdatering, følger du [veiledningen for paneler som ikke kan oppdateres](/nb/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Ikke installer en eldre versjon bare for å prøve.

<a id="old-app-needs-090"></a>

<a id="panel-still-runs-the-old-app"></a>

## Panelet kjører fortsatt den gamle appen

Panel Assistant 1.0 og nyere kan ikke migrere den gamle ha-paneld-appen automatisk. Når du bytter ut appen, blir panelet en ny enhet i Home Assistant med ny historikk.

1. Åpne **Installer** i nettgrensesnittet til den gamle appen og velg **Eksporter innstillinger**. I versjoner før 0.9.5 velger du i stedet **Eksporter pakke** under **Konfigurer**.

   Ta vare på filen før du fjerner appen. Passord og tokener utelates som standard, så noter dem du trenger igjen.

2. Les [hvilke følger det kan få for panelet å fjerne appen](/nb/manage/removal-risks/) før du endrer startskjermen. La ADB over nettverk være aktivert på port **5555** slik at Panel Assistant kan installere den nye appen.

   Ikke start panelet på nytt i tidsrommet mellom avinstalleringen av den gamle appen og installeringen av den nye. Fra enkelte startskjermer kan du ikke åpne Android-innstillingene. Dette gjelder blant annet Shelly Wall Display-paneler og Sonoff NSPanel Pro-paneler med fastvare eldre enn 4.0.0.

   Du trenger Android-innstillingene hvis panelet ikke er i Panel Assistant, eller hvis den gamle appen er eldre enn 0.9.8. Kontroller nå at du kan [åpne Android-innstillingene fra den gamle appen](/nb/manage/removal-risks/#opening-android-settings-from-ha-paneld). Hvis du ikke kan det, stopper du her og fortsetter å bruke den gamle appen.

   Hvis du brukte den gamle appen til å begrense aktiviteten i produsentens apper, åpner du siden **Installer** i den gamle appen og velger **Gjenopprett startskjermen**. I versjoner før 0.9.8 velger du i stedet **Aktiver på nytt** ved siden av hver app under **Produsentpakker** (under **Konfigurer** i versjoner før 0.9.5).

3. Fjern den gamle appen. Hvis panelet er i Panel Assistant og kjører versjon 0.9.8 eller nyere av den gamle appen, åpner du menyen **Konfigurer** for panelet i Home Assistant.

   Velg **Fjern fra dette panelet** og deretter **Send inn**. Dette avinstallerer den gamle appen og sletter panelet fra Home Assistant.

   I andre tilfeller, eller hvis fjerningen stopper med en feil du ikke får rettet, åpner du Android-innstillingene fra den gamle appen. Under Apper velger du først en annen startskjermapp som standard. Åpne deretter ha-paneld og velg **Avinstaller**.

   Hvis du ikke kan åpne Android-innstillingene, eller hvis det ikke finnes noen annen startskjermapp å velge, må du ikke avinstallere appen. Fortsett å bruke den gamle appen. Ikke tilbakestill panelet.

4. Fjern panelet fra Panel Assistant hvis det fortsatt er oppført der. Bruk deretter gjeldende versjon av Panel Assistant til å [legge til panelet](/nb/install/installing-ha-paneld/). Når du blir bedt om å velge versjon, velger du den nyeste 1.0-versjonen. Appversjon 1.1.0-rc2 og nyere kan ikke importere innstillingene fra den gamle appen.

   Fullfør paneloppsettet på siden lenken fører til. Gå deretter tilbake til Home Assistant og velg **Send inn**.

5. Åpne **Installer** i nettgrensesnittet til den nye appen, velg **Importer innstillinger…** og velg filen du eksporterte. Se gjennom endringene før du tar dem i bruk.

   MQTT-innstillingene overføres ikke. Standardinnstillingene fra den gamle appen kan erstatte de nye, så kontroller taleassistenten og entitetsfilteret under **Konfigurer**.

6. Åpne **Konfigurer → Tilkobling til Home Assistant** og velg **Koble til på nytt** ved siden av **Nettleserpålogging**. Importen kan slette deler av påloggingsinformasjonen.

   Kontroller at dashbordet lastes inn, og at panelet vises som tilkoblet i Home Assistant. Oppdater deretter automatiseringer som bruker de gamle entitetene.

<a id="panel-permissions"></a>

## Tillatelser på panelet

Enkelte panelfunksjoner virker ikke før Android gir de nødvendige tillatelsene. Dashbordet fungerer fortsatt.

1. Åpne Android-innstillinger → Apper → Panel Assistant på panelet. Gi tilgang til kamera og mikrofon og tillat varsler der disse valgene vises.
2. Under Spesiell apptilgang gir du appen tillatelse til å endre systeminnstillinger og vises over andre apper.
3. Aktiver Panel Assistant under Tilgjengelighet.
4. Gå tilbake til reparasjonsmeldingen og velg **Send inn**.

Kameratilgang er nødvendig så lenge kameraet er på. Mikrofontilgang er nødvendig så lenge kameraet eller talefunksjonen er på.

<a id="finish-setting-up"></a>

## Fullfør oppsettet

1. Kontroller at panelet er slått på og tilkoblet. Fullfør om nødvendig oppsettsveiviseren på panelet.
2. Vent til eventuelle installasjoner eller oppdateringer på panelet er fullført.
3. Åpne reparasjonsmeldingen, velg **Fullfør oppsettet nå** hvis du får valget, og velg **Send inn**.
4. Godkjenn Home Assistant på panelet hvis du blir bedt om det. Hvis Android ber om tilgang som enhetsadministrator, bekrefter du dette slik at appen kan låse skjermen.

Hvis det fortsatt mislykkes, retter du opp problemet som er beskrevet under **Dette fant kontrollen** i reparasjonsmeldingen, og prøver på nytt.

Hvis du vil la panelet være som det er, velger du **Slutt å spørre** hvis du får valget. Neste gang du starter en installasjon eller oppdatering for dette panelet, kjøres oppsettstrinnet på nytt.

<a id="panel-proximity-setup"></a>

## Oppsett av nærhetssensoren på panelet

Du kan ikke vekke panelet ved å vinke før nærhetssensoren er konfigurert. Paneler som støtter vekking ved berøring, kan fortsatt vekkes på den måten.

1. Åpne siden **Konfigurer** for dette panelet, gå til **Tilstedeværelse og vekking** og velg **Konfigurer nærhetssensor på panelet**.
2. Still deg ved panelet og følg instruksjonene på skjermen.

Hvis du ikke ønsker dette, eller hvis oppsettet ikke kan fullføres, slår du av **Vekk ved vinking** eller velger **Ignorer** i reparasjonsmeldingen.

Automatisk hvilemodus kan kreve samme oppsett når **Tilstedeværelse** er satt til **Automatisk**, **Manuell** eller **Hybrid**. Automatisk hvilemodus settes på pause til sensoren er kalibrert. På enkelte paneler kan **Automatisk** og **Hybrid** lære av berøringene dine.

<a id="dashboard-unfiltered"></a>

## Ufiltrert dashbord

Panelet laster inn alle entitetene i Home Assistant i stedet for bare dem som brukes på dashbordet.

1. Åpne dette panelet i sidefeltet i Panel Assistant og velg deretter **Entiteter** for å se hva panelet venter på.
2. Ta stilling til de merkede reglene du blir bedt om å vurdere der.
3. Hvis Home Assistant avviste påloggingen, logger du på igjen under **Konfigurer**.
4. Hvis Panel Assistant tilbyr en nyere nettlesermotor for panelet, installerer du den.

Panelet går deretter tilbake til det filtrerte dashbordet, og reparasjonsmeldingen forsvinner av seg selv.

<a id="voice-microphone-silent"></a>

## Taleassistentens mikrofon registrerer bare stillhet eller jevn bakgrunnsstøy

Panelet lytter ikke etter et aktiveringsord fordi mikrofonkontrollen bare registrerte stillhet eller jevn bakgrunnsstøy.

1. Åpne dette panelet i sidefeltet i Panel Assistant og velg deretter **Konfigurer → Taleassistent**.
2. Slå taleassistenten av og på for å kjøre en ny kontroll.
3. Hvis kontrollen fortsatt mislykkes, endrer du **Lydkilde**, en avansert innstilling på samme kort.

Reparasjonsmeldingen forsvinner når kontrollen lykkes. Den forsvinner også hvis du slår av talefunksjonen.

<a id="voice-microphone-no-audio"></a>

## Ingen lyd fra taleassistentens mikrofon

Panelet lytter ikke etter et aktiveringsord fordi mikrofonkontrollen ikke mottok lyd. Følg fremgangsmåten i [Taleassistentens mikrofon registrerer bare stillhet eller jevn bakgrunnsstøy](#voice-microphone-silent).

<a id="voice-microphone-no-audio-detail"></a>

## Ingen lyd fra taleassistentens mikrofon – feildetaljer

Mikrofonkontrollen mottok ingen lyd, og reparasjonsmeldingen viser feilen som panelet rapporterte. Følg fremgangsmåten i [Taleassistentens mikrofon registrerer bare stillhet eller jevn bakgrunnsstøy](#voice-microphone-silent).

<a id="wake-word-kept"></a>

## Aktiveringsordet er beholdt

Dette panelet har en egen modell med samme ID for aktiveringsordet og bruker derfor ikke den delte modellen. Hvis det var meningen, lar du det være som det er.

For å bruke den delte modellen åpner du panelet i Panel Assistant og velger **Konfigurer**, deretter **Aktiveringsord**. I 1.1 må du først vise de avanserte innstillingene på kortet **Stemme**.

Der importerer du .json-manifestet og .tflite-filen som hører til den delte modellen. Dette erstatter den delte kopien og kan oppdatere andre paneler.

Hvis panelet viser **Endre i Alle paneler** i stedet, følger du veiledningen for å [erstatte et delt aktiveringsord](/nb/manage/custom-wake-words/#replacing-a-shared-wake-word). Du trenger begge filene og et nytt navn på dem. Hvis du ikke har filene, lar du dette stå som det er.

<a id="wake-word-refused"></a>

## Aktiveringsord avvist

Dette panelet avviste det delte aktiveringsordet. De andre aktiveringsordene på panelet fungerer fortsatt.

1. Bruk årsaken som er oppgitt i reparasjonen, til å rette opp eller trene microWakeWord-modellen på nytt.
2. Åpne dette panelet i Panel Assistant og velg **Konfigurer**, deretter **Aktiveringsord**.
3. I 1.1 må du først vise de avanserte innstillingene på kortet **Stemme**. Importer .json-manifestet og .tflite-filen som hører sammen. Dette erstatter den delte kopien og kan oppdatere andre paneler.
4. Velg aktiveringsordet hvis du vil at panelet skal lytte etter det.

Hvis panelet viser **Endre i Alle paneler** i stedet, følger du veiledningen for å [erstatte et delt aktiveringsord](/nb/manage/custom-wake-words/#replacing-a-shared-wake-word) med de korrigerte filene. Behold det gamle aktiveringsordet til det nye fungerer. Hvis du fjerner det gamle, fjernes det fra alle paneler.

<a id="volume-number-removed"></a>

## Tallentiteten for volum er fjernet

Panelets mediespiller styrer nå volumet, og den separate tallentiteten for volum er fjernet.

1. Åpne Automatiseringer eller Skript og finn dem som er oppført i reparasjonen.
2. Erstatt handlinger som bruker number.set_value for den fjernede tallentiteten, med media_player.volume_set for panelets mediespiller.
3. Sett volume_level til en verdi mellom 0 og 1, for eksempel 0.5 for 50 %.
4. Oppdater eventuelle andre referanser til den gamle tallentiteten, lagre og kontroller at hver av dem fungerer. Ignorer deretter reparasjonen.

<a id="restart-required"></a>

## Omstart kreves

Home Assistant kjører fortsatt den forrige versjonen av Panel Assistant. Åpne reparasjonen og velg **Send inn** når du er klar til å starte Home Assistant på nytt.

<a id="panel-user-mismatch"></a>

## Brukeren samsvarer ikke med panelbrukeren

En innlogget Home Assistant-bruker ba om å få koble til som dette panelet. Velg **Send inn** bare hvis det var du som konfigurerte brukeren nevnt i reparasjonen for dette panelet. Hvis du ikke ventet denne forespørselen, lukker du dialogboksen og ignorerer reparasjonen.

Hvis panelet allerede har en annen konto, vil den kontoen ikke lenger bli godtatt når du bekrefter.

<a id="no-update-route"></a>

## Ingen tilgjengelig oppdateringsmetode

Følg [veiledningen for et panel som ikke kan oppdateres](/nb/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Gjenopprett feilsøkingstilgangen eller koble til på nytt via USB bare når veiledningen ber deg om det.

Panelet fortsetter å fungere med den nåværende appversjonen.

<a id="merged-panel-identity"></a>

## Sammenslått panelidentitet

Flere paneler oppgir samme identitet, så Home Assistant kan ikke skille dem fra hverandre.

1. Oppdater appen på alle berørte paneler slik at hvert panel oppgir sin egen identitet.
2. Slett den sammenslåtte enheten i Home Assistant. Dette sletter også enhetens kontroller, sensorer, lagringshistorikk og aktiveringsopptak, men ikke appen på panelet eller innstillingene i appen.
3. Legg til hvert panel på nytt, ett om gangen.
4. Gå gjennom eventuelle entiteter som ble deaktivert av en tidligere versjon. De gjenopprettes ikke automatisk.

<a id="installer-failure"></a>

## Feil i installasjonsprogrammet

Åpne [støtterapporten](/nb/home-assistant/support-report/#copy-the-report-instead) i reparasjonen, løs problemet som er beskrevet der, og velg deretter **Prøv på nytt**.

Før du vet hva som er installert, må du ikke starte en ny automatisk installasjon, avinstallere appen eller tilbakestille panelet. Se [gjenoppretting etter en avbrutt installasjon](/nb/manage/troubleshooting/#a-network-install-stopped-partway).

**Fjern feil** sletter rapporten og gjør ingen endringer på panelet.

<a id="installer-failure-authorization-failed"></a>

## Feil i installasjonsprogrammet: Autorisasjonen mislyktes

Installasjonen stoppet før noe ble endret på panelet. Legg til panelet på nytt med samme adresse, og godkjenn Home Assistant på panelet hvis du blir bedt om det. Hvis det mislykkes, sender du en [støtterapport](/nb/home-assistant/support-report/).

<a id="installer-failure-preflight-rejected"></a>

## Feil i installasjonsprogrammet: Forhåndskontrollen ble ikke bestått

Appen ble ikke installert fordi panelet ikke besto en kontroll. Rett opp problemet som er beskrevet i [støtterapporten](/nb/home-assistant/support-report/#copy-the-report-instead). Kontroller at du fortsatt har valgt ønsket panel og versjon, og velg deretter **Prøv på nytt**.

<a id="installer-failure-artifact-rejected"></a>

## Feil i installasjonsprogrammet: Installasjonspakken ble avvist

Appen ble ikke installert fordi versjonen ikke kunne verifiseres eller klargjøres. Rett opp problemet som er beskrevet i [støtterapporten](/nb/home-assistant/support-report/#copy-the-report-instead), og prøv deretter på nytt via reparasjonen.

<a id="installer-failure-transport-failed"></a>

## Feil i installasjonsprogrammet: Overføringen mislyktes

Home Assistant kunne ikke fullføre overføringen eller installasjonen av appen. Gjenopprett tilkoblingen til panelet og velg deretter **Prøv på nytt**. Panel Assistant kontrollerer panelet før den fortsetter.

<a id="installer-failure-install-failed"></a>

## Feil i installasjonsprogrammet: Installasjonen mislyktes

Android avviste installasjonen. Rett opp Android-feilen som er beskrevet i [støtterapporten](/nb/home-assistant/support-report/#copy-the-report-instead), og velg deretter **Prøv på nytt**.

<a id="installer-failure-launch-failed"></a>

## Feil i installasjonsprogrammet: Oppstarten mislyktes

Appen er installert, men startet ikke. Åpne Panel Assistant fra applisten på panelet og velg deretter **Prøv på nytt**. Les [støtterapporten](/nb/home-assistant/support-report/#copy-the-report-instead) hvis appen ikke åpnes.

<a id="installer-failure-health-check-failed"></a>

## Feil i installasjonsprogrammet: Tilstandskontrollen mislyktes

Home Assistant fikk ikke svar fra appen på TCP-port 8888.

1. Kontroller at panelet er slått på og koblet til det vanlige nettverket, og åpne deretter Panel Assistant på panelet.
2. Kontroller i ruteren at panelets adresse er den samme som du oppga i Home Assistant.
3. Hvis adressen stemmer, må du tillate at Home Assistant får tilgang til panelet på TCP-port 8888 i brannmuren eller nettverksreglene.
4. Legg til panelet på nytt med den nåværende adressen.
5. Hvis reparasjonen fortsatt vises etterpå, velger du **Fjern feil**.

<a id="installer-failure-ambiguous-mutation"></a>

## Feil i installasjonsprogrammet: Uvisst om panelet ble endret

Panel Assistant kan ikke avgjøre om det mislykkede forsøket endret panelet. Du må ikke avinstallere appen, slette appdata eller tilbakestille panelet for å fjerne meldingen.

Les [støtterapporten](/nb/home-assistant/support-report/#copy-the-report-instead) i reparasjonen.

Hvis Panel Assistant er installert på panelet og kan åpnes, velger du **Prøv på nytt**. Ellers må du [be om hjelp](/nb/manage/troubleshooting/#the-install-may-have-changed-the-panel) før du prøver på nytt.

<a id="installer-failure-verification-required"></a>

## Feil i installasjonsprogrammet: Verifisering kreves

Panel Assistant må kontrollere panelet før den installerer noe mer.

Du må ikke avinstallere appen, slette appdata eller tilbakestille panelet for å fjerne meldingen. Les [støtterapporten](/nb/home-assistant/support-report/#copy-the-report-instead).

Hvis Panel Assistant er installert på panelet og kan åpnes, velger du **Prøv på nytt**. Ellers må du [be om hjelp](/nb/manage/troubleshooting/#the-install-may-have-changed-the-panel) før du prøver på nytt.

<a id="installer-failure-update"></a>

## Feil i installasjonsprogrammet: Oppdatering

Home Assistant kunne ikke bekrefte at oppdateringen ble fullført. Det kan hende at appen allerede er oppdatert, mens nettlesermotoren (WebView) ikke er det. Ikke avinstaller appen eller tilbakestill panelet så lenge du er usikker.

1. Hvis reparasjonen har valget **Tillat oppdateringer**, bruker du det til å godkjenne Home Assistant på panelet.
2. Les [støtterapporten](/nb/home-assistant/support-report/#copy-the-report-instead) og rett opp tilkoblings- eller installasjonsproblemet som er beskrevet der.
3. Velg **Prøv på nytt**. Hvis bare nettlesermotoren gjenstår og appversjonen er bekreftet, installeres ikke appen på nytt.

Hvis nettlesermotoren ikke kan oppdateres, kan du se [WebView-veiledningen](/nb/hardware/guides/update-the-webview/).

<a id="installer-failure-retry-hold"></a>

## Feil i installasjonsprogrammet: Nytt forsøk satt på vent

En sikkerhetskontroll eller en uventet feil satte det nye forsøket på vent. Så lenge du er usikker på hva som er installert, må du ikke installere appen på nytt, avinstallere den eller tilbakestille panelet.

Løs problemet som er beskrevet i [støtterapporten](/nb/home-assistant/support-report/#copy-the-report-instead). Kontroller at du fortsatt har valgt ønsket panel og versjon, og velg deretter **Prøv på nytt**.

<a id="panel-address-unreachable"></a>

## Kan ikke nå panelet på den oppgitte adressen

Home Assistant kan fortsatt styre panelet, men den lagrede adressen til panelet svarer ikke lenger. Koble panelet til nettverket ditt igjen, eller [legg til det samme panelet på nytt](/nb/install/installing-ha-paneld/) med adressen det har nå. Ikke godkjenn et annet panel på den adressen.

<a id="panel-address-unverified"></a>

## Paneladressen er ikke bekreftet

Home Assistant kan fortsatt styre panelet, men kunne ikke bekrefte adressen til panelet. Koble panelet til nettverket ditt igjen, eller [legg til det samme panelet på nytt](/nb/install/installing-ha-paneld/) med adressen det har nå. Ikke godkjenn et annet panel på den adressen.

<a id="panel-identity-mismatch"></a>

## Panelets identitet stemmer ikke

Det kan være et annet panel eller en annen installasjon som svarer på adressen til dette panelet. Derfor avvises både statusinformasjon og styringskommandoer.

Sjekk panelet og adressen. Hvis panelet har fått ny adresse, legger du det til på nytt med adressen det har nå. Godkjenn aldri en annen identitet bare fordi den bruker den gamle adressen.

<a id="panel-link-shared"></a>

## Delt paneltilkobling

Panel Assistant kan ikke avgjøre hvilken eksisterende oppføring et reinstallert panel hører til. Behold oppføringene for panelene du fortsatt bruker. Fjern bare ubrukte oppføringer, eller legg til det reinstallerte panelet separat.

<a id="panel-identity-confirmation"></a>

## Bekreftelse av panelidentitet

Panel Assistant kunne ikke knytte panelene med nye identiteter til de eksisterende oppsettene deres. Sjekk navnet og adressen til hvert panel i listen. Velg **Send inn** bare hvis hvert panel i listen hører til sitt eksisterende oppsett.

<a id="installer-failure-adb-authorization"></a>

## Feil i installasjonsprogrammet: ADB-autorisasjon

1. Velg **Tillat oppdateringer** i reparasjonen og deretter **Send inn**.
2. På det angitte panelet merker du av for **Tillat alltid fra denne datamaskinen** og trykker på **Tillat**.
3. Gå tilbake til reparasjonen og velg **Prøv igjen**.

<a id="adb-update-authorization"></a>

## Autorisasjon for oppdatering via ADB

Home Assistant kan ikke oppdatere dette panelet før panelet gir tillatelse til det. Åpne reparasjonen og velg **Send inn**. På det angitte panelet merker du av for **Tillat alltid fra denne datamaskinen** og trykker på **Tillat**.

<a id="home-assistant-certificate"></a>

## Home Assistant-sertifikat

Panelet er logget inn, men kan ikke bekrefte sertifikatet på Home Assistant-adressen sin. Gjenoppretting av sertifikatet krever Panel Assistant 1.1 og en panelapp som støtter dette.

1. Hvis reparasjonen viser at gjenoppretting pågår, gir du panelet tid til å koble seg til igjen.
2. Ellers sjekker du at adressen på panelet peker til din Home Assistant-instans.
3. Sjekk at sertifikatet fortsatt er gyldig og gjelder for den adressen.
4. Hvis en omvendt proxy presenterer sertifikatet, må du gi proxyen et sertifikat som panelet allerede stoler på. Du kan også bruke en Home Assistant-adresse med et klarert sertifikat.

Enkelte paneler kan åpne administrert ADB-tilgang over nettverket igjen for å gjenopprette sertifikatet etter fem minutter uten tilkobling. De stenger tilgangen igjen når de kobler seg til på nytt.

<a id="local-https-for-new-panels"></a>

### Lokal HTTPS for nye paneler

Hvis Home Assistant bruker ukryptert HTTP, kan du legge til en egen HTTPS-adresse for nye paneler. Dette krever Panel Assistant 1.1.0-rc2 eller nyere og en panelapp som støtter det.

1. I Home Assistant åpner du **Innstillinger → Enheter og tjenester → Panel Assistant** og velger **Konfigurer** på et valgfritt panel.
2. Velg **Lokal HTTPS**, slå på **Aktiver lokal HTTPS for nye paneler** og velg **Send inn**.

Adressen bruker TCP-port 8124 på den private adressen som er oppdaget for Home Assistant. Den nåværende HTTP-porten, eksisterende klienter og konfigurerte paneler forblir uendret.

Fullfør innloggingen på et nytt panel slik at det kan bruke adressen og sertifikatet.

<a id="panel-storage-low"></a>

## Lite ledig lagringsplass på panelet

Panelet virker fortsatt, men det kan være for lite plass til neste appoppdatering.

1. Start panelet på nytt og lås det opp hvis du blir bedt om det.
2. Hvis reparasjonen fortsatt vises etter ti minutter, fjern apper du ikke bruker i panelets Android-innstillinger.

Behold Panel Assistant og appdataene på panelet. Sletting av appdata fjerner innstillingene og paringen.

<a id="another-home-assistant"></a>

## En annen Home Assistant-instans

Dette panelet er konfigurert for en annen Home Assistant-instans. Hvis du legger det til her, endres verken serveren eller kontoen som er lagret på panelet.

Hvis panelet hører til på den andre serveren, lar du innstillingene være som de er og ignorerer denne reparasjonen. Slik kobler du det til her i stedet:

1. På panelets egen skjerm åpner du **Konfigurer** og deretter **Tilkobling til Home Assistant**.
2. Skriv inn adressen til denne Home Assistant-instansen og lagre.
3. Koble til på nytt og logg inn med kontoen du vil at panelet skal bruke.

<a id="entity-filter-not-converged"></a>

## Entitetsfilteret er ikke synkronisert

Det har gått minst 30 minutter uten at panelet har godtatt den samme oppdateringen av entitetsfilteret. Dashbordet fortsetter å bruke det forrige settet med entiteter. Denne reparasjonen er tilgjengelig fra Panel Assistant 1.1.

Hvis noe på dashbordet mangler eller er utdatert, starter du panelet på nytt. Lås det opp hvis du blir bedt om det. Reparasjonen forsvinner når panelet godtar oppdateringen.

<a id="entity-filter-analysis-unavailable"></a>

## Analyse av entitetsfilteret er utilgjengelig

Panel Assistant kunne ikke lese eller analysere et dashbord. Sjekk at dashbordet åpnes i Home Assistant. Hvis statusen vedvarer, ser du etter feil i Panel Assistant under **Innstillinger → System → Logger**.

Denne statusen er tilgjengelig fra Panel Assistant 1.1.

<a id="panel-storage-writes"></a>

## Skriving til panelets lagringsmedium

Panelet fungerer fortsatt. I det siste har panelet skrevet så mye til lagringsmediet at det kan bli utslitt for tidlig. Reparasjonen viser hvor mye panelet skriver per dag, og hvilken grense som gjelder for dette panelet.

1. Installer eventuelle appoppdateringer som Home Assistant tilbyr for dette panelet. Nyere versjoner av appen skriver mindre til lagringsmediet.
2. Gå til Android-innstillingene på panelet og fjern apper du ikke bruker. Behold Panel Assistant og tilhørende data på panelet.
3. Hvis reparasjonen fortsatt vises etter en uke, åpner du den, velger **Spør utvikleren**, lar **Automatisk** være valgt og velger **Send inn**.

Én dag med mye aktivitet, for eksempel på grunn av en appoppdatering, utløser vanligvis ikke denne reparasjonen. Det kreves et høyt gjennomsnitt over tre til sju dager. Reparasjonen forsvinner av seg selv når gjennomsnittet synker. Det kan ta flere dager.

Hvis du vil se raskere om en endring hjalp, kan du sjekke **Skrevet til lagringen per dag** på enhetssiden til panelet. Verdien gjelder det siste døgnet.

Denne reparasjonen er tilgjengelig fra Panel Assistant 1.1.

<a id="home-screen-kept"></a>

## Startskjermen er beholdt

Android på dette panelet beholder sin egen startapp som startskjerm. Panel Assistant kjører fortsatt, og oppsettet er fullført. Velg **Ignorer**.

<a id="root-access-lost"></a>

## Root-tilgang mistet

Start panelet på nytt for å få tilbake root-tilgangen. Hvis panelet ikke har skjermlås, kan Home Assistant starte det på nytt fra reparasjonen. Ellers må du starte det på nytt manuelt og låse det opp.
