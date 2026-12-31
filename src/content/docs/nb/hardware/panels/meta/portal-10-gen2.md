---
title: Meta Portal 10" (2. generasjon)
description: Maskinvareopplysninger og kjøpsråd for Meta Portal 10" (2. generasjon), modell WD50JM. Smartskjermen har Qualcomm QCS605 og Android 10. Målingene er gjort på en fysisk enhet som kjørte Panel Assistant uten root.
vendor: Meta
model: Portal 10" (2. generasjon), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 tommer, 1280 × 800
support: Foreløpig støtte
root: Ingen root. Metas ADB-bryter er tilstrekkelig for oppsett.
webview_ships_with: 'Meta WebView, Chromium 131.0.6778.39 på fastvare 3051355900018050'
webview_can_reach: 'Chromium 138, bare fra produsenten. Meta oppdaterte sin WebView til 16.0.1 i november 2026. Panelet godtar ingen annen WebView-leverandør. Denne hovedversjonen får ikke lenger sikkerhetsrettelser for Chromium.'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (2. generasjon)
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Portal 10" (2. generasjon), modell **WD50JM**, fungerer som et Home Assistant-panel uten root. Logg på med Facebook, og [slå på ADB](#enabling-adb) slik at datamaskinen kan installere appen. Deretter [installerer du via USB](#installing-panel-assistant).

Portal-støtte krever versjon 1.0 eller nyere av panelappen.

