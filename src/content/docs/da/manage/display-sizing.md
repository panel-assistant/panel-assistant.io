---
title: Skalering og tekststørrelse
description: Tilpas skærmtæthed og tekststørrelse, så et Home Assistant-betjeningspanel har samme størrelse på panelet som i en browser på en computer.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Hvis kortene på panelet er for store, bliver beskåret eller er for små, kan du ændre tætheden og tekststørrelsen.

1. Åbn det samme betjeningspanel i en browser på en computer.
2. Vælg panelet i Panel Assistants sidepanel i Home Assistant. Åbn **Installér** og derefter **Skalering og tekststørrelse**.
3. Justér **Logisk tæthed (dpi)**, indtil layoutet svarer til det på computeren. En højere tæthed gør alt større, mens en lavere tæthed gør alt mindre.
4. Justér **Tekststørrelse**, indtil teksten har samme størrelse som på computeren. Denne indstilling ændrer teksten på betjeningspanelet, mens tætheden ændrer hele layoutet.

Ændringerne træder i kraft med det samme og bevares efter genstart. **Nulstil** gendanner Androids grundtæthed fra fabrikken og sætter tekststørrelsen tilbage til 1.0.

<a id="if-display-sizing-is-locked"></a>

## Hvis Skalering og tekststørrelse er låst

Appen kan i øjeblikket ikke ændre disse indstillinger på dette panel. Hvis panelet bruger den [indbyggede renderer](/da/manage/built-in-renderer/), kan du i stedet ændre **Zoom (%)** under fanen **Konfigurér**.

Skalering og tekststørrelse kræver normalt producentens root-adgang (`su`) eller [root-hjælperen](https://github.com/panel-assistant/android/blob/main/helper/README.md). Uden nogen af delene kan det stadig fungere, hvis panelets firmware tillader det.

<a id="recommended-values"></a>

## Anbefalede værdier

Nogle understøttede modeller har en anbefalet tæthed, og de fleste af dem har også en anbefalet tekststørrelse. Hvis et panel uden `su` eller root-hjælperen rapporterer disse værdier, forsøger Panel Assistant at anvende dem under ADB-klargøringen. Panel Assistant forsøger at gendanne de tidligere værdier, når den [fjerner appen](/da/manage/removal-risks/).
