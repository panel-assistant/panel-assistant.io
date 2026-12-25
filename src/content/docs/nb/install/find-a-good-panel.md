---
title: Hvilket panel bør du kjøpe?
description: Hva du bør sjekke før du kjøper et veggpanel, og hvilke paneler som kan kjøre Panel Assistant med produsentens egen fastvare.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

**Se etter et veggpanel med Android 8.0 eller nyere på ARM og mulighet til å slå på feilsøking.** Noen smartskjermer fra kjente merker er låst.

<a id="check-before-you-buy"></a>

## Sjekk før du kjøper

1. **Slå opp panelet på [Støttes panelet mitt?](/nb/install/supported-panels/)** under ett av navnene det selges under. Les på maskinvaresiden hvilken fastvare panelet ble sjekket med. En senere oppdatering kan endre hva panelet tillater.
   - På paneler under **Krever at du klargjør Android selv** kan Panel Assistant ikke installeres med fabrikkfastvaren.
2. **Sjekk at annonsen oppgir Android 8.0 eller nyere på ARM.**
3. **Hvis panelet ikke står på listen, spør selgeren om feilsøking.** Kan USB-feilsøking eller feilsøking over nettverket (ADB) slås på med fastvaren panelet leveres med?
   - Det holder ikke at Utvikleralternativer vises i Innstillinger. Produsenten kan likevel begrense tilgangen til feilsøking.
4. **Sjekk veggboksen.** Størrelsene, for eksempel 86 mm og 120 mm, varierer fra land til land. Sjekk at baksiden av panelet passer i boksen din.
5. **Sjekk strømforsyningen.** Samme modell kan finnes i varianter for nettspenning, Power over Ethernet (PoE) og lavspenning.
6. **Sjekk releenes merkestrøm hvis du skal slå en last av og på.** For [NSPanel Pro Gen2 86](/nb/hardware/panels/sonoff/nspanel-pro-gen2-86/) oppgis 5 A per relé og 10 A totalt for resistive laster.
   - For andre typer last kan den tillatte strømmen være lavere. Releene krever at panelet er koblet til strømnettet.
7. **Velg etter dashbordet ditt.** En liten, kvadratisk skjerm passer til noen få kontroller. Med 2 GB RAM er det begrenset hvor krevende dashbord panelet kan kjøre.

Når panelet kommer, [klargjør du det](/nb/install/prepare-a-panel/).

<a id="panels-that-run-on-their-own-firmware"></a>

## Paneler som fungerer med produsentens fastvare

