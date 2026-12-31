---
title: Lägg till en panel
description: Lägg till en panel från Home Assistant via nätverket eller en USB-kabel.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Ska du byta ut en trasig panel? Läs [Byt ut en trasig panel](/sv/manage/replace-a-panel/) först.

Börja med att [förbereda panelen](/sv/install/prepare-a-panel/). På en ny Sonoff NSPanel Pro öppnar du också den inbyggda eWeLink-appen på panelen minst en gång.

Om panelen fortfarande ligger i kartongen eller om tillverkarens programvara gör det svårt att komma åt den via nätverket kan du [installera via USB](/sv/install/install-over-usb/).

<a id="over-the-network"></a>

## Via nätverket

1. Gå till **Inställningar**, **Enheter och tjänster** i Home Assistant och lägg till **Panel Assistant**.
2. Ange panelens adress. Du hittar den i routerns lista över anslutna enheter.
3. Om panelen ber dig tillåta felsökning markerar du **Tillåt alltid från den här datorn** och trycker på **Tillåt**.
4. Bekräfta installationen i Home Assistant.
5. Slutför konfigurationsguiden på panelens skärm eller skanna QR-koden för att slutföra guiden från en telefon. Du namnger panelen och väljer vilken kontrollpanel den ska visa.

Home Assistant lägger sedan till panelen som en enhet.

