---
title: Hitta en bra panel
description: En köpguide för dig som ännu inte har en väggpanel. Varför en panel från en mindre känd tillverkare ofta är ett bättre köp än en smartskärm från ett stort varumärke, vilka farhågor som är befogade och vad du bör kontrollera innan du betalar.
sourceCommit: 4c4363fb17bb354237170a8254b0b35ef2cf5a01
---

**Den panel som är enklast att leva med kommer ofta från en tillverkare du aldrig har hört talas om.** Annonsen säger inte mycket, panelen säljs under flera varumärken och dokumentation saknas oftast. Men den är gjord för väggen och kör ofta en vanlig version av Android med öppen åtkomst till felsökning. Den åtkomsten behövs för att installera Panel Assistant.

Med en smartskärm från ett välkänt märke är det tvärtom. Hårdvaran är välbyggd, men programvaran är gjord för att hålla skärmen låst till tillverkaren. På vissa modeller får du åtkomst på särskilda villkor. På andra går det inte alls att köra Panel Assistant med den firmware som följer med.

<a id="two-kinds-of-panel"></a>

## Två typer av paneler

|                | Panel från en mindre känd tillverkare                                                                                                                                                                                       | Smartskärm från ett stort varumärke                                                                                                                                                                                                                                                      |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Före köpet     | Sparsamt med information. På våra [hårdvarusidor](/sv/hardware/) beskriver vi vad som finns i varje panel vi känner till och vilka [andra namn](/sv/install/supported-panels/#panelstöd-och-ägarrapporter) den säljs under. | Gott om information från både tillverkaren och recensioner.                                                                                                                                                                                                                              |
| Installation   | På de flesta panelerna på [Välj en panel](/sv/install/supported-panels/) kan Panel Assistant installeras med fabriksfirmware.                                                                                               | [Aqara Panel Hub S1 Plus](/sv/hardware/panels/aqara/panel-hub-s1-plus/), [Echo Show](/sv/hardware/panels/amazon/echo-show-5-gen2/) med Fire OS och [Lenovo ThinkSmart View](/sv/hardware/panels/lenovo/thinksmart-view/) levereras låsta och kräver att ägaren själv förbereder Android. |
| Villkor        | Inga villkor från tillverkaren när Panel Assistant väl är installerat.                                                                                                                                                      | Panel Assistant går att installera på en [Meta Portal](/sv/hardware/panels/meta/), men bara om ett Meta-konto förblir inloggat. Anslutningen för felsökning försvinner vid varje omstart.                                                                                                |
| Byggd för      | Väggen, med montering i väggdosa och på vissa modeller reläer, lysdioder, knappar och klimatsensorer.                                                                                                                       | Bordet, med tillverkarens assistent och videosamtal.                                                                                                                                                                                                                                     |
| Webbläsarmotor | Ofta föråldrad vid leverans. På många modeller [går den att uppdatera](/sv/hardware/guides/update-the-webview/).                                                                                                            | Det tillverkaren tillåter. På Portal 10" (2:a generationen) är det Chromium 138, som inte längre får säkerhetsrättningar.                                                                                                                                                                |
| Var den säljs  | Ny, från säljare på nätmarknadsplatser.                                                                                                                                                                                     | Ofta bara begagnad. Meta slutade sälja Portal 2022.                                                                                                                                                                                                                                      |

<a id="panels-that-run-on-their-own-firmware"></a>

## Paneler som fungerar med tillverkarens firmware

Panel Assistant har körts på var och en av de här panelerna med tillverkarens egen firmware. De är grupperade efter om det första steget, att aktivera felsökning, finns dokumenterat på hårdvarusidan. Stödnivåerna är desamma som på [hårdvarusidorna](/sv/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Installation med tillverkarens firmware och dokumenterade steg

| Panel                                                                                                                          | Stöd              | Kontrollera först                                                                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------ | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Sonoff NSPanel Pro 86P](/sv/hardware/panels/sonoff/nspanel-pro-86p/) och [120P](/sv/hardware/panels/sonoff/nspanel-pro-120p/) | Full              | Från och med firmwareversion 1.4 är utvecklarläget borttaget från inställningarna. [Versionstabellen](/sv/hardware/panels/sonoff/#firmware-quirks-by-version) visar vad varje version tillåter.              |
| [Tuya TPA10](/sv/hardware/panels/tuya/tpa10/)                                                                                  | Full              | Både åtkomsten till felsökning och webbläsarmotorn beror på firmwareversionen. På hårdvarusidan står vilka versioner ägare har rapporterat.                                                                  |
| [Shelly Wall Display X2i](/sv/hardware/panels/shelly/wall-display-x2i/)                                                        | Full              | Om utvecklarläget kan låsas upp [beror på firmwareversionen](/sv/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode).                                                                         |
| [Meta Portal 10" (2:a generationen)](/sv/hardware/panels/meta/portal-10-gen2/)                                                 | Preliminary       | Ett Meta-konto måste vara fortsatt inloggat och felsökning måste aktiveras på nytt efter varje omstart. Läs [Innan du köper](/sv/hardware/panels/meta/portal-10-gen2/#before-you-buy).                       |
| [Smatek S9E](/sv/hardware/panels/smatek/s9e/)                                                                                  | Community-tested  | Nätverksfelsökning på port 5555 är på vid uppstart i båda de undersökta versionerna. Kontrollera om du köper en modell för nätspänning eller PoE/DC.                                                         |
| [Electron WF2489T](/sv/hardware/panels/electron/wf2489t/), säljs även som Apolosign WF2489T och ZHICAI SMT1019                 | Community-tested  | Vanliga utvecklaralternativ i Android 14 med originalversionen V1.0A. USB-felsökning och nätverksfelsökning på port 5555 är på vid start med leverantörens V2.0. Versionerna skiljer sig åt i fråga om root. |
| [Sunworld YC-SM55P](/sv/hardware/panels/sunworld/yc-sm55p/)                                                                    | Community-tested  | USB-felsökning och nätverksfelsökning på port 5555 är på vid start i den undersökta Android 14-versionen. Annonserna erbjuder även Android 11 eller 13. Kontrollera vilken version du köper.                 |
| [Sonoff NSPanel Pro Gen2 86](/sv/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                  | Owner report only | Samma förfarande med eWeLink Developer Mode i den undersökta fasta programvaran 4.8.0–4.9.6. Ägarrapporter om fysisk hårdvara gäller fortfarande två exemplar på 4.6.0 respektive 4.7.0.                     |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Fungerar, men första steget är ännu inte dokumenterat

Fråga säljaren hur du aktiverar USB-felsökning med den firmware som panelen levereras med och kontrollera att USB-porten stöder dataöverföring.

| Panel                                                                                           | Stöd              | Kontrollera först                                                                       |
| ----------------------------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------- |
| [Electron WF1589T](/sv/hardware/panels/electron/wf1589t/)                                       | Full              | Hur du aktiverar felsökning. Alla efterföljande steg är dokumenterade.                  |
| [Electron SMT156](/sv/hardware/panels/electron/smt156/)                                         | Community-tested  | Hur du aktiverar felsökning.                                                            |
| [Portworld YC-SM10P](/sv/hardware/panels/portworld/yc-sm10p/), säljs även som Sunworld YC-SM10P | Community-tested  | Två varianter säljs under samma namn. Rapporterna gäller den med RK3566 och Android 11. |
| [Electron SMT97T](/sv/hardware/panels/electron/smt97t/)                                         | Owner report only | En rapport från en ägare.                                                               |

<a id="where-you-live"></a>

## Vad som beror på var du bor

Tre saker beror på var du bor.

- **Väggdosan.** Dosornas mått varierar från land till land. [Sonoff NSPanel Pro](/sv/hardware/panels/sonoff/) säljs som 86P och 120P, med namn efter dosorna på 86 mm respektive 120 mm. [NSPanel Pro Gen2 86](/sv/hardware/panels/sonoff/nspanel-pro-gen2-86/) är gjord för en 86 mm EU-dosa. Kontrollera att panelens baksida passar i din dosa.
- **Strömförsörjning och reläer.** Samma modell kan finnas i varianter för nätspänning, Power over Ethernet och lågspänning. [Smatek S9E](/sv/hardware/panels/smatek/s9e/) säljs för AC 100–240 V och som S9PE-NZ för PoE eller DC 9–24 V. Kontrollera reläernas märkström mot lasten du vill koppla till och från. För NSPanel Pro Gen2 86 anges 5 A per relä och 10 A totalt för resistiva laster. För andra typer av last kan den tillåtna strömmen vara lägre. Reläerna behöver nätström till panelen. På [Shelly Wall Display X2i](/sv/hardware/panels/shelly/wall-display-x2i/) fungerar de inte vid USB-drift.
- **Namnet i annonsen.** [Aqara Panel Hub S1 Plus](/sv/hardware/panels/aqara/panel-hub-s1-plus/) har ett modell-ID för Europa, USA, Australien och Korea och ett annat för Kina. [Tuya T6E](/sv/hardware/panels/tuya/t6e/) säljs också av Smatek, Zemismart, Avatto och MOES. [Välj en panel](/sv/install/supported-panels/) listar alla namn vi känner till, och varje namn leder till samma sida för den hårdvaran.

<a id="what-about-a-tablet"></a>

## Kan jag använda en surfplatta?

Vi avråder fortfarande från att sätta upp en surfplatta på väggen. Strömkabeln måste dras fram till plattan och är svår att dölja. Batteriet är inkopplat i åratal och ett litiumbatteri kan innebära en brandrisk. En gammal surfplatta kan verka billig, men den har ofta slutat få säkerhetsuppdateringar och har svårt att köra en modern instrumentpanel. En väggpanel passar i en väggdosa, får ström från väggen och har inget batteri att ladda. Det ger en prydlig, diskret installation.

<a id="the-fears-honestly"></a>

## Vilka farhågor är befogade?

De flesta skräckhistorier handlar om ett fåtal problem. Vissa finns kvar, men de flesta är redan lösta.

<a id="real-so-check-before-you-buy"></a>

### Verkliga problem att kontrollera före köpet

- **Vissa 4-tums Tuya-paneler ser ut som Android-paneler men kör Linux.** Annonser med rubriken ”4-inch Tuya Smart Control Panel” blandar Rockchip PX30-paneler med Android 8.1 (till exempel [Tuya T6E](/sv/hardware/panels/tuya/t6e/), [Smatek S6E](/sv/hardware/panels/smatek/s6e/) och Sznaner 86M, FX och F7, med 1–2 GB RAM och 8 GB eMMC) med likadana `TPP01-Z`- och Smatek `P6EL`-partier med Linux och Rockchip RK3308 (256 MB RAM, 256 MB SPI NAND, Linux 5.10). Endast PX30-paneler som kör Android 8.1 kan köra Panel Assistant. `TPP01-Z` med RK3308 och Linux kan inte köra Android-appar. Kontrollera att varianten du beställer har Android 8.1, PX30, minst 1 GB RAM och 8 GB lagringsutrymme.
- **Kassaterminaler ser rätt ut men är det sämsta valet.** En kassa- eller beställningsterminal (EPOS) kan se ut som en stilren väggpanel, men sådana terminaler hör nästan säkert till de mest låsta Android-enheter som går att köpa. Det är också på dem som Panel Assistant har minst chans att fungera.
- **Vissa paneler är låsta.** Några levereras med felsökning avstängd och saknar en inställning för att aktivera den. De är samlade under [Kräver att ägaren själv förbereder Android](/sv/install/supported-panels/) på Välj en panel. Panel Assistant går inte att installera med den firmware de levereras med. Enheter som är gjorda för andra uppgifter, som mötesrumsskärmen [Lenovo ThinkSmart View](/sv/hardware/panels/lenovo/thinksmart-view/), löper störst risk att vara låsta.
- **Firmware avgör vilken åtkomst du har.** [Vissa firmwareversioner för Sonoff NSPanel Pro](/sv/hardware/panels/sonoff/) döljer reglaget för felsökning. På Shelly Wall Display X2i [beror upplåsningen på firmwareversionen](/sv/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). På varje hårdvarusida står vilken firmware panelen kontrollerades med.
- **Tillverkaren kan ändra villkoren i efterhand.** En uppdatering kan ändra vad panelen tillåter. På NSPanel Pro-sidan finns [en genomgång av varje firmwareversion](/sv/hardware/panels/sonoff/#firmware-quirks-by-version). Meta har inte publicerat något sätt att återgå efter en uppdatering av Portal. Därför rekommenderar [hårdvarusidan](/sv/hardware/panels/meta/portal-10-gen2/#before-you-buy) att du tackar nej till nedladdningen under konfigurationen.
- **Vissa webbläsarmotorer går inte att uppdatera.** På Portal 10" (2:a generationen) kan bara Meta uppdatera motorn. Den senaste uppdateringen höjde den till Chromium 138 i november 2026. Paneler med Android 8 eller 9 stannar på Chromium 138, som inte längre får säkerhetsfixar. En nyare Android-version ger större uppdateringsutrymme.
- **Minnet sätter gränsen för små paneler.** Med 2 GB RAM finns det begränsat utrymme för en krävande instrumentpanel. [Prestandajämförelsen](/sv/hardware/#performance-comparison) visar en instegsmodell, en mellanklassmodell och en toppmodell sida vid sida.

<a id="mostly-solved"></a>

### Problem som oftast är lösta

- **”Instrumentpanelen är tom” eller ”Webbläsaren stöds inte”.** Oftast beror det på en gammal WebView i systemet. Panel Assistant kan installera en verifierad WebView på paneler som stöder det under konfigurationen. [Uppdatera systemets WebView](/sv/hardware/guides/update-the-webview/) tar upp övriga fall.
- **”Min modell finns inte på någon lista.”** Panel Assistant fungerar även på en panel som inte står med, om den uppfyller [kraven](/sv/install/supported-panels/#krav-på-panelen) på Android 8.0 eller senare på ARM och tillgång till felsökning. Profilen Generic ger stöd för instrumentpanelen, ljusstyrkan, avstängning av skärmen, ljud och standardsensorerna.
- **”Ingen dokumenterar de här panelerna.”** På [hårdvarusidorna](/sv/hardware/) står vad som finns i varje panel, var uppgifterna kommer ifrån och alla namn som panelen säljs under.
- **”Jag måste roota den.”** Installationen kräver åtkomst till Androids felsökning via USB eller nätverket. Root behövs bara för ett fåtal extrafunktioner på vissa modeller, och på varje hårdvarusida står vilka.
- **”Den behöver en fast adress på nätverket.”** Panel Assistant hittar panelen även om dess adress ändras.

<a id="check-before-you-buy"></a>

## Kontrollera före köpet

1. **Android 8.0 eller senare på ARM.** Android-versionen står oftast i annonsen. Kontrollera också att 4-tums Tuya-paneler (`T6E`, `S6E`, `86M`) har PX30, 1–2 GB RAM och 8 GB lagring så att du inte får en likadan `TPP01-Z`-panel med RK3308 och Linux.
2. **Leta upp modellen på [Välj en panel](/sv/install/supported-panels/)** under något av namnen den säljs under. Om den finns där, läs hårdvarusidan och kontrollera vilken firmware den har kontrollerats med. Om ägaren måste förbereda Android går Panel Assistant inte att installera med fabriksfirmware.
3. **Om modellen saknas i listan,** fråga säljaren om USB-felsökning eller felsökning via nätverket (ADB) kan aktiveras med den firmware som panelen levereras med. Det räcker inte att Utvecklaralternativ finns i Inställningar, eftersom tillverkaren kan begränsa den felsökningsanslutning installationsprogrammet använder.
4. **Kontrollera mått och strömförsörjning.** Kolla väggdosans storlek, om panelen drivs med nätspänning, PoE eller DC och vilken märkström reläerna har om du ska styra en last.
5. **Välj efter din instrumentpanel.** En liten kvadratisk skärm passar för några få reglage. En 10-tumsskärm med mer RAM passar för en hel instrumentpanel.
6. **Köper du en begagnad smartskärm av ett stort märke?** Läs på hårdvarusidan vilka villkor tillverkaren ställer. En Meta Portal kräver till exempel att ett Meta-konto förblir inloggat.

När panelen kommer visar [Förbered panelen](/sv/install/prepare-a-panel/) vilka två saker du behöver kontrollera innan du lägger till den.
