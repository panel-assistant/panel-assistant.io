---
title: Spraakassistent
description: Gebruik de microfoon van je paneel als spraakassistent voor Home Assistant Assist. Activeringswoorden, pipelines, aankondigingen en problemen oplossen.
sourceCommit: 1969c9acf0faa42c05410c5b96af34f9e6b10eb4
---

Een paneel met microfoon kan dienen als spraakassistent voor Home Assistant [Assist](https://www.home-assistant.io/voice_control/). Het luistert naar een activeringswoord, streamt je opdracht naar Home Assistant en spreekt het antwoord uit via de luidspreker. Je hoeft geen afzonderlijk apparaat toe te voegen. De spraakassistent verschijnt als entiteit `assist_satellite.<panel>` op het bestaande Home Assistant-apparaat van het paneel en de audio gaat via dezelfde verbinding die het paneel al gebruikt.

:::note
De kaart Spraak wordt aangeboden als het apparaatprofiel een microfoon vermeldt, of als Android een ingebouwde microfoon meldt op een paneel waarvan het profiel dit niet specificeert. Een ongeverifieerde microfoon moet door de opnamecontrole van het paneel komen voordat het luisteren begint. Een profiel dat expliciet geen microfoon aangeeft, biedt Spraak niet aan.
:::

## Inschakelen

Spraak staat bij een nieuwe installatie standaard aan als het apparaatprofiel een microfoon vermeldt. Bestaande opgeslagen instellingen blijven behouden. Op andere panelen waar de kaart Spraak wordt aangeboden, zet je **Spraakassistent** aan om hem te gebruiken. Zet hem uit als het paneel niet naar een activeringswoord moet luisteren.

1. Kies **Bezoeken** op de apparaatpagina van het paneel in Home Assistant en open **Configureren** (bijvoorbeeld `http://<panel>:8888/` met de standaardpoort).
2. Zet op de kaart **Spraak** de **Spraakassistent** aan.
3. Vink onder **Activeringswoorden** elk woord aan waarnaar het paneel moet luisteren.
4. Kies onder **Pipelines voor activeringswoorden** welke Assist-pipeline elk aangevinkt woord moet gebruiken.

Als de spraakassistent uit staat, geeft hij zijn microfoontoegang vrij. Meldt een verbonden, compatibel paneel dat de spraakassistent uit staat, dan schakelt de Panel Assistant-integratie de Assist-entiteit van dat paneel in Home Assistant uit. Een andere ingeschakelde functie, zoals kamergeluid van de camera, kan de microfoon nog gebruiken.

## Activeringswoorden en pipelines

Het paneel wordt geleverd met vier activeringswoorden: **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** en **Alexa**. Meerdere kunnen tegelijk actief zijn, elk met een andere Assist-pipeline. Zo kan het ene activeringswoord in een andere taal antwoorden of een andere gespreksagent gebruiken dan het andere. Laat je een activeringswoord op de standaardinstelling staan, dan gebruikt het de pipeline die Home Assistant op dat moment als voorkeursinstelling behandelt. Wordt een toegewezen pipeline later verwijderd, dan valt dat activeringswoord ook terug op de voorkeurspipeline.

Je kunt actieve activeringswoorden ook vanuit Home Assistant wijzigen: de instellingen van de Assist-entiteit, onder **Instellingen > Spraakassistenten** of op de apparaatpagina, tonen dezelfde lijst en schrijven wijzigingen terug naar het paneel. Welke pipeline elk woord gebruikt, stel je op de pagina Configureren van het paneel in.

De detectie van activeringswoorden draait op het paneel zelf, niet in de cloud of op je Home Assistant-server. Het paneel stuurt pas audio naar Home Assistant zodra het een activeringswoord hoort, en alleen zolang spraak-naar-tekst je opdracht nog ontvangt; het stopt zodra Home Assistant meldt dat de opdracht is afgelopen. Zolang **Opnamen vóór activering bewaren** aanstaat, stuurt het paneel ook de 3 seconden geluid vóór elke activering die een gesprek start. Zo kun je horen waarop het paneel reageerde. Zie [Opnamen vóór activering](#opnamen-vóór-activering).

Wil je een activeringswoord dat niet in de lijst staat? Zie [Eigen activeringswoorden](/nl/manage/custom-wake-words/).

## Wat het paneel toont

Een kort geluid en een rimpeling markeren het moment waarop het paneel een activeringswoord hoort. Terwijl het luistert, nadenkt of antwoordt, krijgen de schermranden een zachte, langzaam pulserende tint. De kleur geeft aan welke pipeline antwoordt: Panel Assistant kent elke pipeline een kleur toe zodra een paneel die voor het eerst gebruikt en bewaart die koppeling, zodat dezelfde pipeline op elk paneel in huis hetzelfde oogt. Je hoeft hier niets in te stellen.

Stelt de gespreksagent van de pipeline een vervolgvraag, dan begint het paneel vanzelf weer te luisteren, zonder dat je het activeringswoord hoeft te herhalen.

In Panel Assistant 1.1 kan het paneel bij een gestreamd antwoord van Home Assistant al beginnen te spreken zodra de eerste audio binnenkomt. Stelt de gespreksagent een vervolgvraag, dan luistert het paneel opnieuw zodra het antwoord is uitgesproken.

## Aankondigingen en een gesprek starten

Als de spraakassistent aan staat, spreekt `assist_satellite.announce` vanuit elke automatisering of elk script een bericht op het paneel uit, eventueel voorafgegaan door een kort geluid. `assist_satellite.start_conversation` spreekt een openingsbericht uit en luistert vervolgens naar het antwoord; Home Assistant staat dit alleen toe met een gespreksagent die zelf een gesprek kan beginnen, wat de ingebouwde Home Assistant-agent niet kan. Beide diensten vereisen een ingeschakelde spraakassistent. Op een paneel zonder microfoon of met uitgeschakelde spraakassistent kun je via de mediaspeler van het paneel elke tekst-naar-spraakstem gebruiken. Zie [Tekst-naar-spraak](/nl/manage/text-to-speech/#een-tekst-naar-spraakstem-gebruiken).

## Andere mediaspelers in de ruimte

In Panel Assistant 1.1 bevatten de paneelopties in Home Assistant de stap **Spraak**. Daar staat **Andere mediaspelers in deze ruimte zachter zetten terwijl het paneel luistert** standaard aan. Tijdens het gesprek worden spelende mediaspelers in de ruimte van het paneel zachter gezet of gedempt, ongeacht hun integratie. Daarna wordt hun vorige toestand hersteld. Alleen het paneel dat na de detectie van het activeringswoord is gekozen, zet de mediaspelers in de ruimte zachter.

## Meerdere assistenten in één kamer

Als twee apparaten binnen twee seconden hetzelfde activeringswoord melden aan Assist op dezelfde Home Assistant-installatie, negeert Assist de tweede melding. Dat geldt ook als de apparaten aan verschillende ruimtes zijn toegewezen. Geef de apparaten verschillende activeringswoorden om met je stem te kiezen welk apparaat antwoordt.

<a id="the-dashboards-own-assist-button"></a>

## De eigen Assist-knop van het dashboard

Vanaf versie 1.1 van de paneel-app kun je met de eigen Assist-knop van Home Assistant de spraakassistent van het paneel starten. Dat kan via HTTP of HTTPS als **Spraakassistent** aanstaat en de microfoon bruikbaar is. Als het paneel geen native Assist aanbiedt, opent Home Assistant zijn eigen Assist-dialoogvenster.

Voor opnamen in de browser moet Home Assistant via HTTPS worden geladen. Alleen pagina's met dezelfde oorsprong (origin) als Home Assistant kunnen de microfoon gebruiken. Sites met een andere oorsprong kunnen geen opnamen maken, zelfs als ze in het dashboard zijn ingesloten. Zolang een pagina opneemt, wordt de detectie van het activeringswoord gepauzeerd. Na afloop van de opname wordt de detectie hervat.

Wil je opnemen in de browser uitschakelen, zet dan **Dashboardmicrofoon** uit onder Configureren → Dashboard. Deze instelling geldt alleen voor opnamen in de browser.

## Instellingen

De kaart Spraak heeft naast de woordenlijst enkele afstelopties:

- **Activeringsgevoeligheid:** Laag, Normaal of Hoog. Hoog verlaagt de drempel van het model, zodat het paneel gemakkelijker ontwaakt maar ook vaker onterecht reageert; Laag vereist een duidelijkere overeenkomst.
- **Microfoonversterking (dB):** versterkt alleen de audio die voor transcriptie naar Home Assistant wordt gestuurd, nooit de audio die de activeringswoorddetectie zelf analyseert. Verhoog dit als het activeringswoord betrouwbaar werkt maar opdrachten van de andere kant van de kamer worden gemist of verkeerd verstaan.
- **Audiobron:** de Android-audiobron voor het opnemen met de microfoon. Laat deze op de standaardinstelling (`voice_recognition`) staan, tenzij je ander advies hebt gekregen.

Panel Assistant 1.1 en versie 1.1 van de paneel-app voegen deze instellingen toe aan de kaart **Spraak**:

- Met **Microfoon dempen** stopt het paneel met luisteren naar het activeringswoord en opdrachten voor Assist. Het dempt ook kamergeluid van de camera en de microfoon voor dashboardpagina’s. Een oproep op het dashboard, bijvoorbeeld via een intercomkaart, blijft verbonden maar stuurt alleen stilte. Android kan daarom blijven aangeven dat de microfoon in gebruik is. Bij het paneelapparaat in Home Assistant staat ook een schakelaar waarmee een automatisering het paneel kan dempen. Heeft het paneel een eigen Android-instelling voor microfoondemping, dan werkt die onafhankelijk.
- **Sensor voor omgevingsgeluid** (standaard uit) geeft het geluidsniveau van de ruimte door aan Home Assistant via de sensor **Omgevingsgeluidsniveau**. De waarde is het aantal decibels boven het eigen rustniveau van het paneel. Alleen de meetwaarde verlaat het paneel. Er wordt geen geluid opgenomen of verstuurd. Zet je de sensor aan terwijl de spraakassistent uitstaat, dan gebruikt het paneel de microfoon uitsluitend voor deze meting.
- **Adaptief spraakvolume** (standaard uit) gebruikt de meting van het omgevingsgeluid om antwoorden en aankondigingen in een stille ruimte zachter uit te spreken. In een rumoerige ruimte loopt het volume op tot het ingestelde paneelvolume. Hiervoor moet de sensor voor omgevingsgeluid aanstaan. Muziek en andere media blijven op het paneelvolume. Met **Adaptief volume in een stille ruimte (%)** bepaal je hoe zacht de spraak klinkt. De standaard is 40% van het paneelvolume.

## Opnamen vóór activering

**Opnamen vóór activering bewaren** legt de 3 seconden geluid vóór elke activering die een gesprek start vast en stuurt die opname naar Home Assistant. Zo kun je horen waarop het paneel reageerde, bijvoorbeeld bij een onterechte activering of tijdens het [trainen van een activeringswoord](/nl/manage/custom-wake-words/#testen-en-afstellen). Dit vereist Panel Assistant 1.1 en versie 1.1 van de paneel-app en is alleen beschikbaar zolang het paneel met Panel Assistant verbonden is.

Op de kaart **Spraak** kies je wanneer het verzamelen stopt: na 1 uur, 1 dag of 7 dagen. Op het gekozen eindtijdstip stopt het automatisch. Home Assistant wist elke opname 30 dagen nadat die is gemaakt en neemt de opnamen niet op in Home Assistant-back-ups. Op de pagina **Configureren** van het paneel in Panel Assistant kun je afzonderlijke opnamen beluisteren of wissen of alle opnamen tegelijk downloaden of wissen. Elke opname toont het activeringswoord, de score en of er een opdracht volgde. Alleen de eigenaar van het paneel kan het verzamelen van opnamen inschakelen. Panel Assistant, profielen en geïmporteerde instellingen kunnen het niet inschakelen.

## Problemen oplossen

**Het paneel reageert nooit.** Controleer of **Spraakassistent** aan staat en het uitgesproken woord onder **Activeringswoorden** is aangevinkt. Probeer **Activeringsgevoeligheid: Hoog** en spreek vanaf de plek waar je het paneel gewoonlijk gebruikt, niet vlak naast de microfoon.

**Het reageert maar begrijpt de opdracht niet.** Verhoog **Microfoonversterking (dB)** een beetje en probeer opnieuw; dit beïnvloedt alleen de voor transcriptie verstuurde audio en laat het paneel op zichzelf niet gemakkelijker ontwaken. Train je een eigen activeringswoord, dan registreert het paneellogboek ook bijna-treffers met hun score. Daarmee zie je het duidelijkst of een gemist woord dichtbij kwam of helemaal niet. Zie [Eigen activeringswoorden](/nl/manage/custom-wake-words/#testen-en-afstellen).

**De Assist-entiteit is niet beschikbaar of is uitgeschakeld.** Controleer of het paneel met Home Assistant verbonden is en of **Spraakassistent** aan staat. Als zowel de paneelapp als de integratie versie 1.0.0 of hoger hebben, kun je de spraakassistent op een verbonden, compatibel paneel mogelijk inschakelen door de Assist-entiteit in Home Assistant weer in te schakelen. Dit werkt als de integratie de entiteit had uitgeschakeld omdat de spraakassistent uit stond. Je kunt **Spraakassistent** ook inschakelen op de pagina **Configureren** van het paneel als de optie daar beschikbaar is.
