---
title: Adaptiv nærhetsregistrering og vekking med håndbevegelse
description: Sett opp panelets nærhetssensor, vekk skjermen med en håndbevegelse og velg når den skal gå i hvilemodus.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

For å vekke skjermen med en håndbevegelse åpner du **Konfigurer** i [panelets nettgrensesnitt](/nb/home-assistant/custom-integration/). Åpne **Atferd** og slå på **Vekk med håndbevegelse**. Funksjonen er av som standard.

Funksjonen krever en fungerende nærhetssensor som panelet har lært å tolke. Hvis nettgrensesnittet ikke viser at sensoren er klar, kjører du veiledet oppsett.

Noen paneler våkner når en hånd nærmer seg. Andre krever at du vinker to ganger. Sensorprofilen eller det veiledede oppsettet avgjør hva som gjelder.

<a id="guided-setup"></a>

## Veiledet oppsett

1. Åpne **Konfigurer** og deretter **Nærvær og vekking**.
2. Velg **Sett opp nærhetssensoren på panelet** hvis du får valget.
3. Følg anvisningene på panelets egen skjerm.
4. Se over resultatet og lagre det på panelet.

![Veiledet oppsett av nærhetssensoren på panelet, på trinn 3 av 7. Panelet teller ned og ber deg gå mot det slik du vanligvis gjør.](/screenshots/proximity-setup-screen-480.gif)

Oppsettet er valgfritt når **Tilstedeværelse** er satt til **Automatisk** og sensoren rapporterer avstand. En sensor som bare rapporterer nær eller langt unna, krever oppsett med mindre sensorprofilen har standardverdier.

**Gjenopprett standardverdiene for profilen** erstatter den lagrede kalibreringen med standardverdiene fra sensorprofilen, hvis de er tilgjengelige.

<a id="screen-sleep"></a>

## Skjermhvile

Finn kortet **Automatisk hvilemodus** under **Konfigurer**. Når **Automatisk hvilemodus** er på, slår panelet av skjermen når ingen er i nærheten. **Tilstedeværelse** avgjør hvordan panelet registrerer det:

- **Automatisk** lærer å tolke en avstandssensor ut fra berøringene dine. Andre sensorer bruker standardverdiene fra profilen eller veiledet oppsett.
- **Home Assistant-enhet** bruker tilstedeværelsesenheter i panelets område.
- **Manuelt** bruker målingene fra det veiledede oppsettet.
- **Hybrid** tar utgangspunkt i disse målingene og fortsetter å lære.

Når panelet bruker en tilstedeværelsessensor, venter det minst 10 minutter etter siste registrerte tilstedeværelse eller berøring. Det kan lære å vente lenger, opptil en time.

Når Tilstedeværelse er satt til **Av**, eller **Home Assistant-enhet** ikke har en brukbar enhet, slås skjermen av etter tiden som er angitt i **Forsinkelse uten berøring**. Standard er 30 sekunder uten berøring.

<a id="room-lights"></a>

### Lys i rommet

**Lys i rommet teller som tilstedeværelse** krever Panel Assistant 1.1 og panelapp 1.1. Valget er av som standard. Det fungerer i alle moduser under Tilstedeværelse, men bare når Automatisk hvilemodus er på.

Funksjonen tar hensyn til lysene i panelets område eller lysene du velger selv. Skjermen våkner når ett av lysene slås på. Så lenge ett av lysene er på, regner panelet det som at noen er til stede.

Når alle lysene er av og ingen registreres i rommet, slås skjermen av så snart ventetiden beskrevet ovenfor er over.

<a id="home-assistant-entities"></a>

## Entiteter i Home Assistant

Et panel med en fungerende nærhetssensor som det har lært å tolke, legger til følgende entiteter:

- `binary_sensor.<panel>_proximity`: nær eller langt unna.
- `sensor.<panel>_proximity_level`: fra 0 (langt unna) til 100 (nær). En sensor som bare rapporterer nær eller langt unna, gir bare 0 eller 100.

Så lenge panelet er tilkoblet, viser begge entitetene **Ukjent** hvis datagrunnlaget er utilstrekkelig eller sensoren ikke fungerer som den skal.

Panel Assistant 1.1 legger også til tallentiteten Forsinkelse uten berøring. Den er deaktivert når den opprettes.
