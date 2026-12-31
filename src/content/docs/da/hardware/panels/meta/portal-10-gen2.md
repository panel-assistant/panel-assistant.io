---
title: 'Meta Portal 10" (2. generation)'
description: 'Hardwareoplysninger og købsråd om Meta Portal 10" (2. generation), model WD50JM. Smartskærmen har en Qualcomm QCS605 og kører Android 10. Målingerne er foretaget på en fysisk enhed med Panel Assistant uden root.'
vendor: Meta
model: 'Portal 10" (2. generation), WD50JM'
soc: Qualcomm QCS605
android: '10'
screen: '10,1 tommer, 1280 × 800'
support: 'Foreløbig understøttelse'
root: 'Ingen root. Metas ADB-kontakt er tilstrækkelig til opsætningen'
webview_ships_with: 'Meta WebView, Chromium 131.0.6778.39 på firmware 3051355900018050'
webview_can_reach: 'Chromium 138, kun fra producenten. Meta opdaterede sin WebView til 16.0.1 i november 2026. Panelet accepterer ingen anden WebView-udbyder. Denne hovedversion modtager ikke længere sikkerhedsrettelser til Chromium.'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: 'Portal 10" (2. generation)'
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Portal 10" (2. generation), model **WD50JM**, fungerer som Home Assistant-panel uden root. Log ind med Facebook, og [slå ADB til](#enabling-adb), så computeren kan installere appen. [Installér derefter via USB](#installing-panel-assistant).

Understøttelse af Portal kræver panelappen i version 1.0 eller nyere.

