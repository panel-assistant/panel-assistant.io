---
title: Kendte problemer
description: Kendte begrænsninger i Panel Assistant og den tilhørende panelapp, og hvad du kan gøre ved hver af dem.
---

Her finder du de kendte begrænsninger, og hvad du kan gøre ved dem. Meld andre problemer i [systemet til fejlmeldinger](https://github.com/panel-assistant/ha-integration/issues), og angiv panelmodellen og det, du oplevede.

<a id="voice-starts-on-where-the-device-profile-declares-a-microphone"></a>

## Stemme er slået til fra start, når enhedsprofilen angiver en mikrofon

Stemme er som standard slået til, når panelets enhedsprofil angiver en mikrofon, medmindre du allerede har slået funktionen fra. Hvis panelet ikke skal lytte efter et aktiveringsord, skal du slå **Stemmeassistent** fra under **Stemme** på panelets side **Konfigurér**.

<a id="a-screen-lock-pin-may-be-needed-after-a-full-screen-off"></a>

## Du skal muligvis indtaste skærmlåsens PIN-kode, når skærmen har været helt slukket

På paneler, der slukker skærmen via Androids skærmtimeout eller enhedsadministration, skal du muligvis indtaste den indstillede PIN-kode til skærmlåsen, når skærmen vågner. Fjern PIN-koden, hvis panelet skal vise sit betjeningspanel med det samme, når det vågner.

<a id="two-entities-are-gone"></a>

## To entiteter er fjernet

Den særskilte billedentitet til øjebliksbilleder fra kameraet er fjernet. Brug panelets kameraentitet. På paneler med en højttaler er den særskilte talentitet til lydstyrke fjernet. Brug medieafspillerens lydstyrke med `media_player.volume_set`. Hvis automatiseringer eller scripts stadig bruger talentiteten til lydstyrke, viser en reparation, hvilke det drejer sig om. Der findes ingen tilsvarende reparation for den fjernede billedentitet, så undersøg selv, hvor den bruges.

<a id="restoring-a-backup-onto-a-panel-without-root-can-skip-settings"></a>

## Gendannelse på et panel uden root kan springe indstillinger over

En sikkerhedskopi fra et rootet panel kan indeholde indstillinger, som et panel uden root ikke kan anvende. Gendannelsen viser, hvilke utilgængelige indstillinger den springer over, og anvender de understøttede indstillinger. Kontrollér resultatet for oversprungne indstillinger eller fejl.
