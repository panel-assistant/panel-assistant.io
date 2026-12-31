---
title: Shelly Wall Display X2i
description: Konfigurer Shelly Wall Display X2i med Panel Assistant, og se, hvad der virker på dette 6,9-tommers panel med Android 11.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 tommer, 1440 × 720
support: Fuld
root: 'Root er ikke nødvendigt. Opsætningen kræver USB-fejlfinding, og det afhænger af firmwaren, hvordan du låser den op'
webview_ships_with: 'Chromium 131.0.6778.200 i firmware 2.5.4'
webview_can_reach: 'Chromium 131 — ifølge målinger før firmware 2.8.5 var kun producentens WebView tilgængelig. Der fandtes ingen nyere udbyder signeret af Shelly. Fra 2.8.5 kan ejeren selv vælge WebView. Udbyderne er ikke verificeret på denne X2i. Chromium 131 modtager ikke længere sikkerhedsrettelser fra Chromium-projektet'
released: '2025-12 (anslået)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

:::danger[Behold firmware 2.8.5 eller ældre]
**Opgrader endnu ikke din X2i til firmware 2.8.6 eller nyere.** I version 2.8.6 og 2.8.7 erstatter Shellys egen startapp Panel Assistant som startskærm. Du kan ikke rulle disse versioner tilbage fra Indstillinger, og X2i afviser nedgraderinger.

