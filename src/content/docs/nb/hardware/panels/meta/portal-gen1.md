---
title: Meta Portal (1. generasjon) og Portal+ (1. generasjon)
description: Facebook Portal og Portal+ fra 2018 med Android 9, forskjellene mellom dem og hvordan du kan prøve Panel Assistant.
vendor: Meta
model: Portal (1. gen.), Portal+ (1. gen.)
soc: Qualcomm Snapdragon 835 (MSM8998)
android: '9'
screen: 10,1 tommer, 1280 × 800; Portal+ 15,6 tommer, 1920 × 1080
support: Ikke testet
root: Ingen dokumentert root-tilgang; Meta dokumenterer en ADB-bryter, og installasjon er ikke testet
webview_ships_with: 'Ikke fastslått for denne modellen'
webview_can_reach: 'Kun fra leverandøren: Fastvaren godtar bare Metas WebView. Dette er lest ut av fastvaren og ennå ikke bekreftet på en fysisk enhet. Det er ikke fastslått hvilken versjon som er den nyeste Meta tilbyr for denne modellen'
released: '2018'
sold_as_note: '10,1-tommers skjerm, 1280×800 i liggende format; to fulltonehøyttalere'
covers:
  - name: 'Portal+ (1st gen)'
    note: '15,6-tommers skjerm, 1920×1080, som kan dreies mellom liggende og stående format; to diskanthøyttalere og en 4-tommers basshøyttaler'
evidence: [documented]
sidebar:
  label: Portal (1. gen.)
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Ikke testet.** Ingen har ennå kjørt Panel Assistant på en Portal eller Portal+ av første generasjon (2018). Installasjon og maskinvarekontroller må fortsatt testes.

<a id="if-you-want-to-try-one"></a>

## Hvis du vil prøve en av modellene

1. Sjekk [lanseringsår og skjerm](/nb/hardware/panels/meta/#models-and-support) før du kjøper. 10-tommersmodellen (2. gen.) har samme skjermstørrelse, men er merket **WD50JM** og har en skyvebryter for personvern med tre posisjoner.
2. Les om Meta-kontoen og ADB etter omstart under [før du kjøper](/nb/hardware/panels/meta/portal-10-gen2/#before-you-buy), og se fremgangsmåten for [tilbakestilling til fabrikkinnstillinger](/nb/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset). Opplysningene gjelder 10-tommersmodellen (2. gen.), som har annen maskinvare, så sjekk hvert punkt på din egen enhet.
3. Slå på **Innstillinger › Feilsøking › ADB aktivert** slik at datamaskinen kan installere appen. Meta dokumenterer denne innstillingen for begge modellene. Følg [fremgangsmåten for ADB](/nb/hardware/panels/meta/portal-10-gen2/#enabling-adb), som er kontrollert på en enhet av andre generasjon.
4. Prøv [installasjon via USB](/nb/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). Dette er ikke testet på disse modellene.
5. [Send inn en maskinvarerapport](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) med enhetens kodenavn og Android-versjon fra diagnostikken i panelappen.

<a id="how-the-two-differ"></a>

## Forskjellene mellom de to

|            | Portal (1. gen.)                                                                 | Portal+ (1. gen.)                                             |
| ---------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Skjerm     | 10,1 tommer, 1280×800, liggende                                                  | 15,6 tommer, 1920×1080, kan dreies mellom liggende og stående |
| Høyttalere | To fulltoneelementer, 10 W                                                       | To diskanthøyttalere og en 4-tommers basshøyttaler            |
| Kamera     | 12 MP, 140° synsfelt                                                             | Samme                                                         |
| Mikrofoner | Fire                                                                             | Samme                                                         |
| Personvern | En knapp som kobler fra kamera og mikrofoner, samt et linsedeksel som klemmes på | Samme                                                         |
| Trådløst   | Wi-Fi og Bluetooth                                                               | Samme                                                         |
| Prosessor  | Qualcomm Snapdragon 835 (MSM8998)                                                | Samme                                                         |

Portal+ har en fast sokkel og passer derfor på et skrivebord eller en hylle, ikke på veggen.

<a id="what-to-expect"></a>

## Hva du kan forvente

- **Android.** Begge kjører Android 9, som er over minstekravet på Android 8.0 for Panel Assistant.
- **Sensorer.** Eiere oppgir at begge har en sensor for omgivelseslys, men ingen bevegelsessensor. Du bør derfor ikke regne med at skjermen våkner ved bevegelse.
- **Profiler.** Panel Assistant 1.1 har en profil for hver modell. Profilene er ennå ikke bekreftet på en fysisk enhet. Eiere oppgir at begge modellene identifiserer seg som `aloha`, så panelappen sjekker også maskinvarenavnet:

| Android rapporterer                               | Profil               |
| ------------------------------------------------- | -------------------- |
| Maskinvare `ohana`                                | Portal (1. gen.)     |
| Både enhet og maskinvare `aloha`                  | Portal+ (1. gen.)    |
| Ingen av delene på en Portal av første generasjon | Meta Portal-familien |

<a id="firmware"></a>

## Fastvare

Fastvarebygg og nedlastinger for hver modell:

- [Portal (1. gen.)](/nb/hardware/firmware/builds/meta-portal-10-gen1/)
- [Portal+ (1. gen.)](/nb/hardware/firmware/builds/meta-portal-plus-gen1/)

Forskere i brukermiljøet rapporterer at de har testet en metode for å utnytte sårbarheten CVE-2026-43499 på begge modellene med fastvare `1041515800015050`. Panel Assistant verken trenger eller bruker metoden og har heller ikke testet den. Se [fastvarebygg, risikoer og kilde](/nb/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Kilder

- [TechCrunch, oktober 2018](https://techcrunch.com/2018/10/08/facebook-portal/)
- [GearBrain-anmeldelse](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)
- [Meta: Portal-oppsett for Android-apper](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)
