---
title: Uppdateringar och återställning
description: Så håller du appen på panelen uppdaterad och ser vad som går att återställa om något går fel.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="updating-a-panel"></a>

## Uppdatera en panel

1. [Skapa en säkerhetskopia](#make-a-backup) först så att du är säker på att du har en.
2. Öppna **Inställningar → System → Uppdateringar** i Home Assistant och leta upp panelens uppdateringsentitet.
3. Om en nyare version erbjuds installerar du den. Panel Assistant bekräftar att panelen fungerar igen.

På paneler som stöds kan uppdateringen också installera en kompatibel version av systemets WebView, som visar din kontrollpanel. Om det steget inte slutförs väljer du **Försök igen** i [reparationen](/sv/home-assistant/repairs/) för panelens uppdatering. För andra paneler, se [Uppdatera systemets WebView](/sv/hardware/guides/update-the-webview/).

<a id="automatic-updates"></a>

### Automatiska uppdateringar

Panel Assistant 1.0 uppdaterar bara en panel när du begär det. I Panel Assistant 1.1 öppnar du **Alla paneler → Inställningar** och letar upp **Uppdatera paneler automatiskt** under **System**.

- **På:** när du uppdaterar Panel Assistant installeras även motsvarande version av panelappen på alla paneler, en i taget. En avstängd panel får uppdateringen när den slås på igen.
- **Av:** uppdateringar startar bara när du begär det.

Inställningen är på som standard vid nya installationer och av om du hade paneler före version 1.1.

<a id="panels-that-need-adb"></a>

### Paneler som behöver ADB

Vissa paneler kan inte installera appuppdateringar själva. Panel Assistant uppdaterar dem via ADB, Androids anslutning för felsökning.

Om en panel kräver godkännande visar Home Assistant en reparation som anger vilken panel det gäller. Följ anvisningarna i reparationen och godkänn begäran på den panelen.

Du kan [återkalla godkännandet](/sv/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) senare.

<a id="a-panel-that-cannot-be-updated"></a>

### En panel som inte går att uppdatera

Om ADB slutar fungera på en panel som behöver det fortsätter panelen att köra sin nuvarande version. När Home Assistant upptäcker problemet visas en reparation som anger vilken panel det gäller. I Panel Assistant 1.1 sker det för en ansluten panel oftast efter att en uppdatering har misslyckats.

En uppdatering av tillverkarens firmware, en fabriksåterställning eller ett alternativ från tillverkaren som återställer den medföljande programvaran kan stänga av ADB. På de flesta paneler fungerar uppdateringarna igen om du återaktiverar utvecklaralternativ och USB-felsökning. Se [Förbered en panel](/sv/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Använd en USB-kabel om reparationen fortfarande visas eller om panelen själv stänger av nätverksfelsökningen. Det kan till exempel hända på en Meta Portal efter en omstart eller på en Shelly Wall Display efter en återställning.

På en Sonoff NSPanel Pro 120P kan en USB-anslutning radera panelens appar och inställningar, så [prova via nätverket först](/sv/hardware/panels/sonoff/nspanel-pro-120p/#turn-on-debugging).

1. Om panelen är fast ansluten till elnätet ska du slå av säkringen innan du tar ner panelen från väggen. Låt säkringen vara avstängd medan panelen är ansluten till en dator.
2. Anslut panelen till datorn via USB.
3. Starta USB-installationsprogrammet från Home Assistant enligt anvisningarna i [Installera via USB](/sv/install/install-over-usb/#it-starts-inside-home-assistant). Du behöver inte ta bort appen först.
4. Om panelen frågar markerar du **Tillåt alltid från den här datorn** och trycker på **Tillåt**. Vänta tills installationsprogrammet meddelar att Panel Assistant kan nå panelen igen.
5. Installera panelens uppdatering från Home Assistant. Panelens inställningar och historik bevaras.

Om Home Assistant även visar **Tillåt uppdateringar på …** har panelen ännu inte godkänt den här Home Assistant-instansen:

1. Öppna reparationen. Eller gå till **Inställningar**, **Enheter och tjänster**, **Panel Assistant**, välj **Konfigurera** för panelen och därefter **Tillåt uppdateringar**.
2. När panelen frågar markerar du **Tillåt alltid från den här datorn** och trycker på **Tillåt**.

<a id="what-an-update-protects"></a>

## Vad en uppdatering skyddar

Innan panelappen uppdateras från Home Assistant försöker Panel Assistant skapa och kontrollera en säkerhetskopia av panelens inställningar. Om säkerhetskopieringen misslyckas:

- **Panel Assistant 1.0** stoppar uppdateringen.
- **Panel Assistant 1.1** stoppar uppdateringen om panelen förblir upptagen. I de flesta andra fall fortsätter uppdateringen utan en ny säkerhetskopia och aviseringen **Säkerhetskopieringen före uppdateringen misslyckades** visas.

Se [vad säkerhetskopiorna innehåller och hur du återställer en](/sv/manage/install-safety/#backed-up-before-app-updates).

<a id="make-a-backup"></a>

### Skapa en säkerhetskopia

Gör det här före varje ändring som du känner dig osäker på.

1. Välj panelen i sidofältet i Panel Assistant och öppna **Installera**.
2. Under **Säkerhetskopiering och återställning** väljer du **Hämta säkerhetskopian**. Ange en lösenfras för en krypterad `.hpb`-fil eller välj en okrypterad `.zip`-fil. Spara den hämtade filen.

Om du vill använda en säkerhetskopia på en annan panel, se [Byt ut en trasig panel](/sv/manage/replace-a-panel/).

<a id="if-a-restore-does-not-complete"></a>

### Om en återställning inte slutförs

I Panel Assistant 1.1 aktiveras inställningen **REST API** på panelen om en återställning misslyckas, bara slutförs delvis eller avbryts. Då kan du fortfarande nå panelen via nätverket för att försöka igen.

Efter ett avbrott aktiveras inställningen nästa gång appen startar. Om panelen inte kan spara ändringen visas det i resultatet av återställningen. Appen försöker då igen nästa gång den startar.

Om du vill stänga av inställningen öppnar du **Konfigurera** på panelen eller på panelens sida i sidofältet i Panel Assistant. Du hittar **REST API** under **System** i de avancerade inställningarna. Du kan inte ändra inställningen från en sida som du har öppnat på panelens adress på en annan enhet.

<a id="recovery"></a>

## Återställning

- **Kontrollpanelen läses inte in efter en uppdatering:** se [Felsökning](/sv/manage/troubleshooting/).
- **Svart skärm, låst startapp eller omstartsslinga på en väggpanel utan knappar:** se [Få igång en panel som har fastnat](/sv/hardware/guides/rescue-a-stuck-panel/).
- **Firmware:** Panel Assistant rör aldrig panelens firmware. På vissa rootade paneler kan du [säkerhetskopiera och återställa firmware](/sv/hardware/guides/firmware-backup-and-restore/) manuellt.

:::danger
Återställning av firmware är experimentell och har inte testats på en enhet som inte längre fungerar. Arbete med panelens partitioner kan göra den obrukbar. Läs hela guiden innan du börjar.
:::