Se [firmwareadvarslen](/da/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Installer Panel Assistant

1. [Lås udviklertilstand op](#unlocking-developer-mode), og slå USB-fejlfinding til. Hvis du har panelet liggende på et bord, kan USB-kablet i trin 2 give det strøm, så du ikke behøver netstrøm.
2. Slut panelet til din computer med et **USB-A til USB-C**-kabel, der kan overføre data. Et USB-C til USB-C-kabel virker ikke.
3. Kør [USB-installationsprogrammet](/da/install/install-over-usb/) fra Home Assistant. Hvis panelet beder dig om at godkende en nøgle fra computeren, skal du godkende den.
4. Opret forbindelse til Wi-Fi, når installationsprogrammet åbner Wi-Fi-indstillingerne på panelet. Hvis det ikke sker, eller du springer dette trin over, skal du senere bruge **Netværksindstillinger** på panelet.
5. Hvis panelet beder dig om at vælge en startapp, skal du følge anvisningen på skærmen.
6. Lav de håndbevægelser, du bliver bedt om under opsætningen. De lærer panelet at registrere, når nogen er tæt på.

Hvis installationsprogrammet ikke kan finde panelet, kan du [prøve et andet kabel](/da/hardware/panels/shelly/#connecting-a-panel-to-a-computer).

Fra version 1.0 indstiller Panel Assistant skærm- og tekststørrelsen. Det slår også den lille Shelly-kontrol fra, som vises oven på alle apps.

Hvis du vil åbne Shellys egen app, skal du vise navigationslinjen og lade **Startapp** stå på automatisk valg under **Konfigurer**. Åbn derefter **Appstarter**, og vælg Shellys app, hvis den står på listen.

<a id="unlocking-developer-mode"></a>

## Oplåsning af udviklertilstand

Denne skjulte oplåsning virkede på tidligere firmwareversioner, herunder 2.5.4. En [ejer fortæller, at den ikke længere virker på 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125).

1. Åbn **Indstillinger → Generelt → Om enheden**.
2. Tryk på **værdierne** til højre i de to rækker i rækkefølgen nedenfor. Tryk i et jævnt tempo, da skærmen vender tilbage til startvisningen efter få sekunder uden tryk.

   > **Firmwareversion:**, **Hardwarerevision:**, **Firmwareversion:**, **Firmwareversion:**, **Hardwarerevision:**, **Firmwareversion:**, **Hardwarerevision:**, **Hardwarerevision:**

   ![X2i's skærm Om enheden. Et kort med hardwareoplysninger viser serienummer, enheds-ID, numerisk enheds-ID og hardwarerevision. De første tre værdier er skjult på billedet. Et kort med softwareoplysninger nedenunder viser firmwareversion, firmwaredato, WebView og WebView-version. I rækken Hardwarerevision på det øverste kort og rækken Firmwareversion på det nederste har værdien til højre en fuldt optrukket ramme og etiketten til venstre en stiplet ramme. Under kortene findes en kontakt til nedbrudsrapporter og en knap til at søge efter opdateringer.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

3. Hvis der ikke åbnes noget, skal du gentage rækkefølgen på de to **etiketter** med stiplede rammer.
4. Slå USB-fejlfinding til under **Udviklerindstillinger**, som nu findes i Indstillinger.

Hvis oplåsningen ikke virker, skal du spørge Shelly, hvordan du aktiverer udviklertilstand på netop din model og firmwareversion. Vi kender ingen måde at aktivere netværks-ADB på uden en computer, så den første installation kræver USB.

<a id="screen-off-and-waking"></a>

## Sluk og væk skærmen

Fra Panel Assistant 1.0 kan panelappen slukke bagbelysningen helt uden root. Sådan vækker du skærmen:

- **Berøring:** Tryk én gang på skærmen.
- **Nærhed:** Vink, eller gå hen til panelet. Det kræver, at du har lavet håndbevægelserne under opsætningen.
- **Home Assistant:** Tænd skærmen manuelt eller via en automatisering.

Fra 1.1.0-rc2 bruger panelet i stedet Androids skærmtimeout eller skærmlås, hvis Shellys adgangskodebeskyttelse er slået til. Hvis ingen af delene virker, kan panelet kun dæmpe skærmen.

Med en Shelly-adgangskode aktiveret vækkede et simuleret tryk ikke vores panel. Vi har ikke testet fysisk berøring. Home Assistant tændte skærmen igen, efter at vi fjernede adgangskoden.

<a id="relays"></a>

## Relæer

Fra version 1.0.1 af panelappen kan Panel Assistant slå relæerne i strømsoklen til og fra uden root. Det virkede på den X2i, vi testede. Betjeningsknapperne vises i Home Assistant, når panelets profil og firmware understøtter dem.

- **Relæerne virker ikke, mens panelet får strøm via USB.** De kræver netstrøm gennem strømsoklen.
- En firmwareopdatering fra Shelly kan blokere relæstyringen.
- Fra 1.1.0-rc2 tænder eller slukker en trykknap på SW-klemmen Relæ 1, også uden Home Assistant. Med Shelly-firmware 2.8.6 eller nyere virker det kun, mens skærmen er tændt. Du kan ikke slå denne funktion fra.

<a id="what-this-panel-does-not-have"></a>

## Hvad dette panel ikke har

- **Seneste apps:** Firmwaren har ingen opgaveskifter.
- **Hardware:** Intet kamera, ingen temperatur- eller luftfugtighedssensor og ingen fysiske knapper.
- **Root:** Fabriksfirmwaren har ingen understøttet metode til at få root. Genstart fra panelappen kræver root.

Skærmbilleder og fjerntryk kan fungere uden root via tilgængelighedstjenesten. Fjerntryk afhænger også af dine sikkerhedsindstillinger.

Fællesskabets rootmetode ændrer bootpartitionen, og vi har ingen verificeret kopi, som vi kan gendanne den fra. Skriv aldrig partitionen `security` eller `trust` fra en anden enhed til panelet. Læs [bemærkningerne om sikkerhedskopiering af Shelly-firmware](/da/hardware/guides/firmware-backup-and-restore/#per-panel-notes), før du kopierer en partition.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Firmware og betydningen af den version, panelet blev leveret med

Disse resultater stammer fra én X2i, der blev leveret med 2.5.4.

| Firmware                  | Hvad vi fandt på dette panel                                                                                                                                                                               |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.5.4                     | Hverken enhedsejer eller enhedsadministrator                                                                                                                                                               |
| 2.7.4                     | Shellys startapp overtager rollen som enhedsejer i Android og kan ikke længere deaktiveres. Den begrænsede ikke andre apps. Panel Assistant forblev startskærm og kørte videre                             |
| 2.8.2                     | En appopdatering via Home Assistant bevarede indstillingerne og startskærmen                                                                                                                               |
| 2.8.3                     | En ny installation via netværket blev gennemført. Appopdateringer via Home Assistant blev ikke testet på denne version                                                                                     |
| 2.8.2 og 2.8.3            | Gendannelse af indstillinger, lysstyrke efter genstart og skærmslukning (uden Shelly-adgangskode) virkede. Ved gendannelse springes indstillingerne for deaktivering af opstartslyden og netværks-ADB over |
| 2.8.4 og 2.8.5            | Delvist testet. Se [siden for modelserien](/da/hardware/panels/shelly/#current-firmware-and-compatibility)                                                                                                 |
| Sikkerhedspakke til 2.8.5 | Denne pakke hentes separat og fik panelet til at bede om godkendelse af computerens nøgle på skærmen. Det gjaldt ikke standardopdateringen til 2.8.5                                                       |

På 2.8.2 og 2.8.3 har vi hverken testet vækning med en finger på skærmen eller foretaget målinger med nærheds- og lyssensorerne.

Firmware 2.8.0 til 2.8.5 har funktionen **Afinstaller alle opdateringer**, som fører Shellys app tilbage til den version, panelet blev leveret med. **Hvis dit panel blev leveret med firmware ældre end 2.6.2, nulstiller funktionen også panelet til fabriksindstillingerne.** Vi har ikke verificeret, at Panel Assistant bevares.

Tag først separate sikkerhedskopier af indstillingerne for Panel Assistant og Shelly. Ingen af dem er en komplet sikkerhedskopi af Android. Læs derefter [bemærkningerne om gendannelse](/da/hardware/panels/shelly/#returning-to-the-shipped-version).

<a id="specifications"></a>

## Specifikationer

Firmwaren har kodenavnet **Jenna** og følger opdateringssporet **WallDisplayV2**. Den kan bruge Shellys indbyggede AppStore.

|           |                                                                                                                                                                                                                                                                                                                               |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC       | RK3326-S ifølge Shellys specifikation. Chippen angiver RK3326-familien og fire Cortex-A35-kerner                                                                                                                                                                                                                              |
| Skærm     | **1440×720**, 6,9 tommer, 240 dpi                                                                                                                                                                                                                                                                                             |
| Android   | 11 (API 30), arm64-v8a, `user`-build                                                                                                                                                                                                                                                                                          |
| WebView   | Chromium **131.0.6778.200** som leveret med 2.5.4, over Panel Assistants minimumskrav. Før 2.8.5 var kun producentens WebView tilgængelig. Firmware 2.8.5 tilføjede muligheden for selv at vælge WebView. Det er ikke verificeret på denne X2i. Chromium 131 modtager ikke længere sikkerhedsrettelser fra Chromium-projektet |
| Sensorer  | Nærhed og omgivelseslys (Sensortek STK3A5x). Ingen af dem kræver tilladelse                                                                                                                                                                                                                                                   |
| Mikrofon  | Indbygget. Tale opfanges fint tæt på panelet, men mikrofonen har svært ved at opfange tale fra den anden ende af rummet                                                                                                                                                                                                       |
| Højttaler | Indbygget                                                                                                                                                                                                                                                                                                                     |
| Relæ      | Udskiftelig sokkel med 1 udgang som standard og en sokkel med 2 udgange som tilvalg                                                                                                                                                                                                                                           |
| Udgivet   | Omkring 22. december 2025 i Europa (anslået, [Notebookcheck](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                                                                                        |

Kilde: [Shellys vidensbase om Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
