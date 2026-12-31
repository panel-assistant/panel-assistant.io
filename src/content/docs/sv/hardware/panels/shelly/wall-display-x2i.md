---
title: Shelly Wall Display X2i
description: Konfigurera Shelly Wall Display X2i med Panel Assistant och se vad som fungerar på den här 6,9-tumspanelen med Android 11.
vendor: Shelly
model: Wall Display X2i
soc: RK3326-S
android: '11'
screen: 6,9 tum, 1440 × 720
support: Fullt
root: 'Ingen root behövs. Installationen kräver USB-felsökning. Hur du låser upp den beror på den fasta programvaran'
webview_ships_with: 'Chromium 131.0.6778.200 i fast programvara 2.5.4'
webview_can_reach: 'Chromium 131 — endast tillverkarens WebView enligt mätningar före fast programvara 2.8.5. Ingen nyare WebView-leverantör signerad av Shelly fanns tillgänglig. Från 2.8.5 kan ägaren välja WebView. Leverantörerna har inte verifierats på denna X2i. Chromium 131 får inte längre säkerhetskorrigeringar från Chromium-projektet'
released: '2025-12 (uppskattat)'
evidence: [bench, mostly-open, firmware, documented]
sidebar:
  label: Wall Display X2i
  order: 4
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

:::danger[Behåll firmware 2.8.5 eller äldre]
**Uppgradera inte din X2i till firmware 2.8.6 eller senare ännu.** I versionerna 2.8.6 och 2.8.7 ersätter Shellys startapp, deras egen app för hemskärmen, Panel Assistant som hemskärm. Du kan inte återgå till en tidigare version från Inställningar, och X2i tillåter inte nedgraderingar.

