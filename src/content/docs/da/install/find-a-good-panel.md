---
title: Hvilket panel skal du købe?
description: Hvad du skal tjekke, før du køber et vægpanel, og hvilke paneler der kan køre Panel Assistant med producentens egen firmware.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

**Se efter et vægpanel med Android 8.0 eller nyere på ARM, hvor du kan slå fejlfinding til.** Nogle smartskærme fra kendte mærker er låst.

<a id="check-before-you-buy"></a>

## Tjek, før du køber

1. **Slå panelet op på [Er mit panel understøttet?](/da/install/supported-panels/)** under et af de navne, det sælges under. Læs på hardwaresiden, hvilken firmware panelet blev kontrolleret med. En senere opdatering kan ændre, hvad panelet tillader.
   - På paneler under **Kræver, at du selv klargør Android** kan Panel Assistant ikke installeres med fabriksfirmwaren.
2. **Tjek, at der står Android 8.0 eller nyere på ARM i annoncen.**
3. **Hvis panelet ikke står på listen, så spørg sælgeren om fejlfinding.** Kan USB-fejlfinding eller fejlfinding via netværket (ADB) slås til med den firmware, panelet leveres med?
   - Det er ikke nok, at Udviklerindstillinger findes i Indstillinger. Producenten kan stadig begrænse adgangen til fejlfinding.
4. **Tjek vægdåsen.** Dåsernes mål, fx 86 mm og 120 mm, varierer fra land til land. Tjek, at bagsiden af panelet passer i din dåse.
5. **Tjek strømforsyningen.** Samme model kan fås til netspænding, Power over Ethernet (PoE) og lavspænding.
6. **Tjek relæernes mærkestrøm, hvis du vil slå en belastning til og fra.** For [NSPanel Pro Gen2 86](/da/hardware/panels/sonoff/nspanel-pro-gen2-86/) angives 5 A pr. relæ og 10 A i alt ved resistiv belastning.
   - For andre typer belastning kan den tilladte strømstyrke være lavere. Relæerne kræver, at panelet får strøm fra elnettet.
7. **Vælg ud fra dit dashboard.** En lille, kvadratisk skærm passer til nogle få betjeningselementer. Med 2 GB RAM er der grænser for, hvor krævende et dashboard panelet kan køre.

Når panelet kommer, skal du [klargøre det](/da/install/prepare-a-panel/).

<a id="panels-that-run-on-their-own-firmware"></a>

## Paneler, der virker med producentens firmware

