---
title: Shelly Wall Display X2i
description: Sett opp Shelly Wall Display X2i med Panel Assistant og se hva som fungerer på dette 6,9-tommers panelet med Android 11.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 tommer, 1440 × 720
support: Full
root: 'Root trengs ikke. Oppsettet krever USB-feilsøking. Hvordan du låser opp denne funksjonen, avhenger av fastvaren'
webview_ships_with: 'Chromium 131.0.6778.200 på fastvare 2.5.4'
webview_can_reach: 'Chromium 131 – før fastvare 2.8.5 viste målingene at bare produsentens WebView var tilgjengelig. Det fantes ingen nyere WebView-leverandør signert av Shelly. Fra 2.8.5 kan eieren velge WebView. Leverandørene er ikke verifisert på denne X2i-en. Chromium 131 får ikke lenger sikkerhetsrettelser fra Chromium-prosjektet'
released: '2025-12 (anslått)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

:::danger[Behold fastvare 2.8.5 eller eldre]
**Ikke oppgrader X2i-en din til fastvare 2.8.6 eller nyere ennå.** I versjon 2.8.6 og 2.8.7 erstatter Shellys startprogram, selskapets egen startskjermapp, Panel Assistant som startskjerm. Du kan ikke rulle tilbake disse versjonene fra Innstillinger, og X2i avviser nedgraderinger.