Se [varningen om fast programvara](/sv/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="install-panel-assistant"></a>

## Installera Panel Assistant

1. [Lås upp utvecklarläget](#unlocking-developer-mode) och aktivera USB-felsökning. Om du har panelen på skrivbordet kan USB-kabeln i steg 2 ge den ström, så du behöver inte ansluta den till elnätet.
2. Anslut panelen till datorn med en kabel från **USB-A till USB-C** som kan överföra data. En USB-C till USB-C-kabel fungerar inte.
3. Kör [installationsprogrammet för USB](/sv/install/install-over-usb/) från Home Assistant. Om panelen ber dig godkänna en nyckel från datorn gör du det.
4. Anslut till Wi-Fi när installationsprogrammet öppnar Wi-Fi-inställningarna på panelen. Om inställningarna inte öppnas eller om du hoppar över det här steget använder du **Nätverksinställningar** på panelen senare.
5. Om panelen ber dig välja en hemapp följer du instruktionen på skärmen.
6. Gör de handrörelser som du uppmanas att göra under konfigurationen. De lär panelen att känna av när någon är i närheten.

Om installationsprogrammet inte hittar panelen kan du [prova en annan kabel](/sv/hardware/panels/shelly/#connecting-a-panel-to-a-computer).

Från version 1.0 ställer Panel Assistant in skärmstorlek och textstorlek. Det stänger också av den lilla Shelly-kontrollen som visas ovanpå alla appar.

För att öppna Shellys egen app visar du navigeringsfältet och låter **Startapp** under **Konfigurera** stå kvar på automatiskt val. Öppna sedan **Appstartare** och välj Shellys app om den finns i listan.

<a id="unlocking-developer-mode"></a>

## Lås upp utvecklarläget

Den här dolda upplåsningen fungerade med äldre fast programvara, däribland 2.5.4. En [ägare rapporterar att den inte längre fungerar i 2.8.4](https://github.com/RapierXbox/ShellyElevate/issues/125).

1. Öppna **Inställningar → Allmänt → Om enheten**.
2. Tryck på **värdena** till höger på de här två raderna i ordningen nedan. Håll en jämn takt eftersom skärmen återgår till hemskärmen om du inte trycker på några sekunder.

   > **Firmwareversion:**, **Hårdvarurevision:**, **Firmwareversion:**, **Firmwareversion:**, **Hårdvarurevision:**, **Firmwareversion:**, **Hårdvarurevision:**, **Hårdvarurevision:**

   ![Skärmen Om enheten på X2i. Kortet Hårdvaruinformation visar serienummer, enhets-ID, numeriskt enhets-ID och hårdvarurevision. De tre första värdena har maskerats i skärmbilden. Kortet Programvaruinformation nedanför visar firmwareversion, firmwaredatum, WebView och WebView-version. På raden Hårdvarurevision på det övre kortet och raden Firmwareversion på det nedre har värdet till höger en heldragen ram och etiketten till vänster en streckad ram. Under korten finns ett reglage för kraschrapporter och knappen Sök efter uppdatering.](../../../../../../assets/shelly-x2i-developer-mode-taps.png)

3. Om inget öppnas upprepar du samma sekvens på de två **etiketterna** med streckade ramar.
4. Aktivera USB-felsökning under **Utvecklaralternativ**, som nu finns i Inställningar.

Om upplåsningen inte fungerar ber du Shelly om instruktioner för att aktivera utvecklarläget för just din modell och version av den fasta programvaran. Vi känner inte till något sätt att aktivera ADB över nätverket utan dator, så den första installationen kräver USB.

<a id="screen-off-and-waking"></a>

## Skärmsläckning och väckning

Från Panel Assistant 1.0 kan panelappen släcka bakgrundsbelysningen helt utan root. Så här väcker du skärmen:

- **Beröring:** tryck en gång på skärmen.
- **Närmande:** vinka eller gå fram till panelen. Det kräver att du har gjort handrörelserna under konfigurationen.
- **Home Assistant:** tänd skärmen manuellt eller via en automation.

Från och med 1.1.0-rc2 använder panelen i stället Androids tidsgräns för skärmsläckning eller skärmlås om Shellys lösenordsskydd är aktiverat. Om inget av alternativen fungerar kan panelen bara sänka skärmens ljusstyrka.

När ett Shelly-lösenord var inställt väckte en simulerad tryckning inte vår panel. Vi har inte testat fysisk beröring. Home Assistant tände skärmen igen när vi hade tagit bort lösenordet.

<a id="relays"></a>

## Reläer

Från version 1.0.1 av panelappen kan Panel Assistant styra reläerna i strömsockeln utan root. Det fungerade på den X2i som vi testade. Reglagen visas i Home Assistant när panelens profil och fasta programvara stöder dem.

- **Reläerna fungerar inte när panelen drivs via USB.** De behöver nätspänning via strömsockeln.
- En uppdatering av Shellys fasta programvara kan blockera relästyrningen.
- Från och med 1.1.0-rc2 slår en tryckknapp ansluten till SW-plinten på eller av relä 1, även utan Home Assistant. Med Shelly-firmware 2.8.6 eller senare fungerar det bara när skärmen är tänd. Det går inte att stänga av den här funktionen.

<a id="what-this-panel-does-not-have"></a>

## Vad den här panelen saknar

- **Senaste appar:** den fasta programvaran saknar appväxlare.
- **Hårdvara:** ingen kamera, inga temperatur- eller luftfuktighetssensorer och inga fysiska knappar.
- **Root:** den fasta originalprogramvaran har ingen metod med officiellt stöd för att få root. Omstart från panelappen kräver root.

Skärmbilder och fjärrtryckningar kan fungera utan root via tillgänglighetstjänsten. Fjärrtryckningar beror också på dina säkerhetsinställningar.

Användarnas metod för att få root ändrar startpartitionen, och vi har ingen verifierad avbildning för att återställa den. Skriv aldrig över partitionen `security` eller `trust` med data från en annan enhet. Läs [anvisningarna för säkerhetskopiering av Shellys fasta programvara](/sv/hardware/guides/firmware-backup-and-restore/#per-panel-notes) innan du kopierar någon partition.

<a id="firmware-and-why-the-shipped-version-matters"></a>

## Fast programvara och varför leveransversionen spelar roll

Resultaten kommer från en enda X2i som levererades med 2.5.4.

| Fast programvara         | Vad vi konstaterade på den panelen                                                                                                                                                                     |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 2.5.4                    | Varken enhetsägare eller enhetsadministratör                                                                                                                                                           |
| 2.7.4                    | Shellys startapp får rollen som enhetsägare i Android och kan inte längre inaktiveras. Den begränsade inte andra appar. Panel Assistant förblev hemskärm och fortsatte att köras                       |
| 2.8.2                    | Vid en appuppdatering via Home Assistant bevarades inställningarna och hemskärmen                                                                                                                      |
| 2.8.3                    | En nyinstallation över nätverket slutfördes. Appuppdateringar via Home Assistant testades inte på den här versionen                                                                                    |
| 2.8.2 och 2.8.3          | Återställning av inställningar, ljusstyrka efter omstart och skärmsläckning (utan Shelly-lösenord) fungerade. Inställningarna för att stänga av startljudet och för ADB över nätverket återställs inte |
| 2.8.4 och 2.8.5          | Delvis testade. Se [familjesidan](/sv/hardware/panels/shelly/#current-firmware-and-compatibility)                                                                                                      |
| Säkerhetspaket för 2.8.5 | Det var det här separata nedladdningspaketet, inte den vanliga uppdateringen till 2.8.5, som fick panelen att be om godkännande av datorns nyckel på skärmen                                           |

På 2.8.2 och 2.8.3 har vi varken testat att väcka skärmen med ett finger eller gjort mätningar med närhets- och ljussensorerna.

I versionerna 2.8.0 till och med 2.8.5 av den fasta programvaran finns alternativet **Avinstallera alla uppdateringar**, som återställer Shellys app till den version som panelen levererades med. **Om panelen levererades med fast programvara äldre än 2.6.2 återställs även fabriksinställningarna.** Vi har inte verifierat att Panel Assistant finns kvar efteråt.

Spara först separata säkerhetskopior av inställningarna för Panel Assistant och Shelly. Ingen av dem är en fullständig säkerhetskopia av Android. Läs sedan [anvisningarna för återställning](/sv/hardware/panels/shelly/#returning-to-the-shipped-version).

<a id="specifications"></a>

## Specifikationer

Den fasta programvaran har kodnamnet **Jenna** och följer uppdateringsspåret **WallDisplayV2**. Panelen kan använda Shellys inbyggda AppStore.

|           |                                                                                                                                                                                                                                                                                                                       |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SoC       | RK3326-S enligt Shellys specifikation. Kretsen rapporterar RK3326-familjen, fyra Cortex-A35                                                                                                                                                                                                                           |
| Skärm     | **1440×720**, 6,9 tum, 240 dpi                                                                                                                                                                                                                                                                                        |
| Android   | 11 (API 30), arm64-v8a, `user`-version                                                                                                                                                                                                                                                                                |
| WebView   | Chromium **131.0.6778.200** vid leverans med 2.5.4, över Panel Assistants minimikrav. Före 2.8.5 fanns bara tillverkarens WebView. I fast programvara 2.8.5 blev det möjligt att välja WebView, vilket inte har verifierats på denna X2i. Chromium 131 får inte längre säkerhetskorrigeringar från Chromium-projektet |
| Sensorer  | Närhet och omgivningsljus (Sensortek STK3A5x). Ingen av sensorerna kräver behörighet                                                                                                                                                                                                                                  |
| Mikrofon  | Inbyggd. Mikrofonen fångar upp tal bra nära panelen men dåligt från andra sidan rummet                                                                                                                                                                                                                                |
| Högtalare | Inbyggd                                                                                                                                                                                                                                                                                                               |
| Relä      | Utbytbar sockel med 1 utgång som standard, sockel med 2 utgångar som tillval                                                                                                                                                                                                                                          |
| Lansering | Omkring den 22 december 2025 i Europa (uppskattning enligt [Notebookcheck](https://www.notebookcheck.net/Shelly-quietly-launches-new-Wall-Display-XL-smart-home-hub.1190942.0.html))                                                                                                                                  |

Källa: [Shelly Wall Display X2i:s kunskapsbas](https://kb.shelly.cloud/knowledge-base/shelly-wall-display-x2i).
