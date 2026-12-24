---
title: Shelly Wall Display X2i
description: Hårdvarufakta om Shelly Wall Display X2i, en 6,9-tums RK3326-S-panel med Android 11 och kodnamnet Jenna, uppmätt på en fysisk enhet.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 tum, 1440 × 720
support: Fullt
root: 'Ingen root behövs; installationen kräver USB-felsökning, vars upplåsning beror på den fasta programvaran'
webview_ships_with: 'Chromium 131.0.6778.200 i fast programvara 2.5.4'
webview_can_reach: 'Chromium 131 — endast tillverkarens, enligt mätningar före fast programvara 2.8.5; ingen nyare Shelly-signerad leverantör fanns. 2.8.5 inför valbar WebView; dess leverantörer har inte verifierats på denna X2i. Chromium 131 får inte längre säkerhetskorrigeringar från Chromium uppströms'
released: '2025-12 (uppskattning)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

:::danger[Behåll firmware 2.8.5 eller äldre]
**Uppgradera inte din Shelly Wall Display X2i till firmware 2.8.6 eller 2.8.7 förrän kompatibiliteten har verifierats.** I firmware 2.8.6 och 2.8.7 finns inte längre kontrollen som gjorde det möjligt att undanta enskilda modeller från enhetsägarens låsning av startappen. I stället finns en bevakare för `ACTION_PREFERRED_ACTIVITY_CHANGED`. Varje gång Stargates huvudaktivitet körs eller HOME-appen ändras återställer bevakaren med enhetsägarens behörighet ovillkorligen Shellys Stargate som beständig föredragen HOME-app. Firmware 2.8.6 tar också bort **Uninstall all updates**, så uppgraderingen går inte att återställa från inställningarna. Se [modellfamiljens firmwarevarning](/sv/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

:::note
**Detta är den enda Shelly Wall Display som har undersökts på riktig hårdvara.** Historiska mätningar kommer från en enda butiksenhet med fabriksprogramvara 2.5.4 och därefter 2.7.4. Vissa operationer har sedan kontrollerats på 2.8.2, 2.8.3, 2.8.4 och 2.8.5 under utvecklingen av version 1.0; [avsnittet om fast programvara](#firmware-and-why-the-shipped-version-matters) anger begränsningarna. Specifikationstabellen blandar dessa mätningar med Shellys egna produktuppgifter. Det som X2i lärde oss om Shellys fasta programvara formar även stödet för [X1i](/sv/hardware/panels/shelly/wall-display-x1i/) och [XL](/sv/hardware/panels/shelly/wall-display-xl/), som [familjesidan](/sv/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) förklarar; hårdvarudetaljerna här gäller endast X2i.
:::

Wall Display X2i, med kodnamnet **Jenna** i den fasta programvaran, är en 6,9-tums panel på 1440×720 med Rockchip RK3326 (fyra Cortex-A35), Android 11 och arm64-v8a. Shellys specifikation anger varianten RK3326-S; kretsen själv rapporterar bara RK3326-familjen, vilket stämmer med detta. Den använder det moderna OTA-spåret **WallDisplayV2** tillsammans med X1i, XL, Maverick och Dayna och har tillgång till inbyggda AppStore.

Panel Assistant körs som en vanlig Android-app. **Den uppmätta installationen och vardagsstyrningen fungerar utan root**: installation, beviljande av egna behörigheter, sensorer, ljusstyrka, övertagande av hemskärmen samt fullständig skärmsläckning och väckning. [Utvecklingskontrollerna på 2.8.2](#firmware-and-why-the-shipped-version-matters) omfattar bara operationerna som listas där. Root skulle fortfarande ge några privilegierade extrafunktioner, listade under [Vad denna fasta programvara saknar](#what-this-firmware-does-not-have). Det gör X2i till den minst begränsade Shelly Wall Display som dokumenteras här och den enda med en bekräftad installationsväg.

<a id="also-sold-as"></a>

## Säljs även som

Shelly Wall Display X2i, kodnamn Jenna i den fasta programvaran.

|           |                                                                                                                                                                                                                                                                                                                                   |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC       | RK3326-S enligt Shellys specifikation; kretsen rapporterar RK3326-familjen, fyra Cortex-A35                                                                                                                                                                                                                                       |
| Skärm     | **1440×720**, 6,9 tum, 240 dpi                                                                                                                                                                                                                                                                                                    |
| Android   | 11 (API 30), arm64-v8a, `user`-version                                                                                                                                                                                                                                                                                            |
| WebView   | Chromium **131.0.6778.200** vid leverans, över Panel Assistants minimikrav; endast tillverkarens före 2.8.5, utan nyare Shelly-signerad leverantör; de valbara WebView-implementationer som Shelly införde i 2.8.5 har inte verifierats på denna X2i. Chromium 131 får inte längre säkerhetskorrigeringar från Chromium uppströms |
| Sensorer  | Närhet och omgivningsljus, båda vanliga Android-sensorer som inte kräver behörighet; **ingen temperatur- eller luftfuktighetssensor**                                                                                                                                                                                             |
| Mikrofon  | Inbyggd; väckningsord och röstkommandon fungerar nära panelen, men upptagningen över ett rum är svag                                                                                                                                                                                                                              |
| Relä      | Utbytbar sockel: en utgång som standard, valbar sockel med två utgångar. Omkoppling utan root är bekräftad; direkt styrning via Panel Assistant finns från panelapp 1.0.1; se [Reläer](#relays)                                                                                                                                   |
| Root      | Behövs inte. Installationen använder USB-felsökning; se den versionsberoende [upplåsningen av utvecklarläge](#unlocking-developer-mode)                                                                                                                                                                                           |
| Lansering | Omkring december 2025 (uppskattning); Shelly släppte X2i i Europa utan större tillkännagivande omkring 22 december 2025 ([lanseringsartikel, Notebookcheck, december 2025](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                              |

<a id="unlocking-developer-mode"></a>

## Låsa upp utvecklarläget

Den dolda upplåsningen nedan bekräftades på en X2i med äldre fast programvara, däribland 2.5.4. Tillgängligheten beror på versionen: en [ägarrapport om 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125) säger att sekvensen under <span lang="en">About Device</span> inte längre öppnar utvecklarläget. Rapporten fastställer inte ett permanent borttagande eller beteendet på alla modeller. Om funktionen saknas, be Shelly om den stödda proceduren för utvecklarläge för din exakta modell och version innan du försöker installera.

På den bekräftade versionen öppnar du <span lang="en">**Settings → General → About Device**</span> och trycker på **värdena** till höger på de här två raderna i denna ordning:

> <span lang="en">**FW Version:**, **Hardware Revision:**, **FW Version:**, **FW Version:**, **Hardware Revision:**, **FW Version:**, **Hardware Revision:**, **Hardware Revision:**</span>

![X2i:s About Device-skärm. Kortet Hardware Information listar serienummer, enhets-ID, numeriskt enhets-ID och hårdvarurevision, där de tre första värdena har maskerats i bilden. Kortet Software Information nedanför listar FW Version, FW Date, WebView och WebView Version. På raden Hardware Revision på det övre kortet och raden FW Version på det nedre har värdet till höger en heldragen ram och etiketten till vänster en streckad ram. Under korten finns ett reglage för kraschrapporter och knappen Check for update.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

**Tryck på de två värdena med heldragna ramar. Om inget öppnas upprepar du samma sekvens på de två etiketterna med streckade ramar.** Vi har låst upp två X2i-paneler. Den ena reagerade bara på tryck på värdena och den andra bara på tryck på etiketterna. Båda körde version 2.5.4 av den fasta programvaran och vi vet inte varför de reagerade olika.

Det händer inget när du trycker på kortrubrikerna <span lang="en">”Hardware Information”</span> och <span lang="en">”Software Information”</span>. Korrekta tryckpunkter garanterar inte att upplåsningen finns i din fasta programvara.

Skärmen återgår till hemskärmen efter några sekunders inaktivitet, så tryck i jämn takt utan att pausa för att kontrollera mellan tryckningarna.

På den uppmätta äldre versionen dök utvecklaralternativ och USB-felsökning därefter upp i inställningarna. En USB-A till USB-C-kabel anslöt panelen till adb, **utan någon auktoriseringsfråga att godkänna på skärmen**. Dessa observationer fastställer inte samma installationsbeteende på senare versioner.

Det finns ingen känd metod att aktivera ADB över nätverket på X2i utan dator. När USB-felsökning är tillgänglig installerar du därför över USB med [webbläsarinstallationsprogrammet](/sv/install/install-over-usb/).

:::caution
En USB-C till USB-C-kabel **varken strömförsörjer panelen eller gör att den identifieras via USB**. USB-porten är kopplad för äldre värdströmförsörjning, så en USB-C-källa aktiverar aldrig sin matning. Använd en USB-A till USB-C-kabel, enligt Shellys egen dokumentation.

**Kabeltypen är inte hela förklaringen, och det här kan sluka en eftermiddag.** En kabel som ger panelen ström utan problem kanske ändå inte överför data, och skärmen tänds i båda fallen. Här krävdes fem kablar. Se [Ansluta en panel till en dator](/sv/hardware/panels/shelly/#connecting-a-panel-to-a-computer) på familjesidan.

Observera också att **reläanslutningarna är inaktiva medan panelen drivs via USB**. Reläernas beteende kan bara kontrolleras när panelen drivs från elnätet via sin strömsockel.
:::

<a id="installing-panel-assistant"></a>

## Installera Panel Assistant

[Webbläsarinstallationsprogrammet](/sv/install/install-over-usb/) slutförde installationen på en fabriksenhet över USB utan root: det installerade appen och beviljade alla nödvändiga behörigheter, däribland tillgänglighet, ändring av inställningar och överlägg. Därefter slutför Panel Assistant 1.0 konfigurationen av X2i åt dig:

- **Det beviljar den extra behörighet som fullständig skärmsläckning kräver.** Shellys fasta programvara håller skärmen tänd när panelen får ström. Appen behöver behörighet att upphäva detta medan skärmen är släckt och återställa det efteråt. Panel Assistant beviljar den vid installation och igen efter varje uppdatering.
- **Det ställer in skärmstorlek och textstorlek** som passar skärmen, så att dashboarden och panelens egna sidor har rätt skala från första starten.
- **Det stänger av Shellys hörnöverlägg**, den lilla Shelly-kontroll som den fasta programvaran annars ritar ovanpå alla appar, så att dashboarden blir ren. När navigeringsfältet visas och dess appstartare är inställd på <span lang="en">**Auto**</span>, öppna <span lang="en">**Launcher**</span> och välj Shellys app om den visas i applistan, vilket den gjorde på den uppmätta X2i-enheten.
- **Det guidar dig genom närhetsinställningen.** Några handrörelser framför panelen lär den hur nära och fritt ser ut, vilket gör att en vinkning kan väcka skärmen.

Två installationsdetaljer är bra att känna till innan du börjar:

- **Wi-Fi ansluts på panelen under installationen.** En ny panel har ännu inget nätverk. När appen har installerats öppnar USB-installationsprogrammet Wi-Fi-inställningarna på X2i via kabeln, väntar medan du ansluter den där och fortsätter sedan direkt in i konfigurationen i samma webbläsarflik. Om du hoppar över det steget kan du ansluta till Wi-Fi senare från **Nätverksinställningar** på panelens skärm.
- **Installationen försöker göra Panel Assistant till hemapp och kontrollerar resultatet.** Följ eventuella kvarvarande instruktioner i appväljaren. Det fungerar utan root att ange den som hemapp, och därefter behåller den hemskärmen tillförlitligt. Shellys övervakning för återgång till hem tar inte tillbaka den.

<a id="screen-off-and-waking"></a>

## Skärmsläckning och väckning

Från Panel Assistant **1.0** släcker panelappen X2i:s bakgrundsbelysning helt genom Shellys lokala Stargate-API utan root, medan Android förblir vaket. Den första väckningsgesten förbrukas så att den inte också påverkar dashboarden. Tidigare versioner kunde bara dimma skärmen.

**Om Shellys lösenordsskydd är aktiverat** kräver skärm-API:et Digest-autentisering. Om det lokala API:et inte kan släcka skärmen provar panelappen Androids skärmtimeout och sedan skärmlås via enhetsadministratör om tillgängligt. Om inget fungerar kan den i stället dimma skärmen. Home Assistant kan begära att skärmen tänds efter Android-vila. I [kontrollen av fast programvara](#firmware-and-why-the-shipped-version-matters) kom skärmen tillbaka efter att Shellys lösenordsskydd tagits bort.

Väckningssätten är:

- **Beröring.** En enda beröring väcker panelen; dubbeltryck behövs inte.
- **En vinkning eller ett närmande.** Panel Assistant övervakar närhetssensorn och väcker panelen när någon kommer nära. Det kräver närhetskalibrering via inställningen.
- **Home Assistant.** Tänd panelens skärm manuellt eller från en automation.

Närhetskalibrering låter också panelen förbli vaken medan någon är kvar i närheten. Dessa funktioner fastställdes i tidigare mätningar; [utvecklingskontrollerna på 2.8.2](#firmware-and-why-the-shipped-version-matters) omfattar injicerad väckning och återhämtning via Home Assistant, medan fysisk beröring och närhetskontroller återstår. X2i har ingen fysisk knapp eller låsskärm att passera efter väckning.

<a id="sensors"></a>

## Sensorer

Närhet och omgivningsljus exponeras båda via Androids vanliga sensor-API och kräver ingen behörighet. Panel Assistant rapporterade att närhet lästes via dess råa Sensortek-väg i stället för Android-sensorn, benämnd `driver_raw16` i diagnostiken, och rapporterar det som en signal med ett värdeintervall i stället för en nära/långt-borta-flagga. Oavsett väg läser den dem som en vanlig app utan privilegier. Närhetssensorn är registrerad som väckningssensor och fortsätter rapportera när skärmen är helt släckt, vilket möjliggör väckning med en vinkning. Båda delarna är Sensortek STK3A5x-enheter på samma I²C-adress.

X2i har **inga fysiska knappar**. XL:s främre F1–F4-knappmappning gäller inte denna modell.

X2i har **ingen temperatur- eller luftfuktighetssensor**, så inga rumsklimatvärden finns från själva panelen.

<a id="relays"></a>

## Reläer

X2i:s strömsockel exponerar `/sys/class/strelay/relay1` och `relay2` med läs- och skrivrättigheter för alla. Skrivningar utan privilegier växlade hörbart kontakterna på den uppmätta enheten. **Direkt relästyrning via Panel Assistant finns från panelapp 1.0.1**, som använder dessa filer som vanlig app när vald profil deklarerar vägen och den körande appen kan läsa och skriva där. Detta fastställer inte relästyrning på alla Shelly-modeller.

Två villkor gäller för denna uppmätta väg:

- Reläerna är inaktiva när panelen drivs via USB. De behöver nätspänning via strömsockeln.
- Den uppmätta fasta programvaran är permissiv. En uppdatering som inför en åtkomstnekande policy kan blockera appen även om filrättigheterna ser oförändrade ut.

Reläkontrollerna visas i Home Assistant när panelens profil och körande fasta programvara stöder dem.

<a id="what-this-firmware-does-not-have"></a>

## Vad denna fasta programvara saknar

- **Inga Senaste alls.** Den fasta programvaran ignorerar tangenten Senaste, och Androids tillgänglighetsåtgärd för Senaste gör inte heller något; båda testades med en vanlig app och med inställningarna i förgrunden. Orsaken ligger under båda: systemet loggar att katalogen för senaste uppgifter saknas, så ingen väg kan visa en appväxlare. Panel Assistant erbjuder Tillbaka och Hem på denna panel, men ingen kontroll för Senaste.
- **Ingen kamera.** Den fasta programvaran deklarerar kamerafunktioner som saknar hårdvara, och Android räknar inte upp någon kamera. Profilen deklarerar inte heller någon, så Panel Assistant erbjuder korrekt ingen kamera här.
- **Ingen root.** Det finns inget `su` eller stödd metod att bli root från originalskalet. Installation och vardagsanvändning kräver inte root, och Panel Assistant installerar och uppdaterar appen utan det. Omstart från panelappen kräver fortfarande root. Navigeringsfältet kan öppna Shellys gränssnitt på den uppmätta fasta programvaran enligt [Installera Panel Assistant](#installing-panel-assistant). Android 11 eller senare kan också ge skärmbilder och tryckningar via den aktiverade tillgänglighetstjänsten utan root. Fjärrtryckningar omfattas fortfarande av säkerhetsinställningar. De inbyggda reläerna beskrivs ovan.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Fast programvara och varför leveransversionen spelar roll

Enheten här kom fabriksny med **2.5.4** och uppdaterades senare till **2.7.4**, **2.8.2** och **2.8.3**; kontrollerna nedan gäller dessa versioner. Den kontrollerades senare på 2.8.4 och 2.8.5, dokumenterat på [familjesidan](/sv/hardware/panels/shelly/#firmware-versions-that-affect-third-party-apps). Den observerade uppdateringen till 2.7.4 ändrade enhetsägarskapet utan att avbryta Panel Assistant:

- På 2.5.4 finns **varken enhetsägare eller enhetsadministratör**.
- **2.7.4 installerar Shellys startapp som enhetsägare.** På den undersökta enheten förlorade Panel Assistant inget: den förblev hemskärm, fortsatte köra och förblev online i Home Assistant, och enhetsägaren begränsar inte andra appar. Från 2.7.4 är Shellys startapp ett skyddat paket som inte kan inaktiveras; fabriksprogramvaran 2.5.4 betedde sig annorlunda, så förlita dig inte på det.
- **2.8.3 behåller samma enhetsägare, fortfarande utan begränsningar.** Ägarskapsfilerna är oförändrade från 2.7.4, och Shellys startapp hindrar inte andra appar från att installeras, använda adb eller köra en tillgänglighetstjänst. Den **2026-10-15** slutfördes en ny installation av en förhandsversion av Panel Assistant 1.0 via Home Assistants nätverksväg på 2.8.3, och panelen visade därefter sin Home Assistant-dashboard.
- **Säkerhetspaketet för 2.8.5**, en separat nedladdning från den vanliga uppdateringen 2.8.5, aktiverade adb-nyckelauktorisering på den testade X2i-enheten: adb bad därefter att nyckeln skulle godkännas på skärmen. Detta beskriver inte standardpaketet, äldre versioner eller andra modeller.

Vid kontroll **2026-10-12** erbjöd båda spåren **stabil 2.8.3**, bygge `20261012-141904/2.8.3-48174502c`, utan beta. Den **2026-10-13** kontrollerades en X2i med **2.8.3**, bygge `20261012-141904/2.8.3-48174502c`, med en signerad version under utvecklingen av Panel Assistant **1.0**. Tillverkaruppdateringen bevarade appinställningarna, valet av hemskärm och Home Assistant-anslutningen. De uppmätta operationerna nedan kontrollerades också på 2.8.2, bygge `20261008-101206/2.8.2-7bb488885`:

- **Återställning av inställningar:** 84 stödda inställningar återställdes; undertryckt startljud och ADB över nätverket var uttryckligen otillgängliga och hoppades över. Inga fel vid återställning eller återgång rapporterades. En faktisk återställning kontrollerades på 2.8.3 efter tillverkaruppdateringen.
- **Uppdatering via Panel Assistant, endast på 2.8.2:** en vanlig uppdatering på plats slutfördes genom Home Assistant med Androids installationsbekräftelse godkänd. Appen behöll sina inställningar och förblev hemskärm, och Home Assistant rapporterade den som frisk efteråt. Ingen omstart, återställning eller avinstallation behövdes. Denna väg har inte kvalificerats på 2.8.3.
- **Ljusstyrka vid start och omstart:** begärd ljusstyrka överlevde start och omstart. Efter API-skärmsläckning och injicerad väckning höll ljusstyrkan efter 5 och 30 sekunder; när ljusstyrkekommandon överlappade vann det senaste. Den första injicerade gesten förbrukades i stället för att öppna dashboardmenyn under den.
- **Skärmstyrning:** API-skärmsläckning fungerade med Shelly-autentisering avstängd. Med lösenordsskydd aktiverat gav Android-vila reservvägen, och skärmtändning via Home Assistant återhämtade panelen efter att lösenordsskyddet tagits bort. En injicerad tryckning väckte inte den sovande panelen i det testet; väckning genom fysisk beröring med lösenordsskydd är fortfarande inte kvalificerad.

Dessa tester omfattar bara dessa operationer; korrigeringarna för skärmstyrning levererades i 1.0. De fastställer inte full kompatibilitet med någon av versionerna. Verklig fingerberöring och parade nära/långt-borta-mätningar för närhet och omgivningsljus återstår att kvalificera. Närhetsdrivrutinen var frisk men krävde fortfarande kalibrering. Ta med din version av fast programvara när du rapporterar problem efter en uppdatering.

I versionerna **2.8.0** till och med **2.8.5** erbjöd moderna modeller <span lang="en">**Uninstall all updates**</span> för att återgå till den levererade versionen av tillverkarens app. **Firmware 2.8.6 tar bort alternativet** och inför en ovillkorlig låsning av HOME-appen via Androids Device Owner-roll på alla WallDisplayV2-modeller (`X2i`, `X1i`, `U1`, `D1` och `XL`). Låsningen finns kvar i 2.8.7. Gen 1 `WallDisplay` bygger en `DeviceAdminBridge`-stubb som inte gör något. Behåll **2.8.5 eller äldre** på din X2i tills kompatibiliteten med 2.8.6 och senare har verifierats. Enhetens levererade 2.5.4 är äldre än 2.6.2, så enligt Shelly återställer operationen också fabriksinställningarna. Spara först separata säkerhetskopior av Panel Assistant- och Shelly-inställningarna. Ingen av dem är en fullständig Android-återställningsavbildning. Det har inte verifierats att Panel Assistant bevaras genom operationen. Se [familjens återställningsnoteringar](/sv/hardware/panels/shelly/#returning-to-the-shipped-version) för exakta begränsningar.

Se [Wall Display-familjesidan](/sv/hardware/panels/shelly/) för OTA-adresserna på spåret `WallDisplayV2` och historiken över fast programvara.

<a id="lower-level-access"></a>

## Åtkomst på lägre nivå

För fullständighetens skull, inte för att Panel Assistant behöver något av detta:

- `adb reboot loader` startar panelen i Rockchip Loader-läge, där partitionstabellen kan läsas korrekt. **Återläsningen ger ogiltiga data från och med 32 MiB.** Från och med absolut LBA `65536` (`32,0 MiB`) returnerar läsningen fyllnadsvärdet `0xCC` utan felmeddelande, även om kommandot ger slutkod 0. Det kapar `boot` efter 7 MiB och gör avbildningarna för `recovery`, `super`, `stback` och `userdata` oanvändbara. Metoden ger därför inga tillförlitliga avbildningar av hela partitioner. Kontrollera filsignaturerna även när kommandot rapporterar att det lyckades. Skriv aldrig `security` eller `trust` från en enhet till en annan.
- Maskrom-läge avvisar en osignerad loader: start-ROM:et kräver en signatur.
- Startladdaren rapporterar sig som säker och låst. Användarnas root-metod ändrar den körande startpartitionen, och ingen verifierad återställningsavbildning finns för att återställa den partitionen på den undersökta enheten. Panel Assistant använder ingen sådan ändring.

<a id="source"></a>

## Källa

[Shelly Wall Display X2i:s kunskapsbas](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
