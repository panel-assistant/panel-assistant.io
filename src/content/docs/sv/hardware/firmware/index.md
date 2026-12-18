---
title: Fast programvara
description: Bläddra bland indexerade versioner av fast programvara för Sonoff, Shelly och Meta Portal efter modell och version, med registrerad tillgänglighet och arkivlänkar.
sidebar:
  label: Översikt
  order: 0
sourceCommit: d065bdd77558dea8c6c28cb09dddd98e83118cf7
---

Tillverkare av väggpaneler publicerar nästan ingen information om sin fasta programvara. Nedladdningsadresser listas inte offentligt, ändras utan förvarning och försvinner när en nyare version släpps. Versionsanteckningar saknas ofta. Indexet över fast programvara registrerar det som har hittats, så att en känd version fortfarande kan hittas, verifieras och, om den har arkiverats, hämtas efter att tillverkaren har tagit bort den.

Vill du bidra till stöd för en panel som ännu inte stöds kan du följa [guiden för att skicka in en firmwaredump](/sv/hardware/firmware/submit/) för att samla in en ADB-dump utan att skriva till panelen och dela den med personliga identifierare borttagna enligt guiden.

<a id="what-the-index-records"></a>

## Vad indexet registrerar

Indexet registrerar modell, version, nedladdningsadress och storlek för varje fil med fast programvara, samt tillgänglighetskontroller och Wayback-kopior där sådana har registrerats. [Bläddra bland alla indexerade versioner efter modell och version](/sv/hardware/firmware/builds/). [Källdatafilerna](https://github.com/panel-assistant/panel-assistant.io/tree/main/tools/firmware-index) kombinerar katalogdata från Sonoff och Shelly med manuellt kontrollerade paketmetadata för Meta Portal. Den dagliga URL-övervakningen ger tillgänglighetshistorik för Sonoff och Shelly.

:::note
Indexet listar bara versioner som har hittats. Att en post saknas avgör inte om tillverkaren har släppt den versionen.
:::

<a id="firmware-by-vendor"></a>

## Fast programvara per tillverkare

:::danger[Shelly Wall Display – behåll firmware 2.8.5 eller äldre]
**Uppgradera inte moderna Shelly Wall Display-modeller (X2i, XL, X1i, U1 eller D1) till firmware 2.8.6 eller 2.8.7 förrän kompatibiliteten har verifierats.** På WallDisplayV2-modeller tar firmware 2.8.6 bort kontrollen som gjorde det möjligt att undanta enskilda modeller från enhetsägarens låsning av startappen och lägger till en bevakare för `ACTION_PREFERRED_ACTIVITY_CHANGED` som ovillkorligen återställer Shellys Stargate som beständig föredragen HOME-app varje gång Stargates huvudaktivitet körs eller HOME-appen ändras (Gen 1 `WallDisplay` kompilerar en verkningslös `DeviceAdminBridge`-stubb och utelämnar `ShellyDeviceAdminReceiver` och `PreferredActivityReceiver`, så den tillämpar inte denna HOME-låsning). Firmware 2.8.6 tar också bort **Uninstall all updates**. Firmware 2.8.7 behåller samma låsning. Se [firmwarevarningen för Shelly Wall Display](/sv/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

- [Sonoff NSPanel Pro](/sv/hardware/firmware/nspanel-pro/): URL-mönstret för CoolKit CDN, hur en adress verifieras, uppdateringsvägen och den flashningsprocedur som har verifierats på hårdvaran. Dess [86P- och 120P-versioner](/sv/hardware/firmware/builds/) listas separat.
- Shelly Wall Display: OTA-spåren, uppdateringsadresserna och filformatet beskrivs på [sidan för Shelly Wall Display-familjen](/sv/hardware/panels/shelly/#firmware-ota-mechanism). [Versionsindexet](/sv/hardware/firmware/builds/) kopplar gemensamma OTA-spår till varje dokumenterad modell.
- [Meta Portal](/sv/hardware/panels/meta/): [versionsindexet](/sv/hardware/firmware/builds/) listar manuellt kontrollerade paketmetadata och länkar till arkiverade nedladdningar från tillverkaren.
- Smatek S9E: de två analyserade originalavbildningarna och skillnaderna mellan dem finns på sidan [Smatek S9E](/sv/hardware/panels/smatek/s9e/#firmware-versions).

Läs [Säkerhetskopiera och återställ fast programvara](/sv/hardware/guides/firmware-backup-and-restore/) innan du ändrar den fasta programvaran på någon panel.

<a id="firmware-updates-and-capabilities"></a>

## Uppdateringar och funktioner

Panel Assistants bedömningar av nya panelfamiljer och tillverkarnas nya versioner av fast programvara tar hänsyn både till säkerhetskorrigeringar och användbar åtkomst för ägaren, däribland möjliga [vägar via CVE-2026-43499](/sv/hardware/guides/root-access/#potential-routes-on-other-firmware). Att en nedladdning är indexerad är inget bevis för att versionen har bedömts.

När en uppdatering har verifierats stänga åtkomst som ger användbara funktioner i Panel Assistant, bör modellens vägledning ange exakt vilka versioner som fungerar respektive påverkas, vilken funktion som går förlorad, säkerhetskonsekvensen av att behålla den äldre versionen och vilken återställningsväg som finns. Då kan det vara motiverat att rekommendera att just den uppdateringen skjuts upp, om funktionens nytta väger upp säkerhetsavvägningen för den aktuella installationen. Detta är ingen rekommendation att behålla all sårbar fast programvara eller att nedgradera en panel.

Kontrollera din exakta modell och version mot den vägledningen innan du bestämmer dig. En korrigering i Linux uppströms bevisar inte att tillverkaren har levererat den; ett oförändrat versionsnummer för kärnan bevisar inte att den saknas. Utan verifierade belägg för den specifika versionen ska både bevarade funktioner och sårbarhetsstatus betraktas som okända.
