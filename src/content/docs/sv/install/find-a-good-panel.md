---
title: Vilken panel ska jag köpa?
description: Vad du bör kontrollera innan du köper en väggpanel och vilka paneler som kan köra Panel Assistant med tillverkarens egen firmware.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

**Leta efter en väggpanel med Android 8.0 eller senare på ARM där du kan aktivera felsökning.** Vissa smartskärmar från välkända märken är låsta.

<a id="check-before-you-buy"></a>

## Kontrollera före köpet

1. **Leta upp modellen på [Stöds min panel?](/sv/install/supported-panels/)** under något av namnen den säljs under. Läs på hårdvarusidan vilken firmware panelen kontrollerades med. En senare uppdatering kan ändra vad panelen tillåter.
   - På paneler under **Kräver att ägaren själv förbereder Android** går det inte att installera Panel Assistant med fabriksfirmware.
2. **Kontrollera att annonsen anger Android 8.0 eller senare på ARM.**
3. **Om panelen saknas i listan, fråga säljaren om felsökning.** Går det att aktivera USB-felsökning eller felsökning via nätverket (ADB) med den firmware som panelen levereras med?
   - Det räcker inte att Utvecklaralternativ finns i Inställningar. Tillverkaren kan ändå begränsa felsökningen.
4. **Kontrollera väggdosan.** Dosornas mått, till exempel 86 mm och 120 mm, varierar mellan länder. Kontrollera att panelens baksida passar i din dosa.
5. **Kontrollera strömförsörjningen.** Samma modell kan finnas i varianter för nätspänning, Power over Ethernet (PoE) och lågspänning.
6. **Kontrollera reläernas märkström om du ska koppla en last till och från.** För [NSPanel Pro Gen2 86](/sv/hardware/panels/sonoff/nspanel-pro-gen2-86/) anges 5 A per relä och 10 A totalt för resistiva laster.
   - För andra typer av last kan den tillåtna strömmen vara lägre. Reläerna kräver att panelen är ansluten till nätspänning.
7. **Välj efter din instrumentpanel.** En liten kvadratisk skärm passar för några få reglage. Med 2 GB RAM finns det begränsat utrymme för en krävande instrumentpanel.

[Förbered panelen](/sv/install/prepare-a-panel/) när den kommer.

<a id="panels-that-run-on-their-own-firmware"></a>

## Paneler som fungerar med tillverkarens firmware

