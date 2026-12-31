---
title: Spraakassistent
description: Schakel de spraakassistent van je paneel in voor Home Assistant Assist, kies activeringswoorden en pipelines en los veelvoorkomende problemen op.
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

Een paneel met microfoon kan gesproken opdrachten voor Home Assistant [Assist](https://www.home-assistant.io/voice_control/) ontvangen en de antwoorden uitspreken.

<a id="turn-it-on"></a>

## Inschakelen

Je hebt een Assist-pipeline nodig met zowel spraak-naar-tekst als tekst-naar-spraak. Home Assistant noemt een pipeline een assistent. De assistent die Home Assistant voor je aanmaakt, heeft mogelijk geen van beide functies. Volg de [Assist-documentatie van Home Assistant](https://www.home-assistant.io/voice_control/) om ze toe te voegen.

1. Kies **Bezoeken** op de apparaatpagina van het paneel in Home Assistant en open **Configureren**.
2. Zet op de kaart **Spraak** de **Spraakassistent** aan. Na een nieuwe installatie staat die mogelijk al aan.
3. Kies de activeringswoorden:
   - **Als op de kaart Spraak de optie Wijzigen in Alle panelen staat**, open je **Alle panelen → Instellingen** in de zijbalk van Panel Assistant. Vink de activeringswoorden aan op de kaart **Spraakassistent**.
   - **Anders** vink je ze aan onder **Activeringswoorden** op de kaart **Spraak** van het paneel.
4. Wil je een activeringswoord een eigen pipeline geven, bijvoorbeeld voor een andere taal, klap dan de geavanceerde instellingen van die kaart uit. Gebruik op de kaart **Spraak** van het paneel de optie **Pipelines voor activeringswoorden**.

Ontbreekt de schakelaar **Spraakassistent**, dan meldt het paneel geen microfoon. Op de [hardwarepagina](/nl/hardware/) van je paneel staan mogelijk de microfoon en luidspreker vermeld.

Zet **Spraakassistent** uit als het paneel niet meer naar een activeringswoord moet luisteren. Een andere functie, zoals kamergeluid van de camera, kan de microfoon nog gebruiken.

Gebruik [**Microfoon dempen**](#settings) om het paneel helemaal te laten stoppen met luisteren (Panel Assistant 1.1 met versie 1.1 van de paneel-app). Zet bij versie 1.0 van de paneel-app op de pagina **Configureren** de **Spraakassistent** uit en, indien zichtbaar, ook de **Camera**.

<a id="wake-words-and-pipelines"></a>

## Activeringswoorden en pipelines

Het paneel wordt geleverd met **Okay Nabu**, **Hey Jarvis**, **Hey Mycroft** en **Alexa**. Je kunt er meerdere tegelijk gebruiken of [eigen activeringswoorden](/nl/manage/custom-wake-words/) toevoegen en [afstellen](/nl/manage/custom-wake-words/#testing-and-tuning). Een activeringswoord gebruikt de voorkeurspipeline van Home Assistant, tenzij je een andere kiest.

- **Panel Assistant 1.1 met versie 1.1 van de paneel-app:** panelen met een microfoon delen één lijst met activeringswoorden en pipelines. De lijst begint met de woorden die deze panelen al gebruiken. Daardoor kan een paneel naar een nieuw woord gaan luisteren. Zodra de lijst bestaat, kun je de activeringswoorden niet meer wijzigen via de instellingen van de Assist-entiteit.
- **Paneel-app 1.0:** elk paneel behoudt zijn eigen activeringswoorden en pipelines op de pagina Configureren.
- **Panel Assistant 1.0:** je kunt de activeringswoorden ook wijzigen onder **Instellingen > Spraakassistenten**, maar hun pipelines niet.

Het paneel detecteert activeringswoorden zelf. Zolang de spraakassistent op een activeringswoord wacht, stuurt het paneel geen audio naar Home Assistant.

Na activering stuurt het paneel audio totdat je opdracht is afgelopen. Als [**Opnamen vóór activering bewaren**](#wake-clips) aanstaat, stuurt het ook de 3 seconden geluid vóór de activering.

Vanaf 1.1.0-rc2 zorgt ook **Spraak van de volgende generatie** in Home Assistant Labs ervoor dat het paneel die 3 seconden meestuurt. Zeg dan het activeringswoord en de opdracht in één adem. Het paneel speelt geen activeringsgeluid af.

Voor vervolgvragen, gesprekken die een automatisering start en de Assist-knop van het dashboard is geen activeringswoord nodig. Ook dashboardopnamen en kamergeluid van de camera kunnen de microfoon gebruiken.

<a id="during-a-conversation"></a>

## Tijdens een gesprek

Het paneel laat een kort geluid horen en toont een rimpeling als het een activeringswoord hoort. De schermranden pulseren in een kleur die aangeeft welke pipeline actief is. Stelt de gespreksagent een vervolgvraag, dan luistert het paneel opnieuw zonder dat je het activeringswoord hoeft te herhalen. Een constante oranje gloed langs de schermranden betekent dat er een omroepbericht wordt afgespeeld of dat het paneel overgaat.

In Panel Assistant 1.1 worden mediaspelers die iets afspelen in de ruimte van het paneel zachter gezet of gedempt. Daarna wordt het oorspronkelijke volume hersteld. Wil je dit uitschakelen, open dan de stap **Spraak** in de paneelopties in Home Assistant. Zet **Andere mediaspelers in deze ruimte zachter zetten terwijl het paneel luistert** uit.

Als twee apparaten binnen twee seconden hetzelfde activeringswoord melden, antwoordt er maar één, ook als de apparaten in verschillende ruimtes staan. Bij panelen in dezelfde ruimte met paneelapp 1.1.0-rc2 antwoordt het paneel dat het activeringswoord het best heeft gehoord.

Geef de apparaten verschillende activeringswoorden om te kiezen welk apparaat antwoordt. Delen ze de lijst van **Alle panelen**, zet dan **Spraakassistent** uit op het paneel dat niet moet antwoorden.

<a id="announcements-and-starting-a-conversation"></a>

## Aankondigingen en een gesprek starten

Voor deze acties moet **Spraakassistent** aanstaan:

- **`assist_satellite.announce`** spreekt een bericht uit, eventueel voorafgegaan door een kort geluid.
- **`assist_satellite.start_conversation`** spreekt een openingsbericht uit en luistert vervolgens naar het antwoord. De gespreksagent moet dit ondersteunen. De ingebouwde gespreksagent van Home Assistant ondersteunt dit niet.

Gebruik zonder microfoon of spraakassistent [tekst-naar-spraak](/nl/manage/text-to-speech/#use-a-text-to-speech-voice).

Vanaf 1.1.0-rc2 kun je met de kaart **Panel Assistant Omroepbericht** een bericht op je panelen omroepen of ze bellen. Op een telefoon of computer moet je Home Assistant hiervoor via HTTPS openen, ook thuis. Het eigen dashboard van het paneel heeft geen HTTPS nodig.

<a id="the-dashboards-own-assist-button"></a>

## De eigen Assist-knop van het dashboard

Vanaf versie 1.1 van de paneel-app kun je met de eigen Assist-knop van Home Assistant de spraakassistent van het paneel starten via HTTP of HTTPS. **Spraakassistent** moet aanstaan en de microfoon moet bruikbaar zijn. Anders opent Home Assistant zijn eigen Assist-dialoogvenster. Als de microfoon gedempt is, meldt het paneel dat het niet kan luisteren.

Vanaf versie 1.1 van de paneel-app kan een dashboardpagina opnamen maken als Home Assistant via HTTPS is geladen. Zolang een pagina opneemt, wordt de detectie van het activeringswoord gepauzeerd. Wil je dashboardopnamen uitschakelen, zet dan **Dashboardmicrofoon** uit onder Configureren → Dashboard.

<a id="settings"></a>

## Instellingen

Klap de geavanceerde instellingen van de kaart **Spraak** uit om deze opties te zien:

- **Activeringsgevoeligheid:** Laag, Normaal of Hoog. Bij Hoog reageert het paneel gemakkelijker op een activeringswoord, maar ook vaker ten onrechte.
- **Microfoonversterking (dB):** verhoog deze als het paneel wel reageert op het activeringswoord maar opdrachten van de andere kant van de kamer verkeerd verstaat.
- **Audiobron:** laat deze op **Spraakherkenning** staan, tenzij je ander advies hebt gekregen.

Panel Assistant 1.1 en versie 1.1 van de paneel-app voegen deze instellingen toe aan de kaart Spraak:

- **Microfoon dempen:** stopt al het luisteren op het paneel, zowel voor het activeringswoord en Assist als voor kamergeluid van de camera en dashboardpagina’s. Deze optie is ook beschikbaar als schakelaar op de apparaatpagina van het paneel in Home Assistant.
- **Sensor voor omgevingsgeluid** (standaard uit): geeft via de sensor Omgevingsgeluidsniveau het aantal decibels boven het eigen rustniveau van het paneel door. Er wordt geen geluid opgenomen of verstuurd. De sensor gebruikt de microfoon ook als de spraakassistent uitstaat.
- **Adaptief spraakvolume** (standaard uit): spreekt antwoorden en aankondigingen in een stille ruimte zachter uit. Hiervoor moet de sensor voor omgevingsgeluid aanstaan. Met **Adaptief volume als het stil is (%)** bepaal je hoe zacht de spraak klinkt. De standaard is 70% van het paneelvolume.

<a id="wake-clips"></a>

## Opnamen vóór activering

Met **Opnamen vóór activering bewaren** kun je horen waarop het paneel reageerde. Het paneel stuurt de 3 seconden geluid vóór elke activering die een gesprek start naar Home Assistant.

Hiervoor heb je Panel Assistant 1.1 en versie 1.1 van de paneel-app nodig. De optie verschijnt alleen zolang het paneel met Panel Assistant verbonden is.

1. Klap op het paneel zelf of op de pagina Configureren van het paneel in Panel Assistant de geavanceerde instellingen van de kaart **Spraak** uit.
2. Kies of je 1 uur, 1 dag of 7 dagen lang opnamen wilt verzamelen. Daarna stopt het verzamelen vanzelf.
3. Op de pagina Configureren in Panel Assistant kun je de opnamen afspelen, downloaden of wissen.

Home Assistant wist elke opname ongeveer 30 dagen na ontvangst. De opnamen maken geen deel uit van Home Assistant-back-ups.

<a id="troubleshooting"></a>

## Problemen oplossen

**Het paneel reageert nooit op het activeringswoord.** Controleer of **Spraakassistent** aanstaat en je activeringswoord is aangevinkt. Zet vervolgens [**Activeringsgevoeligheid**](#settings) op Hoog.

**Het paneel reageert op het activeringswoord, maar begrijpt de opdracht niet of toont ‘Dat heb ik niet verstaan’.** Controleer of de pipeline van het activeringswoord zowel spraak-naar-tekst als tekst-naar-spraak heeft. Verhoog vervolgens [**Microfoonversterking (dB)**](#settings) een beetje.

**De Assist-entiteit is niet beschikbaar of is uitgeschakeld.** Controleer of het paneel met Home Assistant verbonden is en of **Spraakassistent** aanstaat. Panel Assistant schakelt de entiteit uit als een verbonden, compatibel paneel meldt dat de spraakassistent uitstaat.