Panel Assistant har kjørt på alle disse panelene. På maskinvaresiden finner du en forklaring på [støttenivåene](/nb/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Oppsett med produsentens fastvare og dokumenterte trinn

| Panel                                                                                                                         | Støtte                  | Sjekk først                                                                                                                                                                                                  |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Sonoff NSPanel Pro 86P](/nb/hardware/panels/sonoff/nspanel-pro-86p/) og [120P](/nb/hardware/panels/sonoff/nspanel-pro-120p/) | Full                    | Prøv utviklermodus i eWeLink-appen på telefonen. Hvis den mangler, trenger du en datamaskin og en USB-kabel for å følge [den andre fremgangsmåten](/nb/hardware/panels/sonoff/#gaining-adb-and-root-access). |
| [Tuya TPA10](/nb/hardware/panels/tuya/tpa10/)                                                                                 | Full                    | Både tilgangen til feilsøking og nettlesermotoren avhenger av fastvareversjonen. Maskinvaresiden viser hvilke versjoner som er rapportert.                                                                   |
| [Shelly Wall Display X2i](/nb/hardware/panels/shelly/wall-display-x2i/)                                                       | Full                    | Om utviklermodus kan låses opp, [avhenger av fastvaren](/nb/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Releene virker ikke når panelet får strøm via USB.                           |
| [Meta Portal 10" (2nd gen)](/nb/hardware/panels/meta/portal-10-gen2/)                                                         | Foreløpig               | Les advarselen om Meta Portal nedenfor.                                                                                                                                                                      |
| [Smatek S9E](/nb/hardware/panels/smatek/s9e/)                                                                                 | Testet av brukere       | Nettverksfeilsøking på port 5555 er på ved oppstart i begge de undersøkte fastvareversjonene. Sjekk om du kjøper en modell for nettspenning eller PoE/DC.                                                    |
| [Electron WF2489T](/nb/hardware/panels/electron/wf2489t/), selges også som Apolosign WF2489T og ZHICAI SMT1019                | Testet av brukere       | Fabrikkfastvare V1.0A: Utvikleralternativer i Android 14. Leverandørens fastvare V2.0: USB-feilsøking og nettverksfeilsøking på port 5555 er på ved oppstart. Versjonene har ulik root-tilgang.              |
| [Sunworld YC-SM55P](/nb/hardware/panels/sunworld/yc-sm55p/)                                                                   | Testet av brukere       | USB-feilsøking og nettverksfeilsøking på port 5555 er på ved oppstart i den undersøkte fastvareversjonen med Android 14. Annonsene tilbyr også Android 11 eller 13. Sjekk hvilken versjon du kjøper.         |
| [Sonoff NSPanel Pro Gen2 86](/nb/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                 | Kun rapporter fra eiere | Samme fremgangsmåte for utviklermodus i eWeLink på de undersøkte fastvareversjonene 4.8.0–4.9.6. Rapportene fra faktisk bruk gjelder to paneler hos eiere med versjon 4.6.0 og 4.7.0.                        |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Fungerer, men første trinn er ennå ikke dokumentert

Spør selgeren hvordan du slår på USB-feilsøking med fastvaren panelet leveres med, og om USB-porten kan overføre data.

| Panel                                                                                            | Støtte                  | Sjekk først                                                                                    |
| ------------------------------------------------------------------------------------------------ | ----------------------- | ---------------------------------------------------------------------------------------------- |
| [Electron WF1589T](/nb/hardware/panels/electron/wf1589t/)                                        | Full                    | Hvordan du slår på feilsøking. Alle trinnene etterpå er dokumentert.                           |
| [Electron SMT156](/nb/hardware/panels/electron/smt156/)                                          | Testet av brukere       | Hvordan du slår på feilsøking.                                                                 |
| [Portworld YC-SM10P](/nb/hardware/panels/portworld/yc-sm10p/), selges også som Sunworld YC-SM10P | Testet av brukere       | To varianter selges under dette navnet. Rapportene gjelder varianten med RK3566 og Android 11. |
| [Electron SMT97T](/nb/hardware/panels/electron/smt97t/)                                          | Kun rapporter fra eiere | Én rapport fra en eier.                                                                        |

<a id="think-twice-about-these"></a>

## Tenk deg om før du kjøper disse

- **4-tommers Tuya-paneler.** Linux-variantene ser helt like ut, men kan ikke kjøre Android-apper. Sjekk at annonsen for akkurat den modellen du bestiller, oppgir Android 8.1 eller nyere, PX30, minst 1 GB RAM og minst 8 GB lagringsplass.
  - Android-variantene omfatter blant annet [Tuya T6E](/nb/hardware/panels/tuya/t6e/), [Smatek S6E](/nb/hardware/panels/smatek/s6e/) og Sznaner 86M. Det er ennå ikke bekreftet at Panel Assistant fungerer på noen av dem.
  - Unngå Linux-modellene `TPP01-Z` og Smatek `P6EL` (RK3308, 256 MB RAM, 256 MB lagringsplass).
- **Låste smartskjermer.** [Aqara Panel Hub S1 Plus](/nb/hardware/panels/aqara/panel-hub-s1-plus/), [Echo Show](/nb/hardware/panels/amazon/echo-show-5-gen2/) med Fire OS og [Lenovo ThinkSmart View](/nb/hardware/panels/lenovo/thinksmart-view/) krever at eieren klargjør Android selv.
- **På en [Meta Portal](/nb/hardware/panels/meta/) må du være innlogget på en Meta-konto hele tiden.** Feilsøking slås av ved hver omstart. Innstillingen **Hold USB-ADB på** i panelappen kan slå på USB-feilsøking igjen, men ikke nettverksfeilsøking.
  - Meta har ikke publisert noen fremgangsmåte for å gå tilbake til en tidligere versjon etter en oppdatering. Derfor bør du [avvise nedlastingen under oppsettet](/nb/hardware/panels/meta/portal-10-gen2/#enabling-adb) hvis du kan.
- **Kasseterminaler (EPOS).** De kan se ut som veggpaneler, men er nesten helt sikkert låst. Det er minst sannsynlig at Panel Assistant fungerer på disse.
- **Paneler med Android 8 og 9.** Nettlesermotoren deres stopper på Chromium 138, som ikke lenger får sikkerhetsrettelser. Portal 10" (2nd gen) bruker også Chromium 138, og bare Meta kan oppdatere nettlesermotoren.
- **Nettbrett.** Vi fraråder å montere et nettbrett på veggen. Et litiumbatteri som står tilkoblet strøm i årevis, kan utgjøre en brannfare.

<a id="common-worries"></a>

## Vanlige bekymringer

- **Tomt dashbord eller «Nettleseren støttes ikke».** Det skyldes som regel en gammel system-WebView. Panel Assistant kan installere en verifisert WebView på støttede paneler under oppsettet. På mange andre modeller kan du [oppdatere den selv](/nb/hardware/guides/update-the-webview/).
- **Modellen står ikke på listen.** Den kan likevel kjøre Panel Assistant hvis den oppfyller [kravene](/nb/install/supported-panels/#what-a-panel-needs).
- **Root.** Installasjonen krever ikke root-tilgang. [Noen få ekstrafunksjoner](/nb/hardware/guides/root-access/) på enkelte modeller krever det.
