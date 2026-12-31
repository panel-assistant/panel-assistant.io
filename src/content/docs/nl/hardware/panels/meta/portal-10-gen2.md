---
title: Meta Portal 10" (2e generatie)
description: Hardwaregegevens en koopadvies voor de Meta Portal 10 inch (2e generatie), model WD50JM, een smartdisplay met een Qualcomm QCS605 en Android 10. De gegevens zijn gemeten op een fysiek exemplaar waarop Panel Assistant zonder root draaide.
vendor: Meta
model: Portal 10" (2e generatie), WD50JM
soc: Qualcomm QCS605
android: '10'
screen: 10,1 inch, 1280 × 800
support: Voorlopig
root: Geen root; Meta's ADB-schakelaar volstaat voor het instellen
webview_ships_with: 'Meta WebView, Chromium 131.0.6778.39 op firmware 3051355900018050'
webview_can_reach: 'Chromium 138, uitsluitend via Meta. Meta werkte zijn WebView in november 2026 bij naar 16.0.1. Het apparaat accepteert geen andere provider. Deze hoofdversie ontvangt geen Chromium-beveiligingsupdates meer.'
released: '2019'
evidence: [bench, firmware, documented]
sidebar:
  label: Portal 10" (2e generatie)
  order: 1
sourceCommit: dddada3cc5046f7051e063e78a37b73c1268d993
---

De Portal 10" (2e generatie), model **WD50JM**, werkt zonder root als Home Assistant-paneel. Meld je aan met Facebook en [schakel ADB in](#enabling-adb), zodat je computer de app kan installeren. [Installeer de app daarna via USB](#installing-panel-assistant).

Portal-ondersteuning vereist versie 1.0 of nieuwer van de paneel-app.

:::caution
**Houd het Meta-account aangemeld en schakel Meta's instelapp (`com.facebook.alohaapps.devicesetup`) niet uit.** Zonder beide verloor de geteste Portal zowel de ADB-schakelaar als de optie van Meta om via het scherm de fabrieksinstellingen te herstellen. Alleen de [hardwarematige reset](#recovery-factory-reset) hielp, en die wist alles.
:::

<a id="enabling-adb"></a>

## ADB inschakelen

Je hebt een computer met Chrome, Edge of een andere op Chromium gebaseerde browser en een USB-C-datakabel nodig.

1. Meld je tijdens het instelproces van Meta aan met Facebook. Weiger de firmwaredownload als dat kan. Meta geeft niet aan hoe je naar een eerdere versie kunt terugkeren.
2. Open op de Portal **Instellingen › Foutopsporing**.
3. Tik één keer op **ADB ingeschakeld**. Voer desgevraagd de pincode in van het Meta-account waarmee je je hebt aangemeld.
4. Verbind de Portal via USB-C met de computer.
5. Tik de eerste keer op **Toestaan** op de Portal. Bij het USB-installatieprogramma verschijnt de melding nadat je op **Mijn paneel zoeken** hebt gedrukt.

**De optie ADB ingeschakeld ziet er altijd hetzelfde uit, of ADB nu aan of uit staat. Elke tik verandert de instelling.** Start ter controle het [USB-installatieprogramma](/nl/install/install-over-usb/) en druk op **Mijn paneel zoeken**. Staat de Portal niet in de lijst, tik dan nog één keer op **ADB ingeschakeld** en controleer opnieuw.

Als de paneel-app al is geïnstalleerd, vervang je stap 2 en 3 door het volgende. Tik op **Launcher** in de navigatie van de app, open **Ontwikkelaarsopties** en schakel **USB-foutopsporing** in.

Er is geen geverifieerde manier om netwerkfoutopsporing (ADB via je netwerk) zonder computer in te schakelen.

<a id="installing-panel-assistant"></a>

## Panel Assistant installeren

1. Start het [USB-installatieprogramma](/nl/install/install-over-usb/) vanuit Home Assistant.
2. Zodra het instelscherm voor het dashboard op de Portal verschijnt, [voeg je het paneel toe](/nl/install/installing-ha-paneld/) in Panel Assistant.

