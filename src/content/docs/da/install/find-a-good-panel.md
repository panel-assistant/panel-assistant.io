---
title: Find et godt panel
description: En købsguide til dig, der endnu ikke har et vægpanel. Læs, hvorfor et panel fra en mindre kendt producent ofte er et bedre køb end en smartskærm fra et stort mærke, hvilke bekymringer der er berettigede, og hvad du skal tjekke, før du betaler.
sourceCommit: 4c4363fb17bb354237170a8254b0b35ef2cf5a01
---

**Det panel, der er lettest at leve med, kommer ofte fra en producent, du aldrig har hørt om.** Annoncen siger ikke meget, panelet sælges under flere mærker, og der følger som regel ingen dokumentation med. Men det er bygget til væggen og kører ofte en almindelig udgave af Android med åben adgang til fejlfinding. Den adgang er nødvendig for at installere Panel Assistant.

Med en smartskærm fra et kendt mærke forholder det sig omvendt. Hardwaren er godt bygget, men softwaren er lavet til at holde skærmen bundet til producenten. Nogle modeller giver adgang på bestemte vilkår. På andre kan Panel Assistant slet ikke køre med den firmware, de leveres med.

<a id="two-kinds-of-panel"></a>

## To typer paneler

|                   | Panel fra en mindre kendt producent                                                                                                                                                                                                      | Smartskærm fra et stort mærke                                                                                                                                                                                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Før du køber      | Begrænset information. Vores [hardwaresider](/da/hardware/) beskriver, hvad der sidder i hvert af de paneler, vi kender, og hvilke [andre navne](/da/install/supported-panels/#understøttede-paneler-og-ejerrapporter) det sælges under. | Masser af information fra både producenten og anmeldelser.                                                                                                                                                                                                                      |
| Installation      | På de fleste paneler på [Vælg et panel](/da/install/supported-panels/) kan Panel Assistant installeres med fabriksfirmwaren.                                                                                                             | [Aqara Panel Hub S1 Plus](/da/hardware/panels/aqara/panel-hub-s1-plus/), [Echo Show](/da/hardware/panels/amazon/echo-show-5-gen2/) med Fire OS og [Lenovo ThinkSmart View](/da/hardware/panels/lenovo/thinksmart-view/) leveres låst og kræver, at ejeren selv klargør Android. |
| Vilkår            | Ingen vilkår fra producenten, når Panel Assistant først er installeret.                                                                                                                                                                  | Panel Assistant kan installeres på en [Meta Portal](/da/hardware/panels/meta/), men kun med en Meta-konto, der forbliver logget ind. Forbindelsen til fejlfinding afbrydes ved hver genstart.                                                                                   |
| Bygget til        | Væggen, med montering i en vægdåse og på visse modeller relæer, lysdioder, knapper og klimasensorer.                                                                                                                                     | Bordet, med producentens assistent og videoopkald.                                                                                                                                                                                                                              |
| Browsermotor      | Ofte forældet ved levering. På mange modeller [kan den opdateres](/da/hardware/guides/update-the-webview/).                                                                                                                              | Hvad producenten tillader. På Portal 10" (2. generation) er det Chromium 138, som ikke længere får sikkerhedsrettelser.                                                                                                                                                         |
| Hvor du køber den | Fra ny hos sælgere på onlinemarkedspladser.                                                                                                                                                                                              | Ofte kun brugt. Meta stoppede salget af Portal i 2022.                                                                                                                                                                                                                          |

<a id="panels-that-run-on-their-own-firmware"></a>

## Paneler, der virker med producentens firmware

Panel Assistant har kørt på hvert af disse paneler med producentens egen firmware. De er opdelt efter, om det første trin, aktivering af fejlfinding, er beskrevet på hardwaresiden. Understøttelsesniveauet er det samme som på [hardwaresiderne](/da/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Opsætning med producentens firmware og dokumenterede trin

| Panel                                                                                                                         | Understøttelse    | Tjek først                                                                                                                                                                                                        |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/da/hardware/panels/sonoff/nspanel-pro-86p/) og [120P](/da/hardware/panels/sonoff/nspanel-pro-120p/) | Full              | Fra firmwareversion 1.4 er udviklertilstand fjernet fra indstillingerne. [Versionstabellen](/da/hardware/panels/sonoff/#firmware-quirks-by-version) viser, hvad hver version tillader.                            |
| [Tuya TPA10](/da/hardware/panels/tuya/tpa10/)                                                                                 | Full              | Både adgangen til fejlfinding og browsermotoren afhænger af firmwareversionen. På hardwaresiden står de versioner, ejerne har rapporteret.                                                                        |
| [Shelly Wall Display X2i](/da/hardware/panels/shelly/wall-display-x2i/)                                                       | Full              | Om udviklertilstand kan låses op, [afhænger af firmwaren](/da/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).                                                                                 |
| [Meta Portal 10" (2. generation)](/da/hardware/panels/meta/portal-10-gen2/)                                                   | Preliminary       | En Meta-konto skal forblive logget ind, og fejlfinding skal slås til igen efter hver genstart. Læs [Før du køber](/da/hardware/panels/meta/portal-10-gen2/#before-you-buy).                                       |
| [Smatek S9E](/da/hardware/panels/smatek/s9e/)                                                                                 | Community-tested  | Netværksfejlfinding på port 5555 er slået til ved opstart i begge undersøgte builds. Tjek, om du køber udgaven med netspænding eller PoE/DC.                                                                      |
| [Electron WF2489T](/da/hardware/panels/electron/wf2489t/), sælges også som Apolosign WF2489T og ZHICAI SMT1019                | Community-tested  | Almindelige udviklerindstillinger i Android 14 med fabriksudgaven V1.0A. USB-fejlfinding og netværksfejlfinding på port 5555 er slået til ved opstart i leverandørudgaven V2.0. Rootadgangen afhænger af udgaven. |
| [Sunworld YC-SM55P](/da/hardware/panels/sunworld/yc-sm55p/)                                                                   | Community-tested  | USB-fejlfinding og netværksfejlfinding på port 5555 er slået til ved opstart i det undersøgte Android 14-build. Sælgerne tilbyder også Android 11 eller 13. Tjek, hvilken version du køber.                       |
| [Sonoff NSPanel Pro Gen2 86](/da/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                 | Owner report only | Samme fremgangsmåde med eWeLink Developer Mode på den undersøgte firmware 4.8.0–4.9.6. Rapporter fra fysisk hardware stammer stadig fra to ejereksemplarer med 4.6.0 og 4.7.0.                                    |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Virker, men det første trin er endnu ikke dokumenteret

Spørg sælgeren, hvordan du slår USB-fejlfinding til med den firmware, panelet leveres med, og tjek, at USB-porten kan overføre data.

| Panel                                                                                            | Understøttelse    | Tjek først                                                                                       |
| ------------------------------------------------------------------------------------------------ | ----------------- | ------------------------------------------------------------------------------------------------ |
| [Electron WF1589T](/da/hardware/panels/electron/wf1589t/)                                        | Full              | Hvordan du slår fejlfinding til. Alle de efterfølgende trin er dokumenteret.                     |
| [Electron SMT156](/da/hardware/panels/electron/smt156/)                                          | Community-tested  | Hvordan du slår fejlfinding til.                                                                 |
| [Portworld YC-SM10P](/da/hardware/panels/portworld/yc-sm10p/), sælges også som Sunworld YC-SM10P | Community-tested  | Der sælges to varianter under dette navn. Rapporterne gælder varianten med RK3566 og Android 11. |
| [Electron SMT97T](/da/hardware/panels/electron/smt97t/)                                          | Owner report only | Én rapport fra en ejer.                                                                          |

<a id="where-you-live"></a>

## Hvad afhænger af, hvor du bor?

Tre ting afhænger af, hvor du bor.

- **Vægdåsen.** Dåsernes mål varierer fra land til land. [Sonoff NSPanel Pro](/da/hardware/panels/sonoff/) sælges som 86P og 120P, opkaldt efter dåserne på henholdsvis 86 mm og 120 mm. [NSPanel Pro Gen2 86](/da/hardware/panels/sonoff/nspanel-pro-gen2-86/) er lavet til en EU-dåse på 86 mm. Tjek, at bagsiden af panelet passer i din dåse.
- **Strømforsyning og relæer.** Samme model kan fås til netspænding, Power over Ethernet eller lavspænding. [Smatek S9E](/da/hardware/panels/smatek/s9e/) sælges til AC 100–240 V og som S9PE-NZ til PoE eller DC 9–24 V. Tjek relæernes mærkestrøm i forhold til den belastning, du vil slå til og fra. For NSPanel Pro Gen2 86 angives 5 A pr. relæ og 10 A i alt ved resistiv belastning. For andre typer belastning kan den tilladte strømstyrke være lavere. Relæerne skal have strøm fra elnettet via panelet. På [Shelly Wall Display X2i](/da/hardware/panels/shelly/wall-display-x2i/) virker de ikke, når panelet får strøm via USB.
- **Navnet i annoncen.** [Aqara Panel Hub S1 Plus](/da/hardware/panels/aqara/panel-hub-s1-plus/) har ét model-id til Europa, USA, Australien og Korea og et andet til Kina. [Tuya T6E](/da/hardware/panels/tuya/t6e/) sælges også af Smatek, Zemismart, Avatto og MOES. [Vælg et panel](/da/install/supported-panels/) viser alle de navne, vi kender, og hvert navn fører til den fælles side for den pågældende hardware.

<a id="what-about-a-tablet"></a>

## Hvad med en tablet?

Vi fraråder fortsat at sætte en tablet op på væggen. Kablet skal føres hen til den og er svært at skjule. Batteriet er tilsluttet i årevis, og et litiumbatteri kan udgøre en brandrisiko. En gammel tablet virker billig, men den får ofte ikke længere sikkerhedsopdateringer og har svært ved at køre et moderne dashboard. Et vægpanel passer i en vægdåse, får strøm fra væggen og har intet batteri, der skal oplades. Det giver en enkel og pæn montering.

<a id="the-fears-honestly"></a>

## Hvilke bekymringer er berettigede?

De fleste skrækhistorier handler om nogle få problemer. Nogle findes stadig, men de fleste er løst.

<a id="real-so-check-before-you-buy"></a>

### Reelle problemer, du bør tjekke før købet

- **Nogle 4-tommers Tuya-paneler ligner Android-modellerne, men kører Linux.** På markedspladser blander opslag for "4-inch Tuya Smart Control Panel" Rockchip PX30-paneler med Android 8.1 (fx [Tuya T6E](/da/hardware/panels/tuya/t6e/), [Smatek S6E](/da/hardware/panels/smatek/s6e/) samt Sznaner 86M, FX og F7 med 1–2 GB RAM og 8 GB eMMC) med udseendemæssigt identiske `TPP01-Z`- og Smatek `P6EL`-paneler med Rockchip RK3308 (256 MB RAM, 256 MB SPI NAND, Linux 5.10). Kun PX30-panelerne med Android 8.1 kan køre Panel Assistant. `TPP01-Z` med RK3308 og Linux kan ikke køre Android-apps. Kontrollér Android 8.1, PX30 og mindst 1 GB RAM / 8 GB lagerplads i det konkrete opslag, før du bestiller.
- **Kasseterminaler ligner det rigtige, men er det dårligste valg.** En kasse- eller bestillingsterminal (EPOS) kan ligne et stilrent vægpanel, men den slags terminaler er næsten med sikkerhed blandt de mest låste Android-enheder, du kan købe. Det er også her, sandsynligheden for at kunne køre Panel Assistant er lavest.
- **Nogle paneler er låst.** Nogle få leveres med fejlfinding slået fra og uden en indstilling til at slå den til. De er samlet under [Kræver, at du selv klargør Android](/da/install/supported-panels/) på Vælg et panel. Panel Assistant kan ikke installeres med den firmware, de leveres med. Enheder, der er bygget til andre formål, som møderumsskærmen [Lenovo ThinkSmart View](/da/hardware/panels/lenovo/thinksmart-view/), er mest tilbøjelige til at være låst.
- **Firmwaren afgør, hvilken adgang du får.** [Visse firmwareversioner til Sonoff NSPanel Pro](/da/hardware/panels/sonoff/) skjuler indstillingen til fejlfinding. På Shelly Wall Display X2i [afhænger oplåsningen af firmwaren](/da/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). På hver hardwareside står der, hvilken firmware panelet blev kontrolleret med.
- **Producenten kan ændre vilkårene senere.** En opdatering kan ændre, hvad panelet tillader. Siden for NSPanel Pro har [en oversigt over hver firmwareversion](/da/hardware/panels/sonoff/#firmware-quirks-by-version). Meta har ikke offentliggjort en måde at gå tilbage efter en Portal-opdatering, så [hardwaresiden](/da/hardware/panels/meta/portal-10-gen2/#before-you-buy) foreslår, at du afviser download af opdateringen under opsætningen.
- **Nogle browsermotorer kan ikke opdateres.** Kun Meta kan opdatere motoren på Portal 10" (2. generation). Meta opdaterede den senest til Chromium 138 i november 2026. Paneler med Android 8 eller 9 kommer heller ikke længere end Chromium 138, og den version modtager ikke længere sikkerhedsrettelser. En nyere Android-version giver bedre mulighed for at opdatere.
- **Hukommelsen sætter grænsen på små paneler.** Med 2 GB RAM er der begrænsninger for, hvor krævende et dashboard panelet kan køre. [Sammenligningen af ydeevne](/da/hardware/#performance-comparison) viser en basismodel, en model i mellemklassen og en topmodel side om side.

<a id="mostly-solved"></a>

### Problemer, der for det meste er løst

- **»Dashboardet er tomt« eller »Browseren understøttes ikke«.** Det skyldes som regel en gammel WebView i systemet. Panel Assistant kan installere en verificeret WebView på understøttede paneler under opsætningen, og [Opdatér systemets WebView](/da/hardware/guides/update-the-webview/) dækker de øvrige tilfælde.
- **»Min model står ikke på nogen liste.«** Panel Assistant kan også køre på et panel, der ikke står på listen, hvis det opfylder [kravene](/da/install/supported-panels/#krav-til-panelet) om Android 8.0 eller nyere på ARM og adgang til fejlfinding. Generic-profilen dækker dashboardet, lysstyrke, slukning af skærmen, lyd og standardsensorerne.
- **»Ingen dokumenterer de her paneler.«** På [hardwaresiderne](/da/hardware/) står der, hvad der sidder i hvert panel, hvor oplysningerne kommer fra, og alle de navne, panelet sælges under.
- **»Jeg bliver nødt til at roote det.«** Installationen kræver adgang til Androids fejlfinding via USB eller netværket. Root er kun nødvendig for nogle få ekstrafunktioner på visse modeller, og hver hardwareside angiver hvilke.
- **»Det skal have en fast adresse på mit netværk.«** Panel Assistant finder stadig panelet, hvis dets adresse ændrer sig.

<a id="check-before-you-buy"></a>

## Tjek, før du køber

1. **Android 8.0 eller nyere på ARM.** Android-versionen står som regel i annoncen. For 4-tommers Tuya-paneler (`T6E`, `S6E`, `86M`) skal du også kontrollere PX30 og 1–2 GB RAM / 8 GB lagerplads, så du undgår en `TPP01-Z` med RK3308 og Linux, der ligner Android-modellen.
2. **Slå modellen op på [Vælg et panel](/da/install/supported-panels/)** under et af de navne, den sælges under. Hvis den står der, så læs hardwaresiden, også oplysningerne om den firmware, den blev kontrolleret med. Hvis ejeren selv skal klargøre Android, kan Panel Assistant ikke installeres med fabriksfirmwaren.
3. **Hvis modellen ikke står på listen,** så spørg sælgeren, om USB-fejlfinding eller fejlfinding via netværket (ADB) kan slås til med den firmware, panelet leveres med. At Udviklerindstillinger findes i Indstillinger, er ikke nok i sig selv. Producenten kan begrænse adgangen til den fejlfindingsforbindelse, installationsprogrammet bruger.
4. **Tjek mål og strømforsyning.** Se efter vægdåsens størrelse, om panelet bruger netspænding, PoE eller DC, og hvad relæernes mærkestrøm er, hvis du vil styre en belastning.
5. **Vælg ud fra dit dashboard.** En lille, kvadratisk skærm passer til nogle få betjeningselementer. En skærm på 10 tommer med mere RAM passer til et helt dashboard.
6. **Køber du en brugt smartskærm fra et stort mærke?** Læs først producentens vilkår på hardwaresiden. En Meta Portal kræver for eksempel, at en Meta-konto forbliver logget ind.

Når panelet kommer, viser [Klargør panelet](/da/install/prepare-a-panel/) de to ting, du skal tjekke, før du tilføjer det.
