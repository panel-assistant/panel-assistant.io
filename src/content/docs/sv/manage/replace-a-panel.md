---
title: Byt ut en trasig panel
description: Ersätt en trasig väggpanel med en ny och behåll dina entitets-ID:n, din historik och de flesta automatiseringar.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

En ny panel kan använda den gamla panelens entitets-ID:n. Då fortsätter dina instrumentpaneler och de flesta automatiseringar att fungera och historiken bevaras.

:::caution
Ta inte bort den gamla panelen än. I Panel Assistant 1.0 tas även säkerhetskopiorna bort när du tar bort panelen.
:::

Är du osäker på om panelen är trasig? Prova först att [få igång en panel som har hängt sig](/sv/hardware/guides/rescue-a-stuck-panel/).

<a id="let-the-new-panel-take-over"></a>

## Låt den nya panelen ta över

Från och med Panel Assistant 1.1.0-rc2 kan en ny panel ta över den gamla panelens namn, område, entiteter, historik och automatiseringar.

1. Stäng av den gamla panelen. Om den är fast ansluten till elnätet bryter du strömmen med säkringen innan du byter panel.
2. Vänta tills den gamla panelen visas som otillgänglig i Home Assistant.
3. [Lägg till den nya panelen](/sv/install/installing-ha-paneld/) via nätverket. Vid frågan **Ersätter den här panelen en annan panel?** väljer du den gamla panelen och bekräftar.
4. Öppna **Alla paneler**, **Säkerhetskopior** i sidofältet i Panel Assistant. På panelens kort återställer du en säkerhetskopia från tiden före bytet. I [steg 6](#6-restore-the-settings) står det när du kan hoppa över det här.

Om Home Assistant inte ställer den frågan eller om du installerar via USB följer du i stället de numrerade avsnitten nedan.

<a id="1-write-down-its-details"></a>

## 1. Anteckna uppgifterna om panelen

Gå till den gamla panelens enhetssida i Home Assistant och anteckna:

- panelens namn och område samt de entitets-ID:n du använder, som du hittar i respektive entitets inställningar
- de automatiseringar, skript och scener som visas där
- vilka entiteter du har bytt namn på, dolt eller aktiverat, vilka reläer som visas som lampor, lås eller fläktar samt vilka hjälpare du har

Har du redan tagit bort panelen? Öppna dina automatiseringar, skript och instrumentpanelskort i redigeringsläge för att hitta panelens entitets-ID:n. Anteckna vilka som visar en okänd enhet.

<a id="2-save-its-last-backup"></a>

## 2. Spara den senaste säkerhetskopian

Hoppa över det här steget i Panel Assistant 1.1. Säkerhetskopiorna finns kvar i 30 dagar efter att du har tagit bort panelen.

I 1.0 kopierar du mappen `panel_assistant/backups` från konfigurationsmappen i Home Assistant till din dator. Du kan använda en fildelningsapp från **Inställningar**, **Appar**. Håll kopian privat eftersom den innehåller inloggningsuppgifter.

Saknar du en säkerhetskopia? Du kan göra om inställningarna manuellt.

<a id="3-delete-the-old-panel"></a>

## 3. Ta bort den gamla panelen

Gå till **Inställningar**, **Enheter och tjänster**, **Panel Assistant**. Öppna menyn med tre punkter för den gamla panelen och välj **Ta bort**.

<a id="4-add-the-new-panel"></a>

## 4. Lägg till den nya panelen

Om panelen är ansluten till elnätet ska du slå av säkringen innan du byter panel. [Lägg sedan till den nya panelen](/sv/install/installing-ha-paneld/). Gör så här i installationsguiden:

- **Visningsnamn:** använd namnet i de gamla entitets-ID:na. I `sensor.hallway_wall_panel_temperature` är området Hallway och namnet Wall Panel.
- **Område:** välj det gamla området bara om det står före hela namnet i de gamla ID:na. I `sensor.porch_panel_temperature` är namnet Porch Panel utan något område. Lämna annars fältet tomt både här och i det sista fönstret i Home Assistant och ange området efter steg 6.

<a id="5-check-the-entity-ids"></a>

## 5. Kontrollera entitets-ID:na

Om de skiljer sig från dina anteckningar öppnar du den nya panelens enhetssida:

1. Ange området om det saknas, såvida du inte skulle lämna fältet tomt enligt steg 4.
2. Öppna menyn med tre punkter och välj **Återskapa entitets-ID:n**. De nya ID:na visas innan något ändras.
3. Om du då får tillbaka fler av dina gamla ID:n väljer du **Uppdatera**. Välj annars **Avbryt**.
4. Ändra de ID:n som fortfarande skiljer sig åt i respektive entitets inställningar.

<a id="6-restore-the-settings"></a>

## 6. Återställ inställningarna

Hoppa över det här steget om den nya panelen är av en annan modell och du valde den gamla panelens maskinvaruprofil manuellt.

- **1.1:** öppna **Alla paneler**, **Säkerhetskopior** i sidofältet i Panel Assistant. Välj **Återställ från en annan panel** på den nya panelens kort. Om alternativet eller den gamla panelen saknas gör du inställningarna manuellt.
- **1.0:** välj den nya panelen i sidofältet i Panel Assistant och sedan **Installera**. Under **Säkerhetskopiering och återställning** väljer du den senaste filen där förhandsgranskningen visar den gamla panelen och sedan **Återställ det här paketet nu**.

<a id="7-redo-the-rest"></a>

## 7. Gör om resten

När du tar bort den gamla panelen tar Home Assistant även bort följande:

- namn, ikoner och etiketter som du har gett entiteterna samt inställningar för vilka entiteter du har dolt eller aktiverat
- dina val av vad Assist får använda, så kontrollera att inget privat blir tillgängligt igen
- reläer som visas som lampor, lås eller fläktar samt vissa hjälpare

Automatiseringar och skript som använder panelen som enhet slutar också fungera, vissa **utan att du får någon varning**. Öppna dem ett i taget, välj den nya panelen och spara.
