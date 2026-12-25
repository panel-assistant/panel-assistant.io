---
title: Koble til et panel
description: Vis dashbordet på panelet og se hvordan panelets egen maskinvare vises i Home Assistant.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

<a id="choose-the-dashboard"></a>

## Velg dashbord

Slik bytter du dashbordet du valgte under oppsettet:

1. Åpne **Innstillinger → Enheter og tjenester → Panel Assistant** i Home Assistant og velg panelets enhet.
2. Velg **Besøk**.
3. Åpne fanen **Konfigurer**.
4. Velg et annet dashbord under **Hoveddashbord**.

Hvis dashbordet ikke lastes inn, se [Oppstart og gjenoppretting](/nb/manage/built-in-renderer/#startup-and-recovery). Hvis det er tregt, se [ytelse](/nb/manage/performance/). Hvis du vil bytte Home Assistant-kontoen panelet bruker, se [Panelkonto](/nb/manage/panel-security/).

<a id="use-the-panels-hardware"></a>

## Bruk panelets maskinvare

Skjermen, LED-lysene, knappene, sensorene og releene som finnes på modellen din, vises som entiteter på panelets enhet. Du kan bruke dem i automasjoner. [Maskinvaresidene](/nb/hardware/) viser hvilken maskinvare hvert panel har.

<a id="open-the-status-page"></a>

## Åpne statussiden

**Besøk** åpner statussiden i sidepanelet til Panel Assistant. Der ser du hva panelet gjør, diagnoserapporten og fanen **Konfigurer**.

Hvert panel gjør også denne siden tilgjengelig på lokalnettet, som standard på `http://<panel>:8888/`. Erstatt `<panel>` med panelets adresse fra enhetslisten på ruteren. Når Home Assistant ikke får kontakt med panelet, lenker **Besøk** til denne lokale siden i stedet.

Siden er laget for et [hjemmenettverk du stoler på](/nb/reference/security/). Behandle tilgang til siden som tilgang til selve panelet.
