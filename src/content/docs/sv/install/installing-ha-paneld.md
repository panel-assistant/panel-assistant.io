---
title: Lägg till en panel
description: Lägg till en panel från Home Assistant via nätverket eller en USB-kabel.
---

Du lägger till panelen i Home Assistant utan att använda kommandoraden. Det finns två sätt, och med båda visas panelen sedan som en enhet.

Börja med att följa guiden [Förbered panelen](/sv/install/prepare-a-panel/) oavsett vilket sätt du väljer.

På en ny Sonoff NSPanel Pro öppnar du den inbyggda eWeLink-appen på panelen minst en gång innan du startar något av installationsprogrammen.

## Via nätverket

Det här sättet passar en panel som redan finns på nätverket. Gå till **Inställningar**, **Enheter och tjänster**, lägg till **Panel Assistant** och ange panelens adress. Integrationen undersöker vad som finns på panelen. Vid behov ber den dig godkänna felsökning på panelens egen skärm. Den ber dig sedan att bekräfta installationen, installerar panelappen och startar den. Först därefter skapar den enheten. Om appen redan körs på panelen tar integrationen över den befintliga installationen, vilket går snabbare.

## Via USB

Det här sättet passar en panel som fortfarande ligger i kartongen eller en panel där tillverkarens programvara gör det svårt att komma åt den över nätverket. Anslut panelen till din bärbara dator och installera från webbläsaren via USB-kabeln. Webbläsaren förblir ansluten till Home Assistant, som tillhandahåller den verifierade versionen. Panelen behöver inte ha nätverks-ADB aktiverat. Starta från **Inställningar**, **Enheter och tjänster**, **Lägg till integration**, **Panel Assistant**, **Installera via USB på den här datorn**. Du behöver en Chromium-baserad webbläsare. Se [Installera via USB](/sv/install/install-over-usb/).

Båda installationsprogrammen kan också begära en verifierad och kompatibel uppdatering av webbläsarmotorn på paneler som stöds. Även om uppdateringen inte kan slutföras går det att konfigurera och parkoppla panelen. Se [Förbered panelen](/sv/install/prepare-a-panel/) för återställning.

## Vad installationsprogrammet skyddar

Båda installationssätten kontrollerar panelen innan något ändras. Vid nätverksinstallation tas en befintlig app över utan att installeras om. USB-installationen skriver inte över en annan befintlig installation. Om exakt det valda bygget redan är installerat slutförs konfigurationen av det bygget. USB-installationsprogrammet kan använda sparade uppgifter för att fortsätta installationen för samma panel och version om kontrollerna lyckas. Läs [Uppdateringar och återställning](/sv/manage/updates-and-recovery/) om säkerhetskopiering före en appuppdatering.

## Vad installationen ändrar

### På panelen

Panel Assistant gör de här ändringarna bara under en installation eller uppdatering som du startar, eller när du bekräftar ärendet under Lagningar som slutför den. Home Assistants regelbundna kontroller, en återanslutning eller en omstart gör inte om ändringarna, förutom när en installation som du har startat slutförs. En inställning som du återställer på panelen förblir därför som du lämnade den fram till nästa uppdatering. Tillgänglighetstjänsten och nätverksfelsökning på rootade paneler är undantag och beskrivs nedan.

- **Startskärm.** Appen blir panelens startskärm. Det ställs in på nytt vid varje installation eller uppdatering.
- **Behörigheter.** Kamera och mikrofon där panelen har dem, aviseringar på Android 13 eller senare samt rätt att ändra systeminställningar, visas ovanpå andra appar, installera egna uppdateringar och ändra säkra inställningar. Behörigheter som du har stängt av förblir avstängda.
- **Nätverksfelsökning.** Panel Assistant uppdaterar appen via nätverksfelsökning (ADB på port 5555). Vid en ny installation via USB försöker installationsprogrammet aktivera nätverksfelsökning. Om den förblir aktiverad efter omstart beror på panelens firmware och hur den aktiverades. Från och med version 1.0.5 av panelappen behåller en rootad panel den inställning för nätverksfelsökning som dess firmware använder. Om du slår på inställningen **Keep ADB off** (Håll ADB avstängt) på panelen (av som standard) stängs porten när panelen ansluter till Home Assistant och hålls stängd, eftersom Panel Assistant fungerar via appens egen anslutning.
- **Enhetsadministratör.** Efter konfigurationen kan Panel Assistant ge panelappen tillåtelse att låsa skärmen. Appen behöver bara den behörigheten om panelen kan använda Androids skärmlås för att stänga av skärmen, även om det bara är en reservlösning.
- **Tillgänglighetstjänst.** Tjänsten aktiveras och slås på igen varje gång appen startar. Appen använder tjänsten för att:
  - skicka tryck på fysiska knappar till Home Assistant
  - visa Tillbaka och Senaste appar på paneler utan navigeringsknappar
  - ta skärmbilder (från Android 11) och simulera tryck från panelens sida på paneler utan rootåtkomst
  - välja sig själv när Android frågar vilken app som ska vara startskärm
  - trycka på Installera när Android ber om bekräftelse på en uppdatering av appen
  - stänga Metas begäran om att visas ovanpå andra appar vid start och ange enhetsnamnet på en Meta Portal
