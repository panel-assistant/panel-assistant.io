---
title: Shelly Wall Display X2i
description: Hardwareoplysninger om Shelly Wall Display X2i, et 6,9 tommer RK3326-S-panel med Android 11, kodenavn Jenna, målt på en fysisk enhed.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 tommer, 1440 × 720
support: Fuld
root: 'Root er ikke nødvendigt; opsætningen kræver USB-fejlfinding, hvis oplåsning afhænger af firmwaren'
webview_ships_with: 'Chromium 131.0.6778.200 i firmware 2.5.4'
webview_can_reach: 'Chromium 131 — kun producentens før firmware 2.8.5 ifølge målinger; ingen nyere Shelly-signeret udbyder var tilgængelig. 2.8.5 tilføjer et WebView, som ejeren kan vælge; dets udbydere er ikke verificeret på denne X2i. Chromium 131 modtager ikke længere sikkerhedsrettelser fra Chromium-projektet'
released: '2025-12 (anslået)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

:::danger[Behold firmware 2.8.5 eller ældre]
**Opgrader ikke din Shelly Wall Display X2i til firmware 2.8.6 eller 2.8.7, før kompatibiliteten er verificeret.** I firmware 2.8.6 og 2.8.7 er den kontrol, der kunne undtage enkelte modeller fra enhedsejerens låsning af startappen, fjernet. I stedet er der tilføjet overvågning af `ACTION_PREFERRED_ACTIVITY_CHANGED`. Hver gang Stargates hovedaktivitet kører, eller HOME-appen skifter, bruger overvågningen enhedsejerens rettigheder til ubetinget at sætte Shellys Stargate tilbage som vedvarende foretrukken HOME-app. Firmware 2.8.6 fjerner også **Uninstall all updates**, så opgraderingen kan ikke rulles tilbage fra indstillingerne. Se [firmwareadvarslen for modelserien](/da/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Dette er den ene Shelly Wall Display, som er undersøgt på fysisk hardware.** Historiske målinger kommer fra en enkelt detailenhed med fabriksfirmware 2.5.4 og derefter 2.7.4. Udvalgte funktioner er siden kontrolleret på 2.8.2, 2.8.3, 2.8.4 og 2.8.5 under udviklingen af udgave 1.0; [firmwareafsnittet](#firmware-and-why-the-shipped-version-matters) angiver begrænsningerne. Specifikationstabellen blander disse målinger med Shellys egne produktdata. Det, X2i lærte os om Shellys firmware, former også understøttelsen af [X1i](/da/hardware/panels/shelly/wall-display-x1i/) og [XL](/da/hardware/panels/shelly/wall-display-xl/), som [familiesiden](/da/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) forklarer; hardwareoplysningerne her tilhører kun X2i.
:::

Wall Display X2i, firmwarekodenavn **Jenna**, er et 6,9 tommer 1440×720-panel med Rockchip RK3326 (fire Cortex-A35), Android 11 og arm64-v8a. Shellys specifikation angiver RK3326-S-varianten; selve chippen rapporterer kun RK3326-familien, hvilket stemmer med det. Den bruger det moderne **WallDisplayV2**-OTA-spor sammen med X1i, XL, Maverick og Dayna og har adgang til den indbyggede AppStore.

Panel Assistant kører som en almindelig Android-app. **Den målte opsætning og daglige styring virker uden root**: installation, tildeling af egne tilladelser, sensorer, lysstyrke, overtagelse af startskærmen samt fuld skærmslukning og opvågning. [Udviklingskontrollerne på 2.8.2](#firmware-and-why-the-shipped-version-matters) dækker kun de angivne funktioner. Root ville stadig give nogle få ekstra privilegerede funktioner, angivet under [Hvad denne firmware ikke har](#what-this-firmware-does-not-have). Det gør X2i til den mindst begrænsede Shelly Wall Display dokumenteret her og den eneste med en bekræftet installationsmetode.

<a id="also-sold-as"></a>

## Sælges også som

Shelly Wall Display X2i, firmwarekodenavn Jenna.

|          |                                                                                                                                                                                                                                                                                                                           |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | RK3326-S ifølge Shellys specifikation; chippen rapporterer RK3326-familien, fire Cortex-A35                                                                                                                                                                                                                               |
| Skærm    | **1440×720**, 6,9 tommer, 240 dpi                                                                                                                                                                                                                                                                                         |
| Android  | 11 (API 30), arm64-v8a, `user`-build                                                                                                                                                                                                                                                                                      |
| WebView  | Chromium **131.0.6778.200** som leveret, over Panel Assistants minimum; kun producentens før 2.8.5 og ingen nyere Shelly-signeret udbyder; de valgbare WebView-implementeringer, Shelly indførte i 2.8.5, er ikke verificeret på denne X2i. Chromium 131 modtager ikke længere sikkerhedsrettelser fra Chromium-projektet |
| Sensorer | Nærhed og omgivelseslys, begge almindelige Android-sensorer uden tilladelseskrav; **ingen temperatur- eller luftfugtighedssensor**                                                                                                                                                                                        |
| Mikrofon | Indbygget; vækkeord og stemmekommandoer virker tæt på panelet, og opfangning på tværs af et rum er svag                                                                                                                                                                                                                   |
| Relæ     | Udskiftelig sokkel: 1 udgang som standard, valgfri sokkel med 2 udgange. Kobling uden root bekræftet; direkte Panel Assistant-styring er tilgængelig fra panelapp 1.0.1; se [Relæer](#relays)                                                                                                                             |
| Root     | Ikke nødvendigt. Opsætningen bruger USB-fejlfinding; se den firmwareafhængige [oplåsning af udviklertilstand](#unlocking-developer-mode)                                                                                                                                                                                  |
| Udgivet  | Cirka december 2025 (anslået); Shelly udgav stille X2i i Europa omkring 22. december 2025 ([lanceringsomtale, Notebookcheck, december 2025](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                     |

<a id="unlocking-developer-mode"></a>

## Oplåsning af udviklertilstand

Den skjulte oplåsning nedenfor blev bekræftet på en X2i med tidligere firmware, herunder 2.5.4. Tilgængeligheden afhænger af firmwaren: en [ejerrapport om 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125) siger, at sekvensen under Om enheden ikke længere åbner udviklertilstand. Rapporten fastslår ikke permanent fjernelse eller adfærden på alle modeller. Hvis den ikke er tilgængelig, skal du bede Shelly om den understøttede procedure til udviklertilstand for netop din model og firmware, før du forsøger installation.

På den bekræftede firmware åbner du <span lang="en">**Settings → General → About Device**</span> og trykker på **værdierne** til højre i disse to rækker i denne rækkefølge:

> <span lang="en">**FW Version:**, **Hardware Revision:**, **FW Version:**, **FW Version:**, **Hardware Revision:**, **FW Version:**, **Hardware Revision:**, **Hardware Revision:**</span>

![X2i's skærm Om enheden. Et kort med hardwareoplysninger viser serienummer, enheds-ID, numerisk enheds-ID og hardwarerevision; de første tre værdier er skjult i billedet. Et kort med softwareoplysninger nedenunder viser firmwareversion, firmwaredato, WebView og WebView-version. I rækken Hardware Revision på det øverste kort og rækken FW Version på det nederste har værdien til højre en fuldt optrukket ramme og etiketten til venstre en stiplet ramme. Under kortene findes en kontakt til nedbrudsrapporter og en knap til at søge efter opdateringer.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

**Tryk på de to værdier med fuldt optrukne rammer. Hvis der ikke åbnes noget, skal du gentage rækkefølgen på de to etiketter med stiplede rammer.** Vi har låst to X2i-paneler op. Det ene reagerede kun på værdierne, det andet kun på etiketterne. Begge kørte firmware 2.5.4, og vi ved ikke, hvorfor de reagerede forskelligt.

Der sker ikke noget, når du trykker på kortoverskrifterne <span lang="en">"Hardware Information"</span> og <span lang="en">"Software Information"</span>. De korrekte tryksteder garanterer ikke, at oplåsningen findes på din firmware.

Skærmen vender tilbage til startvisningen efter få sekunders inaktivitet, så tryk i et jævnt tempo frem for at holde pause for at kontrollere mellem trykkene.

På den målte tidligere firmware dukkede udviklerindstillinger og USB-fejlfinding derefter op i Indstillinger. Et USB-A til USB-C-kabel forbandt panelet med adb, **uden en godkendelsesdialog på skærmen**. Observationerne fastslår ikke samme opsætningsadfærd på senere firmware.

Der findes ingen kendt måde at aktivere netværks-ADB på X2i uden en computer. Når USB-fejlfinding er tilgængelig, skal du derfor installere via USB med [browserinstallationsprogrammet](/da/install/install-over-usb/).

:::caution
Et USB-C til USB-C-kabel giver **hverken strøm til panelet eller USB-registrering**. USB-porten er forbundet til ældre værtsstrøm, så en USB-C-kilde aktiverer aldrig forsyningen. Brug et USB-A til USB-C-kabel, som Shellys egen dokumentation angiver.

**Kabeltypen fortæller ikke alt, og netop dette kan koste en eftermiddag.** Et kabel kan give panelet strøm uden at overføre data, og skærmen lyser i begge tilfælde. Her krævede det fem kabler. Se [Tilslutning af et panel til en computer](/da/hardware/panels/shelly/#connecting-a-panel-to-a-computer) på familiesiden.

Bemærk også, at **relæterminalerne er inaktive, mens panelet får strøm via USB**. Relæadfærd kan kun kontrolleres med netstrøm via strømsoklen.
:::

<a id="installing-panel-assistant"></a>

## Installation af Panel Assistant

[Browserinstallationsprogrammet](/da/install/install-over-usb/) gennemførte på en fabriksenhed via USB uden root: det installerede appen manuelt og tildelte alle nødvendige tilladelser, herunder tilgængelighed, ændring af indstillinger og visning oven på andre apps. Derfra færdiggør Panel Assistant 1.0 opsætningen af X2i for dig:

- **Det tildeler den ekstra tilladelse, fuld skærmslukning kræver.** Shellys firmware holder skærmen tændt, mens panelet får strøm, og appen skal have tilladelse til at ophæve det, mens skærmen er slukket, og gendanne det bagefter. Panel Assistant tildeler tilladelsen ved opsætning og igen efter hver opdatering.
- **Det indstiller skærm- og tekststørrelse** til denne skærm, så betjeningspanelet og panelets egne sider har den rette skala fra første start.
- **Det slår Shellys hjørneoverlejring fra**, den lille Shelly-kontrol, som firmwaren ellers tegner over alle apps, så betjeningspanelet er rent. Med navigationslinjen synlig og dens launcher indstillet til <span lang="en">**Auto**</span> åbner du <span lang="en">**Launcher**</span> og vælger Shellys app, hvis den vises i appoversigten, som på den målte X2i.
- **Det guider dig gennem nærhedsopsætning.** Et par håndbevægelser foran panelet lærer det forskellen mellem nærhed og fri afstand, hvilket gør det muligt at vække skærmen med et vink.

To opsætningsdetaljer er gode at kende på forhånd:

- **Wi-Fi tilsluttes på panelet under installationen.** Et nyt panel har endnu intet netværk. Når appen er installeret, åbner USB-installationsprogrammet Wi-Fi-indstillingerne på X2i via kablet, venter, mens du forbinder det dér, og fortsætter derefter direkte til opsætningen i samme browserfane. Hvis du springer dette trin over, kan du tilslutte Wi-Fi senere via **Netværksindstillinger** på panelets skærm.
- **Opsætningen forsøger at gøre Panel Assistant til startapp og kontrollerer resultatet.** Følg eventuelle resterende anvisninger i appvælgeren. Valg som startapp virker uden root, og appen beholder derefter startskærmen pålideligt. Shellys overvågning af tilbagevenden til start overtager den ikke igen.

<a id="screen-off-and-waking"></a>

## Skærmslukning og opvågning

Fra Panel Assistant **1.0** slukker panelappen X2i's bagbelysning helt via Shellys lokale Stargate-API uden root, mens Android forbliver vågen. Den første vækkegestus opfanges, så den ikke også betjener betjeningspanelet. Tidligere udgaver kunne kun dæmpe skærmen.

**Hvis Shellys adgangskodebeskyttelse er aktiveret**, kræver skærm-API'et Digest-autentificering. Hvis det lokale API ikke kan slukke skærmen, forsøger panelappen Androids skærmtimeout og derefter skærmlås via enhedsadministrator, hvis tilgængelig. Hvis ingen af dem virker, kan den dæmpe skærmen i stedet. Home Assistant kan anmode om tændt skærm efter Android-dvale. I [firmwarekontrollen](#firmware-and-why-the-shipped-version-matters) kom skærmen tilbage, efter at Shellys adgangskodebeskyttelse blev fjernet.

Vækkemetoderne er:

- **Berøring.** En enkelt berøring vækker panelet; dobbelttryk er ikke nødvendigt.
- **Et vink eller en person, der nærmer sig.** Panel Assistant overvåger nærhedssensoren og vækker panelet, når nogen kommer tæt på. Det kræver nærhedskalibrering gennem opsætningen.
- **Home Assistant.** Tænd panelets skærm manuelt eller fra en automatisering.

Nærhedskalibrering lader også panelet forblive vågent, mens nogen er tæt på. Funktionerne blev fastslået i de tidligere målinger; [udviklingskontrollerne på 2.8.2](#firmware-and-why-the-shipped-version-matters) dækker injiceret vækning og gendannelse via Home Assistant, mens fysisk berøring og nærhed stadig mangler kontrol. X2i har ingen fysisk knap eller låseskærm, som skal passeres efter opvågning.

<a id="sensors"></a>

## Sensorer

Nærhed og omgivelseslys udstilles begge gennem Androids standard-API til sensorer og kræver ingen tilladelse. Panel Assistant rapporterede at læse nærhed via sin rå Sensortek-metode frem for Android-sensoren, som appens diagnostik kalder `driver_raw16`, og rapporterer den som et signal med et værdiinterval frem for et nær/fjern-flag. Uanset metode læser appen som en almindelig app uden privilegier. Nærhedssensoren er registreret som en vækkesensor og bliver ved med at rapportere, mens skærmen er helt slukket, hvilket gør vækning med et vink mulig. Begge dele er Sensortek STK3A5x-enheder på samme I²C-adresse.

X2i har **ingen fysiske knapper**. XL's F1–F4-kortlægning af frontknapper gælder ikke denne model.

X2i har **ingen temperatur- eller luftfugtighedssensor**, så panelet selv leverer ingen rumklimamålinger.

<a id="relays"></a>

## Relæer

X2i's strømsokkel udstiller `/sys/class/strelay/relay1` og `relay2`, med læse- og skriverettigheder for alle. Uprivilegerede skrivninger koblede hørbart kontakterne på den målte enhed. **Direkte Panel Assistant-relæstyring er tilgængelig fra panelapp 1.0.1**, der bruger disse filer som en almindelig app, når den valgte profil angiver metoden, og den kørende app kan læse og skrive den. Det fastslår ikke relæstyring på alle Shelly-modeller.

To betingelser gælder for denne målte metode:

- Relæer er inaktive, når panelet strømforsynes via USB. De kræver netstrøm gennem strømsoklen.
- Den målte firmware er permissiv. En firmwareopdatering, der håndhæver en politik, som afviser adgang, kan blokere appen, selv om filrettighederne ser uændrede ud.

Relæstyringen vises i Home Assistant, når panelets profil og kørende firmware understøtter den.

<a id="what-this-firmware-does-not-have"></a>

## Hvad denne firmware ikke har

- **Slet ingen Seneste-funktion.** Firmwaren ignorerer Seneste-knappen, og Androids tilgængelighedshandling for Seneste gør heller intet, begge testet med en almindelig app og med Indstillinger forrest. Årsagen ligger under begge: systemet logger, at opgavemappen for seneste apps ikke findes, så ingen metode kan frembringe en opgaveskifter. Panel Assistant tilbyder Tilbage og Hjem på dette panel, men ingen Seneste-kontrol.
- **Intet kamera.** Firmwaren angiver kamerafunktioner uden tilhørende hardware, og Android opregner intet kamera. Profilen angiver heller intet kamera, så Panel Assistant tilbyder korrekt ingen her.
- **Ingen root.** Der findes ingen `su` eller understøttet måde at få root fra fabriksskallen. Opsætning og daglig brug kræver ikke root, og Panel Assistant installerer og opdaterer appen uden det. Genstart fra panelappen kræver stadig root. Navigationslinjen kan åbne Shellys brugerflade på den målte firmware som beskrevet under [Installation af Panel Assistant](#installing-panel-assistant). Android 11 eller nyere kan også levere skærmbilleder og tryk via den aktiverede tilgængelighedstjeneste uden root. Fjerntryk er fortsat underlagt sikkerhedsindstillinger. De indbyggede relæer er beskrevet ovenfor.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Firmware, og hvorfor den leverede version betyder noget

Den undersøgte enhed ankom fabriksny med **2.5.4** og blev senere opdateret til **2.7.4**, **2.8.2** og **2.8.3**; kontrollerne nedenfor kommer fra disse versioner. Den blev senere kontrolleret på 2.8.4 og 2.8.5, registreret på [familiesiden](/da/hardware/panels/shelly/#firmware-versions-that-affect-third-party-apps). Den observerede 2.7.4-opdatering ændrede enhedsejerskab uden at afbryde Panel Assistant:

- På 2.5.4 er der **hverken enhedsejer eller enhedsadministrator overhovedet**.
- **2.7.4 installerer Shellys launcher som enhedsejer.** På den undersøgte enhed mistede Panel Assistant intet: appen forblev startskærm, kørte videre og forblev online i Home Assistant, og enhedsejeren pålægger ingen begrænsninger på andre apps. Fra 2.7.4 er Shellys launcher en beskyttet pakke og kan ikke deaktiveres; fabriksudgaven 2.5.4 opførte sig anderledes, så stol ikke på den adfærd.
- **2.8.3 beholder samme enhedsejer, stadig uden begrænsninger.** Ejerskabsfilerne er uændrede fra 2.7.4, og Shellys launcher forhindrer ikke andre apps i at blive installeret, bruge adb eller køre en tilgængelighedstjeneste. Den **2026-10-15** lykkedes en ny installation af et Panel Assistant 1.0-prøvebuild via Home Assistants netværksmetode på 2.8.3, hvorefter panelet viste sit Home Assistant-betjeningspanel.
- **Sikkerhedspakken til 2.8.5**, en separat download fra standardopdateringen 2.8.5, aktiverede adb-nøglegodkendelse på den testede X2i: adb bad derefter om at få nøglen accepteret på skærmen. Det beskriver ikke standardpakken, ældre firmware eller andre modeller.

Ved kontrollen den **2026-10-12** tilbød begge firmwarespor **stabil 2.8.3**, build `20261012-141904/2.8.3-48174502c`, uden beta. Den **2026-10-13** blev en X2i med **2.8.3**, build `20261012-141904/2.8.3-48174502c`, kontrolleret med et signeret build under udviklingen af Panel Assistant **1.0**. Producentens firmwareopdatering bevarede appindstillinger, valg af startskærm og Home Assistant-forbindelse. De målte funktioner nedenfor blev også kontrolleret på 2.8.2, build `20261008-101206/2.8.2-7bb488885`:

- **Gendannelse af indstillinger:** 84 understøttede indstillinger gendannet; undertrykkelse af opstartslyd og netværks-ADB var udtrykkeligt utilgængelige og blev sprunget over. Ingen gendannelsesfejl eller fejl ved tilbageførsel blev rapporteret. En faktisk gendannelse blev kontrolleret på 2.8.3 efter producentopdateringen.
- **Opdatering via Panel Assistant, kun på 2.8.2:** en normal opdatering på stedet blev gennemført via Home Assistant, med Androids installationsbekræftelse accepteret. Appen beholdt sine indstillinger og startskærmsrollen, og Home Assistant rapporterede den som sund bagefter. Ingen genstart, nulstilling eller afinstallation var nødvendig. Denne metode er ikke kvalificeret på 2.8.3.
- **Lysstyrke ved start og genstart:** den ønskede lysstyrke overlevede start og genstart. Efter API-skærmslukning og injiceret vækning holdt lysstyrken efter 5 og 30 sekunder; ved overlappende lysstyrkekommandoer vandt den nyeste. Den første injicerede gestus blev opfanget frem for at åbne menuen nedenunder.
- **Skærmstyring:** API-skærmslukning virkede med Shelly-autentificering deaktiveret. Med adgangskodebeskyttelse aktiveret leverede Android-dvale reservefunktionen, og Home Assistant-skærmtænding gendannede panelet, efter at adgangskodebeskyttelsen var fjernet. Et injiceret tryk vækkede ikke det sovende panel i denne test; fysisk berøringsvækning med adgangskodebeskyttelse er fortsat ikke kvalificeret.

Disse test dækker kun disse funktioner; rettelserne til skærmstyring udkom i 1.0. De fastslår ikke fuld kompatibilitet med nogen af firmwareversionerne. Berøring med en rigtig finger og parrede nær/fjern-målinger af nærhed og omgivelseslys mangler stadig kvalificering. Nærhedsdriveren var sund, men krævede stadig kalibrering. Angiv din firmwareversion, når du rapporterer et problem efter en opdatering.

Fra **2.8.0** til og med **2.8.5** tilbød nyere modeller <span lang="en">**Uninstall all updates**</span> for at vende tilbage til den leverede version af producentappen. **Firmware 2.8.6 fjerner denne mulighed** og indfører en ubetinget låsning af HOME-appen via Androids Device Owner-rolle på alle WallDisplayV2-modeller (`X2i`, `X1i`, `U1`, `D1` og `XL`). Låsningen er også med i 2.8.7. Gen 1 `WallDisplay` bygger en `DeviceAdminBridge`-stub uden funktion. Behold **2.8.5 eller ældre** på din X2i, indtil kompatibiliteten med 2.8.6 og nyere er verificeret. Denne enheds leverede 2.5.4 er ældre end 2.6.2, så ifølge Shelly nulstiller handlingen også til fabriksindstillinger. Tag først separate sikkerhedskopier af Panel Assistant- og Shelly-indstillinger. Ingen af dem er et komplet Android-gendannelsesbillede. Det er ikke verificeret, at Panel Assistant bevares gennem handlingen. Se [familiens gendannelsesnoter](/da/hardware/panels/shelly/#returning-to-the-shipped-version) for de præcise begrænsninger.

Se [Wall Display-familiesiden](/da/hardware/panels/shelly/) for OTA-endepunkterne på `WallDisplayV2`-sporet og firmwareversionshistorikken.

<a id="lower-level-access"></a>

## Adgang på lavere niveau

For fuldstændighedens skyld, ikke fordi Panel Assistant behøver noget af det:

- `adb reboot loader` sætter panelet i Rockchip Loader-tilstand, hvor partitionstabellen kan læses korrekt. **Læsefejl ved 32 MiB:** Fra og med absolut LBA `65536` (`32.0 MiB`) får du lydløst fyld med `0xCC`, selv om kommandoen afslutter med status 0. Derfor afkortes `boot` efter 7 MiB, og udlæsninger af `recovery`, `super`, `stback` og `userdata` bliver korrupte. Metoden kan dermed ikke levere pålidelige images af hele partitioner. Kontrollér de karakteristiske byte (magic bytes) i dataene frem for at stole på afslutningsstatus. Skriv aldrig `security` eller `trust` fra én enhed til en anden.
- Maskrom-tilstand afviser en usigneret loader: boot-ROM'en håndhæver en signatur.
- Bootloaderen rapporterer sig som sikker og låst. Fællesskabets rootmetode ændrer den aktive bootpartition, og der findes intet verificeret gendannelsesbillede til at gendanne den partition på den undersøgte enhed. Panel Assistant bruger ingen sådan ændring.

<a id="source"></a>

## Kilde

[Shelly Wall Display X2i-vidensbase](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
