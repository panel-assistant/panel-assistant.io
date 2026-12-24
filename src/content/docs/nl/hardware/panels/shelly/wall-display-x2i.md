---
title: Shelly Wall Display X2i
description: Hardwaregegevens van de Shelly Wall Display X2i, een 6,9-inch RK3326-S-paneel met Android 11 en codenaam Jenna, gemeten op een fysiek exemplaar.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6.9 in, 1440 × 720
support: Volledig
root: 'Geen root nodig; instellen vereist USB-foutopsporing, waarvan het ontgrendelen afhangt van de firmware'
webview_ships_with: 'Chromium 131.0.6778.200 op firmware 2.5.4'
webview_can_reach: 'Chromium 131 — alleen de leveranciersprovider zoals gemeten vóór firmware 2.8.5; er was geen nieuwere door Shelly ondertekende provider beschikbaar. 2.8.5 voegt een door de eigenaar te kiezen WebView toe; de providers daarvan zijn niet op deze X2i geverifieerd. Chromium 131 ontvangt geen upstream Chromium-beveiligingsfixes meer'
released: '2025-12 (schatting)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: a604a8cfdca999d594084f39aedb89b953bb8edf
---

:::danger[Blijf op firmware 2.8.5 of eerder]
**Werk je Shelly Wall Display X2i pas bij naar firmware 2.8.6 of 2.8.7 als die versies zijn gekwalificeerd.** Firmware 2.8.6 verwijdert de uitzondering per model op de vergrendeling door de apparaateigenaar en voegt een `ACTION_PREFERRED_ACTIVITY_CHANGED`-watchdog toe. Telkens wanneer de hoofdactiviteit van Stargate wordt uitgevoerd of de HOME-app verandert, stelt de watchdog namens de apparaateigenaar Shelly’s Stargate-launcher onvoorwaardelijk opnieuw in als permanente voorkeursapp voor HOME. Firmware 2.8.7 handhaaft deze vergrendeling. Firmware 2.8.6 verwijdert ook **Alle updates verwijderen**. Een update terugdraaien via Instellingen is daardoor niet mogelijk. Zie de [firmwarewaarschuwing voor deze productfamilie](/nl/hardware/panels/shelly/#huidige-firmware-en-compatibiliteit).
:::

:::note
**Dit is de enige Shelly Wall Display die op echte hardware is onderzocht.** De historische metingen komen van één winkelexemplaar op fabrieksfirmware 2.5.4 en daarna 2.7.4. Sindsdien zijn geselecteerde handelingen gecontroleerd op 2.8.2, 2.8.3, 2.8.4 en 2.8.5 tijdens de ontwikkeling van versie 1.0; de [firmwaresectie](#firmware-and-why-the-shipped-version-matters) legt de beperkingen vast. De specificatietabel combineert die metingen met Shelly's productgegevens. De lessen van de X2i over Shelly's firmware bepalen ook de ondersteuning van de [X1i](/nl/hardware/panels/shelly/wall-display-x1i/) en [XL](/nl/hardware/panels/shelly/wall-display-xl/), zoals de [familiepagina](/nl/hardware/panels/shelly/#what-the-x2i-means-for-the-rest-of-the-line) uitlegt; de hardwaregegevens hier gelden alleen voor de X2i.
:::

De Wall Display X2i, firmwarecodenaam **Jenna**, is een 6,9-inch 1440×720-paneel met een Rockchip RK3326 (vier Cortex-A35-kernen), Android 11 en arm64-v8a. Shelly's specificatie noemt de RK3326-S-variant; de chip meldt zelf alleen de RK3326-familie, wat daarmee overeenkomt. Het gebruikt het moderne **WallDisplayV2**-OTA-kanaal naast de X1i, XL, Maverick en Dayna en heeft toegang tot de ingebouwde AppStore.

Panel Assistant draait erop als een gewone Android-app. **De gemeten installatie en dagelijkse bediening werken zonder root**: installeren, de eigen machtigingen verlenen, sensoren, helderheid, het startscherm overnemen en het scherm volledig uitschakelen en weer wekken. De [2.8.2-ontwikkelcontroles](#firmware-and-why-the-shipped-version-matters) dekken alleen de daar genoemde handelingen. Root zou nog enkele bevoorrechte extra's mogelijk maken, vermeld onder [Wat deze firmware niet heeft](#what-this-firmware-does-not-have). Daarmee is de X2i de minst beperkende Shelly Wall Display die hier is gedocumenteerd en de enige met een bevestigd installatiepad.

<a id="also-sold-as"></a>

## Ook verkocht als

Shelly Wall Display X2i, firmwarecodenaam Jenna.

|             |                                                                                                                                                                                                                                                                                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| SoC         | RK3326-S volgens Shelly's specificatie; de chip meldt de RK3326-familie, vier Cortex-A35-kernen                                                                                                                                                                                                                                                                    |
| Scherm      | **1440×720**, 6,9 inch, 240 dpi                                                                                                                                                                                                                                                                                                                                    |
| Android     | 11 (API 30), arm64-v8a, `user`-build                                                                                                                                                                                                                                                                                                                               |
| WebView     | Chromium **131.0.6778.200** zoals geleverd, boven het minimum van Panel Assistant; vóór 2.8.5 alleen de leveranciersprovider, zonder nieuwere door Shelly ondertekende provider; de selecteerbare WebView-implementaties die Shelly in 2.8.5 introduceerde zijn niet op deze X2i geverifieerd. Chromium 131 ontvangt geen upstream Chromium-beveiligingsfixes meer |
| Sensoren    | Nabijheid en omgevingslicht, beide gewone Android-sensoren zonder machtigingsvereiste; **geen temperatuur- of luchtvochtigheidssensor**                                                                                                                                                                                                                            |
| Microfoon   | Ingebouwd; het wekwoord en spraakopdrachten werken vlak bij het paneel, maar opvang aan de andere kant van een kamer is zwak                                                                                                                                                                                                                                       |
| Relais      | Verwisselbare voet: standaard 1 uitgang, optionele voet met 2 uitgangen. Schakelen zonder root is bevestigd; rechtstreekse Panel Assistant-bediening is beschikbaar vanaf paneel-app 1.0.1; zie [Relais](#relays)                                                                                                                                                  |
| Root        | Niet nodig. Instellen gebruikt USB-foutopsporing; zie het firmwareafhankelijke [ontgrendelen van ontwikkelaarsmodus](#unlocking-developer-mode)                                                                                                                                                                                                                    |
| Uitgebracht | Rond december 2025 (schatting); Shelly bracht de X2i rond 22 december 2025 stilletjes uit in Europa ([introductiebericht, Notebookcheck, december 2025](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                                  |

<a id="unlocking-developer-mode"></a>

## Ontwikkelaarsmodus ontgrendelen

De verborgen ontgrendeling hieronder is bevestigd op een X2i met eerdere firmware, waaronder 2.5.4. De beschikbaarheid hangt van de firmware af: een [eigenaarsrapport op 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125) zegt dat de reeks op het scherm Over apparaat de ontwikkelaarsmodus niet meer opent. Dat rapport bewijst geen permanente verwijdering of het gedrag van elk model. Als deze niet beschikbaar is, vraag Shelly dan vóór een installatiepoging naar de ondersteunde procedure voor ontwikkelaarsmodus voor jouw exacte model en firmware.

Open op de bevestigde firmware <span lang="en">**Settings → General → About Device**</span> en tik op de **waarden** rechts in deze twee rijen, in deze volgorde:

> <span lang="en">**FW Version:**, **Hardware Revision:**, **FW Version:**, **FW Version:**, **Hardware Revision:**, **FW Version:**, **Hardware Revision:**, **Hardware Revision:**</span>

![Het scherm Over apparaat van de X2i. Een kaart Hardware Information toont serienummer, apparaat-ID, numerieke apparaat-ID en hardwarerevisie; de eerste drie waarden zijn in deze opname leeggemaakt. Een kaart Software Information eronder toont FW Version, FW Date, WebView en WebView Version. In de rij Hardware Revision op de bovenste kaart en de rij FW Version op de onderste kaart staat om de waarde rechts een doorgetrokken lijn en om het label links een onderbroken lijn. Onder de kaarten staan een schakelaar voor crashrapporten en een knop om op updates te controleren.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

**Tik op de twee waarden met een doorgetrokken lijn eromheen. Als er niets opengaat, herhaal je dezelfde reeks op de twee labels met een onderbroken lijn eromheen.** We hebben twee X2i-panelen ontgrendeld. Het ene reageerde alleen op tikken op de waarden en het andere alleen op tikken op de labels. Beide draaiden op firmware 2.5.4. We weten niet waar het verschil vandaan komt.

Tikken op de kaartkoppen <span lang="en">‘Hardware Information’</span> en <span lang="en">‘Software Information’</span> heeft geen effect. De juiste tikdoelen garanderen niet dat ontgrendeling op jouw firmware beschikbaar is.

Het scherm gaat na enkele seconden inactiviteit terug naar het startscherm, dus tik in een gelijkmatig tempo in plaats van tussen tikken te stoppen om te controleren.

Op de gemeten eerdere firmware verschenen daarna ontwikkelaarsopties en USB-foutopsporing in Instellingen. Een USB-A-naar-USB-C-kabel verbond het paneel met adb, **zonder machtigingsvraag die op het scherm moest worden geaccepteerd**. Die waarnemingen bewijzen niet hetzelfde installatiegedrag op latere firmware.

Er is geen manier bekend om netwerk-ADB op de X2i zonder computer in te schakelen. Installeer daarom, zodra USB-foutopsporing beschikbaar is, via USB met het [browserinstallatieprogramma](/nl/install/install-over-usb/).

:::caution
Een USB-C-naar-USB-C-kabel **voedt het paneel niet en laat het niet als USB-apparaat verschijnen**. De USB-poort is bedraad voor voeding door een oudere host, dus een USB-C-bron schakelt zijn voeding nooit in. Gebruik een USB-A-naar-USB-C-kabel, zoals Shelly's eigen documentatie voorschrijft.

**Het kabeltype is niet het hele verhaal en dit kan een middag kosten.** Een kabel die dit paneel uitstekend voedt, kan toch geen data doorgeven; het scherm licht in beide gevallen op. Hier waren vijf kabels nodig. Zie [Een paneel met een computer verbinden](/nl/hardware/panels/shelly/#een-paneel-verbinden-met-een-computer) op de familiepagina.

Let ook op dat **de relaisklemmen niet werken wanneer het paneel via USB wordt gevoed**. Het relaisgedrag kan alleen worden gecontroleerd wanneer het paneel via zijn voedingsvoet op netspanning werkt.
:::

<a id="installing-panel-assistant"></a>

## Panel Assistant installeren

Het [browserinstallatieprogramma](/nl/install/install-over-usb/) voltooide de installatie op een fabrieksexemplaar via USB zonder root: het installeerde de app en verleende alle benodigde machtigingen, waaronder toegankelijkheid, systeeminstellingen wijzigen en overlays. Daarna maakt Panel Assistant 1.0 het instellen van de X2i af:

- **Het verleent de extra machtiging die volledig scherm-uit nodig heeft.** Shelly's firmware houdt het scherm aan zolang het paneel voeding krijgt. De app heeft toestemming nodig om dat op te heffen wanneer het scherm uit staat en daarna te herstellen. Panel Assistant verleent die machtiging tijdens het instellen en opnieuw na elke update.
- **Het stelt de schermgrootte en tekstgrootte in** die bij dit scherm passen, zodat het dashboard en de eigen pagina's van het paneel vanaf de eerste start de juiste schaal hebben.
- **Het schakelt Shelly's hoekoverlay uit**, de kleine Shelly-bediening die de firmware anders over elke app tekent, zodat het dashboard vrij blijft. Als de navigatiebalk zichtbaar is en de launcher ervan op <span lang="en">**Auto**</span> staat, open dan <span lang="en">**Launcher**</span> en kies Shelly's app als deze in de applade verschijnt, zoals op de gemeten X2i.
- **Het begeleidt je bij het instellen van nabijheid.** Enkele handbewegingen voor het paneel leren het hoe dichtbij en vrij eruitzien, waardoor een handgebaar het scherm kan wekken.

Twee installatiedetails zijn vooraf goed om te weten:

- **Wifi wordt tijdens de installatie op het paneel verbonden.** Een paneel uit de doos heeft nog geen netwerk. Zodra de app is geïnstalleerd, opent het USB-installatieprogramma via de kabel de wifi-instellingen op de X2i, wacht het terwijl je daar verbinding maakt en gaat het daarna in hetzelfde browsertabblad direct verder met de configuratie. Sla je die stap over, dan kun je later verbinding maken met wifi via **Netwerkinstellingen** op het scherm van het paneel.
- **Het instellen probeert Panel Assistant de startscherm-app te maken en controleert het resultaat.** Volg zo nodig de resterende aanwijzing van de appkiezer. Startscherm-app worden werkt zonder root en het blijft daarna betrouwbaar het startscherm. Shelly's terug-naar-startbewaking neemt dit niet over.

<a id="screen-off-and-waking"></a>

## Scherm uitschakelen en wekken

Vanaf Panel Assistant **1.0** schakelt de paneel-app de achtergrondverlichting van de X2i volledig uit via Shelly's lokale Stargate-API zonder root, terwijl Android wakker blijft. Het eerste wekgebaar wordt verbruikt zodat het niet ook het dashboard bedient. Eerdere versies konden het scherm alleen dimmen.

**Als Shelly's wachtwoordbeveiliging aan staat**, vereist de scherm-API Digest-authenticatie. Als de lokale API het scherm niet kan uitschakelen, probeert de paneel-app Androids schermtime-out en daarna schermvergrendeling via apparaatbeheer als die beschikbaar is. Als beide niet werken, kan de app het scherm in plaats daarvan dimmen. Home Assistant kan scherm-aan aanvragen nadat Android in slaap is gegaan. Bij de [firmwarecontrole](#firmware-and-why-the-shipped-version-matters) kwam het scherm terug nadat Shelly's wachtwoordbeveiliging was verwijderd.

De wekmogelijkheden zijn:

- **Aanraken.** Eén aanraking wekt het paneel; dubbeltikken is niet nodig.
- **Een handgebaar of naderen.** Panel Assistant bewaakt de nabijheidssensor en wekt het paneel als iemand in de buurt komt. Hiervoor is nabijheidskalibratie tijdens het instellen nodig.
- **Home Assistant.** Zet het scherm handmatig of vanuit een automatisering aan.

Nabijheidskalibratie laat het paneel ook wakker blijven zolang iemand in de buurt is. Deze mogelijkheden zijn vastgesteld bij de eerdere metingen; de [2.8.2-ontwikkelcontroles](#firmware-and-why-the-shipped-version-matters) dekken geïnjecteerd wekken en herstel vanuit Home Assistant, terwijl fysieke aanraak- en nabijheidscontroles nog openstaan. De X2i heeft geen fysieke knop of vergrendelscherm om na het wekken te passeren.

<a id="sensors"></a>

## Sensoren

Nabijheid en omgevingslicht zijn beide beschikbaar via de standaard-Android-sensor-API en vereisen geen machtiging. Panel Assistant meldde nabijheid via zijn ruwe Sensortek-route te lezen in plaats van via de Android-sensor; de eigen diagnose noemt deze `driver_raw16` en meldt een afstandssignaal in plaats van een dichtbij/veraf-vlag. In beide gevallen leest een gewone app ze zonder privileges. De nabijheidssensor is als weksensor geregistreerd en blijft rapporteren als het scherm volledig uit is, wat wekken met een handgebaar mogelijk maakt. Beide onderdelen zijn Sensortek STK3A5x-apparaten op hetzelfde I²C-adres.

De X2i heeft **geen fysieke knoppen**. De mapping van de F1–F4-knoppen aan de voorkant van de XL geldt niet voor dit model.

De X2i heeft **geen temperatuur- of luchtvochtigheidssensor**, dus het paneel zelf kan geen kamerklimaatmetingen leveren.

<a id="relays"></a>

## Relais

De voedingsvoet van de X2i biedt `/sys/class/strelay/relay1` en `relay2`, met lees- en schrijfrechten voor iedereen. Onbevoorrechte schrijfacties schakelden de contacten hoorbaar op het gemeten exemplaar. **Rechtstreekse Panel Assistant-relaisbediening is beschikbaar vanaf paneel-app 1.0.1**, die deze bestanden als gewone app gebruikt wanneer het geselecteerde profiel de route declareert en de draaiende app deze kan lezen en schrijven. Dit bewijst geen relaisbediening op elk Shelly-model.

Voor deze gemeten route gelden twee voorwaarden:

- De relais werken niet als het paneel via USB wordt gevoed. Ze hebben netspanning via de voedingsvoet nodig.
- De gemeten firmware is permissief. Een firmware-update die een beleid afdwingt dat toegang weigert, kan de app blokkeren, ook als de bestandsrechten ongewijzigd lijken.

De relaisbediening verschijnt in Home Assistant als het profiel en de draaiende firmware van het paneel deze ondersteunen.

<a id="what-this-firmware-does-not-have"></a>

## Wat deze firmware niet heeft

- **Helemaal geen Recente apps.** De firmware negeert de toets voor Recente apps en Androids toegankelijkheidsactie daarvoor doet ook niets. Beide zijn getest met een gewone app en met Instellingen op de voorgrond. De oorzaak ligt eronder: het systeem meldt dat de map met recente taken niet bestaat, dus geen route kan een taakwisselaar opleveren. Panel Assistant biedt Terug en Home op dit paneel en geen bediening voor Recente apps.
- **Geen camera.** De firmware declareert camerafuncties zonder bijbehorende hardware en Android vindt geen camera. Ook het profiel declareert geen camera, dus Panel Assistant biedt er terecht geen aan.
- **Geen root.** Er is geen `su` of ondersteunde manier om root te worden vanuit de standaardshell. Instellen en dagelijks gebruik hebben geen root nodig en Panel Assistant installeert en werkt de app zonder root bij. Herstarten vanuit de paneel-app heeft nog wel root nodig. De navigatiebalk kan op de gemeten firmware Shelly's interface openen zoals beschreven onder [Panel Assistant installeren](#installing-panel-assistant). Android 11 of nieuwer kan ook schermafbeeldingen en tikken leveren via de ingeschakelde toegankelijkheidsservice zonder root. Tikken op afstand blijven afhankelijk van de beveiligingsinstellingen. De ingebouwde relais staan hierboven beschreven.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Firmware en waarom de geleverde versie ertoe doet

Het onderzochte exemplaar kwam nieuw uit de fabriek met **2.5.4** en is later bijgewerkt naar **2.7.4**, **2.8.2** en **2.8.3**; de controles hieronder komen van die versies. Het is later gecontroleerd op 2.8.4 en 2.8.5, vastgelegd op de [familiepagina](/nl/hardware/panels/shelly/#firmwareversies-die-apps-van-derden-beïnvloeden). De waargenomen 2.7.4-update wijzigde de apparaateigenaar zonder Panel Assistant te onderbreken:

- Op 2.5.4 is er **helemaal geen apparaateigenaar of apparaatbeheerder**.
- **2.7.4 installeert Shelly's launcher als apparaateigenaar.** Op het onderzochte exemplaar nam dat niets weg van Panel Assistant: het bleef het startscherm, bleef draaien en bleef online in Home Assistant. De apparaateigenaar legt andere apps geen beperkingen op. Vanaf 2.7.4 is Shelly's launcher een beschermd pakket dat niet kan worden uitgeschakeld; fabrieksversie 2.5.4 gedroeg zich anders, dus vertrouw daar niet op.
- **2.8.3 behoudt dezelfde apparaateigenaar, nog steeds zonder beperkingen.** De eigendomsbestanden zijn onveranderd sinds 2.7.4 en Shelly's launcher verhindert niet dat andere apps worden geïnstalleerd, adb wordt gebruikt of een toegankelijkheidsservice draait. Op **2026-10-15** werd een schone installatie van een Panel Assistant 1.0-previewbuild via Home Assistants netwerkroute voltooid op 2.8.3. Daarna toonde het paneel zijn Home Assistant-dashboard.
- **Het beveiligingspakket van 2.8.5**, een aparte download naast de standaard-2.8.5-update, schakelde adb-sleutelmachtiging in op de geteste X2i: adb vroeg daarna om de sleutel op het scherm te accepteren. Dit beschrijft niet het standaardpakket, oudere firmware of andere modellen.

Zoals gecontroleerd op **2026-10-12**, boden beide firmwarekanalen **stabiele 2.8.3**, build `20261012-141904/2.8.3-48174502c`, zonder bèta. Op **2026-10-13** is één X2i met **2.8.3**, build `20261012-141904/2.8.3-48174502c`, gecontroleerd met een ondertekende build tijdens de ontwikkeling van Panel Assistant **1.0**. De firmware-update van de leverancier behield de appinstellingen, startschermkeuze en Home Assistant-verbinding. De gemeten handelingen hieronder zijn ook gecontroleerd op 2.8.2, build `20261008-101206/2.8.2-7bb488885`:

- **Instellingen herstellen:** 84 ondersteunde instellingen werden hersteld, waarbij onderdrukking van de opstarttoon en netwerk-ADB expliciet niet beschikbaar waren en werden overgeslagen. Er werd geen herstel- of terugdraaifout gemeld. Een echte herstelactie is op 2.8.3 gecontroleerd na de leveranciersupdate.
- **Bijwerken via Panel Assistant, alleen op 2.8.2:** een normale update ter plaatse werd via Home Assistant voltooid, met Androids installatiebevestiging geaccepteerd. De app behield zijn instellingen en bleef het startscherm; Home Assistant meldde deze daarna gezond. Herstarten, resetten of verwijderen was niet nodig. Deze route is niet op 2.8.3 gekwalificeerd.
- **Helderheid bij opstarten en herstarten:** de gevraagde helderheid bleef behouden bij opstarten en herstarten. Na scherm-uit via de API en geïnjecteerd wekken bleef de helderheid na 5 en 30 seconden behouden; bij overlappende helderheidsopdrachten won de nieuwste opdracht. Het eerste geïnjecteerde gebaar werd verbruikt in plaats van het dashboardmenu eronder te openen.
- **Schermbediening:** scherm-uit via de API werkte als Shelly-authenticatie was uitgeschakeld. Met wachtwoordbeveiliging ingeschakeld was Android-slaap de terugval en Home Assistant-scherm-aan herstelde het paneel nadat wachtwoordbeveiliging was verwijderd. Een geïnjecteerde tik wekte het slapende paneel in die test niet; fysiek aanraakwekken met wachtwoordbeveiliging is nog niet gekwalificeerd.

Deze tests dekken alleen die handelingen; de schermbedieningsfixes zijn uitgebracht in 1.0. Ze bewijzen geen volledige compatibiliteit met een van beide firmwareversies. Aanraken met een echte vinger en gepaarde dichtbij/veraf-metingen van nabijheid en omgevingslicht moeten nog worden gekwalificeerd. De nabijheidsdriver was gezond, maar vereiste nog kalibratie. Vermeld je firmwareversie als je na een update een probleem meldt.

Van firmware **2.8.0** tot en met **2.8.5** boden moderne modellen <span lang="en">**Uninstall all updates**</span> om terug te keren naar de meegeleverde versie van de fabrikantapp. **Firmware 2.8.6 verwijdert deze optie** en vergrendelt op alle WallDisplayV2-modellen (`X2i`, `X1i`, `U1`, `D1` en `XL`) onvoorwaardelijk de HOME-app via de apparaateigenaar. Die vergrendeling blijft in 2.8.7 van kracht. De eerste generatie (`WallDisplay`) heeft een `DeviceAdminBridge`-stub die niets uitvoert. Houd je X2i op **2.8.5 of eerder** totdat 2.8.6 en latere versies zijn gekwalificeerd. De geleverde 2.5.4 van dit exemplaar is ouder dan 2.6.2, dus volgens Shelly herstelt die handeling ook de fabrieksinstellingen. Maak eerst aparte back-ups van de instellingen van Panel Assistant en Shelly; geen van beide is een volledige Android-herstelimage. Het is niet geverifieerd dat Panel Assistant bij die handeling behouden blijft. Zie de [herstelnotities voor de familie](/nl/hardware/panels/shelly/#returning-to-the-shipped-version) voor de exacte beperkingen.

Zie de [Wall Display-familiepagina](/nl/hardware/panels/shelly/) voor de OTA-eindpunten van het `WallDisplayV2`-kanaal en de firmwareversiegeschiedenis.

<a id="lower-level-access"></a>

## Toegang op lager niveau

Ter volledigheid, niet omdat Panel Assistant dit nodig heeft:

- `adb reboot loader` brengt het paneel in Rockchip Loader-modus, waarin de partitietabel goed uitleesbaar is. **Leesval bij 32 MiB:** vanaf absolute LBA `65536` (`32.0 MiB`) krijg je stilzwijgend `0xCC`-opvulling terug, terwijl de exitcode 0 is. Daardoor wordt `boot` na 7 MiB afgekapt en raken kopieën van `recovery`, `super`, `stback` en `userdata` beschadigd. Deze route kan dus geen betrouwbare images van volledige partities opleveren. Controleer de kenmerkende bytes en schrijf `security` of `trust` nooit van het ene exemplaar naar het andere.
- Maskrom-modus weigert een niet-ondertekende loader: de boot-ROM dwingt een handtekening af.
- De bootloader meldt zichzelf als beveiligd en vergrendeld. De community-rootaanpak verandert de actieve bootpartitie en er is geen geverifieerde herstelimage om die partitie op het hier onderzochte exemplaar te herstellen. Panel Assistant gebruikt zo'n wijziging niet.

<a id="source"></a>

## Bron

[Kennisbank Shelly Wall Display X2i](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