Om Panel Assistant säger att panelen fortfarande kör den gamla appen ska du [byta ut den först](/sv/home-assistant/repairs/#old-app-needs-090). Om installationen avbryts innan den är klar, se [Felsökning](/sv/manage/troubleshooting/#a-network-install-stopped-partway).

Fortsätt med att [ansluta panelen](/sv/home-assistant/connect-a-panel/) för att använda dess hårdvara i Home Assistant.

<a id="what-setup-changes"></a>

## Vad installationen ändrar

<a id="on-the-panel"></a>

### På panelen

Panel Assistant gör bara ändringar vid en installation eller uppdatering eller när du bekräftar en reparation för att slutföra installationen eller uppdateringen. Från och med version 1.1 kan uppdateringar ske [automatiskt](/sv/manage/updates-and-recovery/#automatic-updates).

Om du ändrar tillbaka en inställning behålls den till nästa uppdatering. Tillgänglighetstjänsten och nätverksfelsökning på rootade paneler är undantag och beskrivs nedan.

- **Startskärm.** Vid varje installation eller uppdatering blir appen panelens startskärm, om du inte har valt en annan app för kontrollpanelen.
- **Behörigheter.** Behörigheter som du har stängt av förblir avstängda. Appen får:
  - tillgång till kamera och mikrofon om panelen har dem. [Kameraströmmen](/sv/reference/security/#what-the-panel-opens) är avstängd som standard
  - behörighet att visa aviseringar på Android 13 eller senare
  - rätt att ändra systeminställningar, visas ovanpå andra appar, installera egna uppdateringar och ändra säkra inställningar
- **Röstassistent.** På många paneler med mikrofon är röstassistenten aktiverad från början och lyssnar efter ett väckningsord. Stäng av den genom att slå av [**Röstassistent**](/sv/manage/voice-assistant/#turn-it-on) på kortet **Röst** på panelens sida **Konfigurera**.
- **Nätverksfelsökning.** Panel Assistant uppdaterar appen via ADB på port 5555. Vid en ny installation via USB försöker installationsprogrammet aktivera nätverksfelsökning. På vissa paneler stängs den av vid omstart.
  - Från och med version 1.0.5 av panelappen behåller en rootad panel den inställning för nätverksfelsökning som dess firmware använder.
  - På rootade paneler som stöds kan du slå på **Håll ADB avstängt** i panelens egna inställningar. Då hålls porten stängd medan panelen är ansluten till Home Assistant. Panel Assistant använder då appens egen anslutning.
- **Enhetsadministratör.** På paneler där Androids skärmlås kan stänga av skärmen kan appen få behörighet att låsa den.
- **Tillgänglighetstjänst.** Appen aktiverar tjänsten varje gång den startar och vanligtvis inom några sekunder om du stänger av den. Appen använder tjänsten för att:
  - skicka tryck på fysiska knappar till Home Assistant
  - visa Tillbaka och Senaste appar på paneler utan navigeringsknappar
  - ta skärmbilder (på Android 11 eller senare) och simulera tryck från panelens sida på paneler utan rootåtkomst
  - välja sig själv när Android frågar vilken app som ska vara startskärm
  - trycka på Installera när Android ber om bekräftelse på en uppdatering av själva appen
  - stänga Metas begäran om att visas ovanpå andra appar vid start och ange enhetsnamnet på en Meta Portal
- **Webbläsarmotor.** På paneler som stöds och behöver det kan Androids WebView, som visar din kontrollpanel, uppdateras. Om det misslyckas kan du [ändå slutföra konfigurationen](/sv/install/prepare-a-panel/#2-the-system-webview-is-current).
- **Visnings- och textstorlek.** Ställs in en gång på modeller som behöver det.
- **Tidsgräns för skärmen.** Ställs in på det längsta värdet vid första start. För att förhindra det stänger du av **Förhindra nedtoning vid inaktivitet** i appens inställningar.
- **Startljud.** På en rootad panel stängs ljudet för ringsignaler och aviseringar av vid första start. För att förhindra det stänger du av **Tysta startljudet**.
- **Meta Portal.**
  - Metas skärmsläckare stängs av.
  - Metas kontrollcenter slutar visa fältet för att svepa uppåt ovanpå andra appar.
  - Panel Assistant försöker stänga av Androids paketverifierare så att appen kan uppdatera sig själv. Om det lyckas slutar Portal kontrollera att nya appar är signerade av Meta innan de installeras.
- **Shelly Wall Display.** Shellys startapp slutar visa sitt hörnöverlägg ovanpå andra appar.

Home Assistant utför också åtgärder på egen hand:

- När en rootad panel har startat om startar Home Assistant appens root-hjälpprogram igen om det har stannat.
- Om Shellys firmware stoppar appen på en Wall Display X2i öppnar Home Assistant den igen genom att trycka på hemknappen via nätverksfelsökning.

Läs [Innan du tar bort ha-paneld](/sv/manage/removal-risks/) innan du ångrar installationen. När du tar bort appen raderas även dess inställningar. På vissa paneler går det sedan inte längre att komma åt Androids inställningar.

Öppna sedan panelens meny **Konfigurera** i Home Assistant och välj **Ta bort från den här panelen**. Panel Assistant försöker återställa startskärmen, visnings- och textstorleken samt de tillverkarinställningar som ändrades.

Nätverksfelsökningen stängs inte av när du tar bort appen. Från och med 1.1.0-rc2 tas då även en uppdatering av webbläsarmotorn bort om den installerades med panelappen 1.1.0-rc2 eller senare. Andra uppdateringar finns kvar.

<a id="on-your-network-and-online"></a>

### På ditt nätverk och på internet

- **Enheter som annonserar sin närvaro.** Alla Android-enheter som annonserar nätverksfelsökning visas som paneler du kan lägga till. Detsamma gäller alla Shelly Wall Display som annonserar sin närvaro.
- **Paneler som andra appar känner till.** När du öppnar Lägg till panel söker Panel Assistant efter paneler som Fully Kiosk, Shelly, ESPHome eller Companion-appen känner till. Panel Assistant gör en kort kontroll av deras portar för nätverksfelsökning och panelappen.
- **Bakgrundskontroll.** Från och med version 1.1 körs kontrollen också tidigast 15 minuter efter att Home Assistant har startat, såvida inte Home Assistant fortfarande är upptaget. Paneler som hittas visas under Upptäckta.
  - Öppna **Alla paneler**, **Inställningar** i sidofältet för att stänga av kontrollen. Under _Paneler som andra appar känner till_ stänger du av _Sök efter dem när Home Assistant har startat_.
- **På internet.**
  - USB-installationssidan laddas från install.panel-assistant.io.
  - Var sjätte timme letar Home Assistant efter nya versioner av panelappen på panel-assistant.io, eller på GitHub om det misslyckas.
  - WebView-uppdateringar hämtas från panel-assistant.io.
