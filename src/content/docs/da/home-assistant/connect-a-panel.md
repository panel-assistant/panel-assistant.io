---
title: Forbind et panel
description: Sådan får du dit betjeningspanel vist på panelet, og sådan vises panelets egen hardware i Home Assistant.
---

Et panel, som er tilføjet til Home Assistant, forbinder sig på to måder. Den ene viser et betjeningspanel på skærmen. Den anden gør panelets egen hardware tilgængelig som entiteter.

## Betjeningspanelet på skærmen

Du vælger betjeningspanelet i panelets opsætningsguide, når du tilføjer panelet. Hvis du vil ændre det senere, skal du åbne panelets enhedsside i Home Assistant og vælge **Besøg**. Det åbner panelets statusside, hvor du kan vælge et andet betjeningspanel. Panelet indlæser selv det valgte betjeningspanel. Når [entitetsfilteret er slået til](/da/manage/performance/), lærer det, hvilke entiteter betjeningspanelet bruger, og beder kun Home Assistant om dem. På siden [Indbygget visningsmotor](/da/manage/built-in-renderer/) kan du læse, hvordan betjeningspanelet indlæses, og hvad panelet gør, hvis det ikke kan indlæses.

## Panelets hardware i Home Assistant

Skærm, LED’er, knapper, sensorer og relæer på din model vises i Home Assistant som entiteter på panelets enhed. En fysisk knap kan dermed udløse en automatisering, og en LED kan vise en vilkårlig tilstand. Hvilke entiteter du får, afhænger af modellens hardwareprofil. [Hardwaresiderne](/da/hardware/) viser, hvad hvert panel gør tilgængeligt.

## Panelets statusside

Vælg **Besøg** på panelets enhedsside i Home Assistant for at åbne panelets statusside. Hvert panel stiller siden til rådighed på dit lokale netværk, som standard på port **8888** (f.eks. `http://<panel>:8888/`). Her kan du vælge betjeningspanel, se hvad panelet laver og læse diagnoserapporten. Siden er beregnet til et hjemmenetværk, du har tillid til. Giv derfor adgang til den på samme vilkår som adgang til selve panelet. [API-opslagsværket](/da/reference/api/) og [sikkerhedsdokumentationen](/da/reference/security/) beskriver funktionerne og sikkerhedsmodellen.
