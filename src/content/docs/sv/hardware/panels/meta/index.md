---
title: Meta Portal-familjen
description: Vilka Meta Portal-modeller som kan köra Panel Assistant, hur väl de fungerar, hur panelappen identifierar dem och vad du bör veta innan du köper en begagnad eller oöppnad Portal som väggpanel för Home Assistant.
sourceCommit: 8c7d72f1542ef68fa4ee7ee5cb4e71d20153e850
vendor: Meta
panelIndex: true
sidebar:
  label: Översikt
  order: 0
---

Vi har inte hittat några versionsanteckningar från tillverkaren som motsvarar de indexerade Portal-byggnumren. Firmwarekatalogen innehåller paketmetadata och bevarade nedladdningar. Metas produktmeddelanden visar inte vad som ändrades i ett visst bygge.

:::note
**En modell har undersökts på hårdvara, [Portal 10" (2:a generationen)](/sv/hardware/panels/meta/portal-10-gen2/).** På modellens sida står vad vi har mätt, vad som fungerar och vad som inte gör det och vilka installationssteg som är viktiga. Portal-stöd med båda Portal-profilerna ingår från och med version 1.0 av panelappen. I tidigare versioner körs Portal med profilen Generic. Panel Assistant 1.1 lägger till egna profiler för Portal (1:a generationen), Portal+ (1:a generationen) och Portal Go. Alla uppgifter om de andra modellerna på den här sidan kommer från Metas utvecklardokumentation och offentliga ägarrapporter och har inte kontrollerats på ett exemplar.
:::

Meta (tidigare Facebook) sålde Portal som en smart skärm för videosamtal från 2018 tills bolaget slutade sälja konsumentmodeller 2022 ([MobileSyrup, juni 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/)). Alla Portal-modeller kör Android under Metas eget gränssnitt. I Metas utvecklardokumentation beskrivs reglaget **ADB Enabled** under **Settings › Debug** på alla modeller ([Meta, Portal-konfiguration för Android-appar](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/)). Reglaget gör att Panel Assistant kan installera panelappen. Portal är därmed en av få billiga, vanligt förekommande smarta skärmar som kan användas som Home Assistant-panel utan rootåtkomst.

Det gör den till ett attraktivt begagnatköp med en välbyggd skärm på 10 tum, kamera, mikrofoner, högtalare och ett integritetsreglage, ofta för en liten summa. Den har också villkor som en särskilt byggd väggpanel saknar, främst ett Meta-konto som måste förbli inloggat och en felsökningsanslutning som inte överlever en omstart. Läs sidan om [10" (2:a generationen)](/sv/hardware/panels/meta/portal-10-gen2/#before-you-buy) före köpet.

<a id="also-sold-as"></a>

## Säljs även som

Facebook Portal, Meta Portal, Portal (2nd gen), Portal 10", Portal Mini, Portal+, Portal Plus, Portal Go, modell WD50JM (10" av 2:a generationen), enhetskodnamnen `omni`, `aloha`, `ohana`, `cipher` och `terry` samt Metas programpaketprefix `com.facebook.aloha`.

<a id="models-and-support"></a>

## Modeller och stöd

| Modell                                                           | Lanserad | Skärm                        | Android | Enhetens kodnamn           | Status med Panel Assistant                                                                                                                                                                                       |
| ---------------------------------------------------------------- | -------- | ---------------------------- | ------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Portal (2:a gen.)**                                            | 2019     | 10.1 tum, 1280×800, liggande | 10      | `omni` (uppmätt)           | **[Preliminärt stöd](/sv/hardware/panels/meta/portal-10-gen2/)**, ett exemplar testat med egen hårdvaruprofil                                                                                                    |
| [Portal Mini](/sv/hardware/panels/meta/portal-mini/)             | 2019     | 8 tum, 1280×800              | 10      | `omni` (en ägarrapport)    | Familjeprofil, ej testad                                                                                                                                                                                         |
| [Portal+ (2:a gen.)](/sv/hardware/panels/meta/portal-plus-gen2/) | 2021     | 14 tum, 2160×1440            | 10      | `cipher` (användarrapport) | Ej testad. Använder familjeprofilen.                                                                                                                                                                             |
| [Portal Go](/sv/hardware/panels/meta/portal-go/)                 | 2021     | 10.1 tum, 1280×800, batteri  | 10      | `terry` (användarrapport)  | Ej testad. Har en egen profil i Panel Assistant 1.1. Profilen är ännu inte bekräftad på ett exemplar.                                                                                                            |
| [Portal (1:a gen.)](/sv/hardware/panels/meta/portal-gen1/)       | 2018     | 10.1 tum, 1280×800           | 9       | `aloha` (ägarrapporter)    | Ej testad. Har en egen profil i Panel Assistant 1.1. Profilen är ännu inte bekräftad på ett exemplar. En äldre plattform med färre sensorer. Den uppges ha en sensor för omgivningsljus men ingen rörelsesensor. |
| [Portal+ (1:a gen.)](/sv/hardware/panels/meta/portal-gen1/)      | 2018     | 15.6 tum, 1920×1080, vridbar | 9       | `aloha` (ägarrapporter)    | Ej testad. Har en egen profil i Panel Assistant 1.1. Profilen är ännu inte bekräftad på ett exemplar.                                                                                                            |
| Portal TV                                                        | 2019     | Ingen, ansluts till en tv    | 9       | `ripley` (ägarrapporter)   | **Stöds inte**, eftersom den saknar egen skärm och pekinmatning.                                                                                                                                                 |

Android-versionerna följer Metas utvecklardokumentation, som anger Android 10 för andra generationens modeller, Mini och Go och Android 9 för första generationen. Båda versionerna ligger över Panel Assistants minimikrav på Android 8.0.

<a id="how-to-tell-which-model-you-have"></a>

## Så ser du vilken modell du har

På etiketten för **10" (2:a generationen)** står modellnumret **WD50JM**. Leta efter det numret i begagnatannonser, eftersom säljare ofta kallar alla generationer för ”Portal”. Första generationen bygger på en annan, äldre plattform.

Vid automatiskt profilval identifierar panelappen din Portal med hjälp av enhetsuppgifterna från Android. Namnet som Meta trycker på kartongen används inte.

- En Portal som rapporterar modellen **Portal** och kodnamnet **`omni`** identifieras som 10" (2:a generationen) och får sin [egen profil](/sv/hardware/panels/meta/portal-10-gen2/). Kameran, mikrofonerna och ljussensorn aktiveras enligt mätningarna.
- I Panel Assistant 1.1 får en Portal som rapporterar **`terry`** den egna profilen för Portal Go. En Portal av första generationen får Portal-profilen när den rapporterar hårdvarukodnamnet **`ohana`**, och Portal+-profilen när den rapporterar både enhets- och hårdvarukodnamnet **`aloha`**. De tre profilerna är ännu inte bekräftade på fysiska exemplar.
- En annan Portal som rapporterar **`omni`** (plattformen med Android 10, som Mini enligt rapporterna delar), **`aloha`** eller **`ohana`** (plattformen med Android 9 för Portal och Portal+ av första generationen) eller **`cipher`** (rapporterat för Portal+ av andra generationen) får **familjeprofilen för Meta Portal**. Profilen behåller möjligheten att släcka skärmen helt och hantera Metas startapp. Panelens egna kontroller avgör om kamera och mikrofon finns. Profilen anger varken ljussensor eller skärmdensitet, eftersom inget av det har mätts på de modellerna.
- En Portal som rapporterar något annat, däribland Portal TV:s `ripley`, körs med [profilen Generic](/sv/install/supported-panels/#every-other-android-panel).

I panelappens diagnostik visas vilken profil den valde. Om du har en Portal Mini, Portal+ eller Portal Go kan du [skicka in](https://github.com/panel-assistant/android/issues) enhetens kodnamn och den valda profilen för att hjälpa till att verifiera modellen i [panellistan](/sv/install/supported-panels/).

<a id="what-applies-to-the-whole-family"></a>

## Det här gäller hela familjen

Uppgifterna kommer från Metas dokumentation eller gäller Metas gemensamma programvara. De har bekräftats på 10" (2:a generationen) och väntas gälla även övriga modeller, där de ännu inte har verifierats.

- **ADB är en inställning från Meta.** Den finns utanför Androids utvecklaralternativ, under **Settings › Debug › ADB Enabled**. Enligt Metas dokumentation ska du ange din PIN-kod om du blir ombedd. På det testade exemplaret var det PIN-koden som angavs för Meta-kontot vid konfigurationen.
- **Konfigurationen kräver inloggning på ett Meta-konto** innan du kan öppna Settings. Meta erbjuder inloggning med Facebook och WhatsApp. För oss fungerade bara Facebook. Låt kontot förbli inloggat så länge du använder Portal som panel. Sidan om [10" (2:a generationen)](/sv/hardware/panels/meta/portal-10-gen2/#before-you-buy) förklarar varför.
- **Originalfirmware saknar rootåtkomst.** Portal-enheter säljs med låsta produktionsbyggen utan `su`. Det finns ingen känd metod för att låsa upp bootloadern. Användares undersökningar rapporterar nu tillfällig konfiguration med förhöjda behörigheter på specifika byggen. Se [CVE-2026-43499](#cve-2026-43499-and-community-provisioning). Panel Assistant behöver ingen rootåtkomst på Portal, men självuppdatering via root och fjärrstyrning med skärmbilder är inte tillgängliga. Det testade exemplaret kör Android 10. Skärmbilder via tillgänglighetstjänsten utan rootåtkomst kräver Android 11.
- **Vid konfigurationen försöker Panel Assistant stänga av paketverifieraren på Portal-enheter som rapporterar `omni` eller `aloha`.** När verifieraren är avstängd hoppar Androids installerare över Metas signaturkontroll av appar och uppdateringar, även uppdateringar av panelappen. Konfigurationen sparar vilken verifieringsinställning som ska återställas. Om verifieraren redan är avstängd när inställningen sparas första gången sparas originalfirmwarens aktiverade läge. **Ta bort från den här panelen** i Panel Assistant försöker återställa den sparade inställningen via nätverks-ADB. Appen kan tas bort även om det inte går att återställa inställningen.
- **Metas egen WebView.** Den verifierade originalfirmwaren godtar bara Metas WebView, så bara Meta kan höja versionen. Den testade Portal-modellen på 10 tum (2:a generationen) levererades med Chromium **131**. I november 2026 installerade Metas eget uppdateringsprogram WebView 16.0.1, Chromium **138**. Chromium 138 får inte längre säkerhetsfixar från Chromium, även om inga fel på kontrollpanelen har kunnat hänföras till den. Undersökningen av enhetskonfiguration nedan har inte kunnat bekräfta något annat sätt att uppdatera WebView. Versioner och gränser för uppdatering på övriga Portal-modeller är fortfarande obekräftade.
- **Meta håller på att avveckla Portal.** Meta slutade sälja Portal 2022 och har sedan dess dragit tillbaka funktioner. Räkna med att fler av Metas egna tjänster och eventuellt vissa inloggningsmetoder slutar fungera med tiden. Panelappen behöver ingen av dem, men Meta har ensam kontroll över kontot och det ADB-reglage det krävs för att komma åt.

<a id="cve-2026-43499-and-community-provisioning"></a>

## CVE-2026-43499 och användarnas arbete med enhetskonfiguration

**Läget den 29 oktober 2026.** [CVE-2026-43499](https://www.cve.org/CVERecord?id=CVE-2026-43499), publicerad den 21 maj 2026, är ett fel i Linuxkärnans rtmutex-/futex-låsning som kan ge kod som redan körs lokalt högre behörighet. Den [officiella CVE-posten](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/43xxx/CVE-2026-43499.json) klassar den som High, CVSS 3.1 **7.8**. Lokal kod som du inte litar på, till exempel en skadlig app, kan använda felet för att ta kontroll över enheten. Felet ger även ägare möjlighet att ändra inställningar som annars är låsta.

[I ett användarprojekt om Portal-konfiguration](https://github.com/jxlarrea/portal-root-kiosk-satellite/tree/f941b575caa118d48afdf8b17d791d024932a088) har GhostLock-exploiten anpassats till Portal-firmware. Upphovspersonen [uppger att följande kombinationer har testats](https://github.com/jxlarrea/portal-root-kiosk-satellite/blob/f941b575caa118d48afdf8b17d791d024932a088/README.md#supported-models).

| Modell                | Kodnamn  | Android | Firmwarebygge      | Kärna           |
| --------------------- | -------- | ------- | ------------------ | --------------- |
| Portal (1:a gen.)     | `aloha`  | 9       | `1041515800015050` | `4.4.153+`      |
| Portal+ (1:a gen.)    | `aloha`  | 9       | `1041515800015050` | `4.4.153+`      |
| Portal 10" (2:a gen.) | `omni`   | 10      | `3051355900018050` | `4.9.227-perf+` |
| Portal Mini           | `omni`   | 10      | `3051355900018050` | `4.9.227-perf+` |
| Portal+ (2:a gen.)    | `cipher` | 10      | `4051355900018050` | `4.9.227-perf+` |
| Portal Go             | `terry`  | 10      | `5051355900018050` | `4.9.227-perf+` |

Listan återger upphovspersonens uppgifter om vilka kombinationer exploiten har testats på. Panel Assistant har inte gjort en oberoende verifiering och uppgifterna gäller bara de angivna byggena. Den länkade källan anger fullständiga firmwarefingeravtryck. Projektet listar även Portal TV, som fortfarande saknar stöd i Panel Assistant.

Enligt projektet kan tillfälligt förhöjda behörigheter hålla trådlöst ADB tillgängligt efter omstart, ändra låsta ljudinställningar eller installera hjälpprogram med begränsad funktion, utan att installera ett permanent `su` eller en roottjänst. Dess rekommenderade `kiosk`-förval installerar en annan app som hemskärm och enhetsägare, tar bort Meta-konton och inaktiverar tjänster. Det ersätter alltså Panel Assistant i stället för att förbereda en panel för den.

Panel Assistant använder fortfarande den befintliga [USB-installationen med originalfirmware](/sv/hardware/panels/meta/portal-10-gen2/#installing-panel-assistant) och saknar integration med exploiten. Exploitförsök kan få enheten att hänga sig eller starta om. Beständiga konfigurationsändringar åtgärdar inte sårbarheten. Mätningarna med originalfirmware och stödstatusen för modellerna på de här sidorna gäller fortfarande.

## Firmware

Katalogerna listar indexerade byggen, ursprungliga nedladdningsadresser från Meta och kopior hos Internet Archive. Originaladresserna är signerade CDN-länkar och kan upphöra att gälla.

- [Portal (1:a gen.)](/sv/hardware/firmware/builds/meta-portal-10-gen1/).
- [Portal+ (1:a gen.)](/sv/hardware/firmware/builds/meta-portal-plus-gen1/).
- [Portal 10" (2:a gen.)](/sv/hardware/firmware/builds/meta-portal-10-gen2/).
- [Portal Mini](/sv/hardware/firmware/builds/meta-portal-mini-8/).
- [Portal+ (2:a gen.)](/sv/hardware/firmware/builds/meta-portal-plus-gen2/).
- [Portal Go](/sv/hardware/firmware/builds/meta-portal-go/).
- [Portal TV](/sv/hardware/firmware/builds/meta-portal-tv/) stöds inte som panel i Panel Assistant.

<a id="sources"></a>

## Källor

- [Meta for Developers – konfigurera Portal för Android-appar](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) beskriver **Settings › Debug › ADB Enabled** och listar modellerna och deras Android-versioner.
- [MobileSyrup, juni 2022](https://mobilesyrup.com/2022/06/10/meta-is-discontinuing-all-consumer-versions-of-its-portal-smart-display/) rapporterade att Meta lade ned konsumentmodellerna av Portal.