:::caution
**La Meta-kontoen forbli pålogget, og ikke deaktiver Metas oppsettsapp (`com.facebook.alohaapps.devicesetup`).** Uten dem forsvant både ADB-bryteren og muligheten til å tilbakestille til fabrikkinnstillingene via Metas skjermmeny på Portal-enheten vi testet. Bare [tilbakestillingen med volumknappene](#recovery-factory-reset) fikk den i gang igjen, og den sletter alt.
:::

<a id="enabling-adb"></a>

## Slå på ADB

Du trenger en datamaskin med Chrome, Edge eller en annen Chromium-basert nettleser og en USB-C-datakabel.

1. Logg på med Facebook under Metas oppsett. Avslå nedlasting av fastvare hvis du kan. Meta har ikke publisert noen måte å gå tilbake til en eldre versjon på.
2. Åpne **Innstillinger › Feilsøking** på Portal.
3. Trykk én gang på **ADB aktivert**. Oppgi PIN-koden til Meta-kontoen du logget på med, når du blir bedt om det.
4. Koble Portal til datamaskinen via USB-C.
5. Første gang trykker du på **Tillat** på Portal. Hvis du bruker USB-installasjonsprogrammet, vises meldingen etter at du har trykket på **Finn panelet mitt**.

**ADB aktivert ser helt likt ut enten ADB er på eller av, og hvert trykk veksler mellom tilstandene.** For å sjekke starter du [USB-installasjonsprogrammet](/nb/install/install-over-usb/) og trykker på **Finn panelet mitt**. Hvis Portal ikke vises i listen, trykker du én gang til på **ADB aktivert** og sjekker igjen.

Hvis panelappen allerede er installert, gjør du følgende i stedet for trinn 2 og 3. Trykk på **Appstarter** i appens navigasjon, åpne **Utvikleralternativer** og slå på **USB-feilsøking**.

Det finnes ingen verifisert måte å slå på nettverksfeilsøking (ADB over nettverket ditt) uten en datamaskin.

<a id="installing-panel-assistant"></a>

## Installer Panel Assistant

1. Start [USB-installasjonsprogrammet](/nb/install/install-over-usb/) fra Home Assistant.
2. Når skjermbildet for dashbordoppsett vises på Portal, [legger du til panelet](/nb/install/installing-ha-paneld/) i Panel Assistant.

Installasjonsprogrammet gjør panelappen til startskjerm og gir den tilgang til mikrofonen og kameraet. Det slår også av Metas skjermsparer og feltet som åpnes ved å sveipe opp.

Det prøver også å slå av Androids pakkekontroll. Hvis det lykkes, slutter Portal å kontrollere at nye apper er signert av Meta.

Hvis dashbordet har feil størrelse, endrer du **Zoom (%)** i innstillingene for [innebygd visning](/nb/manage/built-in-renderer/).

<a id="before-you-buy"></a>

## Før du kjøper

- **Du trenger en Facebook-konto.** Du kan bruke en ny konto opprettet for panelet. Pålogging med WhatsApp fungerte ikke for oss.
- **Kontoen må forbli pålogget.** Uten en pålogget konto fant vi ingen måte å slå på ADB igjen på.
- **ADB forblir ikke aktivert.** Ifølge rapporter slås ADB av ved hver omstart, og vi mistet nettverksfeilsøkingen hver gang vi startet på nytt. Vanlige [oppdateringer](#updates) krever ingen av delene.
- **Meta avvikler Portal gradvis.** Metas tjenester og kanskje også påloggingsmetodene kan slutte å virke.

Hvis du vil at USB-feilsøking skal slås på igjen etter hver omstart, slår du på **Hold USB-ADB på**. Du finner valget på panelets **Konfigurer**-side under avanserte innstillinger for **System**.

<a id="what-works"></a>

## Hva som fungerer

Vi testet én butikkjøpt Portal uten root med fastvare `QKQ1.210213.001.3051355900018050` (sikkerhetsoppdatering 2020-08-05). Den er siden oppdatert til fastvare `3051392000021050`, og appen fungerer fortsatt på den.

- **Dashbord:** fungerer uten hakking.
- **Kamera:** av som standard. Slå det på fra kortet **Kamera** under Konfigurer.
- **Tale:** mikrofonene, aktiveringsordet og oppleste svar fungerer med [stemmeassistenten](/nb/manage/voice-assistant/).
- **Omgivelseslys:** lysstyrke og farge.
- **Avslått skjerm:** bakbelysningen blir helt mørk.
- **Vekking:** dobbelttrykk på skjermen. Bevegelse i nærheten vekker den også.

<a id="current-limitations"></a>

## Gjeldende begrensninger

- **La automatisk skjermhvile være av, slik den er som standard.** Skjermen kan slå seg av mens du står foran den, og så våkne igjen, om og om igjen.
- **Det første oppleste svaret kan være lydløst.** Medievolumet kan være null til å begynne med. Still det inn med panelets **Mediespiller**-entitet i Home Assistant.
- **Metas Innstillinger-app skjuler Androids egen.** For å åpne Androids innstillinger trykker du på **Appstarter** i panelappens navigasjon og deretter på **Innstillinger**.
- **I versjoner av panelappen før 1.1.0-rc2 kan ikke appens kameraindikator på skjermen slås av.**

<a id="updates"></a>

## Oppdateringer

Start oppdateringen fra Home Assistant. Hvis Androids spørsmål om installasjon blir stående på Portal-skjermen, trykker du på **Installer**. Fra versjon 1.0 fungerer oppdateringer etter en omstart uten root eller nettverksfeilsøking.

Hvis panelappen ikke har tillatelse til å installere oppdateringer, viser Home Assistant en reparasjon etter at Portal har startet på nytt. Fra 1.1.0-rc2 vises det også en reparasjon hvis Androids pakkekontroll avviser en oppdatering. I begge tilfeller:

1. Slå på [ADB](#enabling-adb) og koble Portal til datamaskinen via USB.
2. Start USB-installasjonsprogrammet fra Home Assistant som beskrevet i [Et panel som ikke kan oppdateres](/nb/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Det slår på nettverksfeilsøking igjen slik at oppdateringen kan kjøres.
3. Start oppdateringen på nytt, og sjekk deretter at Portal fortsatt åpner dashbordet som startskjerm.

<a id="privacy"></a>

## Personvern

Portal kjører fortsatt Metas programvare. Vi gjorde ingen fullstendig gjennomgang.

- **Metas kameraanalyse kjører uten at den grønne lampen lyser.** Metas registrering av bevegelse og tilstedeværelse overvåker rommet kontinuerlig gjennom en egen, begrenset kamerastrøm.
- **Den grønne lampen lyser hver gang panelappen bruker kameraet.** Appen kan ikke åpne Metas kamerastrøm.
- **Metas apper kontakter Meta.** De lastet opp ca. 3 MB i løpet av ca. 25 minutter etter en tilbakestilling til fabrikkinnstillingene. Vi så ingen videoopplasting, men testen var for kort til å utelukke det.
- **Meta logger aktivitet,** blant annet bruk av personvernbryteren og tilstanden til kameralampen.
- **Personvernbryteren virker for panelappen.** Når kameraet er tildekket, får appen ingen bilder. Da bryteren sto i posisjonen som slår av mikrofonene, hørte stemmeassistenten ingenting.
- **Fra versjon 1.0 rapporterer appen at mikrofonen er dempet når bryteren står i den posisjonen.** Vi har ikke kontrollert dette i Home Assistant.
- **Panelappens kamerastrøm er tilgjengelig på lokalnettet ditt mens kameraet er på.** Den inkluderer lyd fra rommet når mikrofontilgang er tillatt.

<a id="recovery-factory-reset"></a>

## Gjenoppretting ved tilbakestilling til fabrikkinnstillingene

Tilbakestillingen sletter alt, også panelappen og innstillingene. Den fungerer uten Metas apper, fungerende skjerm eller ADB. Du må logge på hos Meta for å sette opp Portal på nytt, så ikke tilbakestill en Portal som fungerer.

1. Koble fra strømmen, og **koble fra alle USB-kabler som er koblet til en datamaskin**.
2. Hold inne **begge volumknappene** og koble til strømmen igjen. Fortsett å holde knappene inne til Portal viser at den sletter data.
3. Gå gjennom Metas oppsett igjen, [slå på ADB](#enabling-adb) og [installer Panel Assistant](#installing-panel-assistant).

Hvis Portal vises som en Qualcomm USB-enhet på en datamaskin, startet ikke tilbakestillingen. Ingenting er endret. Begynn på nytt fra trinn 1.

<a id="specifications"></a>

## Spesifikasjoner

Selges også som Meta Portal, Facebook Portal, Portal (2. generasjon) og Portal 10". Android rapporterer modellen `Portal` og enheten `omni`.

|            |                                                                                                    |
| ---------- | -------------------------------------------------------------------------------------------------- |
| SoC        | Qualcomm **QCS605**, 8 kjerner                                                                     |
| RAM        | Ca. **3 GB**                                                                                       |
| Lagring    | 6,7 GB til apper og data, ca. 3,9 GB ledig etter oppsett. Ingen minnekortplass                     |
| Skjerm     | **1280×800** liggende, 10,1 tommer                                                                 |
| Android    | 10 (API 29), arm64-v8a                                                                             |
| Sensorer   | Akselerometer og helningssensor. Sensor for omgivelseslys med fargemåling. **Ingen nærhetssensor** |
| Kamera     | **13 MP**. Apper får tilgang til 1280×720                                                          |
| Lyd        | To mikrofoner, én høyttaler                                                                        |
| Personvern | Skyvebryter med tre posisjoner: alt på, kamera tildekket, kamera tildekket og mikrofoner av        |
| Knapper    | Bare volumknapper. Ingen av/på-knapp                                                               |
| Radio      | Wi-Fi, Bluetooth med Bluetooth Low Energy                                                          |
| Root       | Ingen root. Ingen kjent måte å låse opp oppstartslasteren på                                       |

<a id="firmware"></a>

## Fastvare

[Fastvarekatalogen](/nb/hardware/firmware/builds/meta-portal-10-gen2/) viser bygg og nedlastinger. Oppstartslasteren er låst, så du kan ikke skrive et fastvarebilde til enheten. Se [CVE-2026-43499](/nb/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for brukermiljøets undersøkelser av denne fastvaren. Panel Assistant har ikke testet dette.
