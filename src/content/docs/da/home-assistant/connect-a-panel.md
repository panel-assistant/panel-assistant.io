---
title: Forbind et panel
description: Sådan får du dit betjeningspanel vist på panelet, og sådan vises panelets egen hardware i Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

<a id="choose-the-dashboard"></a>

## Vælg betjeningspanel

Sådan ændrer du det betjeningspanel, du valgte under opsætningen:

1. Åbn **Indstillinger → Enheder og tjenester → Panel Assistant** i Home Assistant, og vælg panelets enhed.
2. Vælg **Besøg**.
3. Åbn fanen **Konfigurer**.
4. Vælg et andet betjeningspanel under **Startbetjeningspanel**.

Hvis betjeningspanelet ikke indlæses, kan du se [Opstart og gendannelse](/da/manage/built-in-renderer/#startup-and-recovery). Hvis det er langsomt, kan du se [Ydeevne](/da/manage/performance/). Hvis du vil ændre den Home Assistant-konto, panelet bruger, kan du se [Panelkonto](/da/manage/panel-security/).

<a id="use-the-panels-hardware"></a>

## Brug panelets hardware

Skærm, LED’er, knapper, sensorer og relæer på din model vises som entiteter på panelets enhed. Du kan bruge dem i automatiseringer. [Hardwaresiderne](/da/hardware/) viser, hvilken hardware hvert panel har.

<a id="open-the-status-page"></a>

## Åbn statussiden

**Besøg** åbner statussiden i sidepanelet i Panel Assistant. Her kan du se, hvad panelet laver, læse diagnoserapporten og finde fanen **Konfigurer**.

Hvert panel stiller også siden til rådighed på dit lokale netværk, som standard på `http://<panel>:8888/`. Erstat `<panel>` med panelets adresse fra routerens enhedsliste. Når Home Assistant ikke kan få forbindelse til panelet, linker **Besøg** i stedet til denne lokale side.

Siden er beregnet til et [hjemmenetværk, du har tillid til](/da/reference/security/). Betragt adgang til siden som adgang til selve panelet.
