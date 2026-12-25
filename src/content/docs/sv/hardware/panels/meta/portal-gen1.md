---
title: Meta Portal (1:a gen.) och Portal+ (1:a gen.)
description: Facebook Portal och Portal+ från 2018 med Android 9, skillnaderna mellan dem och hur du testar Panel Assistant.
vendor: Meta
model: Portal (1:a gen.), Portal+ (1:a gen.)
soc: Qualcomm Snapdragon 835 (MSM8998)
android: '9'
screen: 10,1 tum, 1280 × 800; Portal+ 15,6 tum, 1920 × 1080
support: Otestad
root: Ingen root dokumenterad. Meta dokumenterar en ADB-inställning och installationen är otestad
webview_ships_with: 'Inte fastställt för denna modell'
webview_can_reach: 'Endast från tillverkaren: Den fasta programvaran godtar bara Metas WebView. Detta framgår av den fasta programvaran men har ännu inte kontrollerats på en enhet. Det är inte fastställt vilken som är den senaste versionen Meta erbjuder för denna modell'
released: '2018'
sold_as_note: '10,1 tum, 1280×800 i liggande format; två bredbandshögtalare'
covers:
  - name: 'Portal+ (1st gen)'
    note: '15,6 tum, 1920×1080, kan vridas mellan liggande och stående format; två diskanthögtalare och en 4-tums bashögtalare'
evidence: [documented]
sidebar:
  label: Portal (1:a gen.)
  order: 5
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

**Otestad.** Ingen har ännu kört Panel Assistant på en Portal eller Portal+ av första generationen (2018). Installation och hårdvarustyrning behöver fortfarande testas.

<a id="if-you-want-to-try-one"></a>

## Om du vill testa en av modellerna

1. Kontrollera [lanseringsår och skärm](/sv/hardware/panels/meta/#models-and-support) före köp. 10-tumsmodellen (2:a gen.) har samma skärmstorlek men är märkt **WD50JM** och har ett integritetsreglage med tre lägen.
2. Läs [före köp](/sv/hardware/panels/meta/portal-10-gen2/#before-you-buy) om Meta-kontot och ADB efter omstart samt anvisningarna för [fabriksåterställning](/sv/hardware/panels/meta/portal-10-gen2/#recovery-factory-reset). Informationen gäller 10-tumsmodellen (2:a gen.), som har annan hårdvara, så kontrollera varje punkt på din enhet.
3. Aktivera **Inställningar › Felsökning › ADB aktiverat** så att datorn kan installera appen. Meta dokumenterar inställningen för båda modellerna. Följ [anvisningarna för ADB](/sv/hardware/panels/meta/portal-10-gen2/#enabling-adb), som har kontrollerats på en enhet av andra generationen.
4. Prova [installation via USB](/sv/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant), som ännu inte har testats på dessa modeller.
5. [Skicka in en hårdvarurapport](https://github.com/panel-assistant/ha-integration/issues/new?template=owner_hardware_report.md) med enhetens kodnamn och Android-version från panelappens diagnostik.

<a id="how-the-two-differ"></a>

## Skillnader mellan modellerna

|            | Portal (1:a gen.)                                                                    | Portal+ (1:a gen.)                                       |
| ---------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| Skärm      | 10,1 tum, 1280×800, liggande                                                         | 15,6 tum, 1920×1080, vridbar mellan liggande och stående |
| Högtalare  | Två bredbandselement, 10 W                                                           | Två diskanthögtalare och en 4-tums bashögtalare          |
| Kamera     | 12 MP, 140° synfält                                                                  | Samma                                                    |
| Mikrofoner | Fyra                                                                                 | Samma                                                    |
| Integritet | En knapp som kopplar bort kameran och mikrofonerna samt ett linsskydd som kläms fast | Samma                                                    |
| Radio      | Wi-Fi och Bluetooth                                                                  | Samma                                                    |
| Processor  | Qualcomm Snapdragon 835 (MSM8998)                                                    | Samma                                                    |

Portal+ har en fast sockel och passar därför på ett skrivbord eller en hylla, men inte på en vägg.

<a id="what-to-expect"></a>

## Vad du kan förvänta dig

- **Android.** Båda kör Android 9, vilket är över Panel Assistants minimikrav på 8.0.
- **Sensorer.** Ägare rapporterar en sensor för omgivningsljus men ingen rörelsesensor, så räkna inte med att skärmen väcks vid rörelse.
- **Profiler.** Panel Assistant 1.1 har en profil för varje modell. Profilerna har ännu inte bekräftats på någon enhet. Ägare rapporterar att båda modellerna identifierar sig som `aloha`, så panelappen kontrollerar även hårdvarunamnet:

| Android rapporterar                           | Profil               |
| --------------------------------------------- | -------------------- |
| Hårdvara `ohana`                              | Portal (1:a gen.)    |
| Enhet och hårdvara `aloha`                    | Portal+ (1:a gen.)   |
| Ingetdera på en Portal av första generationen | Meta Portal-familjen |

<a id="firmware"></a>

## Fast programvara

Versioner och nedladdningar för varje modell:

- [Portal (1:a gen.)](/sv/hardware/firmware/builds/meta-portal-10-gen1/)
- [Portal+ (1:a gen.)](/sv/hardware/firmware/builds/meta-portal-plus-gen1/)

Enligt undersökningar i användargemenskapen har en metod för att utnyttja sårbarheten CVE-2026-43499 testats på båda modellerna med fast programvara `1041515800015050`. Panel Assistant behöver inte metoden, använder den inte och har inte testat den. Se [versionerna, riskerna och källan](/sv/hardware/panels/meta/#cve-2026-43499-and-community-provisioning).

<a id="sources"></a>

## Källor

- [TechCrunch, oktober 2018](https://techcrunch.com/2018/10/08/facebook-portal/)
- [GearBrain-recension](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html)
- [Meta: Konfigurera Portal för Android-appar](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)
