---
title: Tilføj et panel
description: Tilføj et panel fra Home Assistant over netværket eller med et USB-kabel.
---

Du tilføjer et panel fra Home Assistant uden at bruge kommandolinjen. Du kan vælge mellem to metoder, der begge får panelet til at vises som en enhed.

Uanset metoden skal du først følge [Klargør panelet](/da/install/prepare-a-panel/).

På et nyt Sonoff NSPanel Pro skal du åbne den indbyggede eWeLink-app på panelet mindst én gang, før du starter en af installationerne.

## Over netværket

Brug denne metode, når panelet allerede er på netværket. Gå til **Indstillinger**, **Enheder & tjenester**, tilføj **Panel Assistant**, og indtast panelets adresse. Integrationen tjekker, hvad der er på panelet, og beder dig om nødvendigt godkende fejlfinding på panelets egen skærm. Derefter beder den dig bekræfte installationen, installerer panelappen og starter den. Først derefter opretter den enheden. Hvis appen allerede kører, tilknytter den panelet med den eksisterende installation. Det går hurtigere.

## Via USB

Brug denne metode, hvis panelet stadig er i kassen, eller producentens software gør netværksadgang besværlig. Slut det til din computer, og installér fra browseren via USB-kablet. Browseren holder forbindelsen til Home Assistant, som leverer den verificerede udgivelse. Panelet behøver ikke netværks-ADB. Start under **Indstillinger**, **Enheder & tjenester**, **Tilføj integration**, **Panel Assistant**, **Installér via USB på denne computer**. Du skal bruge en Chromium-baseret browser. Se [Installér via USB](/da/install/install-over-usb/).

Begge installationsprogrammer kan også anmode om en kompatibel, verificeret opdatering af browsermotoren på understøttede paneler. Hvis opdateringen ikke kan gennemføres, kan du stadig konfigurere og parre panelet. Se [Klargør panelet](/da/install/prepare-a-panel/) for at komme videre.

## Sådan beskytter installationsprogrammet panelet

Begge metoder tjekker panelet, før de ændrer noget. Ved installation over netværket tilknyttes et panel med den eksisterende app uden geninstallation. Ved installation via USB overskrives en anden eksisterende installation ikke. Hvis netop det valgte build allerede er installeret, gøres konfigurationen af det build færdig. USB-installationsprogrammet kan fortsætte fra gemt status for samme panel og udgivelse, hvis dets tjek lykkes. Se [Opdateringer og gendannelse](/da/manage/updates-and-recovery/) for sikkerhedskopiering før en appopdatering.

## Det ændrer installationen

### På panelet

Panel Assistant foretager kun disse ændringer, når du starter en installation eller opdatering, eller når du bekræfter den opgave under Reparationer, der afslutter den. Home Assistants rutinetjek, en ny forbindelse eller en genstart foretager ikke ændringerne igen, medmindre det er nødvendigt for at afslutte en installation, du har startet. Hvis du ændrer en indstilling tilbage på panelet, bliver den derfor, som du satte den, indtil næste opdatering. Tilgængelighedstjenesten og netværksfejlfinding på paneler med root-adgang er undtagelserne og er beskrevet nedenfor.

- **Startskærm.** Appen bliver panelets startskærm, og hver installation eller opdatering vælger den igen.
- **Tilladelser.** Kamera og mikrofon, hvis panelet har dem, notifikationer fra Android 13 og ret til at ændre systemindstillinger, vise indhold oven på andre apps, installere egne opdateringer og ændre beskyttede indstillinger. En tilladelse, du har slået fra, forbliver slået fra.
- **Netværksfejlfinding.** Panel Assistant opdaterer appen via netværksfejlfinding (ADB på port 5555). En ny installation via USB forsøger at slå funktionen til. Om netværksfejlfinding forbliver slået til efter en genstart, afhænger af panelets firmware, og hvordan funktionen blev aktiveret. Fra panelappens version 1.0.5 lader et panel med root-adgang netværksfejlfinding stå, som firmwaren har indstillet den. Slår du panelets egen indstilling **Keep ADB off** (Hold ADB slået fra) til, lukkes porten, når panelet opretter forbindelse til Home Assistant. Porten holdes lukket, fordi Panel Assistant bruger appens egen forbindelse. Indstillingen er som standard slået fra.
- **Enhedsadministrator.** Efter opsætningen kan Panel Assistant give panelappen tilladelse til at låse skærmen. Appen har kun brug for tilladelsen, hvis panelet kan bruge Androids skærmlås til at slukke skærmen, også hvis det kun er en reserveløsning.
- **Tilgængelighedstjeneste.** Den slås til ved installationen og igen, hver gang appen starter. Appen bruger den til at:
  - sende tryk på fysiske knapper til Home Assistant
  - vise Tilbage og Seneste apps på paneler uden navigationsknapper
  - tage skærmbilleder (fra Android 11) og udføre tryk fra panelsiden på paneler uden root-adgang
  - vælge sig selv, når Android spørger, hvilken app der skal bruges som startskærm
  - trykke på Installér, når Android beder om bekræftelse af appens egen opdatering
  - lukke Metas anmodning om overlejring ved opstart og angive enhedsnavnet på et Meta Portal