Panel Assistant har kørt på hvert af disse paneler. Hardwaresiden forklarer [understøttelsesniveauerne](/da/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Opsætning med producentens firmware og dokumenterede trin

| Panel                                                                                                                         | Understøttelse    | Tjek først                                                                                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/da/hardware/panels/sonoff/nspanel-pro-86p/) og [120P](/da/hardware/panels/sonoff/nspanel-pro-120p/) | Fuld              | Prøv udviklertilstand i eWeLink-appen på telefonen. Hvis den mangler, kræver [den anden fremgangsmåde](/da/hardware/panels/sonoff/#gaining-adb-and-root-access) en computer og et USB-kabel.       |
| [Tuya TPA10](/da/hardware/panels/tuya/tpa10/)                                                                                 | Fuld              | Både adgangen til fejlfinding og browsermotoren afhænger af firmwareversionen. Hardwaresiden viser de rapporterede versioner.                                                                      |
| [Shelly Wall Display X2i](/da/hardware/panels/shelly/wall-display-x2i/)                                                       | Fuld              | Om udviklertilstand kan låses op, [afhænger af firmwaren](/da/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Relæerne virker ikke, når panelet får strøm via USB.             |
| [Meta Portal 10" (2. generation)](/da/hardware/panels/meta/portal-10-gen2/)                                                   | Foreløbig         | Læs advarslen om Meta Portal nedenfor.                                                                                                                                                             |
| [Smatek S9E](/da/hardware/panels/smatek/s9e/)                                                                                 | Testet af brugere | Netværksfejlfinding på port 5555 er slået til ved opstart i begge undersøgte builds. Tjek, om du køber udgaven med netspænding eller PoE/DC.                                                       |
| [Electron WF2489T](/da/hardware/panels/electron/wf2489t/), sælges også som Apolosign WF2489T og ZHICAI SMT1019                | Testet af brugere | Fabriksudgaven V1.0A: Udviklerindstillinger i Android 14. USB-fejlfinding og netværksfejlfinding på port 5555 er slået til ved opstart i leverandørudgaven V2.0. Rootadgangen afhænger af udgaven. |
| [Sunworld YC-SM55P](/da/hardware/panels/sunworld/yc-sm55p/)                                                                   | Testet af brugere | USB-fejlfinding og netværksfejlfinding på port 5555 er slået til ved opstart i det undersøgte Android 14-build. Sælgerne tilbyder også Android 11 eller 13. Tjek, hvilken version du køber.        |
| [Sonoff NSPanel Pro Gen2 86](/da/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                 | Kun ejerrapporter | Samme fremgangsmåde med udviklertilstand i eWeLink på de undersøgte firmwareversioner 4.8.0–4.9.6. Ejerne har rapporteret om brug i praksis på to paneler med 4.6.0 og 4.7.0.                      |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Virker, men det første trin er endnu ikke dokumenteret

Spørg sælgeren, hvordan du slår USB-fejlfinding til med den firmware, panelet leveres med, og om USB-porten kan overføre data.

| Panel                                                                                            | Understøttelse    | Tjek først                                                                      |
| ------------------------------------------------------------------------------------------------ | ----------------- | ------------------------------------------------------------------------------- |
| [Electron WF1589T](/da/hardware/panels/electron/wf1589t/)                                        | Fuld              | Hvordan du slår fejlfinding til. Alle de efterfølgende trin er dokumenteret.    |
| [Electron SMT156](/da/hardware/panels/electron/smt156/)                                          | Testet af brugere | Hvordan du slår fejlfinding til.                                                |
| [Portworld YC-SM10P](/da/hardware/panels/portworld/yc-sm10p/), sælges også som Sunworld YC-SM10P | Testet af brugere | Der findes to varianter. Rapporterne gælder varianten med RK3566 og Android 11. |
| [Electron SMT97T](/da/hardware/panels/electron/smt97t/)                                          | Kun ejerrapporter | Én rapport fra en ejer.                                                         |

<a id="think-twice-about-these"></a>

## Tænk dig om en ekstra gang, før du køber disse

- **4-tommers Tuya-paneler.** Linux-modellerne ser identiske ud, men kan ikke køre Android-apps. Tjek, at der i den konkrete annonce står Android 8.1 eller nyere, PX30 og mindst 1 GB RAM og 8 GB lagerplads.
  - Android-modellerne omfatter [Tuya T6E](/da/hardware/panels/tuya/t6e/), [Smatek S6E](/da/hardware/panels/smatek/s6e/) og Sznaner 86M. Det er endnu ikke bekræftet, at Panel Assistant virker på nogen af dem.
  - Undgå Linux-modellerne `TPP01-Z` og Smatek `P6EL` (RK3308, 256 MB RAM, 256 MB lagerplads).
- **Låste smartskærme.** [Aqara Panel Hub S1 Plus](/da/hardware/panels/aqara/panel-hub-s1-plus/), [Echo Show](/da/hardware/panels/amazon/echo-show-5-gen2/) med Fire OS og [Lenovo ThinkSmart View](/da/hardware/panels/lenovo/thinksmart-view/) kræver, at du selv klargør Android.
- **En [Meta Portal](/da/hardware/panels/meta/) kræver en Meta-konto, der forbliver logget ind.** Fejlfinding slås fra ved hver genstart. Indstillingen **Hold USB-ADB slået til** i panelappen kan slå USB-fejlfinding til igen, men ikke netværksfejlfinding.
  - Meta beskriver ingen måde at vende tilbage til en tidligere version på efter en opdatering, så [afvis download af opdateringen under opsætningen](/da/hardware/panels/meta/portal-10-gen2/#enabling-adb), hvis du kan.
- **Kasseterminaler (EPOS).** De kan ligne vægpaneler, men er næsten helt sikkert låst. De har også mindst chance for at kunne køre Panel Assistant.
- **Paneler med Android 8 og 9.** Deres browsermotor kan højst opdateres til Chromium 138, som ikke længere får sikkerhedsrettelser. Portal 10" (2. generation) bruger også Chromium 138, og kun Meta kan opdatere browsermotoren.
- **Tablets.** Vi fraråder at sætte en tablet op på væggen. Et litiumbatteri, der er tilsluttet strøm i årevis, kan udgøre en brandrisiko.

<a id="common-worries"></a>

## Typiske bekymringer

- **Tomt dashboard eller »Browseren understøttes ikke«.** Det skyldes som regel en gammel WebView i systemet. Panel Assistant kan installere en verificeret WebView på understøttede paneler under opsætningen. På mange andre modeller kan du [selv opdatere den](/da/hardware/guides/update-the-webview/).
- **Modellen står ikke på listen.** Den kan stadig køre Panel Assistant, hvis den opfylder [kravene](/da/install/supported-panels/#what-a-panel-needs).
- **Rootadgang.** Installationen kræver ikke rootadgang. Det gør [nogle få ekstrafunktioner](/da/hardware/guides/root-access/) på visse modeller.
