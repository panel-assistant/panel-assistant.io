---
title: Adaptiv nærhedsregistrering og vækning med en håndbevægelse
description: Konfigurér panelets nærhedssensor, væk skærmen med en håndbevægelse, og vælg, hvornår den skal gå i dvale.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

For at vække skærmen med en håndbevægelse skal du åbne **Konfigurér** i [panelets webgrænseflade](/da/home-assistant/custom-integration/). Åbn **Adfærd**, og slå **Væk ved håndbevægelse** til. Funktionen er slået fra som standard.

Funktionen kræver en fungerende nærhedssensor, som panelet har lært at tolke. Hvis webgrænsefladen ikke viser, at sensoren er klar, skal du køre den guidede opsætning.

Nogle paneler vågner, når en hånd nærmer sig. Andre kræver to vink. Det afgør sensorprofilen eller den guidede opsætning.

<a id="guided-setup"></a>

## Guidet opsætning

1. Åbn **Konfigurér** og derefter **Tilstedeværelse og vækning**.
2. Vælg **Konfigurér nærhedsregistrering på panelet**, hvis du får muligheden.
3. Følg vejledningen på panelets egen skærm.
4. Gennemgå resultatet, og gem det på panelet.

![Trin 3 af 7 i panelets guidede nærhedsopsætning. Panelet tæller ned og beder dig gå hen imod det, som du normalt ville gøre](/screenshots/proximity-setup-screen-480.gif)

Opsætningen er valgfri, når **Tilstedeværelse** er indstillet til **Automatisk**, og sensoren rapporterer afstand. En sensor, der kun rapporterer tæt på eller langt væk, kræver opsætning, medmindre dens profil har standardværdier.

**Gendan profilens standardværdier** erstatter din gemte kalibrering med sensorprofilens standardværdier, hvis de findes.

<a id="screen-sleep"></a>

## Skærmdvale

Find kortet **Automatisk dvale** under **Konfigurér**. Når **Automatisk dvale** er slået til, slukker panelet skærmen, når der ikke er nogen i nærheden. **Tilstedeværelse** bestemmer, hvordan panelet registrerer det:

- **Automatisk** lærer at tolke en afstandssensor ud fra dine berøringer. Andre sensorer bruger profilens standardværdier eller den guidede opsætning.
- **Home Assistant-enhed** bruger tilstedeværelsesenheder i panelets område.
- **Manuel** bruger målingerne fra den guidede opsætning.
- **Hybrid** tager udgangspunkt i de målinger og fortsætter med at lære.

Når panelet bruger en tilstedeværelsessensor, venter det mindst 10 minutter efter seneste registrerede tilstedeværelse eller berøring. Det kan lære at vente længere, op til en time.

Hvis Tilstedeværelse er indstillet til **Fra**, eller **Home Assistant-enhed** ikke har en brugbar enhed, slukker skærmen efter den tid, der er angivet i **Forsinkelse efter sidste berøring**. Standarden er 30 sekunder uden berøring.

<a id="room-lights"></a>

### Lys i rummet

**Lys i rummet tæller som tilstedeværelse** kræver Panel Assistant 1.1 og panelapp 1.1. Indstillingen er slået fra som standard. Den virker i alle tilstande under Tilstedeværelse, men kun når Automatisk dvale er slået til.

Indstillingen medregner lysene i panelets område eller de lys, du selv vælger. Når et af lysene tændes, vågner skærmen. Så længe et af lysene er tændt, tæller det som tilstedeværelse.

Når alle lysene er slukket, og panelet ikke registrerer nogen, slukker skærmen, når ventetiden ovenfor er gået.

<a id="home-assistant-entities"></a>

## Entiteter i Home Assistant

Et panel med en fungerende nærhedssensor, som det har lært at tolke, tilføjer følgende entiteter:

- `binary_sensor.<panel>_proximity`: tæt på eller langt væk.
- `sensor.<panel>_proximity_level`: fra 0 (langt væk) til 100 (tæt på). En sensor, der kun rapporterer tæt på eller langt væk, giver kun værdierne 0 eller 100.

Mens panelet er tilsluttet, viser begge entiteter **Ukendt**, hvis der ikke er nok data til at afgøre det, eller hvis sensoren ikke fungerer korrekt.

Panel Assistant 1.1 tilføjer også en numerisk entitet med navnet Forsinkelse efter sidste berøring. Den er deaktiveret ved oprettelsen.
