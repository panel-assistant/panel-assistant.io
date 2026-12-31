---
title: Meta Portal 10" (2:a generationen)
description: Hårdvarufakta och köpråd för Meta Portal 10 tum (2:a generationen), modell WD50JM. Det är en smart skärm med Qualcomm QCS605 och Android 10. Mätningarna gjordes på ett fysiskt exemplar som körde Panel Assistant utan rootåtkomst.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
vendor: Meta
model: Portal 10" (2:a generationen), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 tum, 1280 × 800
support: Preliminärt
root: Ingen rootåtkomst. Metas ADB-reglage räcker för konfigurationen.
webview_ships_with: 'Meta WebView, Chromium 131.0.6778.39 med firmware 3051355900018050'
webview_can_reach: 'Chromium 138. Endast Meta kan uppdatera WebView. I november 2026 uppdaterade Meta sin WebView till version 16.0.1. Inga andra WebView-leverantörer godtas. Huvudversionen får inte längre säkerhetsfixar från Chromium.'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (2:a generationen)
  order: 1
---

Portal 10" (2:a generationen), modell **WD50JM**, fungerar som panel för Home Assistant utan rootåtkomst. Logga in med Facebook och [aktivera ADB](#enabling-adb) så att datorn kan installera appen. [Installera sedan via USB](#installing-panel-assistant).

Stöd för Portal kräver version 1.0 eller senare av panelappen.

