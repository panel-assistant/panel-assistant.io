---
title: Adaptiv närhetsavkänning och väckning med en handrörelse
description: Ställ in panelens närhetssensor, väck skärmen med en handrörelse och välj när skärmen ska släckas.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

För att väcka skärmen med en handrörelse öppnar du **Konfigurera** i [panelens webbgränssnitt](/sv/home-assistant/custom-integration/). Öppna **Beteende** och slå på **Väck med en handrörelse**. Funktionen är av som standard.

Funktionen kräver en fungerande närhetssensor som panelen har lärt sig att tolka. Om webbgränssnittet inte visar att sensorn är redo kör du konfigurationsguiden.

Vissa paneler vaknar när en hand närmar sig. På andra behöver du vinka två gånger. Sensorprofilen eller konfigurationsguiden avgör vilket som gäller.

<a id="guided-setup"></a>

## Konfigurationsguide

1. Öppna **Konfigurera** och sedan **Närvaro och väckning**.
2. Välj **Ställ in närhetssensorn på panelen** om alternativet finns.
3. Följ anvisningarna på panelens egen skärm.
4. Granska resultatet och spara det på panelen.

![Steg 3 av 7 i panelens guide för närhetssensorn. Guiden ber dig att gå mot panelen som vanligt medan den räknar ned.](/screenshots/proximity-setup-screen-480.gif)

Guiden är valfri när **Närvaro** är inställd på **Automatisk** och sensorn rapporterar avstånd. En sensor som bara rapporterar nära eller långt bort behöver konfigureras med guiden om sensorprofilen saknar standardvärden.

**Återställ profilens standardvärden** ersätter din sparade kalibrering med sensorprofilens standardvärden, där sådana finns.

<a id="screen-sleep"></a>

## Skärmvila

Leta upp kortet **Automatisk skärmvila** under **Konfigurera**. När **Automatisk skärmvila** är på stänger panelen av skärmen när ingen är i närheten. **Närvaro** avgör hur panelen upptäcker det:

- **Automatisk** lär sig att tolka en avståndssensor utifrån dina beröringar. För andra sensorer används profilens standardvärden eller konfigurationsguiden.
- **Home Assistant-enhet** använder närvaroenheter i panelens område.
- **Manuell** använder mätvärdena från konfigurationsguiden.
- **Hybrid** utgår från de mätvärdena och fortsätter att lära sig.

När panelen använder en närvarosensor väntar den minst 10 minuter efter att den senast registrerade närvaro eller en beröring. Den kan lära sig att vänta längre, upp till en timme.

Om Närvaro är inställd på **Av**, eller om **Home Assistant-enhet** saknar en användbar enhet, släcks skärmen efter den tid som anges i **Fördröjning utan beröring**. Standard är 30 sekunder utan beröring.

<a id="room-lights"></a>

### Belysning i rummet

**Belysning i rummet räknas som närvaro** kräver Panel Assistant 1.1 och panelappen 1.1. Inställningen är av som standard. Den fungerar i alla lägen för Närvaro, men bara när Automatisk skärmvila är på.

Funktionen tar hänsyn till lamporna i panelens område eller de lampor du väljer. När en av lamporna tänds vaknar skärmen. Så länge någon lampa är tänd räknas det som att någon är där.

När alla lampor är släckta och ingen närvaro registreras släcks skärmen så snart väntetiden ovan har gått ut.

<a id="home-assistant-entities"></a>

## Entiteter i Home Assistant

En panel med en fungerande närhetssensor som den har lärt sig att tolka lägger till följande entiteter:

- `binary_sensor.<panel>_proximity`: nära eller långt bort.
- `sensor.<panel>_proximity_level`: från 0 (långt bort) till 100 (nära). En sensor som bara rapporterar nära eller långt bort ger bara 0 eller 100.

Så länge panelen är ansluten visar båda entiteterna **Okänt** om underlaget är otillräckligt eller om sensorn inte fungerar som den ska.

Panel Assistant 1.1 lägger även till en talentitet för Fördröjning utan beröring. Entiteten är inaktiverad när den skapas.
