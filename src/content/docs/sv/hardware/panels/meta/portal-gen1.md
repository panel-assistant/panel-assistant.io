---
title: Meta Portal (1:a gen.) och Portal+ (1:a gen.)
description: Hårdvarufakta om Facebook Portal och Portal+ från 2018, första generationens Portal på Metas Android 9-plattform, skillnaderna mellan dem och vad som är känt om att köra Panel Assistant på dem.
vendor: Meta
model: Portal (1:a gen.), Portal+ (1:a gen.)
soc: Inte publicerat
android: '9'
screen: 10,1 tum, 1280 × 800; Portal+ 15,6 tum, 1920 × 1080
support: Otestad
root: Ingen root dokumenterad; Meta dokumenterar en ADB-inställning, men installation är otestad
webview_ships_with: 'Inte fastställt för denna modell'
webview_can_reach: 'Inte fastställt — originalets begränsning till Meta är verifierad på Portal 10 tum (2:a gen.), inte denna modell'
released: '2018'
sold_as_note: '10,1 tum, 1280×800 i liggande format; två bredbandshögtalare'
covers:
  - name: 'Portal+ (1:a gen.)'
    note: '15,6 tum, 1920×1080, kan vridas mellan liggande och stående format; två diskanthögtalare och en 4-tums bashögtalare'
evidence: [documented]
sidebar:
  label: Portal (1:a gen.)
  order: 5
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::note
**Otestad.** Ingen första generationens Portal har ännu körts med Panel Assistant. Ägare rapporterar att båda modellerna identifierar sig som `aloha`, Metas Android 9-plattform. I Panel Assistant 1.1 har varje modell en egen profil som ännu inte är bekräftad på ett exemplar. Panelappen väljer Portal-profilen när Android rapporterar hårdvarukodnamnet `ohana` och Portal+-profilen när Android rapporterar både enhets- och hårdvarukodnamnet `aloha`. En Portal av första generationen som inte matchar någon av profilerna får familjeprofilen för Meta Portal. Installation och hårdvarustyrning behöver fortfarande testas på dessa modeller. [Portal 10 tum (2:a gen.)](/sv/hardware/panels/meta/portal-10-gen2/) använder en annan plattform.
:::

Facebook presenterade Portal och Portal+ tillsammans i oktober 2018 som sina första smarta skärmar för videosamtal. De började säljas i USA i november för 199 respektive 349 dollar. De har samma kamera, mikrofoner och integritetskontroller och kör samma Android-baserade Meta-programvara. Skärmar och ljud skiljer sig åt. Säljare listar ofta alla generationer enbart som ”Portal”, så kontrollera lanseringsår och skärm före köp.

<a id="how-the-two-differ"></a>

## Skillnader mellan modellerna

|                | Portal (1:a gen.)                                                                    | Portal+ (1:a gen.)                                               |
| -------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| Skärm          | 10,1 tum, 1280×800, liggande                                                         | 15,6 tum, 1920×1080 (1080p), vridbar mellan liggande och stående |
| Högtalare      | Två bredbandselement, 10 W                                                           | Två diskanthögtalare och en 4-tums bashögtalare                  |
| Kamera         | 12 MP, 140° synfält, automatisk inramning och zoom                                   | Samma                                                            |
| Mikrofoner     | Fyra                                                                                 | Samma                                                            |
| Integritet     | En knapp som kopplar bort kameran och mikrofonerna samt ett linsskydd som kläms fast | Samma                                                            |
| Radio          | Wi-Fi och Bluetooth                                                                  | Samma                                                            |
| Android        | 9                                                                                    | 9                                                                |
| Processor      | Inte publicerat                                                                      | Inte publicerat                                                  |
| Lanseringspris | 199 dollar                                                                           | 349 dollar                                                       |

<a id="what-this-means-for-a-panel"></a>

## Vad detta innebär som panel

- **ADB.** Metas utvecklardokumentation listar första generationens modeller tillsammans med de senare för inställningen <span lang="en">**Settings › Debug › ADB Enabled**</span>. Inställningen är dokumenterad för dessa modeller, men installation av panelappen på dem är fortfarande otestad. Se [aktivera ADB](/sv/hardware/panels/meta/portal-10-gen2/#enabling-adb) för stegen som uppmätts på en enhet ur andra generationen.
- **Android 9** är över Panel Assistants minimikrav Android 8.0.
- **Sensorer.** Ägare rapporterar en sensor för omgivningsljus men ingen rörelsesensor, så väckning vid rörelse, som Metas programvara gör på andra generationen, förväntas inte fungera.
- **Portal+-stativet.** Portal+-skärmen vrids på en fast sockel, vilket gör den till en enhet för skrivbord eller hylla snarare än vägg.
- **Meta-kontot, ADB efter omstart och fabriksåterställning.** Observationerna under [före köp](/sv/hardware/panels/meta/portal-10-gen2/#before-you-buy) gäller 10-tumsmodellen (2:a gen.). Kontrollera dessa beteenden separat på en enhet ur första generationen.

Om du äger en är enhetskodnamnet och den Android-version den rapporterar i panelappens diagnostik det mest användbara att [skicka in](https://github.com/panel-assistant/android/issues).

<a id="firmware"></a>

## Fast programvara

Användarundersökningar rapporterar båda första generationens modeller på `aloha`, med fast programvara `1041515800015050` och kärna `4.4.153+`, som testade mål för CVE-2026-43499. Se [familjens säkerhets- och konfigurationsnotering](/sv/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) för möjliga fördelar, begränsningar och källan; Panel Assistant har inte självständigt testat denna exploatering.

Varje modell har en katalog över fast programvara med indexerade versioner, ursprungliga nedladdningsadresser från Meta och Internet Archive-kopior:

- [Fast programvara för Portal (1:a gen.)](/sv/hardware/firmware/builds/meta-portal-10-gen1/).
- [Fast programvara för Portal+ (1:a gen.)](/sv/hardware/firmware/builds/meta-portal-plus-gen1/).

<a id="sources"></a>

## Källor

- [TechCrunch, oktober 2018](https://techcrunch.com/2018/10/08/facebook-portal/): lansering, priser, kamera, mikrofoner, Portal+:s vridbara skärm och bashögtalare, integritetsknapp och linsskydd samt Android-grunden.
- [GearBrain-recension](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html): skärmstorlekar och upplösningar, kamera, högtalare och Bluetooth.
- [<span lang="en">Meta for Developers: Portal setup for Android apps</span>](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): ADB-proceduren och respektive modells Android-nivå.
