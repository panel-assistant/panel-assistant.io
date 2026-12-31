---
title: Tilføj et panel
description: Tilføj et panel fra Home Assistant over netværket eller med et USB-kabel.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Skal du udskifte et defekt panel? Læs først [Udskift et defekt panel](/da/manage/replace-a-panel/).

Start med at [klargøre panelet](/da/install/prepare-a-panel/). På et nyt Sonoff NSPanel Pro skal du også åbne den indbyggede eWeLink-app på panelet mindst én gang.

Hvis panelet stadig er i kassen, eller producentens software gør netværksadgang besværlig, skal du [installere via USB](/da/install/install-over-usb/).

<a id="over-the-network"></a>

## Over netværket

1. Gå til **Indstillinger**, **Enheder & tjenester** i Home Assistant, og tilføj **Panel Assistant**.
2. Indtast panelets adresse. Du finder den på routerens liste over tilsluttede enheder.
3. Hvis panelet beder dig om at tillade fejlfinding, skal du markere **Tillad altid fra denne computer** og trykke på **Tillad**.
4. Bekræft installationen i Home Assistant.
5. Gør opsætningen færdig i guiden på panelets skærm, eller scan QR-koden for at gøre det fra en telefon. Du giver panelet et navn og vælger dets betjeningspanel.

Home Assistant tilføjer derefter panelet som en enhed.

