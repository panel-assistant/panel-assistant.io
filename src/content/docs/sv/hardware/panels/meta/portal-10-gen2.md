---
title: Meta Portal 10" (2:a generationen)
description: Hårdvarufakta och köpråd för Meta Portal 10 tum (2:a generationen), modell WD50JM. En smart skärm med Qualcomm QCS605 och Android 10, uppmätt på ett fysiskt exemplar som kör Panel Assistant utan rootåtkomst.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
vendor: Meta
model: Portal 10" (2:a generationen), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 tum, 1280 × 800
support: Preliminärt
root: Ingen rootåtkomst. Metas ADB-reglage räcker för konfigurationen.
webview_ships_with: 'Metas WebView, Chromium 131.0.6778.39 med firmware 3051355900018050'
webview_can_reach: 'Chromium 138. Endast Meta kan uppdatera WebView. I november 2026 höjde Meta WebView-versionen till 16.0.1. Andra WebView-implementationer godtas inte. Huvudversionen får inte längre säkerhetsfixar från Chromium.'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (2:a generationen)
  order: 1
---

:::note
**Konfigurationen och beteendet med Panel Assistant på originalfirmware som beskrivs här uppmättes på ett exemplar av Portal 10" (2:a generationen) från detaljhandeln.** Det körde Panel Assistant utan rootåtkomst på Metas firmware `QKQ1.210213.001.3051355900018050` (Android 10, säkerhetsuppdatering 2020-08-05). Portal-stöd kräver version 1.0 eller senare av panelappen. Inget på den här sidan har kontrollerats på en annan Portal-modell. Se [seriesidan för Meta Portal](/sv/hardware/panels/meta/) för information om de övriga modellerna.
:::

Portal 10" (2:a generationen), modell **WD50JM**, är en liggande smart skärm på 10,1 tum med Qualcomm QCS605, cirka 3 GB RAM, en 13 MP-kamera med egen kameraindikator, två mikrofoner, en högtalare och ett fysiskt integritetsreglage. Metas [ADB-reglage](#enabling-adb) är allt Panel Assistant behöver. Panelappen installeras via USB, känner igen Portal och läser in sin egen hårdvaruprofil. Kontrollpanelen, kameran, mikrofonen, väckningsordet, upplästa svar, ljussensorn och fullständig skärmavstängning fungerar utan rootåtkomst.

