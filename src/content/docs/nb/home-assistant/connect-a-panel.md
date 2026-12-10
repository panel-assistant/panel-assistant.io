---
title: Koble til et panel
description: Vis dashbordet på panelet og se hvordan panelets egen maskinvare vises i Home Assistant.
---

Et panel du har lagt til, kobler seg til Home Assistant på to måter. Den ene viser dashbordet på skjermen. Den andre gjør panelets egen maskinvare tilgjengelig som entiteter.

## Dashbordet på skjermen

Du velger dashbord i panelets oppsettsveiviser når du legger til panelet. Hvis du vil bytte senere, velger du **Besøk** (Visit) på panelets enhetsside i Home Assistant for å åpne statussiden og velge et annet dashbord. Panelet laster dashbordet selv. Når [entitetsfilteret er aktivert](/nb/manage/performance/), lærer panelet hvilke entiteter dashbordet bruker, og ber bare Home Assistant om disse. Se [den innebygde dashbordvisningen](/nb/manage/built-in-renderer/) for hvordan panelet laster dashbordet og hva det gjør hvis innlastingen mislykkes.

## Maskinvaren til panelet i Home Assistant

Skjermen, LED-lysene, knappene, sensorene og releene som finnes på modellen din, vises som entiteter på panelets enhet i Home Assistant. Da kan en fysisk knapp utløse en automasjon, og et LED-lys kan vise tilstanden du velger. Hvilke entiteter du får, avhenger av modellens maskinvareprofil. [Maskinvaresidene](/nb/hardware/) viser hva hvert panel gjør tilgjengelig.

## Statussiden til panelet

Velg **Besøk** (Visit) på panelets enhetsside i Home Assistant for å åpne statussiden. Hvert panel leverer denne siden på lokalnettet, som standard på port **8888** (for eksempel `http://<panel>:8888/`). Her velger du dashbord, ser hva panelet gjør og leser diagnoserapporten. Siden er laget for et hjemmenettverk du stoler på, så behandle tilgangen til den som tilgangen til selve panelet. [API-referansen](/nb/reference/api/) og [sikkerhetsreferansen](/nb/reference/security/) beskriver funksjonene og tillitsmodellen.