:::caution
**Forbliv logget ind på Meta-kontoen, og slå ikke Metas opsætningsapp (`com.facebook.alohaapps.devicesetup`) fra.** Uden dem forsvandt både ADB-kontakten og Metas mulighed for at nulstille til fabriksindstillingerne via skærmen på den Portal, vi testede. Kun [nulstilling med knapperne](#recovery-factory-reset) fik den til at virke igen, og det sletter alt.
:::

<a id="enabling-adb"></a>

## Slå ADB til

Du skal bruge en computer med Chrome, Edge eller en anden Chromium-baseret browser og et USB-C-datakabel.

1. Log ind med Facebook under Metas opsætning. Afvis download af firmware, hvis du kan. Meta har ikke offentliggjort nogen metode til at gå tilbage til den tidligere version.
2. Åbn **Indstillinger › Fejlfinding** på Portal.
3. Tryk én gang på **ADB aktiveret**. Indtast PIN-koden til den Meta-konto, du loggede ind med, når du bliver bedt om det.
4. Tilslut Portal til computeren via USB-C.
5. Tryk på **Tillad** på Portal første gang. Hvis du bruger USB-installationsprogrammet, vises beskeden, når du har trykket på **Find mit panel**.

**ADB aktiveret ser ens ud, uanset om ADB er slået til eller fra, og hvert tryk skifter tilstanden.** Kontrollér status ved at starte [USB-installationsprogrammet](/da/install/install-over-usb/) og trykke på **Find mit panel**. Hvis Portal ikke er på listen, skal du trykke én gang til på **ADB aktiveret** og kontrollere igen.

Hvis panelappen allerede er installeret, skal du i stedet for trin 2 og 3 trykke på **Startskærm** i appens navigation, åbne **Udviklerindstillinger** og slå **USB-fejlfinding** til.

Der er ingen verificeret måde at slå netværksfejlfinding (ADB via dit netværk) til uden en computer.

<a id="installing-panel-assistant"></a>

## Installér Panel Assistant

1. Start [USB-installationsprogrammet](/da/install/install-over-usb/) fra Home Assistant.
2. Når opsætningsskærmen til betjeningspanelet vises på Portal, skal du [tilføje panelet](/da/install/installing-ha-paneld/) i Panel Assistant.

Installationsprogrammet gør panelappen til startskærm og giver den adgang til mikrofon og kamera. Det deaktiverer også Metas pauseskærm og bjælken til at stryge op på.

Det forsøger også at slå Androids pakkekontrol fra. Hvis det lykkes, holder Portal op med at kontrollere, om nye apps er signeret af Meta.

Hvis betjeningspanelet har den forkerte størrelse, skal du ændre **Zoom (%)** i indstillingerne for [den indbyggede visningsmotor](/da/manage/built-in-renderer/).

<a id="before-you-buy"></a>

## Før du køber

- **Du skal have en Facebook-konto.** Du kan godt oprette en ny konto til panelet. Login med WhatsApp virkede ikke for os.
- **Kontoen skal forblive logget ind.** Uden den fandt vi ingen måde at slå ADB til igen.
- **ADB forbliver ikke slået til.** Ifølge rapporter slår ADB sig selv fra ved hver genstart, og vi mistede netværksfejlfinding ved hver genstart. Almindelige [opdateringer](#updates) kræver ingen af delene.
- **Meta udfaser Portal.** Metas tjenester og muligvis også loginmetoder kan holde op med at virke.

Hvis du vil have USB-fejlfinding slået til igen efter hver genstart, skal du aktivere **Hold USB-ADB slået til**. Du finder indstillingen på panelets side **Konfigurér** under de avancerede indstillinger for **System**.

<a id="what-works"></a>

## Det virker

Vi testede én almindelig butikskøbt Portal uden root med firmware `QKQ1.210213.001.3051355900018050` (sikkerhedsrettelse 2020-08-05). Den er siden blevet opdateret til firmware `3051392000021050`, og appen fungerer stadig på den.

- **Betjeningspanel:** Kører jævnt.
- **Kamera:** Slået fra som standard. Slå det til på kortet **Kamera** under Konfigurér.
- **Stemme:** Mikrofonerne, aktiveringsordet og talte svar virker med [stemmeassistenten](/da/manage/voice-assistant/).
- **Omgivelseslys:** Lysstyrke og farve.
- **Slukket skærm:** Bagbelysningen slukker helt.
- **Vækning:** Dobbelttryk på skærmen. Bevægelse i nærheden vækker den også.

<a id="current-limitations"></a>

## Aktuelle begrænsninger

- **Lad automatisk dvale være slået fra som standard.** Ellers kan skærmen blive ved med at slukke og tænde igen, mens du er foran den.
- **Det første talte svar kan være lydløst.** Medielydstyrken kan starte på nul. Indstil den med panelets entitet **Medieafspiller** i Home Assistant.
- **Metas app Indstillinger skjuler Androids egen.** For at åbne Androids indstillinger skal du trykke på **Startskærm** i panelappens navigation og derefter på **Indstillinger**.
- **I versioner af panelappen før 1.1.0-rc2 kan appens kameraindikator på skærmen ikke slås fra.**

<a id="updates"></a>

## Opdateringer

Start opdateringen fra Home Assistant. Hvis Androids installationsdialog bliver stående på Portals skærm, skal du trykke på **Installér**. Fra version 1.0 virker opdateringer efter en genstart uden root eller netværksfejlfinding.

Hvis panelappen ikke har tilladelse til at installere opdateringer, viser Home Assistant en reparation, når Portal er genstartet. Fra 1.1.0-rc2 vises der også en reparation, hvis Androids pakkekontrol afviser en opdatering. I begge tilfælde skal du gøre følgende:

1. Slå [ADB](#enabling-adb) til, og tilslut Portal til computeren via USB.
2. Start USB-installationsprogrammet fra Home Assistant som beskrevet i [et panel, der ikke kan opdateres](/da/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Det slår netværksfejlfinding til igen, så opdateringen kan køre.
3. Start opdateringen igen, og kontrollér derefter, at Portal stadig åbner betjeningspanelet som startskærm.

<a id="privacy"></a>

## Privatliv

En Portal kører stadig Metas software. Dette var ikke en fuldstændig gennemgang.

- **Metas kameraanalyse kører uden at tænde den grønne indikator.** Metas bevægelses- og tilstedeværelsesregistrering overvåger hele tiden rummet via en særskilt, reduceret kamerastream.
- **Den grønne indikator lyser, hver gang panelappen bruger kameraet.** Appen kan ikke åbne Metas stream.
- **Metas apps kontakter Meta.** De uploadede ca. 3 MB på ca. 25 minutter efter en nulstilling til fabriksindstillinger. Vi så ingen videoupload, men testen var for kort til at udelukke det.
- **Meta logger aktivitet,** herunder brug af skydeknappen til beskyttelse af privatlivet og kameraindikatorens tilstand.
- **Skydeknappen til beskyttelse af privatlivet virker for panelappen.** Når kameraet er dækket, får appen ingen billeder. Da skydeknappen stod i positionen med mikrofonerne slået fra, opfangede stemmeassistenten ingen lyd.
- **Fra version 1.0 melder appen, at mikrofonen er slået fra i den position.** Vi har ikke kontrolleret dette i Home Assistant.
- **Panelappens kamerastream er tilgængelig på dit lokale netværk, mens kameraet er slået til.** Den indeholder lyd fra rummet, hvis mikrofonadgang er tilladt.

<a id="recovery-factory-reset"></a>

## Gendannelse ved nulstilling til fabriksindstillinger

Nulstillingen sletter alt, herunder panelappen og dens indstillinger. Den virker uden Metas apps, en fungerende skærm eller ADB. En ny opsætning kræver login hos Meta, så nulstil ikke en Portal, der virker.

1. Afbryd strømmen, og **fjern et eventuelt USB-kabel til computeren**.
2. Hold **begge lydstyrkeknapper** nede, og sæt strømmen til igen. Bliv ved med at holde knapperne nede, indtil Portal viser, at den er ved at slette.
3. Gennemfør Metas opsætning igen, [slå ADB til](#enabling-adb), og [installér Panel Assistant](#installing-panel-assistant).

Hvis Portal vises på en computer som en Qualcomm USB-enhed, er nulstillingen ikke startet. Intet er ændret. Start igen fra trin 1.

<a id="specifications"></a>

## Specifikationer

Sælges også som Meta Portal, Facebook Portal, Portal (2. generation) og Portal 10". Android rapporterer modellen `Portal` og enheden `omni`.

|           |                                                                                                   |
| --------- | ------------------------------------------------------------------------------------------------- |
| SoC       | Qualcomm **QCS605**, 8 kerner                                                                     |
| RAM       | Ca. **3 GB**                                                                                      |
| Lager     | 6,7 GB til apps og data, ca. 3,9 GB ledige efter opsætning. Ingen kortlæser til hukommelseskort   |
| Skærm     | **1280×800** liggende, 10,1 tommer                                                                |
| Android   | 10 (API 29), arm64-v8a                                                                            |
| Sensorer  | Accelerometer og hældning, omgivelseslys med farve. **Ingen nærhedssensor**                       |
| Kamera    | **13 MP**. Apps får tilbudt 1280×720                                                              |
| Lyd       | To mikrofoner, én højttaler                                                                       |
| Privatliv | Skydeknap med tre positioner: alt slået til, kamera dækket, kamera dækket og mikrofoner slået fra |
| Knapper   | Kun lydstyrke. Ingen tænd/sluk-knap                                                               |
| Radioer   | Wi-Fi, Bluetooth med Bluetooth Low Energy                                                         |
| Root      | Ingen. Ingen kendt metode til at låse bootloaderen op                                             |

## Firmware

[Firmwarekataloget](/da/hardware/firmware/builds/meta-portal-10-gen2/) viser builds og downloads. Bootloaderen er låst, så du kan ikke flashe et firmwarebillede. Læs om fællesskabets undersøgelser af denne firmware under [CVE-2026-43499](/da/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant har ikke selv testet resultaterne.
