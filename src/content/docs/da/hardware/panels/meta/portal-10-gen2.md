---
title: 'Meta Portal 10" (2. generation)'
description: 'Hardwareoplysninger og købsråd om Meta Portal 10" (2. generation), model WD50JM. En Qualcomm QCS605-smartskærm med Android 10, målt på en fysisk enhed med Panel Assistant uden root.'
vendor: Meta
model: 'Portal 10" (2. generation), WD50JM'
soc: Qualcomm QCS605
android: '10'
screen: '10,1 tommer, 1280 × 800'
support: 'Foreløbig understøttelse'
root: 'Ingen root. Metas ADB-kontakt er tilstrækkelig til opsætningen'
webview_ships_with: 'Meta WebView, Chromium 131.0.6778.39 på firmware 3051355900018050'
webview_can_reach: 'Chromium 138, kun fra producenten. Meta opdaterede sin WebView til 16.0.1 i november 2026. Panelet accepterer ingen anden implementering. Denne hovedversion modtager ikke længere sikkerhedsrettelser til Chromium.'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: 'Portal 10" (2. generation)'
  order: 1
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

:::note
**Opsætningen og funktionerne på denne side blev målt med fabriksfirmware på én Portal 10" (2. generation) købt i almindelig handel**, med Metas firmware `QKQ1.210213.001.3051355900018050` (Android 10, sikkerhedsrettelse 2020-08-05) og Panel Assistant uden root. Understøttelse af Portal kræver panelappen i version 1.0 eller nyere. Oplysningerne her er ikke kontrolleret på andre Portal-modeller. Se [siden om Meta Portal-serien](/da/hardware/panels/meta/) for at se, hvordan de øvrige modeller håndteres.
:::

Portal 10" (2. generation), model **WD50JM**, er en liggende smartskærm på 10,1 tommer med Qualcomm QCS605, ca. 3 GB RAM, et kamera på 13 MP med egen kameraindikator, to mikrofoner, en højttaler og en fysisk skydeknap til beskyttelse af privatlivet. Panel Assistant behøver kun Metas [ADB-kontakt](#enabling-adb). Panelappen installeres via USB, genkender Portal og indlæser sin egen hardwareprofil. Betjeningspanelet, kameraet, mikrofonen, aktiveringsordet, talte svar, lyssensoren og fuld slukning af skærmen fungerer alle uden root.

