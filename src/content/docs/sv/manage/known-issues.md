---
title: Kända problem
description: Kända begränsningar i Panel Assistant och den tillhörande panelappen, och vad du kan göra åt dem.
---

Här finns kända begränsningar och vad du kan göra åt dem. Rapportera andra problem i [ärendehanteraren](https://github.com/panel-assistant/ha-integration/issues). Ange panelmodell och vad du såg.

<a id="voice-starts-on-where-the-device-profile-declares-a-microphone"></a>

## Röst är aktiverat från början när enhetsprofilen anger en mikrofon

Röst är aktiverat som standard om panelens enhetsprofil anger en mikrofon och du inte redan har stängt av funktionen. Om du inte vill att panelen ska lyssna efter ett väckningsord stänger du av **Röstassistent** under **Röst** på panelens sida **Konfigurera**.

<a id="a-screen-lock-pin-may-be-needed-after-a-full-screen-off"></a>

## När skärmen varit helt avstängd kan skärmlåsets PIN-kod behövas

På paneler som släcker skärmen via Androids tidsgräns för skärmen eller via enhetsadministration kan du behöva ange en PIN-kod som du har ställt in för skärmlåset när skärmen väcks. Ta bort PIN-koden om du vill att panelen ska visa kontrollpanelen direkt när skärmen väcks.

<a id="two-entities-are-gone"></a>

## Två entiteter har tagits bort

Den separata bildentiteten för stillbilder från kameran har tagits bort. Använd panelens kameraentitet. På en panel med högtalare har den separata nummerentiteten för volym tagits bort. Använd mediaspelarens volym med `media_player.volume_set`. Om automationer eller skript fortfarande använder nummerentiteten för volym visas en lagning under **Lagningar** i Home Assistant. Den anger vilka automationer och skript det gäller. Det finns ingen motsvarande lagning för den borttagna bildentiteten, så kontrollera själv vad som använder den.

<a id="restoring-a-backup-onto-a-panel-without-root-can-skip-settings"></a>

## Vid återställning till en panel utan rootåtkomst kan inställningar hoppas över

En säkerhetskopia av inställningarna från en rootad panel kan innehålla inställningar som en panel utan rootåtkomst inte kan tillämpa. Återställningen listar de otillgängliga inställningar som hoppas över och tillämpar de inställningar som stöds. Kontrollera om några inställningar har hoppats över eller om något steg har misslyckats.
