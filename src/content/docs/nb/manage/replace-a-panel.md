---
title: Bytt ut et ødelagt panel
description: Bytt ut et veggpanel som ikke virker, og behold entitets-ID-ene, historikken og de fleste automatiseringene dine.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Et nytt panel kan bruke entitets-ID-ene til det gamle. Da fungerer dashbordene og de fleste automatiseringene dine som før, og historikken videreføres.

:::caution
Ikke slett det gamle panelet ennå. I Panel Assistant 1.0 slettes også sikkerhetskopiene når du sletter panelet.
:::

Usikker på om panelet er ødelagt? Prøv først [Få i gang et panel som har låst seg](/nb/hardware/guides/rescue-a-stuck-panel/).

<a id="let-the-new-panel-take-over"></a>

## La det nye panelet ta over

Fra og med Panel Assistant 1.1.0-rc2 kan et nytt panel overta det gamle panelets navn, område, entiteter, historikk og automatiseringer.

1. Slå av det gamle panelet. Hvis det er fast tilkoblet strømnettet, slår du av sikringen før du bytter panel.
2. Vent til det gamle panelet vises som utilgjengelig i Home Assistant.
3. [Legg til det nye panelet](/nb/install/installing-ha-paneld/) over nettverket. Ved spørsmålet **Erstatter dette panelet et annet?** velger du det gamle panelet og bekrefter.
4. Åpne **Alle paneler**, **Sikkerhetskopier** i sidepanelet i Panel Assistant. På panelets kort gjenoppretter du en sikkerhetskopi fra før byttet. Se [trinn 6](#6-restore-the-settings) for å finne ut når du kan hoppe over dette.

Hvis Home Assistant ikke stiller dette spørsmålet, eller hvis du installerer via USB, følger du i stedet de nummererte avsnittene nedenfor.

<a id="1-write-down-its-details"></a>

## 1. Noter opplysningene om panelet

Gå til enhetssiden for det gamle panelet i Home Assistant og noter:

- navnet, området og entitets-ID-ene du bruker. Du finner ID-ene i innstillingene for hver entitet
- automatiseringene, skriptene og scenene som er oppført der
- entitetene du har gitt nytt navn, skjult eller aktivert, releer som vises som lys, lås eller vifte, og hjelpere

Har du allerede slettet panelet? Rediger automatiseringene, skriptene og dashbordkortene dine for å finne entitets-ID-ene. Noter hvilke som viser en ukjent enhet.

<a id="2-save-its-last-backup"></a>

## 2. Ta vare på den siste sikkerhetskopien

I Panel Assistant 1.1 kan du hoppe over dette trinnet. Sikkerhetskopiene beholdes i 30 dager etter at du har slettet panelet.

I 1.0 kopierer du mappen `panel_assistant/backups` fra konfigurasjonsmappen til Home Assistant til datamaskinen din. Du kan bruke en fildelingsapp fra **Innstillinger**, **Apper** til dette. Hold kopien privat, siden den inneholder påloggingsopplysninger.

Har du ingen sikkerhetskopi? Du kan velge innstillingene på nytt manuelt.

<a id="3-delete-the-old-panel"></a>

## 3. Slett det gamle panelet

Gå til **Innstillinger**, **Enheter og tjenester**, **Panel Assistant**. Åpne menyen med tre prikker for det gamle panelet og velg **Slett**.

<a id="4-add-the-new-panel"></a>

## 4. Legg til det nye panelet

Hvis panelet er koblet til strømnettet, må du slå av sikringen før du bytter panel. [Legg deretter til det nye panelet](/nb/install/installing-ha-paneld/). I oppsettsveiviseren gjør du følgende:

- **Visningsnavn:** Bruk navnet i de gamle entitets-ID-ene. I `sensor.hallway_wall_panel_temperature` er området Hallway og navnet Wall Panel.
- **Område:** Velg det gamle området bare hvis det står foran hele navnet i de gamle ID-ene. I `sensor.porch_panel_temperature` er navnet Porch Panel, uten område. Ellers lar du feltet stå tomt både her og i det siste vinduet i Home Assistant og angir området etter trinn 6.

<a id="5-check-the-entity-ids"></a>

## 5. Sjekk entitets-ID-ene

Hvis ID-ene avviker fra det du noterte, åpner du enhetssiden for det nye panelet:

1. Angi området hvis det mangler, med mindre du fikk beskjed i trinn 4 om å la feltet stå tomt.
2. Åpne menyen med tre prikker og velg **Opprett entitets-ID-er på nytt**. Du får se de nye ID-ene før noe endres.
3. Hvis dette gir deg tilbake flere av de gamle ID-ene, velger du **Oppdater**. Hvis ikke, velger du **Avbryt**.
4. Endre ID-ene som fortsatt avviker, i innstillingene for hver entitet.

<a id="6-restore-the-settings"></a>

## 6. Gjenopprett innstillingene

Hopp over dette hvis det nye panelet er av en annen modell og du valgte maskinvareprofilen til det gamle panelet manuelt.

- **1.1:** Åpne **Alle paneler**, **Sikkerhetskopier** i sidefeltet i Panel Assistant. Velg **Gjenopprett fra et annet panel** på kortet til det nye panelet. Hvis dette valget eller det gamle panelet mangler, velger du innstillingene manuelt.
- **1.0:** Velg det nye panelet i sidefeltet i Panel Assistant og deretter **Installer**. Under **Sikkerhetskopiering og gjenoppretting** velger du den nyeste filen som viser det gamle panelet i forhåndsvisningen. Velg deretter **Gjenopprett denne pakken nå**.

<a id="7-redo-the-rest"></a>

## 7. Sett opp resten på nytt

Home Assistant sletter følgende sammen med det gamle panelet:

- navn, ikoner og etiketter du ga entitetene, og opplysninger om hvilke entiteter du skjulte eller aktiverte
- valgene dine for hva Assist får bruke, så sjekk at ingenting privat blir tilgjengelig igjen
- releer som vises som lys, lås eller vifte, og enkelte hjelpere

Automatiseringer og skript som bruker panelet som en enhet, slutter også å fungere, noen **uten at du får noe varsel**. Åpne hver enkelt, velg det nye panelet og lagre.
