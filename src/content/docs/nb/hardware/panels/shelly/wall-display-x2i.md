---
title: Shelly Wall Display X2i
description: Maskinvarefakta om Shelly Wall Display X2i, et 6,9-tommers RK3326-S-panel med Android 11 og kodenavnet Jenna, målt på en fysisk enhet.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 tommer, 1440 × 720
support: Full
root: 'Root trengs ikke; oppsett krever USB-feilsøking, der opplåsingen avhenger av fastvaren'
webview_ships_with: 'Chromium 131.0.6778.200 på fastvare 2.5.4'
webview_can_reach: 'Chromium 131 — bare produsentens leverandør målt før fastvare 2.8.5; ingen nyere Shelly-signert leverandør var tilgjengelig. 2.8.5 lar eieren velge WebView; leverandørene er ikke kontrollert på denne X2i-en. Chromium 131 får ikke lenger sikkerhetsrettelser fra Chromium-prosjektet'
released: '2025-12 (anslag)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

:::danger[Behold fastvare 2.8.5 eller eldre]
**Ikke oppgrader din Shelly Wall Display X2i til fastvare 2.8.6 eller 2.8.7 før kompatibiliteten er verifisert.** I fastvare 2.8.6 og 2.8.7 er kontrollen som kunne unnta enkelte modeller fra enhetseierens låsing av startappen, fjernet. I stedet er det lagt til overvåking av `ACTION_PREFERRED_ACTIVITY_CHANGED`. Hver gang Stargates hovedaktivitet kjører eller HOME-appen endres, bruker overvåkingen enhetseierens rettigheter til å sette Shellys Stargate tilbake som vedvarende foretrukket HOME-app uten vilkår. Fastvare 2.8.6 fjerner også **Uninstall all updates**, så oppgraderingen kan ikke rulles tilbake fra innstillingene. Se [fastvareadvarselen for modellserien](/nb/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Dette er den ene Shelly Wall Display-modellen som er undersøkt på ekte maskinvare.** Historiske målinger kommer fra én butikkenhet med fabrikkfastvare 2.5.4 og deretter 2.7.4. Utvalgte operasjoner er senere kontrollert på 2.8.2, 2.8.3, 2.8.4 og 2.8.5 under utviklingen av 1.0-utgaven; [fastvaredelen](#firmware-and-why-the-shipped-version-matters) angir begrensningene. Spesifikasjonstabellen blander disse målingene med Shellys egne produktdata. Det X2i lærte oss om Shellys fastvare, påvirker også støtten for [X1i](/nb/hardware/panels/shelly/wall-display-x1i/) og [XL](/nb/hardware/panels/shelly/wall-display-xl/), som [familiesiden](/nb/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) forklarer; maskinvaredetaljene her gjelder bare X2i.
:::

Wall Display X2i, med fastvarekodenavn **Jenna**, er et 6,9-tommers 1440×720-panel med Rockchip RK3326 (fire Cortex-A35), Android 11 og arm64-v8a. Shellys spesifikasjon nevner RK3326-S-varianten; selve brikken rapporterer bare RK3326-familien, som stemmer med dette. Det bruker det moderne OTA-sporet **WallDisplayV2** sammen med X1i, XL, Maverick og Dayna, og har tilgang til den innebygde AppStore.

Panel Assistant kjører som en vanlig Android-app. **Det målte oppsettet og de daglige kontrollene virker uten root**: installasjon, tildeling av egne tillatelser, sensorer, lysstyrke, overtakelse av startskjermen og full avslåing og vekking av skjermen. [Utviklingskontrollene på 2.8.2](#firmware-and-why-the-shipped-version-matters) dekker bare operasjonene som er listet der. Root ville fortsatt gi noen privilegerte tillegg, listet under [Hva denne fastvaren mangler](#what-this-firmware-does-not-have). Det gjør X2i til den minst begrensede Shelly Wall Display-modellen dokumentert her, og den eneste med bekreftet installasjonsvei.

<a id="also-sold-as"></a>

## Selges også som

Shelly Wall Display X2i, fastvarekodenavn Jenna.

|          |                                                                                                                                                                                                                                                                                                                                        |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC      | RK3326-S ifølge Shellys spesifikasjon; brikken rapporterer RK3326-familien, fire Cortex-A35                                                                                                                                                                                                                                            |
| Skjerm   | **1440×720**, 6,9 tommer, 240 dpi                                                                                                                                                                                                                                                                                                      |
| Android  | 11 (API 30), arm64-v8a, `user`-bygg                                                                                                                                                                                                                                                                                                    |
| WebView  | Chromium **131.0.6778.200** som levert, over Panel Assistants minimum; bare produsentens leverandør før 2.8.5, uten noen nyere Shelly-signert leverandør. Valgbare WebView-implementasjoner som Shelly innførte i 2.8.5, er ikke kontrollert på denne X2i-en. Chromium 131 får ikke lenger sikkerhetsrettelser fra Chromium-prosjektet |
| Sensorer | Nærhet og omgivelseslys, begge vanlige Android-sensorer som ikke trenger tillatelse; **ingen temperatur- eller luftfuktighetssensor**                                                                                                                                                                                                  |
| Mikrofon | Innebygd; vekkeord og talekommandoer virker nær panelet, mens lydopptak på tvers av rommet er svakt                                                                                                                                                                                                                                    |
| Relé     | Utskiftbar sokkel: én utgang som standard, valgfri sokkel med to utganger. Bekreftet kobling uten root; direkte kontroll fra Panel Assistant finnes fra panelapp 1.0.1; se [Releer](#relays)                                                                                                                                           |
| Root     | Ikke nødvendig. Oppsett bruker USB-feilsøking; se fastvareavhengig [opplåsing av utviklermodus](#unlocking-developer-mode)                                                                                                                                                                                                             |
| Utgitt   | Omtrent desember 2025 (anslag); Shelly lanserte X2i stille i Europa rundt 22. desember 2025 ([lanseringsomtale, Notebookcheck, desember 2025](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                |

<a id="unlocking-developer-mode"></a>

## Låse opp utviklermodus

Den skjulte opplåsingen nedenfor ble bekreftet på en X2i med eldre fastvare, inkludert 2.5.4. Tilgjengeligheten avhenger av fastvaren: en [eierrapport om 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125) sier at sekvensen i enhetsinformasjonen ikke lenger åpner utviklermodus. Rapporten fastslår ikke permanent fjerning eller oppførselen til hver modell. Hvis den ikke er tilgjengelig, be Shelly om den støttede fremgangsmåten for utviklermodus for akkurat din modell og fastvare før du prøver installasjon.

På den bekreftede fastvaren åpner du **Innstillinger → Generelt → Om enheten** (<span lang="en">**Settings → General → About Device**</span>) og trykker på **verdiene** til høyre i disse to radene i denne rekkefølgen:

> <span lang="en">**FW Version:**, **Hardware Revision:**, **FW Version:**, **FW Version:**, **Hardware Revision:**, **FW Version:**, **Hardware Revision:**, **Hardware Revision:**</span>

![X2i-skjermen Om enheten. Et kort med maskinvareinformasjon viser serienummer, enhets-ID, numerisk enhets-ID og maskinvarerevisjon; de tre første verdiene er skjult i dette bildet. Et kort med programvareinformasjon under viser FW Version, FW Date, WebView og WebView Version. I raden Hardware Revision på det øvre kortet og raden FW Version på det nedre har verdien til høyre en heltrukket ramme og etiketten til venstre en stiplet ramme. Under kortene finnes en bryter for krasjrapporter og en knapp for å se etter oppdateringer.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

**Trykk på de to verdiene med heltrukne rammer. Hvis ingenting åpnes, gjentar du den samme sekvensen på de to etikettene med stiplede rammer.** Vi har låst opp to X2i-paneler. Det ene reagerte bare på trykk på verdiene og det andre bare på trykk på etikettene. Begge kjørte fastvare 2.5.4, og vi vet ikke hvorfor de reagerte ulikt.

Det skjer ingenting når du trykker på kortoverskriftene <span lang="en">«Hardware Information»</span> og <span lang="en">«Software Information»</span>. Riktige trykkmål garanterer ikke at opplåsingen finnes i din fastvare.

Skjermen går tilbake til startvisningen etter noen sekunders inaktivitet, så trykk i jevnt tempo fremfor å stoppe og kontrollere mellom trykkene.

På den målte eldre fastvaren dukket utvikleralternativer og USB-feilsøking deretter opp i Innstillinger. En USB-A-til-USB-C-kabel koblet panelet til adb, **uten noen autoriseringsforespørsel å godta på skjermen**. Observasjonene fastslår ikke samme oppsettsatferd på nyere fastvare.

Det finnes ingen kjent måte å slå på nettverks-ADB på X2i uten en datamaskin. Når USB-feilsøking er tilgjengelig, installer derfor over USB med [nettleserinstallasjonsprogrammet](/nb/install/install-over-usb/).

:::caution
En USB-C-til-USB-C-kabel gir **verken strøm eller enhetsregistrering**. USB-porten er kablet for eldre vertsstrøm, så en USB-C-kilde slår aldri på forsyningen. Bruk en USB-A-til-USB-C-kabel, slik Shellys egen dokumentasjon angir.

**Kabeltypen er ikke hele historien, og dette kan sluke en ettermiddag.** En kabel som gir panelet strøm helt fint, overfører kanskje ikke data, og skjermen lyser i begge tilfeller. Her tok det fem kabler. Se [Koble et panel til en datamaskin](/nb/hardware/panels/shelly/#connecting-a-panel-to-a-computer) på familiesiden.

Merk også at **reléterminalene er inaktive når panelet får strøm over USB**. Relédrift kan bare kontrolleres når panelet får nettspenning gjennom strømsokkelen.
:::

<a id="installing-panel-assistant"></a>

## Installere Panel Assistant

[Nettleserinstallasjonsprogrammet](/nb/install/install-over-usb/) fullførte mot en fabrikkenhet over USB uten root: det sidelastet appen og ga alle tillatelsene den trenger, inkludert tilgjengelighet, endring av systeminnstillinger og overlegg. Deretter fullfører Panel Assistant 1.0 oppsettet av X2i for deg:

- **Det gir den ene ekstra tillatelsen full skjermavslåing trenger.** Shellys fastvare holder skjermen på mens panelet får strøm, og appen trenger tillatelse til å oppheve dette mens skjermen er av og gjenopprette det etterpå. Panel Assistant gir den under oppsett og igjen etter hver oppdatering.
- **Det angir skjermstørrelse og tekststørrelse** som passer skjermen, slik at dashbordet og panelets egne sider får riktig skala fra første oppstart.
- **Det slår av Shellys hjørneoverlegg**, den lille Shelly-kontrollen fastvaren ellers tegner over hver app, slik at dashbordet blir rent. Med navigasjonslinjen vist og startprogrammet satt til **Automatisk** (<span lang="en">**Auto**</span>), åpne **Startprogram** (<span lang="en">**Launcher**</span>) og velg Shellys app hvis den vises i appoversikten, slik den gjorde på den målte X2i-en.
- **Det veileder deg gjennom nærhetsoppsettet.** Noen håndbevegelser foran panelet lærer det hvordan nærhet og fri sikt ser ut, slik at en håndbevegelse kan vekke skjermen.

To oppsettsdetaljer er greie å kjenne til før du starter:

- **Wi-Fi kobles til på panelet under installasjonen.** Et panel rett fra esken har ikke nettverk ennå. Når appen er installert, åpner USB-installasjonsprogrammet Wi-Fi-innstillingene på X2i over kabelen, venter mens du kobler til der, og går deretter rett videre til oppsettet i samme nettleserfane. Hvis du hopper over dette trinnet, kan du koble til Wi-Fi senere fra **Nettverksinnstillinger** på skjermen til panelet.
- **Oppsettet prøver å gjøre Panel Assistant til startapp og sjekker resultatet.** Følg eventuelle gjenværende instruksjoner i appvelgeren. Det å angi den som startapp virker uten root, og den beholder startskjermen pålitelig etterpå. Shellys overvåking for retur til startskjermen tar den ikke tilbake.

<a id="screen-off-and-waking"></a>

## Slå av og vekke skjermen

Fra Panel Assistant **1.0** slår panelappen X2i-baklyset helt av gjennom Shellys lokale Stargate-API uten root, mens Android forblir våkent. Den første vekkehåndbevegelsen brukes opp, slik at den ikke samtidig betjener dashbordet. Eldre utgaver kunne bare dimme skjermen.

**Hvis Shellys passordbeskyttelse er aktivert**, krever skjerm-API-et Digest-autentisering. Hvis det lokale API-et ikke kan slå skjermen av, prøver panelappen Androids skjermtidsavbrudd og deretter skjermlås via enhetsadministrator hvis tilgjengelig. Hvis ingen av dem virker, kan den dimme skjermen i stedet. Home Assistant kan be om skjerm på etter Android-hvile. I [fastvarekontrollen](#firmware-and-why-the-shipped-version-matters) kom skjermen tilbake etter at Shellys passordbeskyttelse ble fjernet.

Vekkekontrollene er:

- **Berøring.** Ett trykk vekker panelet; dobbelttrykk trengs ikke.
- **En håndbevegelse eller at noen nærmer seg.** Panel Assistant følger nærhetssensoren og vekker panelet når noen kommer nær. Dette krever nærhetskalibrering gjennom oppsettet.
- **Home Assistant.** Slå på panelets skjerm manuelt eller fra en automatisering.

Nærhetskalibrering lar også panelet holde seg våkent mens noen er i nærheten. Egenskapene ble fastslått i de tidligere målingene; [utviklingskontrollene på 2.8.2](#firmware-and-why-the-shipped-version-matters) dekker injisert vekking og gjenoppretting gjennom Home Assistant, mens fysisk berøring og nærhetskontroller gjenstår. X2i har ingen fysisk knapp eller låseskjerm å komme forbi etter vekking.

<a id="sensors"></a>

## Sensorer

Nærhet og omgivelseslys tilbys begge gjennom standard Android-sensor-API og krever ingen tillatelse. Panel Assistant rapporterte at nærhet ble lest gjennom den rå Sensortek-veien i stedet for Android-sensoren, navngitt `driver_raw16` i appens diagnostikk, og at den behandles som et signal med et verdiområde fremfor et nær/fjern-flagg. I begge tilfeller leses de som en vanlig app uten privilegier. Nærhetssensoren er registrert som en vekkesensor og fortsetter å rapportere mens skjermen er helt av. Det gjør vekking med en håndbevegelse mulig. Begge komponentene er Sensortek STK3A5x-enheter på samme I²C-adresse.

X2i har **ingen fysiske knapper**. XLs F1–F4-knappetilordning foran gjelder ikke denne modellen.

X2i har **ingen temperatur- eller luftfuktighetssensor**, så selve panelet gir ingen romklimamålinger.

<a id="relays"></a>

## Releer

X2is strømsokkel eksponerer `/sys/class/strelay/relay1` og `relay2`, lesbare og skrivbare for alle. Skriving uten privilegier ga hørbar kontaktkobling på den målte enheten. **Direkte relékontroll i Panel Assistant finnes fra panelapp 1.0.1**, som bruker disse filene som en vanlig app når valgt profil erklærer veien og appen i drift kan lese og skrive dem. Dette fastslår ikke relékontroll på hver Shelly-modell.

To vilkår gjelder for denne målte veien:

- Releene er inaktive når panelet får strøm over USB. De trenger nettspenning gjennom strømsokkelen.
- Den målte fastvaren er tillatende. En fastvareoppdatering som håndhever en policy som nekter tilgang, kan blokkere appen selv om filrettighetene ser uendret ut.

Relékontrollene vises i Home Assistant når panelets profil og kjørende fastvare støtter dem.

<a id="what-this-firmware-does-not-have"></a>

## Hva denne fastvaren mangler

- **Ingen Nylige apper i det hele tatt.** Fastvaren ignorerer Nylige apper-tasten, og Androids tilgjengelighetshandling for dette gjør heller ingenting. Begge er testet med en vanlig app og med Innstillinger i forgrunnen. Årsaken ligger under begge: systemet logger at katalogen for nylige oppgaver ikke finnes, så ingen vei kan gi en oppgaveveksler. Panel Assistant tilbyr Tilbake og Hjem på panelet, men ingen kontroll for Nylige apper.
- **Ingen kamera.** Fastvaren erklærer kamerafunksjoner som ikke har maskinvare bak seg, og Android lister ingen kamera. Profilen erklærer heller ingen kamera, så Panel Assistant tilbyr korrekt nok ingen her.
- **Ingen root.** Det finnes ingen `su` eller støttet måte å bli root fra fabrikkskallet. Oppsett og daglig bruk trenger ikke root, og Panel Assistant installerer og oppdaterer appen uten det. Omstart fra panelappen trenger fortsatt root. Navigasjonslinjen kan åpne Shellys grensesnitt på den målte fastvaren, som beskrevet under [Installere Panel Assistant](#installing-panel-assistant). Android 11 eller nyere kan også tilby skjermbilder og trykk gjennom den aktiverte tilgjengelighetstjenesten uten root. Fjerntrykk er fortsatt underlagt sikkerhetsinnstillinger. De innebygde releene er dekket over.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Fastvaren og hvorfor medfølgende versjon betyr noe

Enheten undersøkt her kom fabrikkny med **2.5.4** og ble senere oppdatert til **2.7.4**, **2.8.2** og **2.8.3**; kontrollene nedenfor kommer fra disse versjonene. Den ble senere kontrollert på 2.8.4 og 2.8.5, som angitt på [familiesiden](/nb/hardware/panels/shelly/#firmware-versions-that-affect-third-party-apps). Den observerte 2.7.4-oppdateringen endret enhetseierskap uten å avbryte Panel Assistant:

- På 2.5.4 finnes **verken enhetseier eller enhetsadministrator**.
- **2.7.4 installerer Shellys startprogram som enhetseier.** På den undersøkte enheten tok dette ingenting fra Panel Assistant: appen beholdt startskjermen, fortsatte å kjøre og var fortsatt tilkoblet i Home Assistant. Enhetseieren legger ingen begrensninger på andre apper. Fra 2.7.4 er Shellys startprogram en beskyttet pakke som ikke kan deaktiveres; fabrikkversjon 2.5.4 oppførte seg annerledes, så ikke stol på det.
- **2.8.3 beholder samme enhetseier, fortsatt uten begrensninger.** Eierskapsfilene er uendret fra 2.7.4, og Shellys startprogram hindrer ikke installasjon av andre apper, bruk av adb eller kjøring av en tilgjengelighetstjeneste. **2026-10-15** fullførte en nyinstallasjon av et Panel Assistant 1.0-forhåndsbygg gjennom Home Assistants nettverksvei på 2.8.3, og panelet viste deretter Home Assistant-dashbordet.
- **Sikkerhetspakken for 2.8.5**, en separat nedlasting fra den vanlige 2.8.5-oppdateringen, slo på adb-nøkkelautorisasjon på den testede X2i-en: adb ba deretter om at nøkkelen ble godtatt på skjermen. Dette beskriver ikke standardpakken, eldre fastvare eller andre modeller.

Som kontrollert **2026-10-12** tilbyr begge fastvarespor **stabil 2.8.3**, bygg `20261012-141904/2.8.3-48174502c`, uten beta. **2026-10-13** ble én X2i med **2.8.3**, bygg `20261012-141904/2.8.3-48174502c`, kontrollert med et signert bygg under utviklingen av Panel Assistant **1.0**. Produsentens fastvareoppdatering bevarte appinnstillinger, startskjermvalg og Home Assistant-forbindelsen. Operasjonene nedenfor ble også kontrollert på 2.8.2, bygg `20261008-101206/2.8.2-7bb488885`:

- **Gjenoppretting av innstillinger:** 84 støttede innstillinger ble gjenopprettet; demping av oppstartslyd og nettverks-ADB var uttrykkelig utilgjengelige og ble hoppet over. Ingen feil ved gjenoppretting eller tilbakeføring ble rapportert. En faktisk gjenoppretting ble kontrollert på 2.8.3 etter produsentoppdateringen.
- **Oppdatering gjennom Panel Assistant, bare på 2.8.2:** en vanlig oppdatering på stedet fullførte gjennom Home Assistant, med Androids installasjonsbekreftelse godtatt. Appen beholdt innstillingene og startskjermen, og Home Assistant rapporterte den som frisk etterpå. Ingen omstart, nullstilling eller avinstallering var nødvendig. Denne veien er ikke kvalifisert på 2.8.3.
- **Lysstyrke ved oppstart og omstart:** ønsket lysstyrke overlevde oppstart og omstart. Etter API-skjermavslåing og injisert vekking holdt lysstyrken seg ved 5 og 30 sekunder; når lysstyrkekommandoer overlappet, vant den nyeste. Den første injiserte håndbevegelsen ble brukt opp fremfor å åpne dashbordmenyen under.
- **Skjermkontroll:** API-skjermavslåing virket med Shelly-autentisering avslått. Med passordbeskyttelse aktivert var Android-hvile reserveløsningen, og Home Assistants skjerm-på gjenopprettet panelet etter at passordbeskyttelsen ble fjernet. Et injisert trykk vekket ikke det sovende panelet i den testen; fysisk berøringsvekking med passordbeskyttelse er fortsatt ikke kvalifisert.

Testene dekker bare disse operasjonene; skjermkontrollrettelsene kom i 1.0. De fastslår ikke full kompatibilitet med noen av fastvarene. Ekte fingerberøring og sammenkoblede nær/fjern-målinger av nærhet og omgivelseslys gjenstår å kvalifisere. Nærhetsdriveren var frisk, men trengte fortsatt kalibrering. Oppgi fastvareversjonen når du rapporterer problemer etter en oppdatering.

Fra **2.8.0** til og med **2.8.5** tilbød nyere modeller **Avinstaller alle oppdateringer** (<span lang="en">**Uninstall all updates**</span>) for å gå tilbake til produsentappversjonen de ble levert med. **Fastvare 2.8.6 fjerner dette valget** og innfører en ubetinget låsing av HOME-appen via Androids Device Owner-rolle på alle WallDisplayV2-modeller (`X2i`, `X1i`, `U1`, `D1` og `XL`). Låsingen er også med i 2.8.7. Gen 1 `WallDisplay` bygger en `DeviceAdminBridge`-stub uten funksjon. Behold **2.8.5 eller eldre** på X2i til kompatibiliteten med 2.8.6 og nyere er verifisert. Denne enhetens medfølgende 2.5.4 er eldre enn 2.6.2, så Shelly sier at operasjonen også tilbakestiller fabrikkinnstillinger. Ta separate sikkerhetskopier av Panel Assistant- og Shelly-innstillinger først. Ingen av dem er et komplett Android-gjenopprettingsbilde. Det er ikke bekreftet at Panel Assistant bevares gjennom operasjonen. Se [familiens gjenopprettingsmerknader](/nb/hardware/panels/shelly/#returning-to-the-shipped-version) for de nøyaktige begrensningene.

Se [Wall Display-familiesiden](/nb/hardware/panels/shelly/) for OTA-endepunktene på `WallDisplayV2`-sporet og fastvarehistorikken.

<a id="lower-level-access"></a>

## Tilgang på lavere nivå

For fullstendighetens skyld, ikke fordi Panel Assistant trenger noe av dette:

- `adb reboot loader` setter panelet i Rockchip Loader-modus, der partisjonstabellen kan leses riktig. **Tilbakelesing stopper ved 32 MiB.** Fra og med absolutt LBA `65536` (`32,0 MiB`) returnerer lesingen stille fyllbyte `0xCC`, selv om kommandoen melder avslutningskode 0. Det kutter `boot` etter 7 MiB og ødelegger avbildningene av `recovery`, `super`, `stback` og `userdata`. Metoden kan derfor ikke gi pålitelige avbildninger av hele partisjoner. Kontroller filsignaturene, også når avslutningskoden melder suksess. Skriv aldri `security` eller `trust` fra én enhet til en annen.
- Maskrom-modus avviser en usignert loader: oppstarts-ROM-en håndhever en signatur.
- Oppstartslasteren rapporterer seg selv som sikker og låst. Fellesskapets root-metode endrer den kjørende oppstartspartisjonen, og det finnes ikke noe verifisert gjenopprettingsbilde for å gjenopprette den partisjonen på den undersøkte enheten. Panel Assistant bruker ingen slik endring.

<a id="source"></a>

## Kilde

[Shelly Wall Display X2i-kunnskapsbase](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