Det är en bra panel med vissa ovanliga villkor, främst från Meta. Läs om dem som påverkar köpet i [Innan du köper](#before-you-buy).

:::tip
**Låt Meta-kontot vara inloggat.** ADB-reglaget skyddas av kontots PIN-kod. **Reglaget ser likadant ut oavsett om ADB är på eller av.** Kontrollera läget på datorn. **Räkna med att behöva slå på ADB igen efter en omstart.** Nätverksfelsökningen som Panel Assistant använder för uppdateringar försvinner vid varje omstart. För att fabriksåterställa håller du ned **båda volymknapparna medan du ansluter strömmen, utan USB-kabel till en dator**.
:::

<a id="also-sold-as"></a>

## Säljs även som

Meta Portal, Facebook Portal, Portal (2nd gen), Portal 10", modell WD50JM. Android rapporterar `Portal` som modell, `omni` som enhet och kort, `omni_prod` som produkt, `Facebook` som tillverkare och varumärke samt `atlas` som hårdvaruplattform.

|              |                                                                                                                                                                                                    |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC          | Qualcomm **QCS605**, 8 kärnor                                                                                                                                                                      |
| RAM          | Cirka **3 GB** (Android rapporterar 2,85 GB)                                                                                                                                                       |
| Lagring      | 6,7 GB för appar och data, cirka 3,9 GB ledigt efter konfiguration. Ingen plats för minneskort.                                                                                                    |
| Skärm        | **1280 × 800** liggande, 10,1 tum, **cirka 149 ppi**, med Androids grunddensitet på 160 dpi. FocalTech-styrenhet för pekskärmen med dubbeltryck för väckning.                                      |
| Android      | 10 (API 29), produktionsbygge av typen `user`, SELinux i läget enforcing, arm64-v8a                                                                                                                |
| WebView      | Metas egen WebView med Chromium **131** från fabrik och **138** efter Metas uppdatering i november 2026. Endast Metas WebView godtas. Huvudversionen får inte längre säkerhetsfixar från Chromium. |
| Sensorer     | **Accelerometer** och lutning, **omgivningsljus inklusive färg**. **Ingen närhetssensor**.                                                                                                         |
| Kamera       | **13 MP**-sensor längst upp till vänster i ramen, med en **grön kameraindikator** bredvid. Appar som panelappen erbjuds 1280 × 720.                                                                |
| Ljud         | **Två mikrofoner**, en högtalare                                                                                                                                                                   |
| Integritet   | **Skjutreglage med tre lägen**: kamera och mikrofoner på, kamera täckt, kamera täckt och mikrofoner av                                                                                             |
| Knappar      | Höj och sänk volymen. Ingen strömknapp.                                                                                                                                                            |
| Trådlöst     | Wifi och Bluetooth med **Bluetooth Low Energy**                                                                                                                                                    |
| Anslutningar | **USB-C** för ADB                                                                                                                                                                                  |
| Root         | Ingen rootåtkomst. Inget `su` och ingen känd upplåsning av starthanteraren. ADB nås via Metas egen inställning Debug.                                                                              |
| Lansering    | 2019 (presenterades i september, började säljas i oktober)                                                                                                                                         |

<a id="before-you-buy"></a>

## Innan du köper

Det här behöver inte avskräcka dig från att köpa en Portal, men det är lättare att känna till villkoren i förväg.

- **Du behöver ett Facebook-konto.** Metas konfiguration kräver inloggning innan du kommer åt Settings. Den erbjuder Facebook eller WhatsApp. För oss visades aldrig QR-koden för WhatsApp, medan inloggning med Facebook fungerade. Du kan skapa ett nytt konto för panelen.
- **Kontot måste förbli inloggat.** För att slå på ADB behöver du PIN-koden för Meta-kontot som skapades under konfigurationen. Utan ett inloggat konto hittade vi inget sätt att slå på ADB igen. Metas fabriksåterställning från skärmen slutade också fungera. Bara [återställningen med volymknapparna](#recovery-factory-reset) återställde Portal. Behåll kontot och låt Metas konfigurationsapp vara aktiverad.
- **ADB förblir inte på.** Enligt rapporter stänger Metas inställning av ADB vid varje omstart. Räkna med att behöva slå på ADB igen. Nätverksfelsökningen som Panel Assistant använder för uppdateringar försvann vid varje omstart vi provade. Det påverkar [uppdateringar](#updates).
- **Avstå från att hämta firmware under konfigurationen om det går.** Metas konfiguration erbjuder en uppdatering. Vi tackade nej, så allt på den här sidan testades på firmwarebygget som anges ovan. Det är okänt om en senare Meta-firmware ändrar ADB-åtkomsten. Meta publicerar inget sätt att återgå till en tidigare version.
- **Meta håller på att avveckla Portal.** Meta slutade sälja Portal 2022 och har sedan dess dragit tillbaka funktioner. Räkna med att fler av Metas egna tjänster och eventuellt vissa inloggningsmetoder slutar fungera. Panelappen behöver inga av dem.
- **Du behöver en dator med en Chromium-baserad webbläsare och en USB-C-kabel för dataöverföring**, precis som för andra paneler som installeras [via USB](/sv/install/install-over-usb/).

<a id="enabling-adb"></a>

## Aktivera ADB

Meta beskriver förfarandet för alla Portal-modeller i guiden om [att konfigurera Portal för Android-appar](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/).

1. Öppna **Settings › Debug** på Portal.
2. Tryck på **ADB Enabled** och ange Meta-kontots PIN-kod när du får frågan.
3. Anslut Portal till datorn via USB-C.
4. Första gången trycker du på **Allow** på Portal för att godkänna datorn.

:::caution
**Alternativet ADB Enabled ser exakt likadant ut oavsett om ADB är på eller av. Varje tryck växlar läget.** Skärmen på Portal visar inte vilket läge som gäller. Kontrollera läget på datorn. Portal ska visas i webbläsarens lista över USB-enheter eller i `adb devices`. Om Portal saknas, tryck en gång till på alternativet och kontrollera igen.
:::

Det finns ingen verifierad väg att aktivera ADB via nätverket på TCP-port 5555 utan dator. Börja med USB-anslutningen ovan. Det räcker inte att slå på Metas ADB-reglage för att få en verifierad väg till nätverksinstallation. USB-installationsprogrammet förbereder nätverksfelsökning för senare uppdateringar. Rootåtkomst behövs inte.

<a id="installing-panel-assistant"></a>

## Installera Panel Assistant

Installera panelappen från Home Assistant med [USB-installationsprogrammet](/sv/install/install-over-usb/). Anslut Portal till datorn med USB-C och slå på ADB enligt anvisningarna ovan. Panel Assistant behövs för att installera, ansluta och uppdatera appen. På det testade exemplaret slutfördes installationen normalt. Appen öppnade skärmen för konfiguration av kontrollpanelen och valde själv profilen för Portal 10" (2:a generationen) vid första start.

På en Portal förbereder Panel Assistant även panelen under installationen. Den gör panelappen till hemskärm, beviljar mikrofonbehörighet och stänger av Metas skärmsläckare och fältet som visas vid svep uppåt. De här inställningarna går inte att ändra i Metas egen inställningsapp. Första gången du aktiverar kameran får du frågan om kamerabehörighet på Portal-skärmen.

Du kan själv välja **zoom för kontrollpanelen**. Med Portals ursprungliga skärmtäthet visas kontrollpanelen större än på andra liggande paneler. Profilen ställer in **Zoom (%)** på **85** som standard, så att Androids egna vyer fortfarande visas skarpt. Välj en annan storlek i inställningarna för den [inbyggda visningen](/sv/manage/built-in-renderer/) om du vill.

[Lägg sedan till panelen](/sv/install/installing-ha-paneld/) i Panel Assistant som vanligt.

<a id="what-works"></a>

## Det här fungerar

- **Kontrollpanelen** visas utan hack i Metas egen WebView (Chromium 131 och 138 sedan Metas uppdatering i november 2026).
- **Kamera.** Den är avstängd som standard, precis som på övriga paneler, och aktiveras på kortet **Kamera** under Konfigurera. När den är på levererar den en videoström på 1280 × 720 och stillbilder till Home Assistant. Portals gröna kameraindikator lyser när kameran används.
- **Mikrofoner, väckningsord och upplästa svar.** Väckningsordet kändes igen och Home Assistants röstpipeline svarade via Portals högtalare. Se [röstassistenten](/sv/manage/voice-assistant/).
- **Omgivningsljus**, inklusive färg, kan läsas via en vanlig Android-sensor för adaptiv ljusstyrka och Home Assistant.
- **Fullständig skärmavstängning utan rootåtkomst.** Panelappen använder Androids egen tidsgräns för vila och släcker bakgrundsbelysningen helt. Att sänka ljusstyrkan till noll räcker inte på Portal, eftersom bilden förblir synlig. Om tidsgränsen inte fungerar försöker appen först använda skärmlåset via Androids enhetsadministration. Om båda metoderna misslyckas dämpar den skärmen.
- **Väckning.** Dubbeltryck på skärmen väcker den. Metas egen rörelsedetektering kan också väcka den när någon rör sig i närheten.
- **Knappen Startskärm** i panelappens navigering öppnar appens egen appstartare. Profilen säger åt appen att hoppa över Metas startapp, som visar en urtavla i stället för en lista över appar.

<a id="current-limitations"></a>

## Aktuella begränsningar

- **Automatisk skärmvila är avstängd som standard. Vi rekommenderar att du låter den vara av.** Portal har ingen närhetssensor som hjälper panelappen att avgöra om någon befinner sig framför den. När skärmen släcktes efter en tid utan beröring kunde den slockna medan någon satt framför panelen, för att sedan väckas igen av Metas rörelsedetektering gång på gång. Den rörelsedetekteringen reagerar på all rörelse, även om någon bara går förbi. Den väckte ibland skärmen trots att rummet var tomt. Andra appar kan inte läsa av den, så panelappen kan inte använda den som närvarosignal. Du kan fortfarande slå på och stänga av skärmen från Home Assistant.
- **Två kameraindikatorer.** Panelappen visar en egen indikator längst upp i mitten när kameran är på. Portals kameralins och gröna kameraindikator sitter längst upp till vänster. Indikatorn på skärmen blir därför överflödig, men den går inte att stänga av.
- **Metas volymreglage ändrar inte medievolymen**, som används för upplästa svar och utrop. Medievolymen kan från början stå på noll, så att det första svaret inte hörs. Justera den med **Panelens volym** på panelen eller med panelens volymentitet i Home Assistant. Metas reglage påverkar den inte.
- **De flesta Android-inställningar är otillgängliga.** Meta ersätter Androids inställningsapp med en egen, mer begränsad app. Panel Assistant ställer in det som panelappen behöver under installationen. Androids övriga inställningar kan inte ändras på själva panelen.

:::danger
**Inaktivera inte Metas konfigurationsapp (`com.facebook.alohaapps.devicesetup`) och ta inte bort Meta-kontot.** När kontot togs bort och appen inaktiverades på testexemplaret försvann både ADB-reglaget och Metas fabriksåterställning från skärmen. Bara [återställningen med volymknapparna](#recovery-factory-reset) fick igång enheten igen. Låt Metas konto, inställningar och konfigurationsappar vara kvar.
:::

<a id="updates"></a>

## Uppdateringar

Portal kan inte själv installera appuppdateringar eftersom det kräver rootåtkomst. Panel Assistant uppdaterar den via nätverksfelsökning. Portal stänger av den vid varje omstart, även efter strömavbrott. Då fortsätter panelen att fungera med den installerade versionen och Home Assistant visar en lagning, som beskrivs under [Uppdateringar och återställning](/sv/manage/updates-and-recovery/#a-panel-that-cannot-be-updated).

För att Panel Assistant ska kunna uppdatera panelen igen slår du på [ADB](#enabling-adb), ansluter Portal till datorn via USB och startar USB-installationsprogrammet från Home Assistant. Se [En panel som inte kan uppdateras](/sv/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Om panelappen redan finns installerar programmet ingenting. Det slår på nätverksfelsökningen igen så att Panel Assistant kan uppdatera appen. Efter uppdateringen kontrollerar du att Portal fortfarande öppnar kontrollpanelen som [hemskärm](#installing-panel-assistant).

<a id="privacy"></a>

## Integritet

Portal är fortfarande en Meta-enhet med Metas programvara även när panelappen är installerad. Här följer mätningarna på testexemplaret. De utgör bara en del av vad en fullständig granskning skulle täcka.

**Metas programvara.** Under cirka 25 minuter efter en fabriksåterställning laddade Metas appar tillsammans upp cirka 3 MB. Metas tjänster för kameraanalys och närvarodetektering skickade vardera mindre än 0,05 MB. Kontinuerlig videouppladdning skulle kräva betydligt mer data. Ingen videouppladdning sågs under den korta mätningen, men det utesluter inte enstaka uppladdningar vid andra tillfällen. Flera av Metas tjänster håller anslutningar till Metas servrar öppna. Metas systemprogramvara loggar analyshändelser, bland annat varje gång integritetsreglaget används och vilket läge kameraindikatorn har.

**Metas kameraanalys tänder inte den gröna indikatorn.** Metas egen rörelse- och närvarodetektering övervakar rummet med en separat, reducerad kameraström som körs kontinuerligt utan att kameraindikatorn tänds. Den gröna indikatorn visar bara när den kameraström som övriga appar använder är igång. Panelappen kan inte öppna Metas analysström, så den gröna indikatorn lyser alltid när panelappen använder kameran.

**Integritetsreglaget fungerar för panelappen.** När reglaget täcker kameran rapporterar Android att kameran är otillgänglig och panelappens kamera slutar leverera bilder. I läget med mikrofonerna avstängda hörde panelappens röstassistent ingenting. I version 1.0 följer panelappen Metas integritetshändelse tillsammans med Androids status för avstängd mikrofon och kan visa att mikrofonen är avstängd. Fysiska byten mellan reglagets lägen och start med mikrofonen på har ännu inte verifierats för just den rapporteringen.

**Panelappen.** Kameran är av tills du aktiverar den. Så länge den är på är dess ström tillgänglig för klienter i ditt lokala nätverk och kan innehålla ljud från rummet om mikrofonåtkomst är tillåten. Assist och Home Assistant-entiteterna använder din egen Home Assistant-anslutning.

<a id="recovery-factory-reset"></a>

## Återställning till fabriksinställningar

Portals återställning med volymknapparna fungerar utan Metas appar, fungerande skärm eller ADB.

1. Koppla bort strömmen och **dra ur eventuell USB-kabel till en dator**.
2. Håll ned **båda volymknapparna** och anslut strömmen igen. Håll knapparna nedtryckta tills Portal visar att den raderar innehållet.

Återställningen raderar allt, även panelappen och dess inställningar. Gå sedan igenom Metas konfiguration på nytt, [aktivera ADB](#enabling-adb) och [installera Panel Assistant](#installing-panel-assistant).

:::caution
**Om en USB-kabel till en dator är ansluten ger samma knappkombination ingen fabriksåterställning.** Den startar i stället Qualcomms nödläge för nedladdning, och enheten visas som en Qualcomm USB-enhet på datorn. Inget ändras i det här läget. Koppla bort strömmen för att lämna läget, dra ur USB-kabeln och försök igen.
:::

## Firmware

I en undersökning från användargemenskapen anges Portal 10" (2:a generationen) med kodnamnet `omni`, firmware `3051355900018050` och kärna `4.9.227-perf+` som en testad kombination för CVE-2026-43499. Se [seriesidans avsnitt om säkerhet och enhetskonfiguration](/sv/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) för möjliga fördelar, begränsningar och källan. Panel Assistant har inte testat exploiten oberoende.

I [firmwarekatalogen för Portal 10" (2:a generationen)](/sv/hardware/firmware/builds/meta-portal-10-gen2/) finns indexerade byggen, Metas ursprungliga nedladdningsadresser och kopior hos Internet Archive.

<a id="source"></a>

## Källa

[Meta for Developers om att konfigurera Portal för Android-appar](https://developers.meta.com/horizon/documentation/android-apps/portal-setup/) för ADB-förfarandet och listan över modeller som stöds.
