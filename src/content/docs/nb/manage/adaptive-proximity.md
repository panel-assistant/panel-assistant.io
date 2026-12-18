---
title: Adaptiv nærhetsregistrering og vekking med håndbevegelse
description: Slik lærer panelet å tolke nærhetssensoren, rapporterer til Home Assistant og vekker skjermen ved en håndbevegelse.
sourceCommit: e0363f58e1f5d1e1ef290e2bc3b240e3a89b015c
---

Nærhetssensorene på Android-veggpaneler har ingen felles skala som kan brukes direkte. Noen rapporterer en avstand, andre bare to verdier. Signalets polaritet kan være omvendt, og hvileverdien kan drive og variere mellom enheter og fastvareversjoner. Panelappen bruker den kalibrerte modellen i den aktive sensorprofilen, eller en modell du lagrer etter veiledet oppsett, til å tolke grunnverdien, referanseverdien for nærhet og polariteten.

![Veiledet oppsett av nærhetssensoren på panelet, på trinn 3 av 7. Panelet teller ned og ber deg gå mot det slik du vanligvis gjør.](/screenshots/proximity-setup-screen-480.gif)

<a id="guided-setup"></a>

## Veiledet oppsett

Åpne **Konfigurer** (Configure) og deretter **Nærvær og vekking** (Presence & wake) for å se om den aktive sensorprofilen har en brukbar modell. Hvis veiledet oppsett av nærhetssensoren tilbys der, starter du det og følger anvisningene på selve panelet. Oppsettet måler signalet uten noe foran sensoren og ved bevisste håndbevegelser. Se over resultatet og lagre det på panelet.

**Gjenopprett standardverdiene for profilen** (Restore profile defaults) erstatter den lagrede kalibreringen med standardverdiene fra sensorprofilen, hvis de er tilgjengelige. En sensor uten brukbar modell trenger veiledet oppsett før vekking ved nærhet er klar. Vekking ved berøring fungerer fortsatt på paneler der denne metoden er verifisert.

<a id="home-assistant-entities"></a>

## Entiteter i Home Assistant

Når den innlærte modellen er pålitelig og den aktive maskinvareprofilen har en brukbar nærhetskilde, får panelets enhet i Home Assistant disse entitetene:

- `binary_sensor.<panel>_proximity`, som angir om noe befinner seg nær sensoren eller lenger unna, basert på det innlærte signalet.
- `sensor.<panel>_proximity_level`, en normalisert verdi fra 0 (langt unna) til 100 (nær) på samme skala for alle paneler.

Begge entitetene er utilgjengelige så lenge datagrunnlaget er for tynt eller sensoren ikke fungerer som den skal. Panelet rapporterer bare verdier når det kan stole på modellen. En sensor som bare rapporterer to verdier, kan fortsatt registrere nærvær og håndbevegelser for vekking. Nærhetsnivået rapporteres bare hvis signalet gir grunnlag for det.

## Skjermhvile

Med **Automatisk hvilemodus** slår panelet av skjermen når ingen er i nærheten. **Tilstedeværelse** avgjør hvordan panelet registrerer det. **Automatisk** lærer å tolke nærhetssensoren ut fra berøringene dine. **Home Assistant-enhet** bruker tilstedeværelsesenheter i panelets område. **Manuelt (oppsettsveiviseren)** bruker målingene fra veiviseren, mens **Hybrid** tar utgangspunkt i dem og fortsetter å lære. Berøring av skjermen teller alltid som tilstedeværelse. Når **Tilstedeværelse** er satt til **Av**, eller **Home Assistant-enhet** ikke har en brukbar enhet, slås skjermen av etter tiden uten berøring som er angitt i **Forsinkelse uten berøring**. Standard er 30 sekunder.

I Panel Assistant 1.1 med panelapp 1.1 kan **Lys i rommet teller som tilstedeværelse** brukes i alle moduser under **Tilstedeværelse**. Valget er av som standard. Lysene i panelets område, eller lysene du velger selv, teller som tilstedeværelse når de er på. Skjermen våkner når et av disse lysene slås på. Når alle lysene er av og ingen andre kilder registrerer tilstedeværelse, slås skjermen av tidligst når forsinkelsen etter siste berøring er over. Valget har ingen effekt når **Automatisk hvilemodus** er av. I Panel Assistant 1.1 finnes **Forsinkelse uten berøring** også som en tallentitet på panelets enhet i Home Assistant. Den er deaktivert når den opprettes.

<a id="wake-on-wave"></a>

## Vekking med håndbevegelse

**Vekk med håndbevegelse** (Wake on wave) bruker et mønster for håndens tilnærming eller bevegelse som sensorprofilen eller det veiledede oppsettet har validert. Et mønster med én håndbevegelse utløses idet hånden nærmer seg. Et mønster med to bevegelser sjekker begge før skjermen vekkes. Oppsettet og korte svingninger i hvilesignalet utløser ingen vekking.

Funksjonen trenger en aktiv nærhetskilde og en innlært modell som er klar til bruk. Kilden kan være en vanlig Android-sensor eller en annen tilgangsmåte som maskinvareprofilen velger. Nettgrensesnittet og diagnostikken viser hvilken tilgangsmåte som faktisk brukes, og om den er klar. At profilen oppgir en sensor, betyr ikke i seg selv at sensoren er tilgjengelig.