- **Browsermotor.** På paneler, der har brug for det, kan en installation eller opdatering opdatere Androids WebView, som viser dit betjeningspanel, som beskrevet ovenfor.
- **Skærm- og tekststørrelse.** Indstilles én gang på de modeller, der har brug for det.
- **Meta Portal.** Metas pauseskærm slås fra, og Metas kontrolcenter holder op med at vise sin strygebjælke oven på andre apps. Androids pakkekontrol slås fra, så appen kan opdatere sig selv. Det sidste ændrer en sikkerhedsindstilling. Portal kontrollerer derefter ikke, om nye apps er signeret af Meta, før de installeres.
- **Shelly Wall Display.** Shellys startapp holder op med at vise sin hjørneoverlejring oven på andre apps.

To ting sker automatisk. Når et panel med root-adgang er genstartet, starter Home Assistant appens root-hjælper igen, hvis den er stoppet. Hjælperen tager sig af netværksfejlfinding. Hver gang et Shelly Wall Display opretter forbindelse igen, tjekker Home Assistant panelet via netværksfejlfinding. Hvis Shellys firmware har stoppet appen, trykker den én gang på Hjem for at åbne den igen.

Ved første start slår appen ringe- og notifikationslyden fra, så opstartslyden forsvinder. Den sætter også Androids skærmtimeout til den længste tid, så firmwaren ikke dæmper skærmen. Du kan slå begge ændringer fra i appens indstillinger.

Hvis du vil fortryde installationens ændringer, skal du vælge **Fjern fra dette panel** i Panel Assistants indstillinger for panelet. Handlingen gendanner startskærmen, skærm- og tekststørrelsen og de producentindstillinger, der blev ændret. Netværksfejlfinding og den opdaterede browsermotor forbliver som de er.

### På netværket og internettet

- **Enheder, der annoncerer netværksfejlfinding.** Enhver Android-enhed, der annoncerer funktionen, vises som et panel, du kan installere på.
- **Paneler, som andre apps kender.** Paneler, der allerede er kendt af Fully Kiosk, Shelly, ESPHome eller Companion-appen, søges som udgangspunkt kun frem, når du åbner Tilføj panel. Her tjekkes kort portene til netværksfejlfinding og panelappen.
  - I Panel Assistant 1.1 kan du også slå _Søg efter dem, når Home Assistant er startet_ til (i sidebjælken, **Alle paneler**, **Indstillinger**, under _Paneler, som andre apps kender_; slået fra som standard). Så udfører Panel Assistant samme tjek én gang i baggrunden:
    - tidligst 15 minutter efter Home Assistant er startet, og kun når der er ledig kapacitet. Hvis systemet stadig har travlt en time senere, springes tjekket over indtil næste start af Home Assistant
    - fire enheder ad gangen og højst syv sekunder pr. enhed
    - uden at kontakte adresser, du allerede har tilføjet
    - hvert fundet panel bliver vist under Fundet, og tjekket stopper, hvis Home Assistant stopper, eller du slår indstillingen fra
- **På internettet.** USB-installationssiden indlæses fra install.panel-assistant.io. Hver sjette time tjekker Home Assistant panel-assistant.io for nye udgivelser af panelappen, eller GitHub, hvis listen ikke er tilgængelig. WebView-opdateringer hentes fra panel-assistant.io.

## Efter installationen

Panelet vises som en enhed med statussensor og diagnostik og vises også på siden Panel Assistant i sidebjælken. Gør derefter konfigurationen færdig i panelets egen guide, hvor du giver panelet et navn og vælger dets betjeningspanel. Indtil konfigurationen er færdig, vises en QR-kode og knappen **Konfigurér** på panelets egen skærm, så du også kan afslutte fra en telefon eller på selve panelet. Hvis du senere vil skifte betjeningspanel, skal du åbne panelets enhedsside i Home Assistant og vælge **Besøg**. Åbner du panelets adresse direkte, skal du bruge den HTTP-port, panelet oplyser. Standardporten er 8888.

Fortsæt med [Forbind et panel](/da/home-assistant/connect-a-panel/).
