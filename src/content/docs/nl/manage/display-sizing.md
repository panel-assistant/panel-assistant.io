---
title: Weergavegrootte
description: De grootte van een Home Assistant-dashboard op een paneel afstemmen op de weergave in een desktopbrowser, met dichtheid en tekstgrootte.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Als kaarten op je paneel te groot zijn, worden afgesneden of te klein zijn, pas je de dichtheid en tekstgrootte aan.

1. Open hetzelfde dashboard in een desktopbrowser.
2. Kies in Home Assistant het paneel in de zijbalk van Panel Assistant. Open **Installeren** en vervolgens **Weergavegrootte**.
3. Pas **Logische dichtheid (dpi)** aan totdat de indeling overeenkomt. Bij een hogere dichtheid wordt alles groter, bij een lagere kleiner.
4. Pas **Tekstgrootte** aan totdat de tekst overeenkomt. Met deze instelling wijzig je de tekstgrootte in het dashboard. De dichtheid verandert de hele indeling.

Wijzigingen worden direct toegepast en blijven na een herstart behouden. Met **Resetten** zet je de dichtheid terug op de fabriekswaarde van Android en de tekstgrootte op 1.0.

<a id="if-display-sizing-is-locked"></a>

## Als Weergavegrootte is vergrendeld

De app kan deze instellingen momenteel niet wijzigen op dit paneel. Als het paneel de [ingebouwde renderer](/nl/manage/built-in-renderer/) gebruikt, pas je in plaats daarvan **Zoom (%)** aan op het tabblad **Configureren**.

Voor Weergavegrootte is doorgaans roottoegang van de fabrikant (`su`) of de [roothelper](https://github.com/panel-assistant/android/blob/main/helper/README.md) nodig. Zonder beide kan het toch werken als de firmware van het paneel dit toestaat.

<a id="recommended-values"></a>

## Aanbevolen waarden

Voor sommige ondersteunde modellen is er een aanbevolen dichtheid en voor de meeste daarvan ook een aanbevolen tekstgrootte. Als een paneel zonder `su` of de roothelper deze waarden meldt, probeert Panel Assistant ze tijdens het instellen via ADB toe te passen. Panel Assistant probeert de vorige waarden te herstellen wanneer het [de app verwijdert](/nl/manage/removal-risks/).