Het installatieprogramma stelt de paneel-app in als startscherm en geeft de app toegang tot de microfoon en camera. Het schakelt ook Meta's schermbeveiliging en de balk voor omhoog vegen uit.

Het probeert ook de pakketverificatie van Android uit te schakelen. Als dat lukt, controleert de Portal niet meer of nieuwe apps door Meta zijn ondertekend.

Als het dashboard te groot of te klein is, wijzig je **Zoom (%)** in de instellingen van de [ingebouwde renderer](/nl/manage/built-in-renderer/).

<a id="before-you-buy"></a>

## Vóór je aankoop

- **Je hebt een Facebook-account nodig.** Een nieuw account voor het paneel is prima. Aanmelden met WhatsApp werkte bij ons niet.
- **Het account moet aangemeld blijven.** Zonder aangemeld account vonden we geen manier om ADB opnieuw in te schakelen.
- **ADB blijft niet aan.** Naar verluidt schakelt ADB zichzelf bij elke herstart uit. Bij ons ging netwerkfoutopsporing bij elke herstart verloren. Voor normale [updates](#updates) heb je geen van beide nodig.
- **Meta bouwt Portal af.** De diensten van Meta en mogelijk ook de aanmeldmethoden kunnen stoppen met werken.

Wil je dat USB-foutopsporing na elke herstart weer aangaat, schakel dan **USB-ADB ingeschakeld houden** in. Je vindt deze optie op de pagina **Configureren** van het paneel, bij de geavanceerde instellingen onder **Systeem**.

<a id="what-works"></a>

## Wat werkt

We hebben één in de winkel gekochte Portal zonder root getest met firmware `QKQ1.210213.001.3051355900018050` (beveiligingspatch 2020-08-05). Dit apparaat is sindsdien bijgewerkt naar firmware `3051392000021050` en de app werkt er nog steeds op.

- **Dashboard:** draait soepel.
- **Camera:** staat standaard uit. Schakel de camera in via de kaart **Camera** in Configureren.
- **Spraak:** de microfoons, het activeringswoord en gesproken antwoorden werken met de [spraakassistent](/nl/manage/voice-assistant/).
- **Omgevingslicht:** helderheid en kleur.
- **Scherm uit:** de achtergrondverlichting gaat helemaal uit.
- **Wekken:** dubbeltik op het scherm. Beweging in de buurt wekt het scherm ook.

<a id="current-limitations"></a>

## Huidige beperkingen

- **Laat de automatische slaapstand uit, zoals standaard is ingesteld.** Het scherm kan steeds uit- en weer aangaan terwijl je ervoor staat.
- **Het eerste gesproken antwoord is mogelijk niet hoorbaar.** Het mediavolume kan bij het opstarten op nul staan. Stel het in met de entiteit **Mediaspeler** van het paneel in Home Assistant.
- **Meta's app Instellingen verbergt die van Android.** Tik in de navigatie van de paneel-app op **Launcher** en daarna op **Instellingen** om de Android-instellingen te openen.
- **In versies van de paneel-app vóór 1.1.0-rc2 kan de camera-indicator van de app op het scherm niet worden uitgeschakeld.**

## Updates

Start de update vanuit Home Assistant. Blijft de installatievraag van Android op het scherm van de Portal staan, tik dan op **Installeren**. Vanaf versie 1.0 werken updates ook na een herstart, zonder root of netwerkfoutopsporing.

Als de paneel-app geen updates mag installeren, toont Home Assistant na een herstart van de Portal een Reparatie. Vanaf 1.1.0-rc2 verschijnt er ook een Reparatie als de pakketcontrole van Android een update weigert. Doe in beide gevallen het volgende:

1. Schakel [ADB](#enabling-adb) in en verbind de Portal via USB met je computer.
2. Start het USB-installatieprogramma vanuit Home Assistant, zoals beschreven bij [een paneel dat niet kan worden bijgewerkt](/nl/manage/updates-and-recovery/#a-panel-that-cannot-be-updated). Het schakelt netwerkfoutopsporing weer in zodat de update kan worden uitgevoerd.
3. Start de update opnieuw en controleer daarna of de Portal het dashboard nog steeds als startscherm opent.

## Privacy

Op een Portal draait nog steeds software van Meta. We hebben geen volledige audit uitgevoerd.

- **Meta's camera-analyse werkt zonder dat het groene lampje brandt.** Meta's bewegings- en aanwezigheidsdetectie houdt de kamer voortdurend in de gaten via een afzonderlijke, gereduceerde camerastream.
- **Het groene lampje brandt altijd als de paneel-app de camera gebruikt.** De app kan Meta's stream niet openen.
- **Meta's apps maken verbinding met Meta.** In ongeveer 25 minuten na het herstellen van de fabrieksinstellingen uploadden ze ongeveer 3 MB. We zagen geen video-upload, maar de test was te kort om die uit te sluiten.
- **Meta registreert activiteit,** waaronder het gebruik van de privacyschuif en de toestand van het cameralampje.
- **De privacyschuif werkt voor de paneel-app.** Als de camera is afgedekt, krijgt de app geen beelden. Met de schuif in de stand voor uitgeschakelde microfoons hoorde de spraakassistent niets.
- **Vanaf versie 1.0 meldt de app in die stand dat de microfoon is gedempt.** We hebben dit niet gecontroleerd in Home Assistant.
- **De camerastream van de paneel-app is beschikbaar op je lokale netwerk zolang de camera aanstaat.** Als de app toegang heeft tot de microfoon, bevat de stream ook geluid uit de kamer.

<a id="recovery-factory-reset"></a>

## Herstel: fabrieksinstellingen

Dit wist alles, inclusief de paneel-app en de instellingen daarvan. Het werkt zonder Meta-apps, werkend scherm of ADB. Om de Portal opnieuw in te stellen moet je je bij Meta aanmelden. Zet een werkende Portal dus niet terug naar de fabrieksinstellingen.

1. Koppel de voeding los en **koppel alle USB-kabels los die de Portal met een computer verbinden**.
2. Houd **beide volumeknoppen** ingedrukt en sluit de voeding weer aan. Houd ze ingedrukt totdat de Portal aangeeft dat alles wordt gewist.
3. Doorloop Meta's instelproces opnieuw, [schakel ADB in](#enabling-adb) en [installeer Panel Assistant](#installing-panel-assistant).

Als de Portal op een computer verschijnt als een Qualcomm-USB-apparaat, is de reset niet gestart. Er is niets veranderd. Begin opnieuw bij stap 1.

<a id="specifications"></a>

## Specificaties

Ook verkocht als Meta Portal, Facebook Portal, Portal (2e generatie) en Portal 10". Android meldt model `Portal` en apparaat `omni`.

|          |                                                                                                    |
| -------- | -------------------------------------------------------------------------------------------------- |
| SoC      | Qualcomm **QCS605**, 8 kernen                                                                      |
| RAM      | Ongeveer **3 GB**                                                                                  |
| Opslag   | 6,7 GB voor apps en gegevens, ongeveer 3,9 GB vrij na het instellen. Geen geheugenkaartsleuf       |
| Scherm   | **1280×800** liggend, 10,1 inch                                                                    |
| Android  | 10 (API 29), arm64-v8a                                                                             |
| Sensoren | Versnellingsmeter en kantelsensor, omgevingslichtsensor met kleurmeting. **Geen nabijheidssensor** |
| Camera   | **13 MP**. Apps krijgen 1280×720 aangeboden                                                        |
| Audio    | Twee microfoons, één luidspreker                                                                   |
| Privacy  | Schuif met drie standen: alles aan, camera afgedekt, camera afgedekt en microfoons uit             |
| Knoppen  | Alleen volumeknoppen. Geen aan-uitknop                                                             |
| Radio's  | Wifi, Bluetooth met Bluetooth Low Energy                                                           |
| Root     | Geen. Geen bekende manier om de bootloader te ontgrendelen                                         |

## Firmware

De [firmwarecatalogus](/nl/hardware/firmware/builds/meta-portal-10-gen2/) bevat een overzicht van builds en downloads. De bootloader is vergrendeld, dus je kunt geen image flashen. Zie [CVE-2026-43499](/nl/hardware/panels/meta/#cve-2026-43499-and-community-provisioning) voor onderzoek van de community naar deze firmware. Panel Assistant heeft dit niet getest.
