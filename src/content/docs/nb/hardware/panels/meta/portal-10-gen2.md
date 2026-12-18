---
title: Meta Portal 10" (2. generasjon)
description: Maskinvareopplysninger og kjøpsråd for Meta Portal 10" (2. generasjon), modell WD50JM. Opplysningene om smartskjermen med Qualcomm QCS605 og Android 10 er målt på en fysisk enhet som kjørte Panel Assistant uten root.
vendor: Meta
model: Portal 10" (2. generasjon), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 tommer, 1280 × 800
support: Foreløpig støtte
root: Ingen root. Metas ADB-bryter er tilstrekkelig for oppsett.
webview_ships_with: 'Meta WebView, Chromium 131.0.6778.39 på fastvare 3051355900018050'
webview_can_reach: 'Chromium 138, bare fra produsenten. Meta oppdaterte sin WebView til 16.0.1 i november 2026. Panelet godtar ingen annen implementering. Denne hovedversjonen får ikke lenger sikkerhetsrettelser for Chromium.'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (2. generasjon)
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Oppsettet og oppførselen med fabrikkfastvare på denne siden ble målt på én Portal 10" (2. generasjon) kjøpt i vanlig salg.** Den kjørte Meta-fastvaren `QKQ1.210213.001.3051355900018050` (Android 10, sikkerhetsoppdatering 2020-08-05) og Panel Assistant uten root. Portal-støtte krever panelappen i versjon 1.0 eller nyere. Ingen av disse målingene er kontrollert på andre Portal-modeller. Se [seriesiden for Meta Portal](/nb/hardware/panels/meta/) for hvordan de andre modellene håndteres.
:::

Portal 10" (2. generasjon), modell **WD50JM**, er en liggende smartskjerm på 10,1 tommer med Qualcomm QCS605, ca. 3 GB RAM, et kamera på 13 MP med egen kameralampe, to mikrofoner, én høyttaler og en fysisk personvernbryter. Panel Assistant trenger bare [ADB-bryteren](#enabling-adb) fra Meta. Panelappen installeres via USB, gjenkjenner Portal og laster sin egen maskinvareprofil. Dashbordet, kameraet, mikrofonen, aktiveringsordet, oppleste svar og lyssensoren fungerer uten root, og skjermen kan slås helt av.