Se [fastvareadvarselen](/nb/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Installer Panel Assistant

1. [Lås opp utviklermodus](#unlocking-developer-mode) og slå på USB-feilsøking. Når du setter opp panelet på et bord, kan USB-kabelen i trinn 2 gi det strøm, så du trenger ikke nettspenning.
2. Koble panelet til datamaskinen med en **USB-A-til-USB-C**-kabel som overfører data. En USB-C-til-USB-C-kabel fungerer ikke.
3. Kjør [USB-installasjonsprogrammet](/nb/install/install-over-usb/) fra Home Assistant. Hvis panelet ber deg godta en nøkkel fra datamaskinen, godtar du den.
4. Koble til Wi-Fi når installasjonsprogrammet åpner Wi-Fi-innstillingene på panelet. Hvis det ikke gjør det, eller du hopper over dette, bruker du **Nettverksinnstillinger** på panelet senere.
5. Hvis panelet ber deg velge en startapp, følger du instruksjonen på skjermen.
6. Gjør håndbevegelsene du blir bedt om under oppsettet. De lærer panelet å registrere når noen er i nærheten.

Hvis installasjonsprogrammet ikke finner panelet, kan du [prøve en annen kabel](/nb/hardware/panels/shelly/#connecting-a-panel-to-a-computer).

Fra versjon 1.0 angir Panel Assistant skjerm- og tekststørrelsen. Det slår også av den lille Shelly-kontrollen som vises over alle apper.

For å åpne Shellys egen app viser du navigasjonslinjen og lar **Startapp** under **Konfigurer** stå på automatisk valg. Åpne deretter **Startprogram** og velg Shellys app hvis den står på listen.

<a id="unlocking-developer-mode"></a>

## Lås opp utviklermodus

Denne skjulte opplåsingen fungerte på eldre fastvare, inkludert 2.5.4. En [eier rapporterer at den ikke lenger fungerer på 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125).

1. Åpne **Innstillinger → Generelt → Om enheten**.
2. Trykk på **verdiene** til høyre i disse to radene i rekkefølgen nedenfor. Hold et jevnt tempo, for skjermen går tilbake til startvisningen etter noen sekunder uten trykk.

   > **Fastvareversjon:**, **Maskinvarerevisjon:**, **Fastvareversjon:**, **Fastvareversjon:**, **Maskinvarerevisjon:**, **Fastvareversjon:**, **Maskinvarerevisjon:**, **Maskinvarerevisjon:**

   ![Skjermen Om enheten på X2i. Et kort med maskinvareinformasjon viser serienummer, enhets-ID, numerisk enhets-ID og maskinvarerevisjon. De tre første verdiene er skjult i dette bildet. Et kort med programvareinformasjon under viser fastvareversjon, fastvaredato, WebView og WebView-versjon. I raden Maskinvarerevisjon på det øvre kortet og raden Fastvareversjon på det nedre har verdien til høyre en heltrukket ramme og etiketten til venstre en stiplet ramme. Under kortene finnes en bryter for krasjrapporter og en knapp for å se etter oppdateringer.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

3. Hvis ingenting åpnes, gjentar du samme sekvens på de to **etikettene** med stiplede rammer.
4. Slå på USB-feilsøking under **Utvikleralternativer**, som nå vises i Innstillinger.

Hvis opplåsingen ikke fungerer, ber du Shelly om fremgangsmåten for å aktivere utviklermodus på akkurat din modell og fastvareversjon. Vi vet ikke hvordan man kan slå på nettverks-ADB uten en datamaskin, så den første installasjonen krever USB.

<a id="screen-off-and-waking"></a>

## Slå av og vekk skjermen

Fra Panel Assistant 1.0 kan panelappen slå baklyset helt av uten root. Slik vekker du skjermen:

- **Berøring:** Trykk én gang på skjermen.
- **Nærhet:** Vink eller gå bort til panelet. Dette krever at du har gjort håndbevegelsene under oppsettet.
- **Home Assistant:** Slå på skjermen manuelt eller via en automatisering.

Fra 1.1.0-rc2 bruker panelet Androids tidsavbrudd for skjermen eller skjermlås i stedet hvis Shellys passordbeskyttelse er på. Hvis ingen av delene fungerer, kan panelet bare dempe lysstyrken på skjermen.

Da vi hadde angitt et Shelly-passord, vekket ikke et simulert trykk panelet vårt. Vi har ikke testet fysisk berøring. Home Assistant slo på skjermen igjen etter at vi fjernet passordet.

<a id="relays"></a>

## Releer

Fra versjon 1.0.1 av panelappen kan Panel Assistant slå releene i strømsokkelen av og på uten root. Dette fungerte på X2i-en vi testet. Kontrollene vises i Home Assistant når panelets profil og fastvare støtter dem.

- **Releene fungerer ikke når panelet får strøm via USB.** De trenger nettspenning gjennom strømsokkelen.
- En fastvareoppdatering fra Shelly kan blokkere reléstyringen.
- Fra 1.1.0-rc2 slår en trykknappbryter på SW-klemmen Relé 1 av eller på, selv uten Home Assistant. Med Shelly-fastvare 2.8.6 eller nyere fungerer dette bare mens skjermen er på. Du kan ikke deaktivere denne funksjonen.

<a id="what-this-panel-does-not-have"></a>

## Hva dette panelet mangler

- **Nylige apper:** Fastvaren har ingen oppgaveveksler.
- **Maskinvare:** Panelet har verken kamera, temperatursensor, luftfuktighetssensor eller fysiske knapper.
- **Root:** Den originale fastvaren har ingen støttet metode for å få root-tilgang. Omstart fra panelappen krever root.

Skjermbilder og fjerntrykk kan fungere uten root via tilgjengelighetstjenesten. Fjerntrykk avhenger også av sikkerhetsinnstillingene dine.

Fellesskapets root-metode endrer oppstartspartisjonen, og vi har ingen verifisert avbildning for å gjenopprette den. Skriv aldri partisjonen `security` eller `trust` fra en annen enhet. Les [merknadene om sikkerhetskopiering av fastvare på Shelly](/nb/hardware/guides/firmware-backup-and-restore/#per-panel-notes) før du kopierer en partisjon.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Fastvaren og hvorfor versjonen panelet ble levert med, betyr noe

Disse resultatene kommer fra én X2i som ble levert med 2.5.4.

| Fastvare                   | Hva vi fant på dette panelet                                                                                                                                                                                  |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.5.4                      | Verken enhetseier eller enhetsadministrator                                                                                                                                                                   |
| 2.7.4                      | Shellys startprogram overtar rollen som «enhetseier» i Android og kan ikke lenger deaktiveres. Det begrenset ikke andre apper. Panel Assistant forble startskjerm og fortsatte å kjøre                        |
| 2.8.2                      | En appoppdatering via Home Assistant bevarte innstillingene og startskjermen                                                                                                                                  |
| 2.8.3                      | En nyinstallasjon over nettverket ble fullført. Appoppdateringer via Home Assistant ble ikke testet på denne versjonen                                                                                        |
| 2.8.2 og 2.8.3             | Gjenoppretting av innstillinger, lysstyrke etter omstart og avslåing av skjermen (uten Shelly-passord) fungerte. Gjenopprettingen hopper over innstillingene for å slå av oppstartslyden og for nettverks-ADB |
| 2.8.4 og 2.8.5             | Delvis testet. Se [familiesiden](/nb/hardware/panels/shelly/#current-firmware-and-compatibility)                                                                                                              |
| Sikkerhetspakken for 2.8.5 | Denne separate nedlastingen fikk panelet til å be om at datamaskinens nøkkel ble godtatt på skjermen. Det var ikke den vanlige 2.8.5-oppdateringen                                                            |

På 2.8.2 og 2.8.3 har vi ikke testet vekking med en finger eller gjort målinger med nærhets- og lyssensorene.

Fastvare 2.8.0 til og med 2.8.5 har valget **Avinstaller alle oppdateringer**, som tilbakestiller Shellys app til versjonen panelet ble levert med. **Hvis panelet ble levert med eldre fastvare enn 2.6.2, tilbakestilles også panelet til fabrikkinnstillingene.** Vi har ikke bekreftet at Panel Assistant beholdes.

Ta først separate sikkerhetskopier av innstillingene for Panel Assistant og Shelly. Ingen av dem er en fullstendig sikkerhetskopi av Android. Les deretter [merknadene om gjenoppretting](/nb/hardware/panels/shelly/#returning-to-the-shipped-version).

<a id="specifications"></a>

## Spesifikasjoner

Fastvaren har kodenavnet **Jenna** og følger oppdateringssporet **WallDisplayV2**. Panelet kan bruke Shellys innebygde AppStore.

|           |                                                                                                                                                                                                                                                                                                                           |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC       | RK3326-S ifølge Shellys spesifikasjon. Brikken rapporterer RK3326-familien, fire Cortex-A35                                                                                                                                                                                                                               |
| Skjerm    | **1440×720**, 6,9 tommer, 240 dpi                                                                                                                                                                                                                                                                                         |
| Android   | 11 (API 30), arm64-v8a, `user`-bygg                                                                                                                                                                                                                                                                                       |
| WebView   | Chromium **131.0.6778.200** som levert med 2.5.4, over minstekravet til Panel Assistant. Bare produsentens WebView var tilgjengelig før 2.8.5. Fastvare 2.8.5 innførte muligheten til å velge WebView. Dette er ikke verifisert på denne X2i-en. Chromium 131 får ikke lenger sikkerhetsrettelser fra Chromium-prosjektet |
| Sensorer  | Nærhet og omgivelseslys (Sensortek STK3A5x). Ingen av dem krever tillatelse                                                                                                                                                                                                                                               |
| Mikrofon  | Innebygd. Talestyring fungerer nær panelet, men mikrofonen fanger dårlig opp lyd fra den andre siden av rommet                                                                                                                                                                                                            |
| Høyttaler | Innebygd                                                                                                                                                                                                                                                                                                                  |
| Relé      | Utskiftbar sokkel med 1 utgang som standard. Sokkel med 2 utganger fås som tilvalg                                                                                                                                                                                                                                        |
| Utgitt    | Rundt 22. desember 2025 i Europa (anslag ifølge [Notebookcheck](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                                                                                 |

Kilde: [Shellys kunnskapsbase for Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
