---
title: Meta Portal (1. generasjon) og Portal+ (1. generasjon)
description: Maskinvareopplysninger om Facebook Portal og Portal+ fra 2018, første generasjon på Metas Android 9-plattform, forskjellene mellom dem og det som er kjent om å kjøre Panel Assistant på dem.
vendor: Meta
model: Portal (1. gen.), Portal+ (1. gen.)
soc: Ikke offentliggjort
android: '9'
screen: 10,1 tommer, 1280 × 800; Portal+ 15,6 tommer, 1920 × 1080
support: Ikke testet
root: Ingen dokumentert root-tilgang; Meta dokumenterer en ADB-bryter, og installasjon er ikke testet
webview_ships_with: 'Ikke fastslått for denne modellen'
webview_can_reach: 'Ikke fastslått — begrensningen til Metas egen leverandør på originalfastvaren er verifisert på Portal 10-tommer (2. gen.), ikke denne modellen'
released: '2018'
sold_as_note: '10,1-tommers skjerm, 1280×800 i liggende format; to fulltonehøyttalere'
covers:
  - name: 'Portal+ (1. gen.)'
    note: '15,6-tommers skjerm, 1920×1080, som kan dreies mellom liggende og stående format; to diskanthøyttalere og en 4-tommers basshøyttaler'
evidence: [documented]
sidebar:
  label: Portal (1. gen.)
  order: 5
sourceCommit: 0e4a4f53bbbf411d2d2bf33d4075cdfe59fa633e
---

:::note
**Ikke testet.** Ingen Portal av første generasjon er ennå kjørt med Panel Assistant. Eiere oppgir at begge modellene identifiserer seg som `aloha`, Metas Android 9-plattform. I Panel Assistant 1.1 har hver modell sin egen profil, som ennå ikke er bekreftet på en fysisk enhet. Panelappen velger Portal-profilen når Android rapporterer maskinvare `ohana`, og Portal+-profilen når Android rapporterer både enhet og maskinvare `aloha`. En Portal av første generasjon som ikke passer til noen av disse profilene, får serieprofilen for Meta Portal. Installasjon og maskinvarekontroller må fortsatt testes på disse modellene. [Portal 10" (2. gen.)](/nb/hardware/panels/meta/portal-10-gen2/) bruker en annen plattform.
:::

Facebook kunngjorde Portal og Portal+ sammen i oktober 2018 som selskapets første smartskjermer for videosamtaler. Salget startet i USA i november til henholdsvis 199 og 349 dollar. De har samme kamera, mikrofoner og personvernkontroller, og kjører den samme Meta-programvaren basert på Android. Skjermene og lyden er forskjellige. Selgere oppgir ofte alle generasjoner bare som «Portal», så sjekk lanseringsår og skjerm før du kjøper.

<a id="how-the-two-differ"></a>

## Forskjellene mellom de to

|                | Portal (1. gen.)                                                                 | Portal+ (1. gen.)                                                     |
| -------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Skjerm         | 10,1 tommer, 1280×800, liggende                                                  | 15,6 tommer, 1920×1080 (1080p), kan dreies mellom liggende og stående |
| Høyttalere     | To fulltoneelementer, 10 W                                                       | To diskanthøyttalere og en 4-tommers basshøyttaler                    |
| Kamera         | 12 MP, 140° synsfelt, automatisk innramming og zoom                              | Samme                                                                 |
| Mikrofoner     | Fire                                                                             | Samme                                                                 |
| Personvern     | En knapp som kobler fra kamera og mikrofoner, samt et linsedeksel som klemmes på | Samme                                                                 |
| Trådløst       | Wi-Fi og Bluetooth                                                               | Samme                                                                 |
| Android        | 9                                                                                | 9                                                                     |
| Prosessor      | Ikke offentliggjort                                                              | Ikke offentliggjort                                                   |
| Lanseringspris | 199 dollar                                                                       | 349 dollar                                                            |

<a id="what-this-means-for-a-panel"></a>

## Hva dette betyr for bruk som panel

- **ADB.** Metas utviklerdokumentasjon oppgir første generasjon sammen med de nyere modellene for bryteren <span lang="en">**Settings › Debug › ADB Enabled**</span>. Bryteren er dokumentert for disse modellene, men installasjon av panelappen på dem er fortsatt ikke testet. Se [aktivering av ADB](/nb/hardware/panels/meta/portal-10-gen2/#enabling-adb) for fremgangsmåten slik den er målt på en enhet av andre generasjon.
- **Android 9** er over Panel Assistants minstekrav på Android 8.0.
- **Sensorer.** Eiere oppgir en sensor for omgivelseslys og ingen bevegelsessensor. Oppvåkning ved bevegelse, slik Metas programvare gjør på andre generasjon, er derfor ikke forventet.
- **Stativet til Portal+.** Skjermen på Portal+ dreier på en fast sokkel, noe som gjør den egnet for et bord eller en hylle fremfor en vegg.
- **Meta-kontoen, ADB etter omstart og fabrikktilbakestilling.** Observasjonene under [før du kjøper](/nb/hardware/panels/meta/portal-10-gen2/#before-you-buy) gjelder 10-tommersmodellen (2. gen.). Sjekk disse egenskapene separat på en enhet av første generasjon.

Hvis du eier en, er enhetskodenavnet og Android-versjonen den oppgir i panelappens diagnostikk, det nyttigste å [sende inn](https://github.com/panel-assistant/android/issues).

<a id="firmware"></a>

## Fastvare

Undersøkelser fra fellesskapet oppgir begge modellene av første generasjon på `aloha`, fastvare `1041515800015050` og kjerne `4.4.153+` som testede mål for CVE-2026-43499. Se [familiens merknad om sikkerhet og klargjøring](/nb/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) for mulige fordeler, begrensninger og kilden. Panel Assistant har ikke testet denne utnyttelsen uavhengig.

Hver modell har en fastvarekatalog med indekserte bygg, opprinnelige nedlastingsadresser hos Meta og kopier hos Internet Archive:

- [Fastvare for Portal (1. gen.)](/nb/hardware/firmware/builds/meta-portal-10-gen1/).
- [Fastvare for Portal+ (1. gen.)](/nb/hardware/firmware/builds/meta-portal-plus-gen1/).

<a id="sources"></a>

## Kilder

- [TechCrunch, oktober 2018](https://techcrunch.com/2018/10/08/facebook-portal/): lansering, priser, kamera, mikrofoner, den dreibare skjermen og basshøyttaleren til Portal+, personvernknappen og dekselet, samt Android-grunnlaget.
- [GearBrain-anmeldelse](https://www.gearbrain.com/facebook-portal-smart-display-review-2627815886.html): skjermstørrelser og oppløsninger, kamera, høyttalere og Bluetooth.
- [Meta for Developers: Portal-oppsett for Android-apper](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/): ADB-fremgangsmåten og Android-nivået til hver modell.