Det er et godt panel med nogle usædvanlige vilkår, som for det meste skyldes Meta. Læs om dem i [Før du køber](#before-you-buy), inden du bruger penge på panelet.

:::tip
**Lad Meta-kontoen forblive logget ind.** ADB-kontakten kræver kontoens PIN-kode. **Kontakten ser ens ud, uanset om ADB er slået til eller fra.** Kontrollér status på computeren. **Regn med at skulle slå ADB til igen efter genstart.** Netværksfejlfinding, som Panel Assistant bruger til opdateringer, bevares aldrig efter en genstart. For at nulstille til fabriksindstillinger skal du holde **begge lydstyrkeknapper nede, mens du tilslutter strømmen, uden at en computer er tilsluttet via USB**.
:::

<a id="also-sold-as"></a>

## Sælges også som

Meta Portal, Facebook Portal, Portal (2nd gen), Portal 10", model WD50JM. Android rapporterer modellen `Portal`, enhed og kort `omni`, produkt `omni_prod`, producent og mærke `Facebook` og hardwareplatformen `atlas`.

|           |                                                                                                                                                                                                                                        |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC       | Qualcomm **QCS605**, 8 kerner                                                                                                                                                                                                          |
| RAM       | Ca. **3 GB** (Android rapporterer 2,85 GB)                                                                                                                                                                                             |
| Lager     | 6,7 GB til apps og data, ca. 3,9 GB ledig efter opsætning. Ingen plads til hukommelseskort                                                                                                                                             |
| Skærm     | **1280×800** liggende, 10,1 tommer, **ca. 149 ppi**, med Androids grundtæthed på 160 dpi. FocalTech-touchcontroller med vækning ved dobbelttryk                                                                                        |
| Android   | 10 (API 29), produktionsbuild af typen `user`, SELinux i håndhævende tilstand, arm64-v8a                                                                                                                                               |
| WebView   | Metas egen WebView med Chromium **131** fra fabrikken og **138** efter Metas opdatering i november 2026. Panelet accepterer kun producentens implementering. Denne hovedversion modtager ikke længere sikkerhedsrettelser til Chromium |
| Sensorer  | **Accelerometer** og hældning, **omgivelseslys med farve**. **Ingen nærhedssensor**                                                                                                                                                    |
| Kamera    | **13 MP** øverst til venstre i rammen med en **grøn kameraindikator** ved siden af. Apps som panelappen får tilbudt 1280×720                                                                                                           |
| Lyd       | **To mikrofoner**, én højttaler                                                                                                                                                                                                        |
| Privatliv | **Skydeknap med tre positioner**. Kamera og mikrofoner slået til, kamera dækket, samt kamera dækket og mikrofoner slået fra                                                                                                            |
| Knapper   | Lydstyrke op og ned. Ingen tænd/sluk-knap                                                                                                                                                                                              |
| Radioer   | Wi-Fi, Bluetooth med **Bluetooth Low Energy**                                                                                                                                                                                          |
| Stik      | **USB-C**, bruges til ADB                                                                                                                                                                                                              |
| Root      | Ingen. Ingen `su`, og ingen kendt metode til at låse bootloaderen op. ADB kommer fra Metas egen indstilling Debug                                                                                                                      |
| Udgivet   | 2019 (præsenteret i september, til salg i oktober)                                                                                                                                                                                     |

<a id="before-you-buy"></a>

## Før du køber

Ingen af disse forhold behøver at afholde dig fra at købe en Portal, men det er lettere, hvis du kender dem på forhånd.

- **Du skal have en Facebook-konto.** Metas opsætning giver først adgang til indstillingerne efter login. Den tilbyder Facebook eller WhatsApp. I vores test kom WhatsApps QR-kode aldrig frem, mens Facebook-login virkede. Du kan godt oprette en ny konto til panelet.
- **Kontoen skal forblive logget ind.** For at slå ADB til bliver du bedt om PIN-koden til Meta-kontoen, der blev oprettet under opsætningen. Uden en konto logget ind fandt vi ingen måde at slå ADB til igen. Metas nulstilling på skærmen holdt også op med at virke. Kun [nulstilling med knapperne](#recovery-factory-reset) fik Portal til at virke igen. Fjern ikke kontoen, og slå ikke Metas opsætningsapp fra.
- **ADB forbliver ikke slået til.** Ifølge rapporter slår Metas ADB-indstilling sig selv fra ved hver genstart. Regn med at skulle slå den til igen. Fejlfindingsforbindelsen over netværket, som Panel Assistant bruger til opdateringer, gik tabt ved hver genstart, vi prøvede. Det har betydning for [opdateringer](#updates).
- **Afvis download af firmware under opsætningen, hvis du kan.** Metas opsætning tilbyder at hente en opdatering. Vi afviste den, så alt på denne side er testet på det firmwarebuild, der er angivet øverst. Det vides ikke, om nyere firmware fra Meta ændrer adgangen til ADB, og Meta offentliggør ingen måde at vende tilbage til den tidligere version på.
- **Meta udfaser Portal.** Meta stoppede salget i 2022 og har siden fjernet funktioner. Regn med, at flere af Metas tjenester og muligvis nogle loginmetoder holder op med at virke. Panelappen er ikke afhængig af dem.
- **En computer med en Chromium-baseret browser og et USB-C-datakabel** er nødvendige til installationen, som for alle paneler, der installeres [via USB](/da/install/install-over-usb/).

<a id="enabling-adb"></a>

## Slå ADB til

Meta dokumenterer fremgangsmåden for alle Portal-modeller i [opsætning af Portal til Android-apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/).

1. Åbn **Settings › Debug** på Portal.
2. Tryk på **ADB Enabled**, og indtast Meta-kontoens PIN-kode, når du bliver bedt om det.
3. Tilslut Portal til computeren via USB-C.
4. Tryk på **Allow** på Portal første gang for at godkende computeren.

:::caution
**Punktet ADB Enabled ser helt ens ud, uanset om ADB er slået til eller fra. Hvert tryk skifter tilstanden.** Portals skærm viser ikke, om ADB er slået til. Det kan kun verificeres på computeren, hvor Portal skal vises på browserens liste over USB-enheder eller i `adb devices`. Hvis den ikke vises, skal du trykke én gang mere og kontrollere igen.
:::

Der er ingen verificeret måde at slå netværks-ADB til på TCP-port 5555 uden en computer. Brug først USB-metoden ovenfor. Metas ADB-kontakt alene er ikke en verificeret vej til installation over netværket. USB-installationsprogrammet klargør netværksfejlfinding til senere opdateringer. Der kræves ingen root.

<a id="installing-panel-assistant"></a>

## Installér Panel Assistant

Installér panelappen fra Home Assistant med [USB-installationsprogrammet](/da/install/install-over-usb/). Sørg for, at Portal er tilsluttet computeren via USB-C, og at ADB er slået til som beskrevet ovenfor. Panel Assistant bruges til at installere, tilslutte og opdatere appen og er derfor påkrævet. På den testede Portal gennemførte installationsprogrammet normalt. Appen åbnede på opsætningsskærmen til betjeningspanelet og valgte selv profilen Portal 10" (2. generation) ved første opstart.

På en Portal klargør Panel Assistant også panelet under installationen. Den gør panelappen til startskærm, tildeler mikrofontilladelse og slår Metas pauseskærm og bjælken til stryg op fra. Ingen af delene kan ændres i Metas egen app Indstillinger. Når du tænder kameraet første gang, bliver du bedt om kameratilladelse på Portals skærm.

Du vælger selv **betjeningspanelets zoom**. Med Portals oprindelige tæthed vises betjeningspanelet større end på andre liggende paneler. Profilen sætter som standard **Zoom (%)** til **85**, så Androids egne skærmbilleder står skarpt. Skift værdien under [den indbyggede visningsmotor](/da/manage/built-in-renderer/), hvis du foretrækker en anden størrelse.

[Tilføj derefter panelet](/da/install/installing-ha-paneld/) i Panel Assistant som normalt.

<a id="what-works"></a>

## Det virker

- **Betjeningspanelet** kører jævnt i Metas egen WebView (Chromium 131 og siden Metas opdatering i november 2026 også 138).
- **Kamera.** Det er slået fra som standard ligesom på andre paneler. Slå det til på kortet **Kamera** under Konfigurér. Det leverer derefter en stream på 1280×720 og stillbilleder til Home Assistant. Portals grønne kameraindikator lyser, mens kameraet er i brug.
- **Mikrofoner, aktiveringsord og talte svar.** Aktiveringsordet blev genkendt, og Home Assistants stemmeforløb svarede via Portals højttaler. Se [stemmeassistent](/da/manage/voice-assistant/).
- **Omgivelseslys**, herunder farve, måles med en almindelig Android-sensor til brug for adaptiv lysstyrke og Home Assistant.
- **Skærmen kan slukkes helt uden root.** Panelappen bruger Androids egen tidsgrænse for dvale, så bagbelysningen slukker helt frem for at gå ned på det laveste niveau. Ved en lysstyrke på nul kan billedet stadig ses på Portal. Hvis tidsgrænsen ikke virker, prøver appen først Androids skærmlås via enhedsadministrator. Appen dæmper skærmen, hvis ingen af metoderne virker.
- **Vækning.** Et dobbelttryk på skærmen vækker den. Det gør Metas egen bevægelsesregistrering også, når nogen bevæger sig i nærheden.
- **Knappen Startskærm** i panelappens navigation åbner appens egen appstarter. Profilen springer Metas startapp over, fordi den viser et ur frem for en liste over apps.

<a id="current-limitations"></a>

## Aktuelle begrænsninger

- **Sluk skærmen automatisk** er slået fra som standard, og vi anbefaler at lade funktionen være slået fra. Portal har ingen nærhedssensor, så panelappen kan ikke afgøre, om der sidder nogen foran den. Efter en periode uden berøring slukkede dvalefunktionen skærmen, selvom en person sad ved panelet. Metas bevægelsesregistrering vækkede den derefter igen, og det gentog sig. Bevægelsesregistreringen vækker skærmen ved enhver bevægelse, også når nogen går forbi. Den vækkede af og til skærmen, uden at nogen var i rummet. Andre apps kan ikke aflæse registreringen, så panelappen kan ikke bruge den som signal om tilstedeværelse. Du kan stadig tænde og slukke skærmen fra Home Assistant.
- **To kameraindikatorer.** Panelappen viser sin egen kameraindikator øverst i midten af skærmen, mens Portals linse og grønne kameraindikator sidder øverst til venstre. Indikatoren på skærmen er overflødig her og kan ikke slås fra.
- **Metas skydeknap til lydstyrke ændrer ikke medielydstyrken**, som bruges til talte svar og meddelelser. Medielydstyrken kan starte på nul, så det første svar ikke kan høres. Justér den med panelets indstilling **Panelets lydstyrke** eller dets lydstyrkeentitet i Home Assistant. Metas skydeknap ændrer den ikke.
- **De fleste Android-indstillinger er utilgængelige.** Meta har erstattet Androids app Indstillinger med sin egen, der har færre muligheder. Panel Assistant indstiller det, panelappen har brug for, under installationen. Andre Android-indstillinger kan ikke ændres på selve panelet.

:::danger
**Slå ikke Metas opsætningsapp (`com.facebook.alohaapps.devicesetup`) fra, og fjern ikke Meta-kontoen.** Da kontoen var fjernet, og appen var slået fra, mistede den testede Portal både adgangen til ADB-kontakten og Metas nulstilling på skærmen. Kun [nulstilling med knapperne](#recovery-factory-reset) fik den til at virke igen. Lad Metas konto, indstillinger og opsætningsapps være.
:::

<a id="updates"></a>

## Opdateringer

En Portal kan ikke selv installere opdateringer til appen, fordi det kræver root. Panel Assistant opdaterer den derfor via netværksfejlfinding. Portal slår netværksfejlfinding fra ved hver genstart, også efter en strømafbrydelse. Panelet fortsætter med den installerede version, og Home Assistant viser en reparation som beskrevet i [Opdateringer og gendannelse](/da/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

For at lade Panel Assistant opdatere den igen skal du slå [ADB](#enabling-adb) til, tilslutte Portal til computeren via USB og starte USB-installationsprogrammet fra Home Assistant. Se [et panel, der ikke kan opdateres](/da/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Installationsprogrammet installerer intet på en Portal, der allerede har appen. Det slår netværksfejlfinding til igen, så Panel Assistant kan opdatere appen. Kontrollér efter opdateringen, at Portal stadig åbner betjeningspanelet som [startskærm](#installing-panel-assistant).

<a id="privacy"></a>

## Privatliv

En Portal forbliver en Meta-enhed med Metas software. Det ændrer panelappen ikke. Nedenfor beskriver vi målingerne på den testede enhed. De udgør ikke en fuldstændig gennemgang.

**Metas software.** I løbet af ca. 25 minutter efter nulstilling til fabriksindstillinger uploadede Metas apps tilsammen ca. 3 MB. Metas tjenester til kameraanalyse og tilstedeværelsesregistrering sendte hver mindre end 0,05 MB. En løbende videoupload ville fylde langt mere. Vi så derfor ingen videoupload i perioden. Testen var kort og udelukker ikke lejlighedsvise uploads. Flere Meta-tjenester holder forbindelser til Metas servere åbne. Metas systemsoftware registrerer analysehændelser, herunder hver brug af skydeknappen til beskyttelse af privatlivet og kameraindikatorens tilstand.

**Metas kameraanalyse tænder ikke den grønne indikator.** Metas egen bevægelses- og tilstedeværelsesregistrering overvåger rummet via en særskilt, reduceret kamerastream, der kører kontinuerligt uden at tænde kameraindikatoren. Den grønne indikator viser kun brug af den kamerastream, som andre apps kan bruge. Panelappen kan ikke åbne Metas analysestream, så når panelappen bruger kameraet, lyser den grønne indikator.

**Skydeknappen til beskyttelse af privatlivet virker for panelappen.** I positionen, der dækker kameraet, melder Android kameraet utilgængeligt, og panelappens kamera holder op med at levere billeder. Da vi slog mikrofonen fra med skydeknappen, opfangede panelappens stemmeassistent ingen lyd. I version 1.0 følger panelappen Metas privatlivshændelse sammen med Androids status for afbrudt mikrofonlyd og kan vise, at mikrofonen er slået fra. Denne rapportering er endnu ikke verificeret ved fysiske skift af skydeknappen eller ved opstart med mikrofonen slået til.

**Panelappen.** Kameraet er slået fra, indtil du aktiverer det. Når det er aktiveret, kan klienter på dit lokale netværk tilgå streamen, inklusive lyd fra rummet, hvis mikrofonadgang er tilladt. Assist og Home Assistant-entiteterne bruger din egen Home Assistant-forbindelse.

<a id="recovery-factory-reset"></a>

## Gendannelse ved nulstilling til fabriksindstillinger

Du kan nulstille Portal med knapperne uden adgang til Metas apps, en fungerende skærm eller ADB.

1. Afbryd strømmen, og **fjern et eventuelt USB-kabel til computeren**.
2. Hold **begge lydstyrkeknapper** nede, sæt strømmen til igen, og bliv ved med at holde knapperne nede, indtil Portal viser, at den er ved at slette.

Nulstillingen sletter alt, herunder panelappen og dens indstillinger. Gennemfør derefter Metas opsætning igen, [slå ADB til](#enabling-adb), og [installér Panel Assistant](#installing-panel-assistant).

:::caution
**Hvis et USB-kabel til en computer er tilsluttet, nulstiller samme knapkombination ikke Portal.** Den starter i stedet Qualcomms downloadtilstand til nødsituationer, som vises på computeren som en Qualcomm USB-enhed. Der ændres intet i den tilstand. Afbryd strømmen for at forlade den, fjern USB-kablet, og prøv igen.
:::

## Firmware

I brugernes undersøgelser er denne model rapporteret som afprøvet for CVE-2026-43499 med enhedskodenavnet `omni`, firmware `3051355900018050` og kerne `4.9.227-perf+`. Se [seriens afsnit om sikkerhed og opsætning](/da/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for mulige fordele, begrænsninger og kilden. Panel Assistant har ikke selv testet, om sårbarheden kan udnyttes.

Se [firmwarekataloget for Portal 10" (2. generation)](/da/hardware/firmware/builds/meta-portal-10-gen2/) for indekserede builds, Metas oprindelige downloadadresser og kopier i Internet Archive.

<a id="source"></a>

## Kilde

[Meta for Developers om opsætning af Portal til Android-apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) beskriver ADB-fremgangsmåden og angiver de understøttede modeller.
