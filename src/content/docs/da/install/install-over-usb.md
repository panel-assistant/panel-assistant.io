---
title: Installér via USB
description: Sådan får du et helt nyt panel i gang fra din browser med et USB-kabel, før panelet kommer op på væggen.
---

Installation via USB er beregnet til paneler, der stadig ligger i æsken, eller hvor producentens software gør det besværligt at få adgang via netværket. Slut panelet til den computer, du sidder ved. Browseren installerer panelappen direkte gennem kablet. Panelet behøver ikke ADB via netværk. Browseren skal bevare forbindelsen til Home Assistant, som leverer den verificerede udgivelse. De fleste bruger kun metoden én gang, før panelet bliver monteret.

<a id="it-starts-inside-home-assistant"></a>

## Det starter i Home Assistant

En administrator starter USB-installationsprogrammet fra Home Assistant. Gå til **Indstillinger** → **Enheder & tjenester** → **Tilføj integration**, vælg **Panel Assistant** og derefter **Installér via USB på denne computer**. Linket **Tilføj panel** på Panel Assistant-siden i sidepanelet åbner det samme valg. Home Assistant kontrollerer udgivelsen og afleverer den til installationsprogrammet, som åbner i sit eget sikre vindue. Derfor er der ingen installationsknap på dette websted. Siden, der udfører installationen, tager kun imod en udgivelse fra din egen instans af Home Assistant, så kun det, Home Assistant har verificeret, bliver lagt på panelet.

## Det skal du bruge

- Den installerede [integration](/da/home-assistant/custom-integration/) og en administratorkonto.
- En Chromium-baseret browser som Chrome eller Edge. Firefox og Safari kan ikke kommunikere med USB-enheder.
- Et USB-datakabel fra panelet til den computer, hvor browseren kører. Kablet skal ikke sluttes til Home Assistant-serveren.
- Adgang til panelets USB-port. På et vægpanel kan porten sidde på bagsiden eller inde i kabinettet. Se først [hardwaresiden](/da/hardware/) for din model. Spørg sælgeren, hvis siden ikke viser, hvor porten sidder. Hvis panelet er fast tilsluttet elnettet, skal du slå gruppen fra i eltavlen, før du tager panelet ned fra væggen. Lad gruppen være slået fra, så længe panelet er sluttet til en computer.
- USB-fejlretning slået til i panelets udviklerindstillinger. Viser panelet en anmodning om tilladelse, når du tilslutter det, skal en person ved panelet godkende den. Nogle paneler spørger aldrig. [Hardwaresiderne](/da/hardware/) beskriver de kendte fremgangsmåder til fejlretning og angiver, hvilke modellers indledende adgang via USB endnu ikke er bekræftet.

## Sådan foregår installationen

1. Vælg **Åbn USB-installationsprogrammet**. Behold den anbefalede version på siden, der åbner, og tryk på **Fortsæt**. Home Assistant tilbyder de nyeste kompatible versioner, den kan verificere. Testversioner er markeret og tilbydes, når den kørende integration tillader dem.
2. Installationsprogrammet åbner i et nyt vindue og verificerer udgivelsen. Tryk på **Find mit panel**, og vælg panelet på listen i browseren.
3. Hvis panelet beder om tilladelse til USB-fejlretning, skal du markere **Always allow from this computer** (Tillad altid fra denne computer) og godkende på panelets skærm. Nogle paneler spørger ikke, og så fortsætter installationsprogrammet med det samme.
4. Ved en ny installation skal du bekræfte, før appen kopieres eller installeres. Hvis netop det valgte build allerede er installeret, gør Fortsæt opsætningen færdig. Hvis et andet build af appen allerede er installeret, forbinder installationsprogrammet det igen med Panel Assistant ved at slå ADB via netværk til efter behov. Det installerer ingen opdatering.
5. Lad kablet være tilsluttet, og hold installationsvinduet åbent, indtil installationsprogrammet melder, at installationen er færdig. Hvis panelet endnu ikke er på Wi-Fi, åbner installationsprogrammet Wi-Fi-indstillingerne på panelet via USB og venter, mens du forbinder det dér, hvorefter det fortsætter direkte til opsætningen i samme fane, så snart panelet får en adresse på dit netværk. Du kan også springe trinnet over og oprette forbindelse til Wi-Fi senere fra panelets skærm. Når computeren er på samme netværk, åbner installationsprogrammet panelets opsætningsguide automatisk; hvis det beder dig om at afslutte på panelets skærm eller melder, at panelet er logget ind på en anden Home Assistant, skal du følge de viste anvisninger.

Hvis panelet ikke vises på browserens liste, skal du kontrollere, at USB-fejlretning er slået til, og derefter prøve et andet kabel. Nogle kabler leverer strøm til panelet uden at overføre data. I Windows kan en manglende USB-driver også forhindre panelet i at blive vist på listen. Mac- og Linux-computere behøver normalt ikke en særskilt driver.

Hvis kablet trækkes ud undervejs, skal du sætte det i igen og vente, til panelet er startet. Hvis fejlmeddelelsen beder dig om at prøve igen, skal du trykke på **Prøv igen** og derefter **Find mit panel**. Hvis installationsvinduet blev lukket, skal du åbne det igen fra Home Assistant i samme browser og vælge samme version. USB-installationsprogrammet kan fortsætte fra gemt status for samme panel og udgivelse, hvis dets tjek lykkes. Følg anvisningerne på skærmen, hvis programmet stopper.

## Bagefter

Appen kører nu på panelet. Hvis du sprang Wi-Fi-tilslutningen over under installationen, kan du bruge **Netværksindstillinger** på panelets skærm (eller panelets egen app Indstillinger) til at oprette forbindelse til dit netværk: både opsætningsguiden og forbindelsen til Home Assistant kræver det. Hvis panelet ikke vises i Home Assistant efter opsætningen, skal du gå til **Indstillinger** → **Enheder & tjenester** → **Tilføj integration**, vælge **Panel Assistant** og derefter **Tilføj et panel på dit netværk** og indtaste panelets adresse. USB-installationsprogrammet opdaterer ikke et panel, hvor appen allerede er installeret. Se [Opdateringer og gendannelse](/da/manage/updates-and-recovery/) for at opdatere.
