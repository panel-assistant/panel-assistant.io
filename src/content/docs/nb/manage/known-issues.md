---
title: Kjente problemer
description: Kjente begrensninger i Panel Assistant og den tilhørende panelappen, og hva du kan gjøre med hver av dem.
---

Her finner du kjente begrensninger og hva du kan gjøre med dem. Meld andre problemer i [feilsporeren](https://github.com/panel-assistant/ha-integration/issues), og ta med panelmodellen og det du observerte.

<a id="voice-starts-on-where-the-device-profile-declares-a-microphone"></a>

## Stemme er på fra start når enhetsprofilen angir en mikrofon

Stemme er på som standard når panelets enhetsprofil angir en mikrofon, med mindre du allerede har slått av funksjonen. Hvis du ikke vil at panelet skal lytte etter et aktiveringsord, slår du av **Taleassistent** under **Stemme** på siden **Konfigurer** på panelet.

<a id="a-screen-lock-pin-may-be-needed-after-a-full-screen-off"></a>

## Du kan trenge skjermlåsens PIN-kode når skjermen har vært helt av

På paneler som slår av skjermen via Androids tidsavbrudd eller enhetsadministrasjon, kan du bli bedt om PIN-koden for skjermlåsen når skjermen våkner, hvis du har satt en slik kode. Fjern PIN-koden hvis panelet skal vise dashbordet med én gang skjermen våkner.

<a id="two-entities-are-gone"></a>

## To entiteter er fjernet

Den separate bildeentiteten for øyeblikksbilder fra kameraet er fjernet. Bruk panelets kameraentitet. På paneler med høyttaler er den separate tallentiteten for lydstyrke fjernet. Bruk mediespillerens lydstyrke med `media_player.volume_set`. Hvis automasjoner eller skript fortsatt bruker tallentiteten for lydstyrke, viser en reparasjon hvilke det gjelder. Det finnes ingen tilsvarende reparasjon for den fjernede bildeentiteten, så undersøk selv hvor den brukes.

<a id="restoring-a-backup-onto-a-panel-without-root-can-skip-settings"></a>

## Gjenoppretting på et panel uten root kan hoppe over innstillinger

En sikkerhetskopi fra et rootet panel kan inneholde innstillinger som et panel uten root ikke kan ta i bruk. Under gjenopprettingen vises de innstillingene som ikke er tilgjengelige, og som derfor hoppes over. Innstillingene som støttes, tas i bruk. Sjekk resultatet for å se om innstillinger ble hoppet over eller om det oppsto feil.
