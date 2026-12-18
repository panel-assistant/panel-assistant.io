---
title: Meta Portal (1. generation) og Portal+ (1. generation)
description: Hardwareoplysninger om Facebook Portal og Portal+ fra 2018, den første generation på Metas Android 9-platform, forskellene mellem dem og det kendte om at køre Panel Assistant på dem.
vendor: Meta
model: Portal (1st gen), Portal+ (1st gen)
soc: Ikke offentliggjort
android: '9'
screen: 10,1 tommer, 1280 × 800; Portal+ 15,6 tommer, 1920 × 1080
support: Ikke testet
root: Ingen rootadgang dokumenteret; Meta dokumenterer en ADB-kontakt, og installation er ikke testet
webview_ships_with: 'Ikke fastslået for denne model'
webview_can_reach: 'Ikke fastslået — fabriksbegrænsningen til Meta alene er verificeret på Portal 10-inch (2. generation), ikke denne model'
released: '2018'
sold_as_note: '10,1 tommer, 1280×800-skærm i liggende format; to fuldtonehøjttalere'
covers:
  - name: 'Portal+ (1st gen)'
    note: '15,6 tommer, 1920×1080-skærm, der roterer mellem liggende og stående format; to diskanthøjttalere og en 4 tommer bashøjttaler'
evidence: [documented]
sidebar:
  label: Portal (1. generation)
  order: 5
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::note
**Ikke testet.** Ingen Portal af første generation har endnu kørt Panel Assistant. Ejere rapporterer, at begge modeller identificerer sig som `aloha`, Metas Android 9-platform. I Panel Assistant 1.1 har hver model sin egen profil, som endnu ikke er efterprøvet på en fysisk enhed. Panelappen vælger Portal-profilen, når Android rapporterer hardware `ohana`, og Portal+-profilen, når Android rapporterer både enhed og hardware `aloha`. Hvis ingen af de to profiler matcher, får en Portal af første generation profilen for Meta Portal-serien. Installation og hardwarestyring mangler stadig at blive testet på disse modeller. [Portal 10" (2. generation)](/da/hardware/panels/meta/portal-10-gen2/) bruger en anden platform.
:::

Facebook annoncerede Portal og Portal+ sammen i oktober 2018 som sine første smartskærme til videoopkald. De kom til salg i USA i november til henholdsvis $199 og $349. De deler kamera, mikrofoner og privatlivsfunktioner og kører den samme Android-baserede Meta-software. Skærm og lyd er forskellige. Sælgere angiver ofte alle generationer blot som "Portal", så kontroller udgivelsesår og skærm før køb.

<a id="how-the-two-differ"></a>

## Forskellene mellem de to

|                   | Portal (1. generation)                                                             | Portal+ (1. generation)                                            |
| ----------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Skærm             | 10,1 tommer, 1280×800, liggende                                                    | 15,6 tommer, 1920×1080 (1080p), roterer mellem liggende og stående |
| Højttalere        | To fuldtoneenheder, 10 W                                                           | To diskanthøjttalere og en 4 tommer bashøjttaler                   |
| Kamera            | 12 MP, 140° synsfelt, automatisk indramning og zoom                                | Samme                                                              |
| Mikrofoner        | Fire                                                                               | Samme                                                              |
| Privatliv         | En knap, der frakobler kamera og mikrofoner, og et objektivdæksel til at klipse på | Samme                                                              |
| Radioer           | Wi-Fi og Bluetooth                                                                 | Samme                                                              |
| Android           | 9                                                                                  | 9                                                                  |
| Processor         | Ikke offentliggjort                                                                | Ikke offentliggjort                                                |
| Introduktionspris | $199                                                                               | $349                                                               |

<a id="what-this-means-for-a-panel"></a>

## Hvad det betyder som panel

- **ADB.** Metas udviklerdokumentation opfører første generations modeller sammen med de senere modeller for kontakten <span lang="en">**Settings › Debug › ADB Enabled**</span>. Kontakten er dokumenteret for disse modeller, og installation af panelappen på dem er fortsat ikke testet. Se [Aktivering af ADB](/da/hardware/panels/meta/portal-10-gen2/#enabling-adb) for trinnene målt på en enhed af anden generation.
- **Android 9** ligger over Panel Assistants minimumskrav på Android 8.0.
- **Sensorer.** Ejere rapporterer en sensor til omgivelseslys og ingen bevægelsessensor, så opvågning ved bevægelse, som Metas software gør på anden generation, forventes ikke.
- **Portal+-foden.** Portal+-skærmen drejer på en fast fod, hvilket gør den egnet til et bord eller en hylde frem for en væg.
- **Meta-kontoen, ADB efter genstart og fabriksnulstilling.** Observationerne i [Før du køber](/da/hardware/panels/meta/portal-10-gen2/#before-you-buy) kommer fra 10" (2. generation). Kontroller disse egenskaber særskilt på en enhed af første generation.

Hvis du ejer en, er det enhedskodenavn og den Android-version, den rapporterer i panelappens diagnostik, de mest nyttige oplysninger at [indsende](https://github.com/panel-assistant/android/issues).

## Firmware

Fællesskabets undersøgelser rapporterer begge modeller af første generation på `aloha`, firmware `1041515800015050`, kerne `4.4.153+`, som testede mål for CVE-2026-43499. Se [familiens note om sikkerhed og klargøring](/da/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for mulige fordele, begrænsninger og kilden; Panel Assistant har ikke testet denne exploit uafhængigt.

Hver model har et firmwarekatalog med indekserede builds, oprindelige Meta-downloadadresser og kopier hos Internet Archive:

- [Firmware til Portal (1. generation)](/da/hardware/firmware/builds/meta-portal-10-gen1/).
- [Firmware til Portal+ (1. generation)](/da/hardware/firmware/builds/meta-portal-plus-gen1/).

<a id="sources"></a>

## Kilder

- [TechCrunch, oktober 2018](https://techcrunch.com/2018/10/08/facebook-portal/): lancering, priser, kamera, mikrofoner, Portal+'s roterende skærm og bashøjttaler, privatlivsknappen og dækslet samt Android-grundlaget.
- [GearBrain-anmeldelse](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html): skærmstørrelser og opløsninger, kamera, højttalere og Bluetooth.
- [Meta for Developers: Opsætning af Portal til Android-apps](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): ADB-proceduren og hver models Android-niveau.
