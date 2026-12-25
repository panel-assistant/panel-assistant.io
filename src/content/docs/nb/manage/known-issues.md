---
title: Kjente problemer
description: Kjente begrensninger i Panel Assistant og panelappen, og hva du kan gjøre med hver av dem.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Meld andre problemer i [feilsporeren](https://github.com/panel-assistant/ha-integration/issues), og ta med panelmodellen og det du observerte.

<a id="voice-can-start-switched-on"></a>

## Stemme kan være på fra start

Hvis du ikke vil at panelet skal lytte etter et aktiveringsord, åpner du [siden **Konfigurer**](/nb/manage/voice-assistant/#turn-it-on) for panelet og slår av **Taleassistent** under **Stemme**. Stemme er på fra start hvis Panel Assistant allerede vet at panelet har en mikrofon, med mindre du allerede har slått av funksjonen.

<a id="the-panel-may-ask-for-its-pin-when-it-wakes"></a>

## Panelet kan be om PIN-koden når det våkner

Fjern PIN-koden for skjermlåsen hvis panelet skal vise dashbordet med én gang det våkner. Noen paneler kan låse seg når skjermen slås av.

<a id="a-panel-without-root-can-skip-restored-settings"></a>

## Et panel uten root kan hoppe over innstillinger ved gjenoppretting

Sjekk resultatet av gjenopprettingen for å se om innstillinger ble hoppet over eller om det oppsto feil. En sikkerhetskopi fra et rootet panel kan inneholde innstillinger som et [panel uten root](/nb/hardware/guides/root-access/#routes-by-panel) ikke kan ta i bruk. Under gjenopprettingen vises en liste over innstillingene som hoppes over, og innstillingene som støttes, tas i bruk.
