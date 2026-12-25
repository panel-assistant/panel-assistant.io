---
title: Updates en herstel
description: De app op een paneel actueel houden en wat je kunt herstellen wanneer er iets misgaat.
sourceCommit: 4bfcb5c57841e445b4053d002d817d2dfe88b7cc
---

<a id="updating-a-panel"></a>

## Een paneel bijwerken

1. [Maak eerst een back-up](#make-a-backup) om zeker te weten dat je er een hebt.
2. Open in Home Assistant **Instellingen → Systeem → Updates** en zoek de update-entiteit van het paneel.
3. Als de entiteit een nieuwere versie aanbiedt, installeer die dan. Panel Assistant bevestigt dat het paneel weer goed werkt.

Op ondersteunde panelen kan de update ook een compatibele systeem-WebView installeren die je dashboard weergeeft. Blijft dat deel van de update onvoltooid, gebruik dan **Opnieuw proberen** in de [reparatie](/nl/home-assistant/repairs/) voor de paneelupdate. Zie voor andere panelen [De systeem-WebView bijwerken](/nl/hardware/guides/update-the-webview/).

<a id="automatic-updates"></a>

### Automatische updates

Panel Assistant 1.0 werkt een paneel alleen bij als je daarom vraagt. Open in Panel Assistant 1.1 **Alle panelen → Instellingen** en zoek onder **Systeem** naar **Panelen automatisch bijwerken**.

- **Aan:** als je Panel Assistant bijwerkt, wordt ook de bijbehorende versie van de paneel-app op elk paneel geïnstalleerd, één paneel tegelijk. Een paneel dat uitstaat, krijgt de update zodra het weer aanstaat.
- **Uit:** updates starten alleen als je daarom vraagt.

Bij nieuwe installaties staat deze optie standaard aan. Had je al panelen vóór versie 1.1, dan staat de optie standaard uit.

<a id="panels-that-need-adb"></a>

### Panelen die ADB nodig hebben

Sommige panelen kunnen zelf geen app-updates installeren. Panel Assistant werkt die panelen bij via ADB, de verbinding voor foutopsporing van Android.

Als een paneel toestemming nodig heeft, toont Home Assistant een reparatie met de naam van het paneel. Volg de instructies in de reparatie en geef toestemming op dat paneel.

Je kunt de [toestemming later intrekken](/nl/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

<a id="a-panel-that-cannot-be-updated"></a>

### Een paneel dat niet kan worden bijgewerkt

Als ADB niet meer werkt op een paneel dat ADB nodig heeft, blijft het paneel op de huidige versie draaien. Zodra Home Assistant dit vaststelt, toont het een reparatie met de naam van het paneel. In Panel Assistant 1.1 gebeurt dat bij een verbonden paneel meestal nadat een update is mislukt.

Een firmware-update van de fabrikant, een fabrieksreset of een optie van de fabrikant die de oorspronkelijke software herstelt, kan ADB uitschakelen. Op de meeste panelen kun je weer updates installeren zodra je de ontwikkelaarsopties en USB-foutopsporing opnieuw inschakelt. Zie [Een paneel voorbereiden](/nl/install/prepare-a-panel/#1-developer-options-and-debugging-are-on).

Gebruik een USB-kabel als de reparatie blijft staan of als het paneel zelf netwerkfoutopsporing uitschakelt. Dat laatste gebeurt bijvoorbeeld bij een Meta Portal na een herstart en bij een Shelly Wall Display na een reset.

Op een Sonoff NSPanel Pro 120P kan een USB-verbinding de apps en instellingen van het paneel wissen. [Probeer het daarom eerst via het netwerk](/nl/hardware/panels/sonoff/nspanel-pro-120p/#turn-on-debugging).

1. Is het paneel rechtstreeks op het elektriciteitsnet aangesloten, schakel dan de groep uit voordat je het paneel van de muur haalt. Laat de groep uitgeschakeld zolang het paneel op een computer is aangesloten.
2. Sluit het paneel via USB aan op je computer.
3. Start het USB-installatieprogramma vanuit Home Assistant, zoals beschreven in [Installeren via USB](/nl/install/install-over-usb/#it-starts-inside-home-assistant). Je hoeft de app niet eerst te verwijderen.
4. Als het paneel daarom vraagt, vink dan **Altijd toestaan vanaf deze computer** aan en tik op **Toestaan**. Wacht tot het installatieprogramma meldt dat Panel Assistant het paneel weer kan bereiken.
5. Installeer de paneelupdate vanuit Home Assistant. De instellingen en geschiedenis van het paneel blijven behouden.

Toont Home Assistant ook **Updates toestaan op …**, dan heeft het paneel deze Home Assistant nog niet geaccepteerd:

1. Open die reparatie. Of ga naar **Instellingen**, **Apparaten & diensten**, **Panel Assistant**, kies **Configureren** voor het paneel en vervolgens **Updates toestaan**.
2. Als het paneel daarom vraagt, vink dan **Altijd toestaan vanaf deze computer** aan en tik op **Toestaan**.

<a id="what-an-update-protects"></a>

## Wat een update beschermt

Voordat de paneel-app vanuit Home Assistant wordt bijgewerkt, probeert Panel Assistant een back-up van de paneelinstellingen te maken en te controleren. Als dat mislukt:

- **Panel Assistant 1.0** stopt de update.
- **Panel Assistant 1.1** stopt de update als het paneel bezet blijft. In de meeste andere gevallen gaat de update door zonder nieuwe back-up en verschijnt de melding **Back-up vóór update mislukt**.

Lees [wat de back-ups bevatten en hoe je er een terugzet](/nl/manage/install-safety/#backed-up-before-app-updates).

<a id="make-a-backup"></a>

### Een back-up maken

Doe dit vóór elke wijziging waarover je twijfelt.

1. Kies het paneel in de zijbalk van Panel Assistant en open **Installeren**.
2. Kies onder **Back-up en herstel** de optie **Back-up downloaden**. Voer een wachtwoordzin in voor een versleuteld `.hpb`-bestand of kies een onversleuteld `.zip`-bestand. Bewaar het gedownloade bestand.

Wil je een back-up op een ander paneel gebruiken, zie dan [Een defect paneel vervangen](/nl/manage/replace-a-panel/).

<a id="if-a-restore-does-not-complete"></a>

### Als het herstel niet wordt voltooid

In Panel Assistant 1.1 wordt de instelling **REST API** op het paneel ingeschakeld als het herstel mislukt, slechts gedeeltelijk wordt uitgevoerd of wordt onderbroken. Zo kun je het paneel nog steeds via je netwerk bereiken om het opnieuw te proberen.

Na een onderbreking gebeurt dit wanneer de app de volgende keer start. Als het paneel de wijziging niet kan opslaan, zie je dat in het herstelresultaat. De app probeert het dan bij de volgende start opnieuw.

Om de instelling uit te schakelen, open je **Configureren** op het paneel zelf of op de pagina van het paneel in de zijbalk van Panel Assistant. Je vindt **REST API** onder **Systeem** in de geavanceerde instellingen. Je kunt de instelling niet wijzigen vanaf een pagina die je op een ander apparaat via het adres van het paneel hebt geopend.

<a id="recovery"></a>

## Herstel

- **Het dashboard laadt niet na een update:** zie [Problemen oplossen](/nl/manage/troubleshooting/).
- **Een wandpaneel zonder knoppen heeft een zwart scherm, een vastgelopen launcher of blijft opnieuw opstarten:** zie [Een vastgelopen paneel herstellen](/nl/hardware/guides/rescue-a-stuck-panel/).
- **Firmware:** Panel Assistant laat de firmware altijd ongemoeid. Op sommige geroote panelen kun je handmatig [een back-up van de firmware maken en die terugzetten](/nl/hardware/guides/firmware-backup-and-restore/).

:::danger
Firmwareherstel is experimenteel en is niet getest op een onbruikbaar geraakt apparaat. Elke bewerking op partitieniveau kan een paneel onbruikbaar maken. Lees die handleiding volledig voordat je begint.
:::