- **Webbläsarmotor.** På paneler som behöver det kan en installation eller uppdatering uppdatera Androids WebView, motorn som ritar kontrollpanelen, enligt beskrivningen ovan.
- **Visnings- och textstorlek.** Ställs in en gång på modeller som behöver det.
- **Meta Portal.** Metas skärmsläckare stängs av. Metas kontrollcenter slutar visa sitt svepfält ovanpå andra appar, och Androids paketverifierare stängs av så att appen kan uppdatera sig själv. Det sista är en ändring av säkerheten: Portal slutar kontrollera att nya appar är signerade av Meta innan de installeras.
- **Shelly Wall Display.** Shellys startapp slutar visa sitt hörnöverlägg ovanpå andra appar.

Två åtgärder körs automatiskt. När en rootad panel har startat om startar Home Assistant appens root-hjälpprogram igen om det har stannat. Hjälpprogrammet sköter nätverksfelsökningen. Varje gång en Shelly Wall Display återansluter kontrollerar Home Assistant panelen via nätverksfelsökning. Om Shellys firmware har stoppat appen trycker Home Assistant en gång på hemknappen för att ta tillbaka appen.

Vid första start stänger appen också av ljudet för ringsignaler och aviseringar så att startljudet tystnar. Den ställer in Androids tidsgräns för skärmen på det längsta värdet så att panelens firmware inte tonar ned skärmen. Båda åtgärderna kan stängas av i appens inställningar.

Om du vill ångra installationen väljer du **Ta bort från den här panelen** i Panel Assistants alternativ för panelen. Det återställer startskärmen, visnings- och textstorleken samt de tillverkarinställningar som ändrades. Nätverksfelsökningen och den uppdaterade webbläsarmotorn lämnas som de är.

### På ditt nätverk och på internet

- **Enheter som annonserar nätverksfelsökning.** En Android-enhet som annonserar nätverksfelsökning visas som en panel som du kan installera appen på.
- **Paneler som andra appar känner till.** Sökningen efter paneler som Fully Kiosk, Shelly, ESPHome eller Companion-appen redan känner till körs bara när du öppnar Lägg till panel. Den kontrollerar snabbt portarna för nätverksfelsökning och panelappen.
  - I Panel Assistant 1.1 kan du också slå på _Sök efter dem när Home Assistant har startat_ (i sidofältet under **Alla paneler**, **Inställningar**, _Paneler som andra appar känner till_; av som standard). Panel Assistant gör då samma kontroll en gång i bakgrunden:
    - tidigast 15 minuter efter att Home Assistant har startat och först när den inte längre är upptagen. Om den är upptagen i ytterligare en timme hoppas kontrollen över tills Home Assistant startar nästa gång
    - fyra enheter åt gången och högst sju sekunder per enhet
    - adresser som du redan har lagt till kontaktas aldrig
    - varje panel som hittas visas under Upptäckta, och sökningen avbryts om Home Assistant stoppas eller du stänger av inställningen
- **På internet.** USB-installationssidan laddas från install.panel-assistant.io. Var sjätte timme letar Home Assistant efter nya versioner av panelappen på panel-assistant.io, eller på GitHub om versionslistan inte går att nå. WebView-uppdateringar hämtas från panel-assistant.io.

## Efter installationen

Panelen visas som en enhet med en statussensor och diagnostik. Den visas också på sidan Panel Assistant i sidofältet. Slutför sedan konfigurationen i panelens egen konfigurationsguide, där du namnger panelen och väljer kontrollpanel. Tills konfigurationen är klar visar panelens skärm en QR-kod och knappen **Konfigurera**, så du kan också slutföra från en telefon eller direkt på panelen. Om du vill byta kontrollpanel senare öppnar du panelens enhetssida i Home Assistant och väljer **Besök**. Om du öppnar panelens adress direkt använder du den HTTP-port som panelen anger. Standardporten är 8888.

Fortsätt med [Anslut en panel](/sv/home-assistant/connect-a-panel/).
