---
title: 'Adaptiv nærhedsregistrering og vækning med en håndbevægelse'
description: 'Sådan lærer panelet at tolke sin nærhedssensor, rapporterer værdier til Home Assistant og tænder skærmen ved en håndbevægelse.'
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Nærhedssensorer på Android-vægpaneler bruger forskellige skalaer. Nogle rapporterer en afstand, andre kun to værdier. Polariteten kan være omvendt, og værdien i hvile kan variere fra enhed til enhed og mellem firmwareversioner. Panelappen bruger den aktive sensorprofils kalibrerede model eller en model, som du gemmer under den guidede opsætning. Den bruger modellen til at tolke grundniveauet, referenceværdien for nærhed og polariteten.

![Trin 3 af 7 i panelets guidede nærhedsopsætning. Panelet tæller ned og beder dig gå hen imod det, som du normalt ville gøre](/screenshots/proximity-setup-screen-480.gif)

<a id="guided-setup"></a>

## Guidet opsætning

Åbn **Konfigurér**, og gå til **Tilstedeværelse og vækning** for at se, om den aktive sensorprofil har en brugbar model. Hvis den guidede nærhedsopsætning tilbydes, kan du starte den her og følge vejledningen på panelets egen skærm. Opsætningen måler signalet med frit felt foran sensoren og under bevidste håndbevægelser. Gennemgå resultatet, og gem det på panelet.

**Gendan profilens standardværdier** erstatter din gemte kalibrering med sensorprofilens standardværdier, hvis de findes. En sensor uden en brugbar model skal gennem den guidede opsætning, før den kan vække skærmen. Paneler med en verificeret metode til vækning ved berøring kan stadig bruge den.

<a id="home-assistant-entities"></a>

## Entiteter i Home Assistant

Når den lærte model er pålidelig, og den aktive hardwareprofil giver adgang til en brugbar nærhedskilde, får panelets enhed i Home Assistant følgende entiteter.

- `binary_sensor.<panel>_proximity` angiver, om den lærte model registrerer tilstedeværelse tæt på eller langt væk.
- `sensor.<panel>_proximity_level` angiver en normaliseret værdi fra 0 (langt væk) til 100 (tæt på) på samme skala for alle paneler.

Begge entiteter er utilgængelige, indtil der er tilstrækkeligt med målinger, og når sensoren ikke fungerer korrekt. Panelet viser ingen tilsyneladende sikker værdi fra en model, det ikke stoler på. En sensor med kun to værdier kan stadig registrere tilstedeværelse og håndbevægelser til vækning. Panelet rapporterer kun et nærhedsniveau, når signalet understøtter det.

## Skærmdvale

Med **Automatisk dvale** slukker panelet skærmen, når der ikke er nogen i nærheden. **Tilstedeværelse** bestemmer, hvordan panelet registrerer det. **Automatisk** lærer at tolke nærhedssensoren ud fra dine berøringer. **Home Assistant-enhed** bruger tilstedeværelsesenheder i panelets område. **Manuel (konfigurationsguide)** bruger målingerne fra guiden, og **Hybrid** tager udgangspunkt i dem og fortsætter med at lære. Berøring af skærmen tæller altid som tilstedeværelse. Med **Fra**, eller hvis **Home Assistant-enhed** ikke har en brugbar enhed, slukker skærmen efter den tid uden berøring, der er angivet i **Forsinkelse efter sidste berøring**. Standarden er 30 sekunder.

I Panel Assistant 1.1 med panelapp 1.1 kan **Lys i rummet tæller som tilstedeværelse** bruges i alle tilstande under **Tilstedeværelse**. Indstillingen er slået fra som standard. Lys i panelets område eller lys, som du selv vælger, tæller som tilstedeværelse, når de er tændt. Skærmen vågner, når et af lysene tændes. Når alle lys, der tæller med, er slukket, og ingen andre kilder registrerer tilstedeværelse, slukker skærmen tidligst efter forsinkelsen siden sidste berøring. Indstillingen har ingen virkning, når **Automatisk dvale** er slået fra. I Panel Assistant 1.1 findes **Forsinkelse efter sidste berøring** også som en talentitet på panelets enhed i Home Assistant, deaktiveret ved oprettelse.

<a id="wake-on-wave"></a>

## Væk ved håndbevægelse

**Væk ved håndbevægelse** bruger det mønster for en hånd, der nærmer sig eller vinker, som sensorprofilen eller den guidede opsætning har verificeret. Ved en enkelt håndbevægelse reagerer panelet, når hånden nærmer sig. Ved to vink kontrollerer panelet begge bevægelser, før det tænder skærmen. Opsætningen og kortvarige udsving i hvile får ikke panelet til at tænde.

Funktionen kræver en aktiv nærhedskilde og en indlært model, der er klar. Kilden kan være en almindelig Android-sensor eller en anden metode, som hardwareprofilen vælger. Panelets webgrænseflade og diagnostik viser, hvilken metode der faktisk er i brug, og om den er klar. En sensor er ikke nødvendigvis tilgængelig, blot fordi den er angivet i en profil.
