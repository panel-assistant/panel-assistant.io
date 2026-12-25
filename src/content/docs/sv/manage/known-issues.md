---
title: Kända problem
description: Kända begränsningar i Panel Assistant och den tillhörande panelappen, och vad du kan göra åt dem.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Rapportera andra problem i [ärendehanteraren](https://github.com/panel-assistant/ha-integration/issues). Ange panelmodell och vad du såg.

<a id="voice-can-start-switched-on"></a>

## Röstassistenten kan vara aktiverad från början

Om du inte vill att panelen ska lyssna efter ett väckningsord öppnar du panelens [sida **Konfigurera**](/sv/manage/voice-assistant/#turn-it-on) och stänger av **Röstassistent** under **Röst**. Röstassistenten är aktiverad från början om Panel Assistant redan vet att panelen har en mikrofon och du inte redan har stängt av funktionen.

<a id="the-panel-may-ask-for-its-pin-when-it-wakes"></a>

## Panelen kan be om PIN-koden när den väcks

Ta bort skärmlåsets PIN-kod om du vill att panelen ska visa kontrollpanelen direkt när den väcks. Vissa paneler kan låsas när skärmen släcks.

<a id="a-panel-without-root-can-skip-restored-settings"></a>

## En panel utan rootåtkomst kan hoppa över inställningar vid återställning

Kontrollera i resultatet av återställningen om några inställningar har hoppats över eller om något har misslyckats. En säkerhetskopia från en rootad panel kan innehålla inställningar som en [panel utan rootåtkomst](/sv/hardware/guides/root-access/#routes-by-panel) inte kan tillämpa. Återställningen listar de inställningar som hoppas över och tillämpar de som stöds.
