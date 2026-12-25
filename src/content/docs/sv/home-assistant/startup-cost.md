---
title: Tidsåtgång vid start
description: Hur mycket Panel Assistant förlänger starten av Home Assistant och hur du ser tiden i ditt eget system.
sourceCommit: ddc350b75d2afec0254271654c0983d1ed5056ff
---

I tester där alla paneler svarade tog Panel Assistant 1.1 mellan 0,3 och 0,4 s av Home Assistants starttid. En panel som hängt sig kan fördröja uppstarten med cirka 2,6 s, eller 11,7 s i version 1.0. Fler paneler gör nästan ingen skillnad.

<a id="see-your-own-setup-time"></a>

## Se hur lång tid uppstarten tar hos dig

Det här kräver Panel Assistant 1.1. Lägg till följande i `configuration.yaml`:

```yaml
logger:
  logs:
    custom_components.panel_assistant: info
```

Starta om Home Assistant. Öppna **Inställningar → System → Loggar** och välj **Visa råloggar** i menyn. Raden med `Panel Assistant set up in` visar:

- Panel Assistants egen uppstartstid
- antalet paneler
- uppstartstiden för den långsammaste panelen
- hur många paneler som inte svarade i tid

<a id="what-it-costs"></a>

## Så lång tid tar det

| Paneler | Alla paneler svarar | Panelerna är på men appen körs inte | Panelerna har hängt sig |
| ------- | ------------------- | ----------------------------------- | ----------------------- |
| 1       | 0,3 s               | 0,1 s                               | 2,6 s                   |
| 10      | 0,3 s               | 0,1 s                               | 2,6 s                   |
| 30      | 0,4 s               | 0,2 s                               | 2,6 s                   |

Siffrorna gäller Panel Assistant 1.1 med simulerade paneler. Varje värde är medianen av tre starter av en ny Home Assistant-installation.

Avstängda paneler ingick inte i mätningarna. Räkna med en väntetid på upp till 2,5 s, precis som för en panel som hängt sig.

En stor Home Assistant-installation med cirka 200 integrationer och tio paneler rapporterade 8,3 s medan en av panelerna höll på att starta om. Det var ett utvecklingsbygge av 1.1 från tiden innan arbetet med att korta uppstartstiden började.

<a id="when-a-panel-does-not-answer"></a>

## När en panel inte svarar

Panel Assistant 1.1 väntar högst 2,5 s på panelens första svar och fortsätter sedan utan det. Panelens entiteter uppdateras så snart den svarar.
