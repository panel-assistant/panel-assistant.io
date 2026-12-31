---
title: Förbered panelen
description: Aktivera felsökning innan du lägger till en panel och kontrollera att panelens WebView kan visa din kontrollpanel.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Läs först [hårdvarusidan](/sv/hardware/) för din panel. Hur du gör beror på modell och firmware.

<a id="1-developer-options-and-debugging-are-on"></a>

## 1. Aktivera utvecklaralternativ och felsökning

1. På de flesta paneler öppnar du **Inställningar** och sedan **Om**. Tryck sju gånger på **Versionsnummer** tills panelen säger att du är utvecklare.
2. Öppna **Utvecklaralternativ** i Inställningar.
3. För att installera med kabel ([installation via USB](/sv/install/install-over-usb/)) aktiverar du **USB-felsökning**. För att installera via nätverket aktiverar du **ADB via nätverket på TCP-port 5555**.
4. Om panelen ber dig godkänna anslutningen på sin egen skärm markerar du **Tillåt alltid från den här datorn** och trycker sedan på **Tillåt**. Då kan Home Assistant installera och uppdatera appen på panelen.

Vissa tillverkare döljer de här inställningarna eller ger dem andra namn. Med vissa firmwareversioner på Sonoff NSPanel Pro behöver du först använda [mobilappen eWeLink eller en dator med adb](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access).

På hårdvarusidan för din modell står det om panelen har ett reglage för ADB via nätverket. Om åtkomst via nätverket saknas använder du USB. Om det står på sidan att även USB-åtkomst är obekräftad ska du be leverantören om instruktioner innan du installerar.

På en Sonoff NSPanel Pro 120P kan installation via USB radera panelens appar och inställningar, så [prova först via nätverket](/sv/hardware/panels/sonoff/#gaining-adb-and-root-access).

Androids trådlösa felsökning med parkoppling använder en annan anslutningsmetod som inte stöds av det här installationsprogrammet.

Du behöver varken rootåtkomst eller en fast adress för att installera. Panel Assistant fortsätter att hitta panelen om adressen ändras.

<a id="withdraw-the-approval"></a>

### Återkalla godkännandet

Panelen minns godkännandet även om du tar bort appen. Nyare Android-versioner kan ta bort godkännandet om det inte används på sju dagar. Om Home Assistant behöver ditt godkännande igen får du en ny förfrågan.

På de flesta paneler kan du återkalla godkännandet genom att öppna **Utvecklaralternativ** och välja **Återkalla behörigheter för USB-felsökning**. Då återkallas godkännandet för alla datorer.

<a id="2-the-system-webview-is-current"></a>

## 2. Systemets WebView är aktuell

Systemets WebView visar din kontrollpanel. Med en gammal WebView kan kontrollpanelen bli tom eller bara visas delvis. Konfigurationsguiden varnar om WebView är för gammal.

Både installationsprogrammet för nätverket och det för USB kan begära en verifierad, kompatibel uppdatering på paneler som stöds. Om uppdateringen inte slutförs kan du ändå slutföra guiden på panelen. Home Assistant väntar då tills panelen kan visa din kontrollpanel. För att försöka igen öppnar du reparationen för panelens uppdatering under **Inställningar**, **System**, **Reparationer** i Home Assistant och väljer **Försök igen**.

Om uppdateringen inte går att installera följer du anvisningarna i [Uppdatera systemets WebView](/sv/hardware/guides/update-the-webview/).

<a id="before-you-root-or-reflash-a-panel"></a>

## Innan du skaffar rootåtkomst eller flashar om en panel

Panel Assistant skaffar inte rootåtkomst och flashar inte om paneler. Om du gör det för hand går vissa ändringar inte att ångra. Läs först om hur du [säkerhetskopierar och återställer firmware](/sv/hardware/guides/firmware-backup-and-restore/) och [vad som kan säkerhetskopieras](/sv/manage/updates-and-recovery/).
