---
title: Kendte problemer
description: Kendte begrænsninger i Panel Assistant og den tilhørende panelapp, og hvad du kan gøre ved hver af dem.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Meld andre problemer i [systemet til fejlmeldinger](https://github.com/panel-assistant/ha-integration/issues), og angiv panelmodellen og det, du oplevede.

<a id="voice-can-start-switched-on"></a>

## Stemme kan være slået til fra start

Hvis panelet ikke skal lytte efter et aktiveringsord, skal du åbne panelets [side **Konfigurér**](/da/manage/voice-assistant/#turn-it-on) og slå **Stemmeassistent** fra under **Stemme**. Stemme er slået til fra start, hvis Panel Assistant allerede ved, at panelet har en mikrofon, medmindre du allerede har slået funktionen fra.

<a id="the-panel-may-ask-for-its-pin-when-it-wakes"></a>

## Panelet kan bede om sin PIN-kode, når det vågner

Fjern PIN-koden til skærmlåsen, hvis panelet skal vise sit betjeningspanel med det samme, når det vågner. Nogle paneler kan låse, når skærmen slukker.

<a id="a-panel-without-root-can-skip-restored-settings"></a>

## Et panel uden root kan springe indstillinger over ved gendannelse

Kontrollér resultatet af gendannelsen for oversprungne indstillinger eller fejl. En sikkerhedskopi fra et rootet panel kan indeholde indstillinger, som et [panel uden root](/da/hardware/guides/root-access/#routes-by-panel) ikke kan anvende. Gendannelsen viser, hvilke indstillinger den springer over, og anvender de understøttede indstillinger.