Hvis Panel Assistant siger, at panelet stadig kører den gamle app, skal du [udskifte den først](/da/home-assistant/repairs/#old-app-needs-090). Hvis installationen stopper undervejs, kan du se [Fejlfinding](/da/manage/troubleshooting/#a-network-install-stopped-partway).

Derefter skal du [forbinde panelet](/da/home-assistant/connect-a-panel/) for at bruge dets hardware i Home Assistant.

<a id="what-setup-changes"></a>

## Hvad opsætningen ændrer

<a id="on-the-panel"></a>

### På panelet

Panel Assistant foretager kun ændringer under en installation eller opdatering, eller når du bekræfter en opgave under Reparationer for at afslutte den. Fra version 1.1 kan opdateringer ske [automatisk](/da/manage/updates-and-recovery/#automatic-updates).

Hvis du ændrer en indstilling tilbage, forbliver den sådan indtil næste opdatering. Tilgængelighedstjenesten og netværksfejlfinding på paneler med root-adgang er undtagelserne og er beskrevet nedenfor.

- **Startskærm.** Ved hver installation eller opdatering bliver appen panelets startskærm, medmindre du har valgt en anden app til betjeningspanelet.
- **Tilladelser.** En tilladelse, du har slået fra, forbliver slået fra. Appen får:
  - adgang til kamera og mikrofon, hvis panelet har dem. [Kamerastreamen](/da/reference/security/#what-the-panel-opens) er som standard slået fra
  - tilladelse til at vise notifikationer på Android 13 eller nyere
  - ret til at ændre systemindstillinger, vise indhold oven på andre apps, installere egne opdateringer og ændre beskyttede indstillinger
- **Stemmeassistent.** På mange paneler med mikrofon er den slået til fra starten og lytter efter et aktiveringsord. Slå [**Stemmeassistent**](/da/manage/voice-assistant/#turn-it-on) fra på kortet **Stemme** på panelets side **Konfigurér** for at stoppe den.
- **Netværksfejlfinding.** Panel Assistant opdaterer appen via ADB på port 5555, og en ny installation via USB forsøger at slå netværksfejlfinding til. På nogle paneler forbliver den ikke slået til efter en genstart.
  - Fra panelappens version 1.0.5 lader et panel med root-adgang netværksfejlfinding stå, som firmwaren har indstillet den.
  - På understøttede paneler med root-adgang kan du aktivere **Hold ADB slået fra** i panelets egne indstillinger. Det lukker porten, mens panelet er forbundet til Home Assistant. Panel Assistant bruger så appens egen forbindelse.
- **Enhedsadministrator.** På paneler, hvor Androids skærmlås kan slukke skærmen, kan appen få tilladelse til at låse den.
- **Tilgængelighedstjeneste.** Appen slår den til ved hver start og som regel inden for få sekunder, hvis du slår den fra. Appen bruger den til at:
  - sende tryk på fysiske knapper til Home Assistant
  - vise Tilbage og Seneste apps på paneler uden navigationsknapper
  - tage skærmbilleder (på Android 11 eller nyere) og udføre tryk fra panelsiden på paneler uden root-adgang
  - vælge sig selv, når Android spørger, hvilken app der skal bruges som startskærm
  - trykke på Installér, når Android beder om bekræftelse af appens egen opdatering
  - lukke Metas anmodning om overlejring ved opstart og angive enhedsnavnet på en Meta Portal
- **Browsermotor.** På understøttede paneler, der har brug for det, kan Androids WebView, som viser dit betjeningspanel, blive opdateret. Hvis det mislykkes, kan du [stadig gøre opsætningen færdig](/da/install/prepare-a-panel/#2-the-system-webview-is-current).
- **Skærm- og tekststørrelse.** Indstilles én gang på de modeller, der har brug for det.
- **Skærmtimeout.** Indstilles til den længste tid ved første start. Hvis du vil undgå det, skal du slå **Undgå dæmpning ved inaktivitet** fra i appens indstillinger.
- **Opstartslyd.** På et panel med root-adgang slås ringe- og notifikationslyden fra ved første start. Hvis du vil undgå det, skal du deaktivere **Slå opstartslyden fra**.
- **Meta Portal.**
  - Metas pauseskærm slås fra.
  - Metas kontrolcenter viser ikke længere bjælken til opadgående strøg oven på andre apps.
  - Panel Assistant forsøger at slå Androids pakkekontrol fra, så appen kan opdatere sig selv. Hvis det lykkes, holder Portal op med at kontrollere, om nye apps er signeret af Meta, før de installeres.
- **Shelly Wall Display.** Shellys startapp holder op med at vise sin hjørneoverlejring oven på andre apps.

Home Assistant gør også følgende automatisk:

- Når et panel med root-adgang er genstartet, starter Home Assistant appens root-hjælper igen, hvis den er stoppet.
- Hvis Shellys firmware stopper appen på et Wall Display X2i, åbner Home Assistant den igen ved at trykke på Hjem via netværksfejlfinding.

Læs [Før du fjerner ha-paneld](/da/manage/removal-risks/), før du fortryder opsætningen. Når du fjerner appen, slettes både appen og dens indstillinger. På nogle paneler kan du derefter ikke længere åbne Androids indstillinger.

Åbn derefter panelets menu **Konfigurér** i Home Assistant, og vælg **Fjern fra dette panel**. Panel Assistant forsøger at gendanne startskærmen, skærm- og tekststørrelsen og de producentindstillinger, der blev ændret.

Når du fjerner appen, slås netværksfejlfinding ikke fra. Fra 1.1.0-rc2 rulles en opdatering af browsermotoren også tilbage, hvis den blev installeret med panelappen 1.1.0-rc2 eller nyere. Andre opdateringer bevares.

<a id="on-your-network-and-online"></a>

### På netværket og internettet

- **Enheder, der annoncerer sig selv.** Enhver Android-enhed, der annoncerer netværksfejlfinding, vises som et panel, du kan tilføje. Det samme gælder ethvert Shelly Wall Display, der annoncerer sig selv.
- **Paneler, som andre apps kender.** Når du åbner Tilføj panel, søger Panel Assistant efter paneler, som Fully Kiosk, Shelly, ESPHome eller Companion-appen kender. Den tjekker kort deres porte til netværksfejlfinding og panelappen.
- **Tjek i baggrunden.** Fra version 1.1 kører det samme tjek også tidligst 15 minutter efter at Home Assistant er startet, medmindre Home Assistant fortsat er optaget. De paneler, det finder, vises under Fundet.
  - Åbn **Alle paneler**, **Indstillinger** i sidebjælken for at stoppe tjekket. Under _Paneler, som andre apps kender_ skal du slå _Søg efter dem, når Home Assistant er startet_ fra.
- **På internettet.**
  - USB-installationssiden indlæses fra install.panel-assistant.io.
  - Hver sjette time søger Home Assistant efter nye versioner af panelappen på panel-assistant.io eller, hvis det mislykkes, på GitHub.
  - WebView-opdateringer hentes fra panel-assistant.io.
