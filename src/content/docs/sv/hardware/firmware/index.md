---
title: Fast programvara
description: Hitta fast programvara för Sonoff, Shelly och Meta Portal efter modell och version. Se uppgifter om tillgänglighet och länkar till arkiverade kopior.
sidebar:
  label: Översikt
  order: 0
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

[Hitta fast programvara efter modell och version](/sv/hardware/firmware/builds/). Om tillverkarens länk inte längre fungerar använder du den arkiverade kopian om en sådan finns angiven. Läs [Säkerhetskopiera och återställ fast programvara](/sv/hardware/guides/firmware-backup-and-restore/) innan du ändrar den fasta programvaran på någon panel.

:::danger[Shelly Wall Display – behåll firmware 2.8.5 eller äldre]
**Uppgradera inte X2i, XL, X1i, U1 eller D1 till firmware 2.8.6 eller 2.8.7 ännu.** I båda versionerna ersätter Shellys egen startskärm den du valt varje gång Shellys startskärm körs eller startappen ändras. Du kan inte ångra någon av uppgraderingarna via Shellys inställningsmeny eftersom alternativet **Avinstallera alla uppdateringar** togs bort i version 2.8.6.

Den ursprungliga Wall Display och X2 (Gen 1, `WallDisplay`) har inte det här problemet med startskärmen. Se [firmwarevarningen för Shelly](/sv/hardware/panels/shelly/#current-firmware-and-compatibility).
:::

<a id="firmware-by-vendor"></a>

## Fast programvara per tillverkare

- **Sonoff NSPanel Pro:** [nedladdningsadresser, uppdateringsväg och steg för flashning](/sv/hardware/firmware/nspanel-pro/). Versionsindexet listar 86P och 120P separat.
- **Shelly Wall Display:** [välj och installera en version](/sv/hardware/panels/shelly/#firmware-ota-mechanism). Versionsindexet visar vilka uppdateringsfiler varje dokumenterad modell använder.
- **Meta Portal:** [versioner för varje modell](/sv/hardware/panels/meta/#firmware), med arkiverade nedladdningar från tillverkaren.
- **Smatek S9E:** [de två versioner från tillverkaren som vi har analyserat](/sv/hardware/panels/smatek/s9e/#firmware-versions). De ursprungliga nedladdningslänkarna fungerar inte längre.

Om din panel ännu inte finns med kan du [skicka oss en kopia av den fasta programvaran](/sv/hardware/firmware/submit/) för att hjälpa oss att lägga till stöd för den.

Indexet listar bara versioner som har hittats, så en version som saknas kan ändå finnas. Att en version finns med betyder inte att vi har bedömt den.

<a id="firmware-updates-and-capabilities"></a>

## Uppdateringar av fast programvara och funktioner

En uppdatering kan åtgärda en säkerhetsbrist och samtidigt blockera åtkomst som funktioner i Panel Assistant behöver. Kontrollera din exakta modell och version på [panelens sida](/sv/hardware/#panels) innan du uppdaterar. Om du skjuter upp en uppdatering går du också miste om säkerhetskorrigeringarna. Väg dem därför mot den åtkomst du skulle förlora.

Ett råd att skjuta upp en viss uppdatering är ingen rekommendation att nedgradera eller att behålla alla äldre versioner av den fasta programvaran.

Om din version inte finns med på panelens sida ska du utgå från att det är oklart både vilken åtkomst du förlorar och om säkerhetsbristen har åtgärdats. [Enbart kärnans versionsnummer](/sv/hardware/guides/root-access/#potential-routes-on-other-firmware) visar inte om en brist har åtgärdats.