Panel Assistant har körts på var och en av de här panelerna. På hårdvarusidan förklaras [stödnivåerna](/sv/hardware/#panels).

<a id="set-up-from-the-makers-firmware-with-the-steps-recorded"></a>

### Installation med tillverkarens firmware och dokumenterade steg

| Panel                                                                                                                          | Stöd                 | Kontrollera först                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Sonoff NSPanel Pro 86P](/sv/hardware/panels/sonoff/nspanel-pro-86p/) och [120P](/sv/hardware/panels/sonoff/nspanel-pro-120p/) | Fullständigt         | Prova utvecklarläget i mobilappen eWeLink. Om det saknas behöver du en dator och en USB-kabel för [de andra stegen](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access).                     |
| [Tuya TPA10](/sv/hardware/panels/tuya/tpa10/)                                                                                  | Fullständigt         | Både åtkomsten till felsökning och webbläsarmotorn beror på firmwareversionen. På hårdvarusidan står vilka versioner som har rapporterats.                                                        |
| [Shelly Wall Display X2i](/sv/hardware/panels/shelly/wall-display-x2i/)                                                        | Fullständigt         | Om utvecklarläget kan låsas upp [beror på firmwareversionen](/sv/hardware/panels/shelly/wall-display-x2i/#unlocking-developer-mode). Reläerna fungerar inte vid USB-drift.                        |
| [Meta Portal 10" (2:a generationen)](/sv/hardware/panels/meta/portal-10-gen2/)                                                 | Preliminärt          | Läs varningen om Meta Portal nedan.                                                                                                                                                               |
| [Smatek S9E](/sv/hardware/panels/smatek/s9e/)                                                                                  | Testad av användare  | Nätverksfelsökning på port 5555 är på vid uppstart i båda de undersökta versionerna. Kontrollera om du köper en modell för nätspänning eller PoE/DC.                                              |
| [Electron WF2489T](/sv/hardware/panels/electron/wf2489t/), säljs även som Apolosign WF2489T och ZHICAI SMT1019                 | Testad av användare  | Originalversionen V1.0A: Utvecklaralternativ i Android 14. USB-felsökning och nätverksfelsökning på port 5555 är på vid start med leverantörens V2.0. Versionerna skiljer sig åt i fråga om root. |
| [Sunworld YC-SM55P](/sv/hardware/panels/sunworld/yc-sm55p/)                                                                    | Testad av användare  | USB-felsökning och nätverksfelsökning på port 5555 är på vid start i den undersökta Android 14-versionen. Annonserna erbjuder även Android 11 eller 13. Kontrollera vilken version du köper.      |
| [Sonoff NSPanel Pro Gen2 86](/sv/hardware/panels/sonoff/nspanel-pro-gen2-86/)                                                  | Endast ägarrapporter | Samma steg för utvecklarläget i eWeLink gäller för de undersökta firmwareversionerna 4.8.0–4.9.6. Ägarrapporter från faktisk användning gäller två paneler med 4.6.0 respektive 4.7.0.            |

<a id="running-but-the-first-step-is-not-yet-recorded"></a>

### Fungerar, men första steget är ännu inte dokumenterat

Fråga säljaren hur du aktiverar USB-felsökning med den firmware som panelen levereras med och om USB-porten stöder dataöverföring.

| Panel                                                                                           | Stöd                 | Kontrollera först                                                          |
| ----------------------------------------------------------------------------------------------- | -------------------- | -------------------------------------------------------------------------- |
| [Electron WF1589T](/sv/hardware/panels/electron/wf1589t/)                                       | Fullständigt         | Hur du aktiverar felsökning. Alla efterföljande steg är dokumenterade.     |
| [Electron SMT156](/sv/hardware/panels/electron/smt156/)                                         | Testad av användare  | Hur du aktiverar felsökning.                                               |
| [Portworld YC-SM10P](/sv/hardware/panels/portworld/yc-sm10p/), säljs även som Sunworld YC-SM10P | Testad av användare  | Det finns två varianter. Rapporterna gäller den med RK3566 och Android 11. |
| [Electron SMT97T](/sv/hardware/panels/electron/smt97t/)                                         | Endast ägarrapporter | En rapport från en ägare.                                                  |

<a id="think-twice-about-these"></a>

## Tänk efter en extra gång

- **4-tums Tuya-paneler.** Linux-varianter som ser likadana ut kan inte köra Android-appar. Kontrollera att just den variant du beställer har Android 8.1 eller senare, PX30, minst 1 GB RAM och minst 8 GB lagringsutrymme.
  - Bland Android-modellerna finns [Tuya T6E](/sv/hardware/panels/tuya/t6e/), [Smatek S6E](/sv/hardware/panels/smatek/s6e/) och Sznaner 86M. Det är ännu inte bekräftat att Panel Assistant fungerar på någon av dem.
  - Undvik Linux-modellerna `TPP01-Z` och Smatek `P6EL` (RK3308, 256 MB RAM, 256 MB lagringsutrymme).
- **Låsta smartskärmar.** [Aqara Panel Hub S1 Plus](/sv/hardware/panels/aqara/panel-hub-s1-plus/), [Echo Show](/sv/hardware/panels/amazon/echo-show-5-gen2/) med Fire OS och [Lenovo ThinkSmart View](/sv/hardware/panels/lenovo/thinksmart-view/) kräver att ägaren själv förbereder Android.
- **En [Meta Portal](/sv/hardware/panels/meta/) kräver att ett Meta-konto förblir inloggat.** Felsökning stängs av vid varje omstart. Inställningen **Håll USB-ADB aktiverat** i panelappen kan aktivera USB-felsökning igen, men inte nätverksfelsökning.
  - Meta har inte publicerat något sätt att återgå till en tidigare version efter en uppdatering, så [tacka nej till nedladdningen under konfigurationen](/sv/hardware/panels/meta/portal-10-gen2/#enabling-adb) om du kan.
- **Kassaterminaler (EPOS).** De kan se ut som väggpaneler, men är nästan säkert låsta. Det är också på dem som Panel Assistant har minst chans att fungera.
- **Paneler med Android 8 och 9.** Webbläsarmotorn stannar på Chromium 138, som inte längre får säkerhetsfixar. Även Portal 10" (2:a generationen) använder Chromium 138, och bara Meta kan uppdatera den.
- **Surfplattor.** Vi avråder från att sätta upp en surfplatta på väggen. Ett litiumbatteri som är anslutet till laddaren i åratal kan innebära en brandrisk.

<a id="common-worries"></a>

## Vanliga farhågor

- **Tom instrumentpanel eller ”Webbläsaren stöds inte”.** Oftast beror det på en gammal WebView i systemet. Under konfigurationen kan Panel Assistant installera en verifierad WebView på paneler som stöds. På många andra modeller kan du [uppdatera den själv](/sv/hardware/guides/update-the-webview/).
- **Modellen finns inte i listan.** Panel Assistant fungerar ändå om modellen uppfyller [kraven](/sv/install/supported-panels/#what-a-panel-needs).
- **Root.** Installationen kräver inte root. Det behövs för [några få extrafunktioner](/sv/hardware/guides/root-access/) på vissa modeller.
