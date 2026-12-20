---
title: Uppdateringar och återställning
description: Så håller du appen på panelen uppdaterad och ser vad som går att återställa om något går fel.
---

## Uppdatera en panel

**Från Home Assistant.** Varje panel har en uppdateringsentitet. När en nyare version publiceras visas den i entiteten. Du startar installationen med ett knapptryck, och Panel Assistant installerar uppdateringen och kontrollerar att panelen fungerar igen. Använd den här vägen för uppdateringar. I [versionsinformationen](/sv/release-notes/) ser du vad som ändrats i varje version.

En uppdatering startar först när Panel Assistant eller du själv uttryckligen begär den. Panelappen installerar inga schemalagda uppdateringar. Installera uppdateringar av panelappen via Home Assistant. Fliken **Install** på panelen har inte längre något separat versionsval för appen.

En uppdatering av panelappen som startas i Home Assistant kan också installera en verifierad, kompatibel system-WebView på paneler som stöds. Om steget för webbläsarmotorn inte blir klart använder du **Try again** i uppdateringens lagning. Åtgärden kontrollerar först vad som redan är gjort innan ett nytt försök begärs. Inget nytt försök schemaläggs. På andra paneler behöver du fortfarande använda Play Butik, tillverkarens firmware eller den manuella metoden i guiden om att [uppdatera systemets WebView](/sv/hardware/guides/update-the-webview/).

Från version 1.0.5 låter panelappen nätverks-ADB vara som panelens firmware har konfigurerat det, på rootade paneler som stöds. Panelens ägare kan slå på **Keep ADB off** i panelens egna inställningar för att hålla det avstängt. Panel Assistant hanterar panelen via appens autentiserade anslutning i båda fallen. Appuppdateringar och underhållsåtgärder som stöds använder den anslutningen och panelens installationsprogram med förhöjda rättigheter. Den lokala återställningstjänsten kan öppna nätverks-ADB igen om appanslutningen inte längre förnyas eller om det behövs för återställning.

### Paneler som behöver ADB

När du installerar en uppdatering från Home Assistant använder Panel Assistant automatiskt ADB för paneler som inte kan installera uppdateringen själva. Om panelen godtar anslutningen utan att någon behöver trycka på skärmen omfattar ditt ursprungliga godkännande av installationen av Panel Assistant också att en ADB-nyckel skapas och sparas för kommande uppdateringar. Om panelen kräver godkännande på sin skärm visar Home Assistant en lagning som anger vilken panel det gäller och startar auktoriseringen. Följ anvisningarna i lagningen för att godkänna frågan på den panelen.

<a id="a-panel-that-cannot-be-updated"></a>

### En panel som inte går att uppdatera

Vissa paneler kan bara uppdateras via ADB eftersom de inte kan installera en app själva. För de panelerna är ADB den enda uppdateringsvägen. Om ADB slutar fungera fortsätter panelen att fungera som vanligt utan att byta version. Home Assistant visar då en lagning som anger vilken panel det gäller.

Oftast beror det på en ändring på panelen snarare än i Home Assistant. En uppdatering av tillverkarens firmware, en fabriksåterställning eller ett alternativ som återställer tillverkarens medföljande programvara kan stänga av Androids utvecklaralternativ igen. Då stängs också ADB av. Du får ingen varning när det händer, eftersom panelen själv inte ser något fel.

