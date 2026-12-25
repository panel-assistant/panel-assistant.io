---
title: Skjerm- og tekststørrelse
description: Juster skjermtettheten og tekststørrelsen slik at Home Assistant-dashbordet har samme størrelse på panelet som i nettleseren på datamaskinen.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Hvis kortene på panelet er for store, kuttes av i kantene eller er for små, kan du endre tettheten og tekststørrelsen.

1. Åpne det samme dashbordet i en nettleser på datamaskinen.
2. I Home Assistant velger du panelet i sidefeltet i Panel Assistant. Åpne **Installer** og deretter **Skjerm- og tekststørrelse**.
3. Endre **Logisk tetthet (dpi)** til oppsettet stemmer. Høyere tetthet gjør alt større, mens lavere tetthet gjør alt mindre.
4. Juster **Tekststørrelse** til teksten har samme størrelse. Denne kontrollen endrer teksten i dashbordet, mens tettheten endrer hele oppsettet.

Endringene trer i kraft med en gang og beholdes etter omstart. **Tilbakestill** setter tettheten tilbake til Androids grunntetthet fra fabrikken og tekststørrelsen til 1.0.

<a id="if-display-sizing-is-locked"></a>

## Hvis Skjerm- og tekststørrelse er låst

Appen kan for øyeblikket ikke endre disse innstillingene på dette panelet. Hvis panelet bruker den [innebygde gjengivelsesmotoren](/nb/manage/built-in-renderer/), kan du i stedet endre **Zoom (%)** på fanen **Konfigurer**.

Skjerm- og tekststørrelse krever vanligvis root-tilgang fra leverandøren (`su`) eller [root-hjelperen](https://github.com/panel-assistant/android/blob/main/helper/README.md). Selv uten noen av delene kan funksjonen virke hvis fastvaren på panelet tillater det.

<a id="recommended-values"></a>

## Anbefalte verdier

Enkelte støttede modeller har en anbefalt tetthet, og de fleste av disse har også en anbefalt tekststørrelse. Hvis et panel uten `su` eller root-hjelperen rapporterer anbefalte verdier, prøver Panel Assistant å bruke dem under ADB-oppsettet. Panel Assistant prøver å gjenopprette de forrige verdiene når den [fjerner appen](/nb/manage/removal-risks/).
