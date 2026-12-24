---
title: Förbered panelen
description: Det här behöver panelen innan Panel Assistant kan installeras. En WebView-uppdatering kan avgöra om den första kontrollpanelen visas rätt.
---

Ett krav måste vara uppfyllt innan du kan lägga till panelen. Ett annat avgör om den första kontrollpanelen visas som den ska. Hur du gör beror på modell och firmware.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Aktivera utvecklaralternativ och felsökning

Installationsprogrammet kommunicerar med panelen via Androids felsökningsgränssnitt, som kan vara avstängt eller begränsat av tillverkaren. Du aktiverar det på själva panelen, i panelens inställningar. Inget behöver installeras på datorn. På de flesta paneler öppnar du **Inställningar** (Settings), sedan **Om** (About), och trycker sju gånger på **Versionsnummer** (Build number) tills panelen säger att du är utvecklare. Då visas **Utvecklaralternativ** (Developer options) i Inställningar. Vissa tillverkare har dolt alternativet eller gett det ett annat namn. På [hårdvarusidorna](/sv/hardware/) finns kända instruktioner, och obekräftade instruktioner är märkta. Under utvecklaralternativen aktiverar du **USB-felsökning** för [installation via USB](/sv/install/install-over-usb/) eller **ADB via nätverket på TCP-port 5555** för installation via nätverket. Alla paneler har inte ett reglage för ADB via nätverket. På hårdvarusidan för din modell står det om reglaget finns. Om det saknas använder du USB så snart USB-felsökning är tillgänglig. Om även åtkomst via USB är obekräftad, be leverantören om instruktioner för din modell och firmware innan du väljer installationssätt. Rootåtkomst är separat och behövs inte för att installera Panel Assistant. Androids trådlösa felsökning med parkoppling (Wireless debugging) använder en annan anslutningsmetod som inte stöds av installationsprogrammet.

Om panelen ber dig godkänna anslutningen måste någon göra det på panelens egen skärm. Det går inte att godkänna på distans. Markera **Tillåt alltid från den här datorn** och tryck sedan på **Tillåt**. Då kan Home Assistant installera och uppdatera appen på panelen.

Panelen minns godkännandet tills du återkallar det, även om du tar bort appen. Nyare Android-versioner kan också ta bort godkännandet om det inte används på sju dagar. På de flesta paneler kan du återkalla det genom att öppna **Utvecklaralternativ** och välja **Återkalla behörigheter för USB-felsökning**. Då återkallas godkännandet för alla datorer som panelen har godkänt. Om Home Assistant behöver ditt godkännande igen ber det dig om det.

Panelen behöver ingen fast adress. Panel Assistant fortsätter att hitta den om adressen ändras.

## 2. Systemets WebView är aktuell

Kontrollpanelen visas med panelens WebView, alltså systemets webbläsarmotor. Med en gammal WebView kan kontrollpanelen bli tom eller bara visas delvis.

Både installationsprogrammet för nätverket och det för USB kan begära en verifierad, kompatibel uppdatering av webbläsarmotorn på paneler som stöds. Om uppdateringen inte kan slutföras kan du fortfarande konfigurera och parkoppla panelen. Ett oavslutat försök kan fortsättas från uppdateringens lagning för panelen i Home Assistant. Välj **Försök igen**. Befintligt arbete kontrolleras innan ett nytt försök begärs. Misslyckade uppdateringar provas inte igen enligt ett schema.

Konfigurationsguiden varnar om den inbyggda webbläsarmotorn är för gammal. Du kan slutföra konfigureringen och parkopplingen även om kontrollpanelen fortfarande inte går att visa. Om panelen inte kan installera uppdateringen, följ [Uppdatera systemets WebView](/sv/hardware/guides/update-the-webview/).

## Innan du gör något som inte går att ångra

Panel Assistant ändrar inte panelens firmware och skaffar inte rootåtkomst. På vissa paneler kan du göra det för hand, men alla ändringar går inte att återställa. Om du tänker göra det, läs [Säkerhetskopiera och återställ firmware](/sv/hardware/guides/firmware-backup-and-restore/) först. I [Uppdateringar och återställning](/sv/manage/updates-and-recovery/) står vad som kan säkerhetskopieras och vad som inte kan det.
