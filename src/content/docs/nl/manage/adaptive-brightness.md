---
title: Adaptieve helderheid
description: Laat het paneel het lichtpatroon in de ruimte leren kennen en zelf de schermhelderheid instellen, zonder automatisering in Home Assistant.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

Adaptieve helderheid leert het normale patroon van het omgevingslicht rond het paneel kennen en past de schermhelderheid daarop aan. Deze functie staat standaard uit.

<a id="turn-it-on"></a>

## Schakel adaptieve helderheid in

1. Selecteer **Bezoeken** op de apparaatpagina van het paneel in Home Assistant en open vervolgens **Configureren**.
2. Zoek de kaart **Weergave**. Zie je daar geen **Omgevingslichtbron**, kies dan bovenaan de pagina **Geavanceerd**.
3. Laat **Omgevingslichtbron** leeg om de eigen lichtsensor van het paneel te gebruiken. Ontbreekt die sensor, is hij ongeschikt of staat een andere sensor op een betere plek, kies dan de verlichtingssterkte-entiteit van een andere sensor uit Home Assistant.
4. Schakel **Automatische helderheid** in.

Zonder werkende lichtbron is adaptieve helderheid niet beschikbaar. Voor het wijzigen van de schermhelderheid is geen roottoegang nodig, maar of het paneel de eigen lichtsensor kan uitlezen, kan per model verschillen.

![Het tabblad Configureren van de webinterface van het paneel, met de kaart Weergave waarop de omgevingslichtbron, Automatische helderheid, Minimumniveau, Maximumniveau, Gevoeligheid en de grafiek met het aangeleerde dagelijkse lichtpatroon worden getoond](/screenshots/ui-configure-dark.png)

Het paneel leert aan de hand van maximaal zeven dagen aan metingen hoeveel licht er op elk tijdstip van de dag normaal is. Bij een Home Assistant-entiteit kan het paneel starten met maximaal zeven dagen aan meetgegevens uit de geschiedenis van die entiteit.

<a id="tune-it"></a>

## Stel de regeling af

Deze geavanceerde instellingen verschijnen zodra **Automatische helderheid** is ingeschakeld. Zie je ze niet, kies dan bovenaan de pagina **Geavanceerd**.

- **Minimumniveau** bepaalt het laagste niveau dat de automatische regeling kiest, van 4% tot 99%. Verhoog het als het scherm te donker wordt.
- **Maximumniveau** begrenst de automatische helderheid. Kies een waarde van 5% tot 100% die hoger is dan het ingestelde minimum. Verlaag het als het scherm te helder wordt.
- **Gevoeligheid** staat standaard op 50% en bepaalt hoe sterk het scherm reageert als het licht langdurig of plotseling afwijkt van het gebruikelijke niveau. Verlaag de gevoeligheid als de schermhelderheid plotseling verandert wanneer een lamp aangaat. Bij 0% volgt het scherm alleen het aangeleerde patroon.

Geen van beide niveaus beperkt de handmatige helderheid. Tijdens de eerste opwarmfase volgt het scherm het gemeten licht, ongeacht de instelling **Gevoeligheid**.

De grafiek over zeven dagen toont het waargenomen bereik, het aangeleerde basisniveau en het voorgestelde niveau.

<a id="change-brightness-by-hand"></a>

## Wijzig de helderheid handmatig

Na een handmatige wijziging heeft de automatische regeling eerst weinig invloed. Na vier uur heeft de regeling geleidelijk de volledige controle terug. Selecteer **Volledig automatisch hervatten** in **Configureren** om de automatische regeling meteen volledig te herstellen.

<a id="start-learning-again"></a>

## Laat het paneel opnieuw leren

Selecteer **Geleerde geschiedenis resetten** naast **Volledig automatisch hervatten** nadat je het paneel hebt verplaatst. Doe hetzelfde als de afgelopen week niet meer representatief is voor de ruimte.

Na je bevestiging verwijdert het paneel de zeven dagen aan lichtmetingen voor de huidige lichtbron, locatie en tijdzone. De lichtbron en de instelling **Automatische helderheid** blijven ongewijzigd.

Als je de lichtbron wijzigt, begint het paneel een afzonderlijke geschiedenis. Dat gebeurt ook bij een wezenlijke wijziging van de locatie of tijdzone in Home Assistant.

<a id="use-it-from-home-assistant"></a>

## Bediening via Home Assistant

Als je paneel `switch.<panel>_auto_brightness` beschikbaar stelt, schakel je daarmee adaptieve helderheid in en uit. Een wijziging van `light.<panel>_screen` telt als een handmatige wijziging.