På de flesta paneler återställs möjligheten att uppdatera när du slår på utvecklaralternativ och USB-felsökning igen. Följ samma steg som när du först förberedde panelen. Se [Förbered panelen](/sv/install/prepare-a-panel/#1-developer-options-and-debugging-are-on). Hur du hittar inställningarna beror på panelen. Hos vissa tillverkare måste du trycka flera gånger i en viss ordning på en skärm med information om enheten.

Om lagningen fortfarande visas eller om panelen själv stänger av nätverksfelsökningen ansluter du panelen till datorn med en USB-kabel. Det kan till exempel hända på en Meta Portal efter en omstart eller på en Shelly Wall Display efter en återställning. Starta USB-installationsprogrammet från Home Assistant enligt anvisningarna i [Installera via USB](/sv/install/install-over-usb/#it-starts-inside-home-assistant). Du behöver inte ta bort något först. Om appen redan finns på panelen installerar programmet ingenting. Om panelen frågar markerar du **Always allow from this computer** och trycker på **Allow**. Installationsprogrammet slår då på nätverksfelsökningen igen och meddelar att Panel Assistant kan nå panelen igen. Därefter erbjuder Home Assistant en uppdatering för panelen. Uppdateringen bevarar panelens inställningar och historik.

Om Home Assistant även visar **Allow updates on …** för panelen går den att nå, men den har ännu inte godkänt den här Home Assistant-instansen. Öppna lagningen eller gå till **Inställningar**, **Enheter och tjänster**, **Panel Assistant**, välj **Konfigurera** för panelen och därefter **Allow updates**. Tryck sedan på **Allow** på panelen när frågan visas.

## Det en uppdatering skyddar

Panel Assistant kontrollerar panelen innan något ändras. Innan panelappen uppdateras från Home Assistant verifierar Panel Assistant en säkerhetskopia av panelens inställningar. I Panel Assistant 1.0.3 sparas upp till fem säkerhetskopior per panel. I Panel Assistant 1.1 sparas säkerhetskopior efter ålder, och dessutom behålls upp till fem av de senaste ögonblicksbilderna som tagits före uppdateringar för varje panel.

Gör en egen säkerhetskopia före en ändring som du känner dig osäker på. Öppna **Installera** (**Install**) i panelens webbgränssnitt, välj **Hämta säkerhetskopian** (**Download backup**) och spara den hämtade filen. Med en lösenfras skapas en krypterad `.hpb`-fil. Om du uttryckligen väljer en okrypterad säkerhetskopia får du en `.zip`-fil.

I Panel Assistant 1.1 aktiveras **REST API** på panelen om en återställning inte slutförs. Då kan du fortfarande nå panelen via nätverket medan du kontrollerar resultatet och försöker igen. Det gäller om återställningen misslyckas eller om bara en del av säkerhetskopian återställs. Om återställningen avbryts aktiverar panelappen inställningen nästa gång appen startar. Du kan stänga av den igen på panelens inställningssida under **Konfigurera** → **System** → **REST API**. En slutförd återställning behåller den aktuella inställningen för REST API. Om panelen inte kan spara ändringen visas det i resultatet av återställningen och panelappen försöker igen nästa gång appen startar.

## Återställning

Om kontrollpanelen inte läses in efter en uppdatering ligger orsaken oftast i systemets WebView eller i själva kontrollpanelen. Panelen har ett eget [start- och återställningsförlopp](/sv/manage/built-in-renderer/#startup-and-recovery) för den situationen. I [Felsökning](/sv/manage/troubleshooting/) beskrivs de vanligaste orsakerna.

Om en väggpanel utan knappar har fastnat på en svart skärm, i en låst startapp eller i en omstartsslinga, börja med [Få igång en panel som har fastnat](/sv/hardware/guides/rescue-a-stuck-panel/). Där finns säkerhetskontroller, återställning utan att radera data och tillverkarens återställningsmetod för varje panel.

Återställning av systemet under appnivån är en annan sak. Panel Assistant ändrar aldrig panelens firmware. På vissa rootade paneler går det att manuellt säkerhetskopiera och återställa firmwarepartitionerna. Se [Säkerhetskopiera och återställ firmware](/sv/hardware/guides/firmware-backup-and-restore/).

:::danger
Återställning av firmware är experimentell och har inte testats på en enhet som inte längre fungerar. Arbete med panelens partitioner kan göra den obrukbar. Läs hela guiden innan du börjar.
:::
