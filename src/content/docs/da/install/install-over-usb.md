---
title: Installér via USB
description: Installér panelappen fra din browser med et USB-kabel, før panelet kommer op på væggen.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Installér panelappen fra din browser med et USB-kabel. Du behøver ikke at slå fejlretning via netværk (ADB) til på panelet.

Hvis panelet er fast tilsluttet elnettet, skal du slå gruppen fra i eltavlen, før du tager panelet ned fra væggen. Lad gruppen være slået fra, så længe panelet er sluttet til en computer.

På en Sonoff NSPanel Pro 120P kan brug af USB slette panelets apps og indstillinger, så [prøv først via netværket](/da/hardware/panels/sonoff/#gaining-adb-and-root-access).

<a id="what-you-need"></a>

## Det skal du bruge

- [Panel Assistant-integrationen](/da/home-assistant/custom-integration/) og en administratorkonto i Home Assistant.
- Chrome, Edge eller en anden Chromium-baseret browser. Firefox og Safari virker ikke.
- Et USB-kabel, der kan overføre data. Nogle kabler leverer kun strøm.
- [**USB-fejlretning** slået til](/da/install/prepare-a-panel/#1-developer-options-and-debugging-are-on) i panelets udviklerindstillinger.
- Adgang til USB-porten, som kan sidde inde i kabinettet. Se [hardwaresiden](/da/hardware/) for din model, eller spørg sælgeren. Hvis der står på siden, at adgang via USB ikke er bekræftet, skal du bede leverandøren om en vejledning, før du installerer.

<a id="it-starts-inside-home-assistant"></a>

## Det starter i Home Assistant

1. Hvis panelet er fast tilsluttet elnettet, skal du kontrollere, at gruppen er slået fra i eltavlen. Slut panelet til den computer, hvor browseren kører, ikke til Home Assistant-serveren.
2. Gå til **Indstillinger**, **Enheder & tjenester**, **Tilføj integration** i Home Assistant, og vælg **Panel Assistant**.
3. Vælg **Installér via USB på denne computer** og derefter **Åbn USB-installationsprogrammet**.
4. Behold den anbefalede version, og tryk på **Fortsæt**.
5. Et nyt vindue åbnes. Hold vinduet åbent, lad kablet være tilsluttet, og sørg for, at der er adgang til Home Assistant, indtil installationsprogrammet melder, at installationen er færdig.
6. Tryk på **Find mit panel**, og vælg panelet på listen.
7. Hvis panelet beder om tilladelse til USB-fejlretning, skal du markere **Tillad altid fra denne computer** og godkende anmodningen.
8. Bekræft installationen, når du bliver bedt om det.
9. Hvis panelet ikke er tilsluttet Wi-Fi, skal du vælge dit netværk i installationsprogrammet. Hvis installationsprogrammet i stedet åbner panelets Wi-Fi-indstillinger, skal du oprette forbindelse der. Du kan springe dette over og oprette forbindelse senere, men opsætningen kræver en forbindelse.

Når computeren og panelet er på samme netværk, åbner installationsprogrammet automatisk panelets opsætningsguide. Hvis installationsprogrammet stopper eller melder, at panelet er logget ind på en anden Home Assistant, skal du følge de viste anvisninger. Afslut opsætningen på panelets skærm, hvis du bliver bedt om det.

<a id="if-something-goes-wrong"></a>

## Hvis noget går galt

- **Panelet er ikke på listen:** Kontrollér, at USB-fejlretning er slået til, og prøv derefter et andet kabel. Tryk på **Find mit panel** igen.
  - I Windows kan en manglende USB-driver også forhindre panelet i at blive vist på listen. Mac- og Linux-computere behøver normalt ikke en særskilt driver.
- **Kablet blev trukket ud:** Sæt det i igen, og vent, til panelet er startet. Hvis du bliver bedt om at prøve igen, skal du trykke på **Prøv igen** og derefter **Find mit panel**.
- **Installationsvinduet blev lukket:** Åbn det igen fra Home Assistant i samme browser, og vælg samme version. Hvis installationsprogrammets kontroller lykkes, fortsætter installationen fra det senest gemte trin.

<a id="afterwards"></a>

## Bagefter

Hvis du sprang Wi-Fi over, skal du åbne **Netværksindstillinger** på panelets skærm eller panelets egen app Indstillinger. Opret forbindelse til dit netværk der.

Hvis panelet ikke vises i Home Assistant efter opsætningen, skal du vælge **Tilføj integration** og **Panel Assistant** igen. Vælg derefter **Tilføj et panel på dit netværk**, og indtast [panelets adresse](/da/install/installing-ha-paneld/#over-the-network).

Du kan køre USB-installationsprogrammet igen på et panel, hvor appen allerede er installeret, men det opdaterer ikke appen. Se [Opdateringer og gendannelse](/da/manage/updates-and-recovery/) for at opdatere.
