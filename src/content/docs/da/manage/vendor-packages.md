---
title: Leverandørpakker
description: Sådan forhindrer du udvalgte leverandørapps i at starte, når panelet tændes, og lægge et vindue oven på dit betjeningspanel. Ændringerne kan fortrydes.
---

Efter en firmwareopdatering kan en leverandørapp starte automatisk og lægge en svævende widget oven på dit betjeningspanel. På Sonoff NSPanel Pro 120 medførte en firmwareopdatering f.eks., at `com.eWeLinkControlPanel` startede automatisk og lagde en betjeningswidget oven på alt andet, panelet viste. Panelappen kan begrænse den slags pakker, men kun dem, du vælger.

<a id="what-it-does"></a>

## Sådan virker det

Panelappen udfører tre handlinger i baggrunden, som kræver udvidede rettigheder. Den venter med at anvende dine valg, til førstegangsopsætningen er færdig. Ved opstart anvender appen de gemte valg igen for de pakker, der kan begrænses, hvis root eller root-hjælperen er tilgængelig.

| Trin                       | Mekanisme                                   | Virkning                                                                                        |
| -------------------------- | ------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Gennemtving stop           | `am force-stop <pkg>`                       | Stopper appen og fjerner en eventuel svævende widget fra den.                                   |
| Slå automatisk start fra   | `pm disable-user --user 0 <pkg>`            | Forhindrer appen i at starte ved næste opstart af panelet. Kan fortrydes med `pm enable <pkg>`. |
| Blokér overlejrede vinduer | `appops set <pkg> SYSTEM_ALERT_WINDOW deny` | Fjerner appens tilladelse til at vise et svævende vindue oven på betjeningspanelet.             |

Alle tre handlinger kræver **root eller [root-hjælperen](https://github.com/panel-assistant/android/blob/main/helper/README.md)**. På paneler som [Tuya TPA10](/da/hardware/panels/tuya/tpa10/) (vejledning på engelsk), hvor appen ikke har direkte root-adgang, kører en fungerende hjælper kommandoerne `STOP`, `DISABLE` og `OVERLAY`.

<a id="using-it"></a>

## Brug funktionen

Administrér leverandørpakker på fanen **Installér** i panelets egen webgrænseflade. Det kan være relevant, når du sætter et panel op eller efter en firmwareopdatering.

Åbn panelets adresse direkte, f.eks. `http://<panel-ip>:8888/install` med standardporten. **Besøg** på panelets enhedsside i Home Assistant kan åbne panelets webgrænseflade eller dets side i Panel Assistants sidebjælke. Åbn **Installér** i panelets webgrænseflade, og find kortet **Leverandørpakker**.

Tryk på **Find en pakke …** for at se panelets apps i grupper, som gør det lettere at vælge:

- **Anbefalet til dette panel** viser firmwareapps, som hardwareprofilen har markeret. NSPanel Pro-profilen omfatter `com.eWeLinkControlPanel`, som vises, hvis pakken er installeret og kan begrænses. Hvert punkt har mærkater, f.eks. **producent** (`vendor`) for panelproducentens apps, `chipset` for chipproducentens fabriks- og testapps, **overlejring** (`overlay`) eller `boot`. En kort note fra profilen forklarer, hvorfor pakken er med.
- **Andre apps** viser apps på panelet uden for Androids kerne. På et panel uden en kendt profil kan du her finde leverandørapps, der har en genvej i appmenuen eller tilladelse til at vise overlejrede vinduer. Hvis en pakke ikke står på listen, kan du indtaste navnet direkte.
- **Bruger mest CPU** viser de pakker, der i øjeblikket bruger mest CPU. Beskyttede pakker vises til orientering uden handlingsknap. Begræns kun en pakke, du genkender.

Vælg **Begræns** for en pakke, der kan begrænses, eller indtast pakkenavnet, hvis du kender det. Hvis **Begræns alle anbefalede apps** vises, vælger knappen de anbefalede pakker, der er installeret og kan begrænses på dit panel. Valgene gemmes med det samme. Kortet viser de valgte pakker med en **Genaktivér**-knap ud for hver. Pakkevælgeren tilbyder også **Genaktivér** for pakker, der allerede er deaktiveret, og som funktionen må håndtere.

Ved en ny opsætning er ingen pakker valgt. Uden root eller hjælperen er kortet synligt, men låst, og det forklarer, hvilken adgang der mangler. I panelapp 1.0.7 skal du godkende handlingerne <span lang="en">**Tame**, **Tame all recommended**</span> og <span lang="en">**Re-enable**</span> på selve panelet, hvis tilstanden <span lang="en">**Hardened**</span> er slået til, og du åbner panelets webadresse fra en anden enhed. I den version hedder fanen og kortet <span lang="en">**Install**</span> og <span lang="en">**Vendor packages**</span>.

<a id="safety"></a>

## Sikkerhed

- **Ændringen kan fortrydes.** Brug **Genaktivér**. En begrænset pakke forbliver installeret med sine data. App- og firmwareopdateringer kan ændre, hvilke pakker der findes. Når panelappen bevarer sine indstillinger, bevarer den også dine valg.
- **Kritiske pakker afvises.** Appen beskytter systemets brugerflade, Indstillinger, telefoni, Androids grundsystem og selve Panel Assistant. Root-hjælperen afviser også at stoppe eller deaktivere disse pakker.
- **Genaktivering bevarer den gemte tilladelse.** Når du genaktiverer en pakke, som panelappen har begrænset, forsøger appen at gendanne den tilladelse til overlejrede vinduer, som den registrerede, før pakken blev begrænset. Hvis gendannelsen mislykkes, beholder appen den gemte tilladelse til næste forsøg. Hvis pakken er deaktiveret på anden måde og ikke har en gemt tilladelse, forsøger **Genaktivér** kun at aktivere pakken.

:::caution
Du vælger selv, hvilke pakker der skal deaktiveres. Hold dig til leverandørsoftware, du genkender. Hvis du deaktiverer den app, du bruger som startskærm, kan panelet blive svært at betjene på selve skærmen. Hvis du stadig kan åbne panelets webgrænseflade, kan du vælge **Genaktivér** på kortet **Leverandørpakker**. Lad pakken være, hvis du er i tvivl.
:::