Panelet fungerer godt, men har noen uvanlige forutsetninger, for det meste fra Meta. Det som er relevant før du bruker penger, står under [Før du kjøper](#before-you-buy).

:::tip
**La Meta-kontoen forbli pålogget**, fordi ADB-bryteren krever kontoens PIN-kode. **ADB-bryteren ser lik ut enten den er på eller av.** Sjekk tilstanden på datamaskinen. **Regn med å slå på ADB på nytt etter omstart.** Nettverksfeilsøkingen Panel Assistant bruker til oppdateringer, slås alltid av ved omstart. For å tilbakestille til fabrikkinnstillingene holder du inne **begge volumknappene mens du kobler til strømmen, uten at en datamaskin er koblet til via USB**.
:::

<a id="also-sold-as"></a>

## Selges også som

Meta Portal, Facebook Portal, Portal (2nd gen), Portal 10", modell WD50JM. Android rapporterer modellen `Portal`, enheten og kortet `omni`, produktet `omni_prod`, produsenten og merket `Facebook` og maskinvareplattformen `atlas`.

|            |                                                                                                                                                                                                                                  |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC        | Qualcomm **QCS605**, 8 kjerner                                                                                                                                                                                                   |
| RAM        | Ca. **3 GB** (Android rapporterer 2,85 GB)                                                                                                                                                                                       |
| Lagring    | 6,7 GB til apper og data, ca. 3,9 GB ledig etter oppsett. Ingen plass til minnekort.                                                                                                                                             |
| Skjerm     | **1280×800** liggende, 10,1 tommer, **ca. 149 ppi**, med Androids grunntetthet på 160 dpi. FocalTech-berøringskontroller med vekking ved dobbelttrykk.                                                                           |
| Android    | 10 (API 29), produksjonsbygg av typen `user`, SELinux i håndhevingsmodus, arm64-v8a                                                                                                                                              |
| WebView    | Metas egen WebView med Chromium **131** fra fabrikken og **138** etter Metas oppdatering i november 2026. Panelet godtar bare produsentens implementering. Denne hovedversjonen får ikke lenger sikkerhetsrettelser for Chromium |
| Sensorer   | **Akselerometer** og helning samt **omgivelseslys med fargemåling**. **Ingen nærhetssensor.**                                                                                                                                    |
| Kamera     | Sensor på **13 MP** øverst til venstre på skjermrammen, med en **grønn kameralampe** ved siden av. Apper som panelappen får tilgang til 1280×720.                                                                                |
| Lyd        | **To mikrofoner**, én høyttaler                                                                                                                                                                                                  |
| Personvern | **Skyvebryter med tre posisjoner**: kamera og mikrofoner på, kamera tildekket, eller kamera tildekket og mikrofoner av                                                                                                           |
| Knapper    | Volum opp og volum ned. Ingen av/på-knapp.                                                                                                                                                                                       |
| Radio      | Wi-Fi, Bluetooth med **Bluetooth Low Energy**                                                                                                                                                                                    |
| Kontakter  | **USB-C**, brukes til ADB                                                                                                                                                                                                        |
| Root       | Ingen root. Ingen `su` og ingen kjent måte å låse opp oppstartslasteren på. ADB slås på i Metas egen feilsøkingsinnstilling.                                                                                                     |
| Lansert    | 2019 (kunngjort i september, i salg i oktober)                                                                                                                                                                                   |

<a id="before-you-buy"></a>

## Før du kjøper

Ingen av punktene trenger å stå i veien for et kjøp. Det er likevel greit å kjenne til dem på forhånd.

- **Du trenger en Facebook-konto.** Du kommer ikke til Innstillinger i Metas oppsett uten å logge på. Oppsettet tilbyr Facebook eller WhatsApp. Hos oss dukket QR-koden for WhatsApp aldri opp, mens Facebook-pålogging fungerte. Du kan bruke en ny konto opprettet for panelet.
- **Kontoen må forbli pålogget.** Når du slår på ADB, blir du bedt om PIN-koden til Meta-kontoen som ble opprettet under oppsettet. Da ingen konto var pålogget, fant vi ingen måte å slå på ADB igjen, og Metas tilbakestilling via skjermen sluttet også å virke. Bare [tilbakestillingen med volumknappene](#recovery-factory-reset) fikk Portal i gang igjen. Ikke fjern kontoen eller deaktiver Metas oppsettsapp.
- **ADB forblir ikke aktivert.** Metas ADB-innstilling skal ifølge rapporter slå seg av ved hver omstart, så regn med å slå den på igjen. Tilkoblingen for nettverksfeilsøking som Panel Assistant bruker til oppdateringer, forsvant ved hver omstart vi prøvde. Det påvirker [oppdateringer](#updates).
- **Avslå nedlasting av fastvare under oppsettet hvis du kan.** Metas oppsett tilbyr å laste ned en oppdatering. Vi avslo, så alt på denne siden ble testet med fastvarebygget som er oppgitt øverst. Det er ukjent om nyere Meta-fastvare endrer ADB-tilgangen, og Meta har ikke publisert noen måte å gå tilbake til eldre fastvare på.
- **Meta avvikler Portal gradvis.** Meta sluttet å selge Portal-enheter i 2022 og har siden fjernet funksjoner. Regn med at flere av Metas tjenester, og kanskje noen påloggingsmetoder, kan slutte å virke. Panelappen er uavhengig av disse tjenestene.
- **Du trenger en datamaskin med en Chromium-basert nettleser og en USB-C-datakabel** for å installere, som på andre paneler som installeres [via USB](/nb/install/install-over-usb/).

<a id="enabling-adb"></a>

## Slå på ADB

Meta dokumenterer fremgangsmåten for alle Portal-modellene ([Meta, Portal-oppsett for Android-apper](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)).

1. Åpne **Settings › Debug** på Portal.
2. Trykk på **ADB Enabled**, og oppgi Meta-kontoens PIN-kode når du blir bedt om det.
3. Koble Portal til datamaskinen via USB-C.
4. Første gang trykker du på **Allow** på Portal for å godkjenne datamaskinen.

:::caution
**ADB Enabled ser helt likt ut enten ADB er på eller av, og hvert trykk veksler mellom tilstandene.** Skjermen på Portal viser ikke hvilken tilstand den er i. Du kan bare bekrefte det på datamaskinen, ved at Portal dukker opp i nettleserens liste over USB-enheter eller i `adb devices`. Hvis den ikke vises, trykker du én gang til og sjekker igjen før du eventuelt trykker på nytt.
:::

Det finnes ingen verifisert måte å slå på ADB over nettverket på TCP-port 5555 uten datamaskin. Bruk USB-metoden ovenfor først. Metas ADB-bryter alene gir ingen verifisert installasjonsmåte over nettverket. USB-installasjonsprogrammet klargjør nettverksfeilsøking for senere oppdateringer. Root er ikke nødvendig.

<a id="installing-panel-assistant"></a>

## Installer Panel Assistant

Installer panelappen fra Home Assistant med [USB-installasjonsprogrammet](/nb/install/install-over-usb/). Koble Portal til datamaskinen via USB-C og slå på ADB som beskrevet ovenfor. Du trenger Panel Assistant til å installere, koble til og oppdatere appen. På Portal-enheten vi testet, fullførte installasjonsprogrammet som vanlig. Appen åpnet skjermbildet for dashbordoppsett og valgte riktig profil for Portal 10" (2. generasjon) selv ved første oppstart.

Ved installasjon på Portal gjør Panel Assistant også panelappen til startskjerm, gir mikrofontillatelse og slår av Metas skjermsparer og feltet som åpnes ved å sveipe opp. Ingen av disse endringene kan gjøres i Metas egen Innstillinger-app. Første gang du slår på kameraet, ber Portal om kameratillatelse på skjermen.

Du kan velge **zoomnivået for dashbordet**. Dashbordet vises større ved Portal-skjermens opprinnelige tetthet enn på andre liggende paneler. Profilen setter **Zoom (%)** til **85** som standard, slik at Androids egne skjermbilder fortsatt er skarpe. Du kan endre verdien i innstillingene for [innebygd visning](/nb/manage/built-in-renderer/) hvis du foretrekker en annen størrelse.

Deretter [legger du til panelet](/nb/install/installing-ha-paneld/) i Panel Assistant som vanlig.

<a id="what-works"></a>

## Hva som fungerer

- **Dashbordet** vises jevnt i Metas egen WebView (Chromium 131 og, siden Metas oppdatering i november 2026, også 138).
- **Kamera.** Kameraet er av som standard, som på alle paneler, og slås på fra kortet **Kamera** (Camera) på fanen Konfigurer. Deretter leverer det en videostrøm på 1280×720 og stillbilder til Home Assistant. Den grønne kameralampen på Portal lyser mens kameraet er i bruk.
- **Mikrofoner, aktiveringsord og oppleste svar.** Panelet gjenkjente aktiveringsordet, og talepipelinen i Home Assistant svarte gjennom høyttaleren på Portal. Se [stemmeassistenten](/nb/manage/voice-assistant/).
- **Omgivelseslys**, inkludert farge, er tilgjengelig fra en vanlig Android-sensor til adaptiv lysstyrke og Home Assistant.
- **Skjermen kan slås helt av uten root.** Panelappen slår av skjermen gjennom Androids vanlige tidsavbrudd for hvilemodus, slik at bakbelysningen blir helt mørk. Hvis du bare setter lysstyrken til null på Portal, er bildet fortsatt synlig. Hvis tidsavbruddet ikke slår av skjermen, prøver appen først Androids skjermlås for enhetsadministratorer. Hvis ingen av metodene virker, dimmer appen skjermen.
- **Vekking.** Skjermen vekkes av et dobbelttrykk eller av Metas egen bevegelsesregistrering når noen beveger seg i nærheten.
- Knappen **Startskjerm** (Launcher) i panelappens navigasjon åpner appens egen startapp. Profilen hopper over Metas startapp, som viser en urskive i stedet for en appliste.

<a id="current-limitations"></a>

## Gjeldende begrensninger

- **Automatisk skjermhvile** er av som standard, og vi anbefaler å la funksjonen være av. Portal har ingen nærhetssensor, så panelappen vet ikke om noen står foran den. Da skjermen gikk i hvile etter en periode uten berøring, ble den slått av mens noen satt foran panelet. Metas bevegelsesregistrering vekket skjermen igjen, om og om igjen. Den reagerer på all bevegelse, også når noen går forbi, og vekket av og til skjermen mens ingen var i rommet. Andre apper kan ikke lese signalet, så panelappen kan ikke bruke det som et signal om tilstedeværelse. Du kan fortsatt slå skjermen av og på fra Home Assistant.
- **To kameraindikatorer.** Panelappen viser sin egen indikator øverst midt på skjermen når kameraet er på, mens kameralinsen og den grønne kameralampen på Portal sitter øverst til venstre. Indikatoren på skjermen er overflødig her og kan ikke slås av.
- **Metas volumkontroll endrer ikke medievolumet**, som brukes til oppleste svar og kunngjøringer. Medievolumet kan være null til å begynne med, slik at du ikke hører det første svaret. Bruk **Panelvolum** (Panel volume) på panelet eller volumentiteten i Home Assistant. Metas volumkontroll påvirker det ikke.
- **De fleste Android-innstillingene er utilgjengelige.** Meta har erstattet Androids Innstillinger-app med sin egen, forenklede app. Panel Assistant angir de innstillingene panelappen trenger under installasjonen. Andre Android-innstillinger kan ikke endres på selve panelet.

:::danger
**Ikke deaktiver Metas oppsettsapp (`com.facebook.alohaapps.devicesetup`) eller fjern Meta-kontoen.** Da kontoen var fjernet og appen deaktivert, mistet Portal-enheten vi testet, både ADB-bryteren og Metas tilbakestilling fra skjermen. Bare [tilbakestillingen med volumknappene](#recovery-factory-reset) fikk den i gang igjen. La kontoen og Metas innstillings- og oppsettsapper være.
:::

<a id="updates"></a>

## Oppdateringer

Portal kan ikke installere appoppdateringer selv, fordi det krever root. Panel Assistant oppdaterer den derfor via nettverksfeilsøking, som Portal slår av ved hver omstart, også etter et strømbrudd. Når det skjer, fortsetter panelet å virke med versjonen det har, og Home Assistant viser en reparasjon, som beskrevet i [Oppdateringer og gjenoppretting](/nb/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

For at Panel Assistant skal kunne oppdatere panelet igjen, slår du på [ADB](#enabling-adb), kobler Portal til datamaskinen via USB og starter USB-installasjonsprogrammet fra Home Assistant. Se [Et panel som ikke kan oppdateres](/nb/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Installasjonsprogrammet installerer ingenting på en Portal som allerede har appen. Det slår på nettverksfeilsøking igjen slik at Panel Assistant kan oppdatere den. Etter oppdateringen sjekker du at Portal fortsatt åpner dashbordet som sin [startskjerm](#installing-panel-assistant).

<a id="privacy"></a>

## Personvern

Portal er fortsatt en Meta-enhet med Metas programvare. Panelappen endrer ikke dette. Opplysningene nedenfor er målinger fra den testede enheten. De dekker ingen fullstendig gjennomgang.

**Metas programvare.** I løpet av ca. 25 minutter etter tilbakestilling til fabrikkinnstillingene lastet alle Metas apper til sammen opp ca. 3 MB. Metas tjenester for kameraanalyse og tilstedeværelse sendte under 0,05 MB hver. Kontinuerlig videoopplasting ville gitt langt større datamengder, og vi så ingen videoopplasting i denne perioden. Testen var kort og utelukker ikke sporadiske opplastinger. Flere Meta-tjenester holder tilkoblinger til Metas servere åpne. Metas systemprogramvare logger analysehendelser, blant annet hver bruk av personvernbryteren og tilstanden til kameralampen.

**Metas kameraanalyse tenner ikke den grønne lampen.** Metas egen registrering av bevegelse og tilstedeværelse følger med i rommet gjennom en egen, begrenset kamerastrøm som kjører kontinuerlig uten å tenne kameralampen. Det grønne lyset viser bare aktiviteten til kamerastrømmen andre apper bruker. Panelappen kan ikke åpne Metas analysestrøm, så den grønne lampen lyser hver gang panelappen bruker kameraet.

**Personvernbryteren virker for panelappen.** Når bryteren står i posisjonen som dekker kameraet, rapporterer Android at kameraet er utilgjengelig, og panelappens kamera slutter å levere bilder. I posisjonen som slår av mikrofonen, hørte panelappens stemmeassistent ingenting. I versjon 1.0 følger panelappen Metas personvernhendelse sammen med Androids dempestatus og kan vise at mikrofonen er dempet. Denne rapporteringen er ennå ikke verifisert når bryteren flyttes fysisk, eller når systemet startes med mikrofonen på.

**Panelappen.** Kameraet er av til du slår det på. Når det er på, er strømmen tilgjengelig for klienter på lokalnettet ditt, med lyd fra rommet der mikrofontilgang er tillatt. Assist og entitetene i Home Assistant bruker din egen Home Assistant-tilkobling.

<a id="recovery-factory-reset"></a>

## Gjenoppretting med fabrikkinnstillinger

Du kan tilbakestille Portal med knappene uten Metas apper, fungerende skjerm eller ADB.

1. Koble fra strømmen, og **koble fra eventuell USB-kabel til en datamaskin**.
2. Hold inne **begge volumknappene** og koble til strømmen igjen. Fortsett å holde knappene inne til Portal viser at den sletter data.

Tilbakestillingen sletter alt, også panelappen og innstillingene. Gå deretter gjennom Metas oppsett igjen, [slå på ADB](#enabling-adb) og [installer Panel Assistant](#installing-panel-assistant).

:::caution
**Med en USB-kabel til en datamaskin tilkoblet tilbakestiller denne knappekombinasjonen ikke Portal.** Den starter i stedet Qualcomms nødnedlastingsmodus, og datamaskinen viser en Qualcomm USB-enhet. Ingenting endres i denne modusen. Koble fra strømmen for å avslutte modusen, koble fra USB-kabelen og prøv igjen.
:::

<a id="firmware"></a>

## Fastvare

Brukernes undersøkelser rapporterer at denne modellen med `omni`, fastvare `3051355900018050` og kjerne `4.9.227-perf+` er testet for CVE-2026-43499. Se [sikkerhetsmerknaden og merknaden om oppsett på seriesiden](/nb/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for mulige fordeler, begrensninger og kilden. Panel Assistant har ikke testet utnyttelsen uavhengig.

Se [fastvarekatalogen for Portal 10" (2. generasjon)](/nb/hardware/firmware/builds/meta-portal-10-gen2/) for indekserte bygg, Metas opprinnelige nedlastingsadresser og kopier i Internet Archive.

<a id="source"></a>

## Kilde

[Meta for Developers: Portal-oppsett for Android-apper](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) beskriver ADB-fremgangsmåten og lister modellene Meta støtter.