:::caution
**Låt Meta-kontot vara inloggat och inaktivera inte Metas konfigurationsapp (`com.facebook.alohaapps.devicesetup`).** Utan dem försvann både ADB-reglaget och Metas funktion för fabriksåterställning från skärmen på testexemplaret. Bara [återställningen med volymknapparna](#recovery-factory-reset) fick igång enheten igen, och den raderar allt.
:::

<a id="enabling-adb"></a>

## Aktivera ADB

Du behöver en dator med Chrome, Edge eller en annan Chromium-baserad webbläsare och en USB-C-kabel för dataöverföring.

1. Logga in med Facebook under Metas konfiguration. Tacka nej till att hämta firmware om det går. Meta har inte publicerat några anvisningar för att återgå till en tidigare version.
2. Öppna **Inställningar › Felsökning** på Portal.
3. Tryck en gång på **ADB aktiverat**. Ange PIN-koden för det Meta-konto du loggade in med när du får frågan.
4. Anslut Portal till datorn via USB-C.
5. Första gången trycker du på **Tillåt** på Portal. Om du använder USB-installationsprogrammet visas meddelandet när du har tryckt på **Hitta min panel**.

**Alternativet ADB aktiverat ser likadant ut oavsett om ADB är på eller av. Varje tryck växlar läget.** Kontrollera läget genom att starta [USB-installationsprogrammet](/sv/install/install-over-usb/) och trycka på **Hitta min panel**. Om Portal saknas i listan trycker du en gång till på **ADB aktiverat** och kontrollerar igen.

Om panelappen redan är installerad gör du så här i stället för steg 2 och 3. Tryck på **Startskärm** i appens navigering, öppna **Utvecklaralternativ** och aktivera **USB-felsökning**.

Det finns inget verifierat sätt att aktivera nätverksfelsökning (ADB via ditt nätverk) utan dator.

<a id="installing-panel-assistant"></a>

## Installera Panel Assistant

1. Starta [USB-installationsprogrammet](/sv/install/install-over-usb/) från Home Assistant.
2. När skärmen för konfiguration av kontrollpanelen visas på Portal [lägger du till panelen](/sv/install/installing-ha-paneld/) i Panel Assistant.

Installationsprogrammet gör panelappen till hemskärm och ger den åtkomst till mikrofonen och kameran. Det stänger också av Metas skärmsläckare och fältet som visas vid svep uppåt.

Det försöker även stänga av Androids paketverifiering. Om det lyckas slutar Portal kontrollera att nya appar har signerats av Meta.

Om kontrollpanelen har fel storlek ändrar du **Zoom (%)** i inställningarna för den [inbyggda visningen](/sv/manage/built-in-renderer/).

<a id="before-you-buy"></a>

## Innan du köper

- **Du behöver ett Facebook-konto.** Det går bra att skapa ett nytt konto för panelen. Inloggning med WhatsApp fungerade inte för oss.
- **Kontot måste förbli inloggat.** Utan ett inloggat konto hittade vi inget sätt att slå på ADB igen.
- **ADB förblir inte på.** Enligt rapporter stängs ADB av vid varje omstart, och nätverksfelsökningen försvann varje gång vi startade om enheten. Vanliga [uppdateringar](#updates) kräver varken ADB eller nätverksfelsökning.
- **Meta håller på att avveckla Portal.** Metas tjänster och eventuellt även inloggningsmetoder kan sluta fungera.

Om du vill att USB-felsökning ska aktiveras igen efter varje omstart slår du på **Håll USB-ADB aktiverat**. Alternativet finns på panelens sida **Konfigurera**, under de avancerade inställningarna för **System**.

<a id="what-works"></a>

## Det här fungerar

Vi testade ett exemplar av Portal från detaljhandeln utan rootåtkomst, med firmware `QKQ1.210213.001.3051355900018050` (säkerhetsuppdatering 2020-08-05). Enheten har sedan dess uppdaterats till firmware `3051392000021050`, och appen fungerar fortfarande på den.

- **Kontrollpanel:** visas utan hack.
- **Kamera:** avstängd som standard. Aktivera den på kortet **Kamera** under Konfigurera.
- **Röst:** mikrofonerna, väckningsordet och upplästa svar fungerar med [röstassistenten](/sv/manage/voice-assistant/).
- **Omgivningsljus:** ljusstyrka och färg.
- **Avstängd skärm:** bakgrundsbelysningen släcks helt.
- **Väckning:** dubbeltryck på skärmen. Rörelse i närheten väcker den också.

<a id="current-limitations"></a>

## Aktuella begränsningar

- **Låt automatisk skärmvila vara avstängd enligt standardinställningen.** Skärmen kan släckas medan du är framför den och sedan väckas igen, gång på gång.
- **Det första upplästa svaret kanske inte hörs.** Medievolymen kan från början stå på noll. Justera den med panelens entitet **Mediespelare** i Home Assistant.
- **Metas inställningsapp döljer Androids inställningsapp.** Öppna Androids inställningar genom att trycka på **Startskärm** i panelappens navigering och sedan på **Inställningar**.
- **I versioner av panelappen före 1.1.0-rc2 går det inte att stänga av appens kameraindikator på skärmen.**

<a id="updates"></a>

## Uppdateringar

Starta uppdateringen från Home Assistant. Om Androids installationsfråga ligger kvar på Portal-skärmen trycker du på **Installera**. Från och med version 1.0 fungerar uppdateringar efter en omstart utan rootåtkomst eller nätverksfelsökning.

Om panelappen saknar behörighet att installera uppdateringar visar Home Assistant ett meddelande under Reparationer när Portal har startat om. Från och med 1.1.0-rc2 visas ett meddelande under Reparationer även när Androids paketverifierare nekar en uppdatering. Gör så här i båda fallen:

1. Aktivera [ADB](#enabling-adb) och anslut Portal till datorn via USB.
2. Starta USB-installationsprogrammet från Home Assistant enligt anvisningarna i [En panel som inte kan uppdateras](/sv/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Det slår på nätverksfelsökningen igen så att uppdateringen kan genomföras.
3. Starta uppdateringen igen och kontrollera sedan att Portal fortfarande öppnar kontrollpanelen som hemskärm.

<a id="privacy"></a>

## Integritet

Portal kör fortfarande Metas programvara. Vi gjorde ingen fullständig granskning.

- **Metas kameraanalys körs utan att den gröna indikatorn lyser.** Metas rörelse- och närvarodetektering övervakar rummet hela tiden via en separat, reducerad kameraström.
- **Den gröna indikatorn lyser alltid när panelappen använder kameran.** Appen kan inte öppna Metas kameraström.
- **Metas appar kontaktar Meta.** De laddade upp cirka 3 MB på cirka 25 minuter efter en fabriksåterställning. Vi såg ingen videouppladdning, men testet var för kort för att utesluta det.
- **Meta loggar aktivitet,** bland annat hur integritetsreglaget används och när kameraindikatorn lyser.
- **Integritetsreglaget fungerar för panelappen.** När kameran är täckt får appen inga bilder. I läget med mikrofonerna avstängda hörde röstassistenten ingenting.
- **Från och med version 1.0 rapporterar appen att mikrofonen är avstängd i det läget.** Vi har inte kontrollerat detta i Home Assistant.
- **Panelappens kameraström är tillgänglig i ditt lokala nätverk så länge kameran är på.** Den innehåller ljud från rummet om mikrofonåtkomst är tillåten.

<a id="recovery-factory-reset"></a>

## Återställning till fabriksinställningar

Återställningen raderar allt, även panelappen och dess inställningar. Den fungerar utan Metas appar, fungerande skärm eller ADB. Du måste logga in hos Meta för att konfigurera enheten på nytt, så återställ inte en Portal som fungerar.

1. Koppla bort strömmen och **dra ur eventuell USB-kabel till en dator**.
2. Håll ned **båda volymknapparna** och anslut strömmen igen. Håll knapparna nedtryckta tills Portal visar att den raderar innehållet.
3. Gå igenom Metas konfiguration på nytt, [aktivera ADB](#enabling-adb) och [installera Panel Assistant](#installing-panel-assistant).

Om Portal visas som en Qualcomm USB-enhet på en dator har återställningen inte startat. Ingenting har ändrats. Börja om från steg 1.

<a id="specifications"></a>

## Specifikationer

Säljs även som Meta Portal, Facebook Portal, Portal (2:a generationen) och Portal 10". Android rapporterar `Portal` som modell och `omni` som enhet.

|            |                                                                                                |
| ---------- | ---------------------------------------------------------------------------------------------- |
| SoC        | Qualcomm **QCS605**, 8 kärnor                                                                  |
| RAM        | Cirka **3 GB**                                                                                 |
| Lagring    | 6,7 GB för appar och data, cirka 3,9 GB ledigt efter konfiguration. Ingen plats för minneskort |
| Skärm      | **1280×800** liggande, 10,1 tum                                                                |
| Android    | 10 (API 29), arm64-v8a                                                                         |
| Sensorer   | Accelerometer och lutning, omgivningsljus inklusive färg. **Ingen närhetssensor**              |
| Kamera     | **13 MP**. Appar får tillgång till 1280×720                                                    |
| Ljud       | Två mikrofoner, en högtalare                                                                   |
| Integritet | Skjutreglage med tre lägen: allt på, kamera täckt, kamera täckt och mikrofoner av              |
| Knappar    | Endast volymknappar. Ingen strömknapp                                                          |
| Trådlöst   | Wi-Fi och Bluetooth med Bluetooth Low Energy                                                   |
| Root       | Ingen rootåtkomst. Inget känt sätt att låsa upp starthanteraren                                |

## Firmware

I [firmwarekatalogen](/sv/hardware/firmware/builds/meta-portal-10-gen2/) finns byggen och nedladdningar. Starthanteraren är låst, så du kan inte skriva en firmwareavbildning till enheten. Läs om användargemenskapens undersökning av denna firmware under [CVE-2026-43499](/sv/hardware/panels/meta/#cve-2026-43499-and-community-provisioning). Panel Assistant har inte testat detta.
