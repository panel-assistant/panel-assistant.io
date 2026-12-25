---
title: Meta Portal (1. generation) og Portal+ (1. generation)
description: Facebook Portal og Portal+ fra 2018 med Android 9, forskellene mellem dem og hvordan du prøver Panel Assistant.
vendor: Meta
model: Portal (1st gen), Portal+ (1st gen)
soc: Qualcomm Snapdragon 835 (MSM8998)
android: '9'
screen: 10,1 tommer, 1280 × 800; Portal+ 15,6 tommer, 1920 × 1080
support: Ikke testet
root: Ingen rootadgang dokumenteret; Meta dokumenterer en ADB-kontakt, og installation er ikke testet
webview_ships_with: 'Ikke fastslået for denne model'
webview_can_reach: 'Kun producentens version: Firmwaren accepterer kun Metas WebView. Det fremgår af firmwaren, men er endnu ikke bekræftet på en enhed. Det er ikke fastslået, hvilken WebView-version Meta senest har gjort tilgængelig for denne model'
released: '2018'
sold_as_note: '10,1 tommer, 1280×800-skærm i liggende format; to fuldtonehøjttalere'
covers:
  - name: 'Portal+ (1st gen)'
    note: '15,6 tommer, 1920×1080-skærm, der roterer mellem liggende og stående format; to diskanthøjttalere og en 4-tommers bashøjttaler'
evidence: [documented]
sidebar:
  label: Portal (1. generation)
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Ikke testet.** Ingen har endnu kørt Panel Assistant på en Portal eller Portal+ af første generation (2018). Installation og hardwarestyring mangler stadig at blive testet.

<a id="if-you-want-to-try-one"></a>

## Hvis du vil prøve en af modellerne

1. Tjek [udgivelsesår og skærm](/da/hardware/panels/meta/#models-and-support), før du køber. 10" (2. generation) har samme skærmstørrelse, men er mærket **WD50JM** og har en skydeknap med tre positioner til beskyttelse af privatlivet.
2. Læs [Før du køber](/da/hardware/panels/meta/portal-10-gen2/#before-you-buy) om Meta-kontoen og ADB efter genstart samt vejledningen til [fabriksnulstilling](/da/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset). Oplysningerne gælder 10" (2. generation), som har anden hardware, så tjek hvert punkt på din egen enhed.
3. Slå **Indstillinger › Fejlfinding › ADB aktiveret** til, så din computer kan installere appen. Meta dokumenterer denne indstilling for begge modeller. Følg [trinnene til aktivering af ADB](/da/hardware/panels/meta/portal-10-gen2/#enabling-adb), som er efterprøvet på en enhed af anden generation.
4. Prøv [installation via USB](/da/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant). Det er ikke testet på disse modeller.
5. [Indsend en hardwarerapport](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) med enhedens kodenavn og Android-version fra panelappens diagnostik.

<a id="how-the-two-differ"></a>

## Forskellene mellem de to

|            | Portal (1. generation)                                                             | Portal+ (1. generation)                                    |
| ---------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Skærm      | 10,1 tommer, 1280×800, liggende                                                    | 15,6 tommer, 1920×1080, roterer mellem liggende og stående |
| Højttalere | To fuldtoneenheder, 10 W                                                           | To diskanthøjttalere og en 4-tommers bashøjttaler          |
| Kamera     | 12 MP, 140° synsfelt                                                               | Samme                                                      |
| Mikrofoner | Fire                                                                               | Samme                                                      |
| Privatliv  | En knap, der frakobler kamera og mikrofoner, og et objektivdæksel til at klipse på | Samme                                                      |
| Radioer    | Wi-Fi og Bluetooth                                                                 | Samme                                                      |
| Processor  | Qualcomm Snapdragon 835 (MSM8998)                                                  | Samme                                                      |

Portal+ har en fast fod, så den egner sig til et skrivebord eller en hylde, men ikke til en væg.

<a id="what-to-expect"></a>

## Hvad du kan forvente

- **Android.** Begge kører Android 9, som ligger over Panel Assistants minimumskrav på 8.0.
- **Sensorer.** Ejere rapporterer, at der er en sensor til omgivelseslys, men ingen bevægelsessensor, så du skal ikke forvente, at skærmen vågner ved bevægelse.
- **Profiler.** Panel Assistant 1.1 har en profil til hver model. Profilerne er endnu ikke bekræftet på en fysisk enhed. Ejere rapporterer, at begge modeller identificerer sig som `aloha`, så panelappen tjekker også hardwarenavnet:

| Android rapporterer                           | Profil                  |
| --------------------------------------------- | ----------------------- |
| Hardware `ohana`                              | Portal (1. generation)  |
| Både enhed og hardware `aloha`                | Portal+ (1. generation) |
| Ingen af delene på en Portal af 1. generation | Meta Portal-serien      |

## Firmware

Builds og downloads til hver model:

- [Portal (1. generation)](/da/hardware/firmware/builds/meta-portal-10-gen1/)
- [Portal+ (1. generation)](/da/hardware/firmware/builds/meta-portal-plus-gen1/)

Ifølge fællesskabets undersøgelser er en exploit, CVE-2026-43499, testet på begge modeller med firmware `1041515800015050`. Panel Assistant har ikke brug for denne exploit, bruger den ikke og har heller ikke testet den. Se [builds, risici og kilde](/da/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Kilder

- [TechCrunch, oktober 2018](https://techcrunch.com/2018/10/08/facebook-portal/)
- [GearBrain-anmeldelse](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)
- [Meta: Opsætning af Portal til Android-apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)
