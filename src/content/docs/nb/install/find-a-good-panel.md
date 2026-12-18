---
title: Finn et godt panel
description: En kjøpeguide for deg som ikke har et veggpanel ennå. Les hvorfor et panel fra en lite kjent produsent ofte er et bedre kjøp enn en smartskjerm fra et stort merke, hvilke bekymringer som er reelle, og hva du bør sjekke før du betaler.
sourceCommit: 4c4363fb17bb354237170a8254b0b35ef2cf5a01
---

**Panelet som er enklest å leve med, kommer ofte fra en produsent du aldri har hørt om.** Annonsen sier lite, panelet selges under flere merkenavn, og det følger som regel ingen dokumentasjon med. Men det er laget for veggen og kjører ofte en vanlig utgave av Android med åpen tilgang til feilsøking. Det er den tilgangen du trenger for å installere Panel Assistant.

Med en smartskjerm fra et kjent merke er det omvendt. Maskinvaren er solid, men programvaren er laget for å holde skjermen bundet til produsenten. Noen modeller gir tilgang på bestemte vilkår. Andre kan ikke kjøre Panel Assistant i det hele tatt med fastvaren de leveres med.

<a id="two-kinds-of-panel"></a>

## To typer paneler

|                       | Panel fra en lite kjent produsent                                                                                                                                                                                                | Smartskjerm fra et stort merke                                                                                                                                                                                                                                                  |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Før du kjøper         | Lite informasjon. På [maskinvaresidene](/nb/hardware/) våre beskriver vi hva som sitter i hvert panel vi kjenner til, og hvilke [andre navn](/nb/install/supported-panels/#panelstøtte-og-rapporter-fra-eiere) det selges under. | Mye informasjon fra både produsenten og anmeldelser.                                                                                                                                                                                                                            |
| Installasjon          | På de fleste panelene på [Velg et panel](/nb/install/supported-panels/) kan Panel Assistant installeres med fabrikkfastvaren.                                                                                                    | [Aqara Panel Hub S1 Plus](/nb/hardware/panels/aqara/panel-hub-s1-plus/), [Echo Show](/nb/hardware/panels/amazon/echo-show-5-gen2/) med Fire OS og [Lenovo ThinkSmart View](/nb/hardware/panels/lenovo/thinksmart-view/) leveres låst og krever at eieren klargjør Android selv. |
| Vilkår                | Ingen vilkår fra produsenten når Panel Assistant er installert.                                                                                                                                                                  | Panel Assistant kan installeres på en [Meta Portal](/nb/hardware/panels/meta/), men da må du være innlogget på en Meta-konto hele tiden. Tilkoblingen for feilsøking forsvinner ved hver omstart.                                                                               |
| Bygd for              | Veggen, med montering i veggboks og på enkelte modeller releer, LED-lys, knapper og klimasensorer.                                                                                                                               | Bordet, med produsentens assistent og videosamtaler.                                                                                                                                                                                                                            |
| Nettlesermotor        | Ofte utdatert ved levering. På mange modeller [kan den oppdateres](/nb/hardware/guides/update-the-webview/).                                                                                                                     | Det produsenten tillater. På Portal 10" (2. generasjon) er det Chromium 138, som ikke lenger får sikkerhetsrettelser.                                                                                                                                                           |
| Hvor du får kjøpt det | Nytt fra selgere på nettmarkedsplasser.                                                                                                                                                                                          | Ofte bare brukt. Meta sluttet å selge Portal i 2022.                                                                                                                                                                                                                            |

<a id="panels-that-run-on-their-own-firmware"></a>

## Paneler som fungerer med produsentens fastvare

Panel Assistant har kjørt på alle disse panelene med produsentens egen fastvare. De er delt inn etter om det første trinnet, å slå på feilsøking, er dokumentert på maskinvaresiden. Støttenivåene er de samme som på [maskinvaresidene](/nb/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Oppsett med produsentens fastvare og dokumenterte trinn

| Panel                                                                                                                         | Støtte            | Sjekk først                                                                                                                                                                                      |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Sonoff NSPanel Pro 86P](/nb/hardware/panels/sonoff/nspanel-pro-86p/) og [120P](/nb/hardware/panels/sonoff/nspanel-pro-120p/) | Full              | Fra og med fastvareversjon 1.4 ble utviklermodus fjernet fra innstillingene. [Versjonstabellen](/nb/hardware/panels/sonoff/#firmware-quirks-by-version) viser hva hver versjon tillater.         |
| [Tuya TPA10](/nb/hardware/panels/tuya/tpa10/)                                                                                 | Full              | Både tilgangen til feilsøking og nettlesermotoren avhenger av fastvareversjonen. Maskinvaresiden viser hvilke versjoner eiere har rapportert.                                                    |
| [Shelly Wall Display X2i](/nb/hardware/panels/shelly/wall-display-x2i/)                                                       | Full              | Om utviklermodus kan låses opp, [avhenger av fastvaren](/nb/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).                                                                  |
| [Meta Portal 10" (2. generasjon)](/nb/hardware/panels/meta/portal-10-gen2/)                                                   | Preliminary       | Du må være innlogget på en Meta-konto hele tiden, og feilsøking må slås på igjen etter hver omstart. Les [Før du kjøper](/nb/hardware/panels/meta/portal-10-gen2/#before-you-buy).               |
| [Smatek S9E](/nb/hardware/panels/smatek/s9e/)                                                                                 | Community-tested  | Nettverksfeilsøking på port 5555 er på ved oppstart i begge de undersøkte byggene. Sjekk om du kjøper en modell for nettspenning eller PoE/DC.                                                   |
| [Electron WF2489T](/nb/hardware/panels/electron/wf2489t/), selges også som Apolosign WF2489T og ZHICAI SMT1019                | Community-tested  | Vanlige utvikleralternativer i Android 14 på fabrikkbygget V1.0A. USB-feilsøking og nettverksfeilsøking på port 5555 er på ved oppstart på leverandørbygget V2.0. Byggene gir ulik root-tilgang. |
| [Sunworld YC-SM55P](/nb/hardware/panels/sunworld/yc-sm55p/)                                                                   | Community-tested  | USB-feilsøking og nettverksfeilsøking på port 5555 er på ved oppstart i det undersøkte Android 14-bygget. Annonsene tilbyr også Android 11 eller 13. Sjekk hvilken versjon du kjøper.            |
| [Sonoff NSPanel Pro Gen2 86](/nb/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                 | Owner report only | Samme fremgangsmåte med eWeLink Developer Mode på undersøkt fastvare 4.8.0–4.9.6. Opplysningene fra fysisk maskinvare kommer fortsatt fra to enheter hos en eier, med 4.6.0 og 4.7.0.            |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Fungerer, men første trinn er ennå ikke dokumentert

Spør selgeren hvordan du slår på USB-feilsøking med fastvaren panelet leveres med, og sjekk at USB-porten kan overføre data.

| Panel                                                                                            | Støtte            | Sjekk først                                                                                    |
| ------------------------------------------------------------------------------------------------ | ----------------- | ---------------------------------------------------------------------------------------------- |
| [Electron WF1589T](/nb/hardware/panels/electron/wf1589t/)                                        | Full              | Hvordan du slår på feilsøking. Alle trinnene etterpå er dokumentert.                           |
| [Electron SMT156](/nb/hardware/panels/electron/smt156/)                                          | Community-tested  | Hvordan du slår på feilsøking.                                                                 |
| [Portworld YC-SM10P](/nb/hardware/panels/portworld/yc-sm10p/), selges også som Sunworld YC-SM10P | Community-tested  | To varianter selges under dette navnet. Rapportene gjelder varianten med RK3566 og Android 11. |
| [Electron SMT97T](/nb/hardware/panels/electron/smt97t/)                                          | Owner report only | Én rapport fra en eier.                                                                        |

<a id="where-you-live"></a>

## Hva avhenger av hvor du bor?

Tre ting avhenger av hvor du bor.

- **Veggboksen.** Størrelsen på veggbokser varierer fra land til land. [Sonoff NSPanel Pro](/nb/hardware/panels/sonoff/) selges som 86P og 120P, oppkalt etter veggboksene på 86 mm og 120 mm. [NSPanel Pro Gen2 86](/nb/hardware/panels/sonoff/nspanel-pro-gen2-86/) er laget for en 86 mm EU-boks. Sjekk at baksiden av panelet passer i boksen din.
- **Strømforsyning og releer.** Samme modell kan finnes i varianter for nettspenning, Power over Ethernet og lavspenning. [Smatek S9E](/nb/hardware/panels/smatek/s9e/) selges for AC 100–240 V og som S9PE-NZ for PoE eller DC 9–24 V. Sjekk releenes merkestrøm mot lasten du skal slå av og på. For NSPanel Pro Gen2 86 oppgis 5 A per relé og 10 A totalt for resistive laster. For andre typer last kan den tillatte strømmen være lavere. Releene krever at panelet er koblet til strømnettet. På [Shelly Wall Display X2i](/nb/hardware/panels/shelly/wall-display-x2i/) virker de ikke når panelet får strøm via USB.
- **Navnet i annonsen.** [Aqara Panel Hub S1 Plus](/nb/hardware/panels/aqara/panel-hub-s1-plus/) har én modell-ID for Europa, USA, Australia og Korea og en annen for Kina. [Tuya T6E](/nb/hardware/panels/tuya/t6e/) selges også av Smatek, Zemismart, Avatto og MOES. På [Velg et panel](/nb/install/supported-panels/) står alle navnene vi kjenner til, og hvert navn leder til siden for den aktuelle maskinvaren.

<a id="what-about-a-tablet"></a>

## Hva med et nettbrett?

Vi fraråder fortsatt å montere et nettbrett på veggen. Strømkabelen må føres fram til nettbrettet og er vanskelig å skjule. Batteriet står tilkoblet i årevis, og et litiumbatteri kan utgjøre en brannfare. Et gammelt nettbrett kan virke billig, men får ofte ikke lenger sikkerhetsoppdateringer og sliter med å kjøre et moderne dashbord. Et veggpanel passer i en veggboks, får strøm fra veggen og har ikke noe batteri som må lades. Det gir en ryddig og diskret montering.

<a id="the-fears-honestly"></a>

## Hvilke bekymringer er berettigede?

De fleste skrekkhistoriene handler om noen få problemer. Noen er reelle, men de fleste er allerede løst.

<a id="real-so-check-before-you-buy"></a>

### Reelle problemer du bør sjekke før du kjøper

- **Kasseterminaler ser ut til å passe, men er det dårligste valget.** En kasse- eller bestillingsterminal (EPOS) kan se ut som et stilrent veggpanel, men slike terminaler er nesten helt sikkert blant de mest låste Android-enhetene du kan kjøpe. De er også de minst sannsynlige til å kunne kjøre Panel Assistant.
- **Noen paneler er låst.** Noen få leveres med feilsøking avslått og uten en innstilling for å slå den på. De er samlet under [Krever at du klargjør Android selv](/nb/install/supported-panels/) på Velg et panel. Panel Assistant kan ikke installeres med fastvaren de leveres med. Enheter som er laget for andre oppgaver, som [Lenovo ThinkSmart View](/nb/hardware/panels/lenovo/thinksmart-view/) for møterom, har størst sannsynlighet for å være låst.
- **Fastvaren avgjør hvilken tilgang du får.** [Enkelte fastvareversjoner for Sonoff NSPanel Pro](/nb/hardware/panels/sonoff/) skjuler innstillingen for feilsøking. På Shelly Wall Display X2i [avhenger opplåsingen av fastvaren](/nb/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). På hver maskinvareside står det hvilken fastvare panelet ble sjekket med.
- **Produsenten kan endre vilkårene senere.** En oppdatering kan endre hva panelet tillater. På NSPanel Pro-siden finnes [en oversikt over hver fastvareversjon](/nb/hardware/panels/sonoff/#firmware-quirks-by-version). Meta har ikke publisert noen måte å gå tilbake etter en Portal-oppdatering. Derfor foreslår [maskinvaresiden](/nb/hardware/panels/meta/portal-10-gen2/#before-you-buy) å avvise nedlastingen under oppsettet.
- **Noen nettlesermotorer kan ikke oppdateres.** Bare Meta kan oppdatere motoren på Portal 10" (2. generasjon). Meta oppdaterte den sist til Chromium 138 i november 2026. Paneler med Android 8 eller 9 stopper også på Chromium 138, som ikke lenger får sikkerhetsrettelser. En nyere Android-versjon gir bedre rom for oppdateringer.
- **Minnet setter grensen for små paneler.** Med 2 GB RAM er det begrenset hvor krevende dashbord panelet kan kjøre. [Ytelsessammenligningen](/nb/hardware/#performance-comparison) viser en innstegsmodell, en modell i mellomklassen og en toppmodell side om side.
- **Noen 4-tommers Tuya-paneler ser ut som Android-paneler, men kjører Linux.** Oppføringer med tittelen «4-inch Tuya Smart Control Panel» blander Rockchip PX30-paneler med Android 8.1 (som [Tuya T6E](/nb/hardware/panels/tuya/t6e/), [Smatek S6E](/nb/hardware/panels/smatek/s6e/) og Sznaner 86M, FX og F7, med 1–2 GB RAM og 8 GB eMMC) med identiske `TPP01-Z`- og Smatek `P6EL`-partier med Linux og Rockchip RK3308 (256 MB RAM, 256 MB SPI NAND, Linux 5.10). Bare PX30-panelene med Android 8.1 kan kjøre Panel Assistant. `TPP01-Z` med RK3308 og Linux kan ikke kjøre Android-apper. Sjekk at oppføringen for modellen du bestiller, bekrefter Android 8.1, PX30, minst 1 GB RAM og 8 GB lagringsplass.

<a id="mostly-solved"></a>

### Problemer som stort sett er løst

- **«Dashbordet er tomt» eller «Nettleseren støttes ikke».** Det skyldes som regel en gammel system-WebView. Panel Assistant kan installere en verifisert WebView på støttede paneler under oppsettet. [Oppdater systemets WebView](/nb/hardware/guides/update-the-webview/) tar for seg resten.
- **«Modellen min står ikke på noen liste.»** Panel Assistant fungerer også på et panel som ikke står på listen, hvis det oppfyller [kravene](/nb/install/supported-panels/#dette-må-panelet-ha) om Android 8.0 eller nyere på ARM og tilgang til feilsøking. Generic-profilen dekker dashbordet, lysstyrke, skjermavslåing, lyd og standardsensorene.
- **«Ingen dokumenterer disse panelene.»** På [maskinvaresidene](/nb/hardware/) står det hva som sitter i hvert panel, hvor opplysningene kommer fra, og alle navnene panelet selges under.
- **«Jeg må roote det.»** Installeringen krever tilgang til Android-feilsøking via USB eller nettverket. Root trengs bare for noen få ekstrafunksjoner på enkelte modeller. På maskinvaresidene står det hvilke.
- **«Det trenger en fast adresse på nettverket mitt.»** Panel Assistant finner panelet selv om adressen endres.

<a id="check-before-you-buy"></a>

## Sjekk før du kjøper

1. **Android 8.0 eller nyere på ARM.** Annonsen oppgir som regel Android-versjonen. Sjekk også at 4-tommers Tuya-paneler (`T6E`, `S6E`, `86M`) har PX30, 1–2 GB RAM og 8 GB lagringsplass, så du ikke får et identisk `TPP01-Z`-panel med RK3308 og Linux.
2. **Slå opp modellen på [Velg et panel](/nb/install/supported-panels/)** under ett av navnene den selges under. Hvis du finner den, les maskinvaresiden, også opplysningene om fastvaren den ble sjekket med. Hvis panelet krever at eieren klargjør Android selv, kan Panel Assistant ikke installeres med fabrikkfastvaren.
3. **Hvis modellen ikke står på listen,** spør selgeren om USB-feilsøking eller feilsøking over nettverket (ADB) kan slås på med fastvaren panelet leveres med. Det holder ikke at Utvikleralternativer vises i Innstillinger. Produsenten kan begrense tilgangen til feilsøkingstilkoblingen installasjonsprogrammet bruker.
4. **Sjekk mål og strømforsyning.** Sjekk størrelsen på veggboksen, om panelet bruker nettspenning, PoE eller DC, og releenes merkestrøm hvis du skal koble en last inn og ut.
5. **Velg etter dashbordet ditt.** En liten, kvadratisk skjerm passer til noen få kontroller. En 10-tommers skjerm med mer RAM passer til et helt dashbord.
6. **Kjøper du en brukt smartskjerm fra et stort merke?** Les først om produsentens vilkår på maskinvaresiden. Med Meta Portal må du for eksempel være innlogget på en Meta-konto hele tiden.

Når panelet kommer, viser [Klargjør panelet](/nb/install/prepare-a-panel/) de to tingene du bør sjekke før du legger det til.
