---
title: Adaptiv närhetsavkänning och väckning med en handrörelse
description: Så lär sig panelen att tolka närhetssensorn, rapporterar värden till Home Assistant och väcker skärmen när du vinkar.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Närhetssensorerna på Android-väggpaneler använder olika skalor. Vissa rapporterar avstånd och andra bara två värden. Polariteten kan vara omvänd och vilovärdet kan variera mellan exemplar och firmwareversioner. Panelappen tolkar basnivån, referensvärdet för närhet och polariteten med den aktiva sensorprofilens kalibrerade modell eller med den modell du sparar i konfigurationsguiden.

![Steg 3 av 7 i panelens guide för närhetssensorn. Guiden ber dig att gå mot panelen som vanligt medan den räknar ned.](/screenshots/proximity-setup-screen-480.gif)

<a id="guided-setup"></a>

## Konfigurationsguide

Öppna **Konfigurera** och gå till **Närvaro och väckning** för att se om den aktiva sensorprofilen har en användbar modell. Om guiden erbjuds startar du den där och följer anvisningarna på panelens skärm. Guiden mäter signalen när inget finns framför sensorn och när du gör avsiktliga handrörelser. Granska resultatet och spara det på panelen.

**Återställ profilens standardvärden** ersätter din sparade kalibrering med sensorprofilens standardvärden, där sådana finns. En sensor som saknar en användbar modell behöver konfigureras med guiden innan den kan väcka skärmen. Du kan fortfarande väcka skärmen med ett tryck på paneler där den funktionen har verifierats.

<a id="home-assistant-entities"></a>

## Entiteter i Home Assistant

När den inlärda modellen är tillförlitlig och den aktiva hårdvaruprofilen ger tillgång till en användbar närhetskälla får panelens enhet i Home Assistant följande entiteter.

- `binary_sensor.<panel>_proximity` anger om något är nära eller långt bort enligt den inlärda modellen.
- `sensor.<panel>_proximity_level` anger ett normaliserat värde från 0 (långt bort) till 100 (nära), med samma skala för alla paneler.

Båda entiteterna förblir otillgängliga när underlaget är otillräckligt eller sensorn inte fungerar som den ska. Panelen rapporterar inget värde från en modell som den bedömer som opålitlig. Även en sensor med bara två värden kan upptäcka närvaro och väckningsgester. Panelen rapporterar bara en närhetsnivå om signalen faktiskt stöder det.

## Skärmvila

Med **Automatisk skärmvila** stänger panelen av skärmen när ingen är i närheten. **Närvaro** avgör hur panelen upptäcker det. **Automatisk** lär sig tolka närhetssensorn utifrån dina beröringar. **Home Assistant-enhet** använder närvaroenheter i panelens område. **Manuell (konfigurationsguiden)** använder mätvärdena från guiden, medan **Hybrid** utgår från mätvärdena och fortsätter att lära sig. Beröring av skärmen räknas alltid som närvaro. När **Närvaro** är inställd på **Av**, eller när **Home Assistant-enhet** saknar en användbar enhet, släcks skärmen efter tiden utan beröring som anges i **Fördröjning utan beröring**. Standard är 30 sekunder.

I Panel Assistant 1.1 med panelappen 1.1 kan **Belysning i rummet räknas som närvaro** användas i alla lägen under **Närvaro**. Inställningen är av som standard. Belysningen i panelens område, eller de lampor du väljer, räknas som närvaro när den är tänd. Skärmen vaknar när någon av lamporna tänds. När alla lampor som räknas är släckta och ingen annan källa upptäcker närvaro, släcks skärmen tidigast när fördröjningen efter den senaste beröringen har löpt ut. Inställningen har ingen effekt när **Automatisk skärmvila** är av. I Panel Assistant 1.1 finns **Fördröjning utan beröring** även som en talentitet på panelens enhet i Home Assistant. Entiteten är inaktiverad när den skapas.

<a id="wake-on-wave"></a>

## Väckning med en handrörelse

**Väck med en handrörelse** använder det mönster för en hand som närmar sig eller vinkar som har verifierats i sensorprofilen eller konfigurationsguiden. Med ett mönster för en enda handrörelse väcks skärmen när handen närmar sig. Ett mönster med två vinkningar kontrollerar båda rörelserna innan skärmen väcks. Konfigurationen och korta variationer i vilosignalen utlöser ingen väckning.

Funktionen kräver en fungerande närhetskälla och en färdig inlärd modell. Källan kan vara en vanlig Android-sensor eller ett gränssnitt som hårdvaruprofilen väljer. Panelens webbgränssnitt och diagnostik visar vilken väg som faktiskt används och om den är redo. Att en sensor anges i profilen räcker inte för att den ska vara tillgänglig.
